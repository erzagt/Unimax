"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { fieldErrorsOf, type ActionState } from "@/lib/action-state";
import { audit } from "@/lib/admin/audit";
import { getAuth } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { publishedMocks } from "@/lib/sat/bank";
import { bootcampTemplate, BOOTCAMP_DURATION, lessonStart, type TemplateTrack } from "@/lib/cabinet/bootcamp-schedule";
import { dayKey, TRACK_LABELS, type Track } from "@/lib/cabinet/shared";
import { checkGroup, visibleStudentIds } from "@/lib/cabinet/groups";
import { plural } from "@/lib/utils";
import {
  attendanceSchema,
  assignmentSchema,
  idSchema,
  lessonSchema,
  reviewSchema,
  scheduleTemplateSchema,
  trackLinkSchema,
} from "@/lib/validation/cabinet";

const NO_ACCESS: ActionState = { status: "error", message: "Нет доступа" };
const FAILED: ActionState = { status: "error", message: "Не удалось сохранить" };
const NO_GROUP: ActionState = {
  status: "error",
  message: "Эта группа вам не назначена",
  fieldErrors: { group: "Выберите свою группу" },
};
const NO_TRACK: ActionState = {
  status: "error",
  message: "Это направление вам не назначено",
  fieldErrors: { track: "Выберите своё направление" },
};

/** Админ или наставник (учитель). */
async function requireAdmin() {
  const auth = await getAuth("teacher");
  return auth.status === "ok" ? auth : null;
}

// ---------------------------------------------------------------------------
// Расписание
// ---------------------------------------------------------------------------

export async function saveLesson(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth) return NO_ACCESS;

  const parsed = lessonSchema.safeParse({
    id: fd.get("id") ?? "",
    title: fd.get("title") ?? "",
    track: fd.get("track"),
    startsAt: fd.get("startsAt") ?? "",
    durationMin: fd.get("durationMin"),
    location: fd.get("location") ?? "",
    materials: fd.get("materials") ?? "",
    group: fd.get("group") ?? "",
  });
  if (!parsed.success) return { status: "error", message: "Проверьте поля", fieldErrors: fieldErrorsOf(parsed.error.issues) };
  const v = parsed.data;
  if (!auth.tracks.includes(v.track)) return NO_TRACK;
  const group = await checkGroup(auth, v.group);
  if (!group.ok) return NO_GROUP;
  const row = {
    title: v.title,
    track: v.track,
    starts_at: v.startsAt,
    duration_min: v.durationMin,
    location: v.location,
    materials: v.materials,
    ...(group.value !== undefined && { group_id: group.value }),
  };

  const res = v.id
    ? await auth.supabase.from("lessons").update(row).eq("id", v.id).select("id").single()
    : await auth.supabase.from("lessons").insert(row).select("id").single();
  if (res.error || !res.data) {
    console.error("[school] занятие:", res.error?.message);
    return FAILED;
  }
  await audit(auth.user, "lesson_save", { type: "lesson", id: res.data.id, label: v.title });
  if (!v.id) redirect("/admin/school");
  refresh();
  return { status: "ok", message: "Сохранено" };
}

export async function deleteLesson(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth) return NO_ACCESS;
  const parsed = idSchema.safeParse({ id: fd.get("id") });
  if (!parsed.success) return FAILED;
  const { data } = await auth.supabase.from("lessons").select("title").eq("id", parsed.data.id).maybeSingle();
  const { error } = await auth.supabase.from("lessons").delete().eq("id", parsed.data.id);
  if (error) return FAILED;
  await audit(auth.user, "lesson_delete", { type: "lesson", id: parsed.data.id, label: data?.title });
  redirect("/admin/school");
}

/**
 * Готовое расписание буткэмпа (src/lib/cabinet/bootcamp-schedule.ts): выбранные месяцы со ссылкой Meet.
 * Дни, где у направления уже есть занятие, пропускаем — повторное нажатие не создаёт дублей.
 */
export async function createScheduleFromTemplate(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth) return NO_ACCESS;
  const parsed = scheduleTemplateSchema.safeParse({
    tracks: fd.getAll("tracks"),
    linkSat: fd.get("linkSat") ?? "",
    linkEssay: fd.get("linkEssay") ?? "",
    linkEc: fd.get("linkEc") ?? "",
    group: fd.get("group") ?? "",
  });
  if (!parsed.success) return { status: "error", message: "Проверьте поля", fieldErrors: fieldErrorsOf(parsed.error.issues) };
  const v = parsed.data;
  if (v.tracks.some((t) => !auth.tracks.includes(t))) return NO_TRACK;
  const group = await checkGroup(auth, v.group);
  if (!group.ok) return NO_GROUP;
  const links: Record<TemplateTrack, string | null> = { sat: v.linkSat, essay: v.linkEssay, ec: v.linkEc };

  const plan = bootcampTemplate().filter((l) => v.tracks.includes(l.track));
  if (plan.length === 0) return { status: "error", message: "В шаблоне нет занятий" };
  // Дубли считаем внутри группы: у разных групп уроки в один день — это нормально
  let existingQuery = auth.supabase
    .from("lessons")
    .select("starts_at, track")
    .in("track", v.tracks)
    .gte("starts_at", `${plan[0].date}T00:00:00+05:00`)
    .lte("starts_at", `${plan.at(-1)!.date}T23:59:59+05:00`);
  if (group.value !== undefined) {
    existingQuery = group.value ? existingQuery.eq("group_id", group.value) : existingQuery.is("group_id", null);
  }
  const { data: existing, error: readError } = await existingQuery;
  if (readError) {
    console.error("[school] шаблон, чтение:", readError.message);
    return FAILED;
  }
  const busy = new Set((existing ?? []).map((l) => `${l.track}:${dayKey(l.starts_at)}`));
  const rows = plan
    .filter((l) => !busy.has(`${l.track}:${l.date}`))
    .map((l) => ({
      title: l.title,
      track: l.track,
      starts_at: lessonStart(l.date),
      duration_min: BOOTCAMP_DURATION,
      location: links[l.track],
      materials: null,
      ...(group.value !== undefined && { group_id: group.value }),
    }));
  const skipped = plan.length - rows.length;
  if (rows.length === 0) return { status: "ok", message: "Все занятия шаблона уже есть в расписании" };

  const { error } = await auth.supabase.from("lessons").insert(rows);
  if (error) {
    console.error("[school] шаблон:", error.message);
    return FAILED;
  }
  await audit(
    auth.user,
    "lesson_template",
    { type: "lesson", id: "template", label: v.tracks.map((t) => TRACK_LABELS[t]).join(", ") },
    { created: rows.length, skipped },
  );
  refresh();
  const made = `Добавлено ${rows.length} ${plural(rows.length, ["занятие", "занятия", "занятий"])}`;
  return { status: "ok", message: skipped ? `${made}, ${skipped} пропущено — в эти дни уже были занятия` : made };
}

/** Одна ссылка на все будущие занятия направления — например, когда создали новую встречу в Google Calendar. */
export async function setTrackLink(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth) return NO_ACCESS;
  const parsed = trackLinkSchema.safeParse({ track: fd.get("track"), link: fd.get("link") ?? "", group: fd.get("group") ?? "" });
  if (!parsed.success) return { status: "error", message: "Проверьте поля", fieldErrors: fieldErrorsOf(parsed.error.issues) };
  const v = parsed.data;
  if (!auth.tracks.includes(v.track)) return NO_TRACK;
  const group = await checkGroup(auth, v.group);
  if (!group.ok) return NO_GROUP;
  let query = auth.supabase
    .from("lessons")
    .update({ location: v.link })
    .eq("track", v.track)
    .gt("starts_at", new Date().toISOString());
  if (group.value !== undefined) query = group.value ? query.eq("group_id", group.value) : query.is("group_id", null);
  const { data, error } = await query.select("id");
  if (error) {
    console.error("[school] ссылка:", error.message);
    return FAILED;
  }
  const n = data?.length ?? 0;
  if (n === 0) return { status: "error", message: "Впереди нет занятий этого направления в этой группе" };
  await audit(auth.user, "lesson_links", { type: "lesson", id: v.track, label: TRACK_LABELS[v.track] }, { updated: n, link: v.link });
  refresh();
  return { status: "ok", message: `Ссылка обновлена в ${n} ${plural(n, ["занятии", "занятиях", "занятиях"])}` };
}

// ---------------------------------------------------------------------------
// Посещаемость
// ---------------------------------------------------------------------------

/** Отметки урока целиком: по полю «s:<id ученика>» на каждого ученика с доступом. */
export async function saveAttendance(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth) return NO_ACCESS;
  const marks = [...fd.entries()]
    .filter(([k]) => k.startsWith("s:"))
    .map(([k, v]) => ({ studentId: k.slice(2), status: String(v) }));
  const parsed = attendanceSchema.safeParse({ lessonId: fd.get("lessonId"), marks });
  if (!parsed.success) return FAILED;
  const v = parsed.data;

  // Урок виден наставнику под RLS только в его направлениях и группах
  const { data: lesson } = await auth.supabase.from("lessons").select("*").eq("id", v.lessonId).maybeSingle<{
    id: string;
    title: string;
    track: Track;
    starts_at: string;
    group_id?: string | null;
  }>();
  if (!lesson) return { status: "error", message: "Занятие не найдено" };
  if (!auth.tracks.includes(lesson.track)) return NO_TRACK;
  if (lesson.group_id !== undefined && !(await checkGroup(auth, lesson.group_id ?? null)).ok) return NO_GROUP;
  if (Date.parse(lesson.starts_at) > Date.now() + 60 * 60_000) {
    return { status: "error", message: "Отмечать можно с начала урока" };
  }

  // Отмечаем только учеников группы урока (без миграции групп — всех видимых)
  const allowed = new Set(await visibleStudentIds(auth, lesson.group_id === undefined ? undefined : lesson.group_id));
  const rows = v.marks.filter((m) => allowed.has(m.studentId));
  const set = rows.filter((m) => m.status !== "");
  const cleared = rows.filter((m) => m.status === "").map((m) => m.studentId);
  const db = createAdminClient();
  if (set.length) {
    const { error } = await db.from("attendance").upsert(
      set.map((m) => ({
        lesson_id: v.lessonId,
        student_id: m.studentId,
        status: m.status,
        marked_by: auth.user.id,
        updated_at: new Date().toISOString(),
      })),
      { onConflict: "lesson_id,student_id" },
    );
    if (error) {
      console.error("[school] посещаемость:", error.message);
      return FAILED;
    }
  }
  if (cleared.length) {
    await db.from("attendance").delete().eq("lesson_id", v.lessonId).in("student_id", cleared);
  }
  const absent = set.filter((m) => m.status === "absent").length;
  await audit(auth.user, "attendance_save", { type: "lesson", id: v.lessonId, label: lesson.title }, { marked: set.length, absent });
  refresh();
  return { status: "ok", message: `Сохранено: ${set.length} ${plural(set.length, ["отметка", "отметки", "отметок"])}` };
}

// ---------------------------------------------------------------------------
// Домашние задания
// ---------------------------------------------------------------------------

export async function saveAssignment(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth) return NO_ACCESS;

  const parsed = assignmentSchema.safeParse({
    id: fd.get("id") ?? "",
    title: fd.get("title") ?? "",
    track: fd.get("track"),
    body: fd.get("body") ?? "",
    dueAt: fd.get("dueAt") ?? "",
    mockId: fd.get("mockId") ?? "",
    mockMode: fd.get("mockMode") ?? "",
    group: fd.get("group") ?? "",
  });
  if (!parsed.success) return { status: "error", message: "Проверьте поля", fieldErrors: fieldErrorsOf(parsed.error.issues) };
  const v = parsed.data;
  // Тест из банка — это всегда SAT
  const track = v.mockId ? "sat" : v.track;
  if (!auth.tracks.includes(track)) return v.mockId ? { status: "error", message: "Тесты задаёт наставник SAT" } : NO_TRACK;
  let mockMode = null as typeof v.mockMode;
  if (v.mockId) {
    const mock = (await publishedMocks()).find((m) => m.id === v.mockId);
    if (!mock) return { status: "error", message: "Проверьте поля", fieldErrors: { mockId: "Этот тест не опубликован" } };
    mockMode = v.mockMode && mock.modes.includes(v.mockMode) ? v.mockMode : mock.modes[0];
  }
  const group = await checkGroup(auth, v.group);
  if (!group.ok) return NO_GROUP;
  const row = {
    title: v.title,
    track,
    body: v.body,
    due_at: v.dueAt,
    mock_id: v.mockId,
    mock_mode: mockMode,
    ...(group.value !== undefined && { group_id: group.value }),
  };

  const res = v.id
    ? await auth.supabase.from("assignments").update(row).eq("id", v.id).select("id").single()
    : await auth.supabase.from("assignments").insert(row).select("id").single();
  if (res.error || !res.data) {
    console.error("[school] задание:", res.error?.message);
    return FAILED;
  }
  await audit(auth.user, "assignment_save", { type: "assignment", id: res.data.id, label: v.title });
  if (!v.id) redirect(`/admin/school/homework/${res.data.id}`);
  refresh();
  return { status: "ok", message: "Сохранено" };
}

export async function deleteAssignment(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth) return NO_ACCESS;
  const parsed = idSchema.safeParse({ id: fd.get("id") });
  if (!parsed.success) return FAILED;
  const { data } = await auth.supabase.from("assignments").select("title").eq("id", parsed.data.id).maybeSingle();
  const { error } = await auth.supabase.from("assignments").delete().eq("id", parsed.data.id);
  if (error) return FAILED;
  await audit(auth.user, "assignment_delete", { type: "assignment", id: parsed.data.id, label: data?.title });
  redirect("/admin/school/homework");
}

// ---------------------------------------------------------------------------
// Проверка работ
// ---------------------------------------------------------------------------

export async function reviewSubmission(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth) return NO_ACCESS;
  const parsed = reviewSchema.safeParse({ id: fd.get("id"), feedback: fd.get("feedback") ?? "" });
  if (!parsed.success) return { status: "error", message: "Проверьте поля", fieldErrors: fieldErrorsOf(parsed.error.issues) };
  if (parsed.data.feedback.length > 10000) return { status: "error", fieldErrors: { feedback: "Не больше 10 000 символов" } };

  // Работа видна под RLS только по своим направлениям наставника.
  const { data: visible } = await auth.supabase.from("submissions").select("id").eq("id", parsed.data.id).maybeSingle();
  if (!visible) return NO_ACCESS;

  const { data, error } = await createAdminClient()
    .from("submissions")
    .update({
      feedback: parsed.data.feedback,
      status: "reviewed",
      reviewed_at: new Date().toISOString(),
      reviewed_by: auth.user.id,
    })
    .eq("id", parsed.data.id)
    .select("id")
    .maybeSingle();
  if (error || !data) return FAILED;
  await audit(auth.user, "submission_review", { type: "submission", id: parsed.data.id });
  refresh();
  return { status: "ok", message: "Отзыв отправлен ученику" };
}

export async function reviewEssay(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth || !auth.tracks.includes("essay")) return NO_ACCESS;
  const parsed = reviewSchema.safeParse({ id: fd.get("id"), feedback: fd.get("feedback") ?? "" });
  if (!parsed.success) return { status: "error", message: "Проверьте поля", fieldErrors: fieldErrorsOf(parsed.error.issues) };

  const { data: visible } = await auth.supabase
    .from("essays")
    .select("id")
    .eq("id", parsed.data.id)
    .neq("status", "draft")
    .maybeSingle();
  if (!visible) return NO_ACCESS;

  const { data, error } = await createAdminClient()
    .from("essays")
    .update({
      feedback: parsed.data.feedback,
      status: "reviewed",
      reviewed_at: new Date().toISOString(),
      reviewed_by: auth.user.id,
    })
    .eq("id", parsed.data.id)
    .select("title")
    .maybeSingle();
  if (error || !data) return FAILED;
  await audit(auth.user, "essay_review", { type: "essay", id: parsed.data.id, label: data.title });
  refresh();
  return { status: "ok", message: "Разбор отправлен ученику" };
}

// ---------------------------------------------------------------------------
// Задания из курсов кабинета
// ---------------------------------------------------------------------------

/** Отклик наставника на задание из курса. Видимость работы проверяет RLS (staff_can по направлению). */
export async function reviewCourseWork(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth) return NO_ACCESS;
  const parsed = reviewSchema.safeParse({ id: fd.get("id"), feedback: fd.get("feedback") ?? "" });
  if (!parsed.success) return { status: "error", message: "Проверьте поля", fieldErrors: fieldErrorsOf(parsed.error.issues) };

  const { data: visible } = await auth.supabase
    .from("course_work")
    .select("id, track, step_id")
    .eq("id", parsed.data.id)
    .maybeSingle();
  if (!visible || !auth.tracks.includes(visible.track)) return NO_ACCESS;

  const { error } = await createAdminClient()
    .from("course_work")
    .update({
      feedback: parsed.data.feedback,
      status: "reviewed",
      reviewed_at: new Date().toISOString(),
      reviewed_by: auth.user.id,
    })
    .eq("id", parsed.data.id);
  if (error) return FAILED;
  await audit(auth.user, "course_work_review", { type: "course_work", id: parsed.data.id, label: visible.step_id });
  refresh();
  return { status: "ok", message: "Отклик отправлен ученику" };
}

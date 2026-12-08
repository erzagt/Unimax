"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { fieldErrorsOf, type ActionState } from "@/lib/action-state";
import { audit } from "@/lib/admin/audit";
import { getAuth } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { publishedMocks } from "@/lib/sat/bank";
import { assignmentSchema, idSchema, lessonSchema, reviewSchema } from "@/lib/validation/cabinet";

const NO_ACCESS: ActionState = { status: "error", message: "Нет доступа" };
const FAILED: ActionState = { status: "error", message: "Не удалось сохранить" };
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
  });
  if (!parsed.success) return { status: "error", message: "Проверьте поля", fieldErrors: fieldErrorsOf(parsed.error.issues) };
  const v = parsed.data;
  if (!auth.tracks.includes(v.track)) return NO_TRACK;
  const row = {
    title: v.title,
    track: v.track,
    starts_at: v.startsAt,
    duration_min: v.durationMin,
    location: v.location,
    materials: v.materials,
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
  const row = { title: v.title, track, body: v.body, due_at: v.dueAt, mock_id: v.mockId, mock_mode: mockMode };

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

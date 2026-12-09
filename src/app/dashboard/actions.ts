"use server";

import { logActivity } from "@/lib/cabinet/activity";
import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { ADMISSIONS_CALENDAR } from "@content/admissions";
import { fieldErrorsOf, type ActionState } from "@/lib/action-state";
import { getSession, hasCabinet } from "@/lib/auth";
import { wordCount, type EssayStatus } from "@/lib/cabinet/shared";
import { parseFilesField, type StoredFile } from "@/lib/files";
import { removeReplacedFiles, verifyFiles } from "@/lib/files-server";
import { rateLimit } from "@/lib/rate-limit";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  deadlineSchema,
  deadlineStatusSchema,
  essaySchema,
  homeworkSchema,
  idSchema,
} from "@/lib/validation/cabinet";

const NO_ACCESS: ActionState = { status: "error", message: "Нет доступа. Обнови страницу и войди заново." };
const TOO_MANY: ActionState = { status: "error", message: "Слишком много действий подряд. Попробуй через несколько минут." };
const FAILED: ActionState = { status: "error", message: "Не удалось сохранить. Попробуй ещё раз." };

const MAX_ESSAYS = 30;
const MAX_DEADLINES = 60;
const MIN_ESSAY_WORDS = 50;

/** Ученик с доступом к учебным разделам. */
async function student() {
  const s = await getSession();
  return s && hasCabinet(s) ? s : null;
}

// ---------------------------------------------------------------------------
// Домашние задания
// ---------------------------------------------------------------------------

/** Сдать (или пересдать после проверки) домашнее задание. */
export async function submitHomework(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const s = await student();
  if (!s) return NO_ACCESS;
  if (!(await rateLimit(`cab:hw:${s.user.id}`, 30, 60 * 60))) return TOO_MANY;

  const parsed = homeworkSchema.safeParse({
    assignmentId: fd.get("assignmentId"),
    answer: fd.get("answer") ?? "",
    link: fd.get("link") ?? "",
    files: parseFilesField(fd.get("files")),
  });
  if (!parsed.success) return { status: "error", message: "Проверь поля", fieldErrors: fieldErrorsOf(parsed.error.issues) };
  const v = parsed.data;

  // Задание видно ученику (RLS) — значит, его можно сдавать.
  const { data: assignment } = await s.supabase
    .from("assignments")
    .select("id, mock_id")
    .eq("id", v.assignmentId)
    .maybeSingle<{ id: string; mock_id: string | null }>();
  if (!assignment) return { status: "error", message: "Задание не найдено" };
  // Задание-тест сдаётся только прохождением теста
  if (assignment.mock_id) return { status: "error", message: "Это задание — тест: нажми «Начать тест»." };
  if (!(await verifyFiles(s.user.id, v.files))) {
    return { status: "error", message: "Файлы не загрузились до конца. Прикрепи их ещё раз." };
  }

  const db = createAdminClient();
  const { data: before } = await db
    .from("submissions")
    .select("files")
    .eq("assignment_id", v.assignmentId)
    .eq("student_id", s.user.id)
    .maybeSingle<{ files: StoredFile[] }>();
  const { error } = await db
    .from("submissions")
    .upsert(
      {
        assignment_id: v.assignmentId,
        student_id: s.user.id,
        answer: v.answer,
        link: v.link,
        files: v.files,
        status: "submitted",
        submitted_at: new Date().toISOString(),
      },
      { onConflict: "assignment_id,student_id" },
    );
  if (error) {
    console.error("[cabinet] сдача домашки:", error.message);
    return FAILED;
  }
  await removeReplacedFiles(before?.files ?? [], v.files);
  await logActivity(s.user.id, "homework");
  refresh();
  return { status: "ok", message: "Отправлено. Наставник проверит и оставит отзыв." };
}

// ---------------------------------------------------------------------------
// Эссе
// ---------------------------------------------------------------------------

/** Создать / сохранить черновик / отправить эссе на разбор. */
export async function saveEssay(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const s = await student();
  if (!s) return NO_ACCESS;
  if (!(await rateLimit(`cab:essay:${s.user.id}`, 60, 60 * 60))) return TOO_MANY;

  const parsed = essaySchema.safeParse({
    id: fd.get("id") ?? "",
    title: fd.get("title") ?? "",
    prompt: fd.get("prompt") ?? "",
    body: fd.get("body") ?? "",
    intent: fd.get("intent"),
  });
  if (!parsed.success) return { status: "error", message: "Проверь поля", fieldErrors: fieldErrorsOf(parsed.error.issues) };
  const v = parsed.data;
  const submit = v.intent === "submit";

  if (submit) {
    const words = wordCount(v.body);
    if (words < MIN_ESSAY_WORDS) {
      return {
        status: "error",
        message: `Для разбора нужно хотя бы ${MIN_ESSAY_WORDS} слов (сейчас ${words}).`,
        fieldErrors: { body: "Слишком коротко для разбора" },
      };
    }
    if (!(await rateLimit(`cab:essay-submit:${s.user.id}`, 5, 24 * 60 * 60))) {
      return { status: "error", message: "На разбор можно отправить до 5 эссе в день." };
    }
  }

  const db = createAdminClient();
  const now = new Date().toISOString();
  const fields = {
    title: v.title,
    prompt: v.prompt,
    body: v.body,
    status: (submit ? "submitted" : "draft") satisfies EssayStatus,
    ...(submit ? { submitted_at: now } : {}),
  };

  if (!v.id) {
    const { count } = await s.supabase
      .from("essays")
      .select("id", { count: "exact", head: true })
      .eq("student_id", s.user.id);
    if ((count ?? 0) >= MAX_ESSAYS) return { status: "error", message: `Не больше ${MAX_ESSAYS} эссе в кабинете.` };

    const { data, error } = await db
      .from("essays")
      .insert({ ...fields, student_id: s.user.id })
      .select("id")
      .single();
    if (error || !data) {
      console.error("[cabinet] новое эссе:", error?.message);
      return FAILED;
    }
    await logActivity(s.user.id, "essay");
    redirect(`/dashboard/essays/${data.id}`);
  }

  const { data: current } = await s.supabase
    .from("essays")
    .select("id, status")
    .eq("id", v.id)
    .eq("student_id", s.user.id)
    .maybeSingle();
  if (!current) return { status: "error", message: "Эссе не найдено" };
  if (current.status === "submitted") {
    return { status: "error", message: "Эссе сейчас на разборе. Изменить его можно после ответа наставника." };
  }

  const { error } = await db.from("essays").update(fields).eq("id", v.id).eq("student_id", s.user.id);
  if (error) {
    console.error("[cabinet] сохранение эссе:", error.message);
    return FAILED;
  }
  await logActivity(s.user.id, "essay");
  refresh();
  return {
    status: "ok",
    message: submit ? "Отправлено на разбор. Ответ появится здесь же." : "Черновик сохранён",
  };
}

/** Удалить эссе (не во время разбора). */
export async function deleteEssay(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const s = await student();
  if (!s) return NO_ACCESS;
  const parsed = idSchema.safeParse({ id: fd.get("id") });
  if (!parsed.success) return FAILED;

  const { data: current } = await s.supabase
    .from("essays")
    .select("status")
    .eq("id", parsed.data.id)
    .eq("student_id", s.user.id)
    .maybeSingle();
  if (!current) return { status: "error", message: "Эссе не найдено" };
  if (current.status === "submitted") return { status: "error", message: "Нельзя удалить эссе во время разбора." };

  const { error } = await createAdminClient()
    .from("essays")
    .delete()
    .eq("id", parsed.data.id)
    .eq("student_id", s.user.id);
  if (error) return FAILED;
  redirect("/dashboard/essays");
}

// ---------------------------------------------------------------------------
// Дедлайны (доступны и бесплатному аккаунту)
// ---------------------------------------------------------------------------

async function signedIn() {
  const s = await getSession();
  return s && !s.blocked ? s : null;
}

export async function addDeadline(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const s = await signedIn();
  if (!s) return NO_ACCESS;
  if (!(await rateLimit(`cab:deadline:${s.user.id}`, 60, 60 * 60))) return TOO_MANY;

  const parsed = deadlineSchema.safeParse({
    university: fd.get("university") ?? "",
    program: fd.get("program") ?? "",
    round: fd.get("round"),
    dueOn: fd.get("dueOn") ?? "",
    note: fd.get("note") ?? "",
  });
  if (!parsed.success) return { status: "error", message: "Проверь поля", fieldErrors: fieldErrorsOf(parsed.error.issues) };
  const v = parsed.data;

  const { count } = await s.supabase
    .from("deadlines")
    .select("id", { count: "exact", head: true })
    .eq("student_id", s.user.id);
  if ((count ?? 0) >= MAX_DEADLINES) return { status: "error", message: `Не больше ${MAX_DEADLINES} дедлайнов.` };

  const { error } = await s.supabase.from("deadlines").insert({
    student_id: s.user.id,
    university: v.university,
    program: v.program,
    round: v.round,
    due_on: v.dueOn,
    note: v.note,
  });
  if (error) {
    console.error("[cabinet] новый дедлайн:", error.message);
    return FAILED;
  }
  refresh();
  return { status: "ok", message: "Добавлено" };
}

/** Добавить событие из календаря сезона в свои дедлайны. */
export async function addCalendarDeadline(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const s = await signedIn();
  if (!s) return NO_ACCESS;
  if (!(await rateLimit(`cab:deadline:${s.user.id}`, 60, 60 * 60))) return TOO_MANY;

  const id = String(fd.get("eventId") ?? "");
  const event = ADMISSIONS_CALENDAR.find((e) => e.id === id);
  if (!event) return FAILED;

  const { data: existing, count } = await s.supabase
    .from("deadlines")
    .select("university, due_on", { count: "exact" })
    .eq("student_id", s.user.id);
  if ((existing ?? []).some((d) => d.university === event.org && d.due_on === event.date)) {
    return { status: "ok", message: "Уже в твоих дедлайнах" };
  }
  if ((count ?? 0) >= MAX_DEADLINES) return { status: "error", message: `Не больше ${MAX_DEADLINES} дедлайнов.` };

  const { error } = await s.supabase.from("deadlines").insert({
    student_id: s.user.id,
    university: event.org.slice(0, 150),
    program: event.what.slice(0, 150),
    round: "other",
    due_on: event.date,
    note: "Из календаря сезона UniMax — сверь дату на сайте вуза.",
  });
  if (error) {
    console.error("[cabinet] дедлайн из календаря:", error.message);
    return FAILED;
  }
  refresh();
  return { status: "ok", message: "Добавлено в мои дедлайны" };
}

export async function setDeadlineStatus(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const s = await signedIn();
  if (!s) return NO_ACCESS;
  const parsed = deadlineStatusSchema.safeParse({ id: fd.get("id"), status: fd.get("status") });
  if (!parsed.success) return FAILED;
  const { error } = await s.supabase
    .from("deadlines")
    .update({ status: parsed.data.status })
    .eq("id", parsed.data.id)
    .eq("student_id", s.user.id);
  if (error) return FAILED;
  refresh();
  return { status: "ok", message: "Сохранено" };
}

export async function deleteDeadline(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const s = await signedIn();
  if (!s) return NO_ACCESS;
  const parsed = idSchema.safeParse({ id: fd.get("id") });
  if (!parsed.success) return FAILED;
  const { error } = await s.supabase.from("deadlines").delete().eq("id", parsed.data.id).eq("student_id", s.user.id);
  if (error) return FAILED;
  refresh();
  return { status: "ok", message: "Удалено" };
}

"use server";

import { logActivity } from "@/lib/cabinet/activity";
import { getSession, hasCabinet, type Session } from "@/lib/auth";
import { getCourse, getStep, gradePractice, stepStates } from "@/lib/course";
import type { CourseStep } from "@/lib/course/build";
import { PROGRESS_COLUMNS, type PracticeResult, type StepProgress } from "@/lib/course/types";
import type { StoredFile } from "@/lib/files";
import { removeReplacedFiles, verifyFiles } from "@/lib/files-server";
import { rateLimit } from "@/lib/rate-limit";
import type { Answers } from "@/lib/sat/score";
import { createAdminClient } from "@/lib/supabase/admin";
import { coursePracticeSchema, courseWorkSchema } from "@/lib/validation/course";

export type PracticeSubmit = ({ ok: true } & PracticeResult) | { ok: false; error: string };
export type WorkSubmit = { ok: true; submittedAt: string } | { ok: false; error: string };

type Access = { ok: true; db: ReturnType<typeof createAdminClient>; progress: Map<string, StepProgress> } | { ok: false; error: string };

/** Ученик с доступом и открытый для него шаг. Читает прогресс через service role. */
async function stepAccess(session: Session, step: CourseStep): Promise<Access> {
  const db = createAdminClient();
  const [p, w] = await Promise.all([
    db.from("course_progress").select(PROGRESS_COLUMNS).eq("user_id", session.user.id),
    db.from("course_work").select("step_id").eq("user_id", session.user.id),
  ]);
  if (p.error) {
    console.error("[course] не удалось прочитать прогресс:", p.error.message);
    return { ok: false, error: "Не удалось сохранить результат. Попробуй ещё раз." };
  }
  if (w.error) console.error("[course] не удалось прочитать задания:", w.error.message);
  const progress = new Map(((p.data ?? []) as StepProgress[]).map((r) => [r.step_id, r]));
  const works = new Set((w.data ?? []).map((r) => r.step_id as string));
  const state = stepStates(progress, works, session.role !== "student", Date.now()).get(step.id);
  if (!state || (state.kind !== "open" && state.kind !== "done")) return { ok: false, error: "Этот шаг ещё закрыт." };
  return { ok: true, db, progress };
}

/**
 * Сдача теста шага. Ответы проверяет сервер, результат пишет service role:
 * ученик не может сам поставить себе балл. Первая попытка сохраняется отдельно —
 * наставник видит, как ученик понял тему с первого раза.
 */
export async function submitCoursePractice(input: unknown): Promise<PracticeSubmit> {
  const parsed = coursePracticeSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Не удалось проверить ответы. Обнови страницу и попробуй ещё раз." };

  const session = await getSession();
  if (!session || session.blocked) return { ok: false, error: "Войди в аккаунт, чтобы сдать практику." };
  if (!hasCabinet(session)) return { ok: false, error: "Курс открыт для учеников UniMax." };

  const step = getStep(parsed.data.stepId);
  if (!step || step.practice.length === 0) return { ok: false, error: "Такого шага нет." };

  if (!(await rateLimit(`course:submit:${session.user.id}`, 40, 60 * 60))) {
    return { ok: false, error: "Слишком много попыток подряд. Попробуй через час." };
  }

  const access = await stepAccess(session, step);
  if (!access.ok) return access;

  const known = new Set(step.practice.map((q) => q.id));
  const answers: Answers = Object.fromEntries(Object.entries(parsed.data.answers).filter(([id]) => known.has(id)));
  if (Object.keys(answers).length < step.practice.length) {
    return { ok: false, error: "Ответь на все вопросы, потом сдавай." };
  }

  const { correct, review } = gradePractice(step, answers);
  const total = step.practice.length;
  const prev = access.progress.get(step.id);
  const best = Math.max(correct, prev?.best_correct ?? 0);
  const attempts = (prev?.attempts ?? 0) + 1;
  const now = new Date().toISOString();

  const { error } = await access.db.from("course_progress").upsert(
    {
      user_id: session.user.id,
      step_id: step.id,
      attempts,
      first_correct: prev?.first_correct ?? correct,
      best_correct: best,
      last_correct: correct,
      total,
      last_answers: answers,
      completed_at: prev?.completed_at ?? now,
      updated_at: now,
    },
    { onConflict: "user_id,step_id" },
  );
  if (error) {
    console.error("[course] не удалось сохранить прогресс:", error.message);
    return { ok: false, error: "Не удалось сохранить результат. Нажми «Проверить» ещё раз." };
  }

  await logActivity(session.user.id, "course");
  return { ok: true, correct, total, review, best, attempts };
}

/**
 * Сдача письменного задания шага. Текст пишет сам ученик; сдать можно заново —
 * работа снова уходит наставнику, его прошлый отклик остаётся виден.
 */
export async function submitCourseWork(input: unknown): Promise<WorkSubmit> {
  const parsed = courseWorkSchema.safeParse(input);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const known = issue?.path[0] === "body" || issue?.path[0] === "files";
    return { ok: false, error: known ? issue.message : "Не удалось отправить задание. Обнови страницу." };
  }

  const session = await getSession();
  if (!session || session.blocked) return { ok: false, error: "Войди в аккаунт, чтобы сдать задание." };
  if (!hasCabinet(session)) return { ok: false, error: "Курс открыт для учеников UniMax." };

  const step = getStep(parsed.data.stepId);
  if (!step?.task) return { ok: false, error: "В этом шаге нет задания." };
  const course = getCourse(step.course);
  if (!course) return { ok: false, error: "Такого шага нет." };

  if (!(await rateLimit(`course:work:${session.user.id}`, 30, 60 * 60))) {
    return { ok: false, error: "Слишком много отправок подряд. Попробуй через час." };
  }

  const access = await stepAccess(session, step);
  if (!access.ok) return access;

  // Чеклист — только пункты этого задания
  const items = step.task.checklist?.length ?? 0;
  const checklist = Object.fromEntries(
    Object.entries(parsed.data.checklist).filter(([k]) => Number(k) >= 0 && Number(k) < items),
  );

  if (!(await verifyFiles(session.user.id, parsed.data.files))) {
    return { ok: false, error: "Файлы не загрузились до конца. Прикрепи их ещё раз." };
  }
  const { data: before } = await access.db
    .from("course_work")
    .select("files")
    .eq("user_id", session.user.id)
    .eq("step_id", step.id)
    .maybeSingle<{ files: StoredFile[] }>();

  const now = new Date().toISOString();
  const { error } = await access.db.from("course_work").upsert(
    {
      user_id: session.user.id,
      step_id: step.id,
      track: course.track,
      body: parsed.data.body,
      checklist,
      files: parsed.data.files,
      status: "submitted",
      submitted_at: now,
      updated_at: now,
    },
    { onConflict: "user_id,step_id" },
  );
  if (error) {
    console.error("[course] не удалось сохранить задание:", error.message);
    return { ok: false, error: "Не удалось отправить задание. Попробуй ещё раз." };
  }
  await removeReplacedFiles(before?.files ?? [], parsed.data.files);
  await logActivity(session.user.id, "course");
  return { ok: true, submittedAt: now };
}

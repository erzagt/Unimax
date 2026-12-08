"use server";

import { getSession, hasCabinet } from "@/lib/auth";
import { getStep, gradePractice, stepStates } from "@/lib/course";
import { PROGRESS_COLUMNS, type PracticeResult, type StepProgress } from "@/lib/course/types";
import { rateLimit } from "@/lib/rate-limit";
import type { Answers } from "@/lib/sat/score";
import { createAdminClient } from "@/lib/supabase/admin";
import { coursePracticeSchema } from "@/lib/validation/course";

export type PracticeSubmit = ({ ok: true } & PracticeResult) | { ok: false; error: string };

/**
 * Сдача практики шага курса. Ответы проверяет сервер, результат пишет service role:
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
  if (!step) return { ok: false, error: "Такого шага нет." };

  if (!(await rateLimit(`course:submit:${session.user.id}`, 40, 60 * 60))) {
    return { ok: false, error: "Слишком много попыток подряд. Попробуй через час." };
  }

  const db = createAdminClient();
  const { data: rows, error: readError } = await db
    .from("course_progress")
    .select(PROGRESS_COLUMNS)
    .eq("user_id", session.user.id);
  if (readError) {
    console.error("[course] не удалось прочитать прогресс:", readError.message);
    return { ok: false, error: "Не удалось сохранить результат. Попробуй ещё раз." };
  }
  const progress = new Map(((rows ?? []) as StepProgress[]).map((r) => [r.step_id, r]));
  const staff = session.role !== "student";
  const state = stepStates(progress, staff, Date.now()).get(step.id);
  if (!state || (state.kind !== "open" && state.kind !== "done")) {
    return { ok: false, error: "Этот шаг ещё закрыт." };
  }

  const known = new Set(step.practice.map((q) => q.id));
  const answers: Answers = Object.fromEntries(Object.entries(parsed.data.answers).filter(([id]) => known.has(id)));
  if (Object.keys(answers).length < step.practice.length) {
    return { ok: false, error: "Ответь на все вопросы, потом сдавай." };
  }

  const { correct, review } = gradePractice(step, answers);
  const total = step.practice.length;
  const prev = progress.get(step.id);
  const best = Math.max(correct, prev?.best_correct ?? 0);
  const attempts = (prev?.attempts ?? 0) + 1;
  const now = new Date().toISOString();

  const { error } = await db.from("course_progress").upsert(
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

  return { ok: true, correct, total, review, best, attempts };
}

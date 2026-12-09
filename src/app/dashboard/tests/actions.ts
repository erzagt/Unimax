"use server";

import { logActivity } from "@/lib/cabinet/activity";
import { getSession } from "@/lib/auth";
import { rateLimit } from "@/lib/rate-limit";
import { gradeSections, toPublic } from "@/lib/sat/bank";
import { grade } from "@/lib/sat/grade";
import { mockAccess, mockResultText, reviewLockedNote } from "@/lib/sat/mock-access";
import type { Answers } from "@/lib/sat/score";
import { createAdminClient } from "@/lib/supabase/admin";
import type { PublicQuestion } from "@/lib/sat/types";
import { mockModuleSchema, mockSubmitSchema } from "@/lib/validation/sat";
import type { SubmitResult } from "@/app/tools/sat-mini/actions";

/**
 * Сдача пробника из банка. Проверка — на сервере; попытка сохраняется в кабинете,
 * а если пробник задан домашкой — результат сразу становится сдачей задания.
 */
export async function submitMock(input: unknown): Promise<SubmitResult & { lockedNote?: string | null }> {
  const parsed = mockSubmitSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Не удалось проверить ответы. Обнови страницу и попробуй ещё раз." };
  const { mockId, assignmentId, mode, durationSec } = parsed.data;

  const session = await getSession();
  if (!session || session.blocked) return { ok: false, error: "Войди в аккаунт, чтобы сдать тест." };
  if (!(await rateLimit(`mock:submit:${session.user.id}`, 10, 60 * 60))) {
    return { ok: false, error: "Слишком много попыток подряд. Попробуй через час." };
  }

  const access = await mockAccess(session, mockId, assignmentId);
  if (!access.ok) return { ok: false, error: "Этот тест сейчас недоступен." };
  if (!access.modes.includes(mode)) return { ok: false, error: "Этот режим теста недоступен." };
  if (access.homework && access.doneAttemptId !== null) {
    return { ok: false, error: "Эта домашка уже сдана — результат в карточке задания." };
  }

  const loadedSections = access.loaded.sections.filter((s) => (mode === "full" ? true : s.id === mode));
  // Маршрут адаптивного раздела сервер считает сам — по ответам модуля 1
  const sections = gradeSections(loadedSections, parsed.data.answers);
  const known = new Set(sections.flatMap((s) => s.questions.map((q) => q.id)));
  const answers: Answers = Object.fromEntries(Object.entries(parsed.data.answers).filter(([id]) => known.has(id)));
  const g = grade(mode, sections, answers);
  const summary = { mode: g.mode, sections: g.sections, range: g.range, correct: g.correct, total: g.total };
  const title = access.loaded.mock.title;
  const now = new Date().toISOString();

  const db = createAdminClient();
  const { data: attempt, error } = await db
    .from("sat_attempts")
    .insert({
      test_id: "mock",
      mock_id: mockId,
      assignment_id: access.homework?.id ?? null,
      user_id: session.user.id,
      unlocked_at: now,
      answers,
      correct: summary.correct,
      total: summary.total,
      score_low: summary.range.low,
      score_high: summary.range.high,
      duration_sec: durationSec,
      details: { sections: summary.sections, mode, title },
    })
    .select("id")
    .single();
  if (error || !attempt) {
    console.error("[mock] не удалось сохранить попытку:", error?.message);
    return { ok: false, error: "Не удалось сохранить результат. Нажми «Сдать тест» ещё раз." };
  }

  if (access.homework) {
    const { error: subError } = await db.from("submissions").upsert(
      {
        assignment_id: access.homework.id,
        student_id: session.user.id,
        answer: mockResultText(title, summary, durationSec),
        link: null,
        attempt_id: attempt.id,
        status: "reviewed",
        submitted_at: now,
        reviewed_at: now,
      },
      { onConflict: "assignment_id,student_id" },
    );
    if (subError) console.error("[mock] не удалось записать сдачу домашки:", subError.message);
  }

  await logActivity(session.user.id, access.homework ? "homework" : "test");
  const lockedNote = reviewLockedNote(access.homework);
  return {
    ok: true,
    attemptId: attempt.id as string,
    summary,
    lockedNote,
    ...(lockedNote ? {} : { unlocked: { review: g.review, skills: g.skills } }),
  };
}

/**
 * Конец модуля 1 адаптивного раздела: сервер проверяет модуль 1 и отдаёт
 * лёгкий или сложный модуль 2 (без ответов). Какой именно — ученику не говорим,
 * как на настоящем SAT; при сдаче маршрут пересчитывается заново.
 */
export async function startModule2(
  input: unknown,
): Promise<{ ok: true; questions: PublicQuestion[] } | { ok: false; error: string }> {
  const parsed = mockModuleSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Не удалось загрузить модуль 2. Обнови страницу и попробуй ещё раз." };
  const { mockId, assignmentId, mode, section } = parsed.data;

  const session = await getSession();
  if (!session || session.blocked) return { ok: false, error: "Войди в аккаунт, чтобы продолжить тест." };
  if (!(await rateLimit(`mock:module:${session.user.id}`, 30, 60 * 60))) {
    return { ok: false, error: "Слишком много попыток подряд. Попробуй через час." };
  }

  const access = await mockAccess(session, mockId, assignmentId);
  if (!access.ok || !access.modes.includes(mode)) return { ok: false, error: "Этот тест сейчас недоступен." };
  if (access.homework && access.doneAttemptId !== null) {
    return { ok: false, error: "Эта домашка уже сдана — результат в карточке задания." };
  }
  const s = access.loaded.sections.find((x) => x.id === section);
  if (!s || !s.adaptive || (mode !== "full" && mode !== section)) {
    return { ok: false, error: "В этом разделе нет второго модуля." };
  }
  const [graded] = gradeSections([s], parsed.data.answers);
  return { ok: true, questions: graded.questions.slice(s.questions.length).map(toPublic) };
}

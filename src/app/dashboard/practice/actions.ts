"use server";

import { z } from "zod";
import { getSession, hasCabinet } from "@/lib/auth";
import { logActivity } from "@/lib/cabinet/activity";
import { dayKey } from "@/lib/cabinet/shared";
import { getItem } from "@/lib/practice/bank";
import { isPracticeMode } from "@/lib/practice/daily";
import type { PracticeAnswerResult } from "@/lib/practice/types";
import { rateLimit } from "@/lib/rate-limit";
import { isCorrect } from "@/lib/sat/grade";
import { createAdminClient } from "@/lib/supabase/admin";

const answerSchema = z.object({
  mode: z.string().trim().min(1).max(40),
  itemId: z.string().trim().min(1).max(80),
  answer: z.string().trim().min(1).max(20),
});

/**
 * Ответ на задачу тренировки дня. Проверяет сервер: задача должна быть в сегодняшнем наборе ученика,
 * отвечать на неё можно один раз в день (повторный запрос вернёт тот же разбор).
 */
export async function answerPractice(input: unknown): Promise<PracticeAnswerResult> {
  const parsed = answerSchema.safeParse(input);
  if (!parsed.success || !isPracticeMode(parsed.data.mode)) return { ok: false, error: "Не удалось прочитать ответ." };
  const { mode, itemId, answer } = parsed.data;

  const session = await getSession();
  if (!session || session.blocked) return { ok: false, error: "Войдите в аккаунт." };
  if (!hasCabinet(session)) return { ok: false, error: "Тренировка открыта для учеников UniMax." };
  const userId = session.user.id;
  if (!(await rateLimit(`practice:${userId}`, 300, 60 * 60))) {
    return { ok: false, error: "Слишком много ответов подряд. Передохни немного." };
  }

  const q = getItem(itemId);
  if (!q) return { ok: false, error: "Задача не найдена." };

  const db = createAdminClient();
  const day = dayKey(new Date());
  const { data: set } = await db
    .from("practice_sets")
    .select("items")
    .eq("user_id", userId)
    .eq("day", day)
    .eq("mode", mode)
    .maybeSingle<{ items: string[] }>();
  if (!set?.items.includes(itemId)) return { ok: false, error: "Этой задачи нет в сегодняшней тренировке. Обнови страницу." };

  const review = (chosen: string, correct: boolean) => ({
    ok: true as const,
    id: itemId,
    chosen,
    correct,
    answer: q.answer,
    explanation: q.explanation,
  });

  const { data: prev } = await db
    .from("practice_answers")
    .select("answer, correct")
    .eq("user_id", userId)
    .eq("item_id", itemId)
    .eq("day", day)
    .maybeSingle<{ answer: string; correct: boolean }>();
  if (prev) return review(prev.answer, prev.correct);

  const chosen = q.choices ? answer.toUpperCase() : answer;
  if (q.choices && !["A", "B", "C", "D"].includes(chosen)) return { ok: false, error: "Выбери вариант A–D." };
  const correct = isCorrect(q, chosen);
  const { error } = await db
    .from("practice_answers")
    .insert({ user_id: userId, item_id: itemId, skill: q.skill, day, answer: chosen, correct });
  if (error && error.code !== "23505") {
    console.error("[practice] answer:", error.message);
    return { ok: false, error: "Не удалось сохранить ответ. Попробуй ещё раз." };
  }
  await logActivity(userId, "practice");
  return review(chosen, correct);
}

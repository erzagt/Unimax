"use server";

import { logActivity } from "@/lib/cabinet/activity";
import { z } from "zod";
import { getSession, hasCabinet } from "@/lib/auth";
import { rateLimit } from "@/lib/rate-limit";
import { createAdminClient } from "@/lib/supabase/admin";
import { VOCAB_BY_KEY } from "@/lib/vocab/words";

export type VocabResult = { ok: true } | { ok: false; error: string };

const markSchema = z.object({
  word: z.string().trim().toLowerCase().max(40),
  result: z.enum(["known", "learning"]),
});

/**
 * Ответ на карточку: «Помню» (known) или «Ещё учу» (learning).
 * Отмечать можно только слово, которое уже открыто ученику (есть строка прогресса).
 */
export async function markWord(input: unknown): Promise<VocabResult> {
  const parsed = markSchema.safeParse(input);
  if (!parsed.success || !VOCAB_BY_KEY.has(parsed.data.word)) return { ok: false, error: "Слово не найдено." };
  const session = await getSession();
  if (!session || session.blocked) return { ok: false, error: "Войдите в аккаунт." };
  if (!hasCabinet(session)) return { ok: false, error: "Словарь открыт для учеников UniMax." };
  if (!(await rateLimit(`vocab:${session.user.id}`, 400, 60 * 60))) {
    return { ok: false, error: "Слишком много ответов подряд. Передохни немного." };
  }

  const db = createAdminClient();
  const { data: row } = await db
    .from("vocab_progress")
    .select("seen_count, status")
    .eq("user_id", session.user.id)
    .eq("word", parsed.data.word)
    .maybeSingle<{ seen_count: number; status: string }>();
  if (!row) return { ok: false, error: "Это слово ещё не открыто." };

  const now = new Date().toISOString();
  const known = parsed.data.result === "known";
  const { error } = await db
    .from("vocab_progress")
    .update({
      status: parsed.data.result,
      last_seen: now,
      seen_count: row.seen_count + 1,
      known_at: known ? now : null,
    })
    .eq("user_id", session.user.id)
    .eq("word", parsed.data.word);
  if (error) {
    console.error("[vocab] markWord:", error.message);
    return { ok: false, error: "Не удалось сохранить. Попробуй ещё раз." };
  }
  await logActivity(session.user.id, "vocab");
  return { ok: true };
}

/** Вернуть выученное слово в изучение (со страницы «Мои слова»). */
export async function unlearnWord(input: unknown): Promise<VocabResult> {
  const parsed = z.object({ word: z.string().trim().toLowerCase().max(40) }).safeParse(input);
  if (!parsed.success || !VOCAB_BY_KEY.has(parsed.data.word)) return { ok: false, error: "Слово не найдено." };
  const session = await getSession();
  if (!session || session.blocked) return { ok: false, error: "Войдите в аккаунт." };
  if (!hasCabinet(session)) return { ok: false, error: "Словарь открыт для учеников UniMax." };
  if (!(await rateLimit(`vocab:${session.user.id}`, 400, 60 * 60))) {
    return { ok: false, error: "Слишком много действий подряд." };
  }
  const { error } = await createAdminClient()
    .from("vocab_progress")
    .update({ status: "learning", known_at: null })
    .eq("user_id", session.user.id)
    .eq("word", parsed.data.word)
    .eq("status", "known");
  if (error) {
    console.error("[vocab] unlearnWord:", error.message);
    return { ok: false, error: "Не удалось сохранить. Попробуй ещё раз." };
  }
  return { ok: true };
}

"use server";

import { insertSatLead } from "@/lib/leads";
import { clientIp, hashKey, rateLimit } from "@/lib/rate-limit";
import { grade } from "@/lib/sat/grade";
import { RW_DIAGNOSTIC_ID, rwDiagnostic } from "@/lib/sat/rw-diagnostic";
import type { Answers, ReviewItem, SkillStat, Summary } from "@/lib/sat/score";
import { createAdminClient, isServiceRoleConfigured } from "@/lib/supabase/admin";
import { satSubmitSchema, satUnlockRequestSchema } from "@/lib/validation/sat";

export type SubmitResult =
  | { ok: true; attemptId: string | null; summary: Summary }
  | { ok: false; error: string };

export type UnlockResult =
  | { ok: true; review: ReviewItem[]; skills: SkillStat[] }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };

const KNOWN_IDS = new Set(rwDiagnostic.map((q) => q.id));

/** Оставляет только ответы на вопросы этого теста. */
function clean(answers: Answers): Answers {
  return Object.fromEntries(Object.entries(answers).filter(([id]) => KNOWN_IDS.has(id)));
}

/**
 * Проверка теста на сервере. Сохраняем попытку (без личных данных),
 * возвращаем только итог — без правильных ответов.
 */
export async function submitSatTest(input: unknown): Promise<SubmitResult> {
  const parsed = satSubmitSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Не удалось проверить ответы. Обнови страницу и попробуй ещё раз." };

  const ip = await clientIp();
  if (!(await rateLimit(`sat:submit:${hashKey(ip)}`, 10, 60 * 60))) {
    return { ok: false, error: "Слишком много попыток подряд. Попробуй через час." };
  }

  const answers = clean(parsed.data.answers);
  const result = grade(rwDiagnostic, answers);
  const summary: Summary = {
    correct: result.correct,
    total: result.total,
    range: result.range,
    domains: result.domains,
  };

  if (!isServiceRoleConfigured()) return { ok: true, attemptId: null, summary };

  const { data, error } = await createAdminClient()
    .from("sat_attempts")
    .insert({
      test_id: RW_DIAGNOSTIC_ID,
      answers,
      correct: result.correct,
      total: result.total,
      score_low: result.range.low,
      score_high: result.range.high,
      duration_sec: parsed.data.durationSec,
    })
    .select("id")
    .single();

  if (error) {
    console.error("[sat] не удалось сохранить попытку:", error);
    return { ok: true, attemptId: null, summary };
  }
  return { ok: true, attemptId: data.id as string, summary };
}

function fieldErrorsOf(issues: { path: PropertyKey[]; message: string }[]) {
  const out: Record<string, string> = {};
  for (const i of issues) out[String(i.path[0] ?? "form")] ??= i.message;
  return out;
}

const UNLOCK_FAILED = "Не удалось открыть разбор. Попробуй ещё раз или напиши нам в Telegram/WhatsApp.";

/** Открывает разбор: сохраняет заявку (source = sat-mini) и привязывает к ней попытку. */
export async function unlockSatReview(input: unknown): Promise<UnlockResult> {
  const parsed = satUnlockRequestSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Проверь поля формы.", fieldErrors: fieldErrorsOf(parsed.error.issues) };
  const req = parsed.data;
  if (req.website) return { ok: false, error: UNLOCK_FAILED };
  if (!isServiceRoleConfigured()) return { ok: false, error: UNLOCK_FAILED };

  const contact = (req.contact.phone ?? req.contact.telegram ?? "").toLowerCase();
  const ip = await clientIp();
  const [ipOk, contactOk] = await Promise.all([
    rateLimit(`sat:unlock:ip:${hashKey(ip)}`, 5, 10 * 60),
    rateLimit(`sat:unlock:contact:${hashKey(contact)}`, 5, 24 * 60 * 60),
  ]);
  if (!ipOk || !contactOk) return { ok: false, error: "Слишком много запросов. Попробуй позже." };

  const db = createAdminClient();
  const { data: attempt, error } = await db
    .from("sat_attempts")
    .select("id, answers, correct, total, score_low, score_high, duration_sec, lead_id")
    .eq("id", req.attemptId)
    .eq("test_id", RW_DIAGNOSTIC_ID)
    .maybeSingle();
  if (error || !attempt) {
    if (error) console.error("[sat] попытка не найдена:", error);
    return { ok: false, error: "Результат не найден. Пройди тест ещё раз." };
  }

  if (!attempt.lead_id) {
    try {
      const minutes = attempt.duration_sec == null ? null : Math.max(1, Math.round(attempt.duration_sec / 60));
      const comment =
        `Мини-пробник SAT Reading & Writing: ${attempt.correct} из ${attempt.total}, ` +
        `ориентировочно ${attempt.score_low}–${attempt.score_high}` +
        (minutes ? `, время ${minutes} мин.` : ".");
      const leadId = await insertSatLead(req, comment);
      const { error: linkError } = await db
        .from("sat_attempts")
        .update({ lead_id: leadId, unlocked_at: new Date().toISOString() })
        .eq("id", attempt.id);
      if (linkError) console.error("[sat] не удалось привязать заявку:", linkError);
    } catch (err) {
      console.error("[sat] не удалось сохранить заявку:", err);
      return { ok: false, error: UNLOCK_FAILED };
    }
  }

  const result = grade(rwDiagnostic, attempt.answers as Answers);
  return { ok: true, review: result.review, skills: result.skills };
}

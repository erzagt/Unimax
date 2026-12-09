"use server";

import { logActivity } from "@/lib/cabinet/activity";
import { getSession } from "@/lib/auth";
import { insertSatLead } from "@/lib/leads";
import { clientIp, hashKey, rateLimit } from "@/lib/rate-limit";
import { grade } from "@/lib/sat/grade";
import type { Answers, ReviewItem, SkillStat, Summary } from "@/lib/sat/score";
import { modeOfTestId, sectionsFor, TEST_IDS } from "@/lib/sat/tests";
import { SECTION_TITLES, type Mode } from "@/lib/sat/types";
import { createAdminClient, isServiceRoleConfigured } from "@/lib/supabase/admin";
import { satSubmitSchema, satUnlockRequestSchema } from "@/lib/validation/sat";

export type SubmitResult =
  | {
      ok: true;
      attemptId: string | null;
      summary: Summary;
      /** Ученик вошёл в аккаунт: разбор открыт сразу, попытка сохранена в кабинете. */
      unlocked?: { review: ReviewItem[]; skills: SkillStat[] };
    }
  | { ok: false; error: string };

export type UnlockResult =
  | { ok: true; review: ReviewItem[]; skills: SkillStat[] }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };

/** Оставляет только ответы на вопросы выбранных разделов. */
function clean(mode: Mode, answers: Answers): Answers {
  const known = new Set(sectionsFor(mode).flatMap((s) => s.questions.map((q) => q.id)));
  return Object.fromEntries(Object.entries(answers).filter(([id]) => known.has(id)));
}

function summaryOf(result: Summary): Summary {
  const { mode, sections, range, correct, total } = result;
  return { mode, sections, range, correct, total };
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

  const { mode } = parsed.data;
  const answers = clean(mode, parsed.data.answers);
  const graded = grade(mode, sectionsFor(mode), answers);
  const summary = summaryOf(graded);

  if (!isServiceRoleConfigured()) return { ok: true, attemptId: null, summary };

  // Вошедший ученик: привязываем попытку к аккаунту и сразу открываем разбор.
  const session = await getSession();
  const userId = session && !session.blocked ? session.user.id : null;

  const { data, error } = await createAdminClient()
    .from("sat_attempts")
    .insert({
      test_id: TEST_IDS[mode],
      answers,
      correct: summary.correct,
      total: summary.total,
      score_low: summary.range.low,
      score_high: summary.range.high,
      duration_sec: parsed.data.durationSec,
      details: { sections: summary.sections },
      ...(userId ? { user_id: userId, unlocked_at: new Date().toISOString() } : {}),
    })
    .select("id")
    .single();

  const unlocked = userId ? { unlocked: { review: graded.review, skills: graded.skills } } : {};
  if (error) {
    console.error("[sat] не удалось сохранить попытку:", error);
    return { ok: true, attemptId: null, summary, ...unlocked };
  }
  if (userId) await logActivity(userId, "test");
  return { ok: true, attemptId: data.id as string, summary, ...unlocked };
}

function fieldErrorsOf(issues: { path: PropertyKey[]; message: string }[]) {
  const out: Record<string, string> = {};
  for (const i of issues) out[String(i.path[0] ?? "form")] ??= i.message;
  return out;
}

const UNLOCK_FAILED = "Не удалось открыть разбор. Попробуй ещё раз или напиши нам в Telegram/WhatsApp.";

type AttemptRow = {
  id: string;
  test_id: string;
  answers: Answers;
  score_low: number;
  score_high: number;
  duration_sec: number | null;
  lead_id: string | null;
  details: { sections?: Summary["sections"] } | null;
};

/** Комментарий к заявке: результат по разделам, балл и время. */
function leadComment(mode: Mode, a: AttemptRow) {
  const parts = (a.details?.sections ?? []).map(
    (s) => `${SECTION_TITLES[s.section]} ${s.correct}/${s.total} (≈${s.range.low}–${s.range.high})`,
  );
  const minutes = a.duration_sec == null ? null : Math.max(1, Math.round(a.duration_sec / 60));
  const title = mode === "full" ? "Мини-пробник SAT (полный)" : `Мини-пробник SAT ${SECTION_TITLES[mode]}`;
  return (
    `${title}: ${parts.join(", ")}` +
    (mode === "full" ? `; итого ≈${a.score_low}–${a.score_high}` : "") +
    (minutes ? `; время ${minutes} мин.` : ".")
  );
}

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
  const { data, error } = await db
    .from("sat_attempts")
    .select("id, test_id, answers, score_low, score_high, duration_sec, lead_id, details")
    .eq("id", req.attemptId)
    .maybeSingle();
  const attempt = data as AttemptRow | null;
  const mode = attempt ? modeOfTestId(attempt.test_id) : null;
  if (error || !attempt || !mode) {
    if (error) console.error("[sat] попытка не найдена:", error);
    return { ok: false, error: "Результат не найден. Пройди тест ещё раз." };
  }

  if (!attempt.lead_id) {
    try {
      const leadId = await insertSatLead(req, leadComment(mode, attempt));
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

  const result = grade(mode, sectionsFor(mode), attempt.answers);
  return { ok: true, review: result.review, skills: result.skills };
}

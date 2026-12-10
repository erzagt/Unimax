import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { dayKey } from "@/lib/cabinet/shared";
import { weakSkills } from "@/lib/cabinet/home";
import { toPublic } from "@/lib/course/build";
import type { Skill } from "@/lib/sat/types";
import { getItem, pickItem, practiceSkills } from "./bank";
import { hash, rng } from "./rand";
import {
  PRACTICE_DAILY,
  PRACTICE_REVIEW,
  PRACTICE_REVIEW_AFTER,
  PRACTICE_WEAK,
  type PracticeCard,
  type PracticeMode,
} from "./types";

type AnswerRow = { item_id: string; skill: string; day: string; answer: string; correct: boolean };

const DAY = 86_400_000;
const shiftDay = (day: string, n: number) => new Date(Date.parse(`${day}T12:00:00Z`) + n * DAY).toISOString().slice(0, 10);

export function isPracticeMode(v: string): v is PracticeMode {
  return v === "mix" || practiceSkills().includes(v as Skill);
}

/** Ответы ученика за всё время (свежие первыми). */
async function loadAnswers(userId: string): Promise<AnswerRow[]> {
  const { data, error } = await createAdminClient()
    .from("practice_answers")
    .select("item_id, skill, day, answer, correct")
    .eq("user_id", userId)
    .order("day", { ascending: false })
    .limit(5000);
  if (error) throw new Error(error.message);
  return (data ?? []) as AnswerRow[];
}

/**
 * Состав набора. «Микс дня»: до 3 ошибок с прошлых дней на повтор, до 10 задач по слабым навыкам
 * (по пробникам, курсу и тренировкам), остальное — вперемешку по всем навыкам с задачами.
 * Режим навыка — 15 задач этого навыка. Решённые раньше задачи не повторяются (кроме ошибок на повтор).
 */
async function buildSet(userId: string, day: string, mode: PracticeMode, answers: AnswerRow[]): Promise<string[]> {
  const r = rng(hash(`${userId}|${day}|${mode}`));
  const taken = new Set(answers.map((a) => a.item_id));
  const items: string[] = [];
  const add = (id: string | null) => {
    if (!id || items.includes(id)) return false;
    items.push(id);
    taken.add(id);
    return true;
  };

  if (mode !== "mix") {
    for (let i = 0; i < PRACTICE_DAILY; i++) if (!add(pickItem(mode, r, taken))) break;
    return items;
  }

  // 1. Ошибки на повтор: последний ответ на задачу неверный и был не раньше чем 3 дня назад
  const latest = new Map<string, AnswerRow>();
  for (const a of answers) if (!latest.has(a.item_id)) latest.set(a.item_id, a);
  const cutoff = shiftDay(day, -PRACTICE_REVIEW_AFTER);
  const repeats = [...latest.values()]
    .filter((a) => !a.correct && a.day <= cutoff && getItem(a.item_id))
    .sort((a, b) => a.day.localeCompare(b.day))
    .slice(0, PRACTICE_REVIEW);
  for (const a of repeats) items.push(a.item_id);

  // 2. Слабые навыки — по очереди, пока не наберём 10
  const available = practiceSkills();
  const weak = (await weakSkills(userId, 24).catch(() => [])).map((w) => w.skill).filter((s) => available.includes(s));
  const weakTarget = Math.min(PRACTICE_WEAK, PRACTICE_DAILY - items.length);
  for (let round = 0, got = 0; weak.length && got < weakTarget && round < weakTarget; round++) {
    for (const s of weak) {
      if (got >= weakTarget) break;
      if (add(pickItem(s, r, taken))) got++;
    }
  }

  // 3. Остальное — вперемешку по всем навыкам, сначала те, что не слабые
  const rest = [...r.shuffle(available.filter((s) => !weak.includes(s))), ...r.shuffle(weak)];
  for (let guard = 0; items.length < PRACTICE_DAILY && rest.length && guard < 200; guard++) {
    if (!add(pickItem(rest[guard % rest.length], r, taken)) && guard > rest.length * 3) break;
  }
  return r.shuffle(items.slice(0, PRACTICE_DAILY));
}

export type PracticeSet = {
  day: string;
  mode: PracticeMode;
  cards: PracticeCard[];
  done: number;
  correct: number;
};

/** Набор дня: закрепляется при первом открытии и не меняется до полуночи по Алматы. */
export async function loadPractice(userId: string, mode: PracticeMode, now = new Date()): Promise<PracticeSet> {
  const db = createAdminClient();
  const day = dayKey(now);
  const [answers, setRow] = await Promise.all([
    loadAnswers(userId),
    db.from("practice_sets").select("items").eq("user_id", userId).eq("day", day).eq("mode", mode).maybeSingle<{ items: string[] }>(),
  ]);
  if (setRow.error) throw new Error(setRow.error.message);

  let items = setRow.data?.items ?? null;
  if (!items) {
    const before = answers.filter((a) => a.day < day);
    const built = await buildSet(userId, day, mode, before);
    const { error } = await db.from("practice_sets").insert({ user_id: userId, day, mode, items: built });
    if (error) {
      // Набор уже создан в другой вкладке — берём его (другой запрос, чтобы не получить закэшированный пустой ответ)
      const again = await db
        .from("practice_sets")
        .select("items, created_at")
        .eq("user_id", userId)
        .eq("day", day)
        .eq("mode", mode)
        .maybeSingle<{ items: string[] }>();
      if (!again.data) throw new Error(error.message);
      items = again.data.items;
    } else {
      items = built;
    }
  }

  const today = new Map(answers.filter((a) => a.day === day).map((a) => [a.item_id, a]));
  const earlier = new Set(answers.filter((a) => a.day < day).map((a) => a.item_id));
  const cards: PracticeCard[] = [];
  for (const id of items) {
    const q = getItem(id);
    if (!q) continue;
    const a = today.get(id);
    cards.push({
      q: toPublic(q),
      review: a ? { id, chosen: a.answer, correct: a.correct, answer: q.answer, explanation: q.explanation } : null,
      repeat: earlier.has(id),
    });
  }
  const done = cards.filter((c) => c.review).length;
  const correct = cards.filter((c) => c.review?.correct).length;
  return { day, mode, cards, done, correct };
}

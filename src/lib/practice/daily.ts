import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { dayKey } from "@/lib/cabinet/shared";
import { weakSkills } from "@/lib/cabinet/home";
import { toPublic } from "@/lib/course/build";
import type { Difficulty, Skill } from "@/lib/sat/types";
import { getItem, hasPracticeSkill, isTopic, pickItem, practiceTopics, topicHasLevel, topicOf, topicsForSkill } from "./bank";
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
  return v === "mix" || isTopic(v) || (v.startsWith("s:") && hasPracticeSkill(v.slice(2) as Skill));
}

/** Темы режима: одна тема или все темы крупного навыка. */
function modeTopics(mode: Exclude<PracticeMode, "mix">) {
  return mode.startsWith("s:") ? topicsForSkill(mode.slice(2) as Skill) : [mode as Exclude<PracticeMode, "mix" | `s:${string}`>];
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
  // Сложность по кругу: лёгкая → средняя → сложная, чтобы в наборе было поровну всех трёх
  const LEVELS: Difficulty[] = r.shuffle(["easy", "medium", "hard"]);
  let slot = 0;
  const want = () => LEVELS[slot % 3];
  const add = (id: string | null) => {
    if (!id || items.includes(id)) return false;
    items.push(id);
    taken.add(id);
    slot++;
    return true;
  };

  if (mode !== "mix") {
    const topics = r.shuffle(modeTopics(mode));
    for (let i = 0, misses = 0; items.length < PRACTICE_DAILY && misses < topics.length * 2; i++) {
      if (add(pickItem(topics[i % topics.length], r, taken, want()))) misses = 0;
      else misses++;
    }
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

  // 2. Слабые навыки — по очереди, пока не наберём 10 (внутри навыка — случайная тема с задачами)
  const available = practiceTopics().map((t) => t.id);
  const weak = (await weakSkills(userId, 24).catch(() => [])).map((w) => w.skill).filter((s) => hasPracticeSkill(s));
  const weakTopics = new Set(weak.flatMap((s) => topicsForSkill(s)));
  const weakTarget = Math.min(PRACTICE_WEAK, PRACTICE_DAILY - items.length);
  for (let round = 0, got = 0; weak.length && got < weakTarget && round < weakTarget; round++) {
    for (const s of weak) {
      if (got >= weakTarget) break;
      if (add(pickItem(r.pick(topicsForSkill(s)), r, taken, want()))) got++;
    }
  }

  // 3. Остальное — вперемешку по всем темам, сначала те, что не относятся к слабым навыкам
  const rest = [...r.shuffle(available.filter((t) => !weakTopics.has(t))), ...r.shuffle([...weakTopics])];
  for (let i = 0, misses = 0; items.length < PRACTICE_DAILY && rest.length && misses < rest.length * 2; i++) {
    // Если в очередной теме нет задач нужной сложности — берём ближайшую тему, где они есть
    let topic = rest[i % rest.length];
    if (!topicHasLevel(topic, want())) topic = rest.find((t, k) => k >= i % rest.length && topicHasLevel(t, want())) ?? topic;
    if (add(pickItem(topic, r, taken, want()))) misses = 0;
    else misses++;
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
      topic: topicOf(id),
    });
  }
  const done = cards.filter((c) => c.review).length;
  const correct = cards.filter((c) => c.review?.correct).length;
  return { day, mode, cards, done, correct };
}

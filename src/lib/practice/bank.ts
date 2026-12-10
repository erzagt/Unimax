import "server-only";
import type { Difficulty, Question, Skill } from "@/lib/sat/types";
import { MATH_GENERATORS, MATH_WRITTEN, type Generator } from "./math";
import type { Rand } from "./rand";
import { rng } from "./rand";
import { RW_ITEMS } from "./rw";
import { EXTRA_SKILL_TOPICS, TOPIC_BY_ID, TOPICS, type Topic, type TopicId } from "./topics";

/**
 * Банк задач тренировки дня по темам (официальные подтипы College Board):
 * RW и часть статистики — готовые задачи, остальной Math — генераторы.
 * Отдельно от пробников и практики курса: их вопросы сюда не попадают.
 */

type StaticItem = { topic: TopicId; q: Question };
const STATIC: StaticItem[] = [...RW_ITEMS.map((q) => ({ topic: q.skill as TopicId, q })), ...MATH_WRITTEN];

const STATIC_BY_ID = new Map(STATIC.map((s) => [s.q.id, s]));
const GEN_BY_ID = new Map(MATH_GENERATORS.map((g) => [g.id, g]));

const STATIC_BY_TOPIC = new Map<TopicId, Question[]>();
for (const s of STATIC) STATIC_BY_TOPIC.set(s.topic, [...(STATIC_BY_TOPIC.get(s.topic) ?? []), s.q]);
const GENS_BY_TOPIC = new Map<TopicId, Generator[]>();
for (const g of MATH_GENERATORS) GENS_BY_TOPIC.set(g.topic, [...(GENS_BY_TOPIC.get(g.topic) ?? []), g]);

/** Задача по id: готовая или собранная генератором по зерну. */
export function getItem(id: string): Question | null {
  if (id.startsWith("g:")) {
    const [, gid, seedStr] = id.split(":");
    const gen = GEN_BY_ID.get(gid ?? "");
    const seed = Number(seedStr);
    if (!gen || !Number.isSafeInteger(seed) || seed <= 0) return null;
    try {
      return gen.make(rng(seed), id);
    } catch (e) {
      // Редкое зерно, на котором шаблон не собрался, — задачу просто пропускаем
      console.error("[practice] генератор", gid, seed, e instanceof Error ? e.message : e);
      return null;
    }
  }
  return STATIC_BY_ID.get(id)?.q ?? null;
}

/** Тема задачи по id. */
export function topicOf(id: string): TopicId | null {
  if (id.startsWith("g:")) return GEN_BY_ID.get(id.split(":")[1] ?? "")?.topic ?? null;
  return STATIC_BY_ID.get(id)?.topic ?? null;
}

const hasItems = (t: TopicId) => STATIC_BY_TOPIC.has(t) || GENS_BY_TOPIC.has(t);

/** Есть ли в теме задачи этой сложности (готовые или шаблоны). */
export function topicHasLevel(t: TopicId, level: Difficulty): boolean {
  return (STATIC_BY_TOPIC.get(t) ?? []).some((q) => q.difficulty === level) || (GENS_BY_TOPIC.get(t) ?? []).some((g) => g.difficulty === level);
}

/** Темы, по которым в тренировке есть задачи (в порядке TOPICS). */
export function practiceTopics(): Topic[] {
  return TOPICS.filter((t) => hasItems(t.id));
}

/** Темы с задачами внутри крупного навыка (для «Над чем поработать» и слабых навыков в миксе). */
export function topicsForSkill(skill: Skill): TopicId[] {
  const own = practiceTopics()
    .filter((t) => t.skill === skill)
    .map((t) => t.id);
  const extra = (EXTRA_SKILL_TOPICS[skill] ?? []).filter((t) => hasItems(t) && !own.includes(t));
  return [...own, ...extra];
}

export function hasPracticeSkill(skill: Skill) {
  return topicsForSkill(skill).length > 0;
}

export function isTopic(v: string): v is TopicId {
  return TOPIC_BY_ID.has(v) && hasItems(v as TopicId);
}

/**
 * Новая задача по теме: сначала ещё не решённые готовые (вперемешку с генераторами, если есть оба вида),
 * затем — генератор. `taken` — уже решённые и уже взятые в набор; null — задач по теме больше нет.
 * `want` — желаемая сложность: берём её, если в теме есть такие задачи, иначе любую.
 */
export function pickItem(topic: TopicId, r: Rand, taken: Set<string>, want?: Difficulty): string | null {
  const allFresh = (STATIC_BY_TOPIC.get(topic) ?? []).filter((q) => !taken.has(q.id));
  const byWant = want ? allFresh.filter((q) => q.difficulty === want) : [];
  const fresh = byWant.length ? byWant : allFresh;
  const allGens = GENS_BY_TOPIC.get(topic) ?? [];
  const gensWant = want ? allGens.filter((g) => g.difficulty === want) : [];
  const gens = gensWant.length ? gensWant : allGens;
  if (fresh.length && (!gens.length || r.chance(0.5))) return r.pick(fresh).id;
  if (!gens.length) return null;
  for (let i = 0; i < 8; i++) {
    const id = `g:${r.pick(gens).id}:${r.int(1, 2_000_000_000)}`;
    if (!taken.has(id) && getItem(id)) return id;
  }
  return null;
}

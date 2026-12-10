import "server-only";
import { SKILL_LABELS, type Question, type Skill } from "@/lib/sat/types";
import { MATH_GENERATORS, type Generator } from "./math";
import type { Rand } from "./rand";
import { rng } from "./rand";
import { RW_ITEMS } from "./rw";
import type { PracticeSkillOption } from "./types";

/**
 * Банк задач тренировки дня: RW — готовые задачи, Math — генераторы.
 * Отдельно от пробников и практики курса: их вопросы сюда не попадают.
 */

const STATIC_BY_ID = new Map(RW_ITEMS.map((q) => [q.id, q]));
const GEN_BY_ID = new Map(MATH_GENERATORS.map((g) => [g.id, g]));

const STATIC_BY_SKILL = new Map<Skill, Question[]>();
for (const q of RW_ITEMS) STATIC_BY_SKILL.set(q.skill, [...(STATIC_BY_SKILL.get(q.skill) ?? []), q]);
const GENS_BY_SKILL = new Map<Skill, Generator[]>();
for (const g of MATH_GENERATORS) GENS_BY_SKILL.set(g.skill, [...(GENS_BY_SKILL.get(g.skill) ?? []), g]);

/** Задача по id: готовая или собранная генератором по зерну. */
export function getItem(id: string): Question | null {
  if (id.startsWith("g:")) {
    const [, gid, seedStr] = id.split(":");
    const gen = GEN_BY_ID.get(gid ?? "");
    const seed = Number(seedStr);
    if (!gen || !Number.isSafeInteger(seed) || seed <= 0) return null;
    return gen.make(rng(seed), id);
  }
  return STATIC_BY_ID.get(id) ?? null;
}

/** Навыки, по которым в тренировке есть задачи (в порядке SKILL_LABELS: сначала RW, потом Math). */
export function practiceSkills(): Skill[] {
  return (Object.keys(SKILL_LABELS) as Skill[]).filter((s) => STATIC_BY_SKILL.has(s) || GENS_BY_SKILL.has(s));
}

export function hasPracticeSkill(skill: Skill) {
  return STATIC_BY_SKILL.has(skill) || GENS_BY_SKILL.has(skill);
}

export function skillOptions(): PracticeSkillOption[] {
  return practiceSkills().map((skill) => {
    const q = STATIC_BY_SKILL.get(skill)?.[0];
    const section = q ? q.section : "math";
    return { skill, label: SKILL_LABELS[skill], section };
  });
}

/**
 * Новая задача по навыку: сначала ещё не решённые готовые, затем — генератор.
 * `taken` — уже решённые и уже взятые в набор; null — задач по навыку больше нет.
 */
export function pickItem(skill: Skill, r: Rand, taken: Set<string>): string | null {
  const fresh = (STATIC_BY_SKILL.get(skill) ?? []).filter((q) => !taken.has(q.id));
  if (fresh.length) return r.pick(fresh).id;
  const gens = GENS_BY_SKILL.get(skill);
  if (!gens?.length) return null;
  for (let i = 0; i < 5; i++) {
    const id = `g:${r.pick(gens).id}:${r.int(1, 2_000_000_000)}`;
    if (!taken.has(id)) return id;
  }
  return null;
}

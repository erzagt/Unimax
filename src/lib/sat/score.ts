import type { Domain, Letter, Skill } from "./types";

/** Ответы ученика: id вопроса → буква (пропуск — нет ключа). */
export type Answers = Record<string, Letter>;

export type ScoreRange = { low: number; high: number };

export type SkillStat = { skill: Skill; correct: number; total: number };
export type DomainStat = { domain: Domain; correct: number; total: number };

/** Разбор одного вопроса — отдаётся только после открытия результатов. */
export type ReviewItem = {
  id: string;
  chosen: Letter | null;
  answer: Letter;
  explanation: string;
};

/** Короткий результат — виден сразу после сдачи. */
export type Summary = {
  correct: number;
  total: number;
  range: ScoreRange;
  domains: DomainStat[];
};

/**
 * Очень грубая оценка балла секции Reading & Writing (200–800) по одному модулю.
 * Настоящий SAT адаптивный, и итог зависит от второго модуля, поэтому
 * показываем диапазон ±40 и подписываем «ориентировочно».
 */
export function estimateRange(correct: number, total: number): ScoreRange {
  const share = total > 0 ? correct / total : 0;
  const mid = 200 + 600 * share;
  const round10 = (n: number) => Math.round(n / 10) * 10;
  return {
    low: Math.max(200, round10(mid - 40)),
    high: Math.min(800, round10(mid + 40)),
  };
}

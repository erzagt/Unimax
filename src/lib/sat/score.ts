import type { Domain, Mode, SectionId, Skill } from "./types";

/** Ответы ученика: id вопроса → буква или вписанный ответ (пропуск — нет ключа). */
export type Answers = Record<string, string>;

export type ScoreRange = { low: number; high: number };

export type SkillStat = { skill: Skill; correct: number; total: number };
export type DomainStat = { domain: Domain; correct: number; total: number };

export type SectionSummary = {
  section: SectionId;
  correct: number;
  total: number;
  range: ScoreRange;
  domains: DomainStat[];
};

/** Короткий результат — виден сразу после сдачи. */
export type Summary = {
  mode: Mode;
  sections: SectionSummary[];
  /** Сумма по разделам (200–800 для одного раздела, 400–1600 для полного). */
  range: ScoreRange;
  correct: number;
  total: number;
};

/** Разбор одного вопроса — отдаётся только после открытия результатов. */
export type ReviewItem = {
  id: string;
  chosen: string | null;
  correct: boolean;
  /** Буква или текст правильного ответа. */
  answer: string;
  explanation: string;
};

/**
 * Очень грубая оценка балла секции (200–800) по одному модулю.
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

/**
 * Разбирает вписанный ответ: целое, десятичная (точка или запятая) или дробь a/b.
 * Возвращает null для неразборчивого ввода.
 */
export function parseNumeric(raw: string): number | null {
  const v = raw.trim().replace(",", ".").replace(/^\+/, "").replace(/−/g, "-");
  if (/^-?\d*\.?\d+$/.test(v)) return Number(v);
  const m = /^(-?\d+)\/(\d+)$/.exec(v);
  if (m && Number(m[2]) !== 0) return Number(m[1]) / Number(m[2]);
  return null;
}

/** Допустимые символы вписываемого ответа (как на SAT: до 5 символов, минус — шестой). */
export const SPR_PATTERN = /^-?[0-9.,/]{1,5}$/;

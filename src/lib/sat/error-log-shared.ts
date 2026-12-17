import { z } from "zod";
import type { Domain, SectionId, Skill } from "./types";

/**
 * Журнал ошибок SAT: общие типы и подписи (клиент и сервер).
 * Ошибки собирает сервер (src/lib/sat/error-log.ts), человек дописывает тип, «своими словами» и правило.
 */

export const ERROR_TYPES = ["rule", "question", "careless", "trap", "vocab", "time", "guess"] as const;
export type ErrorType = (typeof ERROR_TYPES)[number];

export const ERROR_TYPE_LABELS: Record<ErrorType, string> = {
  rule: "Не знал правило",
  question: "Не понял вопрос",
  careless: "Невнимательность",
  trap: "Ловушка в вариантах",
  vocab: "Не знал слово",
  time: "Не хватило времени",
  guess: "Угадал, не знал",
};

export type ErrorSource = "mock" | "mini" | "course" | "practice";

export const SOURCE_LABELS: Record<ErrorSource, string> = {
  mock: "Пробник",
  mini: "Мини-пробник",
  course: "Курс SAT",
  practice: "Тренировка дня",
};

/** Названия тем как в College Board — так же, как в журнале наставника. */
export const SKILL_EN: Record<Skill, string> = {
  words: "Words in Context",
  structure: "Text Structure and Purpose",
  "cross-text": "Cross-Text Connections",
  "central-idea": "Central Ideas and Details",
  "evidence-text": "Command of Evidence: Textual",
  "evidence-data": "Command of Evidence: Quantitative",
  inference: "Inferences",
  boundaries: "Boundaries",
  form: "Form, Structure, and Sense",
  transitions: "Transitions",
  synthesis: "Rhetorical Synthesis",
  linear: "Linear equations and functions",
  systems: "Systems of linear equations",
  inequalities: "Linear inequalities",
  expressions: "Equivalent expressions",
  quadratics: "Nonlinear equations",
  functions: "Nonlinear functions",
  exponential: "Exponential functions",
  percent: "Percentages, ratios, units",
  probability: "Probability",
  statistics: "One-variable data",
  "area-volume": "Area and volume",
  triangles: "Lines, angles, triangles, trigonometry",
  circles: "Circles",
};

export type ErrorNote = { error_type: ErrorType | null; note: string | null; rule: string | null };

/** Одна ошибка: откуда, какая тема, что выбрал и что верно (+ разбор ученика). */
export type ErrorEntry = {
  /** Ключ для разбора: «a:<попытка>:<вопрос>», «c:<шаг>:<вопрос>», «p:<день>:<задача>». */
  key: string;
  date: string;
  source: ErrorSource;
  /** Название теста, шага курса или «Тренировка дня». */
  sourceTitle: string;
  section: SectionId;
  domain: Domain;
  skill: Skill;
  /** «M1 Q14», «Q8», «вопрос 5». */
  where: string;
  /** Ответ ученика; null — пропуск. */
  chosen: string | null;
  answer: string;
  /** Ссылка на разбор вопроса (у ученика и наставника свои). */
  attemptId?: string;
  stepId?: string;
  note: ErrorNote | null;
};

/** Строка вкладки «Пробники»: баллы — оценка UniMax (диапазон), прирост — по середине диапазона. */
export type TestRow = {
  attemptId: string;
  date: string;
  title: string;
  mode: "full" | "rw" | "math";
  rw: { low: number; high: number } | null;
  math: { low: number; high: number } | null;
  total: { low: number; high: number };
  /** Изменение середины балла к прошлому тесту того же формата. */
  growth: number | null;
  conclusion: string | null;
};

/** Точность по теме: сколько ответов и сколько из них неверных. */
export type SkillLoss = { skill: Skill; section: SectionId; domain: Domain; total: number; wrong: number };

export const mid = (r: { low: number; high: number }) => Math.round((r.low + r.high) / 2);
export const rangeText = (r: { low: number; high: number }) => (r.low === r.high ? String(r.low) : `${r.low}–${r.high}`);

export const ITEM_KEY_RE = /^[acp]:[\w:.\-]{1,190}$/;

const optional = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Не больше ${max} символов`)
    .transform((v) => v || null);

export const errorNoteSchema = z.object({
  key: z.string().regex(ITEM_KEY_RE),
  type: z.union([z.enum(ERROR_TYPES), z.literal("")]).transform((v) => v || null),
  note: optional(1000),
  rule: optional(1000),
});

export const goalSchema = z.object({
  studentId: z.uuid().optional(),
  target: z.coerce
    .number({ error: "Укажите балл" })
    .int("Целое число")
    .min(400, "От 400 до 1600")
    .max(1600, "От 400 до 1600"),
});

export const conclusionSchema = z.object({
  attemptId: z.uuid(),
  conclusion: optional(2000),
});

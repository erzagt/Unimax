/**
 * Банк вопросов: общие константы и типы (без ответов и секретов) —
 * используются и в админке (клиентские формы), и на сервере.
 */
import { supabaseUrl } from "@/lib/supabase/env";
import type { Domain, Mode, Route, SectionId, Skill } from "./types";

export type { Route };

/** Сколько вопросов в одном модуле — как в цифровом SAT. */
export const SECTION_LIMITS: Record<SectionId, number> = { rw: 27, math: 22 };
/** Минуты на один модуль. */
export const DEFAULT_MINUTES: Record<SectionId, number> = { rw: 32, math: 35 };

/**
 * Модули раздела: m1 — первый (baseline, одинаковый для всех), easy / hard —
 * варианты второго. Раздел без easy/hard — обычный, из одного модуля.
 */
export const MODULES = ["m1", "easy", "hard"] as const;
export type ModuleId = (typeof MODULES)[number];
export const MODULE_LABELS: Record<ModuleId, string> = {
  m1: "Модуль 1 · baseline",
  easy: "Модуль 2 · лёгкий",
  hard: "Модуль 2 · сложный",
};
export const MODULE_SHORT: Record<ModuleId, string> = { m1: "Baseline", easy: "Easy", hard: "Hard" };
export const ROUTE_LABELS: Record<Route, string> = { easy: "лёгкий модуль 2", hard: "сложный модуль 2" };

/**
 * Порог по умолчанию: сколько верных в модуле 1 нужно для сложного модуля 2.
 * College Board точный порог не публикует — это наше допущение (~60%),
 * админ меняет его в настройках пробника.
 */
export const DEFAULT_THRESHOLD: Record<SectionId, number> = { rw: 16, math: 13 };

export type SectionCounts = Record<ModuleId, number>;
export type MockCounts = Record<SectionId, SectionCounts>;
export const emptyCounts = (): MockCounts => ({
  rw: { m1: 0, easy: 0, hard: 0 },
  math: { m1: 0, easy: 0, hard: 0 },
});
export const countsTotal = (c: SectionCounts) => c.m1 + c.easy + c.hard;

/** Раздел: пустой, из одного модуля, адаптивный — или недозаполнен (null). */
export function sectionShape(s: SectionId, c: SectionCounts): "empty" | "single" | "adaptive" | null {
  const n = SECTION_LIMITS[s];
  if (countsTotal(c) === 0) return "empty";
  if (c.m1 !== n) return null;
  if (c.easy === 0 && c.hard === 0) return "single";
  if (c.easy === n && c.hard === n) return "adaptive";
  return null;
}

export const SECTION_DOMAINS: Record<SectionId, Domain[]> = {
  rw: ["craft", "ideas", "conventions", "expression"],
  math: ["algebra", "advanced", "data", "geometry"],
};

export const DOMAIN_SKILLS: Record<Domain, Skill[]> = {
  craft: ["words", "structure", "cross-text"],
  ideas: ["central-idea", "evidence-text", "evidence-data", "inference"],
  conventions: ["boundaries", "form"],
  expression: ["transitions", "synthesis"],
  algebra: ["linear", "systems", "inequalities"],
  advanced: ["expressions", "quadratics", "functions", "exponential"],
  data: ["percent", "probability", "statistics"],
  geometry: ["area-volume", "triangles", "circles"],
};

export const DIFFICULTY_LABELS = { easy: "Лёгкий", medium: "Средний", hard: "Сложный" } as const;
export type Difficulty = keyof typeof DIFFICULTY_LABELS;

export const MOCK_MODE_LABELS: Record<Mode, string> = {
  full: "Весь пробник (RW + Math)",
  rw: "Только Reading and Writing",
  math: "Только Math",
};

export const SAT_IMAGES_BUCKET = "sat-images";
export const IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp"] as const;
export const IMAGE_MAX_BYTES = 2 * 1024 * 1024;
/** Путь картинки в бакете: mocks/<mock id>/<uuid>.<ext> */
export const IMAGE_PATH_RE = /^mocks\/[0-9a-f-]{36}\/[0-9a-f-]{36}\.(?:png|jpe?g|webp)$/i;

/** Публичная ссылка на картинку вопроса. */
export function imageUrl(path: string) {
  return `${supabaseUrl}/storage/v1/object/public/${SAT_IMAGES_BUCKET}/${path}`;
}

export type MockStatus = "draft" | "published";

export type Mock = {
  id: string;
  title: string;
  description: string;
  rw_minutes: number;
  math_minutes: number;
  status: MockStatus;
  practice: boolean;
  rw_threshold: number | null;
  math_threshold: number | null;
  created_at: string;
  updated_at: string;
};
export const MOCK_COLUMNS =
  "id, title, description, rw_minutes, math_minutes, status, practice, rw_threshold, math_threshold, created_at, updated_at";

/** Порог перехода к сложному модулю 2 для раздела пробника. */
export function thresholdOf(mock: Pick<Mock, "rw_threshold" | "math_threshold">, s: SectionId) {
  return (s === "rw" ? mock.rw_threshold : mock.math_threshold) ?? DEFAULT_THRESHOLD[s];
}

/** Вопрос из банка — как он хранится (с ответом; только админ и сервер). */
export type BankQuestion = {
  id: string;
  mock_id: string;
  section: SectionId;
  module: ModuleId;
  position: number;
  domain: Domain;
  skill: Skill;
  difficulty: Difficulty;
  passage: string;
  prompt: string;
  choices: string[] | null;
  answer: string;
  explanation: string;
  image_path: string | null;
  image_alt: string | null;
  image_width: number | null;
  image_height: number | null;
};
export const BANK_QUESTION_COLUMNS =
  "id, mock_id, section, module, position, domain, skill, difficulty, passage, prompt, choices, answer, explanation, image_path, image_alt, image_width, image_height";

/** Опубликованный пробник для выбора в форме домашки. */
export type MockOption = { id: string; title: string; modes: Mode[] };

/** Какие режимы доступны: раздел есть, только если он заполнен полностью (1 модуль или все 3). */
export function mockModes(counts: MockCounts): Mode[] {
  const ok = (s: SectionId) => {
    const shape = sectionShape(s, counts[s]);
    return shape === "single" || shape === "adaptive";
  };
  const rw = ok("rw");
  const math = ok("math");
  return [...(rw && math ? (["full"] as const) : []), ...(rw ? (["rw"] as const) : []), ...(math ? (["math"] as const) : [])];
}

const SECTION_NAMES: Record<SectionId, string> = { rw: "Reading and Writing", math: "Math" };

/** Можно ли публиковать: каждый раздел пуст или заполнен (1 модуль или все 3), хотя бы один заполнен. */
export function publishProblem(counts: MockCounts): string | null {
  for (const s of ["rw", "math"] as const) {
    if (sectionShape(s, counts[s]) !== null) continue;
    const c = counts[s];
    const n = SECTION_LIMITS[s];
    if (c.m1 !== n) {
      return `${SECTION_NAMES[s]}: в модуле 1 ${c.m1} из ${n} вопросов — дозаполните или удалите раздел.`;
    }
    return `${SECTION_NAMES[s]}: для адаптивного теста нужны оба модуля 2 по ${n} вопросов (сейчас лёгкий ${c.easy}, сложный ${c.hard}). Или удалите их — тогда раздел будет из одного модуля.`;
  }
  if (countsTotal(counts.rw) === 0 && countsTotal(counts.math) === 0) return "В пробнике пока нет вопросов.";
  return null;
}

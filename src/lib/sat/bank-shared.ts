/**
 * Банк вопросов: общие константы и типы (без ответов и секретов) —
 * используются и в админке (клиентские формы), и на сервере.
 */
import { supabaseUrl } from "@/lib/supabase/env";
import type { Domain, Mode, SectionId, Skill } from "./types";

/** Сколько вопросов в разделе пробника — как первый модуль цифрового SAT. */
export const SECTION_LIMITS: Record<SectionId, number> = { rw: 27, math: 22 };
export const DEFAULT_MINUTES: Record<SectionId, number> = { rw: 32, math: 35 };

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
  created_at: string;
  updated_at: string;
};
export const MOCK_COLUMNS = "id, title, description, rw_minutes, math_minutes, status, practice, created_at, updated_at";

/** Вопрос из банка — как он хранится (с ответом; только админ и сервер). */
export type BankQuestion = {
  id: string;
  mock_id: string;
  section: SectionId;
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
  "id, mock_id, section, position, domain, skill, difficulty, passage, prompt, choices, answer, explanation, image_path, image_alt, image_width, image_height";

/** Опубликованный пробник для выбора в форме домашки. */
export type MockOption = { id: string; title: string; modes: Mode[] };

/** Какие режимы доступны: раздел есть, только если он заполнен полностью. */
export function mockModes(counts: Record<SectionId, number>): Mode[] {
  const rw = counts.rw === SECTION_LIMITS.rw;
  const math = counts.math === SECTION_LIMITS.math;
  return [...(rw && math ? (["full"] as const) : []), ...(rw ? (["rw"] as const) : []), ...(math ? (["math"] as const) : [])];
}

/** Можно ли публиковать: каждый раздел либо пуст, либо заполнен полностью, и хотя бы один заполнен. */
export function publishProblem(counts: Record<SectionId, number>): string | null {
  for (const s of ["rw", "math"] as const) {
    if (counts[s] !== 0 && counts[s] !== SECTION_LIMITS[s]) {
      return `В разделе ${s === "rw" ? "Reading and Writing" : "Math"} ${counts[s]} из ${SECTION_LIMITS[s]} вопросов — дозаполните или удалите раздел.`;
    }
  }
  if (counts.rw === 0 && counts.math === 0) return "В пробнике пока нет вопросов.";
  return null;
}

import "server-only";
import type { DataTable, Difficulty, Domain, Figure, Letter, Passage, PublicQuestion, Question, Skill } from "@/lib/sat/types";
import { LETTERS } from "@/lib/sat/types";
import type { CourseBlock, CourseStepMeta, CourseTask } from "./types";

/**
 * Помощники для файлов шагов курса: короткая запись вопросов вместо полной
 * структуры Question. Все вопросы курса — оригинальные, в стиле SAT.
 */

/** Шаг курса целиком — только на сервере (в практике есть ответы). */
export type CourseStep = CourseStepMeta & {
  blocks: CourseBlock[];
  practice: Question[];
  remember: string[];
  task?: CourseTask;
};

const SKILL_DOMAIN: Record<Skill, Domain> = {
  words: "craft",
  structure: "craft",
  "cross-text": "craft",
  "central-idea": "ideas",
  "evidence-text": "ideas",
  "evidence-data": "ideas",
  inference: "ideas",
  boundaries: "conventions",
  form: "conventions",
  transitions: "expression",
  synthesis: "expression",
  linear: "algebra",
  systems: "algebra",
  inequalities: "algebra",
  expressions: "advanced",
  quadratics: "advanced",
  functions: "advanced",
  exponential: "advanced",
  percent: "data",
  probability: "data",
  statistics: "data",
  "area-volume": "geometry",
  triangles: "geometry",
  circles: "geometry",
};

const RW_DOMAINS: Domain[] = ["craft", "ideas", "conventions", "expression"];

type Base = {
  id: string;
  skill: Skill;
  difficulty?: Difficulty;
  /** Строка — один текст; массив — несколько (Text 1, Text 2) или текст с вводной строкой. */
  passage?: string | Passage[];
  table?: DataTable;
  notes?: string[];
  figure?: Figure;
  prompt: string;
  explanation: string;
};

function base(o: Base) {
  const domain = SKILL_DOMAIN[o.skill];
  return {
    id: o.id,
    section: RW_DOMAINS.includes(domain) ? ("rw" as const) : ("math" as const),
    domain,
    skill: o.skill,
    difficulty: o.difficulty ?? "medium",
    passages: o.passage == null ? [] : typeof o.passage === "string" ? [{ text: o.passage }] : o.passage,
    table: o.table,
    notes: o.notes,
    figure: o.figure,
    prompt: o.prompt,
    explanation: o.explanation,
  };
}

/** Вопрос с вариантами A–D. */
export function mcq(o: Base & { choices: [string, string, string, string]; answer: Letter }): Question {
  return { ...base(o), choices: o.choices, answer: o.answer };
}

/** Вопрос со вписываемым ответом (Math). answer — как показать, value — число для проверки. */
export function spr(o: Base & { answer: string; value: number }): Question {
  return { ...base(o), answer: o.answer, value: o.value };
}

/** Вопрос без ответа — для браузера. */
export function toPublic(q: Question): PublicQuestion {
  return {
    id: q.id,
    section: q.section,
    domain: q.domain,
    skill: q.skill,
    difficulty: q.difficulty,
    passages: q.passages,
    table: q.table,
    notes: q.notes,
    figure: q.figure,
    prompt: q.prompt,
    choices: q.choices,
  };
}

/** Разобранный пример: ответ виден сразу после кнопки «Показать разбор». */
export function example(q: Question, solution: string[], title?: string): CourseBlock {
  const i = q.choices ? LETTERS.indexOf(q.answer as Letter) : -1;
  const answer = q.choices && i >= 0 ? `${q.answer}) ${q.choices[i]}` : q.answer;
  return { kind: "example", title, question: toPublic(q), answer, solution };
}

/** Шаг открывается после урока: в 20:30 по времени Казахстана. */
export const afterLesson = (day: string) => `${day}T20:30:00+05:00`;

/** Стандартные формулировки вопросов. */
export const PROMPTS = {
  word: "Which choice completes the text with the most logical and precise word or phrase?",
  meaning: (w: string) => `As used in the text, what does the word "${w}" most nearly mean?`,
  mainIdea: "Which choice best states the main idea of the text?",
  purpose: "Which choice best states the main purpose of the text?",
  structure: "Which choice best describes the overall structure of the text?",
  function: "Which choice best describes the function of the underlined portion in the text as a whole?",
  logical: "Which choice most logically completes the text?",
  conventions: "Which choice completes the text so that it conforms to the conventions of Standard English?",
  transition: "Which choice completes the text with the most logical transition?",
} as const;

/**
 * Вопрос теста на понимание в курсе эссе. Навык SAT здесь не используется:
 * подставляем нейтральный, чтобы вопрос шёл через ту же проверку и тот же интерфейс.
 */
export function quiz(o: Omit<Base, "skill"> & { choices: [string, string, string, string]; answer: Letter }): Question {
  return mcq({ ...o, skill: "structure" });
}

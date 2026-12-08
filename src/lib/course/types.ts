/**
 * Курс SAT в кабинете: типы без ответов — общие для сервера и браузера.
 * Ответы к практике есть только в серверных файлах шагов (src/lib/course/steps).
 */
import type { PublicQuestion, SectionId } from "@/lib/sat/types";

/** Блок теории. Текст — с разметкой RichText: <b>, <i>, <u>, <sup>, <frac>a|b</frac>. */
export type CourseBlock =
  /** Подзаголовок внутри теории. */
  | { kind: "heading"; text: string }
  | { kind: "text"; text: string }
  /** Нумерованный алгоритм. */
  | { kind: "steps"; title?: string; items: string[] }
  | { kind: "list"; title?: string; items: string[] }
  | { kind: "table"; title?: string; headers: string[]; rows: string[][] }
  /** Ловушки: название и как распознать. */
  | { kind: "traps"; title?: string; items: { name: string; text: string }[] }
  /** Выделенная подсказка. */
  | { kind: "tip"; title?: string; text: string }
  /** Разобранный пример: вопрос, ответ и решение по шагам (открывается по кнопке). */
  | { kind: "example"; title?: string; question: PublicQuestion; answer: string; solution: string[] };

/** Что о шаге знает список курса. */
export type CourseStepMeta = {
  /** «sat-01» — ключ прогресса в базе. */
  id: string;
  n: number;
  section: SectionId;
  title: string;
  /** Урок, который закрепляет шаг: «Урок 1 · пятница, 1 января». */
  lesson: string;
  /** Когда шаг открывается — после урока (ISO с часовым поясом Казахстана). */
  opensAt: string;
  /** Что прошли на уроке — 1–2 предложения. */
  summary: string;
  /** Что ученик должен уметь после шага. */
  goals: string[];
  /** Примерное время на шаг, минут. */
  minutes: number;
};

/** Шаг для страницы: теория и практика без ответов. */
export type PublicCourseStep = CourseStepMeta & {
  blocks: CourseBlock[];
  practice: PublicQuestion[];
  /** Главное — 3–4 пункта в конце шага. */
  remember: string[];
};

/** Состояние шага для ученика. */
export type StepState =
  | { kind: "done" }
  | { kind: "open" }
  /** Ещё не было урока. */
  | { kind: "date"; opensAt: string }
  /** Сначала пройти предыдущий шаг. */
  | { kind: "prev" };

/** Прогресс по шагу (строка course_progress). */
export type StepProgress = {
  step_id: string;
  attempts: number;
  first_correct: number;
  best_correct: number;
  last_correct: number;
  total: number;
  completed_at: string;
};
export const PROGRESS_COLUMNS = "step_id, attempts, first_correct, best_correct, last_correct, total, completed_at";

/** Разбор одного вопроса практики после сдачи. */
export type PracticeReview = {
  id: string;
  chosen: string | null;
  correct: boolean;
  answer: string;
  explanation: string;
};

export type PracticeResult = {
  correct: number;
  total: number;
  review: PracticeReview[];
  best: number;
  attempts: number;
};

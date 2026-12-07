/**
 * Типы мини-пробника SAT. Разметка в текстах: <u>…</u> — подчёркнуто,
 * <i>…</i> — курсив, ______ — пропуск.
 */

export type Letter = "A" | "B" | "C" | "D";

export type Domain = "craft" | "ideas" | "conventions" | "expression";

export type Skill =
  | "words"
  | "structure"
  | "cross-text"
  | "central-idea"
  | "evidence-text"
  | "evidence-data"
  | "inference"
  | "boundaries"
  | "form"
  | "transitions"
  | "synthesis";

export type Difficulty = "easy" | "medium" | "hard";

export type Passage = { label?: string; intro?: string; text: string };

export type DataTable = { title: string; headers: string[]; rows: string[][]; note?: string };

/** Вопрос без ответа — то, что уходит в браузер. */
export type PublicQuestion = {
  id: string;
  domain: Domain;
  skill: Skill;
  difficulty: Difficulty;
  passages: Passage[];
  table?: DataTable;
  notes?: string[];
  prompt: string;
  choices: [string, string, string, string];
};

/** Полный вопрос — только на сервере. */
export type Question = PublicQuestion & { answer: Letter; explanation: string };

export const SKILL_LABELS: Record<Skill, string> = {
  words: "Слово по контексту",
  structure: "Структура и цель текста",
  "cross-text": "Сравнение двух текстов",
  "central-idea": "Главная мысль",
  "evidence-text": "Доказательство из текста",
  "evidence-data": "Данные: таблицы и графики",
  inference: "Логический вывод",
  boundaries: "Пунктуация и границы предложений",
  form: "Грамматика: форма и согласование",
  transitions: "Связки",
  synthesis: "Синтез по заметкам",
};

export const DOMAIN_LABELS: Record<Domain, string> = {
  craft: "Craft and Structure",
  ideas: "Information and Ideas",
  conventions: "Standard English Conventions",
  expression: "Expression of Ideas",
};

export const LETTERS: Letter[] = ["A", "B", "C", "D"];

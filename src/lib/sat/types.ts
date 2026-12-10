/**
 * Типы мини-пробника SAT. Разметка в текстах: <u>…</u> — подчёркнуто,
 * <i>…</i> — курсив, <sup>…</sup> — степень, <frac>a|b</frac> — дробь,
 * ______ — пропуск.
 */

export type Letter = "A" | "B" | "C" | "D";

export type SectionId = "rw" | "math";

/** Режим пробника: полный SAT или один раздел. */
export type Mode = "full" | "rw" | "math";

/** Какой модуль 2 достался в адаптивном разделе. */
export type Route = "easy" | "hard";

export type Domain =
  // Reading and Writing
  | "craft"
  | "ideas"
  | "conventions"
  | "expression"
  // Math
  | "algebra"
  | "advanced"
  | "data"
  | "geometry";

export type Skill =
  // Reading and Writing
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
  | "synthesis"
  // Math
  | "linear"
  | "systems"
  | "inequalities"
  | "expressions"
  | "quadratics"
  | "functions"
  | "exponential"
  | "percent"
  | "probability"
  | "statistics"
  | "area-volume"
  | "triangles"
  | "circles";

export type Difficulty = "easy" | "medium" | "hard";

export type Passage = { label?: string; intro?: string; text: string };

export type DataTable = { title: string; headers: string[]; rows: string[][]; note?: string };

/** График на координатной плоскости. */
export type PlaneFigure = {
  kind: "plane";
  x: [number, number];
  y: [number, number];
  /** Прямые/ломаные: точки соединяются по порядку. */
  lines?: [number, number][][];
  /** Отмеченные точки. */
  dots?: [number, number][];
  alt: string;
};

/** Многоугольник с подписями вершин и сторон (не в масштабе). */
export type ShapeFigure = {
  kind: "shape";
  width: number;
  height: number;
  points: [number, number][];
  /** Подписи: текст и позиция. */
  labels: { text: string; at: [number, number] }[];
  /** Вершина с отметкой прямого угла (индекс в points). */
  rightAngle?: number;
  /** Окружности: центр и радиус в координатах рисунка. */
  circles?: { c: [number, number]; r: number }[];
  /** Дополнительные отрезки и ломаные (радиусы, хорды, параллельные прямые). */
  segments?: [number, number][][];
  /** Отмеченные точки. */
  dots?: [number, number][];
  note?: string;
  alt: string;
};

/** Картинка из банка вопросов (график, таблица, фигура). */
export type ImageFigure = {
  kind: "image";
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type Figure = PlaneFigure | ShapeFigure | ImageFigure;

/** Вопрос без ответа — то, что уходит в браузер. Без choices — ответ вписывается. */
export type PublicQuestion = {
  id: string;
  section: SectionId;
  domain: Domain;
  skill: Skill;
  difficulty: Difficulty;
  passages: Passage[];
  table?: DataTable;
  notes?: string[];
  figure?: Figure;
  prompt: string;
  choices?: [string, string, string, string];
};

/** Полный вопрос — только на сервере. */
export type Question = PublicQuestion & {
  /** Буква для вопросов с вариантами, текст ответа (как показать) — для вписываемых. */
  answer: string;
  /** Числовое значение для вписываемого ответа. */
  value?: number;
  explanation: string;
};

/** Публичные данные раздела для клиента. */
export type PublicSection = {
  id: SectionId;
  title: string;
  /** Минуты на модуль. */
  minutes: number;
  /** Вопросы модуля 1 (у прошлой попытки адаптивного раздела — модуль 1 и доставшийся модуль 2). */
  questions: PublicQuestion[];
  /** Адаптивный раздел: сколько вопросов в модуле 2 (сами вопросы сервер выдаёт после модуля 1). */
  module2?: number;
};

export const SECTION_TITLES: Record<SectionId, string> = {
  rw: "Reading and Writing",
  math: "Math",
};

export const MODE_SECTIONS: Record<Mode, SectionId[]> = {
  full: ["rw", "math"],
  rw: ["rw"],
  math: ["math"],
};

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
  linear: "Линейные уравнения и функции",
  systems: "Системы уравнений",
  inequalities: "Неравенства",
  expressions: "Преобразование выражений",
  quadratics: "Квадратные уравнения",
  functions: "Функции и графики",
  exponential: "Экспоненциальный рост и спад",
  percent: "Проценты и пропорции",
  probability: "Вероятность",
  statistics: "Статистика: среднее",
  "area-volume": "Площадь и объём",
  triangles: "Треугольники и тригонометрия",
  circles: "Окружности",
};

export const DOMAIN_LABELS: Record<Domain, string> = {
  craft: "Craft and Structure",
  ideas: "Information and Ideas",
  conventions: "Standard English Conventions",
  expression: "Expression of Ideas",
  algebra: "Algebra",
  advanced: "Advanced Math",
  data: "Problem-Solving and Data Analysis",
  geometry: "Geometry and Trigonometry",
};

export const DOMAIN_RU: Record<Domain, string> = {
  craft: "лексика, структура текста, сравнение текстов",
  ideas: "главная мысль, доказательства, данные, выводы",
  conventions: "пунктуация и грамматика",
  expression: "связки и синтез по заметкам",
  algebra: "линейные уравнения, системы, неравенства",
  advanced: "квадратные уравнения, функции, выражения",
  data: "проценты, вероятность, статистика",
  geometry: "площади, объёмы, треугольники, окружности",
};

export const LETTERS: Letter[] = ["A", "B", "C", "D"];

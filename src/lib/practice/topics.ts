import { SKILL_LABELS, type SectionId, type Skill } from "@/lib/sat/types";

/**
 * Темы тренировки дня — официальная разбивка College Board (подтипы внутри доменов).
 * У каждой темы есть «крупный» навык Skill — по нему считаются «Над чем поработать», пробники и курс.
 * RW-темы совпадают с навыками (id темы = id навыка).
 */
export type TopicGroup = "rw" | "algebra" | "advanced" | "data" | "geometry";

export const TOPIC_GROUPS: { id: TopicGroup; label: string }[] = [
  { id: "rw", label: "Reading and Writing" },
  { id: "algebra", label: "Algebra" },
  { id: "advanced", label: "Advanced Math" },
  { id: "data", label: "Problem-Solving and Data Analysis" },
  { id: "geometry", label: "Geometry and Trigonometry" },
];

const RW_SKILLS = [
  "words",
  "structure",
  "cross-text",
  "central-idea",
  "evidence-text",
  "evidence-data",
  "inference",
  "boundaries",
  "form",
  "transitions",
  "synthesis",
] as const satisfies readonly Skill[];

const MATH_TOPICS = [
  { id: "linear-one", group: "algebra", skill: "linear", label: "Линейные уравнения с одной переменной" },
  { id: "linear-two", group: "algebra", skill: "linear", label: "Линейные уравнения с двумя переменными" },
  { id: "linear-func", group: "algebra", skill: "linear", label: "Линейные функции" },
  { id: "linear-ineq", group: "algebra", skill: "inequalities", label: "Линейные неравенства" },
  { id: "systems-lin", group: "algebra", skill: "systems", label: "Системы линейных уравнений" },
  { id: "equivalent", group: "advanced", skill: "expressions", label: "Равносильные выражения" },
  { id: "nonlinear-eq", group: "advanced", skill: "quadratics", label: "Нелинейные уравнения и системы" },
  { id: "nonlinear-func", group: "advanced", skill: "functions", label: "Нелинейные функции" },
  { id: "ratios", group: "data", skill: "percent", label: "Пропорции, скорости и единицы" },
  { id: "percentages", group: "data", skill: "percent", label: "Проценты" },
  { id: "one-var", group: "data", skill: "statistics", label: "Данные с одной переменной" },
  { id: "two-var", group: "data", skill: "statistics", label: "Данные с двумя переменными" },
  { id: "probability", group: "data", skill: "probability", label: "Вероятность" },
  { id: "sample-inference", group: "data", skill: "statistics", label: "Выводы по выборке и погрешность" },
  { id: "stat-claims", group: "data", skill: "statistics", label: "Оценка статистических выводов" },
  { id: "area-volume", group: "geometry", skill: "area-volume", label: "Площадь и объём" },
  { id: "lines-angles", group: "geometry", skill: "triangles", label: "Прямые, углы и треугольники" },
  { id: "right-triangles", group: "geometry", skill: "triangles", label: "Прямоугольные треугольники и тригонометрия" },
  { id: "circles", group: "geometry", skill: "circles", label: "Окружности" },
] as const satisfies readonly { id: string; group: TopicGroup; skill: Skill; label: string }[];

export type TopicId = (typeof RW_SKILLS)[number] | (typeof MATH_TOPICS)[number]["id"];

export type Topic = { id: TopicId; group: TopicGroup; skill: Skill; label: string; section: SectionId };

export const TOPICS: Topic[] = [
  ...RW_SKILLS.map((s) => ({ id: s, group: "rw" as const, skill: s, label: SKILL_LABELS[s], section: "rw" as const })),
  ...MATH_TOPICS.map((t) => ({ ...t, section: "math" as const })),
];

export const TOPIC_BY_ID = new Map<string, Topic>(TOPICS.map((t) => [t.id, t]));

/**
 * Навыки, у которых нет своей темы, но задачи по ним живут в другой (экспонента — в нелинейных функциях,
 * квадратные уравнения — и в уравнениях, и в функциях). Нужно для «Над чем поработать» → тренировка.
 */
export const EXTRA_SKILL_TOPICS: Partial<Record<Skill, TopicId[]>> = {
  exponential: ["nonlinear-func"],
  quadratics: ["nonlinear-func"],
};

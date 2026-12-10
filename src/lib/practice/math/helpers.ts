import "server-only";
import type { Difficulty, Letter, Question } from "@/lib/sat/types";
import { LETTERS } from "@/lib/sat/types";
import type { Rand } from "../rand";
import type { TopicId } from "../topics";

/**
 * Генератор задач: шаблон + зерно → задача. Шаблоны свои (не копии пробников и курса):
 * числа и сюжет выбираются по зерну, ответ, неверные варианты и разбор считает код.
 * id задачи — `g:<id генератора>:<зерно>`. id генератора не менять после публикации.
 */
export type Generator = {
  id: string;
  topic: TopicId;
  difficulty: Difficulty;
  make: (r: Rand, id: string) => Question;
};

/** Число как на SAT: типографский минус, без лишних нулей. */
export const num = (n: number) => {
  const v = Math.round(n * 1e6) / 1e6;
  return v < 0 ? `−${Math.abs(v)}` : String(v);
};
/** Деньги: два знака, если есть центы. */
export const money = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2));
/** Число в тексте со знаком: «+ 5» / «− 5». */
export const signed = (n: number) => (n < 0 ? `− ${Math.abs(n)}` : `+ ${n}`);

export const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

/** Дробь в разметке RichText (сокращённая; целое — просто число). */
export function frac(p: number, q: number) {
  if (q < 0) [p, q] = [-p, -q];
  const g = gcd(p, q) || 1;
  const [a, b] = [p / g, q / g];
  if (b === 1) return num(a);
  return `${a < 0 ? "−" : ""}<frac>${Math.abs(a)}|${b}</frac>`;
}
/** Дробь для вписываемого ответа: «3/4». */
export function fracText(p: number, q: number) {
  if (q < 0) [p, q] = [-p, -q];
  const g = gcd(p, q) || 1;
  const [a, b] = [p / g, q / g];
  return b === 1 ? String(a) : `${a}/${b}`;
}

/** Линейное выражение ax + b: «3x − 5», «−x + 2», «4x», «7». */
export function lin(a: number, b: number, v = "x") {
  const head = a === 0 ? "" : a === 1 ? v : a === -1 ? `−${v}` : `${num(a)}${v}`;
  if (!head) return num(b);
  return b === 0 ? head : `${head} ${signed(b)}`;
}

/**
 * Многочлен по коэффициентам от старшей степени: poly([3, −5, 2]) → «3x² − 5x + 2».
 * Нулевые члены пропускаются, коэффициенты ±1 не пишутся.
 */
export function poly(cs: number[], v = "x"): string {
  const deg = cs.length - 1;
  const parts: string[] = [];
  cs.forEach((c, i) => {
    if (c === 0) return;
    const d = deg - i;
    const mag = Math.abs(c);
    const body = d === 0 ? num(mag) : `${mag === 1 ? "" : num(mag)}${v}${d > 1 ? `<sup>${d}</sup>` : ""}`;
    parts.push(parts.length === 0 ? `${c < 0 ? "−" : ""}${body}` : ` ${c < 0 ? "−" : "+"} ${body}`);
  });
  return parts.join("") || "0";
}

/** Коэффициент перед переменной: 1 → «», −1 → «−». */
export const coef = (k: number) => (k === 1 ? "" : k === -1 ? "−" : num(k));
/** Отрицательное число в скобках — для подстановок «5 − (−3)». */
export const par = (n: number) => (n < 0 ? `(${num(n)})` : num(n));
/** Дробный коэффициент перед переменной: 1 → «», −1 → «−», иначе дробь. */
export function fracCoef(p: number, q: number) {
  const f = frac(p, q);
  return f === "1" ? "" : f === "−1" ? "−" : f;
}
/** «+ дробь» / «− дробь» для свободного члена p/q (0 — пусто). */
export function fracTerm(p: number, q: number) {
  if (p === 0) return "";
  return ` ${p * q < 0 ? "−" : "+"} ${frac(Math.abs(p), Math.abs(q))}`;
}

/**
 * Варианты A–D из чисел: верный + неверные из типичных ошибок; недостающие — соседние значения.
 */
export function numberChoices(
  r: Rand,
  correct: number,
  wrong: number[],
  fmt: (n: number) => string = num,
): { choices: [string, string, string, string]; answer: Letter } {
  const used = new Set([fmt(correct)]);
  const picked: number[] = [];
  const step = Math.max(1, Math.round(Math.abs(correct) / 10));
  for (const w of [...wrong, correct + step, correct - step, correct + 2 * step, correct * 2, correct + 3 * step]) {
    if (picked.length === 3) break;
    if (!Number.isFinite(w) || used.has(fmt(w))) continue;
    used.add(fmt(w));
    picked.push(w);
  }
  const all = r.shuffle([correct, ...picked]);
  return { choices: all.map(fmt) as [string, string, string, string], answer: LETTERS[all.indexOf(correct)] };
}

/** Варианты A–D из готовых строк: первый — верный, остальные — неверные (берутся первые 3 разных). */
export function textChoices(r: Rand, correct: string, wrong: string[]): { choices: [string, string, string, string]; answer: Letter } {
  const uniq = [...new Set(wrong.filter((w) => w !== correct))].slice(0, 3);
  if (uniq.length < 3) throw new Error(`textChoices: мало неверных вариантов для «${correct}»`);
  const all = r.shuffle([correct, ...uniq]);
  return { choices: all as [string, string, string, string], answer: LETTERS[all.indexOf(correct)] };
}

/** Ненулевое целое из диапазона. */
export function nz(r: Rand, min: number, max: number) {
  let v = 0;
  while (v === 0) v = r.int(min, max);
  return v;
}

export const NAMES = ["Aisha", "Daniyar", "Maya", "Leo", "Sofia", "Arman", "Nadia", "Omar", "Elena", "Timur", "Priya", "Marco"];

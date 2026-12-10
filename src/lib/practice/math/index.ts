import "server-only";
import { mcq, spr } from "@/lib/course/build";
import type { Difficulty, Letter, Question, Skill } from "@/lib/sat/types";
import { LETTERS } from "@/lib/sat/types";
import type { Rand } from "../rand";

/**
 * Генераторы задач Math для тренировки дня. Шаблоны свои (не копии задач пробников и курса):
 * числа и сюжет выбираются по зерну, ответ и разбор считает код — ошибок в ключе нет.
 * id задачи — `g:<id генератора>:<зерно>`, по нему задача собирается заново на сервере.
 */
export type Generator = {
  id: string;
  skill: Skill;
  difficulty: Difficulty;
  make: (r: Rand, id: string) => Question;
};

/** Число как на SAT: минус — типографский. */
export const num = (n: number) => (n < 0 ? `−${Math.abs(n)}` : String(n));
/** Деньги: два знака, если есть центы. */
export const money = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2));

/**
 * Варианты A–D: верный + неверные из типичных ошибок (кандидаты), недостающие — соседние значения.
 * Возвращает варианты в случайном порядке и букву верного.
 */
export function numberChoices(
  r: Rand,
  correct: number,
  wrong: number[],
  fmt: (n: number) => string = num,
): { choices: [string, string, string, string]; answer: Letter } {
  const key = (n: number) => fmt(n);
  const used = new Set([key(correct)]);
  const picked: number[] = [];
  for (const w of [...wrong, correct + 1, correct - 1, correct + 2, correct - 2, correct * 2, correct + 3]) {
    if (picked.length === 3) break;
    if (!Number.isFinite(w) || used.has(key(w))) continue;
    used.add(key(w));
    picked.push(w);
  }
  const all = r.shuffle([correct, ...picked]);
  const answer = LETTERS[all.indexOf(correct)];
  return { choices: all.map(fmt) as [string, string, string, string], answer };
}

// ---------------------------------------------------------------------------
// Линейные уравнения: x с двух сторон
// ---------------------------------------------------------------------------
const linearBothSides: Generator = {
  id: "lin-both",
  skill: "linear",
  difficulty: "easy",
  make(r, id) {
    const x = r.pick([-8, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 9, 11]);
    const a = r.int(4, 9);
    const c = r.int(1, a - 2);
    const b = r.pick([-15, -11, -9, -7, -5, 3, 4, 6, 8, 13]);
    const d = (a - c) * x + b;
    const lhs = `${a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)}`;
    const rhs = `${c === 1 ? "" : c}x ${d < 0 ? "−" : "+"} ${Math.abs(d)}`;
    // Типичные ошибки: знак при переносе числа, сложили коэффициенты вместо вычитания
    const wrongs = [(d + b) / (a - c), (d - b) / (a + c), -x];
    const { choices, answer } = numberChoices(
      r,
      x,
      wrongs.filter((w) => Number.isInteger(w)),
    );
    return mcq({
      id,
      skill: "linear",
      difficulty: "easy",
      passage: `${lhs} = ${rhs}`,
      prompt: "What value of <i>x</i> is the solution to the given equation?",
      choices,
      answer,
      explanation: `Переносим x влево, числа вправо: ${a}x − ${c === 1 ? "" : c}x = ${num(d)} ${b < 0 ? "+" : "−"} ${Math.abs(b)}, то есть ${a - c}x = ${num(d - b)}. Значит, x = ${num(d - b)} / ${a - c} = ${num(x)}. Частая ошибка — не поменять знак числа при переносе.`,
    });
  },
};

// ---------------------------------------------------------------------------
// Системы: исключение переменной
// ---------------------------------------------------------------------------
const systemElimination: Generator = {
  id: "sys-elim",
  skill: "systems",
  difficulty: "medium",
  make(r, id) {
    const x = r.int(-4, 9) || 5;
    const y = r.int(-5, 8) || 3;
    const a1 = r.int(1, 5);
    const b = r.int(2, 6);
    const a2 = r.int(1, 4);
    const c1 = a1 * x + b * y;
    const c2 = a2 * x - b * y;
    const coef = (k: number) => (k === 1 ? "" : String(k));
    const asked = r.pick(["x", "y", "x + y"] as const);
    const value = asked === "x" ? x : asked === "y" ? y : x + y;
    const wrongs = asked === "x" ? [y, x + y, -x] : asked === "y" ? [x, x + y, -y] : [x - y, x, y];
    const { choices, answer } = numberChoices(r, value, wrongs);
    return mcq({
      id,
      skill: "systems",
      difficulty: "medium",
      passage: `${coef(a1)}x + ${b}y = ${num(c1)}\n${coef(a2)}x − ${b}y = ${num(c2)}`,
      prompt: `The solution to the given system of equations is (<i>x</i>, <i>y</i>). What is the value of <i>${asked === "x + y" ? "x</i> + <i>y" : asked}</i>?`,
      choices,
      answer,
      explanation: `Сложим уравнения — y исчезнет: ${a1 + a2}x = ${num(c1 + c2)}, x = ${num(x)}. Подставим в первое: ${coef(a1)}·(${num(x)}) + ${b}y = ${num(c1)}, откуда y = ${num(y)}. ${asked === "x" ? `Ответ: x = ${num(x)}.` : asked === "y" ? `Ответ: y = ${num(y)}.` : `Ответ: x + y = ${num(x)} + (${num(y)}) = ${num(x + y)}.`} Проверь, какую величину спрашивают, — в вариантах есть и x, и y.`,
    });
  },
};

// ---------------------------------------------------------------------------
// Проценты: скидка, затем налог
// ---------------------------------------------------------------------------
const ITEMS = ["backpack", "jacket", "pair of headphones", "desk lamp", "pair of running shoes", "board game"];

const discountThenTax: Generator = {
  id: "pct-disc-tax",
  skill: "percent",
  difficulty: "medium",
  make(r, id) {
    const item = r.pick(ITEMS);
    const price = r.pick([40, 60, 80, 120, 150, 160, 200, 240]);
    const off = r.pick([10, 15, 20, 25, 30, 40]);
    const tax = r.pick([5, 8, 10]);
    const sale = (price * (100 - off)) / 100;
    const total = Math.round(sale * (100 + tax)) / 100;
    // Вписываемый ответ на SAT — до 5 символов
    const asSpr = r.chance(0.35) && String(total).length <= 5;
    const explanation = `Сначала скидка: ${price} · (1 − ${off / 100}) = ${money(sale)}. Налог считается от цены со скидкой: ${money(sale)} · ${1 + tax / 100} = ${money(total)}. Ошибка — вычесть ${off - tax}% сразу (${money(Math.round(price * (100 - off + tax)) / 100)}): проценты здесь считаются от разных сумм, их нельзя просто сложить.`;
    const passage = `A store sells a ${item} for $${price}. During a sale, the price is reduced by ${off}%, and then a ${tax}% sales tax is applied to the reduced price.`;
    if (asSpr) {
      return spr({
        id,
        skill: "percent",
        difficulty: "medium",
        passage,
        prompt: "What is the total cost, in dollars, of the item during the sale?",
        answer: String(total),
        value: total,
        explanation,
      });
    }
    const wrongs = [
      Math.round(price * (100 - off + tax)) / 100, // проценты сложили
      sale, // забыли налог
      Math.round((sale + tax) * 100) / 100, // налог как доллары
      Math.round(sale * (100 - tax)) / 100, // налог вычли вместо прибавления
    ];
    const { choices, answer } = numberChoices(r, total, wrongs, money);
    return mcq({
      id,
      skill: "percent",
      difficulty: "medium",
      passage,
      prompt: "What is the total cost, in dollars, of the item during the sale?",
      choices: choices.map((c) => `$${c}`) as [string, string, string, string],
      answer,
      explanation,
    });
  },
};

export const MATH_GENERATORS: Generator[] = [linearBothSides, systemElimination, discountThenTax];

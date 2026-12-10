import "server-only";
import { mcq, spr } from "@/lib/course/build";
import { LETTERS } from "@/lib/sat/types";
import type { Rand } from "../rand";
import { coef, lin, num, numberChoices, nz, par, poly, signed, textChoices, type Generator } from "./helpers";

/** Advanced Math: равносильные выражения, нелинейные уравнения и системы, нелинейные функции. */

/** (x + p)(x + q) с учётом знаков: «(x − 3)(x + 5)». */
const factor = (p: number, q: number, v = "x") => `(${v} ${signed(p)})(${v} ${signed(q)})`;
/** Два разных ненулевых целых корня. */
function roots(r: Rand, lo = -9, hi = 9): [number, number] {
  const a = nz(r, lo, hi);
  let b = nz(r, lo, hi);
  while (b === a || b === -a) b = nz(r, lo, hi);
  return [a, b];
}

// ───────────────────────────── Equivalent expressions
const eqExpand: Generator = {
  id: "eq-expand",
  topic: "equivalent",
  difficulty: "medium",
  make(r, id) {
    const a = r.int(1, 5);
    const b = nz(r, -7, 7);
    const c = r.int(1, 4);
    const d = nz(r, -7, 7);
    const mid = a * d + b * c;
    const ex = (k: number[]) => poly(k);
    const { choices, answer } = textChoices(r, ex([a * c, mid, b * d]), [
      ex([a * c, 0, b * d]),
      ex([a * c, a * d - b * c, b * d]),
      ex([a * c, -mid, b * d]),
      ex([a + c, mid, b * d]),
      ex([a * c, mid, -b * d]),
      ex([a * c, a * d, b * d]),
      ex([a * c, b * c, b * d]),
      ex([a * c, mid, b + d]),
    ]);
    return mcq({
      id,
      skill: "expressions",
      difficulty: "medium",
      prompt: `Which expression is equivalent to (${lin(a, b)})(${lin(c, d)})?`,
      choices,
      answer,
      explanation: `Перемножаем каждое слагаемое на каждое: ${coef(a)}x·${coef(c)}x = ${poly([a * c, 0, 0])}, ${coef(a)}x·${par(d)} + ${par(b)}·${coef(c)}x = ${poly([mid, 0])}, ${par(b)}·${par(d)} = ${num(b * d)}. Итого ${ex([a * c, mid, b * d])}. Ловушка — потерять средний член.`,
    });
  },
};

const eqFactor: Generator = {
  id: "eq-factor",
  topic: "equivalent",
  difficulty: "medium",
  make(r, id) {
    const [p, q] = roots(r, -8, 8);
    const sum = p + q;
    const prod = p * q;
    const { choices, answer } = textChoices(r, factor(p, q), [factor(-p, -q), factor(p, -q), factor(-p, q), factor(sum, prod > 0 ? 1 : -1)]);
    return mcq({
      id,
      skill: "expressions",
      difficulty: "medium",
      prompt: `Which expression is equivalent to ${poly([1, sum, prod])}?`,
      choices,
      answer,
      explanation: `Ищем два числа: произведение ${num(prod)}, сумма ${num(sum)}. Это ${num(p)} и ${num(q)}, значит ${factor(p, q)}. Проверка раскрытием скобок даёт исходное выражение.`,
    });
  },
};

const eqDiffSquares: Generator = {
  id: "eq-diffsq",
  topic: "equivalent",
  difficulty: "medium",
  make(r, id) {
    const a = r.int(1, 7);
    const b = r.int(1, 9);
    const ax = a === 1 ? "x" : `${a}x`;
    const { choices, answer } = textChoices(r, `(${ax} − ${b})(${ax} + ${b})`, [`(${ax} − ${b})<sup>2</sup>`, `(${ax} + ${b})<sup>2</sup>`, ...(a > 1 ? [`(${a * a}x − ${b})(x + ${b})`] : []), `(${ax} − ${b * b})(${ax} + ${b * b})`, `(${ax} − ${b})(${ax} − ${b})`]);
    return mcq({
      id,
      skill: "expressions",
      difficulty: "medium",
      prompt: `Which expression is equivalent to ${poly([a * a, 0, -(b * b)])}?`,
      choices,
      answer,
      explanation: `Разность квадратов: ${poly([a * a, 0, 0])} = (${ax})<sup>2</sup>, ${b * b} = ${b}<sup>2</sup>, и A<sup>2</sup> − B<sup>2</sup> = (A − B)(A + B). Ответ (${ax} − ${b})(${ax} + ${b}). (${ax} − ${b})<sup>2</sup> дал бы ещё средний член.`,
    });
  },
};

const eqExponents: Generator = {
  id: "eq-exponents",
  topic: "equivalent",
  difficulty: "medium",
  make(r, id) {
    const kind = r.pick(["product", "power", "quotient"] as const);
    const a = r.int(2, 7);
    let b = r.int(2, 6);
    if (kind === "quotient" && b === a) b = a === 2 ? 3 : a - 1;
    const c = r.int(1, Math.min(4, a + b - 2));
    const sup = (n: number) => `x<sup>${num(n)}</sup>`;
    if (kind === "power") {
      const { choices, answer } = textChoices(r, sup(a * b), [sup(a + b), sup(a ** b > 99 ? a * b + 1 : a ** b), sup(a * b - 1), sup(a * b + 1), sup(a + b + 1), sup(a * b + 2), sup(a)]);
      return mcq({
        id,
        skill: "expressions",
        difficulty: "easy",
        prompt: `Which expression is equivalent to (x<sup>${a}</sup>)<sup>${b}</sup>?`,
        choices,
        answer,
        explanation: `Степень в степень — показатели перемножаются: ${a}·${b} = ${a * b}. Складывают их при умножении одинаковых оснований, а не здесь.`,
      });
    }
    const e = kind === "product" ? a + b - c : a - b;
    const prompt = kind === "product" ? `Which expression is equivalent to <frac>x<sup>${a}</sup> · x<sup>${b}</sup>|x<sup>${c}</sup></frac>, where x ≠ 0?` : `Which expression is equivalent to <frac>x<sup>${a}</sup>|x<sup>${b}</sup></frac>, where x ≠ 0?`;
    const { choices, answer } = textChoices(r, sup(e), kind === "product" ? [sup(a * b - c), sup(a + b + c), sup((a * b) / c === Math.floor((a * b) / c) ? (a * b) / c : a + b), sup(e + 2), sup(e - 1), sup(a + b)] : [sup(a / b === Math.floor(a / b) ? a / b : a + b), sup(a + b), sup(b - a), sup(a * b), sup(e + 1)]);
    return mcq({
      id,
      skill: "expressions",
      difficulty: "medium",
      prompt,
      choices,
      answer,
      explanation:
        kind === "product"
          ? `При умножении показатели складываются (${a} + ${b} = ${a + b}), при делении — вычитаются: ${a + b} − ${c} = ${num(e)}. Ответ ${sup(e)}.`
          : `При делении одинаковых оснований показатели вычитаются: ${a} − ${b} = ${num(e)}.${e < 0 ? ` Отрицательная степень — это дробь 1/x<sup>${-e}</sup>.` : ""}`,
    });
  },
};

const eqSubtract: Generator = {
  id: "eq-subtract",
  topic: "equivalent",
  difficulty: "easy",
  make(r, id) {
    const p = [r.int(2, 8), nz(r, -9, 9), nz(r, -12, 12)];
    const q = [r.int(1, 6), nz(r, -9, 9), nz(r, -12, 12)];
    if (p[0] === q[0]) p[0] += 1;
    const res = p.map((v, i) => v - q[i]);
    const wrongSign = [p[0] - q[0], p[1] + q[1], p[2] + q[2]];
    const { choices, answer } = textChoices(r, poly(res), [poly(wrongSign), poly([p[0] - q[0], p[1] - q[1], p[2] + q[2]]), poly(p.map((v, i) => v + q[i])), poly([p[0] + q[0], p[1] - q[1], p[2] - q[2]])]);
    return mcq({
      id,
      skill: "expressions",
      difficulty: "easy",
      prompt: `Which expression is equivalent to (${poly(p)}) − (${poly(q)})?`,
      choices,
      answer,
      explanation: `Минус перед скобкой меняет знак каждого слагаемого во второй скобке: −(${poly(q)}) = ${poly(q.map((v) => -v))}. Складываем подобные: ${poly(res)}. Частая ошибка — поменять знак только у первого слагаемого.`,
    });
  },
};

const eqCoefficient: Generator = {
  id: "eq-coef",
  topic: "equivalent",
  difficulty: "hard",
  make(r, id) {
    const a = r.int(1, 5);
    const b = nz(r, -7, 7);
    const c = r.int(1, 4);
    const d = nz(r, -7, 7);
    const ask = r.pick(["a", "b", "c"] as const);
    const coefs = { a: a * c, b: a * d + b * c, c: b * d };
    return spr({
      id,
      skill: "expressions",
      difficulty: "hard",
      passage: `(${lin(a, b)})(${lin(c, d)}) = <i>a</i>x<sup>2</sup> + <i>b</i>x + <i>c</i>`,
      prompt: `The given equation is true for all values of <i>x</i>, where <i>a</i>, <i>b</i>, and <i>c</i> are constants. What is the value of <i>${ask}</i>?`,
      answer: String(coefs[ask]),
      value: coefs[ask],
      explanation: `Раскроем скобки: ${poly([coefs.a, coefs.b, coefs.c])}. Сравним коэффициенты: a = ${num(coefs.a)}, b = ${num(coefs.b)}, c = ${num(coefs.c)}. Спрашивают ${ask} = ${num(coefs[ask])}.`,
    });
  },
};

// ───────────────────────────── Nonlinear equations and systems
const neQuadRoots: Generator = {
  id: "ne-roots",
  topic: "nonlinear-eq",
  difficulty: "medium",
  make(r, id) {
    const [p, q] = roots(r, -9, 9);
    const k = r.pick([1, 1, 1, 2, 3]);
    const cs = [k, -k * (p + q), k * p * q];
    const ask = r.pick(["positive", "sum", "product"] as const);
    const pos = Math.max(p, q);
    if (ask === "positive" && pos <= 0) return neQuadRoots.make(r, id);
    const value = ask === "positive" ? pos : ask === "sum" ? p + q : p * q;
    return spr({
      id,
      skill: "quadratics",
      difficulty: "medium",
      passage: `${poly(cs)} = 0`,
      prompt:
        ask === "positive"
          ? "What is the positive solution to the given equation?"
          : ask === "sum"
            ? "What is the sum of the solutions to the given equation?"
            : "What is the product of the solutions to the given equation?",
      answer: String(value),
      value,
      explanation: `${k > 1 ? `Разделим на ${k}: ${poly([1, -(p + q), p * q])} = 0. ` : ""}Разложим: ${factor(-p, -q)} = 0, корни x = ${num(p)} и x = ${num(q)}. ${ask === "positive" ? `Положительный — ${num(pos)}.` : ask === "sum" ? `Сумма ${num(p + q)} (по Виету — это −b/a).` : `Произведение ${num(p * q)} (по Виету — это c/a).`}`,
    });
  },
};

const SOL_COUNT = ["Exactly two real solutions", "Exactly one real solution", "No real solutions", "Infinitely many real solutions"] as const;

const neDiscriminant: Generator = {
  id: "ne-disc",
  topic: "nonlinear-eq",
  difficulty: "hard",
  make(r, id) {
    const kind = r.pick(["two", "one", "none"] as const);
    let a = r.int(1, 4);
    let b = 0;
    let c = 0;
    if (kind === "one") {
      const h = nz(r, -6, 6);
      a = r.pick([1, 1, 4, 9]);
      const s = Math.sqrt(a);
      b = -2 * s * h * (a === 1 ? 1 : 1);
      c = h * h;
      // (√a·x − h)^2 = a x² − 2√a h x + h²
    } else {
      b = nz(r, -9, 9);
      const disc0 = b * b;
      c = kind === "two" ? Math.floor(disc0 / (4 * a)) - r.int(1, 6) : Math.floor(disc0 / (4 * a)) + r.int(1, 6);
      if (c === 0) c = kind === "two" ? -3 : 5;
    }
    const D = b * b - 4 * a * c;
    const real = D > 0 ? 0 : D === 0 ? 1 : 2;
    return mcq({
      id,
      skill: "quadratics",
      difficulty: "hard",
      passage: `${poly([a, b, c])} = 0`,
      prompt: "How many distinct real solutions does the given equation have?",
      choices: [...SOL_COUNT],
      answer: LETTERS[real],
      explanation: `Дискриминант: b<sup>2</sup> − 4ac = ${par(b)}<sup>2</sup> − 4·${a}·${par(c)} = ${num(D)}. ${D > 0 ? "Больше нуля — два различных решения." : D === 0 ? "Равен нулю — ровно одно решение." : "Меньше нуля — действительных решений нет."}`,
    });
  },
};

const neSystem: Generator = {
  id: "ne-system",
  topic: "nonlinear-eq",
  difficulty: "hard",
  make(r, id) {
    const [x1, x2] = roots(r, -5, 5);
    const m = nz(r, -3, 3);
    const d = r.int(-6, 6);
    // x² + bx + c = mx + d имеет корни x1, x2
    const b = m - (x1 + x2);
    const c = d + x1 * x2;
    const y = (x: number) => m * x + d;
    const pt = (x: number, yy: number) => `(${num(x)}, ${num(yy)})`;
    const { choices, answer } = textChoices(r, pt(x1, y(x1)), [pt(-x1, y(x1)), pt(x1, -y(x1) || 3), pt(y(x1), x1), pt(-x2, y(-x2) + 1), pt(x1, y(x1) + 2)]);
    return mcq({
      id,
      skill: "quadratics",
      difficulty: "hard",
      passage: `<i>y</i> = ${poly([1, b, c])}\n<i>y</i> = ${lin(m, d)}`,
      prompt: "Which ordered pair (<i>x</i>, <i>y</i>) is a solution to the given system of equations?",
      choices,
      answer,
      explanation: `Приравняем правые части: ${poly([1, b, c])} = ${lin(m, d)}, то есть ${poly([1, b - m, c - d])} = 0, ${factor(-x1, -x2)} = 0, x = ${num(x1)} или x = ${num(x2)}. При x = ${num(x1)}: y = ${num(y(x1))}. Можно было проверить каждую пару подстановкой в оба уравнения.`,
    });
  },
};

const neRadical: Generator = {
  id: "ne-radical",
  topic: "nonlinear-eq",
  difficulty: "medium",
  make(r, id) {
    const b = r.int(2, 9);
    const a = nz(r, -15, 15);
    const k = r.pick([1, 1, 2, 3]);
    // √(kx + a) = b → x = (b² − a)/k
    const x = (b * b - a) / k;
    if (!Number.isInteger(x)) return neRadical.make(r, id);
    return spr({
      id,
      skill: "quadratics",
      difficulty: "medium",
      passage: `√(${lin(k, a)}) = ${b}`,
      prompt: "What value of <i>x</i> satisfies the given equation?",
      answer: String(x),
      value: x,
      explanation: `Возведём обе части в квадрат: ${lin(k, a)} = ${b * b}. ${k > 1 ? `${k}x = ${b * b - a}, ` : ""}x = ${num(x)}. Проверка: √(${num(k * x + a)}) = ${b} — верно.`,
    });
  },
};

const neAbsolute: Generator = {
  id: "ne-abs",
  topic: "nonlinear-eq",
  difficulty: "medium",
  make(r, id) {
    const a = nz(r, -9, 9);
    const b = r.int(2, 12);
    const ask = r.pick(["sum", "greater", "smaller"] as const);
    const v = ask === "sum" ? 2 * a : ask === "greater" ? a + b : a - b;
    return spr({
      id,
      skill: "quadratics",
      difficulty: "medium",
      passage: `|x ${signed(-a)}| = ${b}`,
      prompt: ask === "sum" ? "What is the sum of the solutions to the given equation?" : `What is the ${ask} of the two solutions to the given equation?`,
      answer: String(v),
      value: v,
      explanation: `Модуль равен ${b}, когда выражение равно ${b} или −${b}: x ${signed(-a)} = ${b} → x = ${num(a + b)}; x ${signed(-a)} = −${b} → x = ${num(a - b)}. ${ask === "sum" ? `Сумма ${num(2 * a)}.` : `Ответ ${num(v)}.`}`,
    });
  },
};

const neRational: Generator = {
  id: "ne-rational",
  topic: "nonlinear-eq",
  difficulty: "medium",
  make(r, id) {
    const a = nz(r, -8, 8);
    const m = nz(r, -6, 6);
    const t = nz(r, -6, 6);
    const k = m * t;
    const x = a + t;
    return spr({
      id,
      skill: "quadratics",
      difficulty: "medium",
      passage: `<frac>${num(k)}|x ${signed(-a)}</frac> = ${num(m)}`,
      prompt: "What is the solution to the given equation?",
      answer: String(x),
      value: x,
      explanation: `Умножим обе части на (x ${signed(-a)}): ${num(k)} = ${num(m)}(x ${signed(-a)}), x ${signed(-a)} = ${num(t)}, x = ${num(x)}. Проверка: x ≠ ${num(a)}, знаменатель не равен нулю.`,
    });
  },
};

// ───────────────────────────── Nonlinear functions
const nfEvalQuad: Generator = {
  id: "nf-eval",
  topic: "nonlinear-func",
  difficulty: "easy",
  make(r, id) {
    const a = nz(r, -3, 4);
    const b = r.int(-8, 8);
    const c = r.int(-12, 12);
    const k = nz(r, -4, 4);
    const v = a * k * k + b * k + c;
    const { choices, answer } = numberChoices(r, v, [a * k * 2 + b * k + c, -a * k * k + b * k + c, a * k * k - b * k + c]);
    return mcq({
      id,
      skill: "functions",
      difficulty: "easy",
      passage: `<i>f</i>(<i>x</i>) = ${poly([a, b, c])}`,
      prompt: `For the given function <i>f</i>, what is the value of <i>f</i>(${num(k)})?`,
      choices,
      answer,
      explanation: `Подставим x = ${num(k)} везде: ${a}·${par(k)}<sup>2</sup> ${signed(b)}·${par(k)} ${signed(c)} = ${num(a * k * k)} ${signed(b * k)} ${signed(c)} = ${num(v)}. ${k < 0 ? `Квадрат отрицательного числа положителен: ${par(k)}<sup>2</sup> = ${k * k}.` : `Не путай ${par(k)}<sup>2</sup> = ${k * k} с 2·${k}.`}`,
    });
  },
};

const nfVertex: Generator = {
  id: "nf-vertex",
  topic: "nonlinear-func",
  difficulty: "medium",
  make(r, id) {
    const a = nz(r, -3, 3);
    const h = nz(r, -7, 7);
    const k = r.int(-9, 9);
    const ask = r.pick(["vertex", "extreme"] as const);
    const f = `<i>f</i>(<i>x</i>) = ${coef(a)}(x ${signed(-h)})<sup>2</sup> ${signed(k)}`.replace(" + 0", "");
    if (ask === "vertex") {
      const pt = (x: number, y: number) => `(${num(x)}, ${num(y)})`;
      const { choices, answer } = textChoices(r, pt(h, k), [pt(-h, k), pt(h, -k || 2), pt(-h, -k || -2), pt(k, h)]);
      return mcq({
        id,
        skill: "functions",
        difficulty: "medium",
        passage: f,
        prompt: "What are the coordinates of the vertex of the graph of <i>y</i> = <i>f</i>(<i>x</i>) in the <i>xy</i>-plane?",
        choices,
        answer,
        explanation: `Вершинная форма a(x − h)<sup>2</sup> + k даёт вершину (h, k). Здесь x ${signed(-h)} = x − (${num(h)}), поэтому h = ${num(h)}, k = ${num(k)}. Ловушка — взять h со знаком из скобки.`,
      });
    }
    const word = a > 0 ? "minimum" : "maximum";
    return spr({
      id,
      skill: "functions",
      difficulty: "medium",
      passage: f,
      prompt: `What is the ${word} value of the given function?`,
      answer: String(k),
      value: k,
      explanation: `${a > 0 ? "a > 0 — ветви вверх, у функции есть минимум" : "a < 0 — ветви вниз, у функции есть максимум"}; он достигается в вершине (${num(h)}, ${num(k)}). Значение — y-координата вершины: ${num(k)}. Ловушка — ответить x-координатой ${num(h)}.`,
    });
  },
};

const nfZeros: Generator = {
  id: "nf-zeros",
  topic: "nonlinear-func",
  difficulty: "medium",
  make(r, id) {
    const [p, q] = roots(r, -8, 8);
    const a = r.pick([1, 2, -1, 3]);
    const f = `<i>f</i>(<i>x</i>) = ${coef(a)}${factor(-p, -q)}`;
    const ask = r.pick(["intercept", "sum", "yint"] as const);
    if (ask === "yint") {
      const y0 = a * p * q;
      const { choices, answer } = numberChoices(r, y0, [p * q, -y0, a * (p + q)]);
      return mcq({
        id,
        skill: "functions",
        difficulty: "medium",
        passage: f,
        prompt: "What is the <i>y</i>-intercept of the graph of <i>y</i> = <i>f</i>(<i>x</i>)? (Give the <i>y</i>-coordinate.)",
        choices,
        answer,
        explanation: `y-пересечение — это f(0): ${coef(a)}(0 ${signed(-p)})(0 ${signed(-q)}) = ${a === 1 ? "" : `${par(a)}·`}${par(-p)}·${par(-q)} = ${num(y0)}.`,
      });
    }
    if (ask === "sum") {
      return spr({
        id,
        skill: "functions",
        difficulty: "medium",
        passage: f,
        prompt: "What is the sum of the <i>x</i>-coordinates of the <i>x</i>-intercepts of the graph of <i>y</i> = <i>f</i>(<i>x</i>)?",
        answer: String(p + q),
        value: p + q,
        explanation: `Нули функции — где скобки равны нулю: x = ${num(p)} и x = ${num(q)}. Сумма ${num(p + q)}. Знаки противоположны числам в скобках.`,
      });
    }
    const pt = (x: number) => `(${num(x)}, 0)`;
    const { choices, answer } = textChoices(r, pt(p), [pt(-p), pt(-q), `(0, ${num(p)})`, pt(a * p === p ? p + 1 : a * p)].filter((c) => c !== pt(q)));
    return mcq({
      id,
      skill: "functions",
      difficulty: "medium",
      passage: f,
      prompt: "Which of the following is an <i>x</i>-intercept of the graph of <i>y</i> = <i>f</i>(<i>x</i>)?",
      choices,
      answer,
      explanation: `f(x) = 0, когда x ${signed(-p)} = 0 или x ${signed(-q)} = 0, то есть x = ${num(p)} или x = ${num(q)}. Пересечения: (${num(p)}, 0) и (${num(q)}, 0). Ловушка — взять число из скобки с тем же знаком.`,
    });
  },
};

const nfExpRate: Generator = {
  id: "nf-exp-rate",
  topic: "nonlinear-func",
  difficulty: "medium",
  make(r, id) {
    const grow = r.chance(0.5);
    const p = r.pick([2, 3, 4, 5, 6, 8, 12, 15, 20, 25]);
    const base = grow ? 1 + p / 100 : 1 - p / 100;
    const P0 = r.pick([500, 800, 1200, 2500, 4000, 15000]);
    const ctx = grow
      ? r.pick([{ what: "the number of members of an online club", unit: "years" }, { what: "the value, in dollars, of an investment", unit: "years" }, { what: "the population of a town", unit: "years" }])
      : r.pick([{ what: "the value, in dollars, of a used car", unit: "years" }, { what: "the amount, in milligrams, of a medicine in a patient's body", unit: "hours" }]);
    const t = ctx.unit === "hours" ? "h" : "t";
    const correct = `It ${grow ? "increases" : "decreases"} by ${p}% every ${ctx.unit === "hours" ? "hour" : "year"}.`;
    const { choices, answer } = textChoices(r, correct, [
      `It ${grow ? "increases" : "decreases"} by ${num(base * 100)}% every ${ctx.unit === "hours" ? "hour" : "year"}.`,
      `It ${grow ? "decreases" : "increases"} by ${p}% every ${ctx.unit === "hours" ? "hour" : "year"}.`,
      `It ${grow ? "increases" : "decreases"} by ${num(base)} every ${ctx.unit === "hours" ? "hour" : "year"}.`,
      `It ${grow ? "increases" : "decreases"} by ${p} every ${ctx.unit === "hours" ? "hour" : "year"}.`,
    ]);
    return mcq({
      id,
      skill: "exponential",
      difficulty: "medium",
      passage: `The function <i>f</i>(<i>${t}</i>) = ${P0.toLocaleString("en-US")}(${num(base)})<sup>${t}</sup> gives ${ctx.what} <i>${t}</i> ${ctx.unit} after the start of a study.`,
      prompt: `Which statement best describes how ${ctx.what} changes?`,
      choices,
      answer,
      explanation: `Основание ${num(base)} = 1 ${grow ? "+" : "−"} ${num(p / 100)}: каждый ${ctx.unit === "hours" ? "час" : "год"} величина умножается на ${num(base)}, то есть ${grow ? "растёт" : "уменьшается"} на ${p}%. ${grow ? "" : `Ловушка — ответить «на ${num(base * 100)}%»: это сколько остаётся, а не сколько теряется.`}`,
    });
  },
};

const nfExpDouble: Generator = {
  id: "nf-exp-double",
  topic: "nonlinear-func",
  difficulty: "medium",
  make(r, id) {
    const N = r.pick([50, 100, 150, 200, 300, 400]);
    const period = r.pick([2, 3, 4, 5, 6]);
    const times = r.int(2, 5);
    const factorK = r.pick([2, 3] as const);
    const T = period * times;
    const v = N * factorK ** times;
    const word = factorK === 2 ? "doubles" : "triples";
    const { choices, answer } = numberChoices(r, v, [N * factorK * times, N * factorK ** (times + 1), N + N * factorK * times]);
    return mcq({
      id,
      skill: "exponential",
      difficulty: "medium",
      passage: `A culture of bacteria starts with ${N} bacteria. The number of bacteria ${word} every ${period} hours.`,
      prompt: `How many bacteria will there be ${T} hours after the start?`,
      choices,
      answer,
      explanation: `${T} часов — это ${T}/${period} = ${times} периода. Каждый период число умножается на ${factorK}: ${N}·${factorK}<sup>${times}</sup> = ${num(v)}. Ловушка — умножить на ${factorK}·${times} (так растёт линейная функция, а не экспонента).`,
    });
  },
};

const nfExpModel: Generator = {
  id: "nf-exp-model",
  topic: "nonlinear-func",
  difficulty: "hard",
  make(r, id) {
    const grow = r.chance(0.5);
    const p = r.pick([3, 5, 8, 10, 15, 20]);
    const V0 = r.pick([1200, 3000, 5000, 18000, 25000]);
    const b = num(grow ? 1 + p / 100 : 1 - p / 100);
    const what = grow ? `A savings account has $${V0.toLocaleString("en-US")}, and its balance increases by ${p}% each year.` : `A machine is worth $${V0.toLocaleString("en-US")}, and its value decreases by ${p}% each year.`;
    const V = `${V0.toLocaleString("en-US")}`;
    const { choices, answer } = textChoices(r, `<i>V</i> = ${V}(${b})<sup><i>t</i></sup>`, [
      `<i>V</i> = ${V}(${num(p / 100)})<sup><i>t</i></sup>`,
      `<i>V</i> = ${V}(${num(grow ? 1 - p / 100 : 1 + p / 100)})<sup><i>t</i></sup>`,
      `<i>V</i> = ${V} ${grow ? "+" : "−"} ${num((V0 * p) / 100)}<i>t</i>`,
      `<i>V</i> = ${V}(${grow ? 1 + p : 1 - p})<sup><i>t</i></sup>`,
    ]);
    return mcq({
      id,
      skill: "exponential",
      difficulty: "hard",
      passage: what,
      prompt: "Which equation gives the value <i>V</i>, in dollars, after <i>t</i> years?",
      choices,
      answer,
      explanation: `Изменение на один и тот же процент каждый год — это экспонента: V = V<sub>0</sub>·(1 ${grow ? "+" : "−"} r)<sup>t</sup>, r = ${num(p / 100)}. Основание ${b}. Линейная формула (${grow ? "+" : "−"} ${num((V0 * p) / 100)}t) была бы верна, если бы каждый год менялась одна и та же сумма.`,
    });
  },
};

const nfTransform: Generator = {
  id: "nf-shift",
  topic: "nonlinear-func",
  difficulty: "hard",
  make(r, id) {
    const h = nz(r, -5, 5);
    const k = r.int(-6, 6);
    const dx = nz(r, -4, 4);
    const dy = nz(r, -5, 5);
    const pt = (x: number, y: number) => `(${num(x)}, ${num(y)})`;
    const { choices, answer } = textChoices(r, pt(h + dx, k + dy), [pt(h - dx, k + dy), pt(h + dx, k - dy), pt(h - dx, k - dy), pt(h + dy, k + dx)]);
    return mcq({
      id,
      skill: "functions",
      difficulty: "hard",
      passage: `The vertex of the graph of the quadratic function <i>y</i> = <i>f</i>(<i>x</i>) is ${pt(h, k)}. The function <i>g</i> is defined by <i>g</i>(<i>x</i>) = <i>f</i>(<i>x</i> ${signed(-dx)}) ${signed(dy)}.`,
      prompt: "What are the coordinates of the vertex of the graph of <i>y</i> = <i>g</i>(<i>x</i>)?",
      choices,
      answer,
      explanation: `f(x ${signed(-dx)}) сдвигает график ${dx > 0 ? "вправо" : "влево"} на ${Math.abs(dx)} (знак в скобке обратный), а ${signed(dy)} снаружи — ${dy > 0 ? "вверх" : "вниз"} на ${Math.abs(dy)}. Вершина: (${num(h)} ${signed(dx)}, ${num(k)} ${signed(dy)}) = ${pt(h + dx, k + dy)}.`,
    });
  },
};

const nfParabolaGraph: Generator = {
  id: "nf-graph",
  topic: "nonlinear-func",
  difficulty: "medium",
  make(r, id) {
    const [p, q] = roots(r, -6, 6);
    const a = r.pick([1, -1]);
    const f = (x: number) => a * (x - p) * (x - q);
    const vx = (p + q) / 2;
    const vy = f(vx);
    // Парабола должна читаться: вершина не у самой оси и не за краем
    if (Math.abs(vy) > 9 || Math.abs(vy) < 2 || Math.abs(p - q) < 3) return nfParabolaGraph.make(r, id);
    const xs = Array.from({ length: 81 }, (_, i) => -10 + i * 0.25);
    const eq = (aa: number, pp: number, qq: number) => `<i>y</i> = ${coef(aa)}${factor(-pp, -qq)}`;
    const { choices, answer } = textChoices(r, eq(a, p, q), [eq(a, -p, -q), eq(-a, p, q), eq(a, p, -q), eq(-a, -p, -q)]);
    return mcq({
      id,
      skill: "functions",
      difficulty: "medium",
      figure: {
        kind: "plane",
        x: [-8, 8],
        y: [-10, 10],
        lines: [xs.map((x) => [x, f(x)] as [number, number]).filter(([, y]) => Math.abs(y) <= 14)],
        dots: [
          [p, 0],
          [q, 0],
        ],
        alt: `Парабола ветвями ${a > 0 ? "вверх" : "вниз"}, пересекает ось x в точках (${num(p)}, 0) и (${num(q)}, 0).`,
      },
      prompt: "The graph of a quadratic function is shown. Which equation could define the function?",
      choices,
      answer,
      explanation: `Нули на графике: x = ${num(p)} и x = ${num(q)}, значит множители ${factor(-p, -q)} (знаки в скобках противоположны нулям). Ветви ${a > 0 ? "вверх — коэффициент положительный" : "вниз — перед скобками минус"}.`,
    });
  },
};


const neSquare: Generator = {
  id: "ne-square",
  topic: "nonlinear-eq",
  difficulty: "easy",
  make(r, id) {
    const x = r.int(2, 15);
    const k = r.pick([1, 1, 2, 3, 4]);
    const m = r.int(0, 20);
    return spr({
      id,
      skill: "quadratics",
      difficulty: "easy",
      passage: `${coef(k)}x<sup>2</sup>${m ? ` − ${m}` : ""} = ${k * x * x - m}`,
      prompt: "What is the positive solution to the given equation?",
      answer: String(x),
      value: x,
      explanation: `${m ? `Прибавим ${m}: ${coef(k)}x<sup>2</sup> = ${k * x * x}. ` : ""}${k > 1 ? `Разделим на ${k}: x<sup>2</sup> = ${x * x}. ` : ""}x = ±${x}, положительное решение — ${x}.`,
    });
  },
};

export const ADVANCED: Generator[] = [
  neSquare,
  eqExpand,
  eqFactor,
  eqDiffSquares,
  eqExponents,
  eqSubtract,
  eqCoefficient,
  neQuadRoots,
  neDiscriminant,
  neSystem,
  neRadical,
  neAbsolute,
  neRational,
  nfEvalQuad,
  nfVertex,
  nfZeros,
  nfExpRate,
  nfExpDouble,
  nfExpModel,
  nfTransform,
  nfParabolaGraph,
];

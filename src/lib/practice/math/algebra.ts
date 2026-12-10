import "server-only";
import { mcq, spr } from "@/lib/course/build";
import { LETTERS } from "@/lib/sat/types";
import type { Rand } from "../rand";
import { NAMES, coef, frac, fracCoef, fracTerm, lin, money, num, numberChoices, nz, par, signed, textChoices, type Generator } from "./helpers";

/** Algebra: линейные уравнения (1 и 2 переменные), линейные функции, неравенства, системы. */

const sol = (r: Rand, a: number[] = [-8, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 9, 11]) => r.pick(a);
const ints = (xs: number[]) => xs.filter((x) => Number.isInteger(x));

// ───────────────────────────── Linear equations in one variable
const linBoth: Generator = {
  id: "lin-both",
  topic: "linear-one",
  difficulty: "easy",
  make(r, id) {
    const x = sol(r);
    const a = r.int(4, 9);
    const c = r.int(1, a - 2);
    const b = r.pick([-15, -11, -9, -7, -5, 3, 4, 6, 8, 13]);
    const d = (a - c) * x + b;
    const { choices, answer } = numberChoices(r, x, ints([(d + b) / (a - c), (d - b) / (a + c), -x]));
    return mcq({
      id,
      skill: "linear",
      difficulty: "easy",
      passage: `${lin(a, b)} = ${lin(c, d)}`,
      prompt: "What value of <i>x</i> is the solution to the given equation?",
      choices,
      answer,
      explanation: `Переносим x влево, числа вправо: ${a}x − ${coef(c)}x = ${num(d)} ${b < 0 ? "+" : "−"} ${Math.abs(b)}, то есть ${a - c}x = ${num(d - b)}. Значит, x = ${num(x)}. Частая ошибка — не поменять знак числа при переносе.`,
    });
  },
};

const linDistrib: Generator = {
  id: "lin-distrib",
  topic: "linear-one",
  difficulty: "medium",
  make(r, id) {
    const x = sol(r);
    const a = r.int(2, 6);
    const b = nz(r, -7, 7);
    const c = r.int(1, 5);
    const d = a * (x + b) + c * x;
    const text = `${a}(x ${signed(b)}) + ${coef(c)}x = ${num(d)}`;
    const explanation = `Раскрываем скобки: ${a}x ${signed(a * b)} + ${coef(c)}x = ${num(d)}, то есть ${a + c}x = ${num(d - a * b)}, x = ${num(x)}. Ловушка — умножить на ${a} только x и забыть про ${num(b)} в скобках.`;
    if (r.chance(0.4)) {
      return spr({ id, skill: "linear", difficulty: "medium", passage: text, prompt: "What is the solution to the given equation?", answer: String(x), value: x, explanation });
    }
    const { choices, answer } = numberChoices(r, x, ints([(d - b) / (a + c), (d + a * b) / (a + c), (d - a * b) / a]));
    return mcq({ id, skill: "linear", difficulty: "medium", passage: text, prompt: "What is the solution to the given equation?", choices, answer, explanation });
  },
};

const linFraction: Generator = {
  id: "lin-frac",
  topic: "linear-one",
  difficulty: "medium",
  make(r, id) {
    const k = r.pick([2, 3, 4, 5, 6]);
    if (r.chance(0.5)) {
      const b = nz(r, -9, 9);
      const c = r.int(-6, 12);
      const x = k * (c - b);
      return spr({
        id,
        skill: "linear",
        difficulty: "medium",
        passage: `<frac>x|${k}</frac> ${signed(b)} = ${num(c)}`,
        prompt: "What value of <i>x</i> satisfies the given equation?",
        answer: String(x),
        value: x,
        explanation: `Сначала уберём ${num(b)}: x/${k} = ${num(c)} ${b < 0 ? "+" : "−"} ${Math.abs(b)} = ${num(c - b)}. Потом умножим обе части на ${k}: x = ${num(x)}.`,
      });
    }
    const m = nz(r, -8, 8);
    const c = nz(r, -5, 9);
    const x = k * c - m;
    const { choices, answer } = numberChoices(r, x, ints([k * c + m, c - m, (c - m) / k]));
    return mcq({
      id,
      skill: "linear",
      difficulty: "medium",
      passage: `<frac>x ${signed(m)}|${k}</frac> = ${num(c)}`,
      prompt: "What value of <i>x</i> satisfies the given equation?",
      choices,
      answer,
      explanation: `Умножаем обе части на ${k}: x ${signed(m)} = ${num(k * c)}. Значит, x = ${num(k * c)} ${m < 0 ? "+" : "−"} ${Math.abs(m)} = ${num(x)}.`,
    });
  },
};

const FEE_CONTEXTS = [
  { what: "A gym charges a one-time sign-up fee of $%F% plus $%R% per month.", unit: "months", ask: "For how many months did %NAME% pay for a membership" },
  { what: "A phone plan costs $%F% per month plus $%R% for each gigabyte of data used.", unit: "gigabytes", ask: "How many gigabytes of data did %NAME% use that month" },
  { what: "A taxi ride costs $%F% to start plus $%R% for each mile traveled.", unit: "miles", ask: "How many miles long was %NAME%'s ride" },
  { what: "A bike rental shop charges $%F% for a helmet plus $%R% for each hour of rental.", unit: "hours", ask: "For how many hours did %NAME% rent a bike" },
];

const linWord: Generator = {
  id: "lin-word",
  topic: "linear-one",
  difficulty: "easy",
  make(r, id) {
    const c = r.pick(FEE_CONTEXTS);
    const name = r.pick(NAMES);
    const F = r.pick([5, 10, 12, 15, 20, 25, 30]);
    const R = r.pick([2, 3, 4, 6, 8, 12, 15]);
    const n = r.int(3, 14);
    const total = F + R * n;
    return spr({
      id,
      skill: "linear",
      difficulty: "easy",
      passage: `${c.what.replace("%F%", String(F)).replace("%R%", String(R))} ${name} paid a total of $${total}.`,
      prompt: `${c.ask.replace("%NAME%", name)}?`,
      answer: String(n),
      value: n,
      explanation: `Уравнение: ${F} + ${R}n = ${total}. Вычитаем разовую плату: ${R}n = ${total - F}, n = ${n}. Частая ошибка — разделить всю сумму ${total} на ${R}, забыв про ${F}.`,
    });
  },
};

const SOLUTIONS = ["Exactly one solution", "Exactly two solutions", "Infinitely many solutions", "No solution"] as const;

const linSolutions: Generator = {
  id: "lin-count",
  topic: "linear-one",
  difficulty: "medium",
  make(r, id) {
    const a = r.int(2, 7);
    const b = nz(r, -6, 6);
    const kind = r.pick(["one", "none", "many"] as const);
    const rightA = kind === "one" ? a + r.pick([-1, 1, 2]) : a;
    const rightB = kind === "none" ? a * b + r.pick([-3, -2, 2, 3]) : a * b;
    const correct = kind === "one" ? SOLUTIONS[0] : kind === "many" ? SOLUTIONS[2] : SOLUTIONS[3];
    const answer = LETTERS[SOLUTIONS.indexOf(correct)];
    return mcq({
      id,
      skill: "linear",
      difficulty: "medium",
      passage: `${a}(x ${signed(b)}) = ${lin(rightA, rightB)}`,
      prompt: "How many solutions does the given equation have?",
      choices: [...SOLUTIONS],
      answer,
      explanation: `Раскроем скобки слева: ${lin(a, a * b)}. ${
        kind === "one"
          ? `Коэффициенты при x разные (${a} и ${rightA}) — у уравнения ровно одно решение.`
          : kind === "many"
            ? "Обе части совпадают полностью — равенство верно при любом x, решений бесконечно много."
            : `Коэффициенты при x одинаковые, а числа разные (${num(a * b)} и ${num(rightB)}) — равенство никогда не выполняется, решений нет.`
      } Линейное уравнение не может иметь ровно два решения.`,
    });
  },
};

const linExprValue: Generator = {
  id: "lin-expr",
  topic: "linear-one",
  difficulty: "medium",
  make(r, id) {
    const a = r.int(2, 6);
    const x = sol(r, [-4, -3, -2, 2, 3, 4, 5, 6]);
    const b = nz(r, -9, 9);
    const c = a * x + b;
    const k = r.pick([2, 3, 4]);
    const m = nz(r, -7, 7);
    const value = k * a * x + m;
    const { choices, answer } = numberChoices(r, value, [x, k * c + m, a * x + m]);
    return mcq({
      id,
      skill: "linear",
      difficulty: "medium",
      passage: `${lin(a, b)} = ${num(c)}`,
      prompt: `Based on the given equation, what is the value of ${lin(k * a, m)}?`,
      choices,
      answer,
      explanation: `Не нужно искать x отдельно: из уравнения ${a}x = ${num(c)} ${b < 0 ? "+" : "−"} ${Math.abs(b)} = ${num(a * x)}. Тогда ${k * a}x = ${k}·${par(a * x)} = ${num(k * a * x)}, и ${lin(k * a, m)} = ${num(value)}. Ловушка — ответить значением x (${num(x)}).`,
    });
  },
};

// ───────────────────────────── Linear equations in two variables
const l2Point: Generator = {
  id: "l2-point",
  topic: "linear-two",
  difficulty: "easy",
  make(r, id) {
    const a = nz(r, -6, 7);
    let b = nz(r, 2, 6);
    if (Math.abs(a) === b) b += 1;
    const p = nz(r, -5, 6);
    const k = nz(r, -6, 8);
    const c = a * p + b * k;
    const { choices, answer } = numberChoices(r, k, ints([(c + a * p) / b, c / b, -k]));
    return mcq({
      id,
      skill: "linear",
      difficulty: "easy",
      passage: `${coef(a)}x + ${b}y = ${num(c)}`,
      prompt: `The point (${num(p)}, <i>k</i>) lies on the graph of the given equation in the <i>xy</i>-plane. What is the value of <i>k</i>?`,
      choices,
      answer,
      explanation: `Подставим x = ${num(p)}: ${num(a * p)} + ${b}k = ${num(c)}, ${b}k = ${num(c - a * p)}, k = ${num(k)}.`,
    });
  },
};

const TICKETS = [
  { place: "a museum", a: "adult", b: "student" },
  { place: "a school play", a: "adult", b: "child" },
  { place: "a concert", a: "floor", b: "balcony" },
  { place: "a science fair", a: "general", b: "member" },
];

const l2Tickets: Generator = {
  id: "l2-tickets",
  topic: "linear-two",
  difficulty: "medium",
  make(r, id) {
    const t = r.pick(TICKETS);
    const A = r.pick([12, 14, 15, 18, 20, 24]);
    const B = r.pick([5, 6, 7, 8, 9, 10].filter((v) => v < A));
    const nA = r.int(8, 40);
    const nB = r.int(10, 60);
    const total = A * nA + B * nB;
    return spr({
      id,
      skill: "linear",
      difficulty: "medium",
      passage: `At ${t.place}, ${t.a} tickets cost $${A} each and ${t.b} tickets cost $${B} each. The equation ${A}<i>a</i> + ${B}<i>b</i> = ${total} represents a day when ticket sales totaled $${total}, where <i>a</i> is the number of ${t.a} tickets and <i>b</i> is the number of ${t.b} tickets sold.`,
      prompt: `If ${nA} ${t.a} tickets were sold that day, how many ${t.b} tickets were sold?`,
      answer: String(nB),
      value: nB,
      explanation: `Подставим a = ${nA}: ${A}·${nA} = ${A * nA}, значит ${B}b = ${total} − ${A * nA} = ${B * nB}, b = ${nB}.`,
    });
  },
};

const l2Slope: Generator = {
  id: "l2-slope",
  topic: "linear-two",
  difficulty: "medium",
  make(r, id) {
    let a = nz(r, -7, 8);
    let b = nz(r, -6, 6);
    while (Math.abs(a) === Math.abs(b)) b = nz(r, -6, 6);
    if (a < 0 && b < 0) [a, b] = [-a, -b];
    const c = nz(r, -20, 24);
    const { choices, answer } = textChoices(r, frac(-a, b), [frac(a, b), frac(-b, a), frac(b, a), frac(c, b)]);
    return mcq({
      id,
      skill: "linear",
      difficulty: "medium",
      passage: `${coef(a)}x ${b < 0 ? "−" : "+"} ${coef(Math.abs(b))}y = ${num(c)}`,
      prompt: "What is the slope of the graph of the given equation in the <i>xy</i>-plane?",
      choices,
      answer,
      explanation: `Выразим y: ${coef(b)}y = ${lin(-a, c)}, y = ${fracCoef(-a, b)}x${fracTerm(c, b)}. Наклон — коэффициент при x: ${frac(-a, b)}. Быстрое правило для ax + by = c: наклон равен −a/b.`,
    });
  },
};

const l2Intercept: Generator = {
  id: "l2-intercept",
  topic: "linear-two",
  difficulty: "medium",
  make(r, id) {
    const a = r.int(2, 9);
    let b = r.int(2, 9);
    while (a === b) b = r.int(2, 9);
    const lcm = (a * b) / (function g(x: number, y: number): number { return y ? g(y, x % y) : x; })(a, b);
    const c = lcm * r.pick([1, 2, 3]) * r.pick([1, -1]);
    const askY = r.chance(0.5);
    const pt = (x: number, y: number) => `(${num(x)}, ${num(y)})`;
    const correct = askY ? pt(0, c / b) : pt(c / a, 0);
    const { choices, answer } = textChoices(r, correct, askY ? [pt(c / a, 0), pt(0, c / a), pt(0, -c / b), pt(0, c)] : [pt(0, c / b), pt(c / b, 0), pt(-c / a, 0), pt(c, 0)]);
    return mcq({
      id,
      skill: "linear",
      difficulty: "medium",
      passage: `${a}x + ${b}y = ${num(c)}`,
      prompt: `What is the ${askY ? "<i>y</i>" : "<i>x</i>"}-intercept of the graph of the given equation in the <i>xy</i>-plane?`,
      choices,
      answer,
      explanation: askY
        ? `На оси y значение x = 0: ${b}y = ${num(c)}, y = ${num(c / b)}. Точка ${correct}.`
        : `На оси x значение y = 0: ${a}x = ${num(c)}, x = ${num(c / a)}. Точка ${correct}.`,
    });
  },
};

const MEANING = [
  { a: "mowing lawns", b: "babysitting", unitA: "hour of mowing lawns", unitB: "hour of babysitting", x: "hours spent mowing lawns", y: "hours spent babysitting", total: "total amount, in dollars, earned" },
  { a: "selling bracelets", b: "selling keychains", unitA: "bracelet sold", unitB: "keychain sold", x: "bracelets sold", y: "keychains sold", total: "total amount, in dollars, earned from sales" },
  { a: "adult tickets", b: "child tickets", unitA: "adult ticket", unitB: "child ticket", x: "adult tickets sold", y: "child tickets sold", total: "total ticket sales, in dollars" },
];

const l2Meaning: Generator = {
  id: "l2-meaning",
  topic: "linear-two",
  difficulty: "easy",
  make(r, id) {
    const m = r.pick(MEANING);
    const A = r.pick([12, 15, 18, 20]);
    const B = r.pick([6, 8, 9, 10]);
    const T = r.pick([240, 300, 360, 420]);
    const askB = r.chance(0.5);
    const correct = `The amount, in dollars, earned for each ${askB ? m.unitB : m.unitA}`;
    const { choices, answer } = textChoices(r, correct, [
      `The amount, in dollars, earned for each ${askB ? m.unitA : m.unitB}`,
      `The number of ${askB ? m.y : m.x}`,
      `The ${m.total}`,
    ]);
    return mcq({
      id,
      skill: "linear",
      difficulty: "easy",
      passage: `The equation ${A}<i>x</i> + ${B}<i>y</i> = ${T} represents a situation in which <i>x</i> is the number of ${m.x}, <i>y</i> is the number of ${m.y}, and ${T} is the ${m.total}.`,
      prompt: `What is the best interpretation of ${askB ? B : A} in this context?`,
      choices,
      answer,
      explanation: `${askB ? B : A} умножается на ${askB ? "y" : "x"} — количество ${askB ? m.y : m.x}. Значит, это сумма за каждую единицу: за каждый ${askB ? m.unitB : m.unitA}. ${T} — общая сумма, а x и y — количества.`,
    });
  },
};

// ───────────────────────────── Linear functions
const lfEval: Generator = {
  id: "lf-eval",
  topic: "linear-func",
  difficulty: "easy",
  make(r, id) {
    const m = nz(r, -6, 7);
    const b = nz(r, -12, 15);
    const k = nz(r, -5, 8);
    const v = m * k + b;
    if (r.chance(0.5)) {
      const { choices, answer } = numberChoices(r, v, [m * k - b, m + k + b, -v]);
      return mcq({
        id,
        skill: "linear",
        difficulty: "easy",
        passage: `<i>f</i>(<i>x</i>) = ${lin(m, b)}`,
        prompt: `For the given function <i>f</i>, what is the value of <i>f</i>(${num(k)})?`,
        choices,
        answer,
        explanation: `Подставим x = ${num(k)}: ${num(m)}·(${num(k)}) ${signed(b)} = ${num(v)}.`,
      });
    }
    return spr({
      id,
      skill: "linear",
      difficulty: "medium",
      passage: `<i>f</i>(<i>x</i>) = ${lin(m, b)}`,
      prompt: `For the given function <i>f</i>, what value of <i>x</i> gives <i>f</i>(<i>x</i>) = ${num(v)}?`,
      answer: String(k),
      value: k,
      explanation: `Решаем ${lin(m, b)} = ${num(v)}: ${coef(m)}x = ${num(v - b)}, x = ${num(k)}. Здесь дано значение функции, а найти нужно x — не наоборот.`,
    });
  },
};

const lfTwoPoints: Generator = {
  id: "lf-two-points",
  topic: "linear-func",
  difficulty: "medium",
  make(r, id) {
    const m = nz(r, -5, 6);
    const b = nz(r, -10, 10);
    const x1 = r.int(-3, 3);
    const x2 = x1 + r.int(2, 5);
    const f = (x: number) => m * x + b;
    const fx = (mm: number, bb: number) => `<i>f</i>(<i>x</i>) = ${lin(mm, bb)}`;
    const { choices, answer } = textChoices(r, fx(m, b), [fx(-m, b), fx(m, -b), fx(m, f(x1)), fx(m, b + m), fx(x2 - x1, b), fx(m + 1, b), fx(m, b + 2), fx(-m, -b)]);
    return mcq({
      id,
      skill: "linear",
      difficulty: "medium",
      passage: `For the linear function <i>f</i>, <i>f</i>(${num(x1)}) = ${num(f(x1))} and <i>f</i>(${num(x2)}) = ${num(f(x2))}.`,
      prompt: "Which equation defines <i>f</i>?",
      choices,
      answer,
      explanation: `Наклон: (${num(f(x2))} − ${par(f(x1))}) / (${num(x2)} − ${par(x1)}) = ${num(f(x2) - f(x1))} / ${x2 - x1} = ${num(m)}. Свободный член: ${num(f(x1))} = ${num(m)}·${par(x1)} + b, откуда b = ${num(b)}. Проверь ответ подстановкой второй точки.`,
    });
  },
};

const DRAIN = [
  { thing: "A water tank", unit: "liters of water", act: "the tank starts draining" },
  { thing: "A phone battery", unit: "percent of charge", act: "a video starts playing" },
  { thing: "A delivery truck", unit: "gallons of fuel", act: "the truck leaves the warehouse" },
];

const lfContext: Generator = {
  id: "lf-context",
  topic: "linear-func",
  difficulty: "medium",
  make(r, id) {
    const c = r.pick(DRAIN);
    const rate = r.pick([2, 3, 4, 5, 6, 8]);
    const t = r.int(8, 30);
    const V0 = rate * t;
    if (r.chance(0.5)) {
      return spr({
        id,
        skill: "linear",
        difficulty: "medium",
        passage: `${c.thing} has ${V0} ${c.unit}. The function <i>V</i>(<i>t</i>) = ${V0} − ${rate}<i>t</i> gives the number of ${c.unit} remaining <i>t</i> minutes after ${c.act}.`,
        prompt: `After how many minutes will there be 0 ${c.unit} remaining?`,
        answer: String(t),
        value: t,
        explanation: `Решаем ${V0} − ${rate}t = 0: ${rate}t = ${V0}, t = ${t}.`,
      });
    }
    const after = r.int(2, t - 1);
    const left = V0 - rate * after;
    const { choices, answer } = numberChoices(r, left, [rate * after, V0 + rate * after, V0 - rate]);
    return mcq({
      id,
      skill: "linear",
      difficulty: "easy",
      passage: `${c.thing} has ${V0} ${c.unit}. The function <i>V</i>(<i>t</i>) = ${V0} − ${rate}<i>t</i> gives the number of ${c.unit} remaining <i>t</i> minutes after ${c.act}.`,
      prompt: `How many ${c.unit} remain ${after} minutes after ${c.act}?`,
      choices,
      answer,
      explanation: `V(${after}) = ${V0} − ${rate}·${after} = ${left}. Ловушка ${rate * after} — это сколько ушло, а не сколько осталось.`,
    });
  },
};

const lfMeaning: Generator = {
  id: "lf-meaning",
  topic: "linear-func",
  difficulty: "easy",
  make(r, id) {
    const ctx = r.pick([
      { f: "C", v: "n", what: "the total cost, in dollars, of renting a kayak for <i>n</i> hours", rate: "The cost per hour of renting the kayak", fixed: "A one-time fee for renting the kayak" },
      { f: "P", v: "w", what: "the total number of pages Aliya has read <i>w</i> weeks after starting a reading plan", rate: "The number of pages Aliya reads each week", fixed: "The number of pages Aliya had read before starting the plan" },
      { f: "H", v: "d", what: "the height, in centimeters, of a plant <i>d</i> days after it was measured for the first time", rate: "The number of centimeters the plant grows each day", fixed: "The height of the plant when it was first measured" },
    ]);
    const rate = r.pick([3, 4, 6, 8, 12, 15]);
    const fixed = r.pick([10, 18, 25, 40, 45, 60]);
    const askRate = r.chance(0.5);
    const correct = askRate ? ctx.rate : ctx.fixed;
    const { choices, answer } = textChoices(r, correct, [askRate ? ctx.fixed : ctx.rate, `The value of ${ctx.f}(${ctx.v}) when ${ctx.v} = ${askRate ? rate : fixed}`, `The total after 1 ${ctx.v === "n" ? "hour" : ctx.v === "w" ? "week" : "day"}`]);
    return mcq({
      id,
      skill: "linear",
      difficulty: "easy",
      passage: `The function <i>${ctx.f}</i>(<i>${ctx.v}</i>) = ${fixed} + ${rate}<i>${ctx.v}</i> gives ${ctx.what}.`,
      prompt: `What is the best interpretation of ${askRate ? rate : fixed} in this context?`,
      choices,
      answer,
      explanation: askRate
        ? `${rate} умножается на ${ctx.v}: с каждой новой единицей ${ctx.v} значение растёт на ${rate}. Это скорость изменения (наклон). ${fixed} — начальное значение при ${ctx.v} = 0.`
        : `${fixed} — значение функции при ${ctx.v} = 0, то есть начальная величина, которая не зависит от ${ctx.v}. ${rate} — изменение на каждую единицу ${ctx.v}.`,
    });
  },
};

const lfGraph: Generator = {
  id: "lf-graph",
  topic: "linear-func",
  difficulty: "medium",
  make(r, id) {
    const [p, q] = r.pick([[1, 1], [2, 1], [3, 1], [-1, 1], [-2, 1], [-3, 1], [1, 2], [-1, 2], [3, 2], [-3, 2]] as const);
    const b = r.int(-4, 4);
    const m = p / q;
    const y = (x: number) => m * x + b;
    // Две целые точки на графике: (0, b) и следующая точка решётки
    const x1 = 0;
    const x2 = [q, 2 * q, -q].find((x) => Math.abs(y(x)) <= 7) ?? q;
    const pts: [number, number][] = [
      [-10, y(-10)],
      [10, y(10)],
    ];
    const eq = (mm: string, bb: number) => `<i>y</i> = ${mm}<i>x</i>${bb === 0 ? "" : ` ${signed(bb)}`}`;
    const slope = (pp: number, qq: number) => fracCoef(pp, qq);
    const { choices, answer } = textChoices(r, eq(slope(p, q), b), [eq(slope(-p, q), b), eq(slope(q, p), b), eq(slope(p, q), -b || 2), eq(slope(-q, p), -b || -2)]);
    return mcq({
      id,
      skill: "linear",
      difficulty: "medium",
      figure: {
        kind: "plane",
        x: [-8, 8],
        y: [-8, 8],
        lines: [pts],
        dots: [
          [x1, y(x1)],
          [x2, y(x2)],
        ],
        alt: `Прямая на координатной плоскости через точки (${num(x1)}, ${num(y(x1))}) и (${num(x2)}, ${num(y(x2))}).`,
      },
      prompt: "The graph of a linear function is shown. Which equation defines the line?",
      choices,
      answer,
      explanation: `Прямая пересекает ось y в точке (0, ${num(b)}), значит свободный член ${num(b)}. Между отмеченными точками x растёт на ${x2 - x1}, а y меняется на ${num(y(x2) - y(x1))}: наклон ${frac(p * (x2 - x1), q * (x2 - x1))}. ${m < 0 ? "Прямая идёт вниз слева направо — наклон отрицательный." : "Прямая идёт вверх слева направо — наклон положительный."}`,
    });
  },
};

const lfParallel: Generator = {
  id: "lf-parallel",
  topic: "linear-func",
  difficulty: "hard",
  make(r, id) {
    const m = r.pick([-4, -3, -2, -1, 1, 2, 3, 4]);
    const c = nz(r, -9, 9);
    const perp = r.chance(0.4);
    // Точку берём так, чтобы свободный член был целым
    const px = perp ? m * r.pick([-2, -1, 1, 2]) : nz(r, -4, 5);
    const py = nz(r, -8, 9);
    const slopeNum = perp ? -1 : m;
    const slopeDen = perp ? m : 1;
    const b = py - (slopeNum * px) / slopeDen;
    const sl = (p: number, q: number) => {
      const f = frac(p, q);
      return f === "1" ? "" : f === "−1" ? "−" : f;
    };
    const eq = (p: number, q: number, bb: number) => `<i>y</i> = ${sl(p, q)}<i>x</i>${bb === 0 ? "" : ` ${signed(bb)}`}`;
    const correct = eq(slopeNum, slopeDen, b);
    const wrong = perp
      ? [eq(m, 1, py - m * px), eq(1, m, py - px / m), eq(-1, m, py), eq(-1, m, -b), eq(-1, m, b + 2), eq(m, 1, b)]
      : [eq(-1, m, py + px / m), eq(m, 1, py), eq(m, 1, c), eq(-m, 1, py + m * px), eq(m, 1, b + 3), eq(m, 1, -b - 1)];
    const { choices, answer } = textChoices(r, correct, wrong.filter((w) => !/NaN|\./.test(w)));
    return mcq({
      id,
      skill: "linear",
      difficulty: "hard",
      passage: `Line <i>ℓ</i> is ${perp ? "perpendicular" : "parallel"} to the line <i>y</i> = ${lin(m, c)} and passes through the point (${num(px)}, ${num(py)}).`,
      prompt: "Which equation defines line <i>ℓ</i>?",
      choices,
      answer,
      explanation: `${perp ? `У перпендикулярной прямой наклон «перевёрнутый и с противоположным знаком»: −1/(${num(m)}) = ${frac(-1, m)}.` : `У параллельной прямой тот же наклон: ${num(m)}.`} Подставим точку (${num(px)}, ${num(py)}): ${num(py)} = ${frac(slopeNum, slopeDen)}·(${num(px)}) + b, откуда b = ${num(b)}.`,
    });
  },
};

// ───────────────────────────── Linear inequalities
const INEQ = ["<", ">", "≤", "≥"] as const;
const flip = (s: (typeof INEQ)[number]) => ({ "<": ">", ">": "<", "≤": "≥", "≥": "≤" })[s] as (typeof INEQ)[number];

const liSolve: Generator = {
  id: "li-solve",
  topic: "linear-ineq",
  difficulty: "medium",
  make(r, id) {
    const a = nz(r, -6, 6) * (r.chance(0.6) ? -1 : 1);
    const x0 = nz(r, -6, 8);
    const b = nz(r, -12, 12);
    const c = a * x0 + b;
    const s = r.pick(INEQ);
    const res = a < 0 ? flip(s) : s;
    const show = (sign: string, v: number) => `<i>x</i> ${sign} ${num(v)}`;
    const { choices, answer } = textChoices(r, show(res, x0), [show(a < 0 ? s : flip(s), x0), show(res, -x0), ...ints([(c + b) / a]).map((v) => show(res, v)), show(flip(res), -x0), show(res, x0 + 2)]);
    return mcq({
      id,
      skill: "inequalities",
      difficulty: "medium",
      passage: `${lin(a, b)} ${s} ${num(c)}`,
      prompt: "Which of the following is the solution set of the given inequality?",
      choices,
      answer,
      explanation: `${coef(a)}x ${s} ${num(c)} ${b < 0 ? "+" : "−"} ${Math.abs(b)} = ${num(a * x0)}. Делим на ${num(a)}${a < 0 ? " — число отрицательное, поэтому знак неравенства меняется на противоположный" : ""}: x ${res} ${num(x0)}.`,
    });
  },
};

const liMax: Generator = {
  id: "li-max",
  topic: "linear-ineq",
  difficulty: "medium",
  make(r, id) {
    const ctx = r.pick([
      { cap: "An elevator can carry at most %W% kilograms.", who: "A worker who weighs %D% kilograms", item: "boxes", each: "%B% kilograms each" },
      { cap: "A delivery van can carry at most %W% pounds.", who: "A driver who weighs %D% pounds", item: "crates", each: "%B% pounds each" },
      { cap: "A small boat can safely carry at most %W% kilograms.", who: "A guide who weighs %D% kilograms", item: "bags of supplies", each: "%B% kilograms each" },
    ]);
    const B = r.pick([12, 15, 18, 20, 25, 30]);
    const D = r.pick([70, 75, 80, 85, 90]);
    const n = r.int(8, 30);
    const W = D + B * n + r.int(0, B - 1);
    return spr({
      id,
      skill: "inequalities",
      difficulty: "medium",
      passage: `${ctx.cap.replace("%W%", String(W))} ${ctx.who.replace("%D%", String(D))} will ride with ${ctx.item} that weigh ${ctx.each.replace("%B%", String(B))}.`,
      prompt: `What is the maximum number of ${ctx.item} that can be carried along with the person?`,
      answer: String(n),
      value: n,
      explanation: `Неравенство: ${D} + ${B}n ≤ ${W}, ${B}n ≤ ${W - D}, n ≤ ${W - D}/${B} ≈ ${num(Math.round(((W - D) / B) * 100) / 100)}. Количество — целое, поэтому максимум ${n}. Округлять вверх нельзя: ${n + 1} уже превысит лимит.`,
    });
  },
};

const liPoint: Generator = {
  id: "li-point",
  topic: "linear-ineq",
  difficulty: "hard",
  make(r, id) {
    const m1 = nz(r, -3, 3);
    const b1 = r.int(-4, 2);
    const m2 = nz(r, -3, 3) === m1 ? -m1 : nz(r, -3, 3);
    const b2 = r.int(3, 8);
    const ok = (x: number, y: number) => y > m1 * x + b1 && y < m2 * x + b2;
    const cands: [number, number][] = [];
    for (let x = -4; x <= 4; x++) for (let y = -6; y <= 9; y++) cands.push([x, y]);
    const good = r.shuffle(cands.filter(([x, y]) => ok(x, y)));
    const bad1 = r.shuffle(cands.filter(([x, y]) => !(y > m1 * x + b1) && y < m2 * x + b2));
    const bad2 = r.shuffle(cands.filter(([x, y]) => y > m1 * x + b1 && !(y < m2 * x + b2)));
    const bad3 = r.shuffle(cands.filter(([x, y]) => !ok(x, y)));
    if (!good.length || !bad1.length || !bad2.length) return liSolve.make(r, id);
    const pt = ([x, y]: [number, number]) => `(${num(x)}, ${num(y)})`;
    const { choices, answer } = textChoices(r, pt(good[0]), [pt(bad1[0]), pt(bad2[0]), ...bad3.slice(0, 3).map(pt)]);
    return mcq({
      id,
      skill: "inequalities",
      difficulty: "hard",
      passage: `<i>y</i> > ${lin(m1, b1)}\n<i>y</i> < ${lin(m2, b2)}`,
      prompt: "Which point (<i>x</i>, <i>y</i>) is a solution to the given system of inequalities?",
      choices,
      answer,
      explanation: `Проверяем каждую точку в обоих неравенствах. ${pt(good[0])}: ${num(good[0][1])} > ${num(m1 * good[0][0] + b1)} — верно, и ${num(good[0][1])} < ${num(m2 * good[0][0] + b2)} — верно. У остальных точек нарушается хотя бы одно неравенство.`,
    });
  },
};

const liModel: Generator = {
  id: "li-model",
  topic: "linear-ineq",
  difficulty: "easy",
  make(r, id) {
    const atMost = r.chance(0.5);
    const ctx = atMost
      ? { text: `${r.pick(NAMES)} can spend at most $%T% on notebooks that cost $%A% each and pens that cost $%B% each.`, x: "notebooks", y: "pens" }
      : { text: `${r.pick(NAMES)} wants to earn at least $%T% by tutoring, which pays $%A% per hour, and walking dogs, which pays $%B% per hour.`, x: "hours tutoring", y: "hours walking dogs" };
    const A = r.pick([3, 4, 5, 12, 15, 18]);
    const B = r.pick([1.5, 2, 2.5, 8, 9, 10].filter((b) => b !== A));
    const T = r.pick([60, 80, 120, 150, 200]);
    const s = atMost ? "≤" : "≥";
    const iq = (a: number, b: number, sign: string) => `${money(a)}<i>x</i> + ${money(b)}<i>y</i> ${sign} ${T}`;
    const { choices, answer } = textChoices(r, iq(A, B, s), [iq(A, B, flip(s)), iq(B, A, s), iq(A, B, atMost ? "<" : ">")]);
    return mcq({
      id,
      skill: "inequalities",
      difficulty: "easy",
      passage: `${ctx.text.replace("%T%", String(T)).replace("%A%", money(A)).replace("%B%", money(B))} Let <i>x</i> be the number of ${ctx.x} and <i>y</i> be the number of ${ctx.y}.`,
      prompt: "Which inequality represents this situation?",
      choices,
      answer,
      explanation: `Сумма: ${money(A)}x + ${money(B)}y. «${atMost ? "At most" : "At least"}» означает «${atMost ? "не больше" : "не меньше"}» — знак ${s}, с равенством включительно. Строгий знак ${atMost ? "<" : ">"} исключил бы ровно $${T}.`,
    });
  },
};

// ───────────────────────────── Systems of linear equations
const sysElim: Generator = {
  id: "sys-elim",
  topic: "systems-lin",
  difficulty: "medium",
  make(r, id) {
    const x = r.int(-4, 9) || 5;
    const y = r.int(-5, 8) || 3;
    const a1 = r.int(1, 5);
    const b = r.int(2, 6);
    const a2 = r.int(1, 4);
    const c1 = a1 * x + b * y;
    const c2 = a2 * x - b * y;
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
      explanation: `Сложим уравнения — y исчезнет: ${a1 + a2}x = ${num(c1 + c2)}, x = ${num(x)}. Подставим в первое: ${a1}·${par(x)} + ${b}y = ${num(c1)}, откуда y = ${num(y)}. ${asked === "x" ? `Ответ: x = ${num(x)}.` : asked === "y" ? `Ответ: y = ${num(y)}.` : `Ответ: x + y = ${num(x + y)}.`} Проверь, какую величину спрашивают, — в вариантах есть и x, и y.`,
    });
  },
};

const sysWord: Generator = {
  id: "sys-word",
  topic: "systems-lin",
  difficulty: "medium",
  make(r, id) {
    const ctx = r.pick([
      { place: "A school store", a: "notebooks", b: "folders", verb: "sold", unit: "items" },
      { place: "A bakery", a: "large cakes", b: "small cakes", verb: "sold", unit: "cakes" },
      { place: "A theater", a: "evening tickets", b: "matinee tickets", verb: "sold", unit: "tickets" },
      { place: "A club fundraiser", a: "T-shirts", b: "caps", verb: "sold", unit: "items" },
    ]);
    const A = r.pick([6, 8, 9, 12, 15, 20]);
    const B = r.pick([2, 3, 4, 5].filter((v) => v < A));
    const na = r.int(5, 40);
    const nb = r.int(5, 40);
    const askA = r.chance(0.6);
    const ans = askA ? na : nb;
    return spr({
      id,
      skill: "systems",
      difficulty: "medium",
      passage: `${ctx.place} ${ctx.verb} a total of ${na + nb} ${ctx.unit}: ${ctx.a} for $${A} each and ${ctx.b} for $${B} each. The total amount collected was $${A * na + B * nb}.`,
      prompt: `How many ${askA ? ctx.a : ctx.b} were ${ctx.verb}?`,
      answer: String(ans),
      value: ans,
      explanation: `Система: a + b = ${na + nb} и ${A}a + ${B}b = ${A * na + B * nb}. Из первого b = ${na + nb} − a. Подставим: ${A}a + ${B}(${na + nb} − a) = ${A * na + B * nb}, ${A - B}a = ${A * na + B * nb - B * (na + nb)}, a = ${na}, b = ${nb}. Спрашивают ${askA ? ctx.a : ctx.b} — ответ ${ans}.`,
    });
  },
};

const sysSubst: Generator = {
  id: "sys-subst",
  topic: "systems-lin",
  difficulty: "easy",
  make(r, id) {
    const x = nz(r, -5, 7);
    const m = nz(r, -4, 5);
    const c = r.int(-6, 6);
    const y = m * x + c;
    const p = nz(r, 1, 6);
    const q = nz(r, -4, 5);
    const rr = p * x + q * y;
    if (p + q * m === 0) return sysElim.make(r, id);
    const { choices, answer } = numberChoices(r, x, ints([y, -x, (rr - q * c) / p]));
    return mcq({
      id,
      skill: "systems",
      difficulty: "easy",
      passage: `<i>y</i> = ${lin(m, c)}\n${coef(p)}<i>x</i> ${q < 0 ? "−" : "+"} ${coef(Math.abs(q))}<i>y</i> = ${num(rr)}`,
      prompt: "If (<i>x</i>, <i>y</i>) is the solution to the given system of equations, what is the value of <i>x</i>?",
      choices,
      answer,
      explanation: `Подставим y из первого уравнения во второе: ${coef(p)}x ${q < 0 ? "−" : "+"} ${Math.abs(q)}(${lin(m, c)}) = ${num(rr)}, то есть ${lin(p + q * m, q * c)} = ${num(rr)}, x = ${num(x)}. (Тогда y = ${num(y)}.)`,
    });
  },
};

const sysNoSolution: Generator = {
  id: "sys-nosol",
  topic: "systems-lin",
  difficulty: "hard",
  make(r, id) {
    const a = r.int(2, 6);
    const b = r.int(2, 7);
    const t = r.pick([2, 3, 4]);
    const c1 = nz(r, -9, 12);
    if (r.chance(0.5)) {
      let c2 = t * c1 + r.pick([-3, -1, 2, 5]);
      if (c2 === t * c1) c2 += 1;
      return spr({
        id,
        skill: "systems",
        difficulty: "hard",
        passage: `${a}<i>x</i> + <i>ky</i> = ${num(c1)}\n${t * a}<i>x</i> + ${t * b}<i>y</i> = ${num(c2)}`,
        prompt: "In the given system of equations, <i>k</i> is a constant. For what value of <i>k</i> does the system have no solution?",
        answer: String(b),
        value: b,
        explanation: `Нет решений, когда прямые параллельны: коэффициенты пропорциональны, а свободные члены — нет. Второе уравнение — первое, умноженное на ${t} (${t}·${a} = ${t * a}), значит ${t}k = ${t * b}, k = ${b}. При этом ${t}·${par(c1)} = ${num(t * c1)} ≠ ${num(c2)} — прямые не совпадают.`,
      });
    }
    return spr({
      id,
      skill: "systems",
      difficulty: "hard",
      passage: `${a}<i>x</i> + ${b}<i>y</i> = ${num(c1)}\n${t * a}<i>x</i> + ${t * b}<i>y</i> = <i>c</i>`,
      prompt: "In the given system of equations, <i>c</i> is a constant. For what value of <i>c</i> does the system have infinitely many solutions?",
      answer: String(t * c1),
      value: t * c1,
      explanation: `Бесконечно много решений — когда уравнения задают одну и ту же прямую. Второе уравнение — первое, умноженное на ${t}, поэтому c = ${t}·${par(c1)} = ${num(t * c1)}.`,
    });
  },
};


const linParam: Generator = {
  id: "lin-param",
  topic: "linear-one",
  difficulty: "hard",
  make(r, id) {
    const a = r.int(2, 9);
    const b = nz(r, -12, 12);
    const m = r.int(2, 4);
    const none = r.chance(0.5);
    // m(ax + b) = (m·a)x + c: при k = m·a и c ≠ m·b решений нет; при c = m·b — бесконечно много
    const c = none ? m * b + r.pick([-5, -3, 2, 4, 7]) : m * b;
    if (none) {
      return spr({
        id,
        skill: "linear",
        difficulty: "hard",
        passage: `${m}(${lin(a, b)}) = <i>k</i>x ${signed(c)}`,
        prompt: "In the given equation, <i>k</i> is a constant. If the equation has no solution, what is the value of <i>k</i>?",
        answer: String(m * a),
        value: m * a,
        explanation: `Слева ${lin(m * a, m * b)}. Решений нет, когда коэффициенты при x равны, а числа — нет: k = ${m * a}, и тогда ${num(m * b)} ≠ ${num(c)}. При другом k было бы ровно одно решение.`,
      });
    }
    return spr({
      id,
      skill: "linear",
      difficulty: "hard",
      passage: `${m}(${lin(a, b)}) = ${m * a}x + <i>c</i>`,
      prompt: "In the given equation, <i>c</i> is a constant. If the equation has infinitely many solutions, what is the value of <i>c</i>?",
      answer: String(c),
      value: c,
      explanation: `Раскроем скобки: ${lin(m * a, m * b)}. Бесконечно много решений — когда обе части совпадают полностью: c = ${num(m * b)}.`,
    });
  },
};

const l2Param: Generator = {
  id: "l2-param",
  topic: "linear-two",
  difficulty: "hard",
  make(r, id) {
    const b = r.pick([2, 3, 4, 5, 6]);
    const slope = nz(r, -4, 4);
    const k = -slope * b;
    const c = nz(r, -20, 24);
    return spr({
      id,
      skill: "linear",
      difficulty: "hard",
      passage: `<i>k</i>x + ${b}y = ${num(c)}`,
      prompt: `In the given equation, <i>k</i> is a constant. The graph of the equation in the <i>xy</i>-plane is a line with slope ${num(slope)}. What is the value of <i>k</i>?`,
      answer: String(k),
      value: k,
      explanation: `Выразим y: y = −(k/${b})x${fracTerm(c, b)}. Наклон −k/${b} = ${num(slope)}, значит k = ${num(-slope)}·${b} = ${num(k)}. Ловушка — забыть минус.`,
    });
  },
};

export const ALGEBRA: Generator[] = [
  linParam,
  l2Param,
  linBoth,
  linDistrib,
  linFraction,
  linWord,
  linSolutions,
  linExprValue,
  l2Point,
  l2Tickets,
  l2Slope,
  l2Intercept,
  l2Meaning,
  lfEval,
  lfTwoPoints,
  lfContext,
  lfMeaning,
  lfGraph,
  lfParallel,
  liSolve,
  liMax,
  liPoint,
  liModel,
  sysElim,
  sysWord,
  sysSubst,
  sysNoSolution,
];

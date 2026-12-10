import "server-only";
import { mcq, spr } from "@/lib/course/build";
import { NAMES, coef, frac, gcd, money, num, numberChoices, nz, textChoices, type Generator } from "./helpers";

/** Problem-Solving and Data Analysis: пропорции, проценты, данные, вероятность, выборки. */

// ───────────────────────────── Ratios, rates, proportional relationships, and units
const raRate: Generator = {
  id: "ra-rate",
  topic: "ratios",
  difficulty: "easy",
  make(r, id) {
    const ctx = r.pick([
      { s: "A car travels %A% miles on %B% gallons of gasoline.", q: "At this rate, how many gallons of gasoline are needed to travel %C% miles?", u: "миль на галлон" },
      { s: "A printer prints %A% pages in %B% minutes.", q: "At this rate, how many minutes will it take to print %C% pages?", u: "страниц в минуту" },
      { s: "A machine fills %A% bottles in %B% hours.", q: "At this rate, how many hours will it take to fill %C% bottles?", u: "бутылок в час" },
    ]);
    const rate = r.pick([12, 15, 18, 24, 25, 28, 30, 32, 35]);
    const b1 = r.int(2, 9);
    let b2 = r.int(3, 16);
    if (b2 === b1) b2 += 1;
    return spr({
      id,
      skill: "percent",
      difficulty: "easy",
      passage: ctx.s.replace("%A%", String(rate * b1)).replace("%B%", String(b1)),
      prompt: ctx.q.replace("%C%", String(rate * b2)),
      answer: String(b2),
      value: b2,
      explanation: `Скорость: ${rate * b1} / ${b1} = ${rate} ${ctx.u}. Тогда ${rate * b2} / ${rate} = ${b2}. Можно и пропорцией: ${rate * b1}/${b1} = ${rate * b2}/x.`,
    });
  },
};

const raConvert: Generator = {
  id: "ra-convert",
  topic: "ratios",
  difficulty: "medium",
  make(r, id) {
    if (r.chance(0.5)) {
      const v = r.pick([5, 10, 15, 20, 25, 30]);
      const kmh = v * 3.6;
      const { choices, answer } = numberChoices(r, kmh, [v * 60, (v * 1000) / 3600, v * 6]);
      return mcq({
        id,
        skill: "percent",
        difficulty: "medium",
        passage: `A cyclist rides at a constant speed of ${v} meters per second. (1 kilometer = 1,000 meters)`,
        prompt: "What is the cyclist's speed, in kilometers per hour?",
        choices,
        answer,
        explanation: `За час ${v}·3600 = ${v * 3600} метров = ${num(v * 3.6)} км. Быстро: м/с × 3,6 = км/ч. Ловушка — умножить только на 60 (это минуты, а не часы).`,
      });
    }
    const inches = r.pick([24, 30, 36, 42, 48, 60, 72]);
    const feet = inches / 12;
    const area = r.chance(0.5);
    if (area) {
      const w = r.pick([2, 3, 4]);
      const sqft = feet * w;
      const { choices, answer } = numberChoices(r, sqft * 144, [sqft * 12, sqft, sqft * 24]);
      return mcq({
        id,
        skill: "percent",
        difficulty: "hard",
        passage: `A rectangular rug is ${num(feet)} feet long and ${w} feet wide. (1 foot = 12 inches)`,
        prompt: "What is the area of the rug, in square inches?",
        choices,
        answer,
        explanation: `Площадь ${num(feet)}·${w} = ${num(sqft)} кв. футов. В одном квадратном футе 12·12 = 144 кв. дюйма, поэтому ${num(sqft)}·144 = ${num(sqft * 144)}. Ловушка — умножить на 12, а не на 144.`,
      });
    }
    return spr({
      id,
      skill: "percent",
      difficulty: "easy",
      passage: `A shelf is ${inches} inches long. (1 foot = 12 inches)`,
      prompt: "How long is the shelf, in feet?",
      answer: String(feet),
      value: feet,
      explanation: `${inches} / 12 = ${num(feet)} футов.`,
    });
  },
};

const raParts: Generator = {
  id: "ra-parts",
  topic: "ratios",
  difficulty: "easy",
  make(r, id) {
    const ctx = r.pick([
      { what: "red marbles to blue marbles in a jar", qa: "How many red marbles are in the jar?", qb: "How many blue marbles are in the jar?", total: "marbles in the jar" },
      { what: "students who walk to school to students who take the bus", qa: "How many students walk to school?", qb: "How many students take the bus?", total: "students" },
      { what: "fiction books to nonfiction books on a shelf", qa: "How many fiction books are on the shelf?", qb: "How many nonfiction books are on the shelf?", total: "books on the shelf" },
    ]);
    const a = r.int(2, 7);
    let b = r.int(2, 9);
    while (b === a || gcd(a, b) !== 1) b = r.int(2, 9);
    const k = r.int(3, 12);
    const askA = r.chance(0.5);
    const ans = (askA ? a : b) * k;
    const { choices, answer } = numberChoices(r, ans, [(askA ? b : a) * k, (a + b) * k / (askA ? b : a), k * (a + b) - k]);
    return mcq({
      id,
      skill: "percent",
      difficulty: "easy",
      passage: `The ratio of ${ctx.what} is ${a} to ${b}. There are ${(a + b) * k} ${ctx.total} in total.`,
      prompt: askA ? ctx.qa : ctx.qb,
      choices,
      answer,
      explanation: `Всего частей ${a} + ${b} = ${a + b}, одна часть = ${(a + b) * k} / ${a + b} = ${k}. Нужная группа — это ${askA ? a : b} из ${a + b} частей: ${askA ? a : b}·${k} = ${ans}.`,
    });
  },
};

const raScale: Generator = {
  id: "ra-scale",
  topic: "ratios",
  difficulty: "easy",
  make(r, id) {
    const per = r.pick([4, 5, 8, 10, 12, 15, 20]);
    const halves = r.int(3, 15);
    const d = halves / 2;
    const miles = per * d;
    const { choices, answer } = numberChoices(r, miles, [per + d, per * Math.floor(d), miles / 2]);
    return mcq({
      id,
      skill: "percent",
      difficulty: "easy",
      passage: `On a map, 1 inch represents ${per} miles. Two towns are ${num(d)} inches apart on the map.`,
      prompt: "What is the actual distance, in miles, between the two towns?",
      choices,
      answer,
      explanation: `${num(d)}·${per} = ${num(miles)} миль.${Number.isInteger(d) ? "" : " Дробную часть дюйма тоже учитываем."}`,
    });
  },
};

const raUnitPrice: Generator = {
  id: "ra-unit-price",
  topic: "ratios",
  difficulty: "medium",
  make(r, id) {
    const p1 = r.pick([20, 24, 25, 30, 32, 35, 40]);
    let p2 = r.pick([15, 18, 20, 22, 25, 28]);
    if (p2 >= p1) p2 = p1 - r.pick([3, 4, 5]);
    const o1 = r.pick([8, 10, 12, 16]);
    const o2 = r.pick([18, 20, 24, 30]);
    const item = r.pick(["cereal", "rice", "coffee", "dog food"]);
    const diff = p1 - p2;
    return spr({
      id,
      skill: "percent",
      difficulty: "medium",
      passage: `A ${o1}-ounce box of ${item} costs $${money((p1 * o1) / 100)}. A ${o2}-ounce box of the same ${item} costs $${money((p2 * o2) / 100)}.`,
      prompt: "How many cents less per ounce does the larger box cost than the smaller box?",
      answer: String(diff),
      value: diff,
      explanation: `Цена за унцию: ${money((p1 * o1) / 100)} / ${o1} = $${money(p1 / 100)} (${p1} ¢) и ${money((p2 * o2) / 100)} / ${o2} = $${money(p2 / 100)} (${p2} ¢). Разница ${p1} − ${p2} = ${diff} ¢. Ответ просят в центах, а не в долларах.`,
    });
  },
};

// ───────────────────────────── Percentages
const pctDiscTax: Generator = {
  id: "pct-disc-tax",
  topic: "percentages",
  difficulty: "medium",
  make(r, id) {
    const item = r.pick(["backpack", "jacket", "pair of headphones", "desk lamp", "pair of running shoes", "board game"]);
    const price = r.pick([40, 60, 80, 120, 150, 160, 200, 240]);
    const off = r.pick([10, 15, 20, 25, 30, 40]);
    const tax = r.pick([5, 8, 10]);
    const sale = (price * (100 - off)) / 100;
    const total = Math.round(sale * (100 + tax)) / 100;
    const asSpr = r.chance(0.35) && String(total).length <= 5;
    const explanation = `Сначала скидка: ${price} · (1 − ${off / 100}) = ${money(sale)}. Налог считается от цены со скидкой: ${money(sale)} · ${1 + tax / 100} = ${money(total)}. Ошибка — вычесть ${off - tax}% сразу (${money(Math.round(price * (100 - off + tax)) / 100)}): проценты здесь считаются от разных сумм, их нельзя просто сложить.`;
    const passage = `A store sells a ${item} for $${price}. During a sale, the price is reduced by ${off}%, and then a ${tax}% sales tax is applied to the reduced price.`;
    const prompt = "What is the total cost, in dollars, of the item during the sale?";
    if (asSpr) return spr({ id, skill: "percent", difficulty: "medium", passage, prompt, answer: String(total), value: total, explanation });
    const { choices, answer } = numberChoices(
      r,
      total,
      [Math.round(price * (100 - off + tax)) / 100, sale, Math.round((sale + tax) * 100) / 100, Math.round(sale * (100 - tax)) / 100],
      money,
    );
    return mcq({ id, skill: "percent", difficulty: "medium", passage, prompt, choices: choices.map((c) => `$${c}`) as [string, string, string, string], answer, explanation });
  },
};

const pcChange: Generator = {
  id: "pc-change",
  topic: "percentages",
  difficulty: "medium",
  make(r, id) {
    let A = r.pick([40, 50, 80, 120, 150, 200, 250, 400]);
    const p = r.pick([5, 10, 15, 20, 25, 30, 40, 60]);
    // Новое значение — целое
    while ((A * p) % 100 !== 0) A += 10;
    const up = r.chance(0.5);
    const B = (A * (100 + (up ? p : -p))) / 100;
    const ctx = r.pick([
      { s: "The number of members in a chess club changed from %A% to %B%.", u: "" },
      { s: "The price of a concert ticket changed from $%A% to $%B%.", u: "" },
      { s: "A town's daily water use changed from %A% thousand gallons to %B% thousand gallons.", u: "" },
    ]);
    const wrongBase = Math.round((Math.abs(B - A) / B) * 1000) / 10;
    const { choices, answer } = textChoices(r, `A ${p}% ${up ? "increase" : "decrease"}`, [
      `A ${p}% ${up ? "decrease" : "increase"}`,
      `A ${num(Math.abs(B - A))}% ${up ? "increase" : "decrease"}`,
      `A ${num(wrongBase)}% ${up ? "increase" : "decrease"}`,
      `A ${100 - p}% ${up ? "increase" : "decrease"}`,
    ]);
    return mcq({
      id,
      skill: "percent",
      difficulty: "medium",
      passage: ctx.s.replace("%A%", num(A)).replace("%B%", num(B)),
      prompt: "Which of the following best describes this change?",
      choices,
      answer,
      explanation: `Изменение ${num(Math.abs(B - A))}. Процент считается от начального значения: ${num(Math.abs(B - A))} / ${num(A)} = ${p / 100}, то есть ${p}% ${up ? "рост" : "снижение"}. Ловушка — делить на новое значение (${num(B)}).`,
    });
  },
};

const pcOfPc: Generator = {
  id: "pc-of-pc",
  topic: "percentages",
  difficulty: "medium",
  make(r, id) {
    const p = r.pick([10, 20, 25, 30, 40, 50, 60, 75]);
    const q = r.pick([10, 20, 25, 40, 50, 80]);
    const N = r.pick([200, 400, 500, 800, 1000, 1200, 2000]);
    const v = (p * q * N) / 10000;
    if (!Number.isInteger(v)) return pcPart.make(r, id);
    const { choices, answer } = numberChoices(r, v, [((p + q) * N) / 100, (p * N) / 100, (q * N) / 100]);
    return mcq({
      id,
      skill: "percent",
      difficulty: "medium",
      prompt: `What is ${p}% of ${q}% of ${N.toLocaleString("en-US")}?`,
      choices,
      answer,
      explanation: `Сначала ${q}% от ${N}: ${(q * N) / 100}. Потом ${p}% от этого: ${num(v)}. Проценты перемножаются (${p / 100}·${q / 100}), а не складываются.`,
    });
  },
};

const pcReverse: Generator = {
  id: "pc-reverse",
  topic: "percentages",
  difficulty: "hard",
  make(r, id) {
    const off = r.pick([10, 20, 25, 40, 50]);
    const orig = r.pick([40, 60, 80, 120, 160, 200, 240]);
    const sale = (orig * (100 - off)) / 100;
    const item = r.pick(["sweater", "skateboard", "pair of boots", "tablet case"]);
    const { choices, answer } = numberChoices(r, orig, [(sale * (100 + off)) / 100, sale + off, sale / (off / 100)], money);
    return mcq({
      id,
      skill: "percent",
      difficulty: "hard",
      passage: `After a ${off}% discount, the price of a ${item} is $${money(sale)}.`,
      prompt: "What was the price, in dollars, of the item before the discount?",
      choices: choices.map((c) => `$${c}`) as [string, string, string, string],
      answer,
      explanation: `Цена со скидкой — это ${100 - off}% от исходной: ${(100 - off) / 100}·x = ${money(sale)}, x = ${money(orig)}. Ловушка — прибавить ${off}% к цене со скидкой (${money((sale * (100 + off)) / 100)}): процент берётся от другой суммы.`,
    });
  },
};

const pcSuccessive: Generator = {
  id: "pc-successive",
  topic: "percentages",
  difficulty: "hard",
  make(r, id) {
    const p = r.pick([10, 20, 30, 40, 50]);
    const net = (p * p) / 100;
    const { choices, answer } = textChoices(r, `It decreased by ${num(net)}%.`, ["It did not change.", `It increased by ${num(net)}%.`, `It decreased by ${num(net * 2)}%.`, `It decreased by ${p}%.`]);
    const thing = r.pick(["the price of a stock", "the number of visitors to a website", "the population of a town"]);
    return mcq({
      id,
      skill: "percent",
      difficulty: "hard",
      passage: `During one year, ${thing} increased by ${p}%. During the next year, it decreased by ${p}%.`,
      prompt: "How did the value at the end of the second year compare with the value at the start of the first year?",
      choices,
      answer,
      explanation: `Пусть было 100. После роста: 100·${1 + p / 100} = ${100 + p}. После снижения: ${100 + p}·${1 - p / 100} = ${num(100 - net)}. Итог — на ${num(net)}% меньше: снижение считается от большей суммы. «Не изменилось» — частая ловушка.`,
    });
  },
};

const pcPart: Generator = {
  id: "pc-part",
  topic: "percentages",
  difficulty: "easy",
  make(r, id) {
    const p = r.int(1, 19) * 5;
    const n = r.int(2, 40) * 20;
    const part = (p * n) / 100;
    if (!Number.isInteger(part)) return raParts.make(r, id);
    return spr({
      id,
      skill: "percent",
      difficulty: "easy",
      prompt: `The number ${num(part)} is ${p}% of what number?`,
      answer: String(n),
      value: n,
      explanation: `${p / 100}·x = ${num(part)}, x = ${num(part)} / ${p / 100} = ${n}. Проверка: ${p}% от ${n} = ${num(part)}.`,
    });
  },
};

// ───────────────────────────── One-variable data
const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

const ovMean: Generator = {
  id: "ov-mean",
  topic: "one-var",
  difficulty: "easy",
  make(r, id) {
    const n = r.pick([5, 6, 7]);
    const target = r.int(8, 40);
    const xs = Array.from({ length: n - 1 }, () => target + r.int(-9, 9));
    xs.push(target * n - xs.reduce((a, b) => a + b, 0));
    const data = r.shuffle(xs);
    const ctx = r.pick(["the number of minutes each of several students spent reading on Monday", "the daily high temperatures, in degrees Celsius, in a city over several days", "the number of points scored by a basketball team in several games"]);
    const { choices, answer } = numberChoices(r, target, [median(data), mean(data.slice(1)), Math.max(...data) - Math.min(...data)].map((v) => Math.round(v * 10) / 10));
    return mcq({
      id,
      skill: "statistics",
      difficulty: "easy",
      passage: `The list gives ${ctx}: ${data.map(num).join(", ")}.`,
      prompt: "What is the mean of the data?",
      choices,
      answer,
      explanation: `Сумма ${num(target * n)}, значений ${n}: ${num(target * n)} / ${n} = ${num(target)}. Не путай среднее с медианой (${num(median(data))}).`,
    });
  },
};

const ovMissing: Generator = {
  id: "ov-missing",
  topic: "one-var",
  difficulty: "medium",
  make(r, id) {
    const n = r.pick([4, 5, 6]);
    const m = r.int(10, 30);
    const known = Array.from({ length: n - 1 }, () => m + r.int(-8, 8));
    const last = m * n - known.reduce((a, b) => a + b, 0);
    if (last <= 0) return ovMean.make(r, id);
    const name = r.pick(NAMES);
    return spr({
      id,
      skill: "statistics",
      difficulty: "medium",
      passage: `The mean score on ${n} quizzes for ${name} is ${m}. The scores on ${n - 1} of the quizzes are ${known.map(num).join(", ")}.`,
      prompt: `What is ${name}'s score on the remaining quiz?`,
      answer: String(last),
      value: last,
      explanation: `Сумма всех ${n} баллов = среднее × количество = ${m}·${n} = ${m * n}. Известные дают ${known.reduce((a, b) => a + b, 0)}. Остаток: ${m * n} − ${known.reduce((a, b) => a + b, 0)} = ${last}.`,
    });
  },
};

const ovMedian: Generator = {
  id: "ov-median",
  topic: "one-var",
  difficulty: "easy",
  make(r, id) {
    const n = r.pick([7, 8, 9]);
    const xs = r.shuffle(Array.from({ length: n }, () => r.int(2, 40)));
    const med = median(xs);
    const { choices, answer } = numberChoices(r, med, [xs[Math.floor(n / 2)], Math.round(mean(xs) * 10) / 10, [...xs].sort((a, b) => a - b)[Math.floor(n / 2) + 1]]);
    return mcq({
      id,
      skill: "statistics",
      difficulty: "easy",
      passage: `A researcher recorded the number of birds seen at a feeder on each of ${n} mornings: ${xs.join(", ")}.`,
      prompt: "What is the median number of birds seen?",
      choices,
      answer,
      explanation: `Упорядочим: ${[...xs].sort((a, b) => a - b).join(", ")}. ${n % 2 ? `Середина — ${Math.ceil(n / 2)}-е значение: ${num(med)}.` : `Чётное количество — берём среднее двух средних значений: ${num(med)}.`} Ловушка — взять середину неупорядоченного списка.`,
    });
  },
};

const ovOutlier: Generator = {
  id: "ov-outlier",
  topic: "one-var",
  difficulty: "hard",
  make(r, id) {
    const base = Array.from({ length: 6 }, () => r.int(10, 30));
    const outlier = r.int(70, 120);
    const data = r.shuffle([...base, outlier]);
    const m0 = mean(data);
    const d0 = median(data);
    const m1 = mean(base);
    const d1 = median(base);
    const word = (a: number, b: number) => (b < a - 1e-9 ? "decrease" : b > a + 1e-9 ? "increase" : "stay the same");
    const meanW = word(m0, m1);
    const medW = word(d0, d1);
    const st = (m: string, d: string) => `The mean will ${m}, and the median will ${d}.`;
    const { choices, answer } = textChoices(r, st(meanW, medW), [st("increase", "increase"), st("stay the same", "decrease"), st("decrease", "stay the same"), st("increase", "stay the same"), st("decrease", "decrease")]);
    return mcq({
      id,
      skill: "statistics",
      difficulty: "hard",
      passage: `The data set lists the number of minutes it took each of 7 students to finish a puzzle: ${data.join(", ")}.`,
      prompt: `If the value ${outlier} is removed from the data set, which statement about the mean and median of the data set is true?`,
      choices,
      answer,
      explanation: `${outlier} намного больше остальных — это выброс. Без него среднее падает с ${num(Math.round(m0 * 100) / 100)} до ${num(Math.round(m1 * 100) / 100)}. Медиана: было ${num(d0)}, стало ${num(d1)} (${medW === "stay the same" ? "не изменилась" : medW === "decrease" ? "уменьшилась" : "увеличилась"}). Выброс сильно влияет на среднее и слабо — на медиану.`,
    });
  },
};

const ovFreq: Generator = {
  id: "ov-freq",
  topic: "one-var",
  difficulty: "medium",
  make(r, id) {
    const start = r.pick([0, 1]);
    const uniq = [start, start + 1, start + 2, start + 3];
    const counts = uniq.map(() => r.int(2, 9));
    const all = uniq.flatMap((v, i) => Array(counts[i]).fill(v) as number[]);
    const total = all.length;
    const askMedian = r.chance(0.5) || !Number.isInteger(mean(all) * 10);
    const value = askMedian ? median(all) : Math.round(mean(all) * 10) / 10;
    const table = {
      title: "Number of Siblings",
      headers: ["Number of siblings", "Number of students"],
      rows: uniq.map((v, i) => [String(v), String(counts[i])]),
    };
    const { choices, answer } = numberChoices(r, value, [askMedian ? Math.round(mean(all) * 10) / 10 : median(all), uniq[1], Math.round((counts.reduce((a, b) => a + b, 0) / 4) * 10) / 10]);
    return mcq({
      id,
      skill: "statistics",
      difficulty: "medium",
      passage: `The table shows the number of siblings for each of the ${total} students in a class.`,
      table,
      prompt: `What is the ${askMedian ? "median" : "mean"} number of siblings for these students?`,
      choices,
      answer,
      explanation: askMedian
        ? `Учеников ${total}. ${total % 2 ? `Медиана — ${(total + 1) / 2}-е значение по порядку` : `Медиана — среднее ${total / 2}-го и ${total / 2 + 1}-го значений`}: накапливаем частоты ${counts.map((c, i) => `${uniq[i]} → ${c}`).join(", ")} и получаем ${num(value)}. Ловушка — искать медиану столбца «Number of students».`
        : `Сумма = ${uniq.map((v, i) => `${v}·${counts[i]}`).join(" + ")} = ${all.reduce((a, b) => a + b, 0)}. Делим на число учеников ${total}: ${num(value)}. Делить на 4 строки таблицы нельзя.`,
    });
  },
};

// ───────────────────────────── Two-variable data
const TWO_VAR = [
  { x: "number of hours a student studied", y: "the student's test score", yu: "points", xs: [1, 8], m: [3, 6], b: [50, 65] },
  { x: "daily high temperature, in degrees Fahrenheit", y: "number of cups of lemonade sold", yu: "cups", xs: [60, 95], m: [1.5, 3], b: [-80, -40] },
  { x: "number of years since 2010", y: "population of a town, in thousands", yu: "thousand people", xs: [0, 12], m: [0.8, 2.4], b: [20, 45] },
];

const tvPredict: Generator = {
  id: "tv-predict",
  topic: "two-var",
  difficulty: "easy",
  make(r, id) {
    const c = r.pick(TWO_VAR);
    const m = Math.round((c.m[0] + r.next() * (c.m[1] - c.m[0])) * 10) / 10;
    const b = r.int(c.b[0], c.b[1]);
    const x = r.int(c.xs[0], c.xs[1]);
    const y = Math.round((m * x + b) * 10) / 10;
    const { choices, answer } = numberChoices(r, y, [Math.round((m + b) * 10) / 10, Math.round((m * x) * 10) / 10, Math.round(((y - b) / m) * 10) / 10]);
    return mcq({
      id,
      skill: "statistics",
      difficulty: "easy",
      passage: `A scatterplot shows the relationship between the ${c.x}, <i>x</i>, and ${c.y}, <i>y</i>. The line of best fit is <i>y</i> = ${coef(m)}<i>x</i> ${b < 0 ? "−" : "+"} ${Math.abs(b)}.`,
      prompt: `Based on the line of best fit, what is the predicted value of <i>y</i> when <i>x</i> = ${x}?`,
      choices,
      answer,
      explanation: `Подставим: ${num(m)}·${x} ${b < 0 ? "−" : "+"} ${Math.abs(b)} = ${num(y)}.`,
    });
  },
};

const tvSlopeMeaning: Generator = {
  id: "tv-slope",
  topic: "two-var",
  difficulty: "medium",
  make(r, id) {
    const c = r.pick(TWO_VAR);
    const m = Math.round((c.m[0] + r.next() * (c.m[1] - c.m[0])) * 10) / 10;
    const b = r.int(Math.max(c.b[0], 5), Math.max(c.b[1], 30));
    const askSlope = r.chance(0.7);
    const correct = askSlope
      ? `For each increase of 1 in the ${c.x}, ${c.y} is predicted to increase by ${num(m)} ${c.yu}.`
      : `The predicted value of ${c.y} when the ${c.x} is 0 is ${num(b)} ${c.yu}.`;
    const { choices, answer } = textChoices(r, correct, [
      askSlope ? `The predicted value of ${c.y} when the ${c.x} is 0 is ${num(m)} ${c.yu}.` : `For each increase of 1 in the ${c.x}, ${c.y} is predicted to increase by ${num(b)} ${c.yu}.`,
      `For each increase of 1 in ${c.y}, the ${c.x} is predicted to increase by ${num(m)}.`,
      `Every data point in the scatterplot increases by exactly ${num(m)} ${c.yu}.`,
      `The ${c.x} is predicted to be ${num(askSlope ? m : b)} when ${c.y} is 0.`,
    ]);
    return mcq({
      id,
      skill: "statistics",
      difficulty: "medium",
      passage: `A scatterplot shows the relationship between the ${c.x}, <i>x</i>, and ${c.y}, <i>y</i>. The line of best fit is <i>y</i> = ${coef(m)}<i>x</i> + ${num(b)}.`,
      prompt: `What is the best interpretation of ${askSlope ? num(m) : num(b)} in this context?`,
      choices,
      answer,
      explanation: askSlope
        ? `${num(m)} — наклон: на сколько в среднем меняется y при росте x на 1. Это прогноз по линии, а не точное изменение каждой точки.`
        : `${num(b)} — значение y при x = 0 (свободный член), то есть прогноз в начальной точке.`,
    });
  },
};

const tvScatter: Generator = {
  id: "tv-scatter",
  topic: "two-var",
  difficulty: "medium",
  make(r, id) {
    const m = r.pick([0.5, 1, 1.5, 2, -0.5, -1]);
    const b = m > 0 ? r.int(0, 3) : r.int(8, 11);
    const dots: [number, number][] = [];
    for (let x = 1; x <= 9; x++) {
      if (r.chance(0.2)) continue;
      const y = Math.round((m * x + b + (r.next() - 0.5) * 2) * 2) / 2;
      if (y >= 0 && y <= 12) dots.push([x, y]);
    }
    const eq = (mm: number, bb: number) => `<i>y</i> = ${coef(mm)}<i>x</i>${bb === 0 ? "" : ` ${bb < 0 ? "−" : "+"} ${num(Math.abs(bb))}`}`;
    const { choices, answer } = textChoices(r, eq(m, b), [eq(-m, b), eq(m, b + (m > 0 ? 5 : -5)), eq(m * 3, b), eq(1 / m, b)].filter((s) => !/NaN|Infinity/.test(s)));
    return mcq({
      id,
      skill: "statistics",
      difficulty: "medium",
      figure: {
        kind: "plane",
        x: [0, 10],
        y: [0, 12],
        dots,
        lines: [
          [
            [0, b],
            [10, m * 10 + b],
          ],
        ],
        alt: `Точечная диаграмма с ${dots.length} точками и прямой — линией тренда, которая ${m > 0 ? "поднимается" : "опускается"} слева направо и пересекает ось y около ${num(b)}.`,
      },
      prompt: "The scatterplot shows a data set and a line of best fit. Which equation could define the line of best fit?",
      choices,
      answer,
      explanation: `Линия пересекает ось y около ${num(b)} — это свободный член. ${m > 0 ? "Она поднимается" : "Она опускается"}: наклон ${m > 0 ? "положительный" : "отрицательный"}. По двум точкам линии: при росте x на 2 y меняется примерно на ${num(m * 2)}, наклон ≈ ${num(m)}.`,
    });
  },
};

const tvResidual: Generator = {
  id: "tv-residual",
  topic: "two-var",
  difficulty: "hard",
  make(r, id) {
    const m = r.int(2, 6);
    const b = r.int(5, 20);
    const x = r.int(3, 12);
    const pred = m * x + b;
    const diff = nz(r, -6, 6);
    const actual = pred + diff;
    return spr({
      id,
      skill: "statistics",
      difficulty: "hard",
      passage: `A line of best fit for a data set is <i>y</i> = ${m}<i>x</i> + ${b}. One data point in the set is (${x}, ${actual}).`,
      prompt: "What is the actual <i>y</i>-value of this data point minus the <i>y</i>-value predicted by the line of best fit?",
      answer: String(diff),
      value: diff,
      explanation: `Прогноз при x = ${x}: ${m}·${x} + ${b} = ${pred}. Фактическое минус прогноз: ${actual} − ${pred} = ${num(diff)}. ${diff < 0 ? "Ответ отрицательный: точка лежит ниже линии." : "Точка лежит выше линии."}`,
    });
  },
};

const tvModelType: Generator = {
  id: "tv-model",
  topic: "two-var",
  difficulty: "medium",
  make(r, id) {
    const kind = r.pick(["lin-up", "lin-down", "exp-up", "exp-down"] as const);
    const x = [0, 1, 2, 3, 4];
    const start = r.pick([2, 3, 4, 5, 8]);
    const ys =
      kind === "lin-up"
        ? x.map((v) => start * 10 + v * r.pick([3, 4, 5]))
        : kind === "lin-down"
          ? x.map((v) => 100 - v * r.pick([6, 7, 9]))
          : kind === "exp-up"
            ? x.map((v) => start * 2 ** v)
            : x.map((v) => 1024 / 2 ** v / (start % 2 ? 1 : 2));
    const fixedYs = ys;
    const labels = { "lin-up": "Linear growth", "lin-down": "Linear decay", "exp-up": "Exponential growth", "exp-down": "Exponential decay" } as const;
    const correct = labels[kind];
    const order = ["Linear growth", "Linear decay", "Exponential growth", "Exponential decay"] as const;
    return mcq({
      id,
      skill: "statistics",
      difficulty: "medium",
      passage: "The table shows values of <i>x</i> and <i>y</i>.",
      table: { title: "", headers: ["x", "y"], rows: x.map((v, i) => [String(v), num(fixedYs[i])]) },
      prompt: "Which of the following best describes the relationship between <i>x</i> and <i>y</i>?",
      choices: [...order],
      answer: (["A", "B", "C", "D"] as const)[order.indexOf(correct)],
      explanation: kind.startsWith("lin")
        ? `При росте x на 1 y каждый раз меняется на одно и то же число (${num(fixedYs[1] - fixedYs[0])}) — это линейная зависимость, ${kind === "lin-up" ? "рост" : "убывание"}.`
        : `При росте x на 1 y каждый раз умножается на одно и то же число (${num(fixedYs[1] / fixedYs[0])}) — это экспонента, ${kind === "exp-up" ? "рост" : "убывание"}. У линейной зависимости постоянна разность, у экспоненты — отношение.`,
    });
  },
};

// ───────────────────────────── Probability and conditional probability
const prTable: Generator = {
  id: "pr-table",
  topic: "probability",
  difficulty: "medium",
  make(r, id) {
    const ctx = r.pick([
      { title: "Club Membership by Grade", rows: ["Grade 10", "Grade 11"], cols: ["In a club", "Not in a club"], who: "student", rowWord: "in grade", },
      { title: "Lunch Choice by Grade", rows: ["Grade 9", "Grade 10"], cols: ["Hot lunch", "Brought lunch"], who: "student", rowWord: "in grade" },
    ]);
    // Четыре разных числа — иначе разные вероятности совпадут
    const cells = new Set<number>();
    while (cells.size < 4) cells.add(r.int(12, 45));
    const [c1, c2, c3, c4] = [...cells];
    const t = [
      [c1, c2],
      [c3, c4],
    ];
    const rowT = t.map((row) => row[0] + row[1]);
    const colT = [t[0][0] + t[1][0], t[0][1] + t[1][1]];
    const grand = rowT[0] + rowT[1];
    const i = r.int(0, 1);
    const j = r.int(0, 1);
    const byRow = r.chance(0.6);
    const correct = byRow ? frac(t[i][j], rowT[i]) : frac(t[i][j], colT[j]);
    const { choices, answer } = textChoices(r, correct, [byRow ? frac(t[i][j], colT[j]) : frac(t[i][j], rowT[i]), frac(t[i][j], grand), byRow ? frac(rowT[i], grand) : frac(colT[j], grand), frac(t[i][1 - j], rowT[i]), frac(t[1 - i][j], byRow ? rowT[1 - i] : colT[j]), frac(t[i][j], grand - t[i][j]), frac(t[1 - i][1 - j], grand), frac(t[i][j] + 1, (byRow ? rowT[i] : colT[j]) + 2), frac(1, 3), frac(1, 4)]);
    return mcq({
      id,
      skill: "probability",
      difficulty: "medium",
      passage: "The table summarizes data for a group of students.",
      table: {
        title: ctx.title,
        headers: ["", ...ctx.cols, "Total"],
        rows: [
          [ctx.rows[0], String(t[0][0]), String(t[0][1]), String(rowT[0])],
          [ctx.rows[1], String(t[1][0]), String(t[1][1]), String(rowT[1])],
          ["Total", String(colT[0]), String(colT[1]), String(grand)],
        ],
      },
      prompt: byRow
        ? `If a student is selected at random from those in ${ctx.rows[i].toLowerCase()}, what is the probability that the student is in the category “${ctx.cols[j]}”?`
        : `If a student is selected at random from those in the category “${ctx.cols[j]}”, what is the probability that the student is in ${ctx.rows[i].toLowerCase()}?`,
      choices,
      answer,
      explanation: `Условие «выбираем из ${byRow ? ctx.rows[i].toLowerCase() : `категории «${ctx.cols[j]}»`}» сужает знаменатель до ${byRow ? rowT[i] : colT[j]}. Подходящих учеников ${t[i][j]}: вероятность ${correct}. Ловушка — делить на общее число ${grand}.`,
    });
  },
};

const prSimple: Generator = {
  id: "pr-simple",
  topic: "probability",
  difficulty: "easy",
  make(r, id) {
    const red = r.int(2, 12);
    const blue = r.int(2, 12);
    const green = r.int(2, 12);
    const total = red + blue + green;
    const not = r.chance(0.5);
    const correct = not ? frac(blue + green, total) : frac(green, total);
    const { choices, answer } = textChoices(r, correct, [frac(red, total), not ? frac(blue + green, red) : frac(green, blue + red), frac(blue, total), frac(red + green, total), frac(red + blue, total), frac(1, total), frac(red, blue + green)]);
    return mcq({
      id,
      skill: "probability",
      difficulty: "easy",
      passage: `A bag contains ${red} red tiles, ${blue} blue tiles, and ${green} green tiles. One tile will be selected at random.`,
      prompt: not ? "What is the probability that the selected tile will NOT be red?" : "What is the probability that the selected tile will be green?",
      choices,
      answer,
      explanation: not
        ? `Всего плиток ${total}, не красных ${blue} + ${green} = ${blue + green}. Вероятность ${correct}. Можно и так: 1 − ${frac(red, total)}.`
        : `Всего ${total}, зелёных ${green}: вероятность ${correct}.`,
    });
  },
};

const prExpected: Generator = {
  id: "pr-expected",
  topic: "probability",
  difficulty: "easy",
  make(r, id) {
    const p = r.pick([2, 4, 5, 8, 10, 12, 15, 20]);
    const N = r.pick([200, 250, 400, 500, 600, 800, 1000]);
    const e = (p * N) / 100;
    if (!Number.isInteger(e)) return prSimple.make(r, id);
    const ctx = r.pick([
      { s: `A factory finds that the probability that a light bulb it makes is defective is ${p / 100}.`, q: `In a shipment of ${N} light bulbs, how many are expected to be defective?` },
      { s: `The probability that a randomly chosen visitor to a museum buys a souvenir is ${p / 100}.`, q: `Of the next ${N} visitors, how many are expected to buy a souvenir?` },
    ]);
    return spr({
      id,
      skill: "probability",
      difficulty: "easy",
      passage: ctx.s,
      prompt: ctx.q,
      answer: String(e),
      value: e,
      explanation: `Ожидаемое количество = вероятность × число испытаний: ${p / 100}·${N} = ${e}.`,
    });
  },
};

// ───────────────────────────── Inference from sample statistics and margin of error
const siMoe: Generator = {
  id: "si-moe",
  topic: "sample-inference",
  difficulty: "medium",
  make(r, id) {
    const est = r.int(30, 70);
    const moe = r.pick([2, 3, 4, 5]);
    const inside = est + r.int(-moe + 1, moe - 1);
    const out = [est + moe + r.int(2, 6), est - moe - r.int(2, 6), est + 2 * moe + 3, est - 2 * moe - 3, est + moe + 1, est - moe - 1];
    const ctx = r.pick([
      { who: "residents of a city", all: "residents of the city", what: "support building a new park" },
      { who: "students at a large university", all: "students at the university", what: "use the campus library at least once a week" },
      { who: "voters in a county", all: "voters in the county", what: "plan to vote for a proposed school budget" },
    ]);
    const n = r.pick([400, 500, 600, 800, 1000]);
    const { choices, answer } = textChoices(r, `${inside}%`, out.map((v) => `${v}%`));
    return mcq({
      id,
      skill: "statistics",
      difficulty: "medium",
      passage: `A survey of ${n} randomly selected ${ctx.who} found that ${est}% ${ctx.what}. The margin of error for the estimate is ${moe} percentage points.`,
      prompt: `Which of the following is a plausible value for the percentage of all ${ctx.all} who ${ctx.what}?`,
      choices,
      answer,
      explanation: `Правдоподобный интервал: ${est} ± ${moe}, то есть от ${est - moe}% до ${est + moe}%. В него попадает только ${inside}%. Погрешность не означает, что значение точно внутри, но всё, что далеко за интервалом, неправдоподобно.`,
    });
  },
};

const siEstimate: Generator = {
  id: "si-estimate",
  topic: "sample-inference",
  difficulty: "easy",
  make(r, id) {
    const n = r.pick([40, 50, 60, 80, 100, 120]);
    const N = n * r.pick([10, 15, 20, 25, 30]);
    const k = r.int(Math.round(n * 0.15), Math.round(n * 0.7));
    const est = (k / n) * N;
    if (!Number.isInteger(est)) return siMoe.make(r, id);
    const ctx = r.pick([
      { pop: "students at a high school", all: "students at the school", trait: "prefer online homework" },
      { pop: "trees in a forest", all: "trees in the forest", trait: "show signs of a fungal disease" },
      { pop: "employees at a company", all: "employees at the company", trait: "commute by public transit" },
    ]);
    const { choices, answer } = numberChoices(r, est, [k, N - est, (k * N) / 100]);
    return mcq({
      id,
      skill: "statistics",
      difficulty: "easy",
      passage: `There are ${N.toLocaleString("en-US")} ${ctx.pop}. In a random sample of ${n} of them, ${k} ${ctx.trait}.`,
      prompt: `Based on the sample, which of the following is the best estimate of the number of ${ctx.all} that ${ctx.trait}?`,
      choices,
      answer,
      explanation: `Доля в выборке ${k}/${n} = ${num(k / n)}. Переносим её на всю совокупность: ${num(k / n)}·${N} = ${num(est)}. Это возможно, потому что выборка случайная.`,
    });
  },
};

const siSampleSize: Generator = {
  id: "si-size",
  topic: "sample-inference",
  difficulty: "medium",
  make(r, id) {
    const a = r.pick([200, 300, 400, 500]);
    const b = a * r.pick([3, 4, 5]);
    const ctx = r.pick(["the average number of hours of sleep per night", "the percentage of households that own a pet", "the average daily commute time"]);
    const correct = `The survey with ${b} participants, because a larger random sample tends to produce a smaller margin of error.`;
    const { choices, answer } = textChoices(r, correct, [
      `The survey with ${a} participants, because a smaller sample is easier to analyze.`,
      `The survey with ${b} participants, because a larger sample guarantees the exact value.`,
      "Both surveys have the same margin of error, because both samples were selected at random.",
      `The survey with ${a} participants, because a smaller sample produces a smaller margin of error.`,
    ]);
    return mcq({
      id,
      skill: "statistics",
      difficulty: "medium",
      passage: `Two researchers each estimated ${ctx} for the same population. One surveyed ${a} randomly selected people, and the other surveyed ${b} randomly selected people, using the same method.`,
      prompt: "Which survey is most likely to have the smaller margin of error, and why?",
      choices,
      answer,
      explanation: `Чем больше случайная выборка, тем меньше погрешность. Но и большая выборка не даёт точного значения — она лишь сужает интервал. Поэтому вариант «гарантирует точное значение» неверен.`,
    });
  },
};


const raDensity: Generator = {
  id: "ra-density",
  topic: "ratios",
  difficulty: "hard",
  make(r, id) {
    if (r.chance(0.5)) {
      const side = r.int(2, 6);
      const d = r.pick([2.5, 3, 4, 7.5, 8, 11]);
      const m = d * side ** 3;
      const mat = r.pick(["metal", "stone", "plastic"]);
      const { choices, answer } = numberChoices(r, m, [d * side * side, d * side * 3, d * side]);
      return mcq({
        id,
        skill: "percent",
        difficulty: "hard",
        passage: `A solid cube made of a certain ${mat} has edges that are ${side} centimeters long. The density of the ${mat} is ${num(d)} grams per cubic centimeter.`,
        prompt: "What is the mass, in grams, of the cube?",
        choices,
        answer,
        explanation: `Масса = плотность × объём. Объём куба ${side}<sup>3</sup> = ${side ** 3} см<sup>3</sup>, масса ${num(d)}·${side ** 3} = ${num(m)} г. Ловушка — взять площадь грани ${side}<sup>2</sup> вместо объёма.`,
      });
    }
    const perHour = r.pick([30, 36, 40, 45, 48, 60, 72, 90]);
    const parts = perHour * r.pick([2, 3, 4, 5]) / r.pick([1, 2, 3, 4]);
    const minutes = (parts / perHour) * 60;
    if (!Number.isInteger(parts) || !Number.isInteger(minutes)) return raRate.make(r, id);
    return spr({
      id,
      skill: "percent",
      difficulty: "hard",
      passage: `A machine produces ${perHour} parts per hour at a constant rate.`,
      prompt: `How many minutes will it take the machine to produce ${num(parts)} parts?`,
      answer: String(minutes),
      value: minutes,
      explanation: `${num(parts)} деталей — это ${num(parts)}/${perHour} = ${num(parts / perHour)} часа. В минутах: ${num(parts / perHour)}·60 = ${num(minutes)}. Ловушка — ответить в часах.`,
    });
  },
};

const prNoReplace: Generator = {
  id: "pr-noreplace",
  topic: "probability",
  difficulty: "hard",
  make(r, id) {
    const a = r.int(3, 8);
    const b = r.int(3, 8);
    const n = a + b;
    const both = r.chance(0.5);
    const correct = frac(a * (a - 1), n * (n - 1));
    const { choices, answer } = textChoices(r, correct, [frac(a * a, n * n), frac(a, n), frac(a - 1, n - 1), frac(a * (a - 1), n * n), frac(2 * a, n)]);
    const color = r.pick(["red", "green", "yellow"]);
    const other = color === "red" ? "blue" : "white";
    return mcq({
      id,
      skill: "probability",
      difficulty: "hard",
      passage: `A box contains ${a} ${color} pens and ${b} ${other} pens. Two pens will be selected at random${both ? ", one after the other," : ""} without replacement.`,
      prompt: `What is the probability that both selected pens will be ${color}?`,
      choices,
      answer,
      explanation: `Первая ${color}: ${frac(a, n)}. После этого осталось ${n - 1} ручек, из них ${a - 1} ${color}: ${frac(a - 1, n - 1)}. Перемножаем: ${frac(a, n)}·${frac(a - 1, n - 1)} = ${correct}. Ловушка — считать как с возвращением (${frac(a * a, n * n)}).`,
    });
  },
};

export const DATA: Generator[] = [
  raDensity,
  prNoReplace,
  raRate,
  raConvert,
  raParts,
  raScale,
  raUnitPrice,
  pctDiscTax,
  pcChange,
  pcOfPc,
  pcReverse,
  pcSuccessive,
  pcPart,
  ovMean,
  ovMissing,
  ovMedian,
  ovOutlier,
  ovFreq,
  tvPredict,
  tvSlopeMeaning,
  tvScatter,
  tvResidual,
  tvModelType,
  prTable,
  prSimple,
  prExpected,
  siMoe,
  siEstimate,
  siSampleSize,
];

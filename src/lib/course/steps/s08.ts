import "server-only";
import { afterLesson, example, mcq, spr, type CourseStep } from "../build";

const F = "functions" as const;
const X = "exponential" as const;

export const step08: CourseStep = {
  id: "sat-08",
  course: "sat",
  n: 8,
  section: "math",
  title: "Функции и экспонента",
  lesson: "Урок 8 · понедельник, 18 января",
  opensAt: afterLesson("2027-01-18"),
  summary:
    "На уроке разбирали запись функций, сдвиги графиков, экспоненциальный рост и спад, проценты в формулах и собственную регрессию в Desmos.",
  goals: [
    "Читать f(a) = b как точку (a, b) на графике и находить f(0)",
    "Сдвигать графики: f(x) + k, f(x − h)",
    "Составлять и читать экспоненциальные модели a · b<sup>t</sup>",
  ],
  minutes: 55,
  blocks: [
    { kind: "heading", text: "Функции" },
    {
      kind: "list",
      items: [
        "f(x) — правило: подставляешь x, получаешь значение. f(a) = b значит, что точка (a, b) лежит на графике.",
        "f(0) — пересечение с осью y. Корни f(x) = 0 — пересечения с осью x.",
        "В Desmos: введи f(x) = …, потом f(4) — значение появится справа.",
        "<b>По таблице:</b> f(3) — найди в строке x число 3 и возьми значение под ним. <b>По графику:</b> f(3) — высота точки графика при x = 3.",
        "<b>Композиция</b> f(g(x)): сначала считай внутреннюю функцию g, результат подставь в f. f(g(2)): g(2) = 5 → f(5). В Desmos введи обе функции и f(g(2)).",
      ],
    },
    {
      kind: "table",
      title: "Сдвиги графика",
      headers: ["Запись", "Что происходит"],
      rows: [
        ["f(x) + k", "Вверх на k"],
        ["f(x) − k", "Вниз на k"],
        ["f(x − h)", "Вправо на h"],
        ["f(x + h)", "Влево на h"],
        ["−f(x)", "Отражение относительно оси x"],
      ],
    },
    { kind: "heading", text: "Экспонента" },
    {
      kind: "table",
      title: "Правила степеней",
      headers: ["Правило", "Пример"],
      rows: [
        ["a<sup>m</sup> · a<sup>n</sup> = a<sup>m+n</sup>", "x<sup>3</sup> · x<sup>4</sup> = x<sup>7</sup>"],
        ["a<sup>m</sup> / a<sup>n</sup> = a<sup>m−n</sup>", "x<sup>7</sup> / x<sup>2</sup> = x<sup>5</sup>"],
        ["(a<sup>m</sup>)<sup>n</sup> = a<sup>mn</sup>", "(x<sup>2</sup>)<sup>3</sup> = x<sup>6</sup>"],
        ["a<sup>−n</sup> = 1 / a<sup>n</sup>; a<sup>0</sup> = 1", "2<sup>−3</sup> = 1/8"],
        ["a<sup>1/n</sup> = ⁿ√a; a<sup>m/n</sup> = ⁿ√(a<sup>m</sup>)", "8<sup>2/3</sup> = (∛8)<sup>2</sup> = 4"],
      ],
    },
    {
      kind: "list",
      items: [
        "Модель y = a · b<sup>t</sup>: <b>a</b> — начальное значение (при t = 0), <b>b</b> — во сколько раз меняется за один период.",
        "Рост на r%: b = 1 + r/100 (рост на 25% → 1.25). Спад на r%: b = 1 − r/100 (спад на 15% → 0.85).",
        "Период не год: «удваивается каждые 6 лет» → a · 2<sup>t/6</sup>.",
        "Линейная или экспоненциальная? Линейная — каждый шаг <b>прибавляет</b> одно и то же, экспоненциальная — <b>умножает</b> на одно и то же.",
        "В Desmos: таблица точек и y1 ~ a · b<sup>x1</sup> — получишь a и b.",
      ],
    },
    {
      kind: "traps",
      items: [
        { name: "f(x + 3) — вправо", text: "Нет: f(x + 3) сдвигает влево. Внутри скобки знак «наоборот»." },
        { name: "Спад на 20% → 0.2", text: "Остаётся 80%, значит множитель 0.8." },
        { name: "«Увеличилось на 400%»", text: "Это умножение на 5 (100% + 400%), а не на 4." },
        { name: "Перепутан период", text: "Рост за месяц, а t в годах — сначала согласуй единицы." },
      ],
    },
    { kind: "heading", text: "Разберём на примерах" },
    example(
      spr({
        id: "c08-e3",
        skill: F,
        difficulty: "medium",
        passage: "f(x) = 2x − 3,  g(x) = x<sup>2</sup> + 1",
        prompt: "The functions f and g are defined as shown. What is the value of f(g(3))?",
        answer: "17",
        value: 17,
        explanation: "",
      }),
      [
        "Сначала внутренняя функция: g(3) = 3<sup>2</sup> + 1 = 10.",
        "Результат подставляем в f: f(10) = 2 · 10 − 3 = 17.",
        "Ловушка: g(f(3)) — другой порядок. f(3) = 3, g(3) = 10 — получилось бы 10.",
      ],
      "Пример · композиция функций",
    ),
    example(
      mcq({
        id: "c08-e1",
        skill: F,
        difficulty: "medium",
        prompt:
          "The graph of y = f(x) is a parabola with its vertex at (2, 5). What is the vertex of the graph of y = f(x − 3) − 4?",
        choices: ["(−1, 9)", "(5, 1)", "(−1, 1)", "(5, 9)"],
        answer: "B",
        explanation: "",
      }),
      [
        "f(x − 3) — сдвиг вправо на 3: x-координата 2 + 3 = 5.",
        "−4 снаружи — сдвиг вниз на 4: y-координата 5 − 4 = 1.",
        "Вершина (5, 1). Вариант C — ловушка «знак внутри скобки».",
      ],
      "Пример 1 · сдвиги",
    ),
    example(
      mcq({
        id: "c08-e2",
        skill: X,
        difficulty: "easy",
        prompt:
          "A colony of 800 bacteria increases by 25% every hour. Which equation gives the number of bacteria, P, after t hours?",
        choices: ["P = 800(0.25)<sup>t</sup>", "P = 800(1.25)<sup>t</sup>", "P = 800 + 25t", "P = 800(25)<sup>t</sup>"],
        answer: "B",
        explanation: "",
      }),
      [
        "Начальное значение a = 800.",
        "Рост на 25% за час: множитель 1 + 0.25 = 1.25.",
        "P = 800 · 1.25<sup>t</sup>. Вариант A — спад до 25%, C — линейный рост, D — рост в 25 раз.",
      ],
      "Пример 2 · модель роста",
    ),
  ],
  remember: [
    "f(a) = b — точка (a, b); f(0) — пересечение с осью y.",
    "Внутри скобки сдвиг «наоборот»: f(x − 3) — вправо.",
    "Рост на r% — множитель 1 + r/100, спад — 1 − r/100.",
  ],
  practice: [
    spr({
      id: "c08-p01",
      skill: F,
      difficulty: "easy",
      passage: "f(x) = 4x − 1",
      prompt: "For the given function f, what is the value of f(3)?",
      answer: "11",
      value: 11,
      explanation: "f(3) = 4 · 3 − 1 = 11.",
    }),
    mcq({
      id: "c08-p02",
      skill: X,
      difficulty: "easy",
      prompt:
        "A quantity starts at 500 and decreases by 10% each year. Which equation gives the value of the quantity, y, after t years?",
      choices: ["y = 500(0.1)<sup>t</sup>", "y = 500(1.1)<sup>t</sup>", "y = 500 − 0.1t", "y = 500(0.9)<sup>t</sup>"],
      answer: "D",
      explanation: "Спад на 10% — остаётся 90%: множитель 0.9. y = 500 · 0.9<sup>t</sup>.",
    }),
    spr({
      id: "c08-p03",
      skill: F,
      difficulty: "easy",
      passage: "f(x) = x<sup>2</sup> + 2x",
      prompt: "For the given function f, what is the value of f(−3)?",
      answer: "3",
      value: 3,
      explanation: "f(−3) = 9 + 2 · (−3) = 9 − 6 = 3. Квадрат отрицательного числа — положительный.",
    }),
    mcq({
      id: "c08-p04",
      skill: X,
      difficulty: "medium",
      table: { title: "", headers: ["x", "y"], rows: [["0", "6"], ["1", "12"], ["2", "24"], ["3", "48"]] },
      prompt: "Which equation could represent the relationship between x and y shown in the table?",
      choices: ["y = 6x + 6", "y = 6(2)<sup>x</sup>", "y = 2(6)<sup>x</sup>", "y = 12x"],
      answer: "B",
      explanation: "Каждый шаг y умножается на 2 — экспонента. При x = 0 y = 6 — начальное значение. y = 6 · 2<sup>x</sup>. Проверка: x = 3 → 6 · 8 = 48.",
    }),
    spr({
      id: "c08-p05",
      skill: F,
      difficulty: "medium",
      prompt: "For the function f, f(2) = −1. The function g is defined by g(x) = f(x) + 5. What is the value of g(2)?",
      answer: "4",
      value: 4,
      explanation: "g(2) = f(2) + 5 = −1 + 5 = 4. График g — график f, сдвинутый вверх на 5.",
    }),
    mcq({
      id: "c08-p06",
      skill: X,
      difficulty: "medium",
      passage: "V = 24,000(0.85)<sup>t</sup>",
      prompt:
        "The equation gives the estimated value V, in dollars, of a car t years after it was purchased. Which statement best describes the meaning of 0.85 in this context?",
      choices: [
        "The car loses $0.85 of its value each year.",
        "The car's value increases by 85% each year.",
        "The car's value decreases by 15% each year.",
        "The car's value decreases by 85% each year.",
      ],
      answer: "C",
      explanation: "Каждый год остаётся 85% стоимости — значит, она уменьшается на 15%. Вариант D — ловушка: 85% остаётся, а не теряется.",
    }),
    spr({
      id: "c08-p07",
      skill: F,
      difficulty: "medium",
      passage: "f(x) = (x − 3)<sup>2</sup> + 2",
      prompt: "The function g is defined by g(x) = f(x + 5). What is the x-coordinate of the vertex of the graph of y = g(x)?",
      answer: "-2",
      value: -2,
      explanation: "Вершина f — (3, 2). f(x + 5) сдвигает график влево на 5: 3 − 5 = −2.",
    }),
    spr({
      id: "c08-p08",
      skill: X,
      difficulty: "hard",
      prompt:
        "The population of a town was 12,000 in 2020 and is projected to increase by 3% each year. To the nearest whole number, what is the projected population of the town in 2022?",
      answer: "12731",
      value: 12731,
      explanation: "Два года роста по 3%: 12,000 · 1.03<sup>2</sup> = 12,000 · 1.0609 = 12,730.8 ≈ 12,731.",
    }),
    spr({
      id: "c08-p09",
      skill: X,
      difficulty: "hard",
      prompt:
        "The function f is defined by f(x) = a · b<sup>x</sup>, where a and b are positive constants. The graph of y = f(x) passes through the points (0, 3) and (2, 48). What is the value of f(3)?",
      answer: "192",
      value: 192,
      explanation:
        "f(0) = a = 3. f(2) = 3b<sup>2</sup> = 48, b<sup>2</sup> = 16, b = 4. f(3) = 3 · 4<sup>3</sup> = 192. В Desmos: точки в table и y1 ~ a · b<sup>x1</sup>.",
    }),
    mcq({
      id: "c08-p10",
      skill: X,
      difficulty: "hard",
      prompt:
        "The amount of a substance in a lab sample doubles every 6 years. The sample currently contains 500 milligrams of the substance. Which expression gives the amount, in milligrams, after t years?",
      choices: ["500(2)<sup>6t</sup>", "500(6)<sup>t/2</sup>", "500(2)<sup>t/6</sup>", "500(1.06)<sup>t</sup>"],
      answer: "C",
      explanation: "Удвоение (множитель 2) за каждые 6 лет: показатель — число шестилетних периодов, t/6. Проверка: t = 6 → 500 · 2 = 1000.",
    }),
  ],
};

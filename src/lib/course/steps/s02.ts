import "server-only";
import { afterLesson, example, mcq, spr, type CourseStep } from "../build";

const L = "linear" as const;

export const step02: CourseStep = {
  id: "sat-02",
  course: "sat",
  n: 2,
  section: "math",
  title: "Desmos и линейные уравнения",
  lesson: "Урок 2 · понедельник, 4 января",
  opensAt: afterLesson("2027-01-04"),
  summary:
    "На уроке разобрали диагностику, основы Desmos и линейные уравнения и функции: наклон, свободный член, текстовые задачи.",
  goals: [
    "Решать уравнения в Desmos через точку пересечения",
    "Строить прямую по двум точкам (регрессия) и читать наклон и свободный член",
    "Переводить текстовую задачу в линейное уравнение",
  ],
  minutes: 55,
  blocks: [
    { kind: "heading", text: "Desmos: базовые приёмы" },
    {
      kind: "table",
      headers: ["Задача", "Как в Desmos"],
      rows: [
        ["Уравнение с одной переменной", "Введи левую часть и отдельно <b>y = правая часть</b>. Кликни по точке пересечения — её x и есть ответ."],
        ["Прямая по двум точкам", "Введи <b>table</b>, вставь точки, потом <b>y1 ~ m x1 + b</b> — Desmos найдёт m и b."],
        ["Значение функции", "Введи <b>f(x) = …</b>, потом <b>f(10)</b> — ответ появится справа."],
        ["Буквы t, n, p в условии", "Замени на x: Desmos строит графики только по x и y."],
      ],
    },
    {
      kind: "tip",
      title: "Desmos решает, но уравнение составляешь ты",
      text: "Сначала запиши, что дано и что найти, и переведи условие в уравнение. Desmos — чтобы быстро решить и проверить, а не чтобы понять задачу за тебя.",
    },
    { kind: "heading", text: "Линейная функция y = mx + b" },
    {
      kind: "list",
      items: [
        "<b>m — наклон</b>: на сколько меняется y, когда x увеличивается на 1. По двум точкам: m = (y<sub>2</sub> − y<sub>1</sub>) / (x<sub>2</sub> − x<sub>1</sub>).",
        "<b>b — свободный член</b>: значение y при x = 0, точка пересечения с осью y.",
        "В задачах с контекстом: m — «за единицу» (за час, за штуку, в минуту), b — фиксированная часть (плата за вызов, начальный запас).",
        "Параллельные прямые — одинаковый наклон. Прямая ax + by = c имеет наклон −a/b.",
      ],
    },
    {
      kind: "steps",
      title: "Текстовая задача — алгоритм",
      items: [
        "Обозначь неизвестное буквой (x — часы, n — количество).",
        "Найди, что фиксировано (b) и что за единицу (m).",
        "Составь уравнение и реши: руками или в Desmos.",
        "Проверь, на тот ли вопрос ответ: часто спрашивают не x, а 2x, стоимость или разницу.",
      ],
    },
    {
      kind: "traps",
      items: [
        { name: "Ответ не на тот вопрос", text: "Нашёл x = 4, а спрашивали 3x − 2. Перед выбором ответа перечитай последнюю строку условия." },
        { name: "Наклон и свободный член перепутаны", text: "«$40 за вызов и $65 в час»: 65 — наклон, 40 — свободный член, а не наоборот." },
        { name: "Минус перед скобкой", text: "−(x − 3) = −x + 3. Минус меняет знак у каждого слагаемого в скобке." },
        { name: "Единицы", text: "Скорость в литрах в минуту, а вопрос в часах — переведи до ответа." },
      ],
    },
    { kind: "heading", text: "Разберём на примерах" },
    example(
      mcq({
        id: "c02-e1",
        skill: L,
        difficulty: "easy",
        passage: "C = 65h + 40",
        prompt:
          "A plumber charges a fixed fee for each visit plus an hourly rate. The equation gives the total charge C, in dollars, for a visit that lasts h hours. What does 65 represent in this context?",
        choices: [
          "The fixed fee for each visit, in dollars",
          "The charge per hour, in dollars",
          "The total charge for a 1-hour visit, in dollars",
          "The number of hours the plumber worked",
        ],
        answer: "B",
        explanation: "",
      }),
      [
        "65 стоит рядом с h — это наклон: насколько растёт C за каждый час.",
        "40 не зависит от h — это плата за вызов (вариант A описывает её).",
        "Вариант C — ловушка: за 1 час будет 65 + 40 = 105, а не 65.",
        "Ответ: B — плата за час.",
      ],
      "Пример 1 · смысл наклона",
    ),
    example(
      spr({
        id: "c02-e2",
        skill: L,
        difficulty: "medium",
        table: { title: "", headers: ["x", "f(x)"], rows: [["2", "11"], ["6", "23"]] },
        prompt: "For the linear function f, the table shows two values of x and their corresponding values of f(x). What is the value of f(10)?",
        answer: "35",
        value: 35,
        explanation: "",
      }),
      [
        "Наклон: (23 − 11) / (6 − 2) = 12 / 4 = 3.",
        "Свободный член: 11 = 3 · 2 + b, значит b = 5. Функция f(x) = 3x + 5.",
        "f(10) = 30 + 5 = 35.",
        "В Desmos: table с точками (2, 11) и (6, 23), потом y1 ~ m x1 + b — получишь m = 3, b = 5.",
      ],
      "Пример 2 · прямая по двум точкам",
    ),
  ],
  remember: [
    "Уравнение в Desmos: левая часть и y = правая, клик по пересечению.",
    "m — за единицу, b — фиксированная часть, значение при x = 0.",
    "Перед ответом перечитай вопрос: x, 2x или что-то другое?",
  ],
  practice: [
    spr({
      id: "c02-p01",
      skill: L,
      difficulty: "easy",
      passage: "3x + 7 = 31",
      prompt: "What is the solution to the given equation?",
      answer: "8",
      value: 8,
      explanation: "3x = 31 − 7 = 24, x = 8. В Desmos: 3x + 7 и y = 31, пересечение при x = 8.",
    }),
    mcq({
      id: "c02-p02",
      skill: L,
      difficulty: "easy",
      passage: "4(x − 2) = 2x + 10",
      prompt: "What value of x is the solution to the given equation?",
      choices: ["3", "6", "9", "12"],
      answer: "C",
      explanation: "Раскрываем скобки: 4x − 8 = 2x + 10, 2x = 18, x = 9.",
    }),
    spr({
      id: "c02-p03",
      skill: L,
      difficulty: "easy",
      prompt: "A line in the xy-plane passes through the points (0, −3) and (2, 5). What is the slope of the line?",
      answer: "4",
      value: 4,
      explanation: "m = (5 − (−3)) / (2 − 0) = 8 / 2 = 4.",
    }),
    mcq({
      id: "c02-p04",
      skill: L,
      difficulty: "medium",
      prompt:
        "A gym charges a one-time membership fee of $50 plus $25 for each month of membership. Which equation gives the total cost C, in dollars, of a membership that lasts m months?",
      choices: ["C = 50m + 25", "C = 25m + 50", "C = 75m", "C = 50 + 25 + m"],
      answer: "B",
      explanation: "За каждый месяц — 25 (наклон), разовый взнос 50 (свободный член): C = 25m + 50. Вариант A перепутал наклон и свободный член.",
    }),
    spr({
      id: "c02-p05",
      skill: L,
      difficulty: "medium",
      passage: "6x − 4 = 20",
      prompt: "Based on the given equation, what is the value of 3x − 2?",
      answer: "10",
      value: 10,
      explanation:
        "6x − 4 = 2(3x − 2), значит 2(3x − 2) = 20 и 3x − 2 = 10. Можно и через x = 4: 3 · 4 − 2 = 10. Ловушка — ответить x = 4.",
    }),
    spr({
      id: "c02-p06",
      skill: L,
      difficulty: "medium",
      passage: "f(x) = −2x + 9",
      prompt: "For the given function f, f(k) = 1. What is the value of k?",
      answer: "4",
      value: 4,
      explanation: "−2k + 9 = 1, −2k = −8, k = 4.",
    }),
    mcq({
      id: "c02-p07",
      skill: L,
      difficulty: "medium",
      figure: {
        kind: "plane",
        x: [-5, 5],
        y: [-6, 6],
        lines: [[[-2, 6], [4, -6]]],
        dots: [[0, 2], [3, -4]],
        alt: "Прямая проходит через точки (0, 2) и (3, −4).",
      },
      prompt: "The graph of a line passes through the points (0, 2) and (3, −4), as shown. Which equation defines the line?",
      choices: ["y = −2x + 2", "y = 2x − 2", "y = −<frac>1|2</frac>x + 2", "y = −2x − 4"],
      answer: "A",
      explanation: "Свободный член — 2 (точка на оси y). Наклон: (−4 − 2) / (3 − 0) = −2. Значит y = −2x + 2.",
    }),
    mcq({
      id: "c02-p08",
      skill: L,
      difficulty: "hard",
      prompt:
        "Line k in the xy-plane has the equation 3x + 4y = 12. Line j is parallel to line k and passes through the point (0, 5). Which equation defines line j?",
      choices: [
        "y = <frac>3|4</frac>x + 5",
        "y = −<frac>4|3</frac>x + 5",
        "y = <frac>4|3</frac>x + 5",
        "y = −<frac>3|4</frac>x + 5",
      ],
      answer: "D",
      explanation:
        "Из 3x + 4y = 12: y = −(3/4)x + 3, наклон −3/4. Параллельная прямая — тот же наклон, свободный член 5: y = −(3/4)x + 5.",
    }),
    spr({
      id: "c02-p09",
      skill: L,
      difficulty: "hard",
      prompt:
        "A water tank contains 1,200 liters of water and is drained at a constant rate. After 15 minutes, the tank contains 840 liters. How many minutes after draining begins will the tank be empty?",
      answer: "50",
      value: 50,
      explanation: "За 15 минут ушло 360 л — это 24 л в минуту. Весь бак: 1200 / 24 = 50 минут.",
    }),
    spr({
      id: "c02-p10",
      skill: L,
      difficulty: "hard",
      prompt: "For the linear function g, g(2) = 7 and g(5) = 16. What is the value of g(0)?",
      answer: "1",
      value: 1,
      explanation: "Наклон: (16 − 7) / (5 − 2) = 3. От x = 2 до x = 0 значение уменьшается на 2 · 3 = 6: g(0) = 7 − 6 = 1.",
    }),
  ],
};

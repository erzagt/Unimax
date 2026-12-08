import "server-only";
import { afterLesson, example, mcq, spr, type CourseStep } from "../build";

const SY = "systems" as const;
const IN = "inequalities" as const;

export const step04: CourseStep = {
  id: "sat-04",
  course: "sat",
  n: 4,
  section: "math",
  title: "Системы уравнений и неравенства",
  lesson: "Урок 4 · пятница, 8 января",
  opensAt: afterLesson("2027-01-08"),
  summary:
    "На уроке решали системы двух линейных уравнений (подстановка, сложение, Desmos), считали число решений и переводили условия задач в неравенства.",
  goals: [
    "Решать систему подстановкой, сложением или через пересечение в Desmos",
    "Определять, сколько решений у системы: одно, ни одного или бесконечно много",
    "Переводить «не больше», «хотя бы», «максимум» в знак неравенства",
  ],
  minutes: 55,
  blocks: [
    { kind: "heading", text: "Системы уравнений" },
    {
      kind: "table",
      headers: ["Способ", "Когда удобен"],
      rows: [
        ["Подстановка", "Одна переменная уже выражена: y = 3x − 2"],
        ["Сложение (вычитание)", "Коэффициенты у одной переменной равны или противоположны: x − 2y и 3x + 2y"],
        ["Desmos", "Введи оба уравнения, кликни по точке пересечения. Быстро и для проверки"],
      ],
    },
    {
      kind: "table",
      title: "Сколько решений",
      headers: ["Наклоны и свободные члены", "Решений", "Графики"],
      rows: [
        ["Наклоны разные", "Одно", "Пересекаются"],
        ["Наклоны равны, свободные члены разные", "Ни одного", "Параллельны"],
        ["Уравнения пропорциональны целиком (вместе со свободным членом)", "Бесконечно много", "Совпадают"],
      ],
    },
    {
      kind: "tip",
      title: "Число решений в Desmos",
      text: "Не вводи уравнение целиком: «нет решений» и «бесконечно много» тогда выглядят одинаково — пусто. Строй левую и правую часть отдельно или считай наклоны.",
    },
    { kind: "heading", text: "Неравенства" },
    {
      kind: "table",
      headers: ["В условии", "Знак"],
      rows: [
        ["at most, no more than, maximum, cannot exceed", "≤"],
        ["at least, no less than, minimum", "≥"],
        ["more than, exceeds", ">"],
        ["less than, fewer than", "<"],
      ],
    },
    {
      kind: "list",
      items: [
        "При умножении или делении на отрицательное число знак неравенства меняется: −3x > 12 → x < −4.",
        "На графике: сплошная линия — знак ≤ или ≥, пунктир — < или >. Проверить штриховку можно точкой (0, 0).",
      ],
    },
    {
      kind: "traps",
      items: [
        { name: "«Максимум» = больше", text: "Maximum значит «не больше»: ≤. Это самая частая ошибка в неравенствах." },
        { name: "Знак не перевернули", text: "Разделил на −3 и оставил > — ответ получится обратным." },
        { name: "Ответ не на тот вопрос", text: "Нашёл x, а спрашивали x + y или количество второго товара." },
        { name: "Бесконечно много ≠ одинаковый наклон", text: "Для бесконечного числа решений нужны пропорциональные свободные члены, а не только наклоны." },
      ],
    },
    { kind: "heading", text: "Разберём на примерах" },
    example(
      spr({
        id: "c04-e1",
        skill: SY,
        difficulty: "medium",
        prompt:
          "A theater sold 40 tickets for a show. Adult tickets cost $12 each, and child tickets cost $7 each. The total revenue from the tickets was $380. How many adult tickets were sold?",
        answer: "20",
        value: 20,
        explanation: "",
      }),
      [
        "Обозначим: a — взрослые, c — детские. Два условия — два уравнения: a + c = 40 и 12a + 7c = 380.",
        "Подстановка: c = 40 − a, тогда 12a + 7(40 − a) = 380, то есть 5a + 280 = 380.",
        "5a = 100, a = 20.",
        "В Desmos: x + y = 40 и 12x + 7y = 380, пересечение (20, 20). Вопрос — про взрослых: 20.",
      ],
      "Пример 1 · система из текстовой задачи",
    ),
    example(
      spr({
        id: "c04-e2",
        skill: SY,
        difficulty: "hard",
        passage: "2x − 3y = 5\n4x − 6y = k",
        prompt: "In the given system of equations, k is a constant. For what value of k does the system have infinitely many solutions?",
        answer: "10",
        value: 10,
        explanation: "",
      }),
      [
        "Бесконечно много решений — уравнения совпадают целиком.",
        "Второе уравнение по x и y — это первое, умноженное на 2: 4x − 6y.",
        "Значит, и правая часть должна быть умножена на 2: k = 2 · 5 = 10.",
        "Если бы k было другим, наклоны совпали бы, а свободные члены нет — ни одного решения.",
      ],
      "Пример 2 · бесконечно много решений",
    ),
  ],
  remember: [
    "Система: подстановка, сложение или пересечение в Desmos.",
    "Равные наклоны: разные свободные члены — нет решений, всё пропорционально — бесконечно много.",
    "Maximum, at most → ≤. Умножил на минус — переверни знак.",
  ],
  practice: [
    spr({
      id: "c04-p01",
      skill: SY,
      difficulty: "easy",
      passage: "x + y = 10\nx − y = 4",
      prompt: "The solution to the given system of equations is (x, y). What is the value of x?",
      answer: "7",
      value: 7,
      explanation: "Складываем уравнения: 2x = 14, x = 7.",
    }),
    spr({
      id: "c04-p02",
      skill: SY,
      difficulty: "easy",
      passage: "y = 3x − 2\ny = x + 6",
      prompt: "The solution to the given system of equations is (x, y). What is the value of x?",
      answer: "4",
      value: 4,
      explanation: "Приравниваем: 3x − 2 = x + 6, 2x = 8, x = 4. В Desmos — пересечение прямых в точке (4, 10).",
    }),
    mcq({
      id: "c04-p03",
      skill: IN,
      difficulty: "easy",
      prompt:
        "A student wants to spend at most $60 on notebooks that cost $4 each and pens that cost $1.50 each. Which inequality represents this situation, where n is the number of notebooks and p is the number of pens?",
      choices: ["4n + 1.5p ≥ 60", "1.5n + 4p ≤ 60", "4n + 1.5p ≤ 60", "n + p ≤ 60"],
      answer: "C",
      explanation: "Тетради: 4n, ручки: 1.5p. «At most» — не больше: ≤ 60. Это C. B перепутал цены, A — не тот знак.",
    }),
    spr({
      id: "c04-p04",
      skill: SY,
      difficulty: "medium",
      passage: "3x + 2y = 16\nx − 2y = 0",
      prompt: "The solution to the given system of equations is (x, y). What is the value of x + y?",
      answer: "6",
      value: 6,
      explanation: "Складываем: 4x = 16, x = 4. Тогда 4 − 2y = 0, y = 2. Спрашивают x + y = 6.",
    }),
    mcq({
      id: "c04-p05",
      skill: SY,
      difficulty: "medium",
      passage: "y = 2x + 5\n4x − 2y = 6",
      prompt: "How many solutions does the given system of equations have?",
      choices: ["Zero", "Exactly one", "Exactly two", "Infinitely many"],
      answer: "A",
      explanation:
        "Из второго: 2y = 4x − 6, y = 2x − 3. Наклоны равны (2), свободные члены разные (5 и −3) — прямые параллельны, решений нет.",
    }),
    mcq({
      id: "c04-p06",
      skill: IN,
      difficulty: "medium",
      passage: "−3x + 7 > 19",
      prompt: "Which of the following values of x satisfies the given inequality?",
      choices: ["−4", "0", "4", "−6"],
      answer: "D",
      explanation: "−3x > 12. Делим на −3 и меняем знак: x < −4. Подходит только −6. Ловушка — −4: неравенство строгое.",
    }),
    spr({
      id: "c04-p07",
      skill: SY,
      difficulty: "medium",
      prompt:
        "A bakery sells muffins for $3 each and cookies for $2 each. On Monday, the bakery sold 50 of these items for a total of $128. How many muffins did the bakery sell on Monday?",
      answer: "28",
      value: 28,
      explanation: "m + c = 50 и 3m + 2c = 128. Подставим c = 50 − m: 3m + 100 − 2m = 128, m = 28.",
    }),
    spr({
      id: "c04-p08",
      skill: SY,
      difficulty: "hard",
      passage: "6x + ky = 9\n2x + 3y = 3",
      prompt: "In the given system of equations, k is a constant. For what value of k does the system have infinitely many solutions?",
      answer: "9",
      value: 9,
      explanation: "Умножим второе уравнение на 3: 6x + 9y = 9. Оно совпадает с первым при k = 9.",
    }),
    spr({
      id: "c04-p09",
      skill: SY,
      difficulty: "hard",
      passage: "ax + 4y = 7\n3x − 2y = 5",
      prompt: "In the given system of equations, a is a constant. For what value of a does the system have no solution?",
      answer: "-6",
      value: -6,
      explanation:
        "Наклоны: у первого −a/4, у второго 3/2. Равны при −a/4 = 3/2, то есть a = −6. Свободные члены 7/4 и −5/2 разные — прямые параллельны, решений нет.",
    }),
    spr({
      id: "c04-p10",
      skill: IN,
      difficulty: "hard",
      prompt:
        "A phone plan costs $20 per month plus $0.05 for each text message sent. Maria wants her monthly bill to be no more than $35. What is the maximum number of text messages Maria can send in a month?",
      answer: "300",
      value: 300,
      explanation: "20 + 0.05t ≤ 35, 0.05t ≤ 15, t ≤ 300. Максимум — 300 сообщений.",
    }),
  ],
};

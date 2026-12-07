import "server-only";
import type { Question } from "./types";

/**
 * Диагностический пробник SAT Math, модуль 1 (22 задания, 35 минут).
 *
 * Все задания ОРИГИНАЛЬНЫЕ — написаны для UniMax в формате цифрового SAT.
 * Материалы College Board и сторонних банков вопросов не используются.
 * Ответы проверены вычислением. Модуль только серверный.
 *
 * Вопросы без choices — с вписываемым ответом (student-produced response):
 * answer — как показать ответ в разборе, value — числовое значение для проверки.
 */

export const MATH_DIAGNOSTIC_ID = "math-diagnostic-1";
export const MATH_DIAGNOSTIC_MINUTES = 35;

export const mathDiagnostic: Question[] = [
  // ─── Лёгкие ────────────────────────────────────────────────────────────
  {
    id: "m1-01",
    section: "math",
    domain: "algebra",
    skill: "linear",
    difficulty: "easy",
    passages: [],
    prompt: "If 5x − 7 = 18, what is the value of x?",
    choices: ["2.2", "3", "5", "11"],
    answer: "C",
    explanation:
      "Переносим 7: 5x = 18 + 7 = 25, значит x = 5. Ответ 2,2 получится, если вычесть 7 вместо того, чтобы прибавить; 11 — если забыть разделить на 5 и вычесть 7.",
  },
  {
    id: "m1-02",
    section: "math",
    domain: "algebra",
    skill: "linear",
    difficulty: "easy",
    passages: [
      {
        text: "A phone plan charges a monthly fee of $12 plus $0.05 for each text message sent. Last month, Dana's total bill for this plan was $19.40.",
      },
    ],
    prompt: "How many text messages did Dana send last month?",
    answer: "148",
    value: 148,
    explanation:
      "Составляем уравнение: 12 + 0,05t = 19,40. Тогда 0,05t = 7,40 и t = 7,40 / 0,05 = 148 сообщений.",
  },
  {
    id: "m1-03",
    section: "math",
    domain: "data",
    skill: "probability",
    difficulty: "easy",
    passages: [{ text: "A bag contains 6 red marbles, 9 blue marbles, and 5 green marbles." }],
    prompt: "If one marble is selected at random from the bag, what is the probability that it is blue?",
    choices: ["<frac>9|20</frac>", "<frac>9|11</frac>", "<frac>1|3</frac>", "<frac>11|20</frac>"],
    answer: "A",
    explanation:
      "Всего шариков 6 + 9 + 5 = 20, синих 9. Вероятность = 9/20. Вариант 9/11 — это синие к НЕсиним, а 11/20 — вероятность вытащить НЕ синий шарик.",
  },
  {
    id: "m1-04",
    section: "math",
    domain: "advanced",
    skill: "expressions",
    difficulty: "easy",
    passages: [],
    prompt: "Which expression is equivalent to (2x + 3)(x − 4)?",
    choices: ["2x<sup>2</sup> + 5x − 12", "2x<sup>2</sup> − 11x − 12", "2x<sup>2</sup> − 12", "2x<sup>2</sup> − 5x − 12"],
    answer: "D",
    explanation:
      "Раскрываем скобки: 2x · x = 2x², 2x · (−4) = −8x, 3 · x = 3x, 3 · (−4) = −12. Складываем: 2x² − 8x + 3x − 12 = 2x² − 5x − 12.",
  },
  {
    id: "m1-05",
    section: "math",
    domain: "algebra",
    skill: "linear",
    difficulty: "easy",
    passages: [],
    figure: {
      kind: "plane",
      x: [-6, 6],
      y: [-6, 6],
      lines: [
        [
          [-2, 6],
          [6, -6],
        ],
      ],
      dots: [
        [0, 3],
        [2, 0],
      ],
      alt: "Прямая на координатной плоскости, проходящая через точки (0, 3) и (2, 0).",
    },
    prompt: "The graph of the linear function f is shown, where y = f(x). Which equation defines f?",
    choices: [
      "f(x) = <frac>3|2</frac>x + 3",
      "f(x) = −<frac>2|3</frac>x + 3",
      "f(x) = −<frac>3|2</frac>x + 3",
      "f(x) = −<frac>3|2</frac>x + 2",
    ],
    answer: "C",
    explanation:
      "Прямая пересекает ось y в точке (0, 3) — это свободный член. Наклон: от (0, 3) до (2, 0) y падает на 3, а x растёт на 2, значит slope = −3/2. Получаем f(x) = −3/2 x + 3. Ловушка B — перевёрнутая дробь (x и y перепутаны).",
  },
  {
    id: "m1-06",
    section: "math",
    domain: "geometry",
    skill: "area-volume",
    difficulty: "easy",
    passages: [],
    prompt: "A rectangle has a length of 12 centimeters and a perimeter of 40 centimeters. What is the area, in square centimeters, of the rectangle?",
    choices: ["48", "80", "96", "480"],
    answer: "C",
    explanation:
      "Периметр 2(12 + w) = 40, значит 12 + w = 20 и ширина w = 8. Площадь = 12 · 8 = 96. Ответ 480 — это 12 · 40 (периметр вместо ширины).",
  },

  // ─── Средние ───────────────────────────────────────────────────────────
  {
    id: "m1-07",
    section: "math",
    domain: "data",
    skill: "percent",
    difficulty: "medium",
    passages: [
      {
        text: "The price of a jacket was increased by 20%. Later, the new price was decreased by 20%.",
      },
    ],
    prompt: "The final price of the jacket is what percent of its original price?",
    choices: ["92%", "96%", "100%", "104%"],
    answer: "B",
    explanation:
      "Пусть исходная цена 100. После +20% — 120. После −20% от 120 — это 120 · 0,8 = 96. Итог 96% от исходной. Ловушка «100%»: проценты считаются от разных баз, поэтому не сокращаются.",
  },
  {
    id: "m1-08",
    section: "math",
    domain: "algebra",
    skill: "systems",
    difficulty: "medium",
    passages: [{ text: "x + y = 14\n3x − y = 10" }],
    prompt: "What is the value of y in the solution (x, y) to the given system of equations?",
    choices: ["2", "4", "6", "8"],
    answer: "D",
    explanation:
      "Складываем уравнения: 4x = 24, x = 6. Подставляем в первое: 6 + y = 14, y = 8. Ответ 6 — это x, а спрашивают y.",
  },
  {
    id: "m1-09",
    section: "math",
    domain: "advanced",
    skill: "quadratics",
    difficulty: "medium",
    passages: [{ text: "The function g is defined by g(x) = x<sup>2</sup> − 6x + 11." }],
    prompt: "What is the minimum value of g(x)?",
    answer: "2",
    value: 2,
    explanation:
      "Выделяем полный квадрат: x² − 6x + 11 = (x − 3)² + 2. Квадрат не меньше нуля, поэтому минимум достигается при x = 3 и равен 2. Можно и через вершину: x = −b/(2a) = 6/2 = 3, g(3) = 9 − 18 + 11 = 2.",
  },
  {
    id: "m1-10",
    section: "math",
    domain: "algebra",
    skill: "inequalities",
    difficulty: "medium",
    passages: [
      {
        text: "A delivery van can safely carry at most 1,200 kilograms, including the driver. The driver weighs 80 kilograms, and each box the van carries weighs 35 kilograms.",
      },
    ],
    prompt: "Which inequality represents the possible numbers of boxes, b, that the van can safely carry along with the driver?",
    choices: ["80 + 35b ≥ 1,200", "35 + 80b ≤ 1,200", "35b ≤ 1,200 + 80", "80 + 35b ≤ 1,200"],
    answer: "D",
    explanation:
      "Общий вес = водитель + коробки = 80 + 35b. «At most 1,200» значит «не больше», то есть ≤. Получаем 80 + 35b ≤ 1 200. В B перепутаны вес водителя и коробки, в A — знак неравенства.",
  },
  {
    id: "m1-11",
    section: "math",
    domain: "data",
    skill: "statistics",
    difficulty: "medium",
    passages: [
      {
        text: "The mean of a list of five numbers is 18. When a sixth number is added to the list, the mean of the six numbers is 20.",
      },
    ],
    prompt: "What is the sixth number?",
    answer: "30",
    value: 30,
    explanation:
      "Сумма пяти чисел = 5 · 18 = 90. Сумма шести = 6 · 20 = 120. Шестое число = 120 − 90 = 30.",
  },
  {
    id: "m1-12",
    section: "math",
    domain: "geometry",
    skill: "triangles",
    difficulty: "medium",
    passages: [{ text: "In right triangle PQR, angle Q is a right angle, PQ = 9, and QR = 12." }],
    figure: {
      kind: "shape",
      width: 320,
      height: 230,
      points: [
        [50, 30],
        [50, 190],
        [290, 190],
      ],
      labels: [
        { text: "P", at: [34, 30] },
        { text: "Q", at: [34, 208] },
        { text: "R", at: [304, 208] },
        { text: "9", at: [32, 116] },
        { text: "12", at: [170, 214] },
      ],
      rightAngle: 1,
      note: "Note: Figure not drawn to scale.",
      alt: "Прямоугольный треугольник PQR с прямым углом Q, катеты PQ = 9 и QR = 12.",
    },
    prompt: "What is the value of sin(R)?",
    choices: ["<frac>3|5</frac>", "<frac>3|4</frac>", "<frac>4|5</frac>", "<frac>4|3</frac>"],
    answer: "A",
    explanation:
      "Гипотенуза PR = √(9² + 12²) = √225 = 15. Синус угла R = противолежащий катет / гипотенуза = PQ / PR = 9/15 = 3/5. 4/5 — это косинус R, 3/4 — тангенс R.",
  },
  {
    id: "m1-13",
    section: "math",
    domain: "advanced",
    skill: "quadratics",
    difficulty: "medium",
    passages: [{ text: "x<sup>2</sup> − 2x − 15 = 0" }],
    prompt: "Which of the following is a solution to the given equation?",
    choices: ["−5", "−2", "3", "5"],
    answer: "D",
    explanation:
      "Раскладываем на множители: нужны два числа с произведением −15 и суммой −2 — это −5 и 3. Получаем (x − 5)(x + 3) = 0, корни x = 5 и x = −3. Среди вариантов есть только 5. Ловушки −5 и 3 — корни с перепутанными знаками.",
  },
  {
    id: "m1-14",
    section: "math",
    domain: "advanced",
    skill: "exponential",
    difficulty: "medium",
    passages: [
      {
        text: "The population of a town is currently 24,000. The population is expected to decrease by 3% each year.",
      },
    ],
    prompt: "Which function P models the expected population of the town t years from now?",
    choices: [
      "P(t) = 24,000(0.03)<sup>t</sup>",
      "P(t) = 24,000(1.03)<sup>t</sup>",
      "P(t) = 24,000(0.97)<sup>t</sup>",
      "P(t) = 24,000 − 0.03t",
    ],
    answer: "C",
    explanation:
      "Каждый год остаётся 100% − 3% = 97% от прошлогоднего населения, то есть умножаем на 0,97. За t лет: 24 000 · 0,97ᵗ. Вариант B — рост на 3%, A — остаётся только 3%, D — линейная модель, а уменьшение на процент — экспоненциальное.",
  },
  {
    id: "m1-15",
    section: "math",
    domain: "algebra",
    skill: "linear",
    difficulty: "medium",
    passages: [{ text: "Line ℓ in the xy-plane passes through the points (2, 7) and (6, 19)." }],
    prompt: "What is the y-coordinate of the y-intercept of line ℓ?",
    answer: "1",
    value: 1,
    explanation:
      "Наклон: (19 − 7) / (6 − 2) = 12 / 4 = 3. Уравнение y = 3x + b; подставляем (2, 7): 7 = 6 + b, b = 1. Значит, прямая пересекает ось y в точке (0, 1).",
  },
  {
    id: "m1-16",
    section: "math",
    domain: "data",
    skill: "probability",
    difficulty: "medium",
    passages: [{ text: "The table summarizes the results of a survey of 200 students about whether they play on a sports team." }],
    table: {
      title: "Survey Results",
      headers: ["", "Plays a sport", "Does not play a sport", "Total"],
      rows: [
        ["Grade 9", "48", "52", "100"],
        ["Grade 10", "72", "28", "100"],
        ["Total", "120", "80", "200"],
      ],
      note: "Данные вымышлены и составлены для этого задания.",
    },
    prompt: "If one of the students who plays a sport is selected at random, what is the probability that the student is in grade 10?",
    choices: ["<frac>3|5</frac>", "<frac>2|5</frac>", "<frac>9|25</frac>", "<frac>18|25</frac>"],
    answer: "A",
    explanation:
      "Выбираем только среди тех, кто занимается спортом: их 120. Из них 10-классников 72. Вероятность = 72/120 = 3/5. Ловушка 9/25 = 72/200 — деление на всех опрошенных, а не на спортсменов; 18/25 = 72/100 — деление на всех 10-классников.",
  },

  // ─── Сложные ───────────────────────────────────────────────────────────
  {
    id: "m1-17",
    section: "math",
    domain: "geometry",
    skill: "circles",
    difficulty: "hard",
    passages: [{ text: "x<sup>2</sup> + y<sup>2</sup> − 8x + 6y = 11" }],
    prompt: "The given equation defines a circle in the xy-plane. What is the radius of the circle?",
    answer: "6",
    value: 6,
    explanation:
      "Выделяем полные квадраты: (x² − 8x + 16) + (y² + 6y + 9) = 11 + 16 + 9, то есть (x − 4)² + (y + 3)² = 36. Радиус = √36 = 6. Частая ошибка — ответ √11: забыть добавить 16 и 9 в правую часть.",
  },
  {
    id: "m1-18",
    section: "math",
    domain: "advanced",
    skill: "functions",
    difficulty: "hard",
    passages: [
      {
        text: "The graph of the quadratic function f in the xy-plane is a parabola with vertex (3, −4). The graph passes through the point (5, 4).",
      },
    ],
    prompt: "What is the value of f(0)?",
    choices: ["5", "14", "18", "22"],
    answer: "B",
    explanation:
      "Вершинная форма: f(x) = a(x − 3)² − 4. Подставляем (5, 4): 4 = a · 4 − 4, значит a = 2. Тогда f(0) = 2 · 9 − 4 = 14. Ответ 5 получается при a = 1, 18 — если забыть −4.",
  },
  {
    id: "m1-19",
    section: "math",
    domain: "algebra",
    skill: "systems",
    difficulty: "hard",
    passages: [{ text: "3x + ky = 8\n6x + 10y = 5" }],
    prompt: "In the given system of equations, k is a constant. For what value of k does the system have no solution?",
    answer: "5",
    value: 5,
    explanation:
      "Система не имеет решений, когда прямые параллельны: коэффициенты при x и y пропорциональны, а свободные члены — нет. 6 = 2 · 3, значит и 10 = 2 · k, k = 5. Проверка: 2 · 8 = 16 ≠ 5, поэтому прямые не совпадают, а параллельны.",
  },
  {
    id: "m1-20",
    section: "math",
    domain: "advanced",
    skill: "expressions",
    difficulty: "hard",
    passages: [],
    prompt: "For x ≠ −2, which expression is equivalent to <frac>3x<sup>2</sup> + 5x − 2|x + 2</frac>?",
    choices: ["3x − 1", "3x + 1", "3x − 2", "x − 1"],
    answer: "A",
    explanation:
      "Раскладываем числитель: 3x² + 5x − 2 = (3x − 1)(x + 2). Проверка: 3x² + 6x − x − 2. Сокращаем на (x + 2) и получаем 3x − 1.",
  },
  {
    id: "m1-21",
    section: "math",
    domain: "geometry",
    skill: "area-volume",
    difficulty: "hard",
    passages: [{ text: "A right circular cylinder has a volume of 72π cubic inches and a height of 8 inches." }],
    prompt: "If the radius of the cylinder is doubled and the height stays the same, what is the volume, in cubic inches, of the new cylinder?",
    choices: ["144π", "288π", "576π", "1,152π"],
    answer: "B",
    explanation:
      "V = πr²h: 72π = πr² · 8, значит r² = 9 и r = 3. Новый радиус 6: V = π · 36 · 8 = 288π. Короче: радиус в квадрате, поэтому удвоение радиуса увеличивает объём в 4 раза — 72π · 4. Ловушка 144π — увеличить объём только вдвое.",
  },
  {
    id: "m1-22",
    section: "math",
    domain: "advanced",
    skill: "quadratics",
    difficulty: "hard",
    passages: [{ text: "2x<sup>2</sup> − 12x + c = 0" }],
    prompt: "In the given equation, c is a constant. If the equation has exactly one real solution, what is the value of c?",
    choices: ["6", "9", "12", "18"],
    answer: "D",
    explanation:
      "Одно решение — когда дискриминант равен нулю: b² − 4ac = (−12)² − 4 · 2 · c = 144 − 8c = 0, значит c = 18. Частая ошибка — забыть коэффициент a = 2: тогда 144 − 4c = 0 и c = 36, такого варианта нет.",
  },
];

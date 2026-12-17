import "server-only";
import { afterLesson, example, mcq, spr, type CourseStep } from "../build";

const AV = "area-volume" as const;
const TR = "triangles" as const;
const CI = "circles" as const;

export const step12: CourseStep = {
  id: "sat-12",
  course: "sat",
  n: 12,
  section: "math",
  title: "Геометрия и тригонометрия",
  lesson: "Урок 12 · среда, 27 января",
  opensAt: afterLesson("2027-01-27"),
  summary:
    "На уроке повторили площади и объёмы, углы и треугольники, подобие, синус-косинус-тангенс и окружности: длину дуги и уравнение окружности.",
  goals: [
    "Пользоваться справочными формулами SAT и не путать радиус с диаметром",
    "Решать задачи на подобие и прямоугольные треугольники",
    "Находить центр и радиус окружности по уравнению",
  ],
  minutes: 60,
  blocks: [
    { kind: "heading", text: "Формулы" },
    {
      kind: "text",
      text: "Справочный лист с формулами есть прямо на экзамене (кнопка Reference). Но искать его каждый раз долго — главное лучше знать наизусть.",
    },
    {
      kind: "table",
      headers: ["Что", "Формула"],
      rows: [
        ["Круг", "S = πr<sup>2</sup>, длина окружности C = 2πr"],
        ["Прямоугольник / треугольник", "S = lw / S = ½bh"],
        ["Коробка / цилиндр", "V = lwh / V = πr<sup>2</sup>h"],
        ["Шар / конус / пирамида", "V = <frac>4|3</frac>πr<sup>3</sup> / V = <frac>1|3</frac>πr<sup>2</sup>h / V = <frac>1|3</frac>lwh"],
        ["Пифагор", "a<sup>2</sup> + b<sup>2</sup> = c<sup>2</sup>"],
        ["Особые треугольники", "30°-60°-90°: x, x√3, 2x; 45°-45°-90°: x, x, x√2"],
        ["Углы", "Сумма углов треугольника 180°; полный круг 360° = 2π радиан"],
      ],
    },
    { kind: "heading", text: "Треугольники и углы" },
    {
      kind: "list",
      items: [
        "Вертикальные углы равны. Параллельные прямые и секущая: соответственные и накрест лежащие углы равны, односторонние в сумме 180°.",
        "<b>Подобные треугольники</b>: стороны относятся как k, площади — как k<sup>2</sup>. Признаки подобия: два равных угла (AA); две стороны пропорциональны и угол между ними равен (SAS); все три стороны пропорциональны (SSS).",
        "Частый случай: прямая, параллельная стороне треугольника, отсекает подобный треугольник — составь пропорцию из соответствующих сторон.",
        "<b>SOH-CAH-TOA</b>: sin = противолежащий / гипотенуза, cos = прилежащий / гипотенуза, tan = противолежащий / прилежащий.",
        "sin x° = cos(90° − x°). В Desmos проверь режим: градусы или радианы (значок гаечного ключа).",
      ],
    },
    { kind: "heading", text: "Окружности" },
    {
      kind: "list",
      items: [
        "Длина дуги = <frac>θ|360</frac> · 2πr, площадь сектора = <frac>θ|360</frac> · πr<sup>2</sup>.",
        "Уравнение: (x − h)<sup>2</sup> + (y − k)<sup>2</sup> = r<sup>2</sup>, центр (h, k), радиус r.",
        "Если уравнение раскрыто (x<sup>2</sup> + y<sup>2</sup> + 8x − 10y = 8) — выдели полные квадраты или просто построй в Desmos.",
      ],
    },
    {
      kind: "traps",
      items: [
        { name: "Радиус и диаметр", text: "Дан диаметр 10 — радиус 5. Формулы почти все через радиус." },
        { name: "Площади подобных", text: "Стороны больше в 2 раза — площадь больше в 4 раза, а не в 2." },
        { name: "Знак центра", text: "(x + 4)<sup>2</sup> → h = −4. Центр (−4, 5), а не (4, −5)." },
        { name: "Режим Desmos", text: "sin(30) в радианах — не 0.5. Проверь режим градусы/радианы." },
      ],
    },
    { kind: "heading", text: "Разберём на примерах" },
    example(
      spr({
        id: "c12-e1",
        skill: TR,
        difficulty: "medium",
        prompt:
          "Triangles ABC and DEF are similar, with side AB corresponding to side DE. The length of AB is 6, and the length of DE is 15. The area of triangle ABC is 20. What is the area of triangle DEF?",
        answer: "125",
        value: 125,
        explanation: "",
      }),
      [
        "Коэффициент подобия k = 15 / 6 = 2.5.",
        "Площади относятся как k<sup>2</sup> = 6.25.",
        "20 · 6.25 = 125. Ловушка: 20 · 2.5 = 50 — умножили на k, а не на k<sup>2</sup>.",
      ],
      "Пример 1 · площади подобных треугольников",
    ),
    example(
      spr({
        id: "c12-e2",
        skill: CI,
        difficulty: "hard",
        passage: "x<sup>2</sup> + y<sup>2</sup> − 6x + 4y = 12",
        prompt: "The graph of the given equation in the xy-plane is a circle. What is the radius of the circle?",
        answer: "5",
        value: 5,
        explanation: "",
      }),
      [
        "Группируем: (x<sup>2</sup> − 6x) + (y<sup>2</sup> + 4y) = 12.",
        "Дополняем до квадратов: добавим 9 и 4 к обеим частям: (x − 3)<sup>2</sup> + (y + 2)<sup>2</sup> = 25.",
        "r<sup>2</sup> = 25, r = 5. Центр (3, −2).",
        "В Desmos: введи уравнение как есть — увидишь окружность, по сетке видно радиус 5.",
      ],
      "Пример 2 · уравнение окружности",
    ),
  ],
  remember: [
    "Радиус ≠ диаметр. Площади подобных — через k<sup>2</sup>.",
    "SOH-CAH-TOA и sin x° = cos(90° − x°).",
    "(x − h)<sup>2</sup> + (y − k)<sup>2</sup> = r<sup>2</sup>: центр с обратными знаками из скобок.",
  ],
  practice: [
    spr({
      id: "c12-p01",
      skill: TR,
      difficulty: "easy",
      prompt: "The legs of a right triangle have lengths 6 and 8. What is the length of the hypotenuse?",
      answer: "10",
      value: 10,
      explanation: "6<sup>2</sup> + 8<sup>2</sup> = 36 + 64 = 100, гипотенуза √100 = 10.",
    }),
    spr({
      id: "c12-p02",
      skill: TR,
      difficulty: "easy",
      prompt: "In a triangle, two of the angles measure 48° and 67°. What is the measure, in degrees, of the third angle?",
      answer: "65",
      value: 65,
      explanation: "180 − 48 − 67 = 65.",
    }),
    spr({
      id: "c12-p03",
      skill: AV,
      difficulty: "easy",
      prompt: "A rectangle has a length of 12 centimeters and an area of 84 square centimeters. What is the perimeter of the rectangle, in centimeters?",
      answer: "38",
      value: 38,
      explanation: "Ширина 84 / 12 = 7. Периметр 2 · (12 + 7) = 38.",
    }),
    spr({
      id: "c12-p04",
      skill: AV,
      difficulty: "medium",
      prompt:
        "A right circular cylinder has a radius of 3 inches and a height of 10 inches. The volume of the cylinder is kπ cubic inches. What is the value of k?",
      answer: "90",
      value: 90,
      explanation: "V = πr<sup>2</sup>h = π · 9 · 10 = 90π, k = 90.",
    }),
    mcq({
      id: "c12-p05",
      skill: TR,
      difficulty: "medium",
      figure: {
        kind: "shape",
        width: 260,
        height: 180,
        points: [
          [40, 150],
          [40, 30],
          [220, 150],
        ],
        labels: [
          { text: "C", at: [24, 166] },
          { text: "A", at: [24, 28] },
          { text: "B", at: [228, 166] },
          { text: "5", at: [22, 94] },
          { text: "12", at: [124, 170] },
          { text: "13", at: [140, 80] },
        ],
        rightAngle: 0,
        note: "Note: Figure not drawn to scale.",
        alt: "Прямоугольный треугольник ABC с прямым углом C; AC = 5, BC = 12, AB = 13.",
      },
      prompt: "In right triangle ABC shown, angle C is a right angle. What is the value of sin A?",
      choices: ["<frac>5|13</frac>", "<frac>5|12</frac>", "<frac>12|5</frac>", "<frac>12|13</frac>"],
      answer: "D",
      explanation: "Против угла A лежит BC = 12, гипотенуза AB = 13: sin A = 12/13. 5/13 — это cos A.",
    }),
    spr({
      id: "c12-p06",
      skill: TR,
      difficulty: "medium",
      prompt: "In a right triangle, sin(x°) = cos(25°), where 0 < x < 90. What is the value of x?",
      answer: "65",
      value: 65,
      explanation: "sin x° = cos(90° − x°), значит 90 − x = 25 и x = 65. Острые углы прямоугольного треугольника в сумме 90°.",
    }),
    mcq({
      id: "c12-p07",
      skill: CI,
      difficulty: "medium",
      passage: "(x − 2)<sup>2</sup> + (y + 5)<sup>2</sup> = 49",
      prompt: "The graph of the given equation in the xy-plane is a circle. What are the coordinates of the center of the circle?",
      choices: ["(−2, 5)", "(2, −5)", "(2, 5)", "(−2, −5)"],
      answer: "B",
      explanation: "(x − h)<sup>2</sup> + (y − k)<sup>2</sup>: h = 2, а y + 5 = y − (−5), значит k = −5. Центр (2, −5), радиус 7.",
    }),
    spr({
      id: "c12-p08",
      skill: CI,
      difficulty: "hard",
      prompt:
        "A circle has a radius of 9 centimeters. An arc of the circle is intercepted by a central angle of 80°. The length of the arc is kπ centimeters. What is the value of k?",
      answer: "4",
      value: 4,
      explanation: "Длина дуги = 80/360 · 2π · 9 = (2/9) · 18π = 4π, k = 4.",
    }),
    spr({
      id: "c12-p09",
      skill: CI,
      difficulty: "hard",
      passage: "x<sup>2</sup> + y<sup>2</sup> + 8x − 10y = 8",
      prompt: "The graph of the given equation in the xy-plane is a circle. What is the radius of the circle?",
      answer: "7",
      value: 7,
      explanation: "(x + 4)<sup>2</sup> − 16 + (y − 5)<sup>2</sup> − 25 = 8 → (x + 4)<sup>2</sup> + (y − 5)<sup>2</sup> = 49. Радиус 7.",
    }),
    spr({
      id: "c12-p10",
      skill: AV,
      difficulty: "hard",
      prompt:
        "An open box with no lid is shaped like a cube. Each edge of the box is 6 inches long. What is the total exterior surface area of the box, in square inches?",
      answer: "180",
      value: 180,
      explanation: "У куба 6 граней по 6<sup>2</sup> = 36, но крышки нет — граней 5: 5 · 36 = 180. Ловушка — 216.",
    }),
  ],
};

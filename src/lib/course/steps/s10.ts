import "server-only";
import { afterLesson, example, mcq, spr, type CourseStep } from "../build";

const PC = "percent" as const;
const ST = "statistics" as const;
const PR = "probability" as const;

export const step10: CourseStep = {
  id: "sat-10",
  course: "sat",
  n: 10,
  section: "math",
  title: "Проценты, статистика и вероятность",
  lesson: "Урок 10 · пятница, 22 января",
  opensAt: afterLesson("2027-01-22"),
  summary:
    "На уроке разбирали проценты и пропорции, перевод единиц, среднее и медиану, погрешность выборки и вероятность по таблице.",
  goals: [
    "Считать проценты через множитель: рост, скидка, несколько изменений подряд",
    "Понимать, как выброс влияет на среднее и медиану",
    "Находить вероятность по таблице, в том числе «при условии»",
  ],
  minutes: 55,
  blocks: [
    { kind: "heading", text: "Проценты и пропорции" },
    {
      kind: "list",
      items: [
        "p% от числа = число · p/100. В Desmos можно писать прямо: 30% · 250.",
        "Увеличить на p% — умножить на (1 + p/100), уменьшить — на (1 − p/100).",
        "Несколько изменений подряд перемножаются: +20%, потом −20% = · 1.2 · 0.8 = · 0.96, то есть −4%, а не 0.",
        "Процент изменения = (новое − старое) / старое · 100%. Делим на <b>старое</b>.",
        "Пропорция: 3 чашки муки на 2 чашки сахара → 3/2 = 12/x. Единицы: умножай на дроби так, чтобы ненужные сокращались.",
      ],
    },
    { kind: "heading", text: "Статистика" },
    {
      kind: "table",
      headers: ["Понятие", "Что важно"],
      rows: [
        ["Среднее (mean)", "Сумма / количество. Сильно реагирует на выбросы. В Desmos — mean(…)"],
        ["Медиана (median)", "Середина упорядоченного списка; при чётном числе — среднее двух средних. Почти не реагирует на выбросы"],
        ["Размах (range)", "Наибольшее − наименьшее"],
        ["Стандартное отклонение", "Насколько данные разбросаны вокруг среднего. Считать на SAT почти не нужно — нужно сравнивать: где разброс больше"],
        ["Погрешность (margin of error)", "Оценка ± погрешность: 62% ± 4% → правдоподобно от 58% до 66% для всей совокупности"],
      ],
    },
    {
      kind: "list",
      items: [
        "Вывод по выборке можно переносить только на ту совокупность, из которой выборку брали <b>случайно</b>.",
        "Больше выборка — меньше погрешность.",
      ],
    },
    { kind: "heading", text: "Вероятность" },
    {
      kind: "list",
      items: [
        "Вероятность = подходящие случаи / все случаи.",
        "«Если выбранный ученик из клуба» (given) — знаменатель только те, кто в клубе, а не все ученики.",
      ],
    },
    {
      kind: "traps",
      items: [
        { name: "Не та база", text: "Процент изменения считается от старого значения, а не от нового." },
        { name: "+10% и +10% ≠ +20%", text: "Это 1.1 · 1.1 = 1.21, то есть +21%." },
        { name: "Не тот знаменатель", text: "«Given» в вопросе — делим на строку или столбец, а не на итог всей таблицы." },
        { name: "Погрешность = точное значение", text: "62% ± 4% не значит «ровно 62%». Это диапазон, а не точное значение." },
      ],
    },
    { kind: "heading", text: "Разберём на примерах" },
    example(
      spr({
        id: "c10-e1",
        skill: PC,
        difficulty: "medium",
        prompt:
          "The price of a jacket was $80. The price was increased by 25%, and then the new price was decreased by 20%. What is the final price of the jacket, in dollars?",
        answer: "80",
        value: 80,
        explanation: "",
      }),
      [
        "Увеличение на 25%: умножить на 1.25. Уменьшение на 20%: умножить на 0.8.",
        "80 · 1.25 · 0.8 = 80 · 1 = 80.",
        "Ловушка: «+25% и −20% = +5%» → 84. Изменения перемножаются, а не складываются.",
      ],
      "Пример 1 · два изменения подряд",
    ),
    example(
      spr({
        id: "c10-e2",
        skill: PR,
        difficulty: "medium",
        table: {
          title: "Students by Grade and Club Membership",
          headers: ["", "In a club", "Not in a club", "Total"],
          rows: [
            ["Grade 10", "18", "42", "60"],
            ["Grade 11", "27", "33", "60"],
            ["Total", "45", "75", "120"],
          ],
        },
        prompt:
          "A student will be selected at random from the students who are in a club. What is the probability that the selected student is in grade 11? (Express your answer as a fraction or decimal.)",
        answer: "3/5",
        value: 0.6,
        explanation: "",
      }),
      [
        "«From the students who are in a club» — знаменатель только столбец «In a club»: 45.",
        "Из них в 11 классе — 27.",
        "27 / 45 = 3/5 = 0.6. Ловушка: 27/120 — деление на всех учеников.",
      ],
      "Пример 2 · вероятность при условии",
    ),
  ],
  remember: [
    "Проценты — через множители: 1 + p/100 или 1 − p/100, подряд — перемножать.",
    "Выброс сильно двигает среднее, медиану — почти нет.",
    "«Given» — знаменатель только та группа, из которой выбирают.",
  ],
  practice: [
    spr({
      id: "c10-p01",
      skill: PC,
      difficulty: "easy",
      prompt: "What is 30% of 250?",
      answer: "75",
      value: 75,
      explanation: "250 · 0.3 = 75.",
    }),
    spr({
      id: "c10-p02",
      skill: ST,
      difficulty: "easy",
      passage: "3, 7, 8, 10, 12",
      prompt: "What is the mean of the data set shown?",
      answer: "8",
      value: 8,
      explanation: "Сумма 3 + 7 + 8 + 10 + 12 = 40, чисел 5: 40 / 5 = 8.",
    }),
    spr({
      id: "c10-p03",
      skill: PC,
      difficulty: "easy",
      prompt:
        "A recipe uses 3 cups of flour for every 2 cups of sugar. How many cups of sugar are needed if 12 cups of flour are used?",
      answer: "8",
      value: 8,
      explanation: "3/2 = 12/x, x = 8. Или: муки в 4 раза больше, значит и сахара в 4 раза больше: 2 · 4 = 8.",
    }),
    spr({
      id: "c10-p04",
      skill: PC,
      difficulty: "medium",
      prompt: "After a 25% discount, the price of a pair of headphones is $60. What was the original price, in dollars?",
      answer: "80",
      value: 80,
      explanation: "После скидки 25% остаётся 75%: 0.75x = 60, x = 80. Ловушка — 60 · 1.25 = 75.",
    }),
    spr({
      id: "c10-p05",
      skill: ST,
      difficulty: "medium",
      passage: "4, 9, 2, 15, 6, 11",
      prompt: "What is the median of the data set shown?",
      answer: "7.5",
      value: 7.5,
      explanation: "Упорядочим: 2, 4, 6, 9, 11, 15. Чисел чётное количество — медиана = (6 + 9) / 2 = 7.5.",
    }),
    spr({
      id: "c10-p06",
      skill: PR,
      difficulty: "medium",
      table: {
        title: "Survey of Residents",
        headers: ["", "Prefer bus", "Prefer train", "Total"],
        rows: [
          ["Under 30", "24", "56", "80"],
          ["30 or older", "36", "84", "120"],
          ["Total", "60", "140", "200"],
        ],
      },
      prompt:
        "A resident will be selected at random from those who prefer the train. What is the probability that the selected resident is under 30? (Express your answer as a fraction or decimal.)",
      answer: "2/5",
      value: 0.4,
      explanation: "Знаменатель — те, кто предпочитает поезд: 140. Из них младше 30 — 56. 56 / 140 = 2/5 = 0.4.",
    }),
    mcq({
      id: "c10-p07",
      skill: ST,
      difficulty: "medium",
      passage: "12, 14, 15, 15, 16",
      prompt: "The value 40 is added to the data set shown. Which statement about the new data set is true?",
      choices: [
        "The mean and the median both stay the same.",
        "The mean stays the same, and the median increases.",
        "The mean increases, and the median stays the same.",
        "The mean decreases, and the median increases.",
      ],
      answer: "C",
      explanation:
        "Было: среднее 72 / 5 = 14.4, медиана 15. Стало: 12, 14, 15, 15, 16, 40 — среднее 112 / 6 ≈ 18.7, медиана (15 + 15) / 2 = 15. Выброс поднял среднее, медиана та же.",
    }),
    spr({
      id: "c10-p08",
      skill: PC,
      difficulty: "hard",
      prompt: "A car travels at a constant speed of 54 kilometers per hour. What is the car's speed in meters per second?",
      answer: "15",
      value: 15,
      explanation: "54 км/ч = 54 000 м за 3600 с: 54 000 / 3600 = 15 м/с.",
    }),
    mcq({
      id: "c10-p09",
      skill: ST,
      difficulty: "hard",
      prompt:
        "A random sample of 400 residents of a town was surveyed, and 62% of those surveyed said they support building a new library. The margin of error for this estimate is 4%. Which conclusion is most appropriate?",
      choices: [
        "Exactly 62% of the residents of the town support building a new library.",
        "It is plausible that between 58% and 66% of all residents of the town support building a new library.",
        "Between 58% and 66% of residents in neighboring towns support building a new library.",
        "Exactly 248 residents of the town support building a new library.",
      ],
      answer: "B",
      explanation:
        "62% ± 4% — правдоподобный диапазон 58–66% для всех жителей города, откуда брали случайную выборку (B). A и D — «ровно», C — другие города, на них вывод не переносится.",
    }),
    spr({
      id: "c10-p10",
      skill: PC,
      difficulty: "hard",
      prompt:
        "The price of a stock increased by 20% on Monday and then decreased by 20% on Tuesday. The price at the end of Tuesday was what percent less than the price at the start of Monday?",
      answer: "4",
      value: 4,
      explanation: "1.2 · 0.8 = 0.96 — цена составляет 96% исходной, то есть на 4% меньше. Ловушка — ответ 0.",
    }),
  ],
};

import "server-only";
import { mcq } from "@/lib/course/build";
import type { Question } from "@/lib/sat/types";
import type { TopicId } from "../topics";

/**
 * Задачи Math, написанные вручную: рассуждения про исследования и выводы
 * (Inference from Sample Statistics, Evaluating Statistical Claims). Генератором их делать нельзя —
 * менялись бы только числа, а смысл ловушки остался бы тем же. id — `m-<тема>-NNN`, не менять.
 */
export const MATH_WRITTEN: { topic: TopicId; q: Question }[] = [
  {
    topic: "stat-claims",
    q: mcq({
      id: "m-stat-claims-001",
      skill: "statistics",
      difficulty: "medium",
      passage:
        "A researcher selected 300 adults at random from a city and recorded how many cups of coffee each person drinks per day and how many hours each person sleeps per night. People who drank more coffee tended to sleep fewer hours.",
      prompt: "Which conclusion is best supported by the study?",
      choices: [
        "Drinking more coffee causes adults in the city to sleep fewer hours.",
        "Among adults in the city, drinking more coffee is associated with sleeping fewer hours.",
        "Sleeping fewer hours causes adults everywhere to drink more coffee.",
        "Among all adults in the country, drinking coffee has no effect on sleep.",
      ],
      answer: "B",
      explanation:
        "Это наблюдение, а не эксперимент: людей не распределяли случайно пить больше или меньше кофе. Поэтому можно говорить только о связи, не о причине (A и C неверны). Выборка из одного города — переносить вывод на всю страну нельзя (D). Верно B: связь, и только для взрослых этого города.",
    }),
  },
  {
    topic: "stat-claims",
    q: mcq({
      id: "m-stat-claims-002",
      skill: "statistics",
      difficulty: "hard",
      passage:
        "A company recruited 200 volunteers and randomly assigned half of them to use a new typing app for six weeks and the other half to use no app. At the end of the study, the group that used the app had a significantly higher average typing speed.",
      prompt: "Which conclusion is best supported by the study?",
      choices: [
        "The app will increase the typing speed of any person who uses it.",
        "Using the app likely causes an increase in typing speed for people similar to the volunteers.",
        "The app causes an increase in typing speed for all adults in the country.",
        "There is an association between using the app and typing speed, but no conclusion about cause can be made.",
      ],
      answer: "B",
      explanation:
        "Участников распределили по группам случайно — это эксперимент, значит можно говорить о причине. Но выбирали не случайных людей, а добровольцев, поэтому вывод — только для людей, похожих на них (B). A и C обобщают на всех. D занижает: при случайном распределении о причине говорить можно.",
    }),
  },
  {
    topic: "stat-claims",
    q: mcq({
      id: "m-stat-claims-003",
      skill: "statistics",
      difficulty: "medium",
      passage:
        "To estimate how many students at a school want a longer lunch break, the student council surveyed the first 60 students who arrived at the school's sports club meeting. Of those surveyed, 48 wanted a longer lunch break.",
      prompt: "Which of the following is the most important reason the survey results may not represent all students at the school?",
      choices: [
        "The sample was not selected at random from all students at the school.",
        "The sample size of 60 students is too large.",
        "Some students may not have an opinion about lunch breaks.",
        "The survey asked about lunch breaks rather than class schedules.",
      ],
      answer: "A",
      explanation:
        "Опросили не случайных учеников, а первых пришедших на собрание спортивного клуба. Это особая группа, их мнение может отличаться от остальных. Поэтому результат нельзя переносить на всю школу (A). Размер выборки здесь не главная проблема.",
    }),
  },
  {
    topic: "stat-claims",
    q: mcq({
      id: "m-stat-claims-004",
      skill: "statistics",
      difficulty: "hard",
      passage:
        "A random sample of 500 households in a state found that households with a garden spent less on groceries, on average, than households without a garden.",
      prompt: "Which statement must be true based on this information?",
      choices: [
        "Planting a garden will lower a household's grocery spending.",
        "Every household in the state with a garden spends less on groceries than every household without one.",
        "In the state, having a garden is associated with lower average grocery spending.",
        "Households without a garden should start one to save money.",
      ],
      answer: "C",
      explanation:
        "Выборка случайная — вывод можно перенести на штат, но только как связь, не как причину: эксперимента не было (A и D неверны). «В среднем меньше» не значит, что каждая такая семья тратит меньше каждой другой (B). Верно C.",
    }),
  },
  {
    topic: "sample-inference",
    q: mcq({
      id: "m-sample-inference-001",
      skill: "statistics",
      difficulty: "hard",
      passage:
        "Based on a random sample of 900 adults in a country, researchers estimated that 41% of adults in the country read the news daily, with a margin of error of 3 percentage points.",
      prompt: "Which of the following is the most appropriate conclusion?",
      choices: [
        "Exactly 41% of adults in the country read the news daily.",
        "It is plausible that between 38% and 44% of adults in the country read the news daily.",
        "Between 38% and 44% of the adults in the sample read the news daily.",
        "If the sample had been larger, the estimate would definitely have been 41%.",
      ],
      answer: "B",
      explanation:
        "Погрешность задаёт правдоподобный интервал для всей совокупности: 41 ± 3, то есть 38–44% (B). «Ровно 41%» (A) игнорирует погрешность. В выборке доля известна точно — 41%, интервал относится не к ней (C). Большая выборка уменьшает погрешность, но ничего не гарантирует (D).",
    }),
  },
  {
    topic: "sample-inference",
    q: mcq({
      id: "m-sample-inference-002",
      skill: "statistics",
      difficulty: "medium",
      passage:
        "A biologist randomly selected 120 fish from a large lake and found that 18 of them had a certain parasite. The biologist used the result to estimate the proportion of all fish in the lake that have the parasite.",
      prompt: "Which change to the study would most likely produce a more precise estimate?",
      choices: [
        "Selecting the 120 fish only from the shallowest part of the lake",
        "Randomly selecting 600 fish from the lake instead of 120",
        "Selecting only fish that appear to be sick",
        "Reporting the estimate as a whole number instead of a percentage",
      ],
      answer: "B",
      explanation:
        "Точнее оценку делает бóльшая случайная выборка: погрешность уменьшается (B). Выбор только из одной части озера или только больных рыб (A, C) делает выборку неслучайной — оценка станет смещённой. Форма записи ответа на точность не влияет (D).",
    }),
  },
];

import "server-only";
import { afterLesson, example, mcq, PROMPTS, type CourseStep } from "../build";

const F = "form" as const;
const P = PROMPTS.conventions;

export const step03: CourseStep = {
  id: "sat-03",
  course: "sat",
  n: 3,
  section: "rw",
  title: "Form, Structure, and Sense: согласование, местоимения, обороты",
  lesson: "Урок 3 · среда, 6 января",
  opensAt: afterLesson("2027-01-06"),
  summary:
    "На уроке разбирали вопросы Form, Structure, and Sense: согласование подлежащего и глагола, местоимения (число и падеж), модификаторы и висячие обороты, главный глагол и формы на -ing/to, времена и апостроф.",
  goals: [
    "Находить настоящее подлежащее и согласовывать с ним глагол",
    "Выбирать местоимение по числу и падежу",
    "Проверять оборот в начале предложения (модификатор) и апостроф",
  ],
  minutes: 50,
  blocks: [
    { kind: "heading", text: "Сначала — что меняется в вариантах" },
    {
      kind: "table",
      headers: ["В вариантах меняется", "Что проверять"],
      rows: [
        ["Число глагола: is / are, includes / include", "Согласование с подлежащим"],
        ["Форма: includes / including / to include", "Есть ли уже главный глагол"],
        ["Время: walked / walk / will walk / had walked", "Метки времени и соседние глаголы"],
        ["Начало фразы после оборота с запятой", "Висячий оборот"],
        ["it / they / its / their, I / me, who / whom", "Местоимение: к какому слову относится (число) и какую роль играет (падеж)"],
        ["student's / students' / students", "Апостроф: один владелец или несколько"],
      ],
    },
    { kind: "heading", text: "Правила" },
    {
      kind: "list",
      items: [
        "<b>Согласование.</b> Найди настоящее подлежащее: пропусти «of …», «which …» и всё, что между запятыми. Проверь глагол подстановкой: he includes, they include.",
        "<b>Главный глагол.</b> В каждом независимом предложении он ровно один. Уже есть — на месте пропуска нужен оборот: «…patented dozens of devices, <b>including</b>…». Нет — нужен обычный глагол.",
        "<b>Время.</b> «In 1969» — прошедшее. «By the time … reopened» — то, что случилось раньше, ставится в had + 3-я форма.",
        "<b>Модификатор (висячий оборот).</b> «Raised on a farm, …» — после запятой должен стоять тот, кого описывает оборот: человек, а не «интерес» и не «ферма».",
        "<b>Местоимения: число.</b> Найди, к какому слову относится: poems → they, library → its, each of the students → his or her. <b>its / their</b> — принадлежность, <b>it's / they're</b> — it is / they are.",
        "<b>Местоимения: падеж.</b> Подлежащее — I, he, she, we, they, who; дополнение и после предлога — me, him, her, us, them, whom. Проверка: убери второго человека — «between you and <b>me</b>», «She and <b>I</b> presented».",
        "<b>Апостроф.</b> student's — один владелец, students' — несколько, students — просто множественное число без владения.",
      ],
    },
    {
      kind: "tip",
      title: "Быстрая проверка «лишний вариант»",
      text: "Если три варианта одного числа, а один другого, — часто верен «лишний». Но это только подсказка: всегда подтверждай правилом.",
    },
    {
      kind: "traps",
      items: [
        { name: "Подлежащее рядом с глаголом", text: "«The collection of rare <b>maps</b> include…» — подлежащее collection, а не maps." },
        { name: "Два главных глагола", text: "«…patented many devices, included a turn signal» — нужен оборот including." },
        { name: "Оборот описывает не того", text: "«Raised on a farm, the engineer's interest began…» — на ферме вырос инженер, а не интерес." },
        { name: "its ↔ it's", text: "Принадлежность — без апострофа: its windows, their poems." },
      ],
    },
    { kind: "heading", text: "Разберём на примерах" },
    example(
      mcq({
        id: "c03-e1",
        skill: F,
        difficulty: "medium",
        passage:
          "The results of the survey, which was conducted in twelve cities, ______ that most residents favor expanding public transit.",
        prompt: P,
        choices: ["suggests", "has suggested", "suggest", "is suggesting"],
        answer: "C",
        explanation: "",
      }),
      [
        "В вариантах меняется число глагола — это согласование.",
        "Пропускаем «of the survey» и уточнение между запятыми. Подлежащее — results (множественное).",
        "They suggest — подходит C. Остальные варианты — единственного числа (he suggests, he has suggested, he is suggesting).",
        "Подсказка «лишний вариант» тоже указывает на C: он один во множественном числе.",
      ],
      "Пример 1 · согласование",
    ),
    example(
      mcq({
        id: "c03-e2",
        skill: F,
        difficulty: "medium",
        passage: "Raised on a farm in rural Kenya, ______",
        prompt: P,
        choices: [
          "the engineer's interest in irrigation began early.",
          "irrigation became the engineer's lifelong interest.",
          "an early interest in irrigation systems was developed by Wanjiru Kamau.",
          "Wanjiru Kamau developed an early interest in irrigation systems.",
        ],
        answer: "D",
        explanation: "",
      }),
      [
        "Предложение начинается с оборота — проверяем, кого он описывает.",
        "Кто вырос на ферме? Человек — Wanjiru Kamau. Значит, сразу после запятой должно стоять её имя.",
        "A — интерес «вырос на ферме», B — орошение, C — снова интерес. Подходит только D.",
      ],
      "Пример 2 · висячий оборот",
    ),
  ],
  remember: [
    "Смотри, что меняется в вариантах, — это и есть правило, которое проверяют.",
    "Подлежащее ищи без «of …» и без вставок между запятыми.",
    "Один главный глагол на предложение. Оборот в начале — описываемое слово сразу после запятой.",
  ],
  practice: [
    mcq({
      id: "c03-p01",
      skill: F,
      difficulty: "easy",
      passage: "The collection of rare maps in the university library ______ more than five hundred items.",
      prompt: P,
      choices: ["include", "includes", "are including", "have included"],
      answer: "B",
      explanation: "Подлежащее — collection (единственное число), maps — часть «of …». It includes — B. Остальные варианты — множественного числа.",
    }),
    mcq({
      id: "c03-p02",
      skill: F,
      difficulty: "easy",
      passage: "In July 1969, astronauts Neil Armstrong and Buzz Aldrin ______ on the Moon for the first time.",
      prompt: P,
      choices: ["walk", "will walk", "are walking", "walked"],
      answer: "D",
      explanation: "Метка времени «In July 1969» — прошедшее событие: walked (D).",
    }),
    mcq({
      id: "c03-p03",
      skill: F,
      difficulty: "medium",
      passage:
        "Between 1907 and 1946, inventor Rosa Lind patented dozens of household devices, ______ an early electric dishwasher and a folding stepladder.",
      prompt: P,
      choices: ["including", "she included", "included", "these included"],
      answer: "A",
      explanation:
        "Главный глагол уже есть — patented. На месте пропуска нужен оборот: «including…» (A). C даёт второй главный глагол, B и D — второе независимое предложение через запятую.",
    }),
    mcq({
      id: "c03-p04",
      skill: F,
      difficulty: "medium",
      passage: "The new city library has been widely praised for ______ large windows, which fill the reading rooms with natural light.",
      prompt: P,
      choices: ["it's", "its", "their", "they're"],
      answer: "B",
      explanation: "Окна принадлежат библиотеке (одна) — its, без апострофа (B). It's = it is, their — множественное число.",
    }),
    mcq({
      id: "c03-p05",
      skill: F,
      difficulty: "medium",
      passage:
        "For the past decade, a group of local volunteers has worked to restore the wetland near the town. The ______ efforts have brought back dozens of bird species.",
      prompt: P,
      choices: ["volunteer's", "volunteers", "volunteers'", "volunteers's"],
      answer: "C",
      explanation: "Усилия принадлежат волонтёрам — их много: volunteers' (C). Volunteer's — один волонтёр, volunteers — без владения.",
    }),
    mcq({
      id: "c03-p06",
      skill: F,
      difficulty: "medium",
      passage:
        "Trained as a chemist before she turned to painting, ______",
      prompt: P,
      choices: [
        "Lucia Ferrante mixed her own pigments from minerals she collected.",
        "the pigments Lucia Ferrante used were mixed from minerals she collected.",
        "Lucia Ferrante's pigments were mixed from minerals she collected.",
        "minerals she collected were mixed into Lucia Ferrante's pigments.",
      ],
      answer: "A",
      explanation:
        "Химиком была Лючия, а не пигменты и не минералы. После запятой должно стоять её имя как подлежащее — A. В C подлежащее — pigments («Lucia Ferrante's pigments»), а не она.",
    }),
    mcq({
      id: "c03-p07",
      skill: F,
      difficulty: "medium",
      passage: "Each of the twelve paintings in the exhibition ______ a different season on the artist's family farm.",
      prompt: P,
      choices: ["depicts", "depict", "are depicting", "have depicted"],
      answer: "A",
      explanation: "Подлежащее — each (каждая, единственное число), paintings — часть «of …». Each depicts — A.",
    }),
    mcq({
      id: "c03-p08",
      skill: F,
      difficulty: "hard",
      passage:
        "By the time the city museum reopened in 2021 after a long renovation, its curators ______ more than three hundred damaged artifacts.",
      prompt: P,
      choices: ["restore", "are restoring", "had restored", "will restore"],
      answer: "C",
      explanation: "«By the time … reopened» — реставрация закончилась раньше другого прошедшего события. Нужно had restored (C).",
    }),
    mcq({
      id: "c03-p09",
      skill: F,
      difficulty: "hard",
      passage:
        "The ancient city of Petra, carved directly into rose-colored sandstone cliffs in what is now Jordan, ______ thousands of visitors each year.",
      prompt: P,
      choices: ["attracting", "to attract", "having attracted", "attracts"],
      answer: "D",
      explanation:
        "Подлежащее — Petra, вставка между запятыми — уточнение. Главного глагола пока нет, значит нужен обычный глагол: attracts (D). Формы на -ing и с to не могут быть главным глаголом.",
    }),
    mcq({
      id: "c03-p10",
      skill: F,
      difficulty: "hard",
      passage:
        "The poems in Lin Wei's new collection offer readers an unusual experience. Printed on cards that can be shuffled, ______ can be read in dozens of different orders.",
      prompt: P,
      choices: ["it", "this", "they", "she"],
      answer: "C",
      explanation: "Напечатаны на карточках и читаются в разном порядке стихи — poems, множественное число: they (C).",
    }),
  ],
};

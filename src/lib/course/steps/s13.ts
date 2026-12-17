import "server-only";
import { afterLesson, example, mcq, PROMPTS, type CourseStep } from "../build";

const D = "evidence-data" as const;
const I = "inference" as const;
const DATA_PROMPT = "Which choice most effectively uses data from the table to support the researchers' claim?";

export const step13: CourseStep = {
  id: "sat-13",
  course: "sat",
  n: 13,
  section: "rw",
  title: "Command of Evidence: графики и таблицы, Inferences, стратегия времени",
  lesson: "Урок 13 · пятница, 29 января",
  opensAt: afterLesson("2027-01-29"),
  summary:
    "На уроке разбирали вопросы с таблицами и графиками (Command of Evidence: Quantitative), вопросы на логическое завершение текста (Inferences) — только с опорой на текст — и распределение времени на модуль: начинаем с Writing.",
  goals: [
    "Начинать вопрос с данными с утверждения, а не с таблицы",
    "Делать вывод только из текста, ничего не додумывая",
    "Распределять время на модуль: сначала Writing, потом чтение",
  ],
  minutes: 60,
  blocks: [
    { kind: "heading", text: "Таблицы и графики" },
    {
      kind: "steps",
      items: [
        "<b>Вопрос:</b> подтвердить или ослабить? Иногда — «завершить текст данными».",
        "<b>Утверждение</b> — в последних 1–2 предложениях. Выпиши: <b>что с чем сравнивают</b> и <b>в какую сторону</b>.",
        "Текст читай выборочно — только чтобы понять термины из утверждения.",
        "<b>Прогноз:</b> что должны показать данные.",
        "<b>Отсев:</b> по ловушкам ниже.",
        "Осталось два варианта и больше — <b>проверь каждую часть по таблице</b>. Иногда все четыре варианта подходят к утверждению, и решает только таблица.",
      ],
    },
    {
      kind: "traps",
      items: [
        { name: "Сходство вместо различия", text: "Утверждение о разнице, а вариант говорит «и у тех и у других одинаково»." },
        { name: "Посторонняя величина", text: "В утверждении — длительность, а вариант про количество." },
        { name: "Не те группы", text: "Нужно сравнить A и B, а вариант сравнивает A с A в разные годы." },
        { name: "Половина утверждения", text: "Утверждение про два признака, вариант — только про один." },
        { name: "Неверно по таблице", text: "Вариант звучит идеально, но числа в таблице другие. Проверяй." },
      ],
    },
    {
      kind: "tip",
      title: "«Наоборот» ≠ «то же самое другими словами»",
      text: "«У сурков спячка короче, чем у сусликов» — то же самое, что «у сусликов длиннее». Это не обратное направление, а верный вариант.",
    },
    { kind: "heading", text: "Логический вывод (Inferences)" },
    {
      kind: "steps",
      items: [
        "Переведи каждое предложение. Выпиши связи: «X → Y», «A, но B», «если C, то D».",
        "Последнее предложение с пропуском — что из этих связей логически следует?",
        "Скажи окончание своими словами — это прогноз.",
        "Выбери вариант, который следует из текста и не додумывает лишнего. Из двух близких — более осторожный.",
      ],
    },
    { kind: "heading", text: "Стратегия времени на модуль" },
    {
      kind: "list",
      items: [
        "На модуль RW — 32 минуты на 27 вопросов, около 70 секунд на вопрос. Но вопросы неравные: грамматика и связки — 20–40 секунд, длинные тексты — 1.5–2 минуты.",
        "<b>Точность важнее скорости.</b> Наспех решённый трудный вопрос часто хуже угадывания: неверные варианты специально сделаны похожими на правду.",
        "Не застревай: если вопрос идёт дольше 2 минут, отметь его (Mark for Review), выбери вариант и иди дальше.",
        "<b>Начинай с Writing.</b> В модуле вопросы идут по типам: сначала чтение (слова, структура, главная мысль, данные, вывод), в конце — Writing (Boundaries, Form, Transitions, Synthesis). Пролистай к первому вопросу на грамматику, реши всё до конца модуля, потом вернись к чтению.",
        "Writing решается за 20–40 секунд, чтение — за 1–2 минуты. Так ты точно заберёшь быстрые баллы, а на чтение останется всё оставшееся время.",
        "Внутри чтения самые длинные и непонятные вопросы — в конце.",
        "В конце модуля ни одного пустого ответа: угадывай, штрафа нет.",
        "В первом модуле пропускай меньше: от него зависит, получишь ли сложный второй модуль с более высоким потолком балла.",
        "Новую стратегию пробуй на пробнике, а не на настоящем экзамене. Ближайший шанс — полный пробник №2 в субботу.",
      ],
    },
    { kind: "heading", text: "Разберём на примерах" },
    example(
      mcq({
        id: "c13-e1",
        skill: D,
        difficulty: "medium",
        passage:
          "Researchers compared two species of ground-dwelling rodents during winter. They claimed that species X, which hibernates alone, has longer periods of deep sleep and shorter waking periods than species Y, which hibernates in groups.",
        table: {
          title: "Average Winter Sleep Patterns",
          headers: ["Species", "Deep-sleep period (days)", "Waking period (hours)"],
          rows: [
            ["Species X", "16.4", "13.9"],
            ["Species Y", "8.2", "21.5"],
          ],
        },
        prompt: DATA_PROMPT,
        choices: [
          "Species X had deep-sleep periods of about 16 days, and species Y had waking periods of about 21 hours.",
          "Both species had deep-sleep periods lasting several days on average.",
          "Species Y had shorter deep-sleep periods and longer waking periods than species X did.",
          "Species Y's waking periods were longer than its deep-sleep periods.",
        ],
        answer: "C",
        explanation: "",
      }),
      [
        "Утверждение: у X сон длиннее и бодрствование короче, чем у Y. Сравниваем X и Y по двум признакам.",
        "B — сходство вместо различия. D — сравнивает Y с самим собой, да и неверно по таблице (21.5 часа меньше 8.2 дня).",
        "A — числа верные, но сравнения нет: про X — сон, про Y — бодрствование.",
        "C — то же утверждение «с другой стороны»: у Y сон короче, бодрствование длиннее. По таблице: 8.2 < 16.4 и 21.5 > 13.9. Верно.",
      ],
      "Пример 1 · таблица",
    ),
    example(
      mcq({
        id: "c13-e2",
        skill: I,
        difficulty: "medium",
        passage:
          "In a certain region, farmers who plant a row of wildflowers next to their crops often see fewer crop-eating insects. The wildflowers attract ladybugs, which eat many of these pests. A farmer in the region who wants fewer pests but cannot use chemical sprays could therefore ______",
        prompt: PROMPTS.logical,
        choices: [
          "remove all flowers from the edges of the fields.",
          "plant wildflowers near the crops to attract ladybugs.",
          "stop growing crops that attract insects.",
          "replace ladybugs with chemical sprays.",
        ],
        answer: "B",
        explanation: "",
      }),
      [
        "Связи: цветы → божьи коровки → меньше вредителей. Химию использовать нельзя.",
        "Прогноз: «посадить цветы рядом с посевами».",
        "B совпадает. A — противоречие. C — вне текста. D — нарушает условие (нельзя использовать химию).",
      ],
      "Пример 2 · логический вывод",
    ),
  ],
  remember: [
    "Таблица: начни с утверждения — что с чем и в какую сторону.",
    "Проверь выбранный вариант по таблице, каждую часть.",
    "Вывод: выпиши связи «X → Y», предскажи окончание, выбери осторожный вариант.",
    "Модуль RW: сначала вопросы Writing в конце модуля, потом чтение. Застрял — отметь, угадай, иди дальше.",
  ],
  practice: [
    mcq({
      id: "c13-p01",
      skill: D,
      difficulty: "easy",
      passage:
        "A student researching school gardens claims that students at Lincoln School spent more time in the garden in spring than in fall.",
      table: {
        title: "Average Weekly Garden Time per Student (minutes)",
        headers: ["School", "Fall", "Spring"],
        rows: [
          ["Lincoln", "35", "62"],
          ["Oakwood", "48", "40"],
        ],
      },
      prompt: "Which choice most effectively uses data from the table to support the student's claim?",
      choices: [
        "Students at Oakwood spent 48 minutes per week in the garden in fall.",
        "Students at Lincoln spent an average of 62 minutes per week in the garden in spring, compared with 35 minutes in fall.",
        "Students at Oakwood spent less time in the garden in spring than students at Lincoln did.",
        "Students at both schools spent time in the garden in fall and in spring.",
      ],
      answer: "B",
      explanation: "Утверждение: Линкольн, весна против осени. B — ровно это: 62 больше 35. A и C — про другую школу или другое сравнение, D — без сравнения.",
    }),
    mcq({
      id: "c13-p02",
      skill: D,
      difficulty: "medium",
      passage:
        "A research team tested whether a new fertilizer helps tomato plants. The team claims that the fertilizer increased the number of tomatoes per plant without reducing the average size of the tomatoes.",
      table: {
        title: "Tomato Harvest Results",
        headers: ["Group", "Tomatoes per plant", "Average tomato weight (g)"],
        rows: [
          ["With fertilizer", "34", "118"],
          ["Without fertilizer", "22", "121"],
        ],
      },
      prompt: DATA_PROMPT.replace("researchers'", "team's"),
      choices: [
        "Plants without fertilizer produced tomatoes that weighed 121 grams on average.",
        "Plants with fertilizer produced 34 tomatoes per plant on average.",
        "Plants with fertilizer produced more tomatoes per plant than plants without fertilizer, and their tomatoes weighed about the same on average.",
        "Plants with fertilizer produced heavier tomatoes than plants without fertilizer.",
      ],
      answer: "C",
      explanation:
        "В утверждении две части: больше помидоров и размер не меньше. C покрывает обе: 34 > 22, вес 118 и 121 — почти одинаковый. B — половина утверждения, D — неверно по таблице.",
    }),
    mcq({
      id: "c13-p03",
      skill: D,
      difficulty: "medium",
      passage:
        "Researchers studying commuting in four cities claim that in cities with more bike lanes, a larger share of residents commute by bicycle.",
      table: {
        title: "Bike Lanes and Bicycle Commuting",
        headers: ["City", "Bike lanes (km)", "Residents who bike to work (%)"],
        rows: [
          ["City A", "40", "2"],
          ["City B", "95", "4"],
          ["City C", "160", "7"],
          ["City D", "230", "11"],
        ],
      },
      prompt: DATA_PROMPT,
      choices: [
        "City D had the most bike lanes and the highest share of residents who biked to work, while City A had the fewest bike lanes and the lowest share.",
        "City C had 160 kilometers of bike lanes.",
        "City B and City C both had fewer than 200 kilometers of bike lanes.",
        "In every city, fewer than 15 percent of residents biked to work.",
      ],
      answer: "A",
      explanation:
        "Утверждение о связи: больше полос — больше велосипедистов. A показывает это на крайних городах. B, C и D — верные факты, но связь двух величин не показывают.",
    }),
    mcq({
      id: "c13-p04",
      skill: D,
      difficulty: "hard",
      passage:
        "A scientist claims that a meteorite's amino acids formed in space rather than coming from contamination by Earth soil after the meteorite landed. To test this, she measured two amino acids in two meteorite samples and in soil from the landing site.",
      table: {
        title: "Amino Acids Detected",
        headers: ["Amino acid", "Meteorite sample 1", "Meteorite sample 2", "Landing-site soil"],
        rows: [
          ["Amino acid P", "detected", "detected", "not detected"],
          ["Amino acid Q", "detected", "not detected", "detected"],
        ],
      },
      prompt: "Which choice most effectively uses data from the table to support the scientist's claim?",
      choices: [
        "Amino acid Q was detected in meteorite sample 1 and in the landing-site soil.",
        "Amino acid Q was detected in sample 1 but not in sample 2.",
        "Both amino acids were detected in meteorite sample 1.",
        "Amino acid P was detected in both meteorite samples but not in the landing-site soil.",
      ],
      answer: "D",
      explanation:
        "Подтвердить «из космоса, а не из земли» может вещество, которое есть в метеорите, но нет в почве. Это P (D). Q есть и в почве — оно, наоборот, допускает загрязнение (A). B и C не сравнивают с почвой.",
    }),
    mcq({
      id: "c13-p05",
      skill: D,
      difficulty: "hard",
      passage:
        "An economist claims that a general measure of public worry about the economy does not always match worry about specific issues. For example, in Country K, general economic worry ______",
      table: {
        title: "Worry Index in Country K (higher = more worry)",
        headers: ["Year", "General economic worry", "Worry about taxes", "Worry about trade"],
        rows: [
          ["2018", "40", "42", "70"],
          ["2019", "55", "57", "58"],
          ["2020", "72", "74", "35"],
        ],
      },
      prompt: "Which choice most effectively uses data from the table to complete the example?",
      choices: [
        "rose from 2018 to 2020, as did worry about taxes.",
        "was close to worry about taxes in 2019.",
        "was higher than worry about trade in 2019.",
        "was much lower than worry about trade in 2018 but much higher than worry about trade in 2020.",
      ],
      answer: "D",
      explanation:
        "Нужен пример расхождения общего показателя с конкретным. D: 40 против 70 в 2018 и 72 против 35 в 2020 — сильное расхождение, и это верно по таблице. A и B показывают совпадение, а не расхождение. C неверно по таблице: в 2019 году 55 меньше 58.",
    }),
    mcq({
      id: "c13-p06",
      skill: I,
      difficulty: "easy",
      passage:
        "Seeds of the desert plant Silvera can stay dormant in the soil for years and sprout only after heavy rain. In a year with almost no rain, botanists would therefore expect ______",
      prompt: PROMPTS.logical,
      choices: [
        "Silvera seeds to sprout in large numbers.",
        "few or no new Silvera plants to appear.",
        "Silvera seeds to lose their ability to sprout forever.",
        "other desert plants to stop growing completely.",
      ],
      answer: "B",
      explanation: "Связь: прорастают только после сильного дождя. Нет дождя — почти нет новых растений (B). C — слишком сильно: семена могут ждать годами. D — вне текста.",
    }),
    mcq({
      id: "c13-p07",
      skill: I,
      difficulty: "medium",
      passage:
        "In medieval London, members of craft guilds gave one another gifts on special occasions, and giving a valuable gift was a way to show and strengthen one's social standing. Historians studying these exchanges have noticed that many of the gifts were complex objects that took skilled workers months to make. Giving such objects, then, may have ______",
      prompt: PROMPTS.logical,
      choices: [
        "helped guild members show their wealth and raise their status among other members.",
        "been a way for guild members to avoid paying taxes.",
        "caused skilled workers to leave the guilds.",
        "been less common than giving simple, inexpensive gifts.",
      ],
      answer: "A",
      explanation:
        "Связь: ценный подарок → показывает и укрепляет статус. Сложные вещи — дорогие и ценные. Значит, такие подарки повышали статус (A). B и C — вне текста, D — противоречит «many of the gifts».",
    }),
    mcq({
      id: "c13-p08",
      skill: I,
      difficulty: "medium",
      passage:
        "In a study, participants read messages encouraging them to join a medical trial. Messages from former trial volunteers persuaded participants more than messages from doctors did. The participants trusted doctors' expertise, but they valued the volunteers' firsthand experience of the trial even more. The participants may have responded this way because ______",
      prompt: PROMPTS.logical,
      choices: [
        "they did not believe that doctors understood medicine.",
        "they had all taken part in medical trials before.",
        "they considered personal experience of the trial more relevant than general expertise.",
        "the volunteers' messages were longer than the doctors' messages.",
      ],
      answer: "C",
      explanation:
        "Врачам доверяли, но личный опыт ценили выше — значит, опыт показался важнее экспертизы (C). A — противоречие (доверяли), B и D — вне текста.",
    }),
    mcq({
      id: "c13-p09",
      skill: I,
      difficulty: "hard",
      passage:
        "Most songbirds learn their songs by listening to adult birds during a short period early in life. Researchers raised young birds of one songbird species in silence during this period and then played recordings of adult songs to them later in life. The birds never produced normal songs. This result suggests that ______",
      prompt: PROMPTS.logical,
      choices: [
        "these birds must hear adult songs during the early period to learn to sing normally.",
        "these birds cannot hear recorded sounds.",
        "all bird species learn songs in exactly the same way.",
        "adult birds of this species do not sing.",
      ],
      answer: "A",
      explanation:
        "Без пения взрослых в ранний период птицы так и не научились, даже услышав песни позже. Значит, нужен именно ранний период (A). C — слишком сильно (all), B и D — вне текста.",
    }),
    mcq({
      id: "c13-p10",
      skill: I,
      difficulty: "hard",
      passage:
        "Archaeologists once assumed that building large canals in ancient societies required a powerful ruling class to organize workers. At one site, however, researchers dated a large canal to a period when, according to burial evidence, the local society showed little difference in wealth or rank among its members. If the dating is correct, this finding suggests that ______",
      prompt: PROMPTS.logical,
      choices: [
        "the canal was built by workers from another society.",
        "large canals were never built by societies with ruling classes.",
        "burial evidence cannot reveal anything about ancient societies.",
        "a powerful ruling class may not have been necessary to build large canals.",
      ],
      answer: "D",
      explanation:
        "Считали: нужна правящая элита. Нашли канал там, где элиты не было. Значит, элита могла быть не обязательна (D, осторожное «may»). B — слишком сильно (never), A и C — вне текста.",
    }),
  ],
};

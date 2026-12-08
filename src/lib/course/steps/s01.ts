import "server-only";
import { afterLesson, example, mcq, PROMPTS, type CourseStep } from "../build";

const W = "words" as const;

export const step01: CourseStep = {
  id: "sat-01",
  course: "sat",
  n: 1,
  section: "rw",
  title: "Формат SAT и слово по контексту",
  lesson: "Урок 1 · пятница, 1 января",
  opensAt: afterLesson("2027-01-01"),
  summary:
    "На уроке разобрали, как устроен цифровой SAT, зачем вести журнал ошибок и как решать вопросы на слово по контексту (Words in Context).",
  goals: [
    "Знать формат: разделы, модули, время, адаптивность",
    "Вести журнал ошибок после каждого теста",
    "Решать Words in Context по алгоритму: своё слово до вариантов",
  ],
  minutes: 50,
  blocks: [
    { kind: "heading", text: "Как устроен цифровой SAT" },
    {
      kind: "table",
      headers: ["Раздел", "Модули", "Вопросов", "Время"],
      rows: [
        ["Reading and Writing", "2", "27 + 27", "32 + 32 мин"],
        ["Math", "2", "22 + 22", "35 + 35 мин"],
      ],
    },
    {
      kind: "list",
      items: [
        "Между разделами — перерыв 10 минут. Всего около 2 часов 15 минут.",
        "Балл — от 400 до 1600: по 200–800 за каждый раздел.",
        "<b>Адаптивность:</b> от первого модуля зависит второй. Решил первый хорошо — второй будет сложнее, и потолок балла выше.",
        "В Math весь раздел можно пользоваться встроенным калькулятором Desmos.",
      ],
    },
    {
      kind: "tip",
      title: "Пустых ответов не оставляем",
      text: "За неверный ответ баллы не снимают. Если не успеваешь или не знаешь — выбери любой вариант.",
    },
    { kind: "heading", text: "Журнал ошибок" },
    {
      kind: "text",
      text: "Балл растёт не от количества решённых вопросов, а от разобранных ошибок. После каждого теста и каждой домашки записывай каждую ошибку в три колонки:",
    },
    {
      kind: "steps",
      items: [
        "<b>Что за вопрос</b> — тип и тема (например, «Words in Context, hard»).",
        "<b>Почему ошибся</b> — не знал слово или правило / не понял текст / попал в ловушку / не хватило времени.",
        "<b>Правило на будущее</b> — одна фраза, которая в следующий раз спасёт. Например: «although = ищу противоположность».",
      ],
    },
    { kind: "heading", text: "Words in Context: алгоритм" },
    {
      kind: "text",
      text: "Два вида вопросов: слово на месте пропуска (______) и значение подчёркнутого слова. Решаются одинаково.",
    },
    {
      kind: "steps",
      title: "Шаг за шагом",
      items: [
        "Прочитай текст целиком, вместе с вводной строкой («The following text is from…»). Пойми, о чём он.",
        "Найди подсказки: слова-сигналы, синонимы и антонимы рядом, пояснение после двоеточия или тире.",
        "<b>Подставь своё слово</b> — до того, как смотреть варианты. Для подчёркнутого слова подумай о втором значении: SAT любит не самое частое.",
        "Определи окраску: нужно положительное, отрицательное или нейтральное слово?",
        "Отсей варианты: не тот смысл, не та окраска, слишком сильно или слабо.",
        "Не знаешь два слова и больше — отметь вопрос, выбери лучшее из известного и вернись в конце.",
      ],
    },
    {
      kind: "table",
      title: "Слова-сигналы",
      headers: ["Сигнал", "Что значит для пропуска"],
      rows: [
        ["although, however, but, yet, despite, unlike, while", "Противоположность другой части предложения"],
        ["and, also, similarly, in fact, двоеточие, тире", "То же самое или пояснение"],
        ["because, since, so, therefore, thus", "Причина или следствие"],
      ],
    },
    {
      kind: "traps",
      title: "Ловушки",
      items: [
        { name: "Основное значение", text: "Слово «как в словаре», а в тексте оно во втором значении: delivered a speech — не «доставил», а «произнёс»." },
        { name: "Слово по теме, не по смыслу", text: "Вариант связан с темой текста (цена, природа, наука), но не подходит к логике предложения." },
        { name: "Не та сила", text: "Нужно «осторожный», а вариант — «напуганный»; нужно «немного вырос», а вариант — «взлетел»." },
        { name: "Обратный смысл", text: "Пропустил although или however — и выбрал слово с противоположным значением." },
      ],
    },
    { kind: "heading", text: "Разберём на примерах" },
    example(
      mcq({
        id: "c01-e1",
        skill: W,
        difficulty: "easy",
        passage:
          "Although the first prototype of the water filter was ______, the engineers' later versions were light enough to fit easily into a hiking backpack.",
        prompt: PROMPTS.word,
        choices: ["cumbersome", "affordable", "transparent", "durable"],
        answer: "A",
        explanation: "",
      }),
      [
        "Сигнал <b>although</b> — первая часть противоположна второй.",
        "Вторая часть: поздние версии лёгкие и помещаются в рюкзак. Значит, первая была тяжёлой и громоздкой.",
        "Своё слово: «громоздкий, неудобный». Это <b>cumbersome</b>.",
        "Affordable (недорогой) — о цене, а текст о весе и размере. Transparent (прозрачный) — не по смыслу. Durable (прочный) — не противоположность «лёгкому».",
      ],
      "Пример 1 · пропуск с сигналом although",
    ),
    example(
      mcq({
        id: "c01-e2",
        skill: W,
        difficulty: "medium",
        passage: [
          {
            intro: "The following text is from a 1904 novel.",
            text: "Old Mr. Baines was a man of few words, but when the town council proposed closing the library, he rose from his seat and <u>delivered</u> a speech so moving that the proposal was quietly dropped.",
          },
        ],
        prompt: PROMPTS.meaning("delivered"),
        choices: ["transported", "presented", "rescued", "surrendered"],
        answer: "B",
        explanation: "",
      }),
      [
        "Основное значение delivered — «доставил». Это ловушка: речь не доставляют.",
        "Речь произносят, выступают с ней. Своё слово: «произнёс».",
        "Подходит <b>presented</b> — «представил, выступил».",
        "Transported — та самая ловушка основного значения. Rescued и surrendered не сочетаются со словом speech.",
      ],
      "Пример 2 · второе значение подчёркнутого слова",
    ),
  ],
  remember: [
    "Пустых ответов не оставляем: штрафа за ошибку нет.",
    "Своё слово — до вариантов. Потом ищи вариант, который ему соответствует.",
    "Сигналы although, however, despite — ищи противоположность.",
    "Каждую ошибку — в журнал: тип, причина, правило.",
  ],
  practice: [
    mcq({
      id: "c01-p01",
      skill: W,
      difficulty: "easy",
      passage:
        "Although the hiking trail looked short on the map, it proved surprisingly ______: steep climbs and loose rocks left even experienced hikers exhausted.",
      prompt: PROMPTS.word,
      choices: ["demanding", "scenic", "crowded", "familiar"],
      answer: "A",
      explanation:
        "После двоеточия — пояснение: крутые подъёмы, опытные туристы выбились из сил. Тропа оказалась трудной — demanding. Scenic (живописная) и crowded (людная) — не про усталость.",
    }),
    mcq({
      id: "c01-p02",
      skill: W,
      difficulty: "easy",
      passage: [
        {
          intro: "The following text is from a short story.",
          text: "Mira had practiced the piano piece for weeks, but on the night of the recital her hands felt heavy and slow. Still, she <u>pressed</u> on through the difficult middle section, refusing to stop until she reached the final chord.",
        },
      ],
      prompt: PROMPTS.meaning("pressed"),
      choices: ["flattened", "urged", "continued", "ironed"],
      answer: "C",
      explanation:
        "«Pressed on… refusing to stop» — Мира продолжала играть, несмотря на трудности: continued. Flattened и ironed — основное значение «давить», ловушка.",
    }),
    mcq({
      id: "c01-p03",
      skill: W,
      difficulty: "easy",
      passage:
        "In the novel, the narrator describes her grandfather as a ______ man who rarely spoke, preferring to listen while others told stories at the dinner table.",
      prompt: PROMPTS.word,
      choices: ["talkative", "reserved", "careless", "famous"],
      answer: "B",
      explanation: "Редко говорил и предпочитал слушать — сдержанный человек: reserved. Talkative — противоположное.",
    }),
    mcq({
      id: "c01-p04",
      skill: W,
      difficulty: "medium",
      passage:
        "Biologists once assumed that octopuses, being largely solitary animals, had little need for complex social behavior. Recent field observations, however, have ______ that assumption: at a few sites, octopuses have been seen sharing dens and appearing to signal to one another.",
      prompt: PROMPTS.word,
      choices: ["confirmed", "ignored", "inspired", "challenged"],
      answer: "D",
      explanation:
        "Сигнал however: новые наблюдения противоречат прежнему предположению — challenged. Confirmed — ловушка обратного смысла.",
    }),
    mcq({
      id: "c01-p05",
      skill: W,
      difficulty: "medium",
      passage: [
        {
          intro: "The following text is from a novel.",
          text: "As the train pulled away from the station, Tomas watched the town grow smaller and smaller until it was only a <u>faint</u> smudge of gray against the hills.",
        },
      ],
      prompt: PROMPTS.meaning("faint"),
      choices: ["exhausted", "indistinct", "dizzy", "cautious"],
      answer: "B",
      explanation:
        "Город удаляется и превращается в пятнышко — едва различимый: indistinct. Значения «слабый, теряющий сознание» здесь не подходят.",
    }),
    mcq({
      id: "c01-p06",
      skill: W,
      difficulty: "medium",
      passage: [
        {
          intro: "The following text is adapted from a nineteenth-century travel narrative.",
          text: "From the top of the hill, the old stone house <u>commanded</u> a view of the entire valley, from the river in the east to the blue line of mountains in the west.",
        },
      ],
      prompt: PROMPTS.meaning("commanded"),
      choices: ["provided", "instructed", "required", "earned"],
      answer: "A",
      explanation:
        "Дом на вершине холма — из него открывается вид на всю долину. Commanded a view = provided a view. Instructed — основное значение «приказывать», ловушка.",
    }),
    mcq({
      id: "c01-p07",
      skill: W,
      difficulty: "medium",
      passage:
        "Negotiations between the two companies stalled for months because neither side was willing to ______ on the issue of pricing; only after a mediator proposed a compromise did talks resume.",
      prompt: PROMPTS.word,
      choices: ["insist", "comment", "yield", "depend"],
      answer: "C",
      explanation:
        "Переговоры застряли, пока не появился компромисс, — ни одна сторона не хотела уступать: yield. Insist (настаивать) — они как раз настаивали, это обратный смысл.",
    }),
    mcq({
      id: "c01-p08",
      skill: W,
      difficulty: "hard",
      passage:
        "Some economists contend that the benefits of a recent trade agreement have been overstated. They point out that while exports in a few industries rose sharply, gains in most sectors were ______, barely distinguishable from the growth those sectors had experienced before the agreement.",
      prompt: PROMPTS.word,
      choices: ["unprecedented", "controversial", "deliberate", "marginal"],
      answer: "D",
      explanation:
        "Рост «едва отличим» от прежнего, а пользу «переоценили» — выигрыш минимальный: marginal. Unprecedented (беспрецедентный) — обратный смысл.",
    }),
    mcq({
      id: "c01-p09",
      skill: W,
      difficulty: "hard",
      passage:
        "Although the committee's report was ______ in its praise of the program's goals, it was sharply critical of how those goals had been pursued, citing poor planning and inconsistent funding.",
      prompt: PROMPTS.word,
      choices: ["effusive", "grudging", "ambiguous", "premature"],
      answer: "A",
      explanation:
        "Although противопоставляет щедрую похвалу целям и резкую критику исполнения: effusive (восторженный, щедрый). Grudging (неохотный) не даёт контраста с критикой.",
    }),
    mcq({
      id: "c01-p10",
      skill: W,
      difficulty: "hard",
      passage:
        "Critics have described the poet's later work as austere. Gone are the lush descriptions and elaborate metaphors of her early collections; in their place are short, plain lines that ______ ornament in favor of direct statement.",
      prompt: PROMPTS.word,
      choices: ["embrace", "eschew", "imitate", "celebrate"],
      answer: "B",
      explanation:
        "Пышных описаний больше нет, строки простые — они избегают украшений ради прямоты: eschew (избегать). Embrace и celebrate — обратный смысл.",
    }),
  ],
};

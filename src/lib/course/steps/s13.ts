import "server-only";
import { afterLesson, example, mcq, PROMPTS, type CourseStep } from "../build";

const T = "transitions" as const;
const S = "synthesis" as const;
const NOTES = "Which choice most effectively uses relevant information from the notes to accomplish this goal?";

export const step13: CourseStep = {
  id: "sat-13",
  course: "sat",
  n: 13,
  section: "rw",
  title: "Связки, синтез по заметкам и стратегия времени",
  lesson: "Урок 13 · пятница, 29 января",
  opensAt: afterLesson("2027-01-29"),
  summary:
    "На уроке разбирали связки (Transitions), вопросы на синтез по заметкам ученика (Rhetorical Synthesis) и стратегию времени на модуль — перед полным пробником №2.",
  goals: [
    "Определять связь между предложениями и выбирать связку нужного типа",
    "Решать синтез по заметкам от цели, а не от заметок",
    "Распределять время на модуль: точность важнее скорости",
  ],
  minutes: 50,
  blocks: [
    { kind: "heading", text: "Связки" },
    {
      kind: "steps",
      items: [
        "Закрой варианты. Прочитай предложение до пропуска и предложение с пропуском.",
        "Скажи, как они связаны: противоречат, продолжают, пример, причина → следствие, уточнение?",
        "Выбери тип связки по таблице и только потом смотри варианты.",
        "Если два варианта одного типа и подходят одинаково, обычно оба неверны — ищи другой тип.",
      ],
    },
    {
      kind: "table",
      headers: ["Связь", "Связки"],
      rows: [
        ["Противоречие", "however, nevertheless, nonetheless, still, in contrast, instead"],
        ["Продолжение, добавление", "moreover, furthermore, additionally, similarly, likewise"],
        ["Причина → следствие", "therefore, thus, consequently, as a result, hence"],
        ["Пример", "for example, for instance"],
        ["Уточнение", "specifically, in fact, indeed, that is"],
        ["Последовательность", "then, subsequently, finally, first"],
      ],
    },
    { kind: "heading", text: "Синтез по заметкам (Rhetorical Synthesis)" },
    {
      kind: "steps",
      items: [
        "Сначала прочитай <b>цель</b> в вопросе: emphasize a difference, emphasize a similarity, introduce … to an audience unfamiliar with…, present the study and its findings.",
        "Отсей варианты, которые не выполняют цель: про сходство вместо различия, без нужной части, не для той аудитории.",
        "Оставшийся вариант быстро сверь с заметками: факты не должны быть искажены.",
      ],
    },
    {
      kind: "tip",
      title: "Аудитория «не знакома»",
      text: "Если читатель не знает героя или исследование, верный вариант объясняет, кто это: «materials scientist Priya Nair», а не просто «Nair».",
    },
    { kind: "heading", text: "Стратегия времени на модуль" },
    {
      kind: "list",
      items: [
        "На модуль RW — 32 минуты на 27 вопросов, около 70 секунд на вопрос. Но вопросы неравные: грамматика и связки — 20–40 секунд, длинные тексты — 1.5–2 минуты.",
        "<b>Точность важнее скорости.</b> Наспех решённый трудный вопрос часто хуже угадывания: неверные варианты специально сделаны похожими на правду.",
        "Не застревай: если вопрос идёт дольше 2 минут, отметь его (Mark for Review), выбери вариант и иди дальше.",
        "Сначала решай всё, что решается быстро и точно. Самые длинные и непонятные — в конце.",
        "В конце модуля ни одного пустого ответа: угадывай, штрафа нет.",
        "В первом модуле пропускай меньше: от него зависит, получишь ли сложный второй модуль с более высоким потолком балла.",
        "Новую стратегию пробуй на пробнике, а не на настоящем экзамене. Ближайший шанс — полный пробник №2 в субботу.",
      ],
    },
    { kind: "heading", text: "Разберём на примерах" },
    example(
      mcq({
        id: "c13-e1",
        skill: T,
        difficulty: "medium",
        passage:
          "Most comets take hundreds or even thousands of years to complete one orbit around the Sun. Halley's Comet, ______ returns to the inner solar system about every 76 years.",
        prompt: PROMPTS.transition,
        choices: ["for example,", "therefore,", "in addition,", "however,"],
        answer: "D",
        explanation: "",
      }),
      [
        "Первое предложение: большинство комет — сотни и тысячи лет.",
        "Второе: комета Галлея — всего 76 лет. Это противоречие «большинство → исключение».",
        "Тип связки — противоречие: however (D).",
        "For example — ловушка: Галлея не пример «тысяч лет», а исключение.",
      ],
      "Пример 1 · связка",
    ),
    example(
      mcq({
        id: "c13-e2",
        skill: S,
        difficulty: "medium",
        notes: [
          "Mosses and ferns are both plants that reproduce using spores.",
          "Mosses lack true roots and absorb water directly through their leaves.",
          "Ferns have true roots and internal tubes that carry water.",
          "Ferns can grow much taller than mosses.",
        ],
        prompt: "The student wants to emphasize a difference in how mosses and ferns obtain water. " + NOTES,
        choices: [
          "Mosses and ferns both reproduce using spores.",
          "Ferns can grow much taller than mosses can.",
          "While mosses absorb water directly through their leaves, ferns use true roots and internal tubes to carry water.",
          "Ferns have true roots and internal tubes that carry water through the plant.",
        ],
        answer: "C",
        explanation: "",
      }),
      [
        "Цель: различие в том, как растения получают воду. Нужны оба растения и вода.",
        "A — сходство. B — различие, но не про воду. D — только про папоротники.",
        "C — и мхи, и папоротники, и разница в способе получать воду. Сверка с заметками: всё верно.",
      ],
      "Пример 2 · синтез по заметкам",
    ),
  ],
  remember: [
    "Связка: сначала связь своими словами, потом тип, потом варианты.",
    "Синтез: читай цель, а не заметки. Отсей по цели, потом сверь факты.",
    "Точность важнее скорости. Застрял — отметь, угадай, иди дальше. Пустых ответов нет.",
  ],
  practice: [
    mcq({
      id: "c13-p01",
      skill: T,
      difficulty: "easy",
      passage:
        "Honeybees share the location of food with other bees through a movement called the waggle dance. ______ a bee that has found nectar moves in a figure-eight pattern, and the angle of its dance shows the direction of the flowers.",
      prompt: PROMPTS.transition,
      choices: ["However,", "Specifically,", "Nevertheless,", "In contrast,"],
      answer: "B",
      explanation: "Второе предложение подробно объясняет, что за танец, — это уточнение: Specifically (B). Остальные — противоречие, его здесь нет.",
    }),
    mcq({
      id: "c13-p02",
      skill: T,
      difficulty: "medium",
      passage:
        "Many older users found the first version of the banking app difficult to navigate. ______ the designers enlarged the buttons and simplified the menus in the second version.",
      prompt: PROMPTS.transition,
      choices: ["For instance,", "Similarly,", "Therefore,", "Nonetheless,"],
      answer: "C",
      explanation: "Проблема → дизайнеры исправили. Это причина и следствие: Therefore (C).",
    }),
    mcq({
      id: "c13-p03",
      skill: T,
      difficulty: "medium",
      passage:
        "The research team expected that doubling the amount of fertilizer would increase the crop's yield. ______ yields fell slightly when the fertilizer was doubled, likely because the excess nitrogen damaged the plants' roots.",
      prompt: PROMPTS.transition,
      choices: ["Instead,", "Likewise,", "Hence,", "For example,"],
      answer: "A",
      explanation: "Ожидали рост, а получили спад — противоположность ожиданию: Instead (A).",
    }),
    mcq({
      id: "c13-p04",
      skill: T,
      difficulty: "hard",
      passage:
        "When it was first published, the novel was dismissed by many critics as overly sentimental. ______ the book has since become one of the most widely taught novels in high schools across the country.",
      prompt: PROMPTS.transition,
      choices: ["Thus,", "Similarly,", "For example,", "Still,"],
      answer: "D",
      explanation: "Критики ругали — но книга стала одной из самых изучаемых. Противоречие: Still (D). Thus — ловушка: критика не была причиной популярности.",
    }),
    mcq({
      id: "c13-p05",
      skill: T,
      difficulty: "hard",
      passage:
        "The city's new bike-share program was popular from its first week. Within a month, riders had taken more than 40,000 trips. ______ the city announced plans to double the number of bike stations the following year.",
      prompt: PROMPTS.transition,
      choices: ["In contrast,", "As a result,", "For instance,", "Nevertheless,"],
      answer: "B",
      explanation: "Программа популярна → город решил удвоить число станций. Следствие: As a result (B).",
    }),
    mcq({
      id: "c13-p06",
      skill: S,
      difficulty: "easy",
      notes: [
        "The Riverline Project is a tree-planting program along the Sora River.",
        "Its goal is to plant 2 million trees by 2030.",
        "Volunteers from 40 towns take part in the project.",
        "The project began in 2015.",
      ],
      prompt: "The student wants to emphasize the scale of the Riverline Project. " + NOTES,
      choices: [
        "The Riverline Project, a tree-planting program, began in 2015.",
        "The Riverline Project plants trees along the Sora River.",
        "With volunteers from 40 towns, the Riverline Project aims to plant 2 million trees along the Sora River by 2030.",
        "The Riverline Project began in 2015 along the Sora River.",
      ],
      answer: "C",
      explanation: "Масштаб — это цифры: 40 городов и 2 миллиона деревьев. Их есть только в C.",
    }),
    mcq({
      id: "c13-p07",
      skill: S,
      difficulty: "medium",
      notes: [
        "Priya Nair is a materials scientist.",
        "She developed a white paint that reflects most incoming sunlight.",
        "In tests, buildings coated with the paint stayed up to 5°C cooler.",
        "The paint could reduce the need for air conditioning.",
      ],
      prompt:
        "The student wants to present the main benefit of the paint to an audience unfamiliar with Priya Nair's work. " + NOTES,
      choices: [
        "Nair's paint reflects most incoming sunlight.",
        "Materials scientist Priya Nair developed a paint that kept buildings up to 5°C cooler in tests, which could reduce the need for air conditioning.",
        "Priya Nair is a materials scientist who works with paint.",
        "In tests, buildings stayed up to 5°C cooler.",
      ],
      answer: "B",
      explanation:
        "Аудитория не знает Наир — нужно объяснить, кто она. Главная польза — прохладнее здания и меньше кондиционеров. Всё это есть в B. A — без пояснения, кто Наир, D — непонятно, о какой краске речь.",
    }),
    mcq({
      id: "c13-p08",
      skill: S,
      difficulty: "medium",
      notes: [
        "Researchers recorded the songs of great tits in 10 cities and 10 forests.",
        "City birds sang at higher average pitches than forest birds.",
        "Traffic noise in cities is mostly low-pitched.",
        "The researchers suggested that higher-pitched songs are easier to hear over traffic noise.",
      ],
      prompt: "The student wants to present the study's finding and the researchers' explanation for it. " + NOTES,
      choices: [
        "City great tits sang at higher pitches than forest great tits, possibly because higher-pitched songs are easier to hear over low-pitched traffic noise.",
        "Researchers recorded great tits in 10 cities and 10 forests.",
        "Traffic noise in cities is mostly low-pitched.",
        "Great tits live in both cities and forests.",
      ],
      answer: "A",
      explanation: "Цель — результат и объяснение. A содержит оба: выше тон в городах и почему. B — только метод, C — только факт о шуме.",
    }),
    mcq({
      id: "c13-p09",
      skill: S,
      difficulty: "hard",
      notes: [
        "The novels <i>Salt Roads</i> (2009) and <i>River of Glass</i> (2016) were written by different authors.",
        "Both novels are narrated by a grandmother speaking to her grandchild.",
        "<i>Salt Roads</i> is set in Senegal; <i>River of Glass</i> is set in Brazil.",
        "Both novels won national literary prizes.",
      ],
      prompt: "The student wants to emphasize a similarity in how the two novels are narrated. " + NOTES,
      choices: [
        "<i>Salt Roads</i> and <i>River of Glass</i> both won national literary prizes.",
        "<i>Salt Roads</i> is set in Senegal, while <i>River of Glass</i> is set in Brazil.",
        "<i>Salt Roads</i> and <i>River of Glass</i> were written by different authors.",
        "Both <i>Salt Roads</i> and <i>River of Glass</i> are narrated by a grandmother speaking to her grandchild.",
      ],
      answer: "D",
      explanation:
        "Цель — сходство именно в повествовании. D — рассказчица-бабушка в обоих романах. A — тоже сходство, но про премии, а не про повествование. B и C — различия.",
    }),
    mcq({
      id: "c13-p10",
      skill: S,
      difficulty: "hard",
      notes: [
        "Spider silk is stronger, by weight, than steel.",
        "Spiders cannot be farmed in large numbers because they are territorial.",
        "Scientists have inserted spider-silk genes into bacteria.",
        "The bacteria produce silk proteins that can be spun into fibers.",
      ],
      prompt:
        "The student wants to explain how scientists have tried to overcome a challenge in producing spider silk. " + NOTES,
      choices: [
        "Spider silk is stronger, by weight, than steel, so scientists want to produce more of it.",
        "Because spiders are too territorial to farm, scientists have inserted spider-silk genes into bacteria that produce silk proteins.",
        "Spiders are territorial animals that cannot be farmed in large numbers.",
        "Bacteria can produce many kinds of proteins that are spun into fibers.",
      ],
      answer: "B",
      explanation:
        "Цель — проблема и как её пытаются решить. B: пауков нельзя разводить (проблема) → гены в бактериях (решение). C — только проблема, A — только польза шёлка, D — искажает заметки.",
    }),
  ],
};

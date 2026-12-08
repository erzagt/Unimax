import "server-only";
import { afterLesson, example, mcq, PROMPTS, type CourseStep } from "../build";

const B = "boundaries" as const;
const P = PROMPTS.conventions;

export const step09: CourseStep = {
  id: "sat-09",
  course: "sat",
  n: 9,
  section: "rw",
  title: "Пунктуация: границы предложений",
  lesson: "Урок 9 · среда, 20 января",
  opensAt: afterLesson("2027-01-20"),
  summary:
    "На уроке разобрали независимое предложение, шесть знаков препинания, которые проверяет SAT, короткие пути и процесс решения за 10–20 секунд.",
  goals: [
    "Находить независимое предложение: подлежащее + главный глагол, без подчинителя в начале",
    "Знать, когда верны точка, точка с запятой, «, and», двоеточие, запятая и тире",
    "Решать по процессу: сначала варианты, потом проверка по тексту",
  ],
  minutes: 55,
  blocks: [
    { kind: "heading", text: "Независимое предложение" },
    {
      kind: "list",
      items: [
        "<b>Подлежащее</b> — в начале: кто или что делает действие. Оно может быть длинным: «Determining whether the manuscript was authentic…».",
        "<b>Главный глагол</b> — сразу после подлежащего. Не главный: глагол на -ing, глагол с to, глагол внутри уточнения (who ran, which was).",
        "<b>Нет подчинителя в начале:</b> although, because, when, while, if, since, unless, whereas превращают предложение в зависимое.",
        "Проверка «звучит как законченное предложение» на SAT часто подводит. Ищи подлежащее и главный глагол.",
      ],
    },
    { kind: "heading", text: "Шесть знаков" },
    {
      kind: "table",
      headers: ["Знак", "Когда верен"],
      rows: [
        ["<b>.</b> точка", "Независимое + независимое"],
        ["<b>;</b> точка с запятой", "Сначала проверь «список через ;» (когда в пунктах уже есть запятые). Иначе — как точка"],
        ["<b>, and / , but</b>", "Независимое + независимое (как точка)"],
        ["<b>:</b> двоеточие", "Перед ним — независимое предложение, после — пояснение или список"],
        ["<b>,</b> одна запятая", "Граница уточнения, вводного оборота в начале или список из трёх и больше"],
        ["<b>— —</b> тире", "Пара вокруг уточнения или замена двоеточия"],
      ],
    },
    {
      kind: "list",
      title: "Короткие пути",
      items: [
        "<b>Три одинаковых варианта.</b> Точка, точка с запятой и «, and» в одном и том же месте взаимозаменяемы — значит, все три неверны. Ответ — четвёртый.",
        "<b>Профессия + имя:</b> «poet Amina Sadiq», «astronaut Sally Ride» — между ними знаков нет.",
        "<b>Перед that запятой нет.</b> Перед which и оборотом на -ing — обычно есть.",
        "<b>Вводные слова</b> (however, therefore, for example) выделяются знаками с обеих сторон.",
        "<b>Пары не смешиваются:</b> открыл тире — закрой тире, открыл запятую — закрой запятой.",
        "<b>Сомневаешься — не ставь знак.</b> Вариант без знаков часто верный.",
        "Кавычки и восклицательный знак SAT не проверяет.",
      ],
    },
    {
      kind: "steps",
      title: "Процесс решения",
      items: [
        "Сначала посмотри на варианты, а не на текст: какие знаки и где различаются.",
        "Проверь короткие пути: три одинаковых, профессия + имя, тире в паре, список через ;.",
        "Проверяй варианты в порядке: двоеточие → точка / ; / , and → запятая → без знака.",
        "Ищи подлежащее и главный глагол, перескакивая от запятой к запятой: уточнения между запятыми пропускай.",
        "Перед выбором объясни себе, зачем стоит каждый знак в предложении.",
      ],
    },
    {
      kind: "traps",
      items: [
        { name: "Две части через запятую", text: "«…in the Arctic, she wanted…» — два независимых предложения нельзя соединять одной запятой." },
        { name: "Запятая между подлежащим и глаголом", text: "«The study of ancient seeds, revealed…» — так нельзя, даже если подлежащее длинное." },
        { name: "Двоеточие после неполного", text: "«The recipe includes: flour…» — перед двоеточием нет законченного предложения." },
        { name: "Пара из разных знаков", text: "Открыли тире — закрыли запятой. Так нельзя." },
      ],
    },
    { kind: "heading", text: "Разберём на примерах" },
    example(
      mcq({
        id: "c09-e1",
        skill: B,
        difficulty: "medium",
        passage:
          "Researcher Lena Ortiz spent two summers in the ______ wanted to observe how melting sea ice affects the hunting habits of polar bears.",
        prompt: P,
        choices: ["Arctic, she", "Arctic; she", "Arctic she", "Arctic, so, she"],
        answer: "B",
        explanation: "",
      }),
      [
        "Варианты отличаются знаком после Arctic. Нужно понять, что стоит с двух сторон.",
        "До пропуска: Researcher Lena Ortiz (подлежащее) spent (главный глагол) — независимое предложение.",
        "После: she (подлежащее) wanted (глагол) — тоже независимое.",
        "Два независимых соединяет точка, точка с запятой или «, and». Подходит B. A — запятая между двумя предложениями, C — без знака, D — лишняя запятая после so.",
      ],
      "Пример 1 · два предложения",
    ),
    example(
      mcq({
        id: "c09-e2",
        skill: B,
        difficulty: "medium",
        passage:
          "Founded in 1885 by a group of local ______ market has operated every Saturday for more than a century.",
        prompt: P,
        choices: ["farmers. The", "farmers; the", "farmers, and the", "farmers, the"],
        answer: "D",
        explanation: "",
      }),
      [
        "Короткий путь: точка, точка с запятой и «, and» стоят в одном месте — они взаимозаменяемы, значит все три неверны.",
        "Проверка: «Founded in 1885 by a group of local farmers» — нет подлежащего и главного глагола, это вводный оборот.",
        "Вводный оборот отделяется запятой: «…farmers, the market has operated…». Ответ D.",
      ],
      "Пример 2 · три одинаковых варианта",
    ),
  ],
  remember: [
    "Независимое = подлежащее + главный глагол, без although/because/when в начале.",
    "Точка = ; = «, and». Три таких варианта в одном месте — все неверны.",
    "Двоеточие — только после законченного предложения. Перед that запятой нет.",
    "Сомневаешься — не ставь знак.",
  ],
  practice: [
    mcq({
      id: "c09-p01",
      skill: B,
      difficulty: "easy",
      passage:
        "The museum's newest exhibit features more than two hundred ______ of them over 100 million years old.",
      prompt: P,
      choices: ["fossils; some", "fossils, some", "fossils. Some", "fossils some"],
      answer: "B",
      explanation:
        "После пропуска «some of them over 100 million years old» — нет главного глагола, это не независимое предложение. Значит, точка и точка с запятой не подходят. Уточнение отделяется запятой — B.",
    }),
    mcq({
      id: "c09-p02",
      skill: B,
      difficulty: "easy",
      passage:
        "Marine biologist Keoni Akana studies coral reefs off the coast of ______ has documented how rising water temperatures affect coral growth.",
      prompt: P,
      choices: ["Hawaii, he", "Hawaii he", "Hawaii; he", "Hawaii, and, he"],
      answer: "C",
      explanation:
        "До пропуска — независимое (Keoni Akana studies), после — тоже (he has documented). Нужна точка с запятой — C. A — две части через запятую, D — лишняя запятая после and. Заметь: между «Marine biologist» и именем знака нет.",
    }),
    mcq({
      id: "c09-p03",
      skill: B,
      difficulty: "medium",
      passage: "Although construction of the bridge was finished in ______ was not opened to traffic until two years later.",
      prompt: P,
      choices: ["1932; it", "1932. It", "1932, it", "1932 it"],
      answer: "C",
      explanation:
        "Начало с although — зависимая часть, она не может стоять отдельно, поэтому точка и точка с запятой не подходят (A и B одинаковы — оба неверны). После зависимой части в начале ставится запятая — C.",
    }),
    mcq({
      id: "c09-p04",
      skill: B,
      difficulty: "medium",
      passage: "The festival's opening night featured acclaimed ______ Sadiq, who read three poems from her newest collection.",
      prompt: P,
      choices: ["poet Amina", "poet, Amina", "poet: Amina", "poet—Amina"],
      answer: "A",
      explanation: "Профессия + имя внутри одной фразы — между ними знаков нет: «acclaimed poet Amina Sadiq». Ответ A.",
    }),
    mcq({
      id: "c09-p05",
      skill: B,
      difficulty: "medium",
      passage: "The traditional recipe calls for only three ______ water, and salt.",
      prompt: P,
      choices: ["ingredients; flour,", "ingredients. Flour,", "ingredients flour,", "ingredients: flour,"],
      answer: "D",
      explanation:
        "Перед пропуском — законченное предложение (The recipe calls for only three ingredients), после — список, который поясняет «три ингредиента». Это работа двоеточия — D. После ; и точки нет независимого предложения.",
    }),
    mcq({
      id: "c09-p06",
      skill: B,
      difficulty: "medium",
      passage: "Scientists have identified a ______ helps certain plants survive long periods of drought.",
      prompt: P,
      choices: ["gene that", "gene, that", "gene; that", "gene: that"],
      answer: "A",
      explanation: "That вводит необходимое уточнение — перед ним запятой нет. Без «that helps…» непонятно, о каком гене речь. Ответ A.",
    }),
    mcq({
      id: "c09-p07",
      skill: B,
      difficulty: "medium",
      passage: "The Atacama ______ of the driest places on Earth—receives less than a millimeter of rain in some years.",
      prompt: P,
      choices: ["Desert, one", "Desert; one", "Desert—one", "Desert one"],
      answer: "C",
      explanation:
        "Уточнение «one of the driest places on Earth» закрывается тире после Earth. Пары не смешиваются: открыть его тоже нужно тире — C.",
    }),
    mcq({
      id: "c09-p08",
      skill: B,
      difficulty: "hard",
      passage:
        "The conference included three events: a panel on urban design, led by architects from ______ workshop on public transit, led by city planners; and a walking tour of the city's newest parks.",
      prompt: P,
      choices: ["Lagos, a", "Lagos; a", "Lagos: a", "Lagos a"],
      answer: "B",
      explanation:
        "Это список через точку с запятой: в пунктах уже есть запятые (…design, led by…), а перед последним пунктом стоит «; and». Первый пункт заканчивается на Lagos — нужна точка с запятой, B.",
    }),
    mcq({
      id: "c09-p09",
      skill: B,
      difficulty: "hard",
      passage:
        "Some critics dismissed the director's first film as too ______ embraced its quiet pacing and long, careful shots.",
      prompt: P,
      choices: ["slow, audiences, however,", "slow; audiences, however,", "slow; audiences however,", "slow, audiences; however,"],
      answer: "B",
      explanation:
        "Две независимые части: critics dismissed… и audiences embraced… Между ними — точка с запятой. However — вводное слово внутри второй части, выделяется запятыми с обеих сторон. Это B. A — две части через запятую, C — нет запятой перед however.",
    }),
    mcq({
      id: "c09-p10",
      skill: B,
      difficulty: "hard",
      passage:
        "Determining whether the ancient manuscript was ______ months of careful analysis by a team of historians and chemists.",
      prompt: P,
      choices: ["authentic, required", "authentic; required", "authentic—required", "authentic required"],
      answer: "D",
      explanation:
        "Длинное подлежащее — «Determining whether the ancient manuscript was authentic», главный глагол — required. Между подлежащим и глаголом знаков нет — D.",
    }),
  ],
};

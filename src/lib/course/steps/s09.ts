import "server-only";
import { afterLesson, example, mcq, PROMPTS, type CourseStep } from "../build";

const S = "structure" as const;
const X = "cross-text" as const;
const t1 = (text: string) => ({ label: "Text 1", text });
const t2 = (text: string) => ({ label: "Text 2", text });

export const step09: CourseStep = {
  id: "sat-09",
  course: "sat",
  n: 9,
  section: "rw",
  title: "Text Structure and Purpose, Cross-Text Connections",
  lesson: "Урок 9 · среда, 20 января",
  opensAt: afterLesson("2027-01-20"),
  summary:
    "На уроке разобрали общий алгоритм чтения, вопросы о структуре и цели текста (Text Structure and Purpose) и вопросы на два текста (Cross-Text Connections).",
  goals: [
    "Смотреть на текст обобщённо и определять его цель",
    "Понимать функцию отдельного предложения в тексте",
    "Работать с двумя текстами по алгоритму: позиция автора 1, позиция автора 2, как ответил бы автор 2",
  ],
  minutes: 60,
  blocks: [
    { kind: "heading", text: "Алгоритм чтения UniMax" },
    {
      kind: "text",
      text: "Он работает для всех вопросов на чтение: структура, главная мысль, доказательства, вывод. Сегодня — на вопросах о структуре и двух текстах.",
    },
    {
      kind: "steps",
      items: [
        "<b>Вопрос.</b> Прочитай, что спрашивают: цель, структура, роль фразы, позиция автора.",
        "<b>Перевод.</b> После каждого предложения перескажи его себе простыми словами, как однокласснику. Сразу, а не в конце текста.",
        "<b>Главная мысль.</b> Скажи одной фразой, о чём текст и что он утверждает.",
        "<b>Прогноз.</b> Ответь на вопрос своими словами до того, как смотреть варианты.",
        "<b>Отсев.</b> Убери варианты с ловушками (ниже).",
        "<b>Проверка.</b> Каждое слово выбранного варианта должно опираться на текст. Из двух близких — тот, что додумывает меньше.",
      ],
    },
    {
      kind: "traps",
      title: "Пять ловушек неверных ответов",
      items: [
        { name: "Противоречие", text: "Вариант говорит обратное тексту." },
        { name: "Наполовину верно", text: "Первая часть правильная, вторая — нет. Одна неверная часть = неверный вариант." },
        { name: "Вне текста", text: "Появляется то, о чём текст не говорит: другие люди, причины, сравнения." },
        { name: "Слишком сильно", text: "always, only, proves, completely — когда текст говорит осторожно: may, suggests, some." },
        { name: "Верно, но не на этот вопрос", text: "Описывает другое предложение или другую часть текста, а не ту, о которой спрашивают." },
      ],
    },
    {
      kind: "tip",
      title: "Незнакомые слова не мешают",
      text: "Не знаешь термин — смотри, что о нём сказано рядом. Чтобы ответить на вопрос, обычно хватает этого: «X — опасный, редкий, встречается только в горах».",
    },
    { kind: "heading", text: "Структура и цель текста" },
    {
      kind: "text",
      text: "Три вида вопросов: главная цель текста (main purpose), общая структура (overall structure) и роль подчёркнутой фразы (function). Во всех трёх спрашивай: <b>что делает каждое предложение?</b>",
    },
    {
      kind: "table",
      title: "Частые схемы текстов на SAT",
      headers: ["Схема", "Как узнать"],
      rows: [
        ["Общепринятый взгляд → находка против", "«Long assumed / many believe…», потом however и новые данные"],
        ["Гипотеза → метод → результат", "hypothesized, to test, found / surprisingly"],
        ["Общее утверждение → пример", "for example, one such, in one case"],
        ["Проблема → решение", "challenge, difficulty → to address, a new approach"],
        ["Ожидание героя → реальность (проза)", "expected, imagined → instead, but"],
      ],
    },
    {
      kind: "list",
      items: [
        "Подчёркнутая фраза: всё равно читай весь текст — её роль видна только рядом с соседними предложениями.",
        "В вариантах на структуру проверяй каждую часть: «описывает находку, <b>которая подтвердила</b> гипотезу» — неверно, если находка гипотезу опровергла.",
      ],
    },
    { kind: "heading", text: "Два текста (Cross-Text)" },
    {
      kind: "steps",
      items: [
        "Текст 1: позиция автора одной фразой.",
        "Текст 2: позиция автора одной фразой.",
        "В чём они расходятся, а в чём сходятся? Часто они не спорят целиком: автор 2 уточняет или ограничивает идею автора 1.",
        "Вопрос «как ответил бы автор текста 2» — начни с текста 2 и встань на его место.",
        "Прогноз ответа → отсев по ловушкам.",
      ],
    },
    { kind: "heading", text: "Разберём на примерах" },
    example(
      mcq({
        id: "c09-e1",
        skill: S,
        difficulty: "easy",
        passage:
          "A common belief holds that the Sahara has always been a desert. However, ancient rock paintings in the region show people swimming and herds of cattle grazing, and sediments from dried lakebeds indicate that much of the area was covered by grassland several thousand years ago.",
        prompt: PROMPTS.structure,
        choices: [
          "It presents a belief and then offers evidence that challenges that belief.",
          "It describes a scientific debate and explains why it remains unresolved.",
          "It explains how the Sahara became a desert and predicts its future.",
          "It compares rock paintings from the Sahara with those from other regions.",
        ],
        answer: "A",
        explanation: "",
      }),
      [
        "Перевод 1-го предложения: многие думают, что Сахара всегда была пустыней — это взгляд.",
        "Перевод 2-го: однако рисунки и озёрные отложения показывают, что там были вода и трава — это данные против.",
        "Прогноз: «взгляд → доказательства против». Совпадает с A.",
        "B — нет спора учёных. C — нет объяснения, как стала пустыней, и прогноза (вне текста). D — нет сравнения с другими регионами.",
      ],
      "Пример 1 · общая структура",
    ),
    example(
      mcq({
        id: "c09-e2",
        skill: X,
        difficulty: "medium",
        passage: [
          t1("Many parents worry that video games are a waste of time. Hours spent in front of a screen, they argue, could be used for reading or sports, activities that build real skills."),
          t2("Not all games are alike. Researchers have found that players of certain puzzle and strategy games perform better on tests of spatial reasoning than nonplayers do, suggesting that some games can build useful skills."),
        ],
        prompt: "Based on the texts, how would the author of Text 2 most likely respond to the parents described in Text 1?",
        choices: [
          "By agreeing that time spent on video games would be better spent on sports",
          "By noting that some kinds of video games may help players develop skills",
          "By arguing that reading does not build real skills",
          "By claiming that all video games improve spatial reasoning",
        ],
        answer: "B",
        explanation: "",
      }),
      [
        "Текст 1: родители считают игры пустой тратой времени, они не развивают навыков.",
        "Текст 2: не все игры одинаковы — некоторые развивают пространственное мышление.",
        "Прогноз за автора 2: «Не все игры бесполезны: некоторые развивают навыки». Это B.",
        "A — противоречие. C — вне текста: про чтение автор 2 ничего не говорит. D — слишком сильно: all вместо certain.",
      ],
      "Пример 2 · ответ автора текста 2",
    ),
  ],
  remember: [
    "Переводи каждое предложение простыми словами — тогда не придётся перечитывать.",
    "Прогноз до вариантов, потом отсев по пяти ловушкам.",
    "Структура: что делает каждое предложение. Одна неверная часть варианта — весь вариант неверный.",
    "Два текста: позиция каждого одной фразой; за автора 2 отвечай с его позиции.",
  ],
  practice: [
    mcq({
      id: "c09-p01",
      skill: S,
      difficulty: "easy",
      passage:
        "Many people assume that bees find flowers mainly by scent. However, a team of researchers found that bumblebees can also detect the weak electric fields that surround flowers. When the researchers changed the electric fields of artificial flowers, the bees visited those flowers less often, even though the flowers' scent was unchanged.",
      prompt: PROMPTS.purpose,
      choices: [
        "To argue that scent plays no role in how bees find flowers",
        "To explain how flowers produce electric fields",
        "To describe a study suggesting that bees use a cue other than scent to find flowers",
        "To compare bumblebees with other kinds of bees",
      ],
      answer: "C",
      explanation:
        "Текст: обычно думают про запах, но шмели также чувствуют электрическое поле цветка. Цель — рассказать об исследовании, где нашли ещё один сигнал (C). A — слишком сильно: also, а не «запах не важен». B и D — вне текста.",
    }),
    mcq({
      id: "c09-p02",
      skill: S,
      difficulty: "medium",
      passage:
        "For decades, historians believed that the medieval town of Veldam was abandoned after a sudden flood. Recent excavations, however, uncovered tax records showing that residents left gradually over sixty years as nearby trade routes shifted. Historians now argue that a slow economic decline, not a single disaster, emptied the town.",
      prompt: PROMPTS.structure,
      choices: [
        "It describes a disaster and then explains how residents rebuilt the town.",
        "It presents a long-held explanation and then describes evidence that led to a different explanation.",
        "It compares two towns that were abandoned for different reasons.",
        "It outlines a debate among historians that remains unresolved.",
      ],
      answer: "B",
      explanation:
        "Схема «взгляд → новые данные → новое объяснение»: думали — наводнение, налоговые записи показали постепенный уход, теперь считают — экономический упадок. Это B. D — неверно: вывод сделан, спор не описан.",
    }),
    mcq({
      id: "c09-p03",
      skill: S,
      difficulty: "medium",
      passage:
        "Chef Amara Diallo opened her first restaurant in a small storefront with only six tables. <u>Within a year, customers were waiting more than an hour for a seat, and food critics from three cities had reviewed her menu.</u> Soon after, she moved the restaurant to a larger space across the street.",
      prompt: PROMPTS.function,
      choices: [
        "It explains why Diallo chose a small storefront for her first restaurant.",
        "It describes a problem that forced the restaurant to close.",
        "It introduces a criticism of Diallo's cooking.",
        "It provides evidence of the restaurant's quick success.",
      ],
      answer: "D",
      explanation:
        "Очереди больше часа и отзывы критиков за год — признаки быстрого успеха, из-за которого ресторан переехал в большее помещение. Это D. Ресторан не закрылся (B), критики не ругали (C).",
    }),
    mcq({
      id: "c09-p04",
      skill: S,
      difficulty: "medium",
      passage: [
        {
          intro: "The following text is from a short story.",
          text: "Leo had rehearsed the apology for days, saying it to the mirror, to the dog, to the empty kitchen. But when Nadia finally opened the door, every sentence he had prepared seemed to dissolve, and he simply held out the book he had borrowed from her a year before.",
        },
      ],
      prompt: PROMPTS.purpose,
      choices: [
        "To show how Leo's careful preparation fails him at an important moment",
        "To explain why Leo borrowed a book from Nadia",
        "To describe Nadia's reaction to Leo's apology",
        "To suggest that Leo never intended to apologize",
      ],
      answer: "A",
      explanation:
        "Схема «ожидание → реальность»: Лео долго репетировал, но в нужный момент все слова пропали. Это A. Реакции Нади в тексте нет (C), D противоречит тексту.",
    }),
    mcq({
      id: "c09-p05",
      skill: S,
      difficulty: "hard",
      passage:
        "Ecologists studying a mountain lake hypothesized that a recent increase in algae was caused by fertilizer washing in from nearby farms. To test this idea, they compared water from streams that flow through farmland with water from streams that flow through undeveloped forest on the lake's other side. Surprisingly, both sets of streams carried similar amounts of nutrients, leading the team to consider other explanations, such as warmer water temperatures.",
      prompt: PROMPTS.structure,
      choices: [
        "It describes a problem, proposes a solution, and explains why the solution succeeded.",
        "It presents two competing hypotheses and explains why one of them was confirmed.",
        "It introduces a hypothesis, describes a test of that hypothesis, and reports a result that does not support it.",
        "It reports a finding and then describes a method farmers used to reduce pollution.",
      ],
      answer: "C",
      explanation:
        "Гипотеза (удобрения) → проверка (сравнили ручьи) → результат против (питательных веществ одинаково, ищут другие причины). Это C. B — гипотеза одна, и её не подтвердили.",
    }),
    mcq({
      id: "c09-p06",
      skill: S,
      difficulty: "hard",
      passage:
        "Most maps made in the ancient world were drawn on materials that rot easily, so few have survived. <u>One exception is a clay tablet from Mesopotamia, more than 2,500 years old, that shows the world as a flat disk surrounded by water.</u> Because clay hardens rather than decays, such tablets give historians a rare glimpse of how early peoples imagined the shape of the world.",
      prompt: PROMPTS.function,
      choices: [
        "It explains why most ancient maps were drawn on materials that rot.",
        "It presents an example of the kind of rare surviving object that the first sentence describes.",
        "It challenges the claim that clay is more durable than other materials.",
        "It describes how historians determine the age of clay tablets.",
      ],
      answer: "B",
      explanation:
        "Первое предложение: старинных карт сохранилось мало. Подчёркнутое начинается с «One exception» — это пример карты, которая сохранилась. Это B. Почему карты рисовали на непрочном (A) и как датируют таблички (D) — в тексте нет.",
    }),
    mcq({
      id: "c09-p07",
      skill: X,
      difficulty: "medium",
      passage: [
        t1("Some urban planners argue that cities should remove parking spaces downtown to discourage driving. With fewer places to park, they say, more people will take buses, ride bikes, or walk, and traffic will decline."),
        t2("Reducing parking can lower traffic, but only where good alternatives already exist. In cities with infrequent buses and few bike lanes, removing parking may simply push shoppers toward suburban malls, hurting downtown businesses without changing how people travel."),
      ],
      prompt: "Based on the texts, how would the author of Text 2 most likely respond to the planners in Text 1?",
      choices: [
        "By agreeing that removing parking will reduce traffic in every city",
        "By claiming that downtown businesses benefit when parking is removed",
        "By suggesting that buses should be replaced with bike lanes",
        "By arguing that the planners' proposal may work only if residents have practical ways to travel without cars",
      ],
      answer: "D",
      explanation:
        "Автор 2 не спорит целиком, а ограничивает идею: работает, только если есть удобный транспорт. Это D. A — слишком сильно (every city), B — противоречие, C — вне текста.",
    }),
    mcq({
      id: "c09-p08",
      skill: X,
      difficulty: "medium",
      passage: [
        t1("Studies showing that students who take handwritten notes remember more than students who type have led some teachers to ban laptops in class. Writing by hand, these teachers believe, forces students to process information rather than copy it word for word."),
        t2("The advantage of handwriting may have less to do with pens than with habits. When students who type are trained to summarize lectures in their own words instead of transcribing them, their recall can match that of students who write by hand."),
      ],
      prompt: "Which choice best describes a difference in how the authors of the two texts view note-taking?",
      choices: [
        "The teachers in Text 1 credit handwriting itself, while the author of Text 2 suggests that how students take notes matters more than the tool they use.",
        "The teachers in Text 1 think laptops improve recall, while the author of Text 2 thinks laptops harm recall.",
        "The teachers in Text 1 focus on lectures, while the author of Text 2 focuses only on reading assignments.",
        "Both authors believe that typing notes always leads to worse recall.",
      ],
      answer: "A",
      explanation:
        "Учителя: помогает сам почерк от руки. Автор 2: дело в привычке пересказывать своими словами, а не в ручке. Это A. B — противоречие, D — противоречит тексту 2.",
    }),
    mcq({
      id: "c09-p09",
      skill: X,
      difficulty: "hard",
      passage: [
        t1("Researchers who built a computer model of the leg muscles of a large two-legged dinosaur concluded that the animal could only walk slowly. In their model, the forces produced by running would have been too great for the animal's leg bones to withstand."),
        t2("Models of extinct animals depend heavily on assumptions about muscle size, which cannot be measured directly from fossils. When the same skeleton is modeled with somewhat larger muscles, the simulated animal can reach running speeds without its bones failing."),
      ],
      prompt: "Based on the texts, how would the author of Text 2 most likely respond to the conclusion in Text 1?",
      choices: [
        "By pointing out that fossil bones prove the dinosaur was a fast runner",
        "By noting that the conclusion may depend on uncertain estimates of muscle size",
        "By arguing that bone strength matters more than muscle size",
        "By claiming that the dinosaur in Text 1 had unusually small muscles",
      ],
      answer: "B",
      explanation:
        "Автор 2: модели зависят от догадок о размере мышц; с другими мышцами результат другой. Значит, вывод текста 1 может зависеть от ненадёжного допущения — B. A — слишком сильно (prove), D — вне текста.",
    }),
    mcq({
      id: "c09-p10",
      skill: X,
      difficulty: "hard",
      passage: [
        t1("Translators of poetry often face a choice between keeping a poem's literal meaning and keeping its rhythm and sound. Many argue that a version that preserves the meaning but loses the music of the original is not truly a translation of a poem at all."),
        t2("A good translator of poetry sometimes changes individual words so that the new poem sounds as alive in its language as the original did in its own. Readers, after all, experience a poem through its sound as much as through its literal content."),
      ],
      prompt: "On which point would the authors of both texts most likely agree?",
      choices: [
        "A translation should always preserve the literal meaning of every word.",
        "Poems with strong rhythms should not be translated.",
        "The sound of a poem is an important part of what a translation should preserve.",
        "Poetry cannot be translated from one language into another.",
      ],
      answer: "C",
      explanation:
        "Оба автора считают звучание важной частью стихотворения, которую нужно сохранить, — C. A противоречит тексту 2, B и D — слишком сильно и вне текстов.",
    }),
  ],
};

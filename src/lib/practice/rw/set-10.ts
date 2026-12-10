import "server-only";
import { mcq, PROMPTS } from "@/lib/course/build";
import type { Question } from "@/lib/sat/types";

const SYNTH = (goal: string) =>
  `The student wants to ${goal}. Which choice most effectively uses relevant information from the notes to accomplish this goal?`;

/** Партия 10: Standard English Conventions и Expression of Ideas (по 10 задач, сложных чуть больше). */
export const RW_SET_10: Question[] = [
  // ───────────── Boundaries
  mcq({
    id: "rw-boundaries-021",
    skill: "boundaries",
    difficulty: "easy",
    passage:
      "Charyn Canyon in southeastern Kazakhstan is sometimes compared to the Grand ______ its red rock walls rise more than 150 meters above the river in some places.",
    prompt: PROMPTS.conventions,
    choices: ["Canyon;", "Canyon,", "Canyon", "Canyon, which"],
    answer: "A",
    explanation:
      "До и после пропуска — два полных предложения без союза: нужна точка с запятой (A). Запятая — comma splice (B), без знака — run-on (C), «which» делает вторую часть неграмматичной (D).",
  }),
  mcq({
    id: "rw-boundaries-022",
    skill: "boundaries",
    difficulty: "easy",
    passage:
      "The team's latest ______ a lightweight drone that can map forests from above, will be tested in the mountains next month.",
    prompt: PROMPTS.conventions,
    choices: ["invention;", "invention:", "invention,", "invention"],
    answer: "C",
    explanation:
      "«a lightweight drone that can map forests from above» — уточнение, закрытое запятой; открыть его тоже нужно запятой (C). Точка с запятой и двоеточие отрывают подлежащее от сказуемого (A, B), без знака уточнение не выделено (D).",
  }),
  mcq({
    id: "rw-boundaries-023",
    skill: "boundaries",
    difficulty: "easy",
    passage: "When the storm finally ______ the fishers returned to the harbor to inspect their boats for damage.",
    prompt: PROMPTS.conventions,
    choices: ["passed;", "passed,", "passed.", "passed:"],
    answer: "B",
    explanation:
      "«When the storm finally passed» — придаточное, а не самостоятельное предложение. После него перед главной частью ставится запятая (B). Точка с запятой, точка и двоеточие оставляют придаточное обрывком.",
  }),
  mcq({
    id: "rw-boundaries-024",
    skill: "boundaries",
    difficulty: "medium",
    passage: "After months of investigation, the report concluded that the ______ was caused by a faulty valve rather than by human error.",
    prompt: PROMPTS.conventions,
    choices: ["accident:", "accident,", "accident;", "accident"],
    answer: "D",
    explanation:
      "«the accident was caused by…» — подлежащее и сказуемое одного предложения, между ними знак не нужен (D). Любой знак (A, B, C) разрывает связь подлежащего со сказуемым.",
  }),
  mcq({
    id: "rw-boundaries-025",
    skill: "boundaries",
    difficulty: "medium",
    passage:
      "Tulips, which many people associate with the ______ actually originated in the mountains of Central Asia, where wild species still grow today.",
    prompt: PROMPTS.conventions,
    choices: ["Netherlands;", "Netherlands—", "Netherlands,", "Netherlands"],
    answer: "C",
    explanation:
      "Вставка «which many people associate with the Netherlands» открыта запятой — закрыть её тоже нужно запятой (C). Тире не парное к запятой (B), точка с запятой разрывает предложение (A), без знака вставка не закрыта (D).",
  }),
  mcq({
    id: "rw-boundaries-026",
    skill: "boundaries",
    difficulty: "medium",
    passage:
      "Researchers placed motion-activated cameras along the riverbank to see which animals came to ______ foxes, deer, and even a rarely seen lynx appeared in the footage.",
    prompt: PROMPTS.conventions,
    choices: ["drink;", "drink,", "drink", "drink, which"],
    answer: "A",
    explanation:
      "«foxes, deer, and even a lynx appeared in the footage» — самостоятельное предложение. Без союза два предложения соединяет точка с запятой (A). Запятая — comma splice (B), без знака — run-on (C), «which» не связывается с продолжением (D).",
  }),
  mcq({
    id: "rw-boundaries-027",
    skill: "boundaries",
    difficulty: "hard",
    passage:
      "Most of the ancient city's walls collapsed long ago. The main ______ still stands, its carved stone arch nearly intact after two thousand years.",
    prompt: PROMPTS.conventions,
    choices: ["gate, however", "gate; however,", "gate however,", "gate, however,"],
    answer: "D",
    explanation:
      "Во втором предложении одна основа: «The main gate still stands». «However» — вводное слово внутри неё, его выделяют запятыми с двух сторон (D). B ставит точку с запятой, и после неё остаётся «however, still stands» без подлежащего. A и C выделяют «however» только с одной стороны.",
  }),
  mcq({
    id: "rw-boundaries-028",
    skill: "boundaries",
    difficulty: "hard",
    passage:
      "In her lecture, the astronomer posed a question that had puzzled scientists for ______ why do some stars pulse with perfectly regular rhythms while others flicker unpredictably?",
    prompt: PROMPTS.conventions,
    choices: ["decades;", "decades:", "decades,", "decades"],
    answer: "B",
    explanation:
      "Первая часть — полное предложение, а дальше идёт сам вопрос, который она объявляет. Двоеточие (B) вводит такое пояснение. Точка с запятой (A) не подходит: вопрос раскрывает «a question», а не стоит рядом как отдельная мысль. Запятая — comma splice (C), без знака — run-on (D).",
  }),
  mcq({
    id: "rw-boundaries-029",
    skill: "boundaries",
    difficulty: "hard",
    passage: "Students ______ submit their projects after Friday will lose points for lateness, according to the course guidelines.",
    prompt: PROMPTS.conventions,
    choices: ["who", ", who", "—who", "; who"],
    answer: "A",
    explanation:
      "«who submit their projects after Friday» уточняет, каких именно учеников касается правило (не всех, а только опоздавших). Такое ограничительное придаточное запятыми не выделяют (A). Запятая или тире (B, C) сделали бы его необязательным, а точка с запятой (D) разрывает предложение.",
  }),
  mcq({
    id: "rw-boundaries-030",
    skill: "boundaries",
    difficulty: "hard",
    passage:
      "The expedition carried only the ______ food, water, tents, and a radio—because every extra kilogram slowed the climbers down.",
    prompt: PROMPTS.conventions,
    choices: ["essentials:", "essentials,", "essentials—", "essentials;"],
    answer: "C",
    explanation:
      "Список «food, water, tents, and a radio» — вставка, закрытая тире; открывать её тоже нужно тире (C). Двоеточие (A) кажется логичным перед списком, но тогда после списка не может стоять закрывающее тире с продолжением. Запятая (B) смешалась бы с запятыми внутри списка, точка с запятой (D) требует полного предложения.",
  }),

  // ───────────── Form, Structure, and Sense
  mcq({
    id: "rw-form-021",
    skill: "form",
    difficulty: "easy",
    passage: "Every autumn, the flock of geese ______ south, stopping at the same lakes along the way.",
    prompt: PROMPTS.conventions,
    choices: ["fly", "are flying", "have flown", "flies"],
    answer: "D",
    explanation:
      "Подлежащее — flock (одна стая), единственное число; «every autumn» — регулярное действие: flies (D). Fly, are flying и have flown согласуются с «geese», но это не подлежащее.",
  }),
  mcq({
    id: "rw-form-022",
    skill: "form",
    difficulty: "easy",
    passage: "Yesterday, the students ______ their science projects to a panel of local engineers.",
    prompt: PROMPTS.conventions,
    choices: ["present", "presented", "will present", "are presenting"],
    answer: "B",
    explanation: "«Yesterday» — прошедшее время: presented (B). Остальные формы — настоящее или будущее.",
  }),
  mcq({
    id: "rw-form-023",
    skill: "form",
    difficulty: "easy",
    passage: "The museum reopened after two years of renovations, and visitors praised ______ brighter, more spacious galleries.",
    prompt: PROMPTS.conventions,
    choices: ["its", "it's", "their", "they're"],
    answer: "A",
    explanation:
      "Галереи принадлежат музею (единственное число) — притяжательное its (A). It's = it is, their указывало бы на посетителей, they're = they are.",
  }),
  mcq({
    id: "rw-form-024",
    skill: "form",
    difficulty: "medium",
    passage:
      "The results of the experiment, which took nearly three years to complete, ______ published last month in a scientific journal.",
    prompt: PROMPTS.conventions,
    choices: ["was", "has been", "were", "is"],
    answer: "C",
    explanation:
      "Подлежащее — results (множественное число), вставка про эксперимент на него не влияет; «last month» — прошедшее: were (C). Was, has been и is — единственное число; ловушка в том, что рядом с пропуском стоит «experiment».",
  }),
  mcq({
    id: "rw-form-025",
    skill: "form",
    difficulty: "medium",
    passage: "If the old bridge had been inspected more often, engineers ______ the crack in its support beam years earlier.",
    prompt: PROMPTS.conventions,
    choices: ["would find", "would have found", "will have found", "had found"],
    answer: "B",
    explanation:
      "Условие о прошлом, которое не выполнилось («had been inspected»), требует в главной части would have + третья форма: would have found (B). Would find — для настоящего, will have found — будущее, had found не сочетается с условием.",
  }),
  mcq({
    id: "rw-form-026",
    skill: "form",
    difficulty: "medium",
    passage: "Neither of the two proposals ______ enough votes to pass when the city council met last week.",
    prompt: PROMPTS.conventions,
    choices: ["have received", "are receiving", "receive", "received"],
    answer: "D",
    explanation:
      "«Last week» — законченное прошлое: received (D). Have received (present perfect) не сочетается с точным временем в прошлом, are receiving и receive — настоящее время.",
  }),
  mcq({
    id: "rw-form-027",
    skill: "form",
    difficulty: "hard",
    passage: "Having studied the region's ancient maps for nearly a decade, ______",
    prompt: PROMPTS.conventions,
    choices: [
      "historian Mira Sato recognized the error in the new map immediately.",
      "the error in the new map was recognized immediately by historian Mira Sato.",
      "the new map contained an error that historian Mira Sato recognized immediately.",
      "it was immediately clear to historian Mira Sato that the new map contained an error.",
    ],
    answer: "A",
    explanation:
      "Оборот «Having studied the maps…» относится к тому, кто изучал карты, — значит, сразу после запятой должен стоять этот человек: historian Mira Sato (A). В B подлежащее — ошибка, в C — карта, в D — «it»: получается, что карты десять лет изучала ошибка или карта (висячий оборот).",
  }),
  mcq({
    id: "rw-form-028",
    skill: "form",
    difficulty: "hard",
    passage: "The number of students who walk or bike to school ______ increased steadily since the city added protected bike lanes.",
    prompt: PROMPTS.conventions,
    choices: ["have", "were", "has", "are"],
    answer: "C",
    explanation:
      "Подлежащее — «the number» (одно число), а не «students»: нужен глагол в единственном числе, а «since» требует present perfect: has increased (C). Have — множественное число, were и are не образуют нужное время с «increased since».",
  }),
  mcq({
    id: "rw-form-029",
    skill: "form",
    difficulty: "hard",
    passage: "After a year of planning, the regional airline announced that ______ would add three new international routes next spring.",
    prompt: PROMPTS.conventions,
    choices: ["they", "their", "it's", "it"],
    answer: "D",
    explanation:
      "Местоимение заменяет «the airline» — одна компания, единственное число, и нужно подлежащее: it (D). They — ловушка разговорной речи, на SAT компания — «it». Their — притяжательное, it's = it is.",
  }),
  mcq({
    id: "rw-form-030",
    skill: "form",
    difficulty: "hard",
    passage: "The city's new transportation plan aims to reduce traffic, improve air quality, and ______",
    prompt: PROMPTS.conventions,
    choices: [
      "making streets safer for pedestrians.",
      "make streets safer for pedestrians.",
      "streets will be safer for pedestrians.",
      "to have made streets safer for pedestrians.",
    ],
    answer: "B",
    explanation:
      "Перечисление после «aims to»: reduce, improve, … — третий элемент должен быть той же формы, инфинитив без to: make (B). Making — другая форма, C — целое предложение, D — перфектный инфинитив, нарушающий параллелизм.",
  }),

  // ───────────── Transitions
  mcq({
    id: "rw-transitions-021",
    skill: "transitions",
    difficulty: "easy",
    passage: "Penguins cannot fly. ______ they are excellent swimmers, using their stiff wings like flippers to move quickly through the water.",
    prompt: PROMPTS.transition,
    choices: ["For example,", "However,", "Therefore,", "Similarly,"],
    answer: "B",
    explanation:
      "Не умеют летать — но отлично плавают: противопоставление, However (B). For example вводит пример, Therefore — следствие (неумение летать не причина умения плавать), Similarly — сходство.",
  }),
  mcq({
    id: "rw-transitions-022",
    skill: "transitions",
    difficulty: "easy",
    passage: "The mountain village was not connected to the electrical grid until 1998. ______ families used kerosene lamps to light their homes in the evening.",
    prompt: PROMPTS.transition,
    choices: ["Before then,", "In contrast,", "Even so,", "In addition,"],
    answer: "A",
    explanation:
      "До 1998 года электричества не было — тогда и пользовались керосиновыми лампами. Нужна связь по времени: Before then (A). In contrast и Even so противопоставляют, In addition добавляет новую мысль, а здесь — следствие той же ситуации в то же время.",
  }),
  mcq({
    id: "rw-transitions-023",
    skill: "transitions",
    difficulty: "easy",
    passage: "Bananas are among the most widely eaten fruits in the world. ______ people around the globe eat many billions of bananas every year.",
    prompt: PROMPTS.transition,
    choices: ["However,", "Instead,", "Nevertheless,", "In fact,"],
    answer: "D",
    explanation:
      "Второе предложение подкрепляет и усиливает первое: In fact (D). However, Instead и Nevertheless противопоставляют, а противоречия здесь нет.",
  }),
  mcq({
    id: "rw-transitions-024",
    skill: "transitions",
    difficulty: "medium",
    passage:
      "Many early thinkers believed that heavy objects fall faster than light ones. ______ careful experiments later showed that, without air resistance, objects of different weights fall at the same rate.",
    prompt: PROMPTS.transition,
    choices: ["Similarly,", "For example,", "However,", "Therefore,"],
    answer: "C",
    explanation:
      "Старое убеждение опровергнуто опытами — противопоставление: However (C). Similarly и For example продолжали бы ту же мысль, Therefore делал бы опровержение следствием убеждения.",
  }),
  mcq({
    id: "rw-transitions-025",
    skill: "transitions",
    difficulty: "medium",
    passage:
      "Kumis, a traditional drink in Kazakhstan, is made by fermenting mare's milk. ______ shubat, another popular drink in the region, is made by fermenting camel's milk.",
    prompt: PROMPTS.transition,
    choices: ["Similarly,", "As a result,", "For instance,", "Instead,"],
    answer: "A",
    explanation:
      "Оба напитка делают одинаковым способом — сбраживанием молока, только разного: это сходство, Similarly (A). As a result — следствие (шубат не результат кумыса), For instance — пример к первому предложению, а шубат не кумыс. Instead означает замену, а напитки существуют вместе.",
  }),
  mcq({
    id: "rw-transitions-026",
    skill: "transitions",
    difficulty: "medium",
    passage:
      "The novel received little attention when it was first published in 1952, and only a few hundred copies were sold. ______ it is taught in schools across the country and has been translated into more than thirty languages.",
    prompt: PROMPTS.transition,
    choices: ["Consequently,", "For example,", "Today, however,", "Likewise,"],
    answer: "C",
    explanation:
      "Тогда — почти никто не заметил, сейчас — изучают в школах и переводят. Нужны и смена времени, и противопоставление: Today, however (C). Consequently — следствие (слава не вытекает из провала), For example и Likewise продолжают ту же мысль.",
  }),
  mcq({
    id: "rw-transitions-027",
    skill: "transitions",
    difficulty: "hard",
    passage:
      "Researchers expected that students who studied while listening to music would score lower on a reading test than students who studied in silence. ______ students who listened to instrumental music scored about as well as the silent group, but those who listened to songs with lyrics scored noticeably lower.",
    prompt: PROMPTS.transition,
    choices: ["As expected,", "The results were mixed:", "Similarly,", "Therefore,"],
    answer: "B",
    explanation:
      "Ожидание подтвердилось только наполовину: инструментальная музыка не помешала, а песни со словами помешали. Это смешанный результат — B. «As expected» (A) — ловушка: подтвердилась лишь часть. Similarly и Therefore не передают неоднозначность.",
  }),
  mcq({
    id: "rw-transitions-028",
    skill: "transitions",
    difficulty: "hard",
    passage:
      "Some historians credit the city's rapid growth in the 1800s to the opening of its railway station. Others point out that the city's population had already doubled in the decade before the station opened. ______ the railway may have sped up growth that was already under way rather than starting it.",
    prompt: PROMPTS.transition,
    choices: ["For example,", "Likewise,", "In contrast,", "If so,"],
    answer: "D",
    explanation:
      "Последнее предложение — вывод, который следует, если верно замечание «других историков» (население выросло ещё до вокзала). If so (D) связывает вывод с этим условием. For example — не пример, Likewise — не сходство. In contrast — ловушка: вывод не противостоит второму предложению, а вытекает из него.",
  }),
  mcq({
    id: "rw-transitions-029",
    skill: "transitions",
    difficulty: "hard",
    passage:
      "Sunflowers are often said to turn their heads to follow the sun across the sky. In fact, this behavior is typical mainly of young, growing plants. ______ mature sunflowers usually stop moving and face east for the rest of the season.",
    prompt: PROMPTS.transition,
    choices: ["Similarly,", "For instance,", "Once they bloom, however,", "As a result,"],
    answer: "C",
    explanation:
      "Молодые растения поворачиваются, а взрослые после цветения — нет: нужны смена этапа и противопоставление, Once they bloom, however (C). Similarly и For instance говорили бы, что взрослые ведут себя так же, As a result — что неподвижность вытекает из поворотов молодых.",
  }),
  mcq({
    id: "rw-transitions-030",
    skill: "transitions",
    difficulty: "hard",
    passage:
      "The first trial of a new drought-resistant wheat produced disappointing yields. The researchers noticed, though, that the test fields had received unusually heavy rain that year—conditions the wheat was not designed for. ______ they decided to repeat the trial during a typical dry season before drawing any conclusions.",
    prompt: PROMPTS.transition,
    choices: ["Accordingly,", "Nevertheless,", "Meanwhile,", "In comparison,"],
    answer: "A",
    explanation:
      "Раз год был нетипично дождливым, исследователи решили повторить опыт в обычный сухой сезон — решение вытекает из наблюдения: Accordingly (A). Nevertheless (B) — ловушка: решение не идёт вопреки наблюдению, а следует из него. Meanwhile говорит об одновременности, In comparison — о сравнении.",
  }),

  // ───────────── Rhetorical Synthesis
  mcq({
    id: "rw-synthesis-021",
    skill: "synthesis",
    difficulty: "easy",
    notes: [
      "The kobyz is a traditional string instrument of Kazakhstan.",
      "It is played with a bow.",
      "Its body is usually carved from a single piece of wood.",
      "It has two strings made of horsehair.",
      "Its sound is often described as deep and haunting.",
    ],
    prompt: SYNTH("describe how the body of the kobyz is made"),
    choices: [
      "The kobyz, a traditional Kazakh instrument, is played with a bow.",
      "The sound of the kobyz is often described as deep and haunting.",
      "The body of the kobyz, a traditional Kazakh string instrument, is usually carved from a single piece of wood.",
      "The kobyz has two strings made of horsehair.",
    ],
    answer: "C",
    explanation: "Цель — как сделан корпус. Только C говорит о корпусе: его вырезают из цельного куска дерева. Смычок, звук и струны — о другом.",
  }),
  mcq({
    id: "rw-synthesis-022",
    skill: "synthesis",
    difficulty: "easy",
    notes: [
      "Physicist Aru Nurpeisova studies lightning.",
      "She uses high-speed cameras.",
      "Her cameras can record 100,000 images per second.",
      "Her goal is to understand how lightning chooses its path to the ground.",
      "She works at a research station in the mountains.",
    ],
    prompt: SYNTH("state the purpose of Nurpeisova's research"),
    choices: [
      "Physicist Aru Nurpeisova works at a research station in the mountains.",
      "Nurpeisova uses cameras that can record 100,000 images per second.",
      "Physicist Aru Nurpeisova uses high-speed cameras.",
      "Physicist Aru Nurpeisova studies lightning in order to understand how it chooses its path to the ground.",
    ],
    answer: "D",
    explanation: "Цель исследования — понять, как молния выбирает путь к земле. Это есть только в D. Остальные варианты — место работы и камеры.",
  }),
  mcq({
    id: "rw-synthesis-023",
    skill: "synthesis",
    difficulty: "easy",
    notes: [
      "The mural Spring River covers a wall of a school in Pavlodar.",
      "It was painted in 2023.",
      "More than 200 students helped paint it.",
      "It shows the Irtysh River in springtime.",
      "It is 40 meters long.",
    ],
    prompt: SYNTH("emphasize how many people helped create the mural"),
    choices: [
      "The mural Spring River, painted in 2023, shows the Irtysh River in springtime.",
      "More than 200 students helped paint Spring River, a mural on a school wall in Pavlodar.",
      "Spring River is a 40-meter-long mural in Pavlodar.",
      "The mural Spring River was painted on a school wall in 2023.",
    ],
    answer: "B",
    explanation: "Цель — сколько людей участвовало. Только B называет число: более 200 учеников. Остальные — сюжет, длина и год.",
  }),
  mcq({
    id: "rw-synthesis-024",
    skill: "synthesis",
    difficulty: "medium",
    notes: [
      "The Kyzylkum Desert lies in Central Asia.",
      "It covers about 300,000 square kilometers.",
      "The Atacama Desert lies in South America.",
      "It covers about 105,000 square kilometers.",
      "Both deserts receive very little rain.",
    ],
    prompt: SYNTH("emphasize the difference in size between the two deserts"),
    choices: [
      "The Kyzylkum Desert covers about 300,000 square kilometers, nearly three times the area of the Atacama Desert, which covers about 105,000.",
      "Both the Kyzylkum Desert and the Atacama Desert receive very little rain.",
      "The Kyzylkum Desert lies in Central Asia, while the Atacama Desert lies in South America.",
      "The Atacama Desert covers about 105,000 square kilometers.",
    ],
    answer: "A",
    explanation:
      "Нужна разница в размере — значит, обе площади и их сравнение. A даёт оба числа и подчёркивает, что Кызылкум почти втрое больше. B — сходство, C — разница в расположении, D — только одна пустыня.",
  }),
  mcq({
    id: "rw-synthesis-025",
    skill: "synthesis",
    difficulty: "medium",
    notes: [
      "Biomimicry is the practice of designing products based on structures found in nature.",
      "The hook-and-loop fastener was inspired by burrs that stuck to a dog's fur.",
      "Some high-speed trains in Japan were redesigned with a nose shaped like a kingfisher's beak.",
      "The redesign reduced noise when the trains left tunnels.",
      "Engineers continue to look to nature for new ideas.",
    ],
    prompt: SYNTH("explain biomimicry to an audience unfamiliar with the concept, using an example"),
    choices: [
      "Some high-speed trains in Japan have a nose shaped like a kingfisher's beak.",
      "Engineers continue to look to nature for new ideas, a practice called biomimicry.",
      "The hook-and-loop fastener was inspired by burrs that stuck to a dog's fur.",
      "Biomimicry—designing products based on structures found in nature—led to the hook-and-loop fastener, which was inspired by burrs that stuck to a dog's fur.",
    ],
    answer: "D",
    explanation:
      "Нужно и объяснить термин, и дать пример. D делает и то и другое: определение биомимикрии + застёжка-липучка по образцу репейника. A и C — пример без термина, B упоминает термин без понятного определения и без примера.",
  }),
  mcq({
    id: "rw-synthesis-026",
    skill: "synthesis",
    difficulty: "medium",
    notes: [
      "Researchers tested whether planting clover between rows of corn affects the soil.",
      "Half of the test fields had clover between the rows; the other half had bare soil.",
      "Clover is a plant that adds nitrogen to soil.",
      "After three years, the clover fields had 18% more nitrogen in the soil.",
      "Nitrogen is an important nutrient for crops.",
    ],
    prompt: SYNTH("present the study's results"),
    choices: [
      "Researchers tested whether planting clover between rows of corn affects the soil.",
      "After three years, fields with clover planted between rows of corn had 18% more soil nitrogen than fields with bare soil between the rows.",
      "Clover is a plant that adds nitrogen, an important nutrient for crops, to soil.",
      "Half of the test fields had clover between the rows of corn.",
    ],
    answer: "B",
    explanation: "Результаты — что получилось: через три года азота на 18% больше. Это B. A — цель исследования, C — общая справка о клевере, D — часть метода.",
  }),
  mcq({
    id: "rw-synthesis-027",
    skill: "synthesis",
    difficulty: "hard",
    notes: [
      "The Khan Shatyr in Astana is a large tent-shaped shopping and entertainment center.",
      "It was completed in 2010.",
      "Its transparent roof lets sunlight in while keeping warmth inside during cold winters.",
      "The Eden Project in England is a group of large domed greenhouses.",
      "Its transparent domes let sunlight in and keep tropical plants warm.",
    ],
    prompt: SYNTH("emphasize a similarity in how the two structures use their coverings"),
    choices: [
      "The Khan Shatyr in Astana, completed in 2010, is a tent-shaped shopping center, while the Eden Project in England is a group of domed greenhouses.",
      "The Khan Shatyr's transparent roof keeps warmth inside during cold winters.",
      "Both the Khan Shatyr in Astana and the Eden Project in England use transparent coverings that let in sunlight while keeping warmth inside.",
      "The Eden Project's domes keep tropical plants warm.",
    ],
    answer: "C",
    explanation:
      "Нужно сходство именно в покрытиях. C говорит, что оба здания пропускают свет и удерживают тепло. A — ловушка: оно упоминает оба сооружения, но подчёркивает различие в назначении и форме. B и D — каждое только об одном здании.",
  }),
  mcq({
    id: "rw-synthesis-028",
    skill: "synthesis",
    difficulty: "hard",
    notes: [
      "Researchers expected city blackbirds to be more stressed than forest blackbirds.",
      "They measured stress hormones in blackbirds from cities and forests.",
      "City blackbirds had lower levels of stress hormones.",
      "The researchers think city birds may become used to noise and people.",
      "The study included 80 birds.",
    ],
    prompt: SYNTH("emphasize that the study's finding was unexpected"),
    choices: [
      "Although researchers expected city blackbirds to be more stressed than forest blackbirds, the city birds had lower levels of stress hormones.",
      "Researchers measured stress hormones in 80 blackbirds from cities and forests.",
      "City blackbirds may become used to noise and people.",
      "City blackbirds had lower levels of stress hormones than forest blackbirds.",
    ],
    answer: "A",
    explanation:
      "Чтобы подчеркнуть неожиданность, нужно противопоставить ожидание и результат. A делает это через «Although…». D — ловушка: результат верный, но без ожидания неожиданность не видна. B — метод, C — предположение учёных.",
  }),
  mcq({
    id: "rw-synthesis-029",
    skill: "synthesis",
    difficulty: "hard",
    notes: [
      "The Hidden Garden is a novel by Zarina Ospan.",
      "It was published in 2019.",
      "Ospan is a writer from Shymkent.",
      "The novel follows a girl who restores her grandmother's abandoned garden.",
      "It has been translated into twelve languages.",
    ],
    prompt: SYNTH("introduce the novel and its author to an audience unfamiliar with both"),
    choices: [
      "The Hidden Garden has been translated into twelve languages since it was published in 2019.",
      "The Hidden Garden, a 2019 novel by Shymkent writer Zarina Ospan, follows a girl who restores her grandmother's abandoned garden.",
      "Zarina Ospan, a writer from Shymkent, published a novel in 2019.",
      "The novel follows a girl who restores her grandmother's abandoned garden.",
    ],
    answer: "B",
    explanation:
      "Незнакомой аудитории нужно представить и роман (название, о чём он), и автора (кто она). B содержит всё это. A не называет автора и сюжет, C не называет роман и не говорит, о чём он, D — сюжет без названия и автора.",
  }),
  mcq({
    id: "rw-synthesis-030",
    skill: "synthesis",
    difficulty: "hard",
    notes: [
      "Traditionally, scientists counted whales by flying over the ocean in small airplanes and spotting them.",
      "This method is expensive and can be used only in good weather.",
      "A newer method uses satellite images to spot whales.",
      "A single satellite image can cover a large area of ocean.",
      "Computer programs can help analyze the satellite images.",
    ],
    prompt: SYNTH("emphasize an advantage of the newer method over the traditional one"),
    choices: [
      "Scientists have traditionally counted whales by flying over the ocean in small airplanes.",
      "Computer programs can help scientists analyze satellite images.",
      "Satellite images and airplane flights are both used to count whales.",
      "While counting whales from airplanes is expensive and limited to good weather, a single satellite image can cover a large area of ocean.",
    ],
    answer: "D",
    explanation:
      "Нужно сравнить методы в пользу нового: самолёты дороги и зависят от погоды, а спутниковый снимок охватывает большую площадь. Это D. A — только старый метод, B — деталь нового без сравнения, C — сходство, а не преимущество.",
  }),
];

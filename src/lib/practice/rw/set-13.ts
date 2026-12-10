import "server-only";
import { mcq, PROMPTS } from "@/lib/course/build";
import type { Question } from "@/lib/sat/types";

const SYNTH = (goal: string) =>
  `The student wants to ${goal}. Which choice most effectively uses relevant information from the notes to accomplish this goal?`;

/** Партия 13: Standard English Conventions и Expression of Ideas (по 10 задач). */
export const RW_SET_13: Question[] = [
  // ───────────── Boundaries
  mcq({
    id: "rw-boundaries-031",
    skill: "boundaries",
    difficulty: "easy",
    passage:
      "The Aral Sea was once the fourth-largest lake in the ______ over the past six decades, it has shrunk to a small fraction of its former size.",
    prompt: PROMPTS.conventions,
    choices: ["world,", "world;", "world", "world, which"],
    answer: "B",
    explanation:
      "Два самостоятельных предложения без союза соединяет точка с запятой (B). Запятая — comma splice (A), без знака — run-on (C), «which» ломает вторую часть (D).",
  }),
  mcq({
    id: "rw-boundaries-032",
    skill: "boundaries",
    difficulty: "easy",
    passage:
      "My grandmother's favorite ______ a thin, crispy flatbread baked against the wall of a clay oven, is still made in her village every morning.",
    prompt: PROMPTS.conventions,
    choices: ["bread,", "bread;", "bread:", "bread"],
    answer: "A",
    explanation:
      "Уточнение «a thin, crispy flatbread…» закрывается запятой перед «is» — значит, открыть его тоже нужно запятой (A). Точка с запятой и двоеточие отрывают подлежащее от сказуемого, без знака уточнение не выделено.",
  }),
  mcq({
    id: "rw-boundaries-033",
    skill: "boundaries",
    difficulty: "easy",
    passage: "Before the hike began, the guide asked the visitors whether any of them had ever seen a glacier ______",
    prompt: PROMPTS.conventions,
    choices: ["before?", "before!", "before;", "before."],
    answer: "D",
    explanation:
      "Это косвенный вопрос («asked … whether…»): предложение повествовательное, в конце — точка (D). Вопросительный знак (A) ставят только после прямого вопроса, восклицание (B) не к месту, точка с запятой (C) не заканчивает предложение.",
  }),
  mcq({
    id: "rw-boundaries-034",
    skill: "boundaries",
    difficulty: "medium",
    passage:
      "After years of fieldwork, the biologists reached a surprising ______ the lizards on the island had descended from a small group that arrived on floating vegetation.",
    prompt: PROMPTS.conventions,
    choices: ["conclusion,", "conclusion", "conclusion:", "conclusion, that"],
    answer: "C",
    explanation:
      "Первая часть — полное предложение, вторая раскрывает, какой вывод сделали. Двоеточие (C) вводит такое пояснение. Запятая — comma splice (A), без знака — run-on (B), «, that» неграмматично после запятой в этой конструкции (D).",
  }),
  mcq({
    id: "rw-boundaries-035",
    skill: "boundaries",
    difficulty: "medium",
    passage: "The first edition of the dictionary contained about 40,000 ______ the latest edition contains more than 300,000.",
    prompt: PROMPTS.conventions,
    choices: ["words, but", "words but,", "words, but,", "words; but,"],
    answer: "A",
    explanation:
      "Два самостоятельных предложения соединены союзом «but» — перед союзом ставится запятая, после него знак не нужен (A). Запятая после «but» (B, C, D) лишняя, а точка с запятой вместе с союзом (D) избыточна.",
  }),
  mcq({
    id: "rw-boundaries-036",
    skill: "boundaries",
    difficulty: "medium",
    passage:
      "The composer Arman Seitov—whose pieces for the dombra are still performed at weddings ______ spent most of his life traveling between villages in the steppe.",
    prompt: PROMPTS.conventions,
    choices: ["today,", "today—", "today;", "today"],
    answer: "B",
    explanation:
      "Вставка о его пьесах открыта тире — закрыть её нужно тоже тире (B). Запятая не парная к тире (A), точка с запятой разрывает предложение (C), без знака вставка не закрыта (D).",
  }),
  mcq({
    id: "rw-boundaries-037",
    skill: "boundaries",
    difficulty: "medium",
    passage: "The old railway ______ was completed in 1932, remained the longest bridge in the country for half a century.",
    prompt: PROMPTS.conventions,
    choices: ["bridge that", "bridge which", "bridge that,", "bridge, which"],
    answer: "D",
    explanation:
      "После вставки стоит запятая перед «remained» — значит, вставка необязательная и выделяется запятыми с двух сторон; такое придаточное вводит «which» (D). A и B оставляют закрывающую запятую без пары, C ставит запятую сразу после «that».",
  }),
  mcq({
    id: "rw-boundaries-038",
    skill: "boundaries",
    difficulty: "hard",
    passage: "The physicist and ______ Lena Holt argues that scientific ideas are often best explained through stories rather than equations.",
    prompt: PROMPTS.conventions,
    choices: ["novelist,", "novelist—", "novelist", "novelist:"],
    answer: "C",
    explanation:
      "«The physicist and novelist» — описание, стоящее перед именем как титул; между таким описанием и именем знак не ставится (C). Запятая, тире или двоеточие (A, B, D) отрывают имя от слов, которые его определяют.",
  }),
  mcq({
    id: "rw-boundaries-039",
    skill: "boundaries",
    difficulty: "hard",
    passage:
      "Some of the oldest known musical ______ made from bird bones and mammoth ivory—were discovered in caves in southern Germany.",
    prompt: PROMPTS.conventions,
    choices: ["instruments—flutes", "instruments, flutes", "instruments: flutes", "instruments flutes"],
    answer: "A",
    explanation:
      "Уточнение «flutes made from bird bones and mammoth ivory» закрыто тире перед «were» — открывать его нужно тоже тире (A). Запятая (B) не парная к тире, двоеточие (C) нельзя ставить посреди подлежащего, без знака (D) два существительных сливаются.",
  }),
  mcq({
    id: "rw-boundaries-040",
    skill: "boundaries",
    difficulty: "hard",
    passage:
      "The conference brought together speakers from Almaty, Kazakhstan; Tashkent, Uzbekistan; and ______ Kyrgyzstan.",
    prompt: PROMPTS.conventions,
    choices: ["Bishkek;", "Bishkek:", "Bishkek", "Bishkek,"],
    answer: "D",
    explanation:
      "Элементы списка разделены точкой с запятой, потому что внутри каждого есть запятая: «город, страна». В последнем элементе так же ставится запятая между городом и страной (D). Точка с запятой и двоеточие (A, B) разорвали бы «Bishkek, Kyrgyzstan», без знака (C) нарушен образец списка.",
  }),

  // ───────────── Form, Structure, and Sense
  mcq({
    id: "rw-form-031",
    skill: "form",
    difficulty: "easy",
    passage: "Each morning, the baker ______ the ovens long before the first customers arrive.",
    prompt: PROMPTS.conventions,
    choices: ["light", "are lighting", "lights", "have lit"],
    answer: "C",
    explanation:
      "Подлежащее — baker (один), «each morning» — привычное действие в настоящем: lights (C). Light, are lighting и have lit — формы множественного числа.",
  }),
  mcq({
    id: "rw-form-032",
    skill: "form",
    difficulty: "easy",
    passage: "The children ______ backpacks were left on the bus received new ones from the school the next day.",
    prompt: PROMPTS.conventions,
    choices: ["who's", "who", "whom", "whose"],
    answer: "D",
    explanation:
      "Рюкзаки принадлежат детям — нужно притяжательное whose (D). Who's = who is, who и whom не показывают принадлежность.",
  }),
  mcq({
    id: "rw-form-033",
    skill: "form",
    difficulty: "easy",
    passage: "Last winter, the ice on the lake grew so thick that people ______ across it to the island on foot.",
    prompt: PROMPTS.conventions,
    choices: ["walked", "walk", "will walk", "are walking"],
    answer: "A",
    explanation: "«Last winter» и «grew» — прошедшее время: walked (A). Остальные формы — настоящее или будущее.",
  }),
  mcq({
    id: "rw-form-034",
    skill: "form",
    difficulty: "medium",
    passage: "Both of the young scientists presented ______ findings at the international conference in Astana.",
    prompt: PROMPTS.conventions,
    choices: ["its", "their", "her", "they're"],
    answer: "B",
    explanation:
      "«Both of the scientists» — двое, множественное число: their (B). Its и her — единственное число, they're = they are.",
  }),
  mcq({
    id: "rw-form-035",
    skill: "form",
    difficulty: "medium",
    passage:
      "A list of the winners, along with photographs of their projects, ______ posted on the school's website every spring.",
    prompt: PROMPTS.conventions,
    choices: ["are", "were", "have been", "is"],
    answer: "D",
    explanation:
      "Подлежащее — list (один список), вставка «along with photographs» число не меняет; «every spring» — регулярное действие в настоящем: is (D). Are, were и have been — множественное число; ловушка — «winners» и «photographs» рядом.",
  }),
  mcq({
    id: "rw-form-036",
    skill: "form",
    difficulty: "medium",
    passage: "By the time the concert begins tomorrow evening, the orchestra ______ for more than six hours.",
    prompt: PROMPTS.conventions,
    choices: ["will have rehearsed", "rehearsed", "has rehearsed", "had rehearsed"],
    answer: "A",
    explanation:
      "Действие завершится к моменту в будущем («by the time … tomorrow»): нужно будущее совершенное will have rehearsed (A). Rehearsed и had rehearsed — прошлое, has rehearsed — настоящее совершенное.",
  }),
  mcq({
    id: "rw-form-037",
    skill: "form",
    difficulty: "medium",
    passage:
      "Researchers at two universities worked on the study together. The ______ decision to share all of their data allowed other teams to check the results.",
    prompt: PROMPTS.conventions,
    choices: ["universities", "university's", "universities'", "universitys'"],
    answer: "C",
    explanation:
      "Решение принадлежит двум университетам — притяжательный падеж множественного числа: universities' (C). University's — один университет, universities — без принадлежности, universitys' — неверная форма.",
  }),
  mcq({
    id: "rw-form-038",
    skill: "form",
    difficulty: "hard",
    passage: "Located high in the mountains, ______",
    prompt: PROMPTS.conventions,
    choices: [
      "the weather in the village is often cold and foggy.",
      "the village is often surrounded by clouds and fog.",
      "fog often surrounds the village.",
      "visitors to the village often see thick fog.",
    ],
    answer: "B",
    explanation:
      "«Located high in the mountains» описывает то, что расположено в горах, — деревню. Значит, сразу после запятой должно стоять «the village» (B). В A получается, что в горах расположена погода, в C — туман, в D — посетители (висячий оборот).",
  }),
  mcq({
    id: "rw-form-039",
    skill: "form",
    difficulty: "hard",
    passage: "Among the reasons for the town's rapid growth in the 1800s ______ its location on a major railway line.",
    prompt: PROMPTS.conventions,
    choices: ["was", "were", "have been", "are"],
    answer: "A",
    explanation:
      "Порядок слов обратный: подлежащее — «its location» (одно), оно стоит после глагола. Значит, нужно единственное число и прошедшее время (1800s): was (A). Ловушка — «reasons» рядом с пропуском, но это не подлежащее.",
  }),
  mcq({
    id: "rw-form-040",
    skill: "form",
    difficulty: "hard",
    passage: "The guide explained that the fortress had been built to protect traders, to store grain, and ______",
    prompt: PROMPTS.conventions,
    choices: ["for collecting taxes.", "collecting taxes.", "to collect taxes.", "taxes were collected there."],
    answer: "C",
    explanation:
      "Перечисление целей: to protect, to store, … — третий элемент тоже инфинитив с to: to collect (C). For collecting и collecting нарушают параллелизм, D — целое предложение.",
  }),

  // ───────────── Transitions
  mcq({
    id: "rw-transitions-031",
    skill: "transitions",
    difficulty: "easy",
    passage: "Cheetahs are the fastest land animals in the world. ______ they can run at top speed for only short distances before they must stop to rest.",
    prompt: PROMPTS.transition,
    choices: ["However,", "For example,", "Therefore,", "Likewise,"],
    answer: "A",
    explanation:
      "Самые быстрые — но выдерживают скорость недолго: противопоставление, However (A). For example вводит пример, Therefore — следствие, Likewise — сходство.",
  }),
  mcq({
    id: "rw-transitions-032",
    skill: "transitions",
    difficulty: "easy",
    passage: "The school started a garden club in September. ______ students had planted tomatoes, beans, and herbs in raised beds behind the gym.",
    prompt: PROMPTS.transition,
    choices: ["In contrast,", "For instance,", "By October,", "Nevertheless,"],
    answer: "C",
    explanation:
      "Сначала клуб открылся в сентябре, потом — к октябрю уже посадили грядки: нужна связь по времени, By October (C). In contrast и Nevertheless противопоставляют, For instance вводит пример.",
  }),
  mcq({
    id: "rw-transitions-033",
    skill: "transitions",
    difficulty: "easy",
    passage: "Many plants close their flowers at night. ______ the evening primrose opens its flowers in the evening and closes them by the next morning.",
    prompt: PROMPTS.transition,
    choices: ["Similarly,", "By contrast,", "As a result,", "For example,"],
    answer: "B",
    explanation:
      "Многие закрываются на ночь, а энотера, наоборот, раскрывается вечером: противопоставление, By contrast (B). Similarly и For example подошли бы, если бы энотера тоже закрывалась на ночь, As a result — следствие.",
  }),
  mcq({
    id: "rw-transitions-034",
    skill: "transitions",
    difficulty: "medium",
    passage:
      "The city's population doubled between 1990 and 2020. ______ the number of public schools grew by only 15 percent, leaving many classrooms overcrowded.",
    prompt: PROMPTS.transition,
    choices: ["For this reason,", "Likewise,", "In other words,", "Meanwhile,"],
    answer: "D",
    explanation:
      "Население удвоилось, а за то же время школ стало лишь на 15% больше — два одновременных процесса с контрастом: Meanwhile (D). For this reason — рост населения не причина слабого роста школ. Likewise — сходство, In other words — пересказ.",
  }),
  mcq({
    id: "rw-transitions-035",
    skill: "transitions",
    difficulty: "medium",
    passage:
      "Some spiders spin a completely new web every night. ______ many orb-weaver spiders eat their old webs before spinning fresh ones, recycling the silk's proteins.",
    prompt: PROMPTS.transition,
    choices: ["However,", "For example,", "Instead,", "Even so,"],
    answer: "B",
    explanation:
      "Пауки-кругопряды — пример тех, кто плетёт новую сеть каждую ночь: For example (B). However, Instead и Even so противопоставляют, а второе предложение продолжает первое.",
  }),
  mcq({
    id: "rw-transitions-036",
    skill: "transitions",
    difficulty: "medium",
    passage:
      "To test the new bridge design, engineers first built a model one-tenth the size of the real bridge. ______ they loaded the model with sandbags until it began to bend, recording the weight at each stage.",
    prompt: PROMPTS.transition,
    choices: ["Then,", "For instance,", "In contrast,", "Still,"],
    answer: "A",
    explanation:
      "Сначала (first) построили модель, затем нагружали её мешками: следующий шаг процесса — Then (A). For instance вводит пример, In contrast и Still противопоставляют.",
  }),
  mcq({
    id: "rw-transitions-037",
    skill: "transitions",
    difficulty: "medium",
    passage:
      "Critics praised the novel's vivid descriptions of mountain life. ______ several reviewers found its plot slow and its ending unconvincing.",
    prompt: PROMPTS.transition,
    choices: ["As a result,", "Similarly,", "For instance,", "At the same time,"],
    answer: "D",
    explanation:
      "Хвалили описания, но одновременно ругали сюжет: два противоположных отзыва о романе — At the same time (D). As a result — следствие (похвала не причина критики), Similarly и For instance продолжали бы похвалу.",
  }),
  mcq({
    id: "rw-transitions-038",
    skill: "transitions",
    difficulty: "hard",
    passage:
      "Many people assume that the first maps were made to help travelers find their way. Historian Elena Petrova argues that some of the earliest maps had a different purpose. ______ they recorded who owned which fields, helping rulers settle land disputes and collect taxes.",
    prompt: PROMPTS.transition,
    choices: ["In addition,", "Similarly,", "Specifically,", "Nonetheless,"],
    answer: "C",
    explanation:
      "Предыдущее предложение говорит о «другой цели», а следующее уточняет, какой именно: Specifically (C). In addition (A) — ловушка: третье предложение не добавляет новую мысль, а раскрывает уже названную. Similarly — сходство, Nonetheless — противопоставление.",
  }),
  mcq({
    id: "rw-transitions-039",
    skill: "transitions",
    difficulty: "hard",
    passage:
      "The new vaccine was highly effective in laboratory trials. Distributing it to remote villages, ______ proved difficult, because the vaccine had to be kept frozen at all times.",
    prompt: PROMPTS.transition,
    choices: ["however,", "therefore,", "for example,", "similarly,"],
    answer: "A",
    explanation:
      "Вакцина эффективна — но доставить её трудно: противопоставление, however (A). Слово стоит в середине предложения, но логика та же. Therefore — следствие (эффективность не причина трудностей), for example и similarly продолжают мысль.",
  }),
  mcq({
    id: "rw-transitions-040",
    skill: "transitions",
    difficulty: "hard",
    passage:
      "Early studies suggested that a certain diet lowered blood pressure in adults. Those studies, though, followed participants for only a few weeks. ______ researchers launched a five-year study to see whether the effect would last.",
    prompt: PROMPTS.transition,
    choices: ["Nevertheless,", "With this limitation in mind,", "Similarly,", "For example,"],
    answer: "B",
    explanation:
      "Короткий срок прежних исследований — их ограничение, и именно из-за него начали пятилетнее исследование: With this limitation in mind (B). Nevertheless — ловушка: новое исследование не идёт вопреки ограничению, а отвечает на него. Similarly и For example не передают причинную связь.",
  }),

  // ───────────── Rhetorical Synthesis
  mcq({
    id: "rw-synthesis-031",
    skill: "synthesis",
    difficulty: "easy",
    notes: [
      "The saiga is an antelope that lives on the steppes of Central Asia.",
      "It has a large, flexible nose.",
      "Its nose helps filter out dust in summer and warm cold air in winter.",
      "Saigas travel in large herds.",
      "In 2015, a disease killed many saigas.",
    ],
    prompt: SYNTH("explain the function of the saiga's nose"),
    choices: [
      "The saiga, an antelope of the Central Asian steppes, travels in large herds.",
      "The saiga has a large, flexible nose.",
      "In 2015, a disease killed many saigas.",
      "The saiga's large nose helps filter out dust in summer and warm cold air in winter.",
    ],
    answer: "D",
    explanation: "Цель — зачем нужен нос. Только D говорит о функции: фильтрует пыль и согревает воздух. B лишь описывает нос, A и C — о другом.",
  }),
  mcq({
    id: "rw-synthesis-032",
    skill: "synthesis",
    difficulty: "easy",
    notes: [
      "Medeu is an outdoor skating rink.",
      "It is located in the mountains near Almaty.",
      "It sits at an altitude of about 1,700 meters.",
      "It opened in 1972.",
      "Many speed-skating records have been set there.",
    ],
    prompt: SYNTH("emphasize the rink's location"),
    choices: [
      "Medeu, an outdoor skating rink, opened in 1972.",
      "Medeu is an outdoor skating rink located in the mountains near Almaty, at an altitude of about 1,700 meters.",
      "Many speed-skating records have been set at Medeu.",
      "Medeu is a famous outdoor skating rink.",
    ],
    answer: "B",
    explanation: "Цель — где находится каток. B называет и место (горы у Алматы), и высоту. A — год, C — рекорды, D — общая характеристика.",
  }),
  mcq({
    id: "rw-synthesis-033",
    skill: "synthesis",
    difficulty: "easy",
    notes: [
      "The Reading Bridge program pairs high school students with elementary school students.",
      "Each pair meets once a week.",
      "During meetings, they read picture books together.",
      "The program began in 2022 in Karaganda.",
      "More than 300 students have taken part.",
    ],
    prompt: SYNTH("describe what participants do in the program"),
    choices: [
      "The Reading Bridge program began in 2022 in Karaganda.",
      "More than 300 students have taken part in the Reading Bridge program.",
      "In the Reading Bridge program, high school students meet weekly with elementary school students to read picture books together.",
      "The Reading Bridge program is based in Karaganda.",
    ],
    answer: "C",
    explanation: "Цель — что делают участники. C описывает это: старшеклассники раз в неделю читают с младшими книжки с картинками. A и D — где и когда, B — сколько участников.",
  }),
  mcq({
    id: "rw-synthesis-034",
    skill: "synthesis",
    difficulty: "medium",
    notes: [
      "The snow leopard lives in the mountains of Central and South Asia.",
      "It wraps its long, thick tail around itself for warmth.",
      "The fennec fox lives in the Sahara Desert.",
      "Its very large ears help release body heat.",
      "Both animals have fur on the soles of their feet.",
    ],
    prompt: SYNTH("emphasize a similarity between the two animals"),
    choices: [
      "Both the snow leopard and the fennec fox have fur on the soles of their feet.",
      "The snow leopard lives in mountains, while the fennec fox lives in the Sahara Desert.",
      "The fennec fox's very large ears help release body heat.",
      "The snow leopard wraps its long, thick tail around itself for warmth.",
    ],
    answer: "A",
    explanation: "Цель — сходство. A говорит, что у обоих животных мех на подошвах лап. B — различие в среде обитания, C и D — каждое про одно животное.",
  }),
  mcq({
    id: "rw-synthesis-035",
    skill: "synthesis",
    difficulty: "medium",
    notes: [
      "A team of researchers studied honeybees in ten cities.",
      "They wanted to find out whether city bees are healthier than rural bees.",
      "They compared how many plant species the bees visited.",
      "City bees visited more plant species on average.",
      "The researchers think city gardens provide a greater variety of flowers.",
    ],
    prompt: SYNTH("present the aim of the research"),
    choices: [
      "City bees visited more plant species on average than rural bees.",
      "City gardens may provide bees with a greater variety of flowers.",
      "Researchers studied honeybees in ten cities to find out whether city bees are healthier than rural bees.",
      "Researchers compared how many plant species bees visited.",
    ],
    answer: "C",
    explanation: "Цель исследования — выяснить, здоровее ли городские пчёлы. Это есть только в C. A — результат, B — объяснение, D — метод.",
  }),
  mcq({
    id: "rw-synthesis-036",
    skill: "synthesis",
    difficulty: "medium",
    notes: [
      "Paper money came into wide use in China about a thousand years ago.",
      "It was lighter and easier to carry than coins.",
      "Coins were often made of copper or iron.",
      "Paper money could be printed in large amounts.",
      "When governments printed too much, prices rose sharply.",
    ],
    prompt: SYNTH("emphasize a disadvantage of paper money"),
    choices: [
      "Paper money was lighter and easier to carry than coins made of copper or iron.",
      "Paper money came into wide use in China about a thousand years ago.",
      "Paper money could be printed in large amounts, unlike coins.",
      "Because paper money could be printed in large amounts, governments that printed too much caused prices to rise sharply.",
    ],
    answer: "D",
    explanation:
      "Недостаток — избыток напечатанных денег вёл к росту цен. D связывает лёгкость печати с этим последствием. A — преимущество, B — история. C — ловушка: «можно печатать много» само по себе не недостаток, пока не сказано о последствиях.",
  }),
  mcq({
    id: "rw-synthesis-037",
    skill: "synthesis",
    difficulty: "hard",
    notes: [
      "Archaeologists excavated a 2,500-year-old burial mound in eastern Kazakhstan.",
      "Inside, they found gold ornaments shaped like deer and birds.",
      "Similar ornaments had previously been found only in Siberia, about 1,000 kilometers away.",
      "The find suggests the two regions were connected by trade or a shared culture.",
      "The ornaments are now displayed in a regional museum.",
    ],
    prompt: SYNTH("emphasize the significance of the find"),
    choices: [
      "Gold ornaments shaped like deer and birds were found in a 2,500-year-old burial mound and are now displayed in a regional museum.",
      "Gold ornaments found in a burial mound in eastern Kazakhstan resemble ones previously found only in Siberia, suggesting that the two regions were connected by trade or a shared culture.",
      "Archaeologists excavated a 2,500-year-old burial mound in eastern Kazakhstan.",
      "Similar gold ornaments had previously been found in Siberia, about 1,000 kilometers away.",
    ],
    answer: "B",
    explanation:
      "Значение находки — связь двух регионов. B объясняет её: украшения похожи на сибирские, значит, регионы были связаны. A описывает находку и музей без значения, C — только раскопки, D — только Сибирь без вывода.",
  }),
  mcq({
    id: "rw-synthesis-038",
    skill: "synthesis",
    difficulty: "hard",
    notes: [
      "Researchers tested three ways of teaching vocabulary: flashcards, reading stories, and games.",
      "Each method was used with a different group of 40 students.",
      "After a month, all three groups had learned about the same number of words.",
      "Students in the games group said they enjoyed learning the most.",
      "The study took place at a school in Aktobe.",
    ],
    prompt: SYNTH("present the study's overall finding about the effectiveness of the three methods"),
    choices: [
      "After a month, students taught vocabulary with flashcards, stories, or games had all learned about the same number of words.",
      "Students who learned vocabulary through games enjoyed learning the most.",
      "Researchers tested three ways of teaching vocabulary to groups of 40 students.",
      "The study, which took place in Aktobe, compared flashcards, stories, and games.",
    ],
    answer: "A",
    explanation:
      "Вопрос — об эффективности методов, а она одинаковая: через месяц все группы выучили примерно одно и то же. Это A. B — ловушка: удовольствие от обучения — не эффективность. C и D описывают метод исследования, а не вывод.",
  }),
  mcq({
    id: "rw-synthesis-039",
    skill: "synthesis",
    difficulty: "hard",
    notes: [
      "A study followed 500 adults who began practicing meditation.",
      "After six months, most participants said they were sleeping better.",
      "The study relied on participants' own reports of their sleep.",
      "No sleep-tracking devices were used.",
      "The researchers plan a follow-up study using sleep trackers.",
    ],
    prompt: SYNTH("present the study's result while acknowledging a limitation of the study"),
    choices: [
      "After six months of meditation, most of the 500 adults in the study said they were sleeping better.",
      "The researchers plan a follow-up study that will use sleep trackers.",
      "The study of 500 adults relied on participants' own reports rather than on sleep-tracking devices.",
      "Most of the 500 adults in the study reported sleeping better after six months of meditation, though the study relied on participants' own reports rather than sleep-tracking devices.",
    ],
    answer: "D",
    explanation:
      "Нужны и результат, и ограничение. D говорит и то и другое: большинство спят лучше, но это лишь их собственные отчёты. A — результат без ограничения, C — ограничение без результата, B — планы на будущее.",
  }),
  mcq({
    id: "rw-synthesis-040",
    skill: "synthesis",
    difficulty: "hard",
    notes: [
      "The Great Green Wall is a project to plant trees and restore land in Africa.",
      "It runs along the southern edge of the Sahara Desert.",
      "It is planned to stretch about 8,000 kilometers.",
      "More than 20 countries are involved.",
      "The project began in 2007.",
    ],
    prompt: SYNTH("emphasize the scale of the project"),
    choices: [
      "The Great Green Wall, which began in 2007, is a project to plant trees and restore land in Africa.",
      "The Great Green Wall runs along the southern edge of the Sahara Desert.",
      "Involving more than 20 countries, the Great Green Wall is planned to stretch about 8,000 kilometers along the southern edge of the Sahara Desert.",
      "The Great Green Wall is a land-restoration project in Africa.",
    ],
    answer: "C",
    explanation:
      "Масштаб — это длина и число стран. C называет и 8 000 км, и более 20 стран. A — год и цель, B — только расположение, D — общее описание без масштаба.",
  }),
];

import "server-only";
import { mcq, PROMPTS } from "@/lib/course/build";
import type { Question } from "@/lib/sat/types";

const SYNTH = (goal: string) =>
  `The student wants to ${goal}. Which choice most effectively uses relevant information from the notes to accomplish this goal?`;

/** Партия 19: Standard English Conventions и Expression of Ideas (по 10 задач). */
export const RW_SET_19: Question[] = [
  // ───────────── Boundaries
  mcq({
    id: "rw-boundaries-051",
    skill: "boundaries",
    difficulty: "easy",
    passage: "The Tien Shan mountain range stretches across several Central Asian ______ its highest peak rises more than 7,000 meters above sea level.",
    prompt: PROMPTS.conventions,
    choices: ["countries,", "countries;", "countries", "countries, which"],
    answer: "B",
    explanation:
      "Два самостоятельных предложения без союза соединяет точка с запятой (B). Запятая — comma splice (A), без знака — run-on (C), «which» ломает вторую часть (D).",
  }),
  mcq({
    id: "rw-boundaries-052",
    skill: "boundaries",
    difficulty: "easy",
    passage: "After the long winter ______ the first green shoots finally appeared in the school garden.",
    prompt: PROMPTS.conventions,
    choices: ["months;", "months.", "months:", "months,"],
    answer: "D",
    explanation:
      "«After the long winter months» — вводная фраза, а не предложение. После неё ставится запятая (D). Точка с запятой, точка и двоеточие оставляют её обрывком.",
  }),
  mcq({
    id: "rw-boundaries-053",
    skill: "boundaries",
    difficulty: "easy",
    passage: "The village festival offered three kinds of ______ traditional dances, live music, and storytelling for children.",
    prompt: PROMPTS.conventions,
    choices: ["entertainment:", "entertainment;", "entertainment, which", "entertainment. Traditional"],
    answer: "A",
    explanation:
      "После полного предложения идёт список, раскрывающий «three kinds», — двоеточие (A). Точка с запятой требует полного предложения после себя (B), «which» ломает фразу (C), точка оставляет список без сказуемого (D).",
  }),
  mcq({
    id: "rw-boundaries-054",
    skill: "boundaries",
    difficulty: "medium",
    passage:
      "Engineer Bolat ______ who designed the region's first solar-powered school, was honored at a national ceremony last year.",
    prompt: PROMPTS.conventions,
    choices: ["Seitkali;", "Seitkali—", "Seitkali,", "Seitkali"],
    answer: "C",
    explanation:
      "Вставка «who designed the region's first solar-powered school» закрыта запятой перед «was» — открыть её тоже нужно запятой (C). Тире не парное к запятой (B), точка с запятой разрывает предложение (A), без знака вставка не открыта (D).",
  }),
  mcq({
    id: "rw-boundaries-055",
    skill: "boundaries",
    difficulty: "medium",
    passage:
      "The museum's newest exhibit, which opened last ______ features clothing, jewelry, and tools from ancient nomadic cultures.",
    prompt: PROMPTS.conventions,
    choices: ["month;", "month,", "month", "month—"],
    answer: "B",
    explanation:
      "Вставка «which opened last month» открыта запятой — закрыть её нужно тоже запятой (B). Точка с запятой разрывает подлежащее и сказуемое (A), без знака вставка не закрыта (C), тире не парное к запятой (D).",
  }),
  mcq({
    id: "rw-boundaries-056",
    skill: "boundaries",
    difficulty: "medium",
    passage: "The road to the village was blocked by deep ______ the delivery truck had to take a longer route through the hills.",
    prompt: PROMPTS.conventions,
    choices: ["snow, so", "snow so,", "snow, so,", "snow; so,"],
    answer: "A",
    explanation:
      "Два самостоятельных предложения соединены союзом «so»: запятая перед союзом, после него — ничего (A). Запятая после «so» (B, C, D) лишняя, а точка с запятой вместе с союзом (D) избыточна.",
  }),
  mcq({
    id: "rw-boundaries-057",
    skill: "boundaries",
    difficulty: "hard",
    passage: "Many early cameras required long exposure ______ had to sit perfectly still for several minutes while a photograph was taken.",
    prompt: PROMPTS.conventions,
    choices: ["times, subjects", "times subjects", "times, and, subjects", "times, so subjects"],
    answer: "D",
    explanation:
      "Два самостоятельных предложения, второе — следствие первого: «, so» правильно их соединяет (D). A — comma splice, B — run-on, C ставит лишнюю запятую после «and».",
  }),
  mcq({
    id: "rw-boundaries-058",
    skill: "boundaries",
    difficulty: "hard",
    passage:
      "The historian's latest book—a study of how maps shaped the way people imagined distant ______ became an unexpected bestseller.",
    prompt: PROMPTS.conventions,
    choices: ["lands,", "lands—", "lands;", "lands"],
    answer: "B",
    explanation:
      "Уточнение о книге открыто тире — закрыть его нужно тоже тире (B). Запятая не парная к тире (A), точка с запятой разрывает подлежащее и сказуемое (C), без знака вставка не закрыта (D).",
  }),
  mcq({
    id: "rw-boundaries-059",
    skill: "boundaries",
    difficulty: "hard",
    passage: "Of the poet's four collections, the one called ______ won a national prize in 2019.",
    prompt: PROMPTS.conventions,
    choices: ["Salt Wind,", "Salt Wind—", "Salt Wind", "Salt Wind;"],
    answer: "C",
    explanation:
      "Сборников четыре, и название указывает, какой именно получил премию, — это обязательная (ограничительная) часть, её не выделяют знаками (C). Запятая или тире (A, B) сделали бы название необязательным и разорвали подлежащее и сказуемое, точка с запятой (D) разрывает предложение.",
  }),
  mcq({
    id: "rw-boundaries-060",
    skill: "boundaries",
    difficulty: "hard",
    passage: "The researchers set out to answer a simple ______ do bees prefer flowers that are easier to land on?",
    prompt: PROMPTS.conventions,
    choices: ["question,", "question:", "question;", "question"],
    answer: "B",
    explanation:
      "Первая часть — полное предложение, а дальше идёт сам вопрос, который она объявляет. Двоеточие (B) вводит такое пояснение. Запятая — comma splice (A), точка с запятой (C) не вводит пояснение, без знака (D) — run-on.",
  }),

  // ───────────── Form, Structure, and Sense
  mcq({
    id: "rw-form-051",
    skill: "form",
    difficulty: "easy",
    passage: "The flowers in the window box ______ every morning as soon as the sun reaches them.",
    prompt: PROMPTS.conventions,
    choices: ["opens", "has opened", "open", "is opening"],
    answer: "C",
    explanation:
      "Подлежащее — flowers (множественное), «every morning» — регулярное действие: open (C). Opens, has opened и is opening — формы единственного числа; ловушка — «box» рядом.",
  }),
  mcq({
    id: "rw-form-052",
    skill: "form",
    difficulty: "easy",
    passage: "Next summer, my cousins from Kostanay ______ us in Almaty for two weeks.",
    prompt: PROMPTS.conventions,
    choices: ["visited", "will visit", "have visited", "were visiting"],
    answer: "B",
    explanation: "«Next summer» — будущее время: will visit (B). Остальные формы — прошедшее или настоящее совершенное.",
  }),
  mcq({
    id: "rw-form-053",
    skill: "form",
    difficulty: "easy",
    passage: "The teacher thanked the students for ______ help in organizing the school science fair.",
    prompt: PROMPTS.conventions,
    choices: ["they're", "there", "its", "their"],
    answer: "D",
    explanation:
      "Помощь принадлежит ученикам — притяжательное множественного числа their (D). They're = they are, there — «там», its — единственное число.",
  }),
  mcq({
    id: "rw-form-054",
    skill: "form",
    difficulty: "medium",
    passage: "The collection of rare stamps, which includes several from the 1800s, ______ now displayed in the town museum.",
    prompt: PROMPTS.conventions,
    choices: ["is", "are", "have been", "were"],
    answer: "A",
    explanation:
      "Подлежащее — collection (одна коллекция), «now» — настоящее время: is (A). Are, have been и were — множественное число; ловушка — «stamps» рядом.",
  }),
  mcq({
    id: "rw-form-055",
    skill: "form",
    difficulty: "medium",
    passage: "If the team ______ more time to prepare, it would have won the regional competition.",
    prompt: PROMPTS.conventions,
    choices: ["has", "had had", "would have", "has had"],
    answer: "B",
    explanation:
      "«Would have won» — нереальное условие в прошлом, в части с «if» нужно предпрошедшее: had had (B). Has и has had — настоящее время, would have в части с «if» не ставится.",
  }),
  mcq({
    id: "rw-form-056",
    skill: "form",
    difficulty: "medium",
    passage: "The two ______ beehives were placed at the edge of the orchard so that the bees could easily reach the apple blossoms.",
    prompt: PROMPTS.conventions,
    choices: ["farmer's", "farmers", "farmers'", "farmers's"],
    answer: "C",
    explanation:
      "Ульи принадлежат двум фермерам — притяжательный падеж множественного числа: farmers' (C). Farmer's — один фермер, farmers — без принадлежности, farmers's — неверная форма.",
  }),
  mcq({
    id: "rw-form-057",
    skill: "form",
    difficulty: "hard",
    passage: "Built in the twelfth century, ______",
    prompt: PROMPTS.conventions,
    choices: [
      "tourists visit the stone tower every summer.",
      "the town's residents are proud of the stone tower.",
      "it is the oldest building in the town, the stone tower.",
      "the stone tower is the oldest building in the town.",
    ],
    answer: "D",
    explanation:
      "«Built in the twelfth century» описывает то, что построили, — башню. Сразу после запятой должно стоять «the stone tower» (D). В A построены туристы, в B — жители, в C — «it» (висячий оборот).",
  }),
  mcq({
    id: "rw-form-058",
    skill: "form",
    difficulty: "hard",
    passage: "In each hiker's backpack, there ______ a map, a compass, and two bottles of water.",
    prompt: PROMPTS.conventions,
    choices: ["are", "is", "was", "has been"],
    answer: "A",
    explanation:
      "После «there» подлежащее стоит после глагола: «a map, a compass, and two bottles» — несколько предметов, множественное число: are (A). Is, was и has been — единственное число; ловушка — «backpack» и первый элемент списка «a map».",
  }),
  mcq({
    id: "rw-form-059",
    skill: "form",
    difficulty: "hard",
    passage: "Neither the director nor the actors ______ willing to comment on the film's surprising ending at yesterday's press conference.",
    prompt: PROMPTS.conventions,
    choices: ["was", "were", "is", "has been"],
    answer: "B",
    explanation:
      "С «neither … nor» глагол согласуется с ближайшим подлежащим — actors (множественное), а «yesterday» — прошедшее: were (B). Was, is и has been — единственное число и подошли бы, только если бы последним стоял «the director».",
  }),
  mcq({
    id: "rw-form-060",
    skill: "form",
    difficulty: "hard",
    passage: "Students who study in several short sessions often remember more of the material than ______",
    prompt: PROMPTS.conventions,
    choices: [
      "studying in one long session.",
      "a long session.",
      "when they study in one long session does.",
      "students who study in one long session.",
    ],
    answer: "D",
    explanation:
      "Сравнивать нужно учеников с учениками: «than students who study in one long session» (D). A и B сравнивают учеников с занятием, C — неграмматичная конструкция.",
  }),

  // ───────────── Transitions
  mcq({
    id: "rw-transitions-051",
    skill: "transitions",
    difficulty: "easy",
    passage: "Tigers are strong swimmers and often cool off in rivers and lakes. ______ most house cats avoid water whenever they can.",
    prompt: PROMPTS.transition,
    choices: ["In contrast,", "Similarly,", "For example,", "As a result,"],
    answer: "A",
    explanation:
      "Тигры любят воду, а домашние кошки её избегают: противопоставление, In contrast (A). Similarly и For example продолжали бы мысль, As a result — следствие.",
  }),
  mcq({
    id: "rw-transitions-052",
    skill: "transitions",
    difficulty: "easy",
    passage: "Mariam practiced her speech every evening for a week. ______ she delivered it confidently at the school assembly.",
    prompt: PROMPTS.transition,
    choices: ["However,", "For instance,", "As a result,", "In contrast,"],
    answer: "C",
    explanation:
      "Репетировала неделю → выступила уверенно: следствие, As a result (C). However и In contrast противопоставляют, For instance вводит пример.",
  }),
  mcq({
    id: "rw-transitions-053",
    skill: "transitions",
    difficulty: "easy",
    passage: "Many plants can be grown indoors. ______ herbs like basil and mint grow well on a sunny windowsill.",
    prompt: PROMPTS.transition,
    choices: ["However,", "For example,", "Instead,", "Even so,"],
    answer: "B",
    explanation:
      "Базилик и мята — примеры растений, которые растут в доме: For example (B). However, Instead и Even so противопоставляют.",
  }),
  mcq({
    id: "rw-transitions-054",
    skill: "transitions",
    difficulty: "easy",
    passage: "The museum was closed for repairs for six months. ______ it reopened with new lighting and two expanded galleries.",
    prompt: PROMPTS.transition,
    choices: ["For example,", "Similarly,", "In contrast,", "Finally,"],
    answer: "D",
    explanation:
      "Полгода ремонта, и наконец музей открылся: завершение периода — Finally (D). For example вводит пример, Similarly — сходство, In contrast — противопоставление.",
  }),
  mcq({
    id: "rw-transitions-055",
    skill: "transitions",
    difficulty: "medium",
    passage: "The first version of the school's robot could only move forward in a straight line. ______ the second version could turn, climb small steps, and avoid obstacles.",
    prompt: PROMPTS.transition,
    choices: ["Similarly,", "For example,", "By contrast,", "Therefore,"],
    answer: "C",
    explanation:
      "Первая версия умела только ехать вперёд, вторая — гораздо больше: противопоставление версий, By contrast (C). Similarly и For example продолжали бы мысль, Therefore — следствие.",
  }),
  mcq({
    id: "rw-transitions-056",
    skill: "transitions",
    difficulty: "medium",
    passage:
      "Researchers wanted to know how long a certain desert plant could survive without water. ______ they stopped watering a group of the plants and recorded how many were still alive each week.",
    prompt: PROMPTS.transition,
    choices: ["To find out,", "Nevertheless,", "In contrast,", "Likewise,"],
    answer: "A",
    explanation:
      "Сначала вопрос, затем способ на него ответить: To find out (A). Nevertheless и In contrast противопоставляют, Likewise — сходство.",
  }),
  mcq({
    id: "rw-transitions-057",
    skill: "transitions",
    difficulty: "hard",
    passage:
      "The town's population has stayed about the same for twenty years. The number of children attending its schools, ______ has fallen by nearly a third as families have grown smaller.",
    prompt: PROMPTS.transition,
    choices: ["therefore,", "however,", "for example,", "similarly,"],
    answer: "B",
    explanation:
      "Население стабильно, а детей в школах стало заметно меньше: противопоставление, however (B). Слово стоит внутри предложения, но логика та же. Therefore — следствие (стабильность не причина падения), for example и similarly продолжали бы мысль о стабильности.",
  }),
  mcq({
    id: "rw-transitions-058",
    skill: "transitions",
    difficulty: "hard",
    passage:
      "Some critics dismissed the photographer's early work as simple snapshots of daily life. ______ those same images are now valued by historians as rare records of how ordinary people lived in the 1950s.",
    prompt: PROMPTS.transition,
    choices: ["Similarly,", "As a result,", "For instance,", "Ironically,"],
    answer: "D",
    explanation:
      "Именно за то, за что снимки ругали (простые сцены быта), их теперь ценят: неожиданный поворот, Ironically (D). Similarly и For instance продолжали бы критику. As a result — ловушка: ценность снимков не следствие критики.",
  }),
  mcq({
    id: "rw-transitions-059",
    skill: "transitions",
    difficulty: "hard",
    passage:
      "Scientists once thought that the deep ocean floor was nearly lifeless. ______ they had few ways to observe it directly. When submersibles began exploring these depths, they found thriving communities of animals.",
    prompt: PROMPTS.transition,
    choices: ["Instead,", "Nevertheless,", "At the time,", "As a result,"],
    answer: "C",
    explanation:
      "Второе предложение объясняет обстоятельства того времени, когда учёные так думали: At the time (C). Instead и Nevertheless противопоставляют. As a result — ловушка: отсутствие приборов не следствие их мнения, скорее наоборот.",
  }),
  mcq({
    id: "rw-transitions-060",
    skill: "transitions",
    difficulty: "hard",
    passage:
      "The new medicine reduced symptoms in most patients during the trial. ______ a small number of patients experienced side effects severe enough that they had to stop taking it.",
    prompt: PROMPTS.transition,
    choices: ["Therefore,", "Even so,", "Similarly,", "In other words,"],
    answer: "B",
    explanation:
      "Лекарство помогло большинству, но у некоторых были серьёзные побочные эффекты: уступка, Even so (B). Therefore — следствие, Similarly — сходство, In other words — пересказ.",
  }),

  // ───────────── Rhetorical Synthesis
  mcq({
    id: "rw-synthesis-051",
    skill: "synthesis",
    difficulty: "easy",
    notes: [
      "Big Almaty Lake is a mountain lake near Almaty.",
      "It lies about 2,500 meters above sea level.",
      "Its water is a bright turquoise color.",
      "The color comes from fine minerals carried by glacier water.",
      "The lake supplies drinking water to the city.",
    ],
    prompt: SYNTH("explain why the lake's water is turquoise"),
    choices: [
      "Big Almaty Lake lies about 2,500 meters above sea level.",
      "Big Almaty Lake supplies drinking water to the city of Almaty.",
      "Big Almaty Lake is a mountain lake near Almaty.",
      "Big Almaty Lake's bright turquoise color comes from fine minerals carried by glacier water.",
    ],
    answer: "D",
    explanation: "Цель — почему вода бирюзовая. Только D называет причину: минералы из ледниковой воды. Остальные — высота, водоснабжение и расположение.",
  }),
  mcq({
    id: "rw-synthesis-052",
    skill: "synthesis",
    difficulty: "easy",
    notes: [
      "The Steppe Readers book club meets every Thursday.",
      "It was founded by students at a school in Taraz.",
      "Members read one book each month.",
      "Members vote to choose the next book.",
      "The club has 25 members.",
    ],
    prompt: SYNTH("explain how the club chooses its books"),
    choices: [
      "The Steppe Readers book club meets every Thursday.",
      "Members of the Steppe Readers book club vote to choose the next book they will read.",
      "The Steppe Readers book club has 25 members.",
      "The Steppe Readers book club was founded by students in Taraz.",
    ],
    answer: "B",
    explanation: "Цель — как выбирают книги. Только B: участники голосуют. Остальные — расписание, число участников и основатели.",
  }),
  mcq({
    id: "rw-synthesis-053",
    skill: "synthesis",
    difficulty: "easy",
    notes: [
      "Geologist Arman Tulegenov studies earthquakes.",
      "He works in Almaty.",
      "Almaty lies in an area with frequent earthquakes.",
      "Tulegenov uses sensors buried underground.",
      "The sensors measure tiny movements of the ground.",
    ],
    prompt: SYNTH("describe what Tulegenov's sensors do"),
    choices: [
      "Geologist Arman Tulegenov works in Almaty, an area with frequent earthquakes.",
      "Arman Tulegenov is a geologist who studies earthquakes.",
      "Tulegenov's underground sensors measure tiny movements of the ground.",
      "Tulegenov's sensors are buried underground.",
    ],
    answer: "C",
    explanation: "Цель — что делают датчики. C отвечает: измеряют мельчайшие движения земли. D говорит лишь, где они находятся, A и B — об учёном.",
  }),
  mcq({
    id: "rw-synthesis-054",
    skill: "synthesis",
    difficulty: "medium",
    notes: [
      "Kazakhstan's capital moved from Almaty to Astana in 1997.",
      "Almaty lies near high mountains in the southeast of the country.",
      "Astana lies on the flat steppe in the north.",
      "Almaty is the country's largest city.",
      "Astana is home to many government buildings.",
    ],
    prompt: SYNTH("contrast the geographic settings of the two cities"),
    choices: [
      "While Almaty lies near high mountains in the southeast, Astana lies on the flat steppe in the north.",
      "Kazakhstan's capital moved from Almaty to Astana in 1997.",
      "Almaty is the country's largest city, while Astana is home to many government buildings.",
      "Astana lies on the flat steppe in the north of Kazakhstan.",
    ],
    answer: "A",
    explanation:
      "Нужен контраст географии. A сравнивает: Алматы у гор на юго-востоке, Астана — в степи на севере. C — ловушка: контраст есть, но не географический (размер и правительство). B — история, D — только Астана.",
  }),
  mcq({
    id: "rw-synthesis-055",
    skill: "synthesis",
    difficulty: "medium",
    notes: [
      "Researchers studied 200 students learning to play the piano.",
      "Half had one long lesson with a teacher each week.",
      "The other half had two shorter lessons each week, for the same total time.",
      "After three months, the students with two shorter lessons played more accurately.",
      "The study took place at a music school in Shymkent.",
    ],
    prompt: SYNTH("present the study's main finding"),
    choices: [
      "Researchers studied 200 students learning to play the piano in Shymkent.",
      "Half of the students in the study had one long piano lesson each week.",
      "The study compared one long weekly lesson with two shorter weekly lessons.",
      "After three months, piano students who had two shorter lessons each week played more accurately than those who had one long lesson for the same total time.",
    ],
    answer: "D",
    explanation: "Главный результат — две короткие репетиции лучше одной длинной при том же времени. Это D. A, B и C описывают участников и метод, но не результат.",
  }),
  mcq({
    id: "rw-synthesis-056",
    skill: "synthesis",
    difficulty: "medium",
    notes: [
      "Kazakh and Kyrgyz are both Turkic languages.",
      "They share many words and grammatical features.",
      "Speakers of the two languages can often understand each other.",
      "Kazakh is spoken mainly in Kazakhstan.",
      "Kyrgyz is spoken mainly in Kyrgyzstan.",
    ],
    prompt: SYNTH("emphasize a similarity between the two languages"),
    choices: [
      "Kazakh and Kyrgyz are closely related Turkic languages that share many words and grammatical features.",
      "Kazakh is spoken mainly in Kazakhstan, while Kyrgyz is spoken mainly in Kyrgyzstan.",
      "Kyrgyz is a Turkic language spoken in Kyrgyzstan.",
      "Kazakh is spoken mainly in Kazakhstan.",
    ],
    answer: "A",
    explanation: "Цель — сходство. A: оба тюркские, у них много общих слов и грамматики. B — различие в территории, C и D — по одному языку.",
  }),
  mcq({
    id: "rw-synthesis-057",
    skill: "synthesis",
    difficulty: "hard",
    notes: [
      "Archaeologist Dana Seitova studied a medieval town in southern Kazakhstan.",
      "She found coins from China, Persia, and Byzantium in the town's market area.",
      "She also found workshops for making glass and ceramics.",
      "She concluded that the town was an important center of trade and crafts.",
      "The town was abandoned in the 1400s.",
    ],
    prompt: SYNTH("present Seitova's conclusion along with the evidence that supports it"),
    choices: [
      "Archaeologist Dana Seitova concluded that a medieval town in southern Kazakhstan was an important center of trade and crafts.",
      "Coins from China, Persia, and Byzantium, along with glass and ceramic workshops, led archaeologist Dana Seitova to conclude that a medieval town in southern Kazakhstan was an important center of trade and crafts.",
      "A medieval town in southern Kazakhstan, which was abandoned in the 1400s, contained coins from China, Persia, and Byzantium.",
      "Archaeologist Dana Seitova found glass and ceramic workshops in a medieval town.",
    ],
    answer: "B",
    explanation:
      "Нужны и вывод, и доказательства. B связывает монеты из трёх стран и мастерские с выводом о торговом и ремесленном центре. A — вывод без доказательств, C и D — доказательства без вывода.",
  }),
  mcq({
    id: "rw-synthesis-058",
    skill: "synthesis",
    difficulty: "hard",
    notes: [
      "Scientists once estimated the age of trees by counting rings in a cut trunk.",
      "This method required cutting down the tree.",
      "A newer method uses a thin drill to remove a narrow core of wood.",
      "The core shows the tree's rings.",
      "The tree survives the process.",
    ],
    prompt: SYNTH("explain how the newer method avoids a drawback of the older one"),
    choices: [
      "Scientists can estimate the age of a tree by counting its rings.",
      "A newer method of dating trees uses a thin drill to remove a narrow core of wood that shows the rings.",
      "Unlike counting rings in a cut trunk, which required cutting down the tree, the newer method removes only a narrow core of wood, so the tree survives.",
      "Counting rings in a cut trunk required cutting down the tree.",
    ],
    answer: "C",
    explanation:
      "Нужно связать недостаток старого метода (дерево рубили) с тем, как новый его избегает (берут тонкий керн, дерево живёт). Это C. A — общий факт, B — новый метод без сравнения, D — только недостаток.",
  }),
  mcq({
    id: "rw-synthesis-059",
    skill: "synthesis",
    difficulty: "hard",
    notes: [
      "Electric buses produce no exhaust on city streets.",
      "They are much quieter than diesel buses.",
      "They cost more to buy than diesel buses.",
      "Their batteries need several hours to recharge.",
      "Several cities have begun adding them to their fleets.",
    ],
    prompt: SYNTH("emphasize a benefit of electric buses while acknowledging a drawback"),
    choices: [
      "Electric buses produce no exhaust and are much quieter than diesel buses.",
      "Electric buses cost more to buy than diesel buses, and their batteries take hours to recharge.",
      "Several cities have begun adding electric buses to their fleets.",
      "Although electric buses cost more to buy than diesel buses, they produce no exhaust on city streets.",
    ],
    answer: "D",
    explanation:
      "Нужны и преимущество, и недостаток, причём акцент на преимуществе. D признаёт цену («although») и подчёркивает отсутствие выхлопа. A — только плюсы, B — только минусы, C — ни того ни другого.",
  }),
  mcq({
    id: "rw-synthesis-060",
    skill: "synthesis",
    difficulty: "hard",
    notes: [
      "An urban heat island is a city area that is warmer than its surroundings.",
      "It forms when pavement and buildings absorb and hold heat.",
      "A study measured temperatures in and around a large city.",
      "On summer nights, the city center was up to 5°C warmer than nearby rural areas.",
      "Parks inside the city were cooler than the surrounding streets.",
    ],
    prompt: SYNTH("present the study's finding to an audience unfamiliar with urban heat islands"),
    choices: [
      "A study found that on summer nights a large city's center was up to 5°C warmer than nearby rural areas—an example of an urban heat island, a city area warmer than its surroundings.",
      "On summer nights, the city center was up to 5°C warmer than nearby rural areas.",
      "An urban heat island forms when pavement and buildings absorb and hold heat.",
      "Parks inside the city were cooler than the surrounding streets.",
    ],
    answer: "A",
    explanation:
      "Незнакомой аудитории нужно и результат, и объяснение термина. A даёт оба. B — результат без термина, C — объяснение без результата, D — побочная деталь.",
  }),
];

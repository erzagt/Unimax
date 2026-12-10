import "server-only";
import { mcq, PROMPTS } from "@/lib/course/build";
import type { Question } from "@/lib/sat/types";

const SYNTH = (goal: string) =>
  `The student wants to ${goal}. Which choice most effectively uses relevant information from the notes to accomplish this goal?`;

/** Партия 16: Standard English Conventions и Expression of Ideas (по 10 задач). */
export const RW_SET_16: Question[] = [
  // ───────────── Boundaries
  mcq({
    id: "rw-boundaries-041",
    skill: "boundaries",
    difficulty: "easy",
    passage: "The Caspian Sea is the largest inland body of water on ______ its shores border five countries, including Kazakhstan.",
    prompt: PROMPTS.conventions,
    choices: ["Earth,", "Earth;", "Earth", "Earth, which"],
    answer: "B",
    explanation:
      "Два самостоятельных предложения без союза соединяет точка с запятой (B). Запятая — comma splice (A), без знака — run-on (C), «which» ломает вторую часть (D).",
  }),
  mcq({
    id: "rw-boundaries-042",
    skill: "boundaries",
    difficulty: "easy",
    passage: "During the summer of ______ the research team mapped more than two hundred caves in the mountains.",
    prompt: PROMPTS.conventions,
    choices: ["2024;", "2024:", "2024,", "2024."],
    answer: "C",
    explanation:
      "«During the summer of 2024» — вводная фраза, а не предложение. После неё ставится запятая (C). Точка с запятой, двоеточие и точка оставляют её обрывком.",
  }),
  mcq({
    id: "rw-boundaries-043",
    skill: "boundaries",
    difficulty: "easy",
    passage: "Our literature class read three novels this ______ a mystery, a science fiction story, and a historical novel.",
    prompt: PROMPTS.conventions,
    choices: ["term:", "term;", "term, which", "term. A"],
    answer: "A",
    explanation:
      "После полного предложения идёт список, раскрывающий «three novels», — двоеточие (A). Точка с запятой требует полного предложения после себя (B), «which» ломает фразу (C), точка оставляет список без сказуемого (D).",
  }),
  mcq({
    id: "rw-boundaries-044",
    skill: "boundaries",
    difficulty: "easy",
    passage:
      "Daniyar's science ______ a model of a wind turbine made from recycled plastic, won first prize at the regional fair.",
    prompt: PROMPTS.conventions,
    choices: ["project;", "project:", "project", "project,"],
    answer: "D",
    explanation:
      "Уточнение «a model of a wind turbine…» закрыто запятой перед «won» — открыть его нужно тоже запятой (D). Точка с запятой и двоеточие отрывают подлежащее от сказуемого, без знака уточнение не выделено.",
  }),
  mcq({
    id: "rw-boundaries-045",
    skill: "boundaries",
    difficulty: "medium",
    passage: "The students who volunteered to clean the riverbank last ______ collected more than forty bags of trash.",
    prompt: PROMPTS.conventions,
    choices: ["weekend,", "weekend", "weekend;", "weekend—"],
    answer: "B",
    explanation:
      "Длинное подлежащее «The students who volunteered … last weekend» и сказуемое «collected» знаком не разделяются (B). Запятая, точка с запятой и тире (A, C, D) разрывают подлежащее и сказуемое — ловушка из-за длины подлежащего.",
  }),
  mcq({
    id: "rw-boundaries-046",
    skill: "boundaries",
    difficulty: "medium",
    passage: "The hikers had planned to reach the summit by ______ a sudden storm forced them to turn back halfway.",
    prompt: PROMPTS.conventions,
    choices: ["noon, but", "noon but,", "noon, but,", "noon; but,"],
    answer: "A",
    explanation:
      "Два самостоятельных предложения соединены союзом «but»: запятая ставится перед союзом, после него — ничего (A). Запятая после «but» (B, C, D) лишняя, а точка с запятой вместе с союзом (D) избыточна.",
  }),
  mcq({
    id: "rw-boundaries-047",
    skill: "boundaries",
    difficulty: "medium",
    passage:
      "Altyn-Emel National ______ known for its enormous \"singing\" sand dune, attracts thousands of visitors every year.",
    prompt: PROMPTS.conventions,
    choices: ["Park;", "Park—", "Park,", "Park"],
    answer: "C",
    explanation:
      "Вставка «known for its enormous singing sand dune» закрыта запятой перед «attracts» — открыть её тоже нужно запятой (C). Тире не парное к запятой (B), точка с запятой разрывает предложение (A), без знака вставка не открыта (D).",
  }),
  mcq({
    id: "rw-boundaries-048",
    skill: "boundaries",
    difficulty: "hard",
    passage:
      "In 1965, the town built a small observatory on the hill above ______ later, astronomers working there discovered two previously unknown asteroids.",
    prompt: PROMPTS.conventions,
    choices: ["the river, decades", "the river decades", "the river, which decades", "the river; decades"],
    answer: "D",
    explanation:
      "«Decades later, astronomers … discovered…» — самостоятельное предложение. Без союза два предложения соединяет точка с запятой (D). A — comma splice, B — run-on. C — «which» оставляет придаточное без связи: астрономы ничего не делают «с рекой», предложение разваливается.",
  }),
  mcq({
    id: "rw-boundaries-049",
    skill: "boundaries",
    difficulty: "hard",
    passage: "Each hiker's emergency kit ______ a compass, a map, a flashlight, and a whistle.",
    prompt: PROMPTS.conventions,
    choices: ["contained:", "contained", "contained;", "contained—"],
    answer: "B",
    explanation:
      "Список — дополнение к глаголу «contained», между глаголом и дополнением знак не ставится (B). Двоеточие (A) — частая ловушка: его ставят перед списком только после полного предложения, а «Each hiker's emergency kit contained» без дополнения не закончено. Точка с запятой и тире тоже разрывают глагол и дополнение.",
  }),
  mcq({
    id: "rw-boundaries-050",
    skill: "boundaries",
    difficulty: "hard",
    passage:
      "The researchers' ______ the lake had been formed by a meteorite impact rather than by a glacier—surprised many geologists.",
    prompt: PROMPTS.conventions,
    choices: ["conclusion—that", "conclusion, that", "conclusion: that", "conclusion that"],
    answer: "A",
    explanation:
      "Пояснение «that the lake had been formed…» закрыто тире перед «surprised» — значит, открываться оно должно тоже тире (A). Запятая (B) не парная к тире, двоеточие (C) нельзя ставить посреди подлежащего, без знака (D) закрывающее тире остаётся без пары.",
  }),

  // ───────────── Form, Structure, and Sense
  mcq({
    id: "rw-form-041",
    skill: "form",
    difficulty: "easy",
    passage: "Every summer, my grandparents ______ apricots from the trees in their garden and dry them on the roof.",
    prompt: PROMPTS.conventions,
    choices: ["picks", "has picked", "pick", "is picking"],
    answer: "C",
    explanation:
      "Подлежащее — grandparents (множественное), «every summer» и «dry» — регулярное действие в настоящем: pick (C). Picks, has picked и is picking — формы единственного числа.",
  }),
  mcq({
    id: "rw-form-042",
    skill: "form",
    difficulty: "easy",
    passage: "Tomorrow evening, the school choir ______ at the opening of the new concert hall.",
    prompt: PROMPTS.conventions,
    choices: ["will perform", "performed", "has performed", "was performing"],
    answer: "A",
    explanation: "«Tomorrow evening» — будущее время: will perform (A). Остальные формы — прошедшее или настоящее совершенное.",
  }),
  mcq({
    id: "rw-form-043",
    skill: "form",
    difficulty: "easy",
    passage: "The two kittens chased ______ own tails around the living room for nearly an hour.",
    prompt: PROMPTS.conventions,
    choices: ["it's", "its", "they're", "their"],
    answer: "D",
    explanation:
      "Хвосты принадлежат двум котятам — притяжательное множественного числа their (D). It's = it is, its — единственное число, they're = they are.",
  }),
  mcq({
    id: "rw-form-044",
    skill: "form",
    difficulty: "easy",
    passage: "The ______ new roof was installed just before the heavy autumn rains began.",
    prompt: PROMPTS.conventions,
    choices: ["libraries", "library's", "libraries'", "librarys"],
    answer: "B",
    explanation:
      "Крыша принадлежит одной библиотеке — притяжательный падеж единственного числа: library's (B). Libraries — просто множественное, libraries' — притяжательное множественного, librarys — неверная форма.",
  }),
  mcq({
    id: "rw-form-045",
    skill: "form",
    difficulty: "medium",
    passage: "The box of old photographs that my grandmother found in the attic ______ pictures taken as early as 1950.",
    prompt: PROMPTS.conventions,
    choices: ["contains", "contain", "are containing", "have contained"],
    answer: "A",
    explanation:
      "Подлежащее — box (одна коробка), «of old photographs» его не меняет: contains (A). Contain, are containing и have contained — множественное число; ловушка — «photographs» рядом.",
  }),
  mcq({
    id: "rw-form-046",
    skill: "form",
    difficulty: "medium",
    passage: "If I ______ more free time this year, I would join the school's robotics club.",
    prompt: PROMPTS.conventions,
    choices: ["have", "will have", "had", "would have"],
    answer: "C",
    explanation:
      "Нереальное условие в настоящем («would join» в главной части) требует прошедшей формы в условии: If I had (C). Have и will have — для реального условия, would have в части с «if» не ставится.",
  }),
  mcq({
    id: "rw-form-047",
    skill: "form",
    difficulty: "medium",
    passage: "Each of the volunteers who helped at the spring festival ______ given a certificate of appreciation.",
    prompt: PROMPTS.conventions,
    choices: ["were", "was", "have been", "are"],
    answer: "B",
    explanation:
      "Подлежащее — each (каждый), единственное число, а праздник уже прошёл: was (B). Were, have been и are — множественное число; ловушка — «volunteers» рядом.",
  }),
  mcq({
    id: "rw-form-048",
    skill: "form",
    difficulty: "hard",
    passage: "While hiking through the canyon, ______",
    prompt: PROMPTS.conventions,
    choices: [
      "the scenery amazed the students.",
      "the students' cameras captured the dramatic scenery.",
      "it was amazing for the students to see the scenery.",
      "the students were amazed by the dramatic scenery.",
    ],
    answer: "D",
    explanation:
      "Оборот «While hiking through the canyon» описывает тех, кто шёл, — учеников. Сразу после запятой должно стоять «the students» (D). В A по каньону идут пейзажи, в B — фотоаппараты, в C — «it» (висячий оборот).",
  }),
  mcq({
    id: "rw-form-049",
    skill: "form",
    difficulty: "hard",
    passage: "Neither the students nor their teacher ______ ready to present the results of the experiment yet.",
    prompt: PROMPTS.conventions,
    choices: ["are", "were", "is", "have been"],
    answer: "C",
    explanation:
      "С «neither … nor» глагол согласуется с ближайшим подлежащим — teacher (единственное), «yet» указывает на настоящее: is (C). Are, were и have been — множественное число; они подошли бы, если бы последними стояли «students».",
  }),
  mcq({
    id: "rw-form-050",
    skill: "form",
    difficulty: "hard",
    passage: "The climate of the northern region is considerably colder than ______",
    prompt: PROMPTS.conventions,
    choices: [
      "the southern region.",
      "that of the southern region.",
      "the south.",
      "the southern region's people.",
    ],
    answer: "B",
    explanation:
      "Сравнивать нужно климат с климатом: «than that of the southern region» — «чем климат южного региона» (B). A и C сравнивают климат с регионом, D — с людьми: это нелогичное сравнение.",
  }),

  // ───────────── Transitions
  mcq({
    id: "rw-transitions-041",
    skill: "transitions",
    difficulty: "easy",
    passage: "Most birds build their nests in trees or bushes. ______ some birds, such as the killdeer, lay their eggs directly on the bare ground.",
    prompt: PROMPTS.transition,
    choices: ["Therefore,", "Similarly,", "For instance,", "However,"],
    answer: "D",
    explanation:
      "Большинство гнездятся на деревьях, а некоторые — прямо на земле: противопоставление, However (D). Therefore — следствие, Similarly и For instance продолжали бы мысль о деревьях.",
  }),
  mcq({
    id: "rw-transitions-042",
    skill: "transitions",
    difficulty: "easy",
    passage: "The family bakery's bread became very popular in the neighborhood. ______ the owners opened a second shop across town.",
    prompt: PROMPTS.transition,
    choices: ["Nevertheless,", "As a result,", "In contrast,", "For example,"],
    answer: "B",
    explanation:
      "Хлеб стал популярным → открыли второй магазин: следствие, As a result (B). Nevertheless и In contrast противопоставляют, For example вводит пример.",
  }),
  mcq({
    id: "rw-transitions-043",
    skill: "transitions",
    difficulty: "easy",
    passage: "Many fruits are rich in vitamin C. ______ a single orange contains more than half of the vitamin C an adult needs each day.",
    prompt: PROMPTS.transition,
    choices: ["However,", "Instead,", "For example,", "Nevertheless,"],
    answer: "C",
    explanation:
      "Апельсин — пример фрукта, богатого витамином C: For example (C). However, Instead и Nevertheless противопоставляют, а противоречия нет.",
  }),
  mcq({
    id: "rw-transitions-044",
    skill: "transitions",
    difficulty: "medium",
    passage:
      "Some astronomers study stars by observing the visible light they give off. ______ radio astronomers study the invisible radio waves produced by stars and galaxies.",
    prompt: PROMPTS.transition,
    choices: ["By contrast,", "For example,", "Therefore,", "In other words,"],
    answer: "A",
    explanation:
      "Одни изучают видимый свет, другие — невидимые радиоволны: противопоставление методов, By contrast (A). For example — радиоастрономы не пример наблюдателей видимого света. Therefore — следствие, In other words — пересказ.",
  }),
  mcq({
    id: "rw-transitions-045",
    skill: "transitions",
    difficulty: "medium",
    passage:
      "First, the students measured the length of each leaf they had collected. ______ they recorded the measurements in a table and calculated the average.",
    prompt: PROMPTS.transition,
    choices: ["For example,", "However,", "Next,", "Instead,"],
    answer: "C",
    explanation: "First … затем следующий шаг процесса: Next (C). For example вводит пример, However и Instead противопоставляют.",
  }),
  mcq({
    id: "rw-transitions-046",
    skill: "transitions",
    difficulty: "medium",
    passage:
      "The renovated library has extended its opening hours and added several quiet study rooms. ______ it now offers free tutoring in math and science on weekends.",
    prompt: PROMPTS.transition,
    choices: ["Nevertheless,", "Additionally,", "As a result,", "In contrast,"],
    answer: "B",
    explanation:
      "К перечню улучшений добавляется ещё одно — бесплатные занятия: Additionally (B). Nevertheless и In contrast противопоставляют, As a result — репетиторство не следует из продлённых часов.",
  }),
  mcq({
    id: "rw-transitions-047",
    skill: "transitions",
    difficulty: "medium",
    passage:
      "The research team expected the experiment to take about two weeks. ______ a series of equipment problems stretched it to more than two months.",
    prompt: PROMPTS.transition,
    choices: ["Similarly,", "Therefore,", "For instance,", "In reality,"],
    answer: "D",
    explanation:
      "Ожидали две недели, а на деле вышло больше двух месяцев — противопоставление ожидания и реальности: In reality (D). Similarly и For instance продолжают мысль, Therefore делает задержку следствием ожиданий.",
  }),
  mcq({
    id: "rw-transitions-048",
    skill: "transitions",
    difficulty: "hard",
    passage:
      "The city's population grew by 40 percent in a single decade. Housing construction, ______ grew by only 10 percent, and rents rose sharply as a result.",
    prompt: PROMPTS.transition,
    choices: ["meanwhile,", "for example,", "similarly,", "as a result,"],
    answer: "A",
    explanation:
      "За то же десятилетие строительство росло гораздо медленнее населения — одновременность с контрастом: meanwhile (A). For example и similarly продолжают мысль о росте. As a result — ловушка: медленное строительство не следствие роста населения, а следствием в тексте названы цены на аренду.",
  }),
  mcq({
    id: "rw-transitions-049",
    skill: "transitions",
    difficulty: "hard",
    passage:
      "Many people assume that the region's most famous dish has been prepared the same way for centuries. Old cookbooks suggest otherwise. ______ the dish's key spice did not reach the region until the late 1800s, so earlier versions must have tasted quite different.",
    prompt: PROMPTS.transition,
    choices: ["Similarly,", "In fact,", "Nevertheless,", "For this reason,"],
    answer: "B",
    explanation:
      "Старые книги говорят обратное распространённому мнению, а третье предложение подкрепляет это конкретным фактом: In fact (B). Similarly — не сходство. Nevertheless — противопоставление, а здесь подтверждение. For this reason — специя появилась поздно не из-за книг.",
  }),
  mcq({
    id: "rw-transitions-050",
    skill: "transitions",
    difficulty: "hard",
    passage:
      "Supporters of the new highway argued that it would reduce traffic in the city center. ______ studies of similar highways elsewhere have often found that new roads attract additional drivers, so traffic soon returns to its earlier levels.",
    prompt: PROMPTS.transition,
    choices: ["Accordingly,", "For example,", "Yet", "Likewise,"],
    answer: "C",
    explanation:
      "Сторонники обещали меньше пробок, но исследования показывают обратное: противопоставление, Yet (C). Accordingly — следствие, For example и Likewise поддерживали бы мнение сторонников.",
  }),

  // ───────────── Rhetorical Synthesis
  mcq({
    id: "rw-synthesis-041",
    skill: "synthesis",
    difficulty: "easy",
    notes: [
      "Charyn Canyon is in southeastern Kazakhstan.",
      "The Charyn River flows through it.",
      "The canyon is about 154 kilometers long.",
      "One section is known as the Valley of Castles.",
      "The canyon is a popular hiking destination.",
    ],
    prompt: SYNTH("indicate the length of the canyon"),
    choices: [
      "Charyn Canyon, through which the Charyn River flows, is about 154 kilometers long.",
      "Charyn Canyon is a popular hiking destination in southeastern Kazakhstan.",
      "One section of Charyn Canyon is known as the Valley of Castles.",
      "The Charyn River flows through Charyn Canyon.",
    ],
    answer: "A",
    explanation: "Цель — длина каньона. Только A называет её: около 154 км. Остальные — о туризме, названии участка и реке.",
  }),
  mcq({
    id: "rw-synthesis-042",
    skill: "synthesis",
    difficulty: "easy",
    notes: [
      "Sozdik is a vocabulary app created by students in Almaty.",
      "It teaches Kazakh words through short games.",
      "It was released in 2024.",
      "It is free to download.",
      "More than 10,000 people have used it.",
    ],
    prompt: SYNTH("explain how the app teaches vocabulary"),
    choices: [
      "Sozdik, a vocabulary app, was released in 2024.",
      "More than 10,000 people have used the Sozdik app.",
      "Sozdik is a free app created by students in Almaty.",
      "The Sozdik app teaches Kazakh words through short games.",
    ],
    answer: "D",
    explanation: "Цель — как приложение учит. Только D говорит о способе: через короткие игры. Остальные — год, число пользователей и авторы.",
  }),
  mcq({
    id: "rw-synthesis-043",
    skill: "synthesis",
    difficulty: "easy",
    notes: [
      "Marine biologist Dana Sultanbek studies seals in the Caspian Sea.",
      "Caspian seals are the only seals that live in the Caspian Sea.",
      "They are among the smallest seal species.",
      "Sultanbek uses drones to count seal pups on the winter ice.",
      "Her counts help scientists track the size of the population over time.",
    ],
    prompt: SYNTH("explain why Sultanbek counts seal pups"),
    choices: [
      "Caspian seals are among the smallest seal species.",
      "Marine biologist Dana Sultanbek counts Caspian seal pups to help scientists track the population's size over time.",
      "Dana Sultanbek uses drones to study seals.",
      "Caspian seals are the only seals that live in the Caspian Sea.",
    ],
    answer: "B",
    explanation: "Цель — зачем она считает детёнышей. B называет причину: чтобы следить за численностью. C — как она это делает, A и D — факты о тюленях.",
  }),
  mcq({
    id: "rw-synthesis-044",
    skill: "synthesis",
    difficulty: "easy",
    notes: [
      "The Kazakh Wildlife Photo Contest is held every year.",
      "In 2025, more than 1,500 photos were submitted.",
      "The winning photo showed a snow leopard on a rocky ridge.",
      "It was taken by Arman Iskakov.",
      "The photo was taken in the Altai Mountains.",
    ],
    prompt: SYNTH("identify the winner of the 2025 contest and the subject of the winning photo"),
    choices: [
      "More than 1,500 photos were submitted to the 2025 Kazakh Wildlife Photo Contest.",
      "The Kazakh Wildlife Photo Contest is held every year.",
      "Arman Iskakov won the 2025 Kazakh Wildlife Photo Contest with a photo of a snow leopard on a rocky ridge.",
      "The winning photo was taken in the Altai Mountains.",
    ],
    answer: "C",
    explanation: "Нужны победитель и сюжет фото. C называет и Армана Искакова, и снежного барса. A, B и D не называют ни того, ни другого вместе.",
  }),
  mcq({
    id: "rw-synthesis-045",
    skill: "synthesis",
    difficulty: "medium",
    notes: [
      "Felt is made by pressing wool fibers together using heat and moisture.",
      "Woven fabric is made by interlacing threads on a loom.",
      "Felt does not unravel when it is cut.",
      "Woven fabric can unravel at its cut edges.",
      "Both materials have been used in Central Asia for centuries.",
    ],
    prompt: SYNTH("emphasize a difference in how the two materials behave when cut"),
    choices: [
      "Felt is made by pressing wool fibers together, while woven fabric is made on a loom.",
      "Both felt and woven fabric have been used in Central Asia for centuries.",
      "Woven fabric can unravel at its cut edges.",
      "Unlike woven fabric, which can unravel at its cut edges, felt does not unravel when cut.",
    ],
    answer: "D",
    explanation:
      "Нужно различие именно при разрезании. D сравнивает: ткань распускается по краю, войлок — нет. A — ловушка: различие есть, но в способе изготовления. B — сходство, C — только ткань.",
  }),
  mcq({
    id: "rw-synthesis-046",
    skill: "synthesis",
    difficulty: "medium",
    notes: [
      "Researchers studied how much time teenagers spend outdoors.",
      "They followed 600 students for two years.",
      "Students who spent more time outdoors were less likely to develop nearsightedness.",
      "Nearsightedness makes distant objects look blurry.",
      "The study took place in three countries.",
    ],
    prompt: SYNTH("present the study's main finding to an audience unfamiliar with nearsightedness"),
    choices: [
      "A two-year study of 600 students found that those who spent more time outdoors were less likely to develop nearsightedness, a condition that makes distant objects look blurry.",
      "Students who spent more time outdoors were less likely to develop nearsightedness.",
      "Researchers followed 600 students in three countries for two years.",
      "Nearsightedness is a condition that makes distant objects look blurry.",
    ],
    answer: "A",
    explanation:
      "Нужны и главный вывод, и объяснение термина для незнакомой аудитории. A даёт оба. B — вывод без объяснения близорукости, C — метод, D — только определение.",
  }),
  mcq({
    id: "rw-synthesis-047",
    skill: "synthesis",
    difficulty: "medium",
    notes: [
      "The dombra is a two-stringed instrument from Kazakhstan.",
      "It is played by plucking or strumming the strings.",
      "The komuz is a three-stringed instrument from Kyrgyzstan.",
      "It is also played by plucking or strumming the strings.",
      "Both instruments are traditionally made of wood.",
    ],
    prompt: SYNTH("emphasize a similarity in how the two instruments are played"),
    choices: [
      "The dombra has two strings, while the komuz has three.",
      "The dombra and the komuz are traditionally made of wood.",
      "Both the dombra of Kazakhstan and the komuz of Kyrgyzstan are played by plucking or strumming the strings.",
      "The komuz is a three-stringed instrument from Kyrgyzstan.",
    ],
    answer: "C",
    explanation:
      "Цель — сходство в способе игры. C говорит, что на обоих играют щипком или боем. B — сходство, но в материале, а не в игре (ловушка). A — различие, D — один инструмент.",
  }),
  mcq({
    id: "rw-synthesis-048",
    skill: "synthesis",
    difficulty: "medium",
    notes: [
      "A city in northern Kazakhstan began planting a belt of trees around its edges in 2023.",
      "The belt will be 5 kilometers wide when finished.",
      "Its purpose is to shield the city from strong winds and dust storms.",
      "Pine and birch trees are being planted.",
      "Volunteers help plant trees each spring.",
    ],
    prompt: SYNTH("explain the purpose of the project"),
    choices: [
      "A city in northern Kazakhstan began planting pine and birch trees in 2023.",
      "A city in northern Kazakhstan is planting a belt of trees around its edges to shield itself from strong winds and dust storms.",
      "When finished, the city's belt of trees will be 5 kilometers wide.",
      "Volunteers help plant trees around the city each spring.",
    ],
    answer: "B",
    explanation: "Цель проекта — защита от ветра и пыльных бурь. Это есть только в B. A — год и породы, C — ширина, D — волонтёры.",
  }),
  mcq({
    id: "rw-synthesis-049",
    skill: "synthesis",
    difficulty: "hard",
    notes: [
      "Researchers studied house sparrows in a large city.",
      "Sparrows living near busy roads sang at a higher pitch than other sparrows.",
      "Traffic noise is mostly low-pitched.",
      "Higher-pitched songs are easier to hear over low-pitched noise.",
      "The researchers concluded that the sparrows adjust their songs to be heard over traffic.",
    ],
    prompt: SYNTH("present the researchers' conclusion along with the evidence that supports it"),
    choices: [
      "Researchers concluded that city sparrows adjust their songs to be heard over traffic: sparrows near busy roads sang at a higher pitch, which is easier to hear over mostly low-pitched traffic noise.",
      "Sparrows living near busy roads sang at a higher pitch than other sparrows.",
      "Researchers concluded that city sparrows adjust their songs to be heard over traffic.",
      "Traffic noise is mostly low-pitched, and higher-pitched sounds are easier to hear over it.",
    ],
    answer: "A",
    explanation:
      "Нужны и вывод, и доказательство. A даёт вывод и объясняет, почему высокие песни у дорог его подтверждают. B — наблюдение без вывода, C — вывод без доказательства, D — общий факт о звуке.",
  }),
  mcq({
    id: "rw-synthesis-050",
    skill: "synthesis",
    difficulty: "hard",
    notes: [
      "In 2018, a study found that a certain fertilizer increased wheat yields by 20%.",
      "That study took place in a region with heavy rainfall.",
      "In 2024, a study tested the same fertilizer in a dry region.",
      "In the dry region, the fertilizer increased yields by only 3%.",
      "Researchers think the fertilizer works best with plenty of water.",
    ],
    prompt: SYNTH("emphasize how the results of the two studies differed"),
    choices: [
      "Researchers think the fertilizer works best with plenty of water.",
      "A 2018 study in a rainy region found that the fertilizer increased wheat yields by 20%.",
      "Both studies tested the same fertilizer on wheat.",
      "While a 2018 study in a rainy region found that the fertilizer raised wheat yields by 20%, a 2024 study in a dry region found an increase of only 3%.",
    ],
    answer: "D",
    explanation:
      "Нужно различие результатов — значит, оба числа рядом. D сравнивает 20% и 3%. A — объяснение, а не результаты, B — только одно исследование, C — сходство.",
  }),
];

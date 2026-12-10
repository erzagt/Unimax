import "server-only";
import { mcq, PROMPTS } from "@/lib/course/build";
import type { Question } from "@/lib/sat/types";

/**
 * Партия 6: Information and Ideas — главная идея, доказательство из текста, данные, вывод (по 9 задач).
 * Лёгких и сложных здесь больше, чем средних: в прошлых партиях этих навыков перевес был в сторону средних.
 */
export const RW_SET_6: Question[] = [
  // ───────────── Central Ideas and Details
  mcq({
    id: "rw-central-idea-012",
    skill: "central-idea",
    difficulty: "easy",
    passage:
      "Most people think of deserts as empty places, but the Sonoran Desert in North America is home to thousands of plant and animal species. Its cacti store water for months, its lizards hunt in the cool hours of the morning, and its bats pollinate flowers that open only at night.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "The Sonoran Desert supports a wide variety of life, despite the common belief that deserts are empty.",
      "Cacti are the most important plants in the Sonoran Desert.",
      "Animals in the Sonoran Desert are active only at night.",
      "The Sonoran Desert is becoming drier every year.",
    ],
    answer: "A",
    explanation:
      "Текст опровергает мнение «пустыня — пустое место» и перечисляет растения и животных Сонорской пустыни. Главная идея — разнообразие жизни: A. Кактусы (B) — лишь одна деталь, ящерицы охотятся утром, а не только ночью (C), о высыхании (D) нет ни слова.",
  }),
  mcq({
    id: "rw-central-idea-013",
    skill: "central-idea",
    difficulty: "easy",
    passage:
      "When the small town of Rivergate lost its only grocery store, residents had to drive forty minutes to buy fresh food. A group of neighbors responded by opening a cooperative market, owned and run by its members. Within a year, the market had more than five hundred members and was selling produce from local farms.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Rivergate residents prefer to shop in larger cities.",
      "Local farms in the area struggled to find buyers for their produce.",
      "Residents of Rivergate solved a shortage of fresh food by creating a store they own together.",
      "Cooperative markets are more profitable than ordinary grocery stores.",
    ],
    answer: "C",
    explanation:
      "Проблема — магазин закрылся, решение — жители открыли кооперативный рынок, и он вырос. Это C. Жители не хотели ездить далеко (A), о трудностях ферм (B) не сказано, прибыльность кооперативов (D) в тексте не сравнивается.",
  }),
  mcq({
    id: "rw-central-idea-014",
    skill: "central-idea",
    difficulty: "easy",
    passage:
      "Before the invention of refrigerators, people preserved food in many clever ways. They dried fruit and meat in the sun, packed fish in salt, and stored vegetables in cool underground cellars. Some communities even cut blocks of ice from frozen lakes in winter and kept them in straw-lined icehouses through the summer.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Icehouses were the most common way to keep food cold.",
      "Food preserved without refrigerators often spoiled quickly.",
      "Refrigerators were invented by people who worked in icehouses.",
      "Before refrigerators existed, people used a variety of methods to keep food from spoiling.",
    ],
    answer: "D",
    explanation:
      "Текст перечисляет способы хранения еды до холодильников: сушка, соль, погреба, лёд. Это D. A выделяет одну деталь и добавляет «самый распространённый», B противоречит смыслу («clever ways»), об изобретателях холодильника (C) речи нет.",
  }),
  mcq({
    id: "rw-central-idea-015",
    skill: "central-idea",
    difficulty: "easy",
    passage:
      "Astronomer Selin Kaya studies comets, icy objects that travel around the Sun. As a comet approaches the Sun, its ice warms and turns into gas, releasing dust that forms a glowing tail. Kaya points out that this tail always points away from the Sun, because sunlight and the stream of particles flowing out from the Sun push the gas and dust outward.",
    prompt: "According to the text, why does a comet's tail point away from the Sun?",
    choices: [
      "Because the comet's ice moves faster than its dust",
      "Because sunlight and particles from the Sun push the gas and dust outward",
      "Because the comet travels away from the Sun after it warms",
      "Because the tail is made of ice that never melts",
    ],
    answer: "B",
    explanation:
      "Ответ в последнем предложении: хвост направлен от Солнца, потому что свет и поток частиц от Солнца выталкивают газ и пыль наружу. Это B. Скорость льда (A) и движение кометы (C) не названы причиной, а лёд как раз тает (D).",
  }),
  mcq({
    id: "rw-central-idea-016",
    skill: "central-idea",
    difficulty: "hard",
    passage: [
      {
        intro: "The following text is from a short story. Amira's grandfather has taught her to repair clocks in his workshop.",
        text: "He never praised her work. When she finished a repair, he would hold the clock to his ear for a long moment, set it on the shelf beside his own, and return to his bench without a word. It took Amira years to understand that the shelf itself was the praise: no clock went there that he would not have been proud to have made himself.",
      },
    ],
    prompt: PROMPTS.mainIdea,
    choices: [
      "Amira's grandfather was disappointed that she never matched his skill.",
      "Amira eventually realized that her grandfather had always been finding a quiet way to approve of her work.",
      "Amira's grandfather believed that clocks should be repaired only by experienced workers.",
      "Amira preferred working alone rather than in her grandfather's workshop.",
    ],
    answer: "B",
    explanation:
      "Дедушка не хвалил словами, но ставил её часы на полку рядом со своими, и Амира поняла, что «the shelf itself was the praise». Главная идея — молчаливое одобрение, которое она позже распознала: B. A — ловушка: молчание легко принять за разочарование, но конец текста говорит обратное. C и D ничем не подкреплены.",
  }),
  mcq({
    id: "rw-central-idea-017",
    skill: "central-idea",
    difficulty: "hard",
    passage:
      "Economists have traditionally measured a country's prosperity by its total economic output. Researcher Hamid Sadeghi argues that this measure can be misleading. A nation might increase its output by cutting down its forests and selling the timber, for example, yet the loss of those forests—which once filtered water and prevented floods—would never appear as a cost. Sadeghi proposes counting natural resources as a form of wealth, so that their destruction is recorded as a loss rather than hidden behind a gain.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Sadeghi argues that measuring prosperity only by economic output can hide the loss of natural resources, so those resources should be counted as wealth.",
      "Sadeghi argues that countries should stop selling timber in order to protect their forests from floods.",
      "Sadeghi argues that economic output is impossible to measure accurately.",
      "Sadeghi argues that prosperity depends mainly on a country's natural resources rather than its economy.",
    ],
    answer: "A",
    explanation:
      "Мысль Садеги: привычная мера (выпуск) скрывает потерю природы, поэтому природные ресурсы надо считать богатством. Это A. B берёт пример (лес) за главную мысль, C преувеличивает — он не говорит, что измерить нельзя. D — ловушка: он не противопоставляет природу экономике, а предлагает учитывать её внутри расчёта богатства.",
  }),
  mcq({
    id: "rw-central-idea-018",
    skill: "central-idea",
    difficulty: "hard",
    passage:
      "For decades, scientists assumed that the deep ocean floor received almost no food, since sunlight cannot reach it and few plants can grow there. Oceanographer Lucía Herrera's research complicates that view. Using underwater cameras, her team recorded a steady \"snowfall\" of dead plankton, waste, and other organic material drifting down from the surface. During spring, when surface plankton multiply rapidly, the amount reaching the floor can increase tenfold within weeks, briefly turning parts of the seafloor into busy feeding grounds.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "The deep ocean floor receives no sunlight and therefore supports very little life.",
      "Plankton grow faster on the deep ocean floor than near the surface.",
      "Herrera's research shows that the deep ocean floor receives a regular supply of food from the surface, which increases sharply in certain seasons.",
      "Underwater cameras are the most reliable tool for studying ocean life.",
    ],
    answer: "C",
    explanation:
      "Старое мнение — на дне почти нет пищи; Эррера показала постоянный «снегопад» органики сверху, который весной резко усиливается. Это C. A — именно то мнение, которое текст оспаривает. Планктон размножается у поверхности, а не на дне (B), камеры — лишь инструмент (D).",
  }),
  mcq({
    id: "rw-central-idea-019",
    skill: "central-idea",
    difficulty: "hard",
    passage: [
      {
        intro: "The following text is from a novel. Marguerite has returned to the village where she grew up after many years away.",
        text: "The bakery was still on the corner and the church bell still rang at noon, yet Marguerite felt like a visitor. The faces in the square were strangers' faces, and the children who ran past her spoke of games she had never played. She had imagined that coming home would mean finding the past waiting for her; instead, she found that the village had gone on living without her.",
      },
    ],
    prompt: PROMPTS.mainIdea,
    choices: [
      "Marguerite is relieved that the village has changed so little since she left.",
      "Marguerite regrets having left the village and plans to stay permanently.",
      "Marguerite is surprised that the bakery and church have been replaced.",
      "Although familiar places remain, Marguerite realizes that the village has changed in ways that make her feel like an outsider.",
    ],
    answer: "D",
    explanation:
      "Пекарня и колокол на месте, но люди и игры другие — она чувствует себя гостьей: деревня жила дальше без неё. Это D. A — ловушка: «мало изменилось» верно для зданий, но героиня не чувствует облегчения. C противоречит тексту (пекарня «still on the corner»), о планах остаться (B) не сказано.",
  }),
  mcq({
    id: "rw-central-idea-020",
    skill: "central-idea",
    difficulty: "hard",
    passage:
      "Many accounts of scientific discovery focus on a single brilliant moment, such as a researcher suddenly grasping the solution to a long-standing problem. Historian of science Noor Haddad argues that such accounts distort how science actually works. Examining laboratory notebooks, she found that most celebrated \"breakthroughs\" followed months or years of failed experiments, small adjustments, and conversations with colleagues. The famous moment, Haddad concludes, is usually the last step of a long process rather than a sudden leap.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Haddad argues that scientific breakthroughs typically result from long periods of gradual work, not from sudden insight alone.",
      "Haddad argues that most famous scientific discoveries were made by teams rather than individuals.",
      "Haddad argues that laboratory notebooks are an unreliable source for historians.",
      "Haddad argues that failed experiments rarely contribute to scientific progress.",
    ],
    answer: "A",
    explanation:
      "Хаддад показывает по лабораторным журналам, что за «озарением» стоят месяцы неудач, поправок и обсуждений, а сам момент — последний шаг. Это A. B — ловушка: разговоры с коллегами упомянуты, но мысль не о командах против одиночек. Журналы для неё как раз источник (C), а неудачные опыты, наоборот, — часть пути (D).",
  }),

  // ───────────── Command of Evidence: Textual
  mcq({
    id: "rw-evidence-text-012",
    skill: "evidence-text",
    difficulty: "easy",
    passage: "A gardener claims that planting marigolds among tomato plants reduces the number of insects that damage the tomatoes.",
    prompt: "Which finding, if true, would most directly support the gardener's claim?",
    choices: [
      "Marigolds bloom for most of the summer.",
      "Tomato plants grown next to marigolds had fewer insect-damaged leaves than tomato plants grown without marigolds.",
      "Tomatoes are one of the most popular plants in home gardens.",
      "Some insects are attracted to the bright color of tomatoes.",
    ],
    answer: "B",
    explanation:
      "Утверждение: бархатцы рядом → меньше вреда от насекомых. B прямо сравнивает томаты с бархатцами и без них и показывает меньше повреждений. A и C не про насекомых, D не связано с бархатцами.",
  }),
  mcq({
    id: "rw-evidence-text-013",
    skill: "evidence-text",
    difficulty: "easy",
    passage: "Sports scientist Rustam Abenov claims that a short warm-up before running helps reduce the risk of muscle injuries.",
    prompt: "Which finding, if true, would most directly support Abenov's claim?",
    choices: [
      "Many runners prefer to run in the early morning.",
      "Running shoes have become lighter over the past decade.",
      "Most runners who warm up also stretch after their runs.",
      "Among runners studied over a season, those who warmed up before each run had fewer muscle injuries than those who did not.",
    ],
    answer: "D",
    explanation:
      "Нужно сравнение с разминкой и без, по травмам мышц. Это D. Время пробежек (A) и вес обуви (B) не связаны с разминкой, C говорит о растяжке после, а не о травмах.",
  }),
  mcq({
    id: "rw-evidence-text-014",
    skill: "evidence-text",
    difficulty: "easy",
    passage: "A historian claims that the town's first newspaper, founded in 1885, was written mainly for local farmers.",
    prompt: "Which finding, if true, would most directly support the historian's claim?",
    choices: [
      "Most of the newspaper's articles reported crop prices, weather forecasts, and advice on raising livestock.",
      "The newspaper was printed on a press bought from a nearby city.",
      "The newspaper's founder later became the town's mayor.",
      "The newspaper stopped publishing in 1912.",
    ],
    answer: "A",
    explanation:
      "Если газета писала в основном о ценах на урожай, погоде и скоте — она была для фермеров. Это A. Откуда пресс (B), карьера основателя (C) и дата закрытия (D) не говорят о читателях.",
  }),
  mcq({
    id: "rw-evidence-text-015",
    skill: "evidence-text",
    difficulty: "easy",
    passage: "A zoologist claims that young elephants learn which plants are safe to eat by watching older members of their herd.",
    prompt: "Which finding, if true, would most directly support the zoologist's claim?",
    choices: [
      "Adult elephants eat several hundred kilograms of plants each day.",
      "Elephants can live for more than sixty years.",
      "Young elephants were observed tasting plants immediately after adults ate them, and they rarely tried plants the adults avoided.",
      "Elephant herds are usually led by the oldest female.",
    ],
    answer: "C",
    explanation:
      "Утверждение — молодые учатся, наблюдая за старшими. C показывает именно это: пробуют то, что ели взрослые, и не трогают то, чего взрослые избегали. Объём еды (A), продолжительность жизни (B) и вожак (D) не говорят об обучении.",
  }),
  mcq({
    id: "rw-evidence-text-016",
    skill: "evidence-text",
    difficulty: "easy",
    passage: "A city official claims that adding more streetlights to the downtown area has made residents feel safer walking there at night.",
    prompt: "Which finding, if true, would most directly support the official's claim?",
    choices: [
      "The new streetlights use less electricity than the old ones.",
      "In a survey taken after the lights were added, far more residents said they felt comfortable walking downtown at night than in the same survey a year earlier.",
      "Most downtown businesses close by 8 p.m.",
      "The downtown area has more restaurants than any other part of the city.",
    ],
    answer: "B",
    explanation:
      "Утверждение — про ощущение безопасности жителей. B сравнивает опрос до и после установки фонарей: людям стало комфортнее. Энергия (A), часы работы бизнеса (C) и количество ресторанов (D) не про чувство безопасности.",
  }),
  mcq({
    id: "rw-evidence-text-017",
    skill: "evidence-text",
    difficulty: "hard",
    passage:
      "Researchers studying a lake found that a species of small fish became much more common after a larger predatory fish was removed. Biologist Ingrid Solberg hypothesizes that the small fish increased mainly because they were no longer being eaten, rather than because of any change in their food supply.",
    prompt: "Which finding, if true, would most directly support Solberg's hypothesis?",
    choices: [
      "The small fish feed mainly on insects that fall onto the surface of the lake.",
      "The predatory fish was removed because it had been introduced to the lake by humans.",
      "The amount of food available to the small fish stayed about the same before and after the predator was removed.",
      "Other lakes in the region contain both the small fish and the predator.",
    ],
    answer: "C",
    explanation:
      "Гипотеза противопоставляет две причины: исчез хищник vs изменилась еда. Чтобы поддержать первую, надо исключить вторую: если еды стало столько же, рост объясняется исчезновением хищника. Это C. A лишь описывает рацион, B — причину удаления, D не про этот случай.",
  }),
  mcq({
    id: "rw-evidence-text-018",
    skill: "evidence-text",
    difficulty: "hard",
    passage:
      "In the poem \"The Lighthouse Keeper's Daughter,\" the speaker describes her childhood home as isolated but suggests that this isolation gave her a deep familiarity with the natural world.",
    prompt: "Which quotation from the poem most effectively illustrates this claim?",
    choices: [
      "\"Our house stood white against the rocks and spray,\"",
      "\"My father climbed the stairs at fall of night,\"",
      "\"The supply boat came but once in every month,\"",
      "\"No neighbor's voice, but I could name each tide / and tell the coming storm by how gulls flew.\"",
    ],
    answer: "D",
    explanation:
      "Нужны обе части: одиночество и близкое знание природы. В D есть и «No neighbor's voice» (изоляция), и умение назвать каждый прилив и угадать шторм по чайкам (знание природы). C показывает только изоляцию, A и B — просто описание дома и отца.",
  }),
  mcq({
    id: "rw-evidence-text-019",
    skill: "evidence-text",
    difficulty: "hard",
    passage:
      "Archaeologist Tarek Mansour claims that a set of carved stone tokens found at an ancient site was used for keeping track of trade goods rather than for playing games.",
    prompt: "Which finding, if true, would most directly weaken Mansour's claim?",
    choices: [
      "Similar tokens have been found at other ancient sites in the region.",
      "The tokens were found together with a carved board marked with a grid of squares, along with pieces that show signs of being moved across it repeatedly.",
      "The tokens are made of a type of stone that came from a distant quarry.",
      "Some of the tokens are carved in the shapes of animals that were commonly traded.",
    ],
    answer: "B",
    explanation:
      "Чтобы ослабить «это учёт товаров, а не игра», нужен признак игры. Доска с клетками и фишки со следами многократного передвижения — типичная игра: B. A и C нейтральны, D скорее поддерживает Мансура (форма товаров).",
  }),
  mcq({
    id: "rw-evidence-text-020",
    skill: "evidence-text",
    difficulty: "hard",
    passage:
      "Psychologist Mei Lin Tan argues that people remember information better when they explain it aloud to someone else than when they simply reread it. To test this, she had one group of students explain a science lesson to a partner and another group reread the lesson for the same amount of time.",
    prompt: "Which finding from Tan's study, if true, would most directly support her argument?",
    choices: [
      "Students in both groups said they enjoyed the science lesson.",
      "Students who reread the lesson finished their review faster than students who explained it.",
      "Students who explained the lesson spent most of their time on the most difficult parts.",
      "On a test a week later, students who had explained the lesson answered more questions correctly than students who had reread it.",
    ],
    answer: "D",
    explanation:
      "Аргумент — объяснение вслух лучше для запоминания, чем перечитывание. Нужен результат проверки памяти по двум группам: D (через неделю «объяснявшие» ответили лучше). Удовольствие (A) — не память. B противоречит условию (время одинаковое) и не про запоминание. C описывает процесс, но не результат.",
  }),

  // ───────────── Command of Evidence: Quantitative
  mcq({
    id: "rw-evidence-data-012",
    skill: "evidence-data",
    difficulty: "easy",
    passage: "A school librarian claims that mystery novels were the most borrowed type of book at the library last year.",
    table: {
      title: "Books Borrowed by Type, Last Year",
      headers: ["Type of book", "Number of times borrowed"],
      rows: [
        ["Science fiction", "1,240"],
        ["Biography", "860"],
        ["Mystery", "1,530"],
        ["Poetry", "410"],
      ],
    },
    prompt: "Which choice most effectively uses data from the table to support the librarian's claim?",
    choices: [
      "Poetry books were borrowed 410 times, fewer than any other type.",
      "Science fiction books were borrowed 1,240 times.",
      "Mystery novels were borrowed 1,530 times, more than science fiction (1,240), biography (860), or poetry (410).",
      "Biographies were borrowed 860 times, more than poetry books.",
    ],
    answer: "C",
    explanation:
      "Утверждение «детективы — самые популярные» требует сравнить их со всеми остальными. Только C делает это: 1 530 больше каждого из остальных чисел. A и D сравнивают другие жанры, B называет одно число.",
  }),
  mcq({
    id: "rw-evidence-data-013",
    skill: "evidence-data",
    difficulty: "easy",
    passage: "A meteorologist claims that the town received more rainfall in April than in any of the three months before it.",
    table: {
      title: "Monthly Rainfall in the Town",
      headers: ["Month", "Rainfall (mm)"],
      rows: [
        ["January", "38"],
        ["February", "45"],
        ["March", "52"],
        ["April", "71"],
      ],
    },
    prompt: "Which choice most effectively uses data from the table to support the meteorologist's claim?",
    choices: [
      "April's rainfall of 71 mm was greater than the rainfall in January (38 mm), February (45 mm), and March (52 mm).",
      "January had the least rainfall of the four months, at 38 mm.",
      "Rainfall in March was 52 mm.",
      "February had 7 mm more rainfall than January.",
    ],
    answer: "A",
    explanation:
      "Надо показать, что апрель больше каждого из трёх предыдущих месяцев. A сравнивает 71 со всеми тремя. B, C и D говорят о других месяцах и апрель не затрагивают.",
  }),
  mcq({
    id: "rw-evidence-data-014",
    skill: "evidence-data",
    difficulty: "easy",
    passage: "A student surveyed classmates about how they get to school. She concluded that walking is less common among her classmates than taking the bus.",
    table: {
      title: "How Students Get to School",
      headers: ["Method", "Number of students"],
      rows: [
        ["Bus", "48"],
        ["Car", "35"],
        ["Walking", "22"],
        ["Bicycle", "15"],
      ],
    },
    prompt: "Which choice most effectively uses data from the table to support the student's conclusion?",
    choices: [
      "More students ride a bicycle to school than walk.",
      "Only 22 students walk to school, compared with 48 who take the bus.",
      "Thirty-five students travel to school by car.",
      "The bicycle is the least common way students get to school.",
    ],
    answer: "B",
    explanation:
      "Вывод сравнивает пешком и автобус: 22 < 48 — это B. A неверно по таблице (15 < 22), C и D не касаются ни пешеходов, ни автобуса вместе.",
  }),
  mcq({
    id: "rw-evidence-data-015",
    skill: "evidence-data",
    difficulty: "easy",
    passage: "A nutrition researcher claims that among the four snacks she tested, almonds contain the most protein per serving.",
    table: {
      title: "Protein per Serving",
      headers: ["Snack", "Protein (grams)"],
      rows: [
        ["Almonds", "6"],
        ["Popcorn", "3"],
        ["Apple", "0.5"],
        ["Crackers", "2"],
      ],
    },
    prompt: "Which choice most effectively uses data from the table to support the researcher's claim?",
    choices: [
      "An apple contains only 0.5 grams of protein per serving.",
      "Popcorn contains more protein per serving than crackers do.",
      "Crackers contain 2 grams of protein per serving.",
      "A serving of almonds contains 6 grams of protein, more than popcorn (3 g), crackers (2 g), or an apple (0.5 g).",
    ],
    answer: "D",
    explanation:
      "Нужно сравнить миндаль со всеми остальными перекусами: 6 больше 3, 2 и 0,5 — это D. Остальные варианты вообще не упоминают миндаль.",
  }),
  mcq({
    id: "rw-evidence-data-016",
    skill: "evidence-data",
    difficulty: "medium",
    passage:
      "A city tracked how many people used its public pools before and after it lowered the entry fee. An analyst claims that the lower fee increased attendance at every pool, though the increase was largest at Westside Pool.",
    table: {
      title: "Average Daily Visitors",
      headers: ["Pool", "Before fee change", "After fee change"],
      rows: [
        ["Northside", "210", "250"],
        ["Westside", "180", "290"],
        ["Eastside", "240", "275"],
      ],
    },
    prompt: "Which choice most effectively uses data from the table to support the analyst's claim?",
    choices: [
      "Eastside Pool had the most visitors before the fee change, with 240 per day.",
      "Northside Pool's attendance rose from 210 to 250 visitors per day.",
      "Attendance rose at all three pools, and Westside's increase of 110 visitors per day was greater than Northside's (40) or Eastside's (35).",
      "After the fee change, Westside Pool had 290 visitors per day.",
    ],
    answer: "C",
    explanation:
      "В утверждении две части: рост везде и самый большой рост у Westside. C подтверждает обе: прирост 110 против 40 и 35. A — данные до изменения, B — один бассейн, D — одно число без сравнения прироста.",
  }),
  mcq({
    id: "rw-evidence-data-017",
    skill: "evidence-data",
    difficulty: "hard",
    passage:
      "A team of agricultural scientists tested three varieties of wheat in dry and wet growing seasons. They concluded that variety K is the best choice for farmers in regions with unpredictable rainfall, because ______",
    table: {
      title: "Average Wheat Yield (tons per hectare)",
      headers: ["Variety", "Dry season", "Wet season"],
      rows: [
        ["H", "2.1", "5.8"],
        ["K", "3.9", "4.6"],
        ["M", "3.2", "3.4"],
      ],
    },
    prompt: "Which choice most effectively uses data from the table to complete the statement?",
    choices: [
      "variety H produced the highest yield of any variety in the wet season.",
      "variety K's wet-season yield of 4.6 tons per hectare was lower than variety H's wet-season yield of 5.8 tons.",
      "variety M's yield changed the least between dry and wet seasons.",
      "variety K produced the highest dry-season yield of the three varieties, and its wet-season yield was higher than variety M's.",
    ],
    answer: "D",
    explanation:
      "При непредсказуемых дождях важно хорошо расти и в засуху, и во влажный год. K лучше всех в сухой сезон (3,9) и во влажный обгоняет M (4,6 > 3,4); H хорош только во влажный (5,8), но проваливается в сухой (2,1). Это D. A хвалит H, а не K. B верно по таблице, но показывает слабое место K, а не довод в его пользу. C — ловушка: M стабилен, но урожай у него низкий, и вариант вообще не про K.",
  }),
  mcq({
    id: "rw-evidence-data-018",
    skill: "evidence-data",
    difficulty: "hard",
    passage:
      "A researcher studied how long it took visitors to find specific items in a supermarket under different store layouts. She claims that adding signs at the end of each aisle helped shoppers more in a large store than in a small store.",
    table: {
      title: "Average Time to Find an Item (seconds)",
      headers: ["Store", "Without aisle signs", "With aisle signs"],
      rows: [
        ["Small store", "48", "41"],
        ["Large store", "95", "62"],
      ],
    },
    prompt: "Which choice most effectively uses data from the table to support the researcher's claim?",
    choices: [
      "In the large store, the signs reduced the average search time by 33 seconds, compared with a reduction of only 7 seconds in the small store.",
      "Shoppers in the small store found items faster than shoppers in the large store, both with and without signs.",
      "In the large store, it took shoppers an average of 62 seconds to find an item when signs were present.",
      "Without signs, shoppers in the large store took nearly twice as long to find items as shoppers in the small store.",
    ],
    answer: "A",
    explanation:
      "Утверждение — о том, где знаки помогли больше, то есть о размере сокращения времени. В большом магазине 95 − 62 = 33 с, в маленьком 48 − 41 = 7 с — это A. B и D верны по таблице, но сравнивают магазины, а не пользу знаков. C — одно число без сравнения.",
  }),
  mcq({
    id: "rw-evidence-data-019",
    skill: "evidence-data",
    difficulty: "hard",
    passage:
      "A biologist counted songbirds at three sites in a forest before and after a nearby road was built. She claims that the road reduced bird numbers mainly at sites close to it, while sites farther away were barely affected.",
    table: {
      title: "Songbirds Counted at Each Site",
      headers: ["Site", "Distance from road", "Before road", "After road"],
      rows: [
        ["1", "100 m", "64", "31"],
        ["2", "500 m", "58", "55"],
        ["3", "1,000 m", "61", "60"],
      ],
    },
    prompt: "Which choice most effectively uses data from the table to support the biologist's claim?",
    choices: [
      "Site 1 had more songbirds than any other site before the road was built.",
      "After the road was built, site 3 had the most songbirds of the three sites.",
      "Site 2 had fewer songbirds than site 3 both before and after the road was built.",
      "The number of songbirds at site 1, 100 m from the road, fell from 64 to 31, while counts at sites 500 m and 1,000 m away changed by only 3 birds and 1 bird.",
    ],
    answer: "D",
    explanation:
      "Надо показать две вещи: близко к дороге — сильное падение, далеко — почти без изменений. D даёт обе: 64 → 31 у дороги и −3, −1 дальше. A — только «до», B — только «после», C сравнивает дальние участки между собой, а не их изменение.",
  }),
  mcq({
    id: "rw-evidence-data-020",
    skill: "evidence-data",
    difficulty: "hard",
    passage:
      "Economists compared the share of household spending that goes to food in four countries. Economist Daniyar Seitkali claims that as average household income rises, the share of spending devoted to food tends to fall, even though households with higher incomes may spend more money on food in total.",
    table: {
      title: "Household Income and Food Spending",
      headers: ["Country", "Average yearly income ($)", "Yearly food spending ($)", "Food as share of spending"],
      rows: [
        ["P", "8,000", "3,200", "40%"],
        ["Q", "20,000", "5,000", "25%"],
        ["R", "35,000", "6,300", "18%"],
        ["S", "60,000", "7,200", "12%"],
      ],
    },
    prompt: "Which choice most effectively uses data from the table to support Seitkali's claim?",
    choices: [
      "Households in country S spend $7,200 per year on food, more than households in any other country.",
      "Households in country P spend 40% of their budget on food, the highest share of the four countries.",
      "As average income rises from $8,000 in country P to $60,000 in country S, food's share of spending falls from 40% to 12%, while yearly food spending rises from $3,200 to $7,200.",
      "Average income in country R is $35,000, which is $15,000 more than in country Q.",
    ],
    answer: "C",
    explanation:
      "В утверждении две части: доля еды падает с ростом дохода, но сумма на еду может расти. C показывает обе: 40% → 12% и $3 200 → $7 200 при росте дохода. A — только сумма, B — только доля в одной стране, D — только доход.",
  }),

  // ───────────── Inferences
  mcq({
    id: "rw-inference-012",
    skill: "inference",
    difficulty: "easy",
    passage:
      "A bakery sells all of its bread by noon on days when it rains, but on sunny days it often has bread left over at closing time. The owner has noticed that on rainy days, nearby office workers stay inside and order lunch delivered from the bakery instead of walking to restaurants farther away. This suggests that ______",
    prompt: PROMPTS.logical,
    choices: [
      "the bakery should close early on sunny days.",
      "office workers prefer bread to other kinds of food.",
      "the bakery makes less bread on rainy days than on sunny days.",
      "delivery orders from office workers account for much of the bakery's extra sales on rainy days.",
    ],
    answer: "D",
    explanation:
      "В дождь хлеб раскупают к полудню, и именно в дождь офисные работники заказывают доставку из пекарни. Логично: дополнительные продажи дают эти заказы — D. A — совет, а не вывод; B слишком общее; C не следует из текста (о количестве выпечки ничего не сказано).",
  }),
  mcq({
    id: "rw-inference-013",
    skill: "inference",
    difficulty: "easy",
    passage:
      "Snow leopards live high in the mountains of Central Asia, where they hunt wild goats and sheep. In recent decades, herders have brought large numbers of domestic livestock to graze in these mountains, and the livestock eat much of the grass that wild goats and sheep depend on. As a result, ______",
    prompt: PROMPTS.logical,
    choices: [
      "snow leopards have begun to eat grass.",
      "snow leopards may find it harder to locate their usual prey.",
      "wild goats and sheep have moved to lower elevations to graze alongside livestock.",
      "herders have stopped bringing livestock to the mountains.",
    ],
    answer: "B",
    explanation:
      "Скот съедает траву → диким козам и баранам меньше еды → их становится меньше → барсу труднее найти добычу. Это B. Барсы — хищники (A), о переселении копытных вниз (C) и об уходе пастухов (D) текст не говорит.",
  }),
  mcq({
    id: "rw-inference-014",
    skill: "inference",
    difficulty: "easy",
    passage:
      "A science teacher placed two identical cups of water outside on a hot day. She covered one cup with a lid and left the other uncovered. By evening, the uncovered cup held noticeably less water than the covered one. The teacher explained to her students that ______",
    prompt: PROMPTS.logical,
    choices: [
      "the lid prevented much of the water from evaporating into the air.",
      "the covered cup received more sunlight than the uncovered cup.",
      "hot weather causes water to increase in volume.",
      "the uncovered cup must have been tipped over during the day.",
    ],
    answer: "A",
    explanation:
      "Единственное различие — крышка, и без неё воды стало меньше. Значит, крышка мешала испарению: A. Света обе чашки получали одинаково (B), объём не увеличился (C), а «опрокинули» (D) — догадка, не следующая из опыта.",
  }),
  mcq({
    id: "rw-inference-015",
    skill: "inference",
    difficulty: "easy",
    passage:
      "In a village where most families once fished for a living, many young people now move to the city to work in offices and shops. The village's fishing boats are increasingly owned by older residents, and fewer new boats are built each year. If these trends continue, the village will likely ______",
    prompt: PROMPTS.logical,
    choices: [
      "build more fishing boats than ever before.",
      "attract many office workers from the city.",
      "have fewer people working in fishing in the coming decades.",
      "become the largest fishing town in the region.",
    ],
    answer: "C",
    explanation:
      "Молодые уезжают, лодки у пожилых, новых строят всё меньше — значит, рыбаков со временем станет меньше: C. A и D противоречат тенденциям, о притоке горожан (B) ничего не сказано.",
  }),
  mcq({
    id: "rw-inference-016",
    skill: "inference",
    difficulty: "medium",
    passage:
      "Some species of ants farm fungus: they gather leaves, chew them into a paste, and use the paste to grow fungus that they eat. Researchers found that these ants also carry bacteria on their bodies that produce chemicals harmful to a mold that attacks the fungus. When the bacteria were removed from a colony, the mold spread through the fungus gardens within weeks. These findings suggest that ______",
    prompt: PROMPTS.logical,
    choices: [
      "the ants eat the bacteria as well as the fungus.",
      "the bacteria help protect the ants' fungus gardens from the mold.",
      "the mold is harmless to the fungus when the ants are present.",
      "leaf paste is the main source of the harmful mold.",
    ],
    answer: "B",
    explanation:
      "Бактерии выделяют вещества против плесени, а без бактерий плесень захватила сады. Значит, бактерии защищают грибные сады — B. Что муравьи едят бактерий (A), не сказано. C опровергается опытом: муравьи были, но без бактерий плесень распространилась. Об источнике плесени (D) данных нет.",
  }),
  mcq({
    id: "rw-inference-017",
    skill: "inference",
    difficulty: "medium",
    passage:
      "A company tested two versions of its website. Version A showed the price of each product immediately, while version B showed the price only after customers clicked on a product. Customers using version B clicked on more products, but they bought about the same number of products overall as customers using version A. This result suggests that hiding the price ______",
    prompt: PROMPTS.logical,
    choices: [
      "made customers more likely to buy expensive products.",
      "caused customers to leave the website immediately.",
      "should be adopted because it greatly increased sales.",
      "increased how much customers explored the site without increasing what they bought.",
    ],
    answer: "D",
    explanation:
      "В версии B кликали больше, а покупали столько же. Значит, скрытая цена увеличила просмотры, но не покупки — D. О дорогих товарах (A) данных нет, B противоречит большему числу кликов, C противоречит «about the same number» покупок.",
  }),
  mcq({
    id: "rw-inference-018",
    skill: "inference",
    difficulty: "hard",
    passage:
      "Geologists can estimate the age of some lake sediments by counting thin yearly layers, much like tree rings. In one lake, however, researchers found that the layers were disturbed in several places, apparently by earthquakes that shook and mixed the soft mud. Where the layers were mixed, individual years could no longer be distinguished. Therefore, an age estimate based only on counting layers in this lake would most likely ______",
    prompt: PROMPTS.logical,
    choices: [
      "underestimate the true age of the deepest sediments, because some years would be impossible to count.",
      "overestimate the true age of the sediments, because earthquakes add extra layers.",
      "be more accurate than estimates for lakes without earthquakes.",
      "show that the earthquakes happened before the lake formed.",
    ],
    answer: "A",
    explanation:
      "Возраст считают по слоям; там, где слои перемешаны, отдельные годы не различить, значит, часть лет не посчитают. Итог — сумма меньше реальной: возраст занижается — A. B — ловушка: текст говорит, что землетрясения смешивают слои, а не добавляют новые. C противоречит логике, D не следует (землетрясения нарушили уже существующие слои озера).",
  }),
  mcq({
    id: "rw-inference-019",
    skill: "inference",
    difficulty: "hard",
    passage:
      "Researchers wanted to know whether a new reading program improved students' vocabulary. They compared students at schools that chose to adopt the program with students at schools that did not, and found that students in the program had larger vocabularies. However, the schools that adopted the program were also the ones with the largest libraries and the most funding for books. Because of this, the researchers cannot yet conclude that ______",
    prompt: PROMPTS.logical,
    choices: [
      "schools with larger libraries have more funding than other schools.",
      "students in the program had larger vocabularies than other students.",
      "the reading program itself, rather than other advantages of those schools, caused the larger vocabularies.",
      "the reading program was adopted by schools that wanted to improve vocabulary.",
    ],
    answer: "C",
    explanation:
      "Разница в словарном запасе реальна, но у школ с программой ещё и большие библиотеки и деньги. Значит, нельзя утверждать, что причина — именно программа: C. B — ловушка: это как раз установленный факт, а не то, что нельзя заключить. A и D не связаны с проблемой вывода.",
  }),
  mcq({
    id: "rw-inference-020",
    skill: "inference",
    difficulty: "hard",
    passage:
      "Many flowering plants produce nectar to attract pollinators, but nectar takes energy to make. Botanist Sofía Navarro studied a plant species whose flowers are visited by hummingbirds during the day. She found that the plant refills its nectar only in the early morning, and that flowers emptied by a hummingbird in the afternoon stay empty until the next day. Navarro reasoned that because hummingbirds remember which flowers have recently been emptied, ______",
    prompt: PROMPTS.logical,
    choices: [
      "the plant must produce more nectar in the afternoon than in the morning.",
      "refilling nectar in the afternoon would likely bring the plant little benefit, since hummingbirds would tend to avoid those flowers until the next day.",
      "hummingbirds must visit the plant only in the early morning.",
      "the plant would attract more hummingbirds if it produced no nectar at all.",
    ],
    answer: "B",
    explanation:
      "Нектар стоит энергии, а колибри помнят опустошённые цветки и не возвращаются к ним в тот же день. Значит, доливать днём почти бессмысленно — птицы всё равно не прилетят до завтра. Это B: так объясняется, почему растение пополняет нектар только утром. A противоречит тексту, C — колибри летают весь день, D абсурдно: без нектара опылителей не будет.",
  }),
];

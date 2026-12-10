import "server-only";
import { mcq, PROMPTS } from "@/lib/course/build";
import type { Question } from "@/lib/sat/types";

/** Партия 17: Craft and Structure — слово по контексту, структура и цель, два текста (по 10 задач). */
export const RW_SET_17: Question[] = [
  // ───────────── Words in Context
  mcq({
    id: "rw-words-051",
    skill: "words",
    difficulty: "easy",
    passage:
      "The lecture hall was so ______ that students in the back rows had to lean forward to hear the speaker, who had no microphone.",
    prompt: PROMPTS.word,
    choices: ["bright", "modern", "large", "quiet"],
    answer: "C",
    explanation:
      "Задним рядам плохо слышно оратора без микрофона — зал большой: large. Bright и modern не влияют на слышимость, quiet (тихий) скорее помог бы слышать.",
  }),
  mcq({
    id: "rw-words-052",
    skill: "words",
    difficulty: "easy",
    passage:
      "After losing three games in a row, the team was ______, but the coach reminded the players that the season was long and there was still time to improve.",
    prompt: PROMPTS.word,
    choices: ["discouraged", "confident", "careless", "excited"],
    answer: "A",
    explanation:
      "Три поражения подряд, тренеру пришлось подбадривать — команда была подавлена: discouraged. Confident и excited — наоборот, careless не связано с проигрышами.",
  }),
  mcq({
    id: "rw-words-053",
    skill: "words",
    difficulty: "easy",
    passage:
      "The village is so ______ that the nearest shop is a two-hour drive away, and mail arrives only once a week.",
    prompt: PROMPTS.word,
    choices: ["crowded", "wealthy", "noisy", "isolated"],
    answer: "D",
    explanation:
      "Магазин в двух часах езды, почта раз в неделю — деревня отдалённая: isolated. Crowded и noisy противоречат этому, wealthy не связано с удалённостью.",
  }),
  mcq({
    id: "rw-words-054",
    skill: "words",
    difficulty: "medium",
    passage:
      "Physicist Dariga Omarova is known for her ability to ______ complicated ideas: in her public talks, she explains topics like black holes using everyday comparisons that anyone can follow.",
    prompt: PROMPTS.word,
    choices: ["invent", "clarify", "criticize", "ignore"],
    answer: "B",
    explanation:
      "Она объясняет сложное через бытовые сравнения, понятные всем, — делает идеи ясными: clarify. Invent (изобретать) и criticize не про объяснение, ignore противоречит тексту.",
  }),
  mcq({
    id: "rw-words-055",
    skill: "words",
    difficulty: "medium",
    passage:
      "The first reports of the discovery were ______, describing only \"unusual objects\" found at the site. Weeks later, archaeologists released a detailed account identifying the objects as bronze tools from the third century BCE.",
    prompt: PROMPTS.word,
    choices: ["exaggerated", "accurate", "lengthy", "vague"],
    answer: "D",
    explanation:
      "Первые сообщения говорили лишь о «необычных предметах», а подробности появились позже — сначала было расплывчато: vague. Lengthy противоречит краткости, exaggerated и accurate не передают недостатка деталей.",
  }),
  mcq({
    id: "rw-words-056",
    skill: "words",
    difficulty: "medium",
    passage:
      "Although the two siblings grew up in the same house, their personalities were strikingly ______: Asel loved crowds and noise, while her brother preferred long, quiet afternoons alone with a book.",
    prompt: PROMPTS.word,
    choices: ["similar", "pleasant", "different", "stable"],
    answer: "C",
    explanation:
      "«Although» и пример после двоеточия — толпы и шум против тишины и книг: характеры разные, different. Similar — противоположность, pleasant и stable не передают контраста.",
  }),
  mcq({
    id: "rw-words-057",
    skill: "words",
    difficulty: "hard",
    passage:
      "Some critics accuse the novelist of ______, noting that she rarely gives interviews and has refused several major literary awards. Her friends describe her differently: in their view, she simply believes that a book should speak for itself, without its author standing beside it.",
    prompt: PROMPTS.word,
    choices: ["aloofness", "dishonesty", "carelessness", "ambition"],
    answer: "A",
    explanation:
      "Редкие интервью и отказ от премий критики объясняют отстранённостью, высокомерной холодностью: aloofness. Друзья видят другое — принцип, а не холодность. Dishonesty и carelessness не связаны с примерами. Ambition противоречит отказу от наград.",
  }),
  mcq({
    id: "rw-words-058",
    skill: "words",
    difficulty: "hard",
    passage: [
      {
        intro: "The following text is from a short story. Kanat has just returned to the farm where he grew up.",
        text: "His father met him at the gate, older and thinner than Kanat remembered. They shook hands, and for a moment neither spoke. Then his father nodded toward the field, where the wheat stood tall and gold, and said only, \"Good year.\" It was, Kanat understood, the closest his father would come to saying that he had missed him—an <u>economy</u> of words that held more than it said.",
      },
    ],
    prompt: PROMPTS.meaning("economy"),
    choices: ["financial system", "careful saving of money", "sparing use", "low cost"],
    answer: "C",
    explanation:
      "Отец говорит лишь «Good year», и в этих двух словах — вся скрытая нежность. «Economy of words» — скупость, бережное использование слов: sparing use. Financial system, saving money и low cost — денежные значения слова, которые здесь не подходят: речь о словах.",
  }),
  mcq({
    id: "rw-words-059",
    skill: "words",
    difficulty: "hard",
    passage:
      "Early accounts of the expedition, written mainly by its wealthy sponsors, presented the journey as a triumph of planning. Historian Sergei Vlasov argues that these accounts were ______: they omitted the guides, porters, and cooks without whose local knowledge the expedition would almost certainly have failed.",
    prompt: PROMPTS.word,
    choices: ["self-serving", "detailed", "humble", "anonymous"],
    answer: "A",
    explanation:
      "Отчёты писали спонсоры, превозносили «своё» планирование и выбросили проводников, без которых всё провалилось бы. Это отчёты в свою пользу: self-serving. Detailed противоречит пропускам, humble — противоположность самовосхвалению, anonymous противоречит тому, что авторы известны.",
  }),
  mcq({
    id: "rw-words-060",
    skill: "words",
    difficulty: "hard",
    passage:
      "Researchers had long treated the two bird species as rivals competing for the same food. Ecologist Zhuldyz Amanova's observations suggest a more ______ relationship: the larger species cracks open hard seeds that the smaller species then gathers, and the smaller species' alarm calls warn both of approaching hawks.",
    prompt: PROMPTS.word,
    choices: ["hostile", "distant", "competitive", "cooperative"],
    answer: "D",
    explanation:
      "Крупный вид раскалывает семена для мелкого, мелкий предупреждает обоих о ястребах — они помогают друг другу: cooperative. Hostile и competitive повторяют старый взгляд, который текст опровергает, distant противоречит тесному взаимодействию.",
  }),

  // ───────────── Text Structure and Purpose
  mcq({
    id: "rw-structure-051",
    skill: "structure",
    difficulty: "easy",
    passage:
      "Many people think that goldfish are naturally orange. Wild goldfish, however, are usually a dull olive green or gray. Their bright colors are the result of centuries of breeding, as people in China selected fish with unusual colors to keep in ponds.",
    prompt: PROMPTS.purpose,
    choices: [
      "To correct a common belief about goldfish and explain the origin of their bright colors",
      "To argue that goldfish should be released into the wild",
      "To describe how to care for goldfish in a pond",
      "To compare goldfish with other types of pet fish",
    ],
    answer: "A",
    explanation:
      "Текст поправляет мнение «золотые рыбки от природы оранжевые» и объясняет, откуда цвет — селекция. Это A. Призыва выпускать рыб (B), ухода (C) и сравнения с другими рыбами (D) нет.",
  }),
  mcq({
    id: "rw-structure-052",
    skill: "structure",
    difficulty: "easy",
    passage:
      "The school's chess club had only four members when it started last year. The members invited friends, held free lessons during lunch, and organized a tournament with prizes donated by local shops. This year, the club has more than forty members.",
    prompt: PROMPTS.structure,
    choices: [
      "It describes a problem and explains why it could not be solved.",
      "It describes a club's small beginning, the steps its members took, and the result.",
      "It compares two school clubs with different numbers of members.",
      "It explains the rules of chess and how tournaments are scored.",
    ],
    answer: "B",
    explanation:
      "Начало (четыре участника) → действия (приглашения, уроки, турнир) → результат (больше сорока). Это B. Нерешённой проблемы (A), второго клуба (C) и правил шахмат (D) в тексте нет.",
  }),
  mcq({
    id: "rw-structure-053",
    skill: "structure",
    difficulty: "easy",
    passage:
      "Tea has been grown in China for thousands of years. <u>For much of that time, it was used mainly as a medicine rather than as an everyday drink.</u> Only later did tea become popular as a daily beverage enjoyed at meals and gatherings.",
    prompt: PROMPTS.function,
    choices: [
      "It explains how tea plants are grown.",
      "It argues that tea is healthier than other drinks.",
      "It describes an earlier use of tea that differs from how it was later used.",
      "It compares Chinese tea with tea from other countries.",
    ],
    answer: "C",
    explanation:
      "Подчёркнутое говорит, что сначала чай был лекарством, а следующее — что позже стал повседневным напитком. Это прежнее, отличное использование — C. О выращивании (A), пользе (B) и других странах (D) речи нет.",
  }),
  mcq({
    id: "rw-structure-054",
    skill: "structure",
    difficulty: "medium",
    passage:
      "When one European city redesigned a busy intersection, planners removed traffic lights, curbs, and most road signs, so that cars, cyclists, and pedestrians shared the same open space. Many residents predicted chaos. Instead, accidents at the intersection fell, apparently because drivers, unsure of who had the right of way, slowed down and paid closer attention.",
    prompt: PROMPTS.structure,
    choices: [
      "It describes a change to a road, notes a prediction about it, and reports a result that contradicted the prediction.",
      "It explains how traffic lights work and why they sometimes fail.",
      "It compares the traffic rules of several European countries.",
      "It describes an accident and explains who was responsible for it.",
    ],
    answer: "A",
    explanation:
      "Изменение (убрали светофоры и знаки) → прогноз (хаос) → результат вопреки прогнозу (аварий меньше). Это A. Устройства светофоров (B), сравнения стран (C) и конкретной аварии (D) нет.",
  }),
  mcq({
    id: "rw-structure-055",
    skill: "structure",
    difficulty: "medium",
    passage:
      "Archaeologists excavating an ancient settlement found hundreds of small clay balls, each about the size of a marble. <u>At first, the researchers assumed they were toys or game pieces.</u> Closer study, however, showed that many of the balls had been heated to high temperatures, suggesting they were dropped into containers to boil water for cooking.",
    prompt: PROMPTS.function,
    choices: [
      "It presents the researchers' final conclusion about the clay balls.",
      "It describes how the clay balls were made.",
      "It explains why the settlement was abandoned.",
      "It describes an initial interpretation that later evidence led researchers to revise.",
    ],
    answer: "D",
    explanation:
      "Подчёркнутое — первое предположение (игрушки), а дальше «however» и новое объяснение (камни для кипячения воды). Это D. Окончательный вывод — в последнем предложении (A), о производстве (B) и уходе людей (C) речи нет.",
  }),
  mcq({
    id: "rw-structure-056",
    skill: "structure",
    difficulty: "medium",
    passage: [
      {
        intro: "The following text is from a short story.",
        text: "The letter from her brother arrived on a gray Tuesday, and Laura read it standing at the mailbox. He wrote about his new job, the city, the apartment with a view of the river. Only in the last line, squeezed into the bottom corner of the page, did he mention that he would not be coming home for the holidays after all.",
      },
    ],
    prompt: PROMPTS.structure,
    choices: [
      "It describes a disagreement between two characters and how it is settled.",
      "It moves from cheerful news to a disappointing piece of information placed at the very end.",
      "It describes a city and then compares it with a village.",
      "It explains why a character decided to leave her job.",
    ],
    answer: "B",
    explanation:
      "Сначала бодрые новости (работа, город, квартира), и лишь в последней строке — что брат не приедет на праздники. Это B. Спора (A), сравнения с деревней (C) и ухода с работы (D) нет.",
  }),
  mcq({
    id: "rw-structure-057",
    skill: "structure",
    difficulty: "hard",
    passage:
      "Many economists have argued that cash is disappearing as more people pay with phones and cards. Economist Nadia Sultanova agrees that cash is used less often for everyday purchases. She points out, however, that the total amount of cash held by the public has actually grown in many countries, as people keep banknotes at home as savings or as a backup in emergencies.",
    prompt: PROMPTS.purpose,
    choices: [
      "To argue that card payments are less secure than cash",
      "To describe how mobile payment systems work",
      "To complicate a common claim by distinguishing between how often cash is used and how much of it people hold",
      "To explain why banks have stopped printing banknotes",
    ],
    answer: "C",
    explanation:
      "Султанова соглашается, что наличными платят реже, но показывает: количество наличных у людей растёт — их держат как сбережения. Она разделяет «как часто тратят» и «сколько хранят» — C. О безопасности (A), устройстве платежей (B) и печати банкнот (D) речи нет.",
  }),
  mcq({
    id: "rw-structure-058",
    skill: "structure",
    difficulty: "hard",
    passage: [
      {
        intro: "The following text is from an essay about cities at night.",
        text: "By day, the city belongs to commuters and shoppers, and it can feel like a machine built only for hurrying. <u>After midnight, a different city appears: bakers lighting ovens, street sweepers moving in slow lines, a lone cyclist crossing an empty square.</u> I have come to think that a city reveals its true character only to those who see both of these faces.",
      },
    ],
    prompt: PROMPTS.function,
    choices: [
      "It argues that the city is more dangerous at night than during the day.",
      "It explains why bakers prefer to work at night.",
      "It describes the author's daily commute to work.",
      "It presents images that contrast with the description of the daytime city in the previous sentence.",
    ],
    answer: "D",
    explanation:
      "Предыдущее предложение — дневной город-машина для спешки, подчёркнутое — ночной: медленные, тихие картины. Это контраст, D. Об опасности (A) и причинах ночной работы (B) речи нет, поездки автора (C) не описаны.",
  }),
  mcq({
    id: "rw-structure-059",
    skill: "structure",
    difficulty: "hard",
    passage:
      "Scientists have long known that some plants close their leaves at night and open them in the morning. For centuries, this was assumed to be a simple response to light. In the 1700s, however, an astronomer placed such a plant in a dark cupboard and observed that its leaves continued to open and close on a daily schedule, suggesting that the plant had an internal clock. Researchers have since found similar internal clocks in nearly all living things.",
    prompt: PROMPTS.structure,
    choices: [
      "It describes an assumption, presents an experiment that challenged it, and notes how the finding was later extended.",
      "It compares two theories about plant growth and concludes that both are incorrect.",
      "It explains how astronomers use plants to study the stars.",
      "It describes a plant's life cycle from seed to flower.",
    ],
    answer: "A",
    explanation:
      "Предположение (реакция на свет) → опыт в тёмном шкафу (листья всё равно открываются по графику) → расширение (внутренние часы почти у всех организмов). Это A. Двух теорий (B), астрономии с растениями (C) и жизненного цикла (D) нет.",
  }),
  mcq({
    id: "rw-structure-060",
    skill: "structure",
    difficulty: "hard",
    passage:
      "Psychologists have often explained procrastination as a problem of poor time management: people delay tasks because they misjudge how long the work will take. Psychologist Timur Akhmetov proposes a different view. In his studies, people delayed tasks mainly when the tasks made them feel anxious or bored, even when they knew exactly how long the work would take. Procrastination, he argues, is better understood as a way of avoiding unpleasant feelings than as a failure of planning.",
    prompt: PROMPTS.purpose,
    choices: [
      "To explain how people can estimate the length of tasks more accurately",
      "To present a researcher's alternative explanation for a behavior and the evidence behind it",
      "To argue that procrastination has no effect on people's work",
      "To describe how psychologists measure anxiety and boredom",
    ],
    answer: "B",
    explanation:
      "Обычное объяснение (плохое планирование) → Ахметов предлагает другое (избегание неприятных чувств) и приводит данные: люди откладывали дела, даже зная, сколько они займут. Это B. A — то самое объяснение, которое он оспаривает. C не утверждается, D — лишь деталь метода.",
  }),

  // ───────────── Cross-Text Connections
  mcq({
    id: "rw-cross-text-051",
    skill: "cross-text",
    difficulty: "easy",
    passage: [
      { label: "Text 1", text: "Some people believe that drinking coffee in the afternoon always ruins a night's sleep." },
      { label: "Text 2", text: "Sleep researchers have found that people differ widely in how quickly their bodies process caffeine. For some, an afternoon coffee has little effect on sleep; for others, even a morning cup can make it harder to fall asleep at night." },
    ],
    prompt: "Based on the texts, how would the sleep researchers in Text 2 most likely respond to the belief in Text 1?",
    choices: [
      "By agreeing that afternoon coffee affects everyone's sleep in the same way",
      "By suggesting that the effect of coffee on sleep depends on the individual",
      "By arguing that caffeine never affects sleep",
      "By claiming that people should drink coffee only at night",
    ],
    answer: "B",
    explanation:
      "Исследователи говорят, что люди по-разному перерабатывают кофеин: кому-то дневной кофе не мешает, кому-то мешает даже утренний. Значит, всё зависит от человека — B. A и C противоречат тексту 2, D не следует.",
  }),
  mcq({
    id: "rw-cross-text-052",
    skill: "cross-text",
    difficulty: "easy",
    passage: [
      { label: "Text 1", text: "A town council plans to cut down several old poplar trees along the main street, arguing that their roots are damaging the sidewalk." },
      { label: "Text 2", text: "Residents opposing the plan point out that the trees provide shade on hot summer days and are home to many birds. They suggest repairing the sidewalk around the roots instead of removing the trees." },
    ],
    prompt: "Based on the texts, how would the residents in Text 2 most likely respond to the council's plan in Text 1?",
    choices: [
      "By agreeing that the trees should be removed as soon as possible",
      "By arguing that the sidewalk is not damaged at all",
      "By claiming that birds prefer to live in newer trees",
      "By proposing a way to address the sidewalk problem without losing the trees' benefits",
    ],
    answer: "D",
    explanation:
      "Жители не спорят с тем, что тротуар повреждён, но предлагают отремонтировать его вокруг корней, сохранив тень и птиц. Это D. A противоречит им, B они не утверждают, C ничем не подкреплено.",
  }),
  mcq({
    id: "rw-cross-text-053",
    skill: "cross-text",
    difficulty: "easy",
    passage: [
      { label: "Text 1", text: "For a long time, scientists believed that only humans could use tools to solve problems." },
      { label: "Text 2", text: "Researchers have observed crows bending pieces of wire into hooks to pull food out of narrow tubes. Some crows even used one tool to reach a second, longer tool that they needed to get the food." },
    ],
    prompt: "Which choice best describes how Text 2 relates to Text 1?",
    choices: [
      "Text 2 presents observations that challenge the belief described in Text 1.",
      "Text 2 explains why crows cannot solve problems.",
      "Text 2 agrees that only humans can use tools.",
      "Text 2 describes how humans first learned to make tools.",
    ],
    answer: "A",
    explanation:
      "Текст 1 — убеждение, что орудия используют только люди. Текст 2 — вороны гнут проволоку и пользуются одним орудием, чтобы достать другое. Это опровергает убеждение — A. B и C противоречат тексту 2, о людях (D) речи нет.",
  }),
  mcq({
    id: "rw-cross-text-054",
    skill: "cross-text",
    difficulty: "medium",
    passage: [
      { label: "Text 1", text: "Many teachers assign summer reading lists, believing that students who read over the summer will return to school with stronger reading skills." },
      { label: "Text 2", text: "Education researcher Aliya Kuanysheva studied summer reading programs and found that they improved reading skills mainly when students were allowed to choose their own books. When students were required to read assigned titles they found uninteresting, many read little or nothing at all." },
    ],
    prompt: "Based on the texts, how would Kuanysheva (Text 2) most likely respond to the teachers' belief in Text 1?",
    choices: [
      "By arguing that summer reading never improves students' skills",
      "By agreeing that any assigned list will improve reading skills",
      "By suggesting that the benefits of summer reading depend on whether students can choose what they read",
      "By claiming that students read more during the school year than in summer",
    ],
    answer: "C",
    explanation:
      "Куанышева нашла: чтение летом помогает в основном когда ученики сами выбирают книги, а навязанные скучные книги многие вообще не читают. Значит, польза зависит от выбора — C. A и B — крайности, D не обсуждается.",
  }),
  mcq({
    id: "rw-cross-text-055",
    skill: "cross-text",
    difficulty: "medium",
    passage: [
      { label: "Text 1", text: "Historian Rustem Iskakov argues that the medieval city of Sauran declined mainly because its long underground water channels, which carried water from distant springs, collapsed and were never repaired." },
      { label: "Text 2", text: "Historian Mia Lindqvist agrees that the water channels failed but notes that Sauran's population had already begun falling decades earlier, when a major trade route shifted away from the city. In her view, the loss of trade left the city too poor to repair the channels when they collapsed." },
    ],
    prompt: "Based on the texts, how would Lindqvist (Text 2) most likely respond to Iskakov's argument in Text 1?",
    choices: [
      "By denying that Sauran ever had underground water channels",
      "By arguing that the channels never collapsed",
      "By claiming that the trade route shifted toward Sauran rather than away from it",
      "By suggesting that the channels' collapse was itself a consequence of an earlier cause of decline",
    ],
    answer: "D",
    explanation:
      "Линдквист согласна, что каналы разрушились, но считает: торговля ушла раньше, город обеднел и поэтому не смог их починить. Значит, упадок каналов — следствие более ранней причины, D. A и B противоречат её согласию, C — путь ушёл от города.",
  }),
  mcq({
    id: "rw-cross-text-056",
    skill: "cross-text",
    difficulty: "medium",
    passage: [
      { label: "Text 1", text: "Many coaches believe that young athletes improve fastest when they train intensely every day." },
      { label: "Text 2", text: "Sports scientist Marat Ospanov tracked young runners over a season. Those who trained hard every day improved quickly at first but were injured more often and often stopped improving by midseason. Runners who alternated hard days with easy days improved more steadily and finished the season faster." },
    ],
    prompt: "Based on the texts, how would Ospanov (Text 2) most likely respond to the coaches' belief in Text 1?",
    choices: [
      "By arguing that daily intense training may produce early gains but worse results over a full season",
      "By agreeing that young athletes should train intensely every day",
      "By claiming that young runners should not train at all",
      "By arguing that injuries have no effect on athletic performance",
    ],
    answer: "A",
    explanation:
      "У Оспанова ежедневные тяжёлые тренировки давали быстрый рост вначале, но больше травм и застой к середине сезона, а чередование — более ровный прогресс и лучший итог. Это A. B противоречит его данным, C и D он не утверждает.",
  }),
  mcq({
    id: "rw-cross-text-057",
    skill: "cross-text",
    difficulty: "hard",
    passage: [
      { label: "Text 1", text: "Linguist Gaukhar Seitova argues that children learn the meanings of new words mainly by hearing adults name objects directly—for example, when a parent points to a dog and says, \"Dog.\"" },
      { label: "Text 2", text: "Linguist Paul Becker notes that in many communities, adults rarely point to objects and name them for young children. Yet children in these communities learn words just as quickly, apparently by following conversations around them and working out what words refer to from context." },
    ],
    prompt: "Based on the texts, how would Becker (Text 2) most likely respond to Seitova's argument in Text 1?",
    choices: [
      "By agreeing that direct naming is the only way children learn words",
      "By suggesting that direct naming may not be necessary for children to learn words, since children can learn from context",
      "By arguing that children in all communities learn words slowly",
      "By claiming that adults never talk to young children",
    ],
    answer: "B",
    explanation:
      "Беккер приводит общества, где взрослые почти не называют предметы, а дети учат слова так же быстро — из контекста разговоров. Значит, прямое называние не обязательно — B. A противоречит ему. C — наоборот, дети учатся быстро. D — преувеличение: в тексте сказано «rarely point and name», а не «never talk».",
  }),
  mcq({
    id: "rw-cross-text-058",
    skill: "cross-text",
    difficulty: "hard",
    passage: [
      { label: "Text 1", text: "Researchers studying a lake found that its water became much clearer in the years after a factory upstream closed. They concluded that pollution from the factory had been the main cause of the lake's murky water." },
      { label: "Text 2", text: "Ecologist Amina Yusupova notes that during the same years, an invasive species of mussel spread through the lake. These mussels filter enormous amounts of water as they feed, removing tiny particles. Yusupova argues that the mussels may explain much of the improvement in clarity." },
    ],
    prompt: "Based on the texts, how would Yusupova (Text 2) most likely respond to the researchers' conclusion in Text 1?",
    choices: [
      "By agreeing that the factory's closing was the only reason the water became clearer",
      "By arguing that the lake's water did not actually become clearer",
      "By pointing out that another change occurring at the same time could account for the improvement the researchers observed",
      "By claiming that the factory never released pollution into the lake",
    ],
    answer: "C",
    explanation:
      "Исследователи связали прозрачность с закрытием фабрики. Юсупова указывает, что в те же годы распространились моллюски-фильтраторы, — другое одновременное изменение могло объяснить улучшение. Это C. A противоречит ей, B она не оспаривает, D не утверждает: она не говорит, что фабрика не загрязняла.",
  }),
  mcq({
    id: "rw-cross-text-059",
    skill: "cross-text",
    difficulty: "hard",
    passage: [
      { label: "Text 1", text: "Art historian Dana Mukanova praises a set of nineteenth-century landscape paintings for their accuracy, noting that the mountains, rivers, and villages they show can still be identified today." },
      { label: "Text 2", text: "Art historian Felix Hartmann agrees that the paintings' landmarks are recognizable. Comparing the paintings with surveyors' maps from the same period, however, he found that the artist routinely moved villages closer together and made mountains steeper than they were, arranging the scenes for dramatic effect." },
    ],
    prompt: "Based on the texts, how would Hartmann (Text 2) most likely respond to Mukanova's praise in Text 1?",
    choices: [
      "By arguing that the landmarks in the paintings cannot be identified at all",
      "By agreeing that the paintings show the landscape exactly as it was",
      "By claiming that the surveyors' maps were less accurate than the paintings",
      "By suggesting that recognizable landmarks do not mean the paintings are accurate, since the artist altered their arrangement",
    ],
    answer: "D",
    explanation:
      "Хартман согласен, что ориентиры узнаваемы, но по картам того времени видно: художник сдвигал деревни и делал горы круче. Значит, узнаваемость ещё не точность — D. A противоречит его согласию, B — ловушка: он как раз оспаривает точность, C не утверждается.",
  }),
  mcq({
    id: "rw-cross-text-060",
    skill: "cross-text",
    difficulty: "hard",
    passage: [
      { label: "Text 1", text: "A study found that cities with more public libraries per resident also had higher average reading scores among students. Some officials have used this finding to argue that building libraries will raise reading scores." },
      { label: "Text 2", text: "Economist Yerlan Bekov points out that the cities with the most libraries also tended to be wealthier and to spend more per student on schools. Without accounting for these differences, he argues, the study cannot show how much, if any, of the difference in reading scores is due to libraries." },
    ],
    prompt: "Based on the texts, how would Bekov (Text 2) most likely respond to the officials' argument in Text 1?",
    choices: [
      "He would caution that the association between libraries and scores may reflect other differences between the cities.",
      "He would argue that libraries lower students' reading scores.",
      "He would agree that the study proves libraries raise reading scores.",
      "He would claim that wealthier cities have fewer libraries.",
    ],
    answer: "A",
    explanation:
      "Беков указывает, что города с библиотеками ещё и богаче и больше тратят на школы. Без учёта этого нельзя сказать, что дело в библиотеках: связь может отражать другие различия — A. B и D противоречат данным, C — наоборот.",
  }),
];

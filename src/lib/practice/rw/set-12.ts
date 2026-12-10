import "server-only";
import { mcq, PROMPTS } from "@/lib/course/build";
import type { Question } from "@/lib/sat/types";

const DATA_PROMPT = "Which choice most effectively uses data from the table to support the claim?";

/** Партия 12: Information and Ideas — главная идея, доказательство из текста, данные, вывод (по 10 задач). */
export const RW_SET_12: Question[] = [
  // ───────────── Central Ideas and Details
  mcq({
    id: "rw-central-idea-031",
    skill: "central-idea",
    difficulty: "easy",
    passage:
      "Lichens may look like simple patches of color on rocks and tree bark, but each one is actually a partnership between two different organisms: a fungus and an alga. The alga uses sunlight to make food, which it shares with the fungus. In return, the fungus provides shelter and holds onto water, allowing the pair to survive in harsh places where neither could live alone.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Lichens grow only on rocks.",
      "A lichen is a partnership in which a fungus and an alga each provide something the other needs.",
      "Algae cannot make their own food.",
      "Fungi are more important than algae in most ecosystems.",
    ],
    answer: "B",
    explanation:
      "Текст объясняет, что лишайник — союз гриба и водоросли: водоросль даёт пищу, гриб — укрытие и воду. Это B. Лишайники растут и на коре (A), водоросль как раз делает пищу (C), сравнения важности (D) нет.",
  }),
  mcq({
    id: "rw-central-idea-032",
    skill: "central-idea",
    difficulty: "easy",
    passage:
      "When the city of Taraz opened a free bicycle-repair workshop in a public park, organizers expected a few dozen visitors each month. Instead, more than four hundred people came in the first month alone. Volunteers taught visitors how to fix flat tires, adjust brakes, and replace chains, and many visitors returned later to help teach others.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Most residents of Taraz do not own bicycles.",
      "The workshop closed after its first month.",
      "Bicycle repairs are too difficult for most people to learn.",
      "A free bicycle-repair workshop proved far more popular than its organizers had expected.",
    ],
    answer: "D",
    explanation:
      "Ждали несколько десятков человек, пришло более четырёхсот, и многие сами стали учить других. Это D. О владении велосипедами (A) и закрытии (B) не сказано, C противоречит тому, что люди научились и учили других.",
  }),
  mcq({
    id: "rw-central-idea-033",
    skill: "central-idea",
    difficulty: "easy",
    passage:
      "Hot springs form when rainwater seeps deep underground, where it is heated by hot rock. The heated water becomes lighter and rises back toward the surface through cracks in the ground. By the time it emerges, it may carry dissolved minerals picked up along the way, which is why some hot springs leave colorful deposits around their edges.",
    prompt: "According to the text, why do some hot springs leave colorful deposits?",
    choices: [
      "Because the water carries dissolved minerals picked up underground",
      "Because rainwater is colored before it seeps into the ground",
      "Because the hot rock rises to the surface with the water",
      "Because the springs are found only in areas with colorful soil",
    ],
    answer: "A",
    explanation:
      "Ответ в последнем предложении: вода несёт растворённые минералы, набранные под землёй, — отсюда цветные отложения. Это A. Дождевая вода не окрашена (B), горячая порода не поднимается (C), о почве (D) ничего нет.",
  }),
  mcq({
    id: "rw-central-idea-034",
    skill: "central-idea",
    difficulty: "medium",
    passage:
      "For centuries, the nomadic peoples of the Central Asian steppe moved their herds between summer and winter pastures. The yurt, a round tent with a wooden frame covered in felt, was ideally suited to this life. It could be taken apart and loaded onto a few animals in about an hour, yet its thick felt walls kept families warm through winters when temperatures fell far below freezing.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Nomadic peoples stopped using yurts once they began raising herds.",
      "The yurt was difficult to move but very warm.",
      "The yurt's design met both the need to move often and the need for protection from harsh winters.",
      "Felt was the most valuable trade good on the steppe.",
    ],
    answer: "C",
    explanation:
      "Юрта подходила кочевникам: её быстро разбирали и везли, и при этом она держала тепло в морозы. Две потребности — переезды и защита от холода. Это C. B противоречит тексту (разбиралась за час), A и D не сказано.",
  }),
  mcq({
    id: "rw-central-idea-035",
    skill: "central-idea",
    difficulty: "medium",
    passage:
      "Many people assume that the best way to reduce food waste is to encourage households to throw away less. Researcher Petra Holm points out that in many countries, a large share of food is lost long before it reaches homes: fruit left unharvested because it does not meet size standards, grain spoiled in poor storage, and produce damaged during transport. Reducing these earlier losses, she argues, may matter as much as changing household habits.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Holm argues that households waste very little food.",
      "Holm argues that efforts to reduce food waste should also address losses that occur before food reaches consumers.",
      "Holm argues that size standards for fruit should be made stricter.",
      "Holm argues that transportation is the only cause of food waste.",
    ],
    answer: "B",
    explanation:
      "Хольм указывает, что много еды теряется до того, как она попадает домой, и бороться надо и с этими потерями. Это B. A — ловушка: она говорит «as much as», а не что дома почти ничего не выбрасывают. C — наоборот, D — транспорт лишь один из примеров.",
  }),
  mcq({
    id: "rw-central-idea-036",
    skill: "central-idea",
    difficulty: "medium",
    passage: [
      {
        intro: "The following text is from a short story. Erlan has come to the city to work in his uncle's shop.",
        text: "At home, Erlan had known every person he passed on the road, and every person had known him. Here, hundreds of strangers hurried past the shop window each hour without a glance. At first he found this freeing; by the end of the second week, he caught himself waving to the baker across the street simply because the man had once nodded at him.",
      },
    ],
    prompt: PROMPTS.mainIdea,
    choices: [
      "Erlan dislikes his uncle and wants to return home immediately.",
      "Erlan is pleased that nobody in the city recognizes him and hopes it stays that way.",
      "Erlan becomes friends with many people in the city during his first week.",
      "Erlan's initial enjoyment of the city's anonymity gives way to a desire for connection.",
    ],
    answer: "D",
    explanation:
      "Сначала безымянность города кажется ему свободой, но через две недели он машет пекарю, который однажды кивнул, — ему не хватает общения. Это D. B — ловушка: верно только для начала. О дяде (A) ничего нет, друзей (C) он не завёл.",
  }),
  mcq({
    id: "rw-central-idea-037",
    skill: "central-idea",
    difficulty: "hard",
    passage:
      "Researchers have long debated why so many early civilizations arose along rivers. The usual explanation emphasizes fertile soil and reliable water for crops. Archaeologist Hamid Rostami argues that this account leaves out something just as important: rivers served as highways. Boats could move grain, stone, and people far more cheaply than animals could on land, allowing rulers to collect taxes and feed large cities from wide surrounding regions.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Rostami argues that river transport, not only fertile soil and water, helped make early river civilizations possible.",
      "Rostami argues that fertile soil was unimportant to early civilizations.",
      "Rostami argues that early civilizations rarely used boats.",
      "Rostami argues that rulers of early civilizations did not collect taxes.",
    ],
    answer: "A",
    explanation:
      "Ростами не отвергает плодородие и воду, а добавляет «just as important» фактор — реки как дороги для перевозок. Это A. B — ловушка: он говорит, что привычное объяснение неполное, а не что почва не важна. C и D противоречат тексту.",
  }),
  mcq({
    id: "rw-central-idea-038",
    skill: "central-idea",
    difficulty: "hard",
    passage:
      "When a new medicine is approved, its label lists side effects reported during clinical trials. Pharmacologist Mei Tanaka notes that such trials typically include a few thousand people followed for months, so side effects that are very rare, or that appear only after years of use, may go undetected. For this reason, she argues, tracking patients' experiences after a medicine reaches the market is not a formality but an essential part of understanding its safety.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Tanaka argues that clinical trials are useless for testing new medicines.",
      "Tanaka argues that most new medicines have dangerous side effects.",
      "Tanaka argues that because trials cannot catch every side effect, monitoring medicines after approval is essential.",
      "Tanaka argues that medicine labels should not list side effects.",
    ],
    answer: "C",
    explanation:
      "Испытания охватывают тысячи людей на месяцы, поэтому редкие и отложенные эффекты могут пройти незамеченными — значит, наблюдение после выхода лекарства обязательно. Это C. A — преувеличение, B не сказано, D противоречит тексту.",
  }),
  mcq({
    id: "rw-central-idea-039",
    skill: "central-idea",
    difficulty: "hard",
    passage: [
      {
        intro: "The following text is from a novel. Assel is an elderly woman who has lived alone since her husband's death.",
        text: "Her children called every Sunday and asked whether she was lonely. She always said no, and they always sounded relieved. It was not exactly a lie. She had the radio, the garden, the neighbor's cat that came for milk. Only on certain evenings, when the light fell across the empty chair in a particular way, did she find herself speaking aloud to no one, and stop, embarrassed, as if someone might have heard.",
      },
    ],
    prompt: PROMPTS.mainIdea,
    choices: [
      "Assel's children rarely contact her.",
      "Assel is content with her routines but still feels moments of loneliness she does not share with her children.",
      "Assel is planning to move in with one of her children.",
      "Assel is deeply unhappy and tells her children so every week.",
    ],
    answer: "B",
    explanation:
      "Ассель говорит детям, что ей не одиноко, и это «не совсем ложь»: у неё радио, сад, кошка. Но иногда вечером она разговаривает с пустым стулом — одиночество есть, и она о нём молчит. Это B. A противоречит звонкам каждое воскресенье, C не сказано, D — она говорит детям обратное.",
  }),
  mcq({
    id: "rw-central-idea-040",
    skill: "central-idea",
    difficulty: "hard",
    passage:
      "Some economists predicted that the spread of automatic teller machines (ATMs) would eliminate most jobs for bank tellers. In the decades after ATMs became common, however, the number of tellers in some countries remained steady or even grew. Because ATMs made each branch cheaper to run, banks opened many more branches, and tellers increasingly spent their time helping customers with loans and other services rather than handling cash.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "ATMs caused most bank tellers to lose their jobs.",
      "Banks opened more branches because customers disliked using ATMs.",
      "Economists correctly predicted how ATMs would affect banking.",
      "Rather than simply eliminating teller jobs, ATMs contributed to changes that kept many tellers employed in different roles.",
    ],
    answer: "D",
    explanation:
      "Предсказывали исчезновение кассиров, но банкоматы удешевили отделения, отделений стало больше, а кассиры перешли к консультациям. Это D. A и C противоречат тексту, B — причина открытия отделений другая (они стали дешевле).",
  }),

  // ───────────── Command of Evidence: Textual
  mcq({
    id: "rw-evidence-text-031",
    skill: "evidence-text",
    difficulty: "easy",
    passage: "A city official claims that the new recycling bins placed in parks have reduced the amount of litter left on the ground.",
    prompt: "Which finding, if true, would most directly support the official's claim?",
    choices: [
      "Park workers collected significantly less litter from the ground in the months after the bins were installed than in the same months a year earlier.",
      "The recycling bins are painted green and blue.",
      "Most park visitors come on weekends.",
      "The city plans to install more benches in its parks next year.",
    ],
    answer: "A",
    explanation:
      "Утверждение: урны → меньше мусора на земле. A сравнивает количество мусора до и после установки. Цвет урн (B), выходные (C) и скамейки (D) не про мусор.",
  }),
  mcq({
    id: "rw-evidence-text-032",
    skill: "evidence-text",
    difficulty: "easy",
    passage: "A biologist claims that a certain species of moth is attracted mainly to white flowers.",
    prompt: "Which finding, if true, would most directly support the biologist's claim?",
    choices: [
      "The moth is active mainly at night.",
      "The moth's wings are brown with small gray spots.",
      "In a garden with flowers of many colors, the moths landed on white flowers far more often than on flowers of any other color.",
      "The moth lays its eggs on the leaves of oak trees.",
    ],
    answer: "C",
    explanation:
      "Нужно сравнение: белые цветы против остальных. C показывает, что моль садилась на белые гораздо чаще. Ночная активность (A), окраска крыльев (B) и кладка яиц (D) не говорят о выборе цветов.",
  }),
  mcq({
    id: "rw-evidence-text-033",
    skill: "evidence-text",
    difficulty: "easy",
    passage: "A teacher claims that students who keep a reading journal read more books during the school year than students who do not.",
    prompt: "Which finding, if true, would most directly support the teacher's claim?",
    choices: [
      "Reading journals can be bought at most bookstores.",
      "Students who kept reading journals finished an average of 14 books during the year, compared with 8 books for students who did not.",
      "Many students prefer reading novels to reading nonfiction.",
      "The school library added 500 new books this year.",
    ],
    answer: "B",
    explanation:
      "Нужно сравнение по числу книг: 14 против 8 — это B. Где купить дневник (A), жанровые предпочтения (C) и новые книги библиотеки (D) не сравнивают группы.",
  }),
  mcq({
    id: "rw-evidence-text-034",
    skill: "evidence-text",
    difficulty: "medium",
    passage: "Agricultural scientist Kanat Yesimov claims that a new variety of potato is more resistant to drought than the variety most farmers in the region currently grow.",
    prompt: "Which finding, if true, would most directly support Yesimov's claim?",
    choices: [
      "The new variety has a slightly sweeter taste than the common variety.",
      "The new variety was developed over a period of eight years.",
      "Farmers in the region usually plant potatoes in early spring.",
      "During a dry summer, fields of the new variety produced nearly twice as many potatoes as nearby fields of the common variety.",
    ],
    answer: "D",
    explanation:
      "Устойчивость к засухе проверяется урожаем в засуху. D: в сухое лето новый сорт дал почти вдвое больше. Вкус (A), время выведения (B) и сроки посадки (C) не про засуху.",
  }),
  mcq({
    id: "rw-evidence-text-035",
    skill: "evidence-text",
    difficulty: "medium",
    passage: "Art historian Lucia Ferraro claims that a painting long attributed to a famous artist was actually painted by one of his students.",
    prompt: "Which finding, if true, would most directly support Ferraro's claim?",
    choices: [
      "The painting has been displayed in the same museum for more than a century.",
      "The famous artist taught dozens of students during his career.",
      "Brushwork in the painting closely matches that of the student's signed works and differs from that of the famous artist.",
      "The painting depicts a scene from the city where the famous artist lived.",
    ],
    answer: "C",
    explanation:
      "Нужна особенность, указывающая именно на ученика. C: мазок совпадает с подписанными работами ученика и отличается от мастера. A — история хранения, B — лишь возможность, D подходит обоим.",
  }),
  mcq({
    id: "rw-evidence-text-036",
    skill: "evidence-text",
    difficulty: "medium",
    passage:
      "In the poem \"Old Orchard,\" the speaker suggests that the trees her grandfather planted connect her to him even though he is no longer alive.",
    prompt: "Which quotation from the poem most effectively illustrates this claim?",
    choices: [
      "\"The apples ripen late in this cold valley,\"",
      "\"Each spring the blossoms open as he left them, / and in their shade I feel his hand on mine.\"",
      "\"The fence along the road has rotted through,\"",
      "\"The neighbors' children climb the lowest branches,\"",
    ],
    answer: "B",
    explanation:
      "Нужна связь с дедом через деревья. В B цветы распускаются «as he left them», а в их тени она чувствует его руку. A, C и D описывают сад без деда.",
  }),
  mcq({
    id: "rw-evidence-text-037",
    skill: "evidence-text",
    difficulty: "hard",
    passage:
      "Sociologist Aigul Mukasheva claims that people are more likely to recycle when their neighbors can see them doing it. To test this, she studied two apartment buildings: in one, recycling bins were placed in a busy courtyard; in the other, identical bins were placed in a closed storage room.",
    prompt: "Which finding from Mukasheva's study, if true, would most directly support her claim?",
    choices: [
      "Residents of both buildings said they believed recycling was important.",
      "The building with bins in the storage room had more residents than the other building.",
      "Bins in the courtyard collected a much larger share of residents' recyclable waste than bins in the storage room, even though the two buildings were similar in size and population.",
      "Bins in the storage room were emptied less often than bins in the courtyard.",
    ],
    answer: "C",
    explanation:
      "Нужен результат: там, где соседи видят, перерабатывают больше, а остальное одинаково. C даёт и разницу в доле переработки, и сходство домов. A — слова, а не поведение. B — различие домов, которое мешает выводу. D само по себе неоднозначно: реже опорожняют может значить и меньше мусора, и просто другой график.",
  }),
  mcq({
    id: "rw-evidence-text-038",
    skill: "evidence-text",
    difficulty: "hard",
    passage:
      "Some researchers have suggested that a species of desert lizard changes color mainly to control its body temperature, becoming darker to absorb heat on cold mornings. Biologist Tomás Vidal argues instead that the color change mainly serves to signal to other lizards.",
    prompt: "Which finding, if true, would most directly support Vidal's argument rather than the other researchers' suggestion?",
    choices: [
      "The lizards are usually darker in the early morning than at midday.",
      "Lizards kept alone in warm enclosures with constant temperatures still changed color dramatically whenever another lizard was placed in view.",
      "The lizards live in deserts where temperatures vary widely between day and night.",
      "Darker lizards warmed up more quickly than lighter lizards on cold mornings.",
    ],
    answer: "B",
    explanation:
      "Чтобы предпочесть версию Видаля, нужно исключить температуру и оставить сигнал. В B температура постоянная, а цвет резко меняется, как только появляется другая ящерица. A и D поддерживают как раз «температурную» версию, C — лишь условия обитания.",
  }),
  mcq({
    id: "rw-evidence-text-039",
    skill: "evidence-text",
    difficulty: "hard",
    passage:
      "In the novel The Long Winter, the narrator, Daulet, often describes his father as stern, but the novel suggests that Daulet gradually recognizes his father's hidden tenderness.",
    prompt: "Which quotation from the novel most effectively illustrates this claim?",
    choices: [
      "\"My father rose before dawn every day of my childhood and never once complained of the cold.\"",
      "\"He spoke to the horses more gently than he ever spoke to us, or so I believed then.\"",
      "\"Only years later did I learn that the coat I wore that winter had been his, and that he had gone without one.\"",
      "\"Our village lay three days' ride from the nearest town.\"",
    ],
    answer: "C",
    explanation:
      "Нужны и осознание («gradually recognizes»), и скрытая нежность. В C Даулет «only years later» узнаёт, что отец отдал ему своё пальто и мёрз сам. A — стойкость отца, не нежность. B — ловушка: «or so I believed then» намекает на пересмотр, но нежность там проявляется к лошадям, а не к сыну. D — о деревне.",
  }),
  mcq({
    id: "rw-evidence-text-040",
    skill: "evidence-text",
    difficulty: "hard",
    passage:
      "Economist Laura Kessler claims that a city's decision to make public transit free increased the number of trips taken by low-income residents, not just by residents who already rode the bus often.",
    prompt: "Which finding, if true, would most directly support Kessler's claim?",
    choices: [
      "After transit became free, the total number of bus trips in the city rose by 20%.",
      "Before transit became free, many low-income residents said the fares were too expensive.",
      "Transit ridership in the city had been falling slowly for several years before fares were eliminated.",
      "After transit became free, many low-income residents who had rarely ridden the bus began taking several trips per week, according to fare-card records.",
    ],
    answer: "D",
    explanation:
      "Утверждение о двух вещах: выросли поездки малообеспеченных и не только за счёт постоянных пассажиров. D показывает, что начали ездить именно те, кто раньше почти не ездил, и по данным карт. A — общий рост без деления на группы. B — мнение до отмены платы, а не изменение поездок. C — прошлая тенденция.",
  }),

  // ───────────── Command of Evidence: Quantitative
  mcq({
    id: "rw-evidence-data-031",
    skill: "evidence-data",
    difficulty: "easy",
    passage: "A gardener claims that, of the four tomato varieties she grew, Cherry Gold produced the most tomatoes per plant.",
    table: {
      title: "Average Tomatoes per Plant",
      headers: ["Variety", "Tomatoes per plant"],
      rows: [
        ["Red Star", "18"],
        ["Cherry Gold", "42"],
        ["Big Beef", "11"],
        ["Plum Early", "27"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "Big Beef produced the fewest tomatoes per plant, at 11.",
      "Plum Early produced more tomatoes per plant than Red Star.",
      "Cherry Gold produced 42 tomatoes per plant, more than Red Star (18), Big Beef (11), or Plum Early (27).",
      "Red Star produced 18 tomatoes per plant.",
    ],
    answer: "C",
    explanation:
      "Нужно сравнить Cherry Gold со всеми остальными: 42 больше 18, 11 и 27 — это C. Остальные варианты Cherry Gold не упоминают.",
  }),
  mcq({
    id: "rw-evidence-data-032",
    skill: "evidence-data",
    difficulty: "easy",
    passage: "A transit agency claims that the number of passengers on its night buses has grown each year since the service began in 2022.",
    table: {
      title: "Average Weekly Night-Bus Passengers",
      headers: ["Year", "Passengers per week"],
      rows: [
        ["2022", "1,150"],
        ["2023", "1,620"],
        ["2024", "2,080"],
        ["2025", "2,470"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "Weekly passengers rose from 1,150 in 2022 to 1,620 in 2023, 2,080 in 2024, and 2,470 in 2025.",
      "The night buses carried 2,470 passengers per week in 2025.",
      "The night buses carried more passengers in 2024 than in 2022.",
      "The night buses carried 1,150 passengers per week in their first year.",
    ],
    answer: "A",
    explanation:
      "«Росло каждый год» — нужно показать все годы по порядку. Это A. B и D — по одному числу, C пропускает 2023 и 2025 и не доказывает рост каждый год.",
  }),
  mcq({
    id: "rw-evidence-data-033",
    skill: "evidence-data",
    difficulty: "easy",
    passage: "A student claims that the school's chess club has more members than its robotics club.",
    table: {
      title: "Membership in School Clubs",
      headers: ["Club", "Members"],
      rows: [
        ["Debate", "24"],
        ["Chess", "37"],
        ["Robotics", "29"],
        ["Drama", "41"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "The drama club has the most members, with 41.",
      "The debate club has 24 members.",
      "The robotics club has more members than the debate club.",
      "The chess club has 37 members, while the robotics club has 29.",
    ],
    answer: "D",
    explanation:
      "Утверждение сравнивает шахматы и робототехнику: 37 > 29 — это D. A и B — о других клубах, C сравнивает робототехнику с дебатами.",
  }),
  mcq({
    id: "rw-evidence-data-034",
    skill: "evidence-data",
    difficulty: "medium",
    passage:
      "Researchers measured how much water different crops need. A farmer claims that switching from rice to millet would let her grow a crop using less than a quarter of the water.",
    table: {
      title: "Water Needed per Growing Season",
      headers: ["Crop", "Water needed (mm)"],
      rows: [
        ["Rice", "1,400"],
        ["Wheat", "550"],
        ["Millet", "300"],
        ["Cotton", "800"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "Wheat needs 550 mm of water per season, less than cotton.",
      "Millet needs 300 mm of water per season, compared with 1,400 mm for rice.",
      "Millet needs less water than any other crop in the table.",
      "Rice needs 1,400 mm of water per season.",
    ],
    answer: "B",
    explanation:
      "Утверждение сравнивает просо с рисом: «меньше четверти воды». 300 < 1 400 ÷ 4 = 350 — это видно только из B. A — о пшенице и хлопке, D — только рис. C — ловушка: просо действительно самое «экономное», но без числа для риса нельзя проверить «меньше четверти».",
  }),
  mcq({
    id: "rw-evidence-data-035",
    skill: "evidence-data",
    difficulty: "medium",
    passage:
      "A hospital tested two reminder methods for patients' follow-up appointments. An administrator claims that text-message reminders reduced missed appointments more than phone-call reminders did.",
    table: {
      title: "Missed Follow-Up Appointments",
      headers: ["Reminder method", "Appointments scheduled", "Appointments missed"],
      rows: [
        ["No reminder", "500", "95"],
        ["Phone call", "500", "60"],
        ["Text message", "500", "35"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "With no reminder, patients missed 95 of 500 appointments.",
      "Each reminder method was tested on 500 scheduled appointments.",
      "Patients who received phone calls missed 60 appointments, fewer than patients who received no reminder.",
      "Patients who received text messages missed only 35 of 500 appointments, compared with 60 of 500 for patients who received phone calls.",
    ],
    answer: "D",
    explanation:
      "Сравниваются сообщения и звонки: 35 против 60 из 500 — это D. A — без напоминаний, B — только размер групп, C сравнивает звонки с отсутствием напоминаний.",
  }),
  mcq({
    id: "rw-evidence-data-036",
    skill: "evidence-data",
    difficulty: "medium",
    passage:
      "A wildlife group counted migrating cranes at a lake each autumn. An ecologist claims that the number of cranes fell sharply after a nearby wetland was drained in 2020 and has not recovered since.",
    table: {
      title: "Cranes Counted at the Lake Each Autumn",
      headers: ["Year", "Cranes"],
      rows: [
        ["2018", "4,300"],
        ["2019", "4,150"],
        ["2020", "4,200"],
        ["2021", "1,900"],
        ["2022", "1,750"],
        ["2023", "1,820"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "The number of cranes was highest in 2018, at 4,300.",
      "Counts stayed above 4,000 from 2018 to 2020, dropped to 1,900 in 2021, and remained below 2,000 through 2023.",
      "The number of cranes rose slightly from 2022 to 2023.",
      "In 2019, 4,150 cranes were counted at the lake.",
    ],
    answer: "B",
    explanation:
      "Утверждение из двух частей: резкое падение после 2020 года и отсутствие восстановления. B показывает и уровень до, и падение в 2021-м, и то, что потом не выросло выше 2 000. A и D — отдельные годы до осушения. C — небольшой рост, который скорее отвлекает от вывода.",
  }),
  mcq({
    id: "rw-evidence-data-037",
    skill: "evidence-data",
    difficulty: "hard",
    passage:
      "Researchers compared three types of home insulation. They concluded that type R offers the best value, because although it costs more than type P, it saves far more on heating, and it costs much less than type S while saving almost as much.",
    table: {
      title: "Insulation Cost and Heating Savings",
      headers: ["Type", "Installation cost ($)", "Yearly heating savings ($)"],
      rows: [
        ["P", "1,200", "150"],
        ["R", "2,000", "420"],
        ["S", "4,500", "460"],
      ],
    },
    prompt: "Which choice most effectively uses data from the table to support the researchers' conclusion?",
    choices: [
      "Type S saves $460 per year, more than any other type of insulation.",
      "Type P costs $1,200 to install, less than the other two types.",
      "Type R costs $800 more than type P but saves $270 more per year, and it costs $2,500 less than type S while saving only $40 less per year.",
      "Type R saves $420 per year in heating costs.",
    ],
    answer: "C",
    explanation:
      "Вывод сравнивает R с обоими вариантами: с P (дороже, но экономит гораздо больше) и с S (намного дешевле, а экономит почти столько же). C даёт оба сравнения: +$800 и +$270; −$2 500 и −$40. A и B хвалят другие типы, D — одно число.",
  }),
  mcq({
    id: "rw-evidence-data-038",
    skill: "evidence-data",
    difficulty: "hard",
    passage:
      "A researcher studied how students at four schools get to school. She claims that the share of students who walk is highest at schools located closest to residential neighborhoods. ______",
    table: {
      title: "Distance from Neighborhoods and Share of Students Who Walk",
      headers: ["School", "Average distance from students' homes (km)", "Students who walk"],
      rows: [
        ["Alatau", "0.8", "62%"],
        ["Baiterek", "1.9", "38%"],
        ["Karatal", "3.5", "14%"],
        ["Dostyk", "5.2", "6%"],
      ],
    },
    prompt: "Which choice most effectively uses data from the table to complete the text?",
    choices: [
      "Dostyk, where students live an average of 5.2 km away, has the lowest share of walkers, at 6%.",
      "Baiterek has a higher share of walkers than Karatal.",
      "At Alatau, students live an average of 0.8 km from the school.",
      "As the average distance from students' homes rises from 0.8 km at Alatau to 5.2 km at Dostyk, the share of students who walk falls from 62% to 6%.",
    ],
    answer: "D",
    explanation:
      "Утверждение — о закономерности: чем ближе школа, тем больше пешеходов. D показывает её по всей таблице: расстояние растёт, доля пешеходов падает. A — только один край, B — два средних значения без расстояний, C — расстояние без доли пешеходов.",
  }),
  mcq({
    id: "rw-evidence-data-039",
    skill: "evidence-data",
    difficulty: "hard",
    passage:
      "An ecologist tested whether adding wooden nest boxes helps a species of owl. She claims that the boxes increased the number of nesting pairs but did not increase the average number of chicks raised per pair.",
    table: {
      title: "Owl Nesting Before and After Nest Boxes Were Added",
      headers: ["Period", "Nesting pairs", "Average chicks per pair", "Total chicks"],
      rows: [
        ["Three years before", "14", "2.6", "36"],
        ["Three years after", "25", "2.5", "63"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "The total number of chicks rose from 36 to 63 after the nest boxes were added.",
      "The number of nesting pairs rose from 14 to 25, while the average number of chicks per pair stayed about the same (2.6 before and 2.5 after).",
      "After the nest boxes were added, there were 25 nesting pairs.",
      "Before the nest boxes were added, each pair raised an average of 2.6 chicks.",
    ],
    answer: "B",
    explanation:
      "В утверждении две части: пар больше, птенцов на пару — не больше. B показывает обе: 14 → 25 пар и 2,6 → 2,5 птенца. A — ловушка: рост общего числа верен, но об этом утверждение не говорит. C и D — по одному числу.",
  }),
  mcq({
    id: "rw-evidence-data-040",
    skill: "evidence-data",
    difficulty: "hard",
    passage:
      "A city surveyed residents about a proposed new stadium. A journalist claims that support for the stadium was strongest among younger residents and declined with each older age group.",
    table: {
      title: "Residents Who Support the New Stadium",
      headers: ["Age group", "Residents surveyed", "Share who support"],
      rows: [
        ["18–29", "320", "71%"],
        ["30–44", "410", "58%"],
        ["45–64", "380", "43%"],
        ["65 and older", "290", "29%"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "The age group 30–44 had the largest number of residents surveyed, at 410.",
      "More than half of residents aged 30–44 supported the stadium.",
      "Support for the stadium was 71% among residents aged 18–29, 58% among those aged 30–44, 43% among those aged 45–64, and 29% among those 65 and older.",
      "Only 29% of residents aged 65 and older supported the stadium.",
    ],
    answer: "C",
    explanation:
      "Утверждение — о снижении поддержки с каждой возрастной группой. Это видно, только если перечислить все группы по порядку: 71% → 58% → 43% → 29% — C. A — ловушка: число опрошенных не говорит о поддержке. B и D — по одной группе.",
  }),

  // ───────────── Inferences
  mcq({
    id: "rw-inference-031",
    skill: "inference",
    difficulty: "easy",
    passage:
      "A bookstore moved its children's section from the back of the store to a spot right beside the entrance. In the months that followed, sales of children's books rose sharply, while sales in other sections stayed about the same. This suggests that ______",
    prompt: PROMPTS.logical,
    choices: [
      "customers stopped buying books for adults.",
      "the bookstore raised the prices of children's books.",
      "the new location made children's books more noticeable to customers.",
      "children prefer to shop without their parents.",
    ],
    answer: "C",
    explanation:
      "Изменилось только место отдела — и выросли продажи именно детских книг. Логично: у входа их чаще замечают. Это C. Остальные продажи не упали (A), о ценах (B) и детях без родителей (D) ничего не сказано.",
  }),
  mcq({
    id: "rw-inference-032",
    skill: "inference",
    difficulty: "easy",
    passage:
      "Camels can go for days without drinking water. When they finally find water, they can drink more than 100 liters in a matter of minutes. Their bodies also lose very little water through sweating, even in intense heat. These traits make camels well suited to ______",
    prompt: PROMPTS.logical,
    choices: [
      "living in cold, snowy regions.",
      "traveling long distances in hot, dry places where water is scarce.",
      "swimming across wide rivers.",
      "living in dense rainforests.",
    ],
    answer: "B",
    explanation:
      "Долго без воды, быстро запасаются, мало теряют влаги в жару — всё это подходит для жарких сухих мест, где воды мало: B. Остальные варианты не связаны с нехваткой воды.",
  }),
  mcq({
    id: "rw-inference-033",
    skill: "inference",
    difficulty: "easy",
    passage:
      "A small museum began offering free admission on the first Sunday of every month. On those Sundays, the number of visitors is usually about three times higher than on other Sundays. The museum's director therefore believes that ______",
    prompt: PROMPTS.logical,
    choices: [
      "the cost of admission discourages some people from visiting on other days.",
      "the museum should close on Sundays.",
      "visitors prefer the museum's newest exhibits.",
      "most visitors come from other countries.",
    ],
    answer: "A",
    explanation:
      "В бесплатные воскресенья посетителей втрое больше — значит, цена билета удерживает часть людей в обычные дни. Это A. B противоречит интересу посетителей, о выставках (C) и иностранцах (D) нет данных.",
  }),
  mcq({
    id: "rw-inference-034",
    skill: "inference",
    difficulty: "medium",
    passage:
      "Ice cores drilled from ancient glaciers contain tiny bubbles of air trapped when the snow first fell and was pressed into ice. Because the air in each bubble has remained sealed since that time, scientists can analyze bubbles from deep layers of the ice to learn ______",
    prompt: PROMPTS.logical,
    choices: [
      "how fast the glacier is currently melting.",
      "what the atmosphere was like at the time those layers formed.",
      "how much snow will fall on the glacier next year.",
      "why the glacier formed in that particular place.",
    ],
    answer: "B",
    explanation:
      "Пузырьки запечатаны с момента, когда слой образовался, — значит, по ним можно узнать состав воздуха в то время. Это B. Скорость таяния сейчас (A), будущий снег (C) и причина появления ледника (D) из пузырьков не следуют.",
  }),
  mcq({
    id: "rw-inference-035",
    skill: "inference",
    difficulty: "medium",
    passage:
      "A city installed speed cameras on one busy road but not on a similar road nearby. Over the next year, accidents on the road with cameras fell by 30%. On the road without cameras, accidents rose by 5%, and traffic on that road increased noticeably. One possible explanation for the rise on the second road is that ______",
    prompt: PROMPTS.logical,
    choices: [
      "the speed cameras on the first road were not working properly.",
      "accidents always increase on roads near cameras.",
      "drivers on the second road drove more slowly than before.",
      "some drivers began avoiding the road with cameras and used the second road instead.",
    ],
    answer: "D",
    explanation:
      "На второй дороге выросло движение — логично, что часть водителей ушла от камер на неё, отсюда и больше аварий. Это D. A противоречит снижению аварий на первой дороге, B — слишком общее правило, C не объясняет роста аварий и не следует из текста.",
  }),
  mcq({
    id: "rw-inference-036",
    skill: "inference",
    difficulty: "medium",
    passage:
      "In a study of a forest, researchers found that young oak trees grew best in areas where deer could not reach them. Where deer were present, most young oaks were eaten before they grew taller than a meter, while young pines—which deer rarely eat—grew normally. If deer populations in the forest continue to increase, the forest will likely ______",
    prompt: PROMPTS.logical,
    choices: [
      "contain a growing share of pines relative to oaks over time.",
      "lose all of its pine trees within a few years.",
      "become home to fewer deer as oaks spread.",
      "contain more young oaks than it does today.",
    ],
    answer: "A",
    explanation:
      "Олени съедают молодые дубы, а сосны почти не трогают. Больше оленей — меньше дубов вырастает, сосны растут как прежде: доля сосен будет расти — A. B — наоборот, C и D противоречат тому, что дубы будут съедаться.",
  }),
  mcq({
    id: "rw-inference-037",
    skill: "inference",
    difficulty: "hard",
    passage:
      "Linguists studying an ancient language know the meanings of only a few hundred of its words, all taken from royal inscriptions carved in stone. Because such inscriptions dealt mostly with wars, building projects, and religious ceremonies, the known vocabulary of the language is likely ______",
    prompt: PROMPTS.logical,
    choices: [
      "complete, since royal inscriptions recorded every word in the language.",
      "made up mostly of words borrowed from other languages.",
      "limited mainly to certain topics and missing many words used in everyday life.",
      "easier to understand than the vocabulary of modern languages.",
    ],
    answer: "C",
    explanation:
      "Известные слова взяты из надписей о войнах, стройках и обрядах — значит, словарь ограничен этими темами, а бытовых слов в нём, скорее всего, мало. Это C. A — противоположность (известно лишь несколько сотен слов), B и D ничем не подкреплены.",
  }),
  mcq({
    id: "rw-inference-038",
    skill: "inference",
    difficulty: "hard",
    passage:
      "A researcher studied two groups of rats. One group lived in plain cages; the other lived in cages with toys, tunnels, and running wheels. The rats with toys later performed better on maze tests. To determine whether the improvement came from physical exercise or from mental stimulation, the researcher should next compare rats ______",
    prompt: PROMPTS.logical,
    choices: [
      "in plain cages with rats in cages that have toys, tunnels, and running wheels.",
      "that are given only running wheels with rats that are given only toys and tunnels.",
      "of different ages that all live in plain cages.",
      "that have never been tested in a maze with rats that have been tested many times.",
    ],
    answer: "B",
    explanation:
      "Чтобы разделить две причины, нужно разделить условия: одни крысы получают только упражнения (колёса), другие — только умственную нагрузку (игрушки, туннели). Это B. A повторяет уже проведённый опыт, C и D не отделяют упражнения от стимуляции.",
  }),
  mcq({
    id: "rw-inference-039",
    skill: "inference",
    difficulty: "hard",
    passage:
      "A company found that customers who used its mobile app spent more per year than customers who did not. Managers proposed spending heavily to persuade all customers to download the app. Analyst Sergei Ivanov noted, however, that customers who chose to download the app had already been spending more than average before the app existed. Ivanov's observation suggests that ______",
    prompt: PROMPTS.logical,
    choices: [
      "the app causes customers to spend less money.",
      "customers who do not use the app have stopped shopping with the company.",
      "the company should remove the app from its stores.",
      "persuading other customers to use the app might not raise their spending as much as the managers expect.",
    ],
    answer: "D",
    explanation:
      "Приложением пользуются те, кто и так тратил больше. Значит, разница в тратах может быть не из-за приложения, и убедив остальных его скачать, компания может не получить ожидаемого роста — D. A противоречит данным, B и C не следуют.",
  }),
  mcq({
    id: "rw-inference-040",
    skill: "inference",
    difficulty: "hard",
    passage:
      "Some birds migrate at night and use the stars to find their direction. In one experiment, young birds raised in a planetarium under an artificial sky that rotated around a different star than the real sky does later oriented themselves according to that different star. Birds raised without seeing any night sky could not orient themselves by the stars at all. These results suggest that ______",
    prompt: PROMPTS.logical,
    choices: [
      "birds are born knowing the exact positions of the stars.",
      "birds rely only on the Earth's magnetic field to migrate.",
      "young birds learn which point in the sky to use as a reference by watching how the night sky rotates.",
      "planetariums make birds unable to migrate.",
    ],
    answer: "C",
    explanation:
      "Птицы ориентировались по той звезде, вокруг которой вращалось их искусственное небо, а без неба не ориентировались вовсе. Значит, ориентир они выучивают, наблюдая вращение неба, — C. A противоречит опыту (иначе они выбрали бы настоящую звезду), B не следует — речь о звёздах, D — птицы ориентировались, просто по другой звезде.",
  }),
];

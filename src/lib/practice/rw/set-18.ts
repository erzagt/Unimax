import "server-only";
import { mcq, PROMPTS } from "@/lib/course/build";
import type { Question } from "@/lib/sat/types";

const DATA_PROMPT = "Which choice most effectively uses data from the table to support the claim?";

/** Партия 18: Information and Ideas — главная идея, доказательство из текста, данные, вывод (по 10 задач). */
export const RW_SET_18: Question[] = [
  // ───────────── Central Ideas and Details
  mcq({
    id: "rw-central-idea-051",
    skill: "central-idea",
    difficulty: "easy",
    passage:
      "Many bird species fly thousands of kilometers each year between their summer and winter homes. To prepare for these long journeys, birds eat much more than usual in the weeks before they leave, sometimes nearly doubling their body weight. The extra fat serves as fuel during flights over oceans and deserts where they cannot stop to eat.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Birds avoid flying over oceans and deserts.",
      "Before long migrations, many birds build up fat that fuels their journeys.",
      "Most birds stay in the same place all year.",
      "Birds lose their appetite before migrating.",
    ],
    answer: "B",
    explanation:
      "Перед перелётом птицы много едят и накапливают жир — топливо для перелётов через океаны и пустыни. Это B. A противоречит тексту (они летят над ними), C и D — тоже.",
  }),
  mcq({
    id: "rw-central-idea-052",
    skill: "central-idea",
    difficulty: "easy",
    passage:
      "When a library in the town of Kapshagay began lending tools along with books, residents could borrow drills, ladders, and garden equipment for free. Within a year, the tool collection had grown to more than three hundred items, many of them donated by residents themselves, and it had become one of the library's most popular services.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "The library stopped lending books after it began lending tools.",
      "Residents of Kapshagay rarely use their local library.",
      "A library's tool-lending service quickly grew and became very popular.",
      "Most of the library's tools were bought from expensive stores.",
    ],
    answer: "C",
    explanation:
      "Библиотека начала выдавать инструменты, коллекция выросла до трёхсот предметов и стала одной из самых популярных услуг. Это C. Книги выдавать не перестали (A), B противоречит популярности, многие инструменты подарили жители (D).",
  }),
  mcq({
    id: "rw-central-idea-053",
    skill: "central-idea",
    difficulty: "easy",
    passage:
      "Octopuses have three hearts. Two of them pump blood through the gills, where the blood picks up oxygen, and the third pumps that oxygen-rich blood to the rest of the body. Interestingly, the third heart stops beating when an octopus swims, which may be one reason octopuses prefer crawling to swimming.",
    prompt: "According to the text, what is the job of the octopus's third heart?",
    choices: [
      "It pumps oxygen-rich blood to the rest of the body.",
      "It pumps blood through the gills.",
      "It helps the octopus swim faster.",
      "It controls the color of the octopus's skin.",
    ],
    answer: "A",
    explanation:
      "Ответ в тексте: третье сердце качает насыщенную кислородом кровь по всему телу. Это A. Через жабры качают два других (B), при плавании оно останавливается (C), о цвете кожи (D) речи нет.",
  }),
  mcq({
    id: "rw-central-idea-054",
    skill: "central-idea",
    difficulty: "medium",
    passage:
      "Before mechanical clocks were common, many towns relied on church or mosque bells to mark the time of day. In the 1800s, as railways spread, this system became a problem: each town kept its own local time based on the sun, so trains traveling between towns faced confusing schedules. To solve this, countries gradually adopted standard time zones, in which entire regions shared the same official time.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Bells were more accurate than mechanical clocks.",
      "Trains in the 1800s rarely kept to their schedules because of bad weather.",
      "Towns stopped using bells after time zones were adopted.",
      "The spread of railways created a need for shared time zones to replace local times.",
    ],
    answer: "D",
    explanation:
      "Железные дороги столкнулись с путаницей из-за местного времени каждого города, и страны ввели часовые пояса. Это D. A, B и C в тексте не утверждаются.",
  }),
  mcq({
    id: "rw-central-idea-055",
    skill: "central-idea",
    difficulty: "medium",
    passage: [
      {
        intro: "The following text is from a short story. Saltanat is helping her grandfather sort through old photographs.",
        text: "Most of the faces meant nothing to her—cousins, neighbors, people long gone. But her grandfather lingered over each one, telling a story, a joke, the name of a horse someone had owned. By the end of the afternoon, Saltanat realized she was no longer looking at strangers. The photographs had not changed; she had simply been given the key to them.",
      },
    ],
    prompt: PROMPTS.mainIdea,
    choices: [
      "Saltanat is frustrated that her grandfather cannot remember the people in the photographs.",
      "Saltanat decides to throw away the photographs of people she does not know.",
      "Through her grandfather's stories, Saltanat comes to feel connected to people in the photographs who once seemed like strangers.",
      "Saltanat's grandfather is disappointed that she does not recognize anyone.",
    ],
    answer: "C",
    explanation:
      "Сначала лица чужие, но дед рассказывает о каждом, и к концу дня Салтанат уже не видит незнакомцев: он дал ей «ключ». Это C. Дед как раз всё помнит (A), выбрасывать снимки она не собирается (B), разочарования деда (D) нет.",
  }),
  mcq({
    id: "rw-central-idea-056",
    skill: "central-idea",
    difficulty: "medium",
    passage:
      "Researchers once believed that coral reefs could survive only in warm, shallow, sunlit waters. Surveys using deep-diving robots, however, have found extensive coral communities living in cold, dark waters more than a kilometer below the surface. Unlike shallow corals, which rely on algae that need sunlight, these deep-sea corals capture tiny bits of food drifting in the water.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Deep-sea corals depend on sunlight even more than shallow corals do.",
      "Recent surveys have found corals thriving in deep, cold waters, where they survive by a different means than shallow corals.",
      "Shallow coral reefs are disappearing because of deep-diving robots.",
      "Corals can live only in warm, shallow waters.",
    ],
    answer: "B",
    explanation:
      "Роботы нашли кораллы на глубине больше километра, и живут они иначе — ловят частицы пищи, а не зависят от водорослей и света. Это B. A — наоборот, C не сказано, D — старое мнение, которое текст опровергает.",
  }),
  mcq({
    id: "rw-central-idea-057",
    skill: "central-idea",
    difficulty: "hard",
    passage:
      "Studies of creativity often focus on lone geniuses who produce remarkable work in isolation. Sociologist Bekzat Iskakov argues that this focus distorts how creative breakthroughs usually happen. Examining the letters and diaries of nineteenth-century composers, he found that most of their celebrated works emerged from dense networks of friends, rivals, and teachers who exchanged ideas, criticized drafts, and borrowed from one another—exchanges that biographies often leave out.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Iskakov argues that nineteenth-century composers rarely wrote letters or kept diaries.",
      "Iskakov argues that creative work is usually the product of exchanges among many people rather than of individuals working entirely alone.",
      "Iskakov argues that composers' rivals harmed their creative work.",
      "Iskakov argues that biographies of composers are completely inaccurate.",
    ],
    answer: "B",
    explanation:
      "Искаков показывает: известные произведения рождались в сетях друзей, соперников и учителей, а не в одиночестве. Это B. A противоречит источникам, которые он изучал. C — соперники как раз участвовали в обмене идеями. D — преувеличение: биографии лишь упускают эти обмены.",
  }),
  mcq({
    id: "rw-central-idea-058",
    skill: "central-idea",
    difficulty: "hard",
    passage:
      "For decades, the decline of a songbird species in a forest was blamed on the loss of nesting trees. Ecologist Ruth Haldane's research points to another factor. By tracking tagged birds, she found that most survived the breeding season in the forest but disappeared during their winter migration, when they stopped to rest in wetlands that had been drained for farming. Protecting nesting trees, she concludes, may do little unless those stopover sites are also protected.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Haldane found that the songbirds no longer migrate in winter.",
      "Haldane argues that nesting trees in the forest are not being cut down.",
      "Haldane found that losses during migration, rather than in the forest, may explain much of the species' decline.",
      "Haldane argues that wetlands should be drained to create more farmland.",
    ],
    answer: "C",
    explanation:
      "Птицы переживают сезон гнездования, но пропадают на миграции, где осушены болота для отдыха. Значит, причина упадка во многом вне леса — C. A противоречит тексту, B она не утверждает (она говорит, что защиты деревьев недостаточно), D — наоборот.",
  }),
  mcq({
    id: "rw-central-idea-059",
    skill: "central-idea",
    difficulty: "hard",
    passage: [
      {
        intro: "The following text is from a novel. Dilyara has just started working at her family's restaurant.",
        text: "Her mother never told her what she did wrong. She would simply take the knife from Dilyara's hand, cut the onion herself—quickly, evenly, without a word—and hand the knife back. At first this silence stung. Only months later, watching her own hands move quickly and evenly through a pile of onions, did Dilyara realize that every one of those silent demonstrations had been a lesson.",
      },
    ],
    prompt: PROMPTS.mainIdea,
    choices: [
      "Dilyara eventually understands that her mother's silent demonstrations were a way of teaching her.",
      "Dilyara decides to leave the restaurant because her mother is too critical.",
      "Dilyara's mother refuses to let her use knives in the kitchen.",
      "Dilyara never learns to cut onions as well as her mother.",
    ],
    answer: "A",
    explanation:
      "Мать молча показывала, как резать, и это поначалу обижало, но позже Диляра поняла, что каждое такое молчание было уроком. Это A. Уйти она не решает (B), нож мать возвращает (C), D противоречит концу текста.",
  }),
  mcq({
    id: "rw-central-idea-060",
    skill: "central-idea",
    difficulty: "hard",
    passage:
      "When economists measure a country's productivity, they typically count goods and services that are sold. Economist Laura Pérez notes that this approach leaves out a great deal of valuable work, such as caring for children and elderly relatives, cooking, and volunteering, because no money changes hands. By her estimates, including such unpaid work would substantially raise measured output in many countries—and would change which groups appear to contribute most to the economy.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Pérez argues that volunteering should be replaced with paid work.",
      "Pérez argues that economists measure the sale of goods inaccurately.",
      "Pérez argues that most countries' economies are shrinking.",
      "Pérez argues that standard measures of productivity overlook valuable unpaid work, and counting it would change the picture of who contributes to the economy.",
    ],
    answer: "D",
    explanation:
      "Пэрес говорит: стандартные показатели не учитывают неоплачиваемый труд (уход, готовка, волонтёрство), а его учёт увеличил бы выпуск и изменил бы картину вклада разных групп. Это D. A и C не утверждаются, B — она не спорит с подсчётом продаж, а говорит, что он неполный.",
  }),

  // ───────────── Command of Evidence: Textual
  mcq({
    id: "rw-evidence-text-051",
    skill: "evidence-text",
    difficulty: "easy",
    passage: "A school principal claims that starting classes later in the morning has reduced the number of students who arrive late.",
    prompt: "Which finding, if true, would most directly support the principal's claim?",
    choices: [
      "The school's buses were painted a new color last year.",
      "Most students prefer afternoon classes to morning classes.",
      "Attendance records show far fewer late arrivals in the semester after the start time changed than in the semester before.",
      "The school has more students this year than last year.",
    ],
    answer: "C",
    explanation:
      "Нужно сравнение опозданий до и после переноса начала уроков. Это C. Цвет автобусов (A), предпочтения (B) и число учеников (D) не про опоздания.",
  }),
  mcq({
    id: "rw-evidence-text-052",
    skill: "evidence-text",
    difficulty: "easy",
    passage: "A wildlife biologist claims that the number of snow leopards in a mountain reserve has increased over the past decade.",
    prompt: "Which finding, if true, would most directly support the biologist's claim?",
    choices: [
      "Snow leopards are known for their thick, spotted fur.",
      "Camera traps in the reserve recorded about twice as many individual snow leopards this year as they did ten years ago.",
      "The reserve is located at a high elevation.",
      "Snow leopards hunt wild sheep and goats.",
    ],
    answer: "B",
    explanation:
      "Рост численности подтверждает сравнение: фотоловушки фиксируют вдвое больше особей, чем десять лет назад. Это B. Мех (A), высота (C) и добыча (D) не говорят о численности.",
  }),
  mcq({
    id: "rw-evidence-text-053",
    skill: "evidence-text",
    difficulty: "easy",
    passage: "A historian claims that an old fortress was built mainly to protect a nearby river crossing.",
    prompt: "Which finding, if true, would most directly support the historian's claim?",
    choices: [
      "The fortress was built of local stone.",
      "Tourists often visit the fortress in summer.",
      "The fortress has been partly restored in recent years.",
      "The fortress's towers and walls face the river, and its gates open onto the road leading to the crossing.",
    ],
    answer: "D",
    explanation:
      "Если башни и стены обращены к реке, а ворота — к дороге на переправу, крепость строили ради неё. Это D. Материал (A), туристы (B) и реставрация (C) не говорят о назначении.",
  }),
  mcq({
    id: "rw-evidence-text-054",
    skill: "evidence-text",
    difficulty: "medium",
    passage: "Researcher Nurlan Kassenov claims that students learn new vocabulary better when they use the words in their own sentences than when they only read definitions.",
    prompt: "Which finding, if true, would most directly support Kassenov's claim?",
    choices: [
      "Students who wrote their own sentences with new words remembered more of the words a week later than students who only read definitions.",
      "Most students prefer reading definitions to writing sentences.",
      "Dictionaries often include example sentences for each word.",
      "Students who read definitions finished their homework faster.",
    ],
    answer: "A",
    explanation:
      "Нужно сравнение запоминания двух способов. A показывает: составлявшие предложения помнили больше через неделю. B — предпочтения, C — о словарях, D — скорость, а не запоминание.",
  }),
  mcq({
    id: "rw-evidence-text-055",
    skill: "evidence-text",
    difficulty: "medium",
    passage:
      "In the poem \"The Weaver,\" the speaker describes her grandmother's work at the loom as both exhausting and a source of deep pride.",
    prompt: "Which quotation from the poem most effectively illustrates this claim?",
    choices: [
      "\"The wool came from the sheep we kept behind the house,\"",
      "\"The loom stood by the window facing east,\"",
      "\"Her back ached through the long winter nights, / yet she held each finished rug up to the light as if it were a crown.\"",
      "\"The colors were red and blue and deep green,\"",
    ],
    answer: "C",
    explanation:
      "Нужны и усталость, и гордость. В C болит спина долгими ночами (изнурение), а готовый ковёр она поднимает к свету «как корону» (гордость). A, B и D описывают обстановку и материалы.",
  }),
  mcq({
    id: "rw-evidence-text-056",
    skill: "evidence-text",
    difficulty: "medium",
    passage: "Urban ecologist Asel Zhunusova claims that green roofs—roofs covered with plants—help reduce flooding in cities during heavy rain.",
    prompt: "Which finding, if true, would most directly support Zhunusova's claim?",
    choices: [
      "Green roofs are more expensive to build than ordinary roofs.",
      "During heavy storms, buildings with green roofs released much less rainwater into the streets than similar buildings with ordinary roofs.",
      "Many birds and insects visit green roofs.",
      "Green roofs are most common on office buildings.",
    ],
    answer: "B",
    explanation:
      "Подтопления — это вода на улицах. B показывает: с зелёных крыш во время ливней стекает намного меньше воды, чем с обычных. Цена (A), птицы (C) и тип зданий (D) не про наводнения.",
  }),
  mcq({
    id: "rw-evidence-text-057",
    skill: "evidence-text",
    difficulty: "hard",
    passage:
      "A survey found that people who own dogs report lower levels of stress than people who do not. Psychologist Erik Svensson hypothesizes that caring for a dog itself reduces stress, rather than less-stressed people simply being more likely to get dogs.",
    prompt: "Which finding, if true, would most directly support Svensson's hypothesis?",
    choices: [
      "People who own dogs are more likely to live in houses with yards.",
      "Most dog owners say they chose their dog because it seemed friendly.",
      "Dog owners spend an average of an hour a day walking their dogs.",
      "When the same people were surveyed before and after adopting a dog, their reported stress levels fell after the adoption.",
    ],
    answer: "D",
    explanation:
      "Гипотеза противопоставляет «собака снижает стресс» и «спокойные заводят собак». D — опрос одних и тех же людей до и после появления собаки: стресс упал после. Это исключает версию о самоотборе. A указывает на другое различие (дом с двором) и ослабляет гипотезу, B и C не измеряют стресс.",
  }),
  mcq({
    id: "rw-evidence-text-058",
    skill: "evidence-text",
    difficulty: "hard",
    passage:
      "In the novel The Last Caravan, the narrator, Aibek, insists to others that he does not miss his former life as a trader, but the novel suggests that he still longs for it.",
    prompt: "Which quotation from the novel most effectively illustrates this claim?",
    choices: [
      "\"'I am glad to be done with the road,' I told my wife, and that night I dreamed again of camels moving through the dust.\"",
      "\"The caravan carried silk, tea, and copper pots.\"",
      "\"My father had been a trader, and his father before him.\"",
      "\"The market in the city was crowded and loud.\"",
    ],
    answer: "A",
    explanation:
      "Нужны обе части: он говорит, что не скучает, и при этом тоскует. В A он говорит жене, что рад покончить с дорогой, а ночью снова видит караваны во сне. B и D — описания, C — семейная история без противоречия.",
  }),
  mcq({
    id: "rw-evidence-text-059",
    skill: "evidence-text",
    difficulty: "hard",
    passage:
      "Some researchers believe that a population of mountain goats has declined mainly because of hunting. Wildlife biologist Galym Nurtazin argues instead that the decline was caused mainly by a disease that spread from domestic sheep grazing in the same mountains.",
    prompt: "Which finding, if true, would most directly support Nurtazin's argument rather than the hunting explanation?",
    choices: [
      "Hunting permits for mountain goats have become more expensive over the past decade.",
      "Mountain goats are most often seen near steep cliffs.",
      "The goats declined most sharply in areas where hunting is banned but sheep graze, and many dead goats showed signs of a sheep disease.",
      "Domestic sheep in the region are raised mainly for wool.",
    ],
    answer: "C",
    explanation:
      "Чтобы отделить болезнь от охоты, нужны данные там, где охоты нет. В C козлы гибнут больше всего там, где охота запрещена, но пасутся овцы, и у павших — признаки овечьей болезни. A, B и D не различают две версии.",
  }),
  mcq({
    id: "rw-evidence-text-060",
    skill: "evidence-text",
    difficulty: "hard",
    passage:
      "Linguist Zarina Abdullayeva claims that a word in an ancient language, previously translated as \"river,\" actually meant \"boundary\" or \"border.\"",
    prompt: "Which finding, if true, would most directly support Abdullayeva's claim?",
    choices: [
      "The word appears in many ancient texts.",
      "In several texts, the word is used to describe lines between neighboring kingdoms' lands, including places where no river is present.",
      "The ancient language had many words related to water.",
      "Some modern languages in the region use a similar-sounding word for \"river.\"",
    ],
    answer: "B",
    explanation:
      "Если слово описывает границы между царствами там, где реки нет, значение «река» не подходит, а «граница» — подходит. Это B. A ничего не говорит о значении. C и D скорее поддерживают старый перевод «река».",
  }),

  // ───────────── Command of Evidence: Quantitative
  mcq({
    id: "rw-evidence-data-051",
    skill: "evidence-data",
    difficulty: "easy",
    passage: "A city planner claims that the number of people riding the city's trams on weekdays increased each year from 2022 to 2025.",
    table: {
      title: "Average Weekday Tram Riders",
      headers: ["Year", "Riders per weekday"],
      rows: [
        ["2022", "18,400"],
        ["2023", "19,900"],
        ["2024", "21,300"],
        ["2025", "23,800"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "Average weekday ridership rose from 18,400 in 2022 to 19,900 in 2023, 21,300 in 2024, and 23,800 in 2025.",
      "The trams carried 23,800 riders per weekday in 2025.",
      "More riders used the trams in 2024 than in 2022.",
      "In 2023, the trams carried 19,900 riders per weekday.",
    ],
    answer: "A",
    explanation:
      "«Росло каждый год» — нужно показать все годы по порядку: A. B и D — по одному году, C сравнивает два года и пропускает остальные.",
  }),
  mcq({
    id: "rw-evidence-data-052",
    skill: "evidence-data",
    difficulty: "easy",
    passage: "A nutrition student claims that, of the four drinks she tested, orange juice contained the most vitamin C.",
    table: {
      title: "Vitamin C per Glass",
      headers: ["Drink", "Vitamin C (mg)"],
      rows: [
        ["Apple juice", "2"],
        ["Grape juice", "1"],
        ["Tomato juice", "44"],
        ["Orange juice", "124"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "Grape juice contained the least vitamin C, at 1 mg.",
      "Tomato juice contained more vitamin C than apple juice.",
      "Apple juice contained 2 mg of vitamin C.",
      "Orange juice contained 124 mg of vitamin C, more than tomato juice (44 mg), apple juice (2 mg), or grape juice (1 mg).",
    ],
    answer: "D",
    explanation:
      "Нужно сравнить апельсиновый сок со всеми остальными: 124 больше 44, 2 и 1 — это D. Остальные варианты апельсиновый сок не упоминают.",
  }),
  mcq({
    id: "rw-evidence-data-053",
    skill: "evidence-data",
    difficulty: "easy",
    passage: "A student claims that the school's soccer team scored more goals in the spring season than in the fall season.",
    table: {
      title: "Goals Scored by the School Soccer Team",
      headers: ["Season", "Games played", "Goals scored"],
      rows: [
        ["Fall", "12", "19"],
        ["Spring", "12", "31"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "The team played 12 games in the fall.",
      "The team scored 31 goals in the spring season, compared with 19 goals in the fall season.",
      "The team played the same number of games in each season.",
      "The team scored 19 goals in the fall season.",
    ],
    answer: "B",
    explanation:
      "Утверждение сравнивает голы весной и осенью: 31 > 19 — B. A и C — о числе игр, D — одна половина сравнения.",
  }),
  mcq({
    id: "rw-evidence-data-054",
    skill: "evidence-data",
    difficulty: "medium",
    passage:
      "Researchers measured how much noise different road surfaces produced as cars drove over them. An engineer claims that rubberized asphalt was quieter than both regular asphalt and concrete.",
    table: {
      title: "Average Noise from Passing Cars",
      headers: ["Road surface", "Noise (decibels)"],
      rows: [
        ["Concrete", "78"],
        ["Regular asphalt", "74"],
        ["Rubberized asphalt", "69"],
        ["Cobblestone", "84"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "Cobblestone roads were the loudest, at 84 decibels.",
      "Regular asphalt was quieter than concrete.",
      "Rubberized asphalt produced 69 decibels of noise, less than regular asphalt (74) and concrete (78).",
      "Concrete produced 78 decibels of noise.",
    ],
    answer: "C",
    explanation:
      "Утверждение сравнивает резиновый асфальт с обычным и бетоном: 69 < 74 и 69 < 78 — это C. A — о брусчатке, B не упоминает резиновый асфальт, D — одно число.",
  }),
  mcq({
    id: "rw-evidence-data-055",
    skill: "evidence-data",
    difficulty: "medium",
    passage:
      "A park service counted visitors at three trails before and after it added new trail signs. A ranger claims that visits rose at every trail after the signs were added, with the largest increase at Pine Ridge.",
    table: {
      title: "Average Weekly Visitors",
      headers: ["Trail", "Before signs", "After signs"],
      rows: [
        ["Lakeside", "340", "380"],
        ["Pine Ridge", "210", "330"],
        ["Canyon Loop", "150", "175"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "Lakeside had the most visitors both before and after the signs were added.",
      "Canyon Loop had 175 weekly visitors after the signs were added.",
      "Pine Ridge had 330 weekly visitors after the signs were added.",
      "Visits rose at all three trails, and Pine Ridge's increase of 120 visitors per week was larger than Lakeside's (40) or Canyon Loop's (25).",
    ],
    answer: "D",
    explanation:
      "В утверждении две части: рост везде и самый большой прирост у Pine Ridge. D подтверждает обе: +120 против +40 и +25. A — ловушка: Lakeside самая посещаемая, но прирост у неё меньше. B и C — по одному числу.",
  }),
  mcq({
    id: "rw-evidence-data-056",
    skill: "evidence-data",
    difficulty: "medium",
    passage:
      "A company compared how quickly customer questions were answered through three support channels. A manager claims that online chat was faster than email but slower than phone support.",
    table: {
      title: "Average Time to Answer a Customer Question",
      headers: ["Support channel", "Minutes"],
      rows: [
        ["Phone", "4"],
        ["Online chat", "9"],
        ["Email", "240"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "Online chat answered questions in an average of 9 minutes, faster than email (240 minutes) but slower than phone support (4 minutes).",
      "Email was the slowest channel, at 240 minutes.",
      "Phone support answered questions in an average of 4 minutes.",
      "Phone support was faster than email.",
    ],
    answer: "A",
    explanation:
      "Утверждение — о чате между двумя каналами: 9 < 240 и 9 > 4. Только A даёт оба сравнения. B, C и D чат не упоминают.",
  }),
  mcq({
    id: "rw-evidence-data-057",
    skill: "evidence-data",
    difficulty: "hard",
    passage:
      "Researchers compared three methods of storing apples over winter. They concluded that cold storage is the best choice for farmers, because although it costs more than a cellar, it keeps far more apples from spoiling, and it costs much less than controlled-atmosphere storage while keeping nearly as many apples fresh.",
    table: {
      title: "Apple Storage Methods Over Five Months",
      headers: ["Method", "Cost per ton ($)", "Apples still fresh"],
      rows: [
        ["Cellar", "40", "55%"],
        ["Cold storage", "90", "88%"],
        ["Controlled atmosphere", "210", "93%"],
      ],
    },
    prompt: "Which choice most effectively uses data from the table to support the researchers' conclusion?",
    choices: [
      "Controlled-atmosphere storage kept 93% of apples fresh, more than any other method.",
      "Cellar storage cost only $40 per ton, less than the other two methods.",
      "Cold storage kept 88% of apples fresh.",
      "Cold storage cost $50 more per ton than a cellar but kept 33 percentage points more apples fresh, and it cost $120 less than controlled-atmosphere storage while keeping only 5 percentage points fewer fresh.",
    ],
    answer: "D",
    explanation:
      "Вывод сравнивает холодильник с обоими вариантами: дороже погреба, но спасает гораздо больше (+$50, +33 п. п.), и намного дешевле контролируемой атмосферы при почти том же результате (−$120, −5 п. п.). Это D. A и B хвалят другие методы, C — одно число без сравнения.",
  }),
  mcq({
    id: "rw-evidence-data-058",
    skill: "evidence-data",
    difficulty: "hard",
    passage:
      "A researcher studied how the number of hours students spent on part-time jobs related to their grades. She claims that grades stayed about the same for students working up to 10 hours a week but fell noticeably for students working more than that. ______",
    table: {
      title: "Weekly Work Hours and Average Grade",
      headers: ["Hours worked per week", "Average grade (out of 100)"],
      rows: [
        ["0", "82"],
        ["1–5", "83"],
        ["6–10", "81"],
        ["11–15", "74"],
        ["16 or more", "68"],
      ],
    },
    prompt: "Which choice most effectively uses data from the table to complete the text?",
    choices: [
      "Students who worked 16 or more hours had the lowest average grade, at 68.",
      "Students who worked 1–5 hours had a slightly higher average grade than students who did not work.",
      "Average grades ranged only from 81 to 83 for students working 0 to 10 hours, but dropped to 74 for those working 11–15 hours and 68 for those working 16 or more.",
      "Students who worked 6–10 hours had an average grade of 81.",
    ],
    answer: "C",
    explanation:
      "Утверждение из двух частей: до 10 часов оценки почти не меняются, больше — заметно падают. C показывает обе: 81–83 до 10 часов и 74, 68 после. A — только самая низкая группа, B — мелкая разница в начале, D — одно число.",
  }),
  mcq({
    id: "rw-evidence-data-059",
    skill: "evidence-data",
    difficulty: "hard",
    passage:
      "A city introduced a congestion fee for cars entering the downtown area. An analyst claims that the fee reduced the number of cars entering downtown while bus ridership into downtown increased.",
    table: {
      title: "Average Daily Trips into Downtown",
      headers: ["Period", "Car trips", "Bus trips", "Bicycle trips"],
      rows: [
        ["Year before fee", "52,000", "31,000", "4,000"],
        ["Year after fee", "41,000", "38,500", "6,500"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "Bicycle trips into downtown rose from 4,000 to 6,500 per day after the fee was introduced.",
      "After the fee, daily car trips into downtown fell from 52,000 to 41,000, while daily bus trips rose from 31,000 to 38,500.",
      "In the year after the fee, there were 41,000 car trips into downtown per day.",
      "Before the fee, car trips into downtown outnumbered bus trips.",
    ],
    answer: "B",
    explanation:
      "Две части: машин меньше, автобусов больше. B показывает обе: 52 000 → 41 000 и 31 000 → 38 500. A — ловушка: велосипеды тоже выросли, но утверждение о них не говорит. C — одно число, D — только данные до введения сбора.",
  }),
  mcq({
    id: "rw-evidence-data-060",
    skill: "evidence-data",
    difficulty: "hard",
    passage:
      "Ecologists measured how many seedlings survived their first year in forest plots with different amounts of light. They claim that seedling survival increased with light up to a point, but that the brightest plots had lower survival than moderately lit plots.",
    table: {
      title: "First-Year Seedling Survival by Light Level",
      headers: ["Light reaching forest floor", "Seedlings surviving"],
      rows: [
        ["10%", "18%"],
        ["30%", "41%"],
        ["50%", "57%"],
        ["90%", "36%"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "Seedling survival was lowest at 10% light, at only 18%.",
      "At 90% light, 36% of seedlings survived their first year.",
      "Survival rose from 18% at 10% light to 41% at 30% light and 57% at 50% light, but fell to 36% at 90% light.",
      "More seedlings survived at 30% light than at 10% light.",
    ],
    answer: "C",
    explanation:
      "Утверждение: выживаемость растёт со светом до какого-то уровня, а при самом ярком — ниже, чем при умеренном. C показывает рост 18 → 41 → 57 и падение до 36. A, B и D — отдельные точки без полной картины.",
  }),

  // ───────────── Inferences
  mcq({
    id: "rw-inference-051",
    skill: "inference",
    difficulty: "easy",
    passage:
      "An ice cream shop sells many more cones on hot days than on cool days. The weather forecast predicts that next week will be the hottest of the summer. The shop's owner should therefore expect ______",
    prompt: PROMPTS.logical,
    choices: [
      "to sell fewer cones than usual next week.",
      "to sell more cones than usual next week.",
      "customers to stop buying ice cream in hot weather.",
      "to close the shop for the week.",
    ],
    answer: "B",
    explanation:
      "В жару продают больше рожков, а неделя будет самой жаркой — значит, продажи вырастут: B. A и C противоречат тексту, D нелогично.",
  }),
  mcq({
    id: "rw-inference-052",
    skill: "inference",
    difficulty: "easy",
    passage:
      "Polar bears have black skin underneath their thick, white-looking fur. Black surfaces absorb heat from sunlight more effectively than lighter surfaces. In the cold Arctic, a polar bear's black skin therefore likely helps it ______",
    prompt: PROMPTS.logical,
    choices: [
      "hide from its prey in the snow.",
      "stay cool in summer.",
      "absorb warmth from the sun.",
      "swim faster in cold water.",
    ],
    answer: "C",
    explanation:
      "Чёрная поверхность лучше поглощает тепло солнца — в холоде это помогает согреваться: C. Маскировку даёт белый мех, а не кожа (A), B — наоборот, о плавании (D) речи нет.",
  }),
  mcq({
    id: "rw-inference-053",
    skill: "inference",
    difficulty: "easy",
    passage:
      "A clothing store moved its sale rack from the back corner to the front window. In the following weeks, sales of discounted items rose sharply, while sales of full-price items stayed about the same. This suggests that ______",
    prompt: PROMPTS.logical,
    choices: [
      "more customers noticed the discounted items after the rack was moved.",
      "customers stopped buying full-price items.",
      "the store raised the prices of its discounted items.",
      "the store had fewer customers than before.",
    ],
    answer: "A",
    explanation:
      "Поменялось лишь место стойки, и продажи именно уценённых вещей выросли — их стали замечать: A. Полные цены не упали (B), о ценах (C) и числе покупателей (D) нет данных.",
  }),
  mcq({
    id: "rw-inference-054",
    skill: "inference",
    difficulty: "medium",
    passage:
      "Archaeologists found fishhooks and the bones of large ocean fish at an ancient settlement that is now about 50 kilometers inland. Geologists have shown that the coastline in this region has shifted over thousands of years. These findings suggest that ______",
    prompt: PROMPTS.logical,
    choices: [
      "the people of the settlement traveled 50 kilometers to fish every day.",
      "ocean fish once lived in rivers far from the coast.",
      "the fishhooks were used to catch birds rather than fish.",
      "the settlement was likely much closer to the sea when people lived there.",
    ],
    answer: "D",
    explanation:
      "Крючки и кости океанских рыб плюс смещение береговой линии — логично, что тогда поселение стояло ближе к морю: D. A маловероятно и не связано со смещением берега, B и C не подкреплены.",
  }),
  mcq({
    id: "rw-inference-055",
    skill: "inference",
    difficulty: "medium",
    passage:
      "A music school found that students who practiced for 20 minutes every day improved more over a semester than students who practiced for two hours once a week, even though the once-a-week students practiced for more total time. This finding suggests that ______",
    prompt: PROMPTS.logical,
    choices: [
      "two hours of practice is too short to be useful.",
      "students should stop practicing on weekends.",
      "practicing regularly may matter more than the total amount of time spent practicing.",
      "students who practice daily are more talented than other students.",
    ],
    answer: "C",
    explanation:
      "Ежедневные занятия по 20 минут дали больше, чем два часа раз в неделю, хотя общего времени меньше. Значит, регулярность важнее общего объёма — C. A, B не следуют, D — объяснение «талантом» ничем не подкреплено.",
  }),
  mcq({
    id: "rw-inference-056",
    skill: "inference",
    difficulty: "medium",
    passage:
      "In a forest, researchers found that a species of mushroom grows only near the roots of birch trees. They also found that the mushroom supplies the trees with minerals from the soil, while the trees provide the mushroom with sugars. If the birch trees in the forest were cut down, the mushroom would most likely ______",
    prompt: PROMPTS.logical,
    choices: [
      "begin growing near the roots of other trees immediately.",
      "become much less common, since it depends on the birch trees for sugars.",
      "grow larger because it would no longer share minerals.",
      "begin producing its own sugars from sunlight.",
    ],
    answer: "B",
    explanation:
      "Гриб растёт только у берёз и получает от них сахар. Без берёз он лишится пищи и станет гораздо реже: B. A противоречит «only near birch», C — гриб не растёт без сахаров, D — грибы не используют солнечный свет, и текст этого не предполагает.",
  }),
  mcq({
    id: "rw-inference-057",
    skill: "inference",
    difficulty: "hard",
    passage:
      "A city installed new energy-efficient streetlights and found that its electricity use for street lighting fell by 40% the following year. However, the city also reduced the number of hours its streetlights were turned on each night during that same year. Therefore, the 40% decrease cannot be attributed entirely to ______",
    prompt: PROMPTS.logical,
    choices: [
      "the new, energy-efficient streetlights.",
      "the city's electricity use.",
      "the shorter hours during which the lights were on.",
      "the number of streetlights in the city.",
    ],
    answer: "A",
    explanation:
      "В тот же год изменились две вещи: лампы и часы работы. Значит, снижение нельзя целиком приписать новым лампам — часть дало сокращение часов. Это A. C — ловушка: часы как раз вторая возможная причина, текст не утверждает, что всё дали они. B и D не причины.",
  }),
  mcq({
    id: "rw-inference-058",
    skill: "inference",
    difficulty: "hard",
    passage:
      "Ancient texts describe a solar eclipse that was visible in a particular city. Astronomers can calculate exactly where and when past eclipses were visible. If the astronomers find that only one eclipse in the relevant century was visible from that city, they can use it to ______",
    prompt: PROMPTS.logical,
    choices: [
      "prove that the ancient texts were written by astronomers.",
      "show that eclipses were more common in ancient times.",
      "determine the date of the event described in the texts.",
      "explain why the city was built in that location.",
    ],
    answer: "C",
    explanation:
      "Если в том веке из этого города было видно лишь одно затмение, а его дату можно вычислить, то можно датировать и событие из текстов. Это C. A, B и D не следуют из возможности расчётов.",
  }),
  mcq({
    id: "rw-inference-059",
    skill: "inference",
    difficulty: "hard",
    passage:
      "A study found that hospitals with more nurses per patient had lower patient death rates. However, the hospitals with the most nurses were also the largest, best-funded hospitals, which tended to have newer equipment and more specialist doctors. Based on this information, it would be most reasonable to conclude that ______",
    prompt: PROMPTS.logical,
    choices: [
      "hiring more nurses has no effect on patients' health.",
      "small hospitals have more nurses per patient than large hospitals.",
      "newer equipment is the only cause of lower death rates.",
      "the study alone cannot show how much of the difference in death rates is due to the number of nurses.",
    ],
    answer: "D",
    explanation:
      "У больниц с большим числом медсестёр есть и другие преимущества (оборудование, специалисты), поэтому нельзя определить вклад именно медсестёр. Это D. A и C — крайности (утверждать «никакого эффекта» или «единственная причина» тоже нельзя), B противоречит тексту.",
  }),
  mcq({
    id: "rw-inference-060",
    skill: "inference",
    difficulty: "hard",
    passage:
      "Some species of fireflies flash in synchronized patterns, with thousands of males blinking at the same moment. Researchers found that females of these species respond far more often to the synchronized flashes than to flashes from a single male, which can be hard to pick out against a background of many flickering lights. This suggests that synchronized flashing may help males ______",
    prompt: PROMPTS.logical,
    choices: [
      "be noticed by females amid visual confusion.",
      "avoid being seen by predators.",
      "save energy by flashing less often.",
      "compete with one another for food.",
    ],
    answer: "A",
    explanation:
      "Одиночную вспышку трудно выделить среди мерцания, а на синхронные самки откликаются гораздо чаще. Значит, синхронность помогает самцам быть замеченными — A. B противоречит цели (их как раз видно), C и D в тексте не обсуждаются.",
  }),
];

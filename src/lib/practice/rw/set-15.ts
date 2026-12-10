import "server-only";
import { mcq, PROMPTS } from "@/lib/course/build";
import type { Question } from "@/lib/sat/types";

const DATA_PROMPT = "Which choice most effectively uses data from the table to support the claim?";

/** Партия 15: Information and Ideas — главная идея, доказательство из текста, данные, вывод (по 10 задач). */
export const RW_SET_15: Question[] = [
  // ───────────── Central Ideas and Details
  mcq({
    id: "rw-central-idea-041",
    skill: "central-idea",
    difficulty: "easy",
    passage:
      "Sea otters often wrap themselves in long strands of kelp, a type of seaweed, before falling asleep on the surface of the ocean. The kelp is anchored to the seafloor, so it keeps the otters from drifting away with the current while they rest. Mothers sometimes wrap their pups in kelp as well when they dive for food.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Sea otters use kelp to keep themselves and their young from drifting away.",
      "Sea otters eat kelp more than any other food.",
      "Kelp grows only in the coldest parts of the ocean.",
      "Sea otter pups cannot swim until they are adults.",
    ],
    answer: "A",
    explanation:
      "Текст объясняет, что выдры заворачиваются в водоросли (и заворачивают детёнышей), чтобы их не унесло течением. Это A. О питании (B), местах роста (C) и умении плавать (D) не сказано.",
  }),
  mcq({
    id: "rw-central-idea-042",
    skill: "central-idea",
    difficulty: "easy",
    passage:
      "In 2021, a school in the town of Zhetysay turned an empty classroom into a repair café. Once a month, students and local volunteers fix broken lamps, radios, bicycles, and clothing brought in by neighbors for free. Organizers say the café has kept hundreds of items out of the trash and taught students practical skills.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "The school in Zhetysay closed one of its classrooms because of low enrollment.",
      "Most neighbors prefer to buy new items rather than repair old ones.",
      "A school's repair café helps reduce waste and teaches students useful skills.",
      "Volunteers at the repair café charge high prices for their work.",
    ],
    answer: "C",
    explanation:
      "Ремонтное кафе в школе спасло сотни вещей от свалки и учит учеников практическим навыкам. Это C. Причина пустого класса (A) не названа, B противоречит тексту, ремонт бесплатный (D).",
  }),
  mcq({
    id: "rw-central-idea-043",
    skill: "central-idea",
    difficulty: "easy",
    passage:
      "Volcanic eruptions can be destructive, but they also create some of the most fertile land on Earth. Over time, volcanic ash and rock break down into soil rich in minerals that plants need. This is why farms often thrive on the slopes of volcanoes, even ones that may erupt again.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Volcanoes erupt more often than most people think.",
      "Farmers should avoid living near volcanoes.",
      "Volcanic ash is harmful to plants for many centuries.",
      "Despite their dangers, volcanoes can produce very fertile soil.",
    ],
    answer: "D",
    explanation:
      "Извержения разрушительны, но пепел превращается в богатую почву, поэтому фермы процветают на склонах вулканов. Это D. B и C противоречат тексту, о частоте извержений (A) не сказано.",
  }),
  mcq({
    id: "rw-central-idea-044",
    skill: "central-idea",
    difficulty: "easy",
    passage:
      "Architect Gulnar Saduakasova designed a school in a hot, dry region without any air conditioning. Instead, the building has thick clay walls that stay cool during the day, a roof that extends far beyond the walls to provide shade, and tall towers that draw warm air up and out of the classrooms.",
    prompt: "According to the text, how does the school stay cool without air conditioning?",
    choices: [
      "It uses design features such as thick clay walls, a wide roof, and tall towers that remove warm air.",
      "It is located in a region where temperatures are mild all year.",
      "Classes are held only in the early morning.",
      "Students use electric fans in every classroom.",
    ],
    answer: "A",
    explanation:
      "Ответ прямо в тексте: толстые глиняные стены, широкая крыша и башни, вытягивающие тёплый воздух. Это A. Регион жаркий (B), о расписании (C) и вентиляторах (D) ничего нет.",
  }),
  mcq({
    id: "rw-central-idea-045",
    skill: "central-idea",
    difficulty: "medium",
    passage:
      "When people think of pollinators, they usually picture bees. Yet researchers have found that flies visit flowers far more often than many people realize. In cold, high-mountain environments, where bees are scarce, flies may be responsible for most pollination. Some plants in these regions even produce scents that seem designed to attract flies rather than bees.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Bees are no longer important pollinators anywhere.",
      "Flies play a larger role in pollination than is commonly recognized, especially in some cold environments.",
      "Flowers in mountain regions do not need pollinators.",
      "Flies are more common than bees in every environment.",
    ],
    answer: "B",
    explanation:
      "Обычно думают о пчёлах, а мухи опыляют гораздо больше, чем принято считать, особенно в холодных горах. Это B. A и D — преувеличения, C противоречит тексту.",
  }),
  mcq({
    id: "rw-central-idea-046",
    skill: "central-idea",
    difficulty: "medium",
    passage: [
      {
        intro: "The following text is from a short story. Aruzhan is visiting her older sister, who has recently moved to a new city.",
        text: "Her sister talked the whole evening about her new job, her new friends, the café she now went to every morning. Aruzhan smiled and nodded. Only on the train home did she realize that her sister had not asked a single question about her—and that, a year ago, she would have been the one doing all the talking.",
      },
    ],
    prompt: PROMPTS.mainIdea,
    choices: [
      "Aruzhan is angry that her sister moved away and refuses to visit again.",
      "Aruzhan's sister is unhappy in the new city and wants to return home.",
      "Aruzhan decides to move to the same city as her sister.",
      "After the visit, Aruzhan recognizes a change in her relationship with her sister.",
    ],
    answer: "D",
    explanation:
      "По дороге домой Аружан замечает, что сестра не задала ей ни одного вопроса и что раньше говорила бы именно она — роли поменялись. Это D. Злости и отказа (A) нет, сестра довольна новой жизнью (B), о переезде (C) речи нет.",
  }),
  mcq({
    id: "rw-central-idea-047",
    skill: "central-idea",
    difficulty: "medium",
    passage:
      "In the 1800s, many people believed that diseases spread through \"bad air\" from rotting garbage. When doctors began tracking where cases of cholera appeared, they noticed that the sick often drew water from the same public pumps. This evidence helped convince cities to build clean water systems, which sharply reduced outbreaks—even though the precise cause of the disease was not yet understood.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Tracking where illnesses occurred led to improvements in public health even before the disease's cause was fully known.",
      "Rotting garbage was the main cause of cholera in the 1800s.",
      "Doctors in the 1800s refused to change their beliefs about disease.",
      "Public water pumps were the only source of water in cities.",
    ],
    answer: "A",
    explanation:
      "Отслеживание случаев показало связь с колонками, и города построили чистый водопровод — вспышки сократились, хотя точная причина ещё не была известна. Это A. B — старое ошибочное мнение, C противоречит тексту, D не утверждается.",
  }),
  mcq({
    id: "rw-central-idea-048",
    skill: "central-idea",
    difficulty: "medium",
    passage:
      "Sociologist Arman Zhakenov studied small towns that lost their main factory. He found that towns recovered best not when a single new employer arrived but when many small businesses opened—cafés, repair shops, tour companies. With many employers, Zhakenov explains, the closing of any one business did less harm to the town as a whole.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Zhakenov argues that small towns should try to attract one large factory.",
      "Zhakenov argues that cafés are the most profitable type of business.",
      "Zhakenov found that towns with many small businesses recovered better because they did not depend on any single employer.",
      "Zhakenov found that most small towns never recover after losing a factory.",
    ],
    answer: "C",
    explanation:
      "Лучше восстанавливались города, где открылось много малых предприятий: закрытие одного меньше вредит городу. Это C. A — наоборот, B и D в тексте нет.",
  }),
  mcq({
    id: "rw-central-idea-049",
    skill: "central-idea",
    difficulty: "hard",
    passage:
      "Paleontologists have long debated why some dinosaurs had elaborate bony crests on their heads. One common view holds that the crests helped regulate body temperature. Paleontologist Elena Vasquez notes that crest shapes differ greatly even between closely related species living in the same climate, a pattern more consistent with display—attracting mates or recognizing members of one's own species—than with temperature control, which would favor similar shapes in similar conditions.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Vasquez argues that dinosaurs with crests lived only in hot climates.",
      "Vasquez argues that the variety of crest shapes among similar species suggests the crests were used mainly for display.",
      "Vasquez argues that crests were too fragile to be useful for any purpose.",
      "Vasquez argues that closely related dinosaur species had identical crests.",
    ],
    answer: "B",
    explanation:
      "Вазкес замечает: у близких видов в одном климате гребни очень разные, а терморегуляция дала бы похожие формы. Значит, гребни скорее служили для демонстрации — B. A и C не утверждаются, D противоречит её наблюдению.",
  }),
  mcq({
    id: "rw-central-idea-050",
    skill: "central-idea",
    difficulty: "hard",
    passage: [
      {
        intro: "The following text is from an essay about learning a new language.",
        text: "For months I believed my problem was vocabulary: if only I knew more words, I thought, I could finally speak. But the words came, and still I hesitated. What I lacked, I came to see, was not knowledge but permission—the willingness to sound foolish, to say something imperfectly rather than say nothing at all. The day I accepted that, my sentences began to flow, mistakes and all.",
      },
    ],
    prompt: PROMPTS.mainIdea,
    choices: [
      "The author argues that learning vocabulary is a waste of time.",
      "The author explains that the language she studied has very difficult grammar.",
      "The author describes how she eventually memorized more words than other students.",
      "The author realizes that her difficulty speaking came from fear of making mistakes rather than from a lack of words.",
    ],
    answer: "D",
    explanation:
      "Слова она выучила, а говорить всё равно не могла: не хватало готовности звучать глупо. Когда она это приняла, речь пошла. Это D. A — ловушка: она не говорит, что слова бесполезны, лишь что их недостаточно. B и C в тексте нет.",
  }),

  // ───────────── Command of Evidence: Textual
  mcq({
    id: "rw-evidence-text-041",
    skill: "evidence-text",
    difficulty: "easy",
    passage: "A coach claims that stretching after practice helps players feel less sore the next day.",
    prompt: "Which finding, if true, would most directly support the coach's claim?",
    choices: [
      "Most players prefer practicing in the afternoon.",
      "The team has won more games this season than last season.",
      "Stretching takes about ten minutes after each practice.",
      "Players who stretched after practice reported less soreness the next morning than players who did not stretch.",
    ],
    answer: "D",
    explanation:
      "Нужно сравнение: растягивались — не растягивались, и болезненность на следующий день. Это D. Время тренировок (A), победы (B) и длительность растяжки (C) не про боль в мышцах.",
  }),
  mcq({
    id: "rw-evidence-text-042",
    skill: "evidence-text",
    difficulty: "easy",
    passage: "A historian claims that a nineteenth-century trading town in the steppe was home to merchants from many different countries.",
    prompt: "Which finding, if true, would most directly support the historian's claim?",
    choices: [
      "The town was built near a river.",
      "Records from the town's market list traders from Persia, China, Russia, and India.",
      "The town had a large central mosque.",
      "Most houses in the town were made of clay bricks.",
    ],
    answer: "B",
    explanation:
      "Если в записях рынка — торговцы из Персии, Китая, России и Индии, купцы были из многих стран. Это B. Река (A), мечеть (C) и материал домов (D) о происхождении торговцев не говорят.",
  }),
  mcq({
    id: "rw-evidence-text-043",
    skill: "evidence-text",
    difficulty: "easy",
    passage: "An ecologist claims that a certain species of frog returns to the same pond to lay its eggs every year.",
    prompt: "Which finding, if true, would most directly support the ecologist's claim?",
    choices: [
      "Frogs marked with small tags were found laying eggs in the same pond for several years in a row.",
      "The pond is surrounded by tall grass.",
      "The frogs eat insects that live near the water.",
      "The species is found in many different countries.",
    ],
    answer: "A",
    explanation:
      "Помеченных лягушек находили на нересте в том же пруду несколько лет подряд — это прямо подтверждает возвращение. Это A. Трава (B), питание (C) и ареал (D) не говорят о возвращении.",
  }),
  mcq({
    id: "rw-evidence-text-044",
    skill: "evidence-text",
    difficulty: "easy",
    passage: "A city official claims that a new bike-sharing program has reduced the number of short car trips downtown.",
    prompt: "Which finding, if true, would most directly support the official's claim?",
    choices: [
      "The bikes in the program are painted bright yellow.",
      "Bike-sharing programs exist in many large cities.",
      "Traffic counts show that short car trips downtown fell after the program began, and many riders said they used the bikes instead of driving.",
      "The program has 300 bikes at 40 stations.",
    ],
    answer: "C",
    explanation:
      "Нужно падение коротких поездок на машине после запуска и связь с велосипедами. C даёт и данные подсчёта, и слова пользователей. Цвет (A), распространённость (B) и размер программы (D) не про поездки.",
  }),
  mcq({
    id: "rw-evidence-text-045",
    skill: "evidence-text",
    difficulty: "medium",
    passage: "Psychologist Asel Nurgaliyeva claims that people are more likely to finish a task when they tell a friend about their plan to complete it.",
    prompt: "Which finding, if true, would most directly support Nurgaliyeva's claim?",
    choices: [
      "Most people say they have at least one close friend.",
      "People often forget tasks that they do not write down.",
      "Friends often give each other advice about work.",
      "In an experiment, participants who told a friend about a goal completed it more often than participants who kept the goal to themselves.",
    ],
    answer: "D",
    explanation:
      "Нужно сравнение: рассказали другу — не рассказали, и кто чаще довёл дело до конца. Это D. A, B и C не сравнивают эти группы.",
  }),
  mcq({
    id: "rw-evidence-text-046",
    skill: "evidence-text",
    difficulty: "medium",
    passage: "Marine biologist Lars Nilsson claims that a species of reef fish changes its feeding behavior when large predators are nearby.",
    prompt: "Which finding, if true, would most directly weaken Nilsson's claim?",
    choices: [
      "The fish fed in the same places and for the same amount of time whether or not models of large predators were placed on the reef.",
      "The fish are found on reefs in several different oceans.",
      "The fish feed mainly on small plants growing on coral.",
      "Large predators are most common on reefs at night.",
    ],
    answer: "A",
    explanation:
      "Чтобы ослабить «рыбы меняют поведение при хищниках», нужен факт, что поведение не меняется. A: с моделями хищников и без них рыбы кормятся одинаково. B, C и D к реакции на хищников не относятся.",
  }),
  mcq({
    id: "rw-evidence-text-047",
    skill: "evidence-text",
    difficulty: "medium",
    passage:
      "In the novel Steppe Wind, the narrator, Asan, describes his hometown as a place he was eager to leave but that he cannot stop thinking about after he has gone.",
    prompt: "Which quotation from the novel most effectively illustrates this claim?",
    choices: [
      "\"The bus left at six, and I was on it before the sun was up.\"",
      "\"My mother packed bread and dried apricots in a cloth bag.\"",
      "\"I counted the days until I could leave that dusty town, and now, in the city's noise, I count the days until I might see it again.\"",
      "\"The city was larger than anything I had imagined.\"",
    ],
    answer: "C",
    explanation:
      "Нужны обе части: хотел уехать и теперь не может не думать о городе. В C он считал дни до отъезда, а теперь считает дни до возвращения. A — только отъезд, B — сборы, D — впечатление от большого города.",
  }),
  mcq({
    id: "rw-evidence-text-048",
    skill: "evidence-text",
    difficulty: "medium",
    passage: "Historian Ilyas Dzhumabaev claims that a medieval map was made by someone who had personally traveled the route it shows, rather than copied from earlier maps.",
    prompt: "Which finding, if true, would most directly support Dzhumabaev's claim?",
    choices: [
      "The map is drawn on parchment made from animal skin.",
      "The map shows the same mistakes in the coastline that appear on several older maps.",
      "The map was kept in a royal library for centuries.",
      "The map includes small wells and campsites along the route that appear on no earlier maps but have been confirmed by archaeologists.",
    ],
    answer: "D",
    explanation:
      "Если на карте есть колодцы и стоянки, которых нет на старых картах, но они подтверждены раскопками, автор, видимо, видел их сам. Это D. B ослабляет утверждение (повтор чужих ошибок указывает на копирование), A и C нейтральны.",
  }),
  mcq({
    id: "rw-evidence-text-049",
    skill: "evidence-text",
    difficulty: "hard",
    passage:
      "Researchers observed that students who sat in the front rows of lecture halls earned higher grades than students who sat in the back. Education researcher Diana Ospanova hypothesizes that sitting in front itself improves learning, perhaps because students there are less distracted, rather than that stronger students simply choose to sit in front.",
    prompt: "Which finding, if true, would most directly support Ospanova's hypothesis?",
    choices: [
      "Students who chose front-row seats had higher grades in previous courses than students who chose back-row seats.",
      "When students were randomly assigned to seats, those placed in the front rows still earned higher grades than those placed in the back.",
      "Most students prefer to sit near their friends.",
      "Lecture halls at the university have between 100 and 300 seats.",
    ],
    answer: "B",
    explanation:
      "Гипотеза: дело в месте, а не в том, кто его выбирает. Проверить это можно, рассадив студентов случайно: если впереди всё равно оценки выше, причина — место. Это B. A поддерживает как раз альтернативу (сильные выбирают первые ряды). C и D не относятся к вопросу.",
  }),
  mcq({
    id: "rw-evidence-text-050",
    skill: "evidence-text",
    difficulty: "hard",
    passage:
      "Some researchers believe that a group of whales sings longer songs in winter because the water is colder. Marine biologist Aiko Mori argues instead that the songs grow longer mainly because winter is the breeding season, when males compete to attract females.",
    prompt: "Which finding, if true, would most directly support Mori's argument rather than the other researchers' view?",
    choices: [
      "Whale songs travel farther in cold water than in warm water.",
      "The whales migrate to colder waters each winter.",
      "In a population of the same species that breeds in summer, songs are longest in summer, even though the water is warm then.",
      "Female whales sing shorter songs than male whales.",
    ],
    answer: "C",
    explanation:
      "Чтобы отделить «холод» от «брачного сезона», нужна популяция, где эти факторы не совпадают. В C размножение летом в тёплой воде — и песни длиннее именно летом: значит, дело в брачном сезоне. A и B касаются холода и скорее поддерживают другую версию. D не говорит о длине песен по сезонам.",
  }),

  // ───────────── Command of Evidence: Quantitative
  mcq({
    id: "rw-evidence-data-041",
    skill: "evidence-data",
    difficulty: "easy",
    passage: "A student claims that her town received less snowfall in 2025 than in any of the previous three years.",
    table: {
      title: "Total Yearly Snowfall in the Town",
      headers: ["Year", "Snowfall (cm)"],
      rows: [
        ["2022", "142"],
        ["2023", "128"],
        ["2024", "135"],
        ["2025", "96"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "Snowfall in 2023 was 128 cm, less than in 2022.",
      "The town received 96 cm of snow in 2025, less than in 2022 (142 cm), 2023 (128 cm), or 2024 (135 cm).",
      "The town received the most snow in 2022.",
      "Snowfall in 2024 was 135 cm.",
    ],
    answer: "B",
    explanation:
      "Нужно сравнить 2025 год с каждым из трёх предыдущих: 96 меньше 142, 128 и 135 — это B. Остальные варианты 2025 год не упоминают.",
  }),
  mcq({
    id: "rw-evidence-data-042",
    skill: "evidence-data",
    difficulty: "easy",
    passage: "A café owner claims that green tea sold better than black tea during the summer months.",
    table: {
      title: "Cups of Tea Sold in Summer",
      headers: ["Month", "Black tea", "Green tea"],
      rows: [
        ["June", "310", "420"],
        ["July", "280", "465"],
        ["August", "295", "440"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "In each summer month, the café sold more cups of green tea than black tea, such as 465 cups of green tea versus 280 of black tea in July.",
      "The café sold 310 cups of black tea in June.",
      "Black tea sales were lowest in July.",
      "Green tea sales were highest in July.",
    ],
    answer: "A",
    explanation:
      "Нужно показать, что зелёный чай продавался лучше чёрного в каждый летний месяц. A говорит это и подкрепляет числами. B — одно число, C и D — только об одном виде чая.",
  }),
  mcq({
    id: "rw-evidence-data-043",
    skill: "evidence-data",
    difficulty: "easy",
    passage: "A researcher claims that of the four rivers studied, the Ili River carried the most water.",
    table: {
      title: "Average Water Flow",
      headers: ["River", "Flow (cubic meters per second)"],
      rows: [
        ["Shu", "120"],
        ["Ili", "470"],
        ["Talas", "28"],
        ["Ural", "400"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "The Talas River had the lowest flow, at 28 cubic meters per second.",
      "The Ural River's flow was greater than the Shu River's.",
      "The Ili River had an average flow of 470 cubic meters per second, more than the Shu (120), Talas (28), or Ural (400).",
      "The Shu River's flow was 120 cubic meters per second.",
    ],
    answer: "C",
    explanation:
      "Нужно сравнить Или со всеми реками: 470 больше 120, 28 и 400 — это C. Остальные варианты Или не упоминают.",
  }),
  mcq({
    id: "rw-evidence-data-044",
    skill: "evidence-data",
    difficulty: "easy",
    passage: "A teacher claims that more students chose biology as an elective than chose chemistry.",
    table: {
      title: "Students Enrolled in Science Electives",
      headers: ["Elective", "Students"],
      rows: [
        ["Biology", "64"],
        ["Chemistry", "47"],
        ["Physics", "52"],
        ["Astronomy", "31"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "Astronomy had the fewest students, with 31.",
      "More students chose physics than chemistry.",
      "Physics had 52 students.",
      "Biology had 64 students, compared with 47 for chemistry.",
    ],
    answer: "D",
    explanation:
      "Утверждение сравнивает биологию и химию: 64 > 47 — это D. A и C — о других курсах, B сравнивает физику и химию.",
  }),
  mcq({
    id: "rw-evidence-data-045",
    skill: "evidence-data",
    difficulty: "medium",
    passage:
      "A bakery tested how long bread stayed fresh in different types of packaging. The owner claims that bread in linen bags stayed fresh longer than bread in plastic bags but not as long as bread in a bread box.",
    table: {
      title: "Days Before Bread Became Stale",
      headers: ["Storage method", "Days"],
      rows: [
        ["Paper bag", "2"],
        ["Plastic bag", "3"],
        ["Linen bag", "4"],
        ["Bread box", "5"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "Bread in linen bags stayed fresh for 4 days, longer than bread in plastic bags (3 days) but shorter than bread in a bread box (5 days).",
      "Bread in a bread box stayed fresh the longest, for 5 days.",
      "Bread in paper bags became stale after only 2 days.",
      "Bread in plastic bags stayed fresh longer than bread in paper bags.",
    ],
    answer: "A",
    explanation:
      "Утверждение — о льняном мешке между пластиком и хлебницей. A даёт оба сравнения: 4 > 3 и 4 < 5. B, C и D льняной мешок не упоминают.",
  }),
  mcq({
    id: "rw-evidence-data-046",
    skill: "evidence-data",
    difficulty: "medium",
    passage:
      "A city compared two programs meant to encourage residents to recycle. An analyst claims that the door-to-door education program increased recycling rates more than the mailed-brochure program did in every neighborhood studied.",
    table: {
      title: "Increase in Household Recycling Rate",
      headers: ["Neighborhood", "Mailed brochures", "Door-to-door education"],
      rows: [
        ["North", "3%", "11%"],
        ["Central", "5%", "9%"],
        ["South", "2%", "12%"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "Mailed brochures increased recycling by 5% in the Central neighborhood.",
      "The South neighborhood had the largest increase from door-to-door education, at 12%.",
      "Door-to-door education raised recycling more than mailed brochures in all three neighborhoods: 11% versus 3% in North, 9% versus 5% in Central, and 12% versus 2% in South.",
      "In the North neighborhood, door-to-door education raised recycling by 11%.",
    ],
    answer: "C",
    explanation:
      "«В каждом районе» — нужно сравнить программы во всех трёх. C делает это. A и D — по одному значению, B сравнивает районы между собой, а не программы.",
  }),
  mcq({
    id: "rw-evidence-data-047",
    skill: "evidence-data",
    difficulty: "medium",
    passage:
      "Researchers measured how quickly ice melted on different surfaces in the sun. A student claims that ice melted fastest on the dark surface and slowest on the white surface.",
    table: {
      title: "Time for an Ice Cube to Melt Completely",
      headers: ["Surface", "Minutes"],
      rows: [
        ["Black", "18"],
        ["Gray", "24"],
        ["Blue", "27"],
        ["White", "39"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "Ice on the gray surface melted in 24 minutes, faster than on the blue surface.",
      "Ice on the white surface took 39 minutes to melt.",
      "Ice melted in less than half an hour on three of the four surfaces.",
      "Ice melted in 18 minutes on the black surface, faster than on any other surface, and took 39 minutes on the white surface, longer than on any other.",
    ],
    answer: "D",
    explanation:
      "В утверждении две части: быстрее всего на чёрном и медленнее всего на белом. D подтверждает обе. A — о сером и синем, B — только белая поверхность без сравнения, C не про крайние значения.",
  }),
  mcq({
    id: "rw-evidence-data-048",
    skill: "evidence-data",
    difficulty: "medium",
    passage:
      "A library tracked how many people attended its weekend events. A librarian claims that attendance at author talks more than doubled from 2023 to 2025, while attendance at craft workshops stayed about the same.",
    table: {
      title: "Average Attendance per Event",
      headers: ["Event type", "2023", "2025"],
      rows: [
        ["Author talks", "22", "51"],
        ["Craft workshops", "30", "31"],
        ["Film screenings", "40", "36"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "Film screenings had the highest attendance in 2023, at 40 people per event.",
      "Attendance at author talks rose from 22 to 51 people per event, while attendance at craft workshops changed only from 30 to 31.",
      "Attendance at film screenings fell from 40 to 36 people per event.",
      "In 2025, author talks had higher attendance than craft workshops.",
    ],
    answer: "B",
    explanation:
      "Две части: встречи с авторами — более чем вдвое (22 → 51, 51 > 44), мастер-классы — почти без изменений (30 → 31). B подтверждает обе. A и C — о кино, D сравнивает лишь 2025 год и не показывает изменения.",
  }),
  mcq({
    id: "rw-evidence-data-049",
    skill: "evidence-data",
    difficulty: "hard",
    passage:
      "Ecologists compared plant growth in plots with and without earthworms under two watering conditions. They concluded that earthworms boosted plant growth under both conditions, but that their benefit was much greater when water was scarce.",
    table: {
      title: "Average Plant Mass (grams)",
      headers: ["Watering", "Without earthworms", "With earthworms"],
      rows: [
        ["Regular watering", "48", "53"],
        ["Limited watering", "21", "34"],
      ],
    },
    prompt: "Which choice most effectively uses data from the table to support the ecologists' conclusion?",
    choices: [
      "Plants with regular watering were heavier than plants with limited watering, both with and without earthworms.",
      "With limited watering, plants with earthworms averaged 34 grams.",
      "Earthworms increased average plant mass by 5 grams with regular watering and by 13 grams with limited watering.",
      "Without earthworms, plants with limited watering averaged only 21 grams.",
    ],
    answer: "C",
    explanation:
      "Вывод: черви помогают в обоих случаях, но сильнее при нехватке воды. C даёт прирост в обоих условиях: +5 г (53 − 48) и +13 г (34 − 21). A — ловушка: верно, но сравнивает полив, а не эффект червей. B и D — по одному числу.",
  }),
  mcq({
    id: "rw-evidence-data-050",
    skill: "evidence-data",
    difficulty: "hard",
    passage:
      "Researchers surveyed people in four countries about how often they read news online and in print. One researcher claims that in every country surveyed, more people read news online than in print, although the gap between the two was smallest in country W.",
    table: {
      title: "Adults Who Read News at Least Weekly",
      headers: ["Country", "Online", "In print"],
      rows: [
        ["T", "72%", "24%"],
        ["U", "68%", "30%"],
        ["V", "81%", "19%"],
        ["W", "55%", "47%"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "Country V had the highest share of online readers, at 81%.",
      "In country W, 47% of adults read news in print, more than in any other country.",
      "In every country, the online share was higher than the print share, and the gap was only 8 percentage points in country W, compared with 48 in T, 38 in U, and 62 in V.",
      "In country T, 72% of adults read news online and 24% read news in print.",
    ],
    answer: "C",
    explanation:
      "Две части: онлайн больше печати везде и разрыв меньше всего в W. C показывает обе: разрывы 48, 38, 62 и всего 8 у W. A — только онлайн-доля V, B — печатная доля W без сравнения разрывов, D — одна страна.",
  }),

  // ───────────── Inferences
  mcq({
    id: "rw-inference-041",
    skill: "inference",
    difficulty: "easy",
    passage:
      "A garden center noticed that sales of tomato seedlings were highest in the two weeks after the last spring frost each year. This year, the last frost came two weeks earlier than usual. The garden center should therefore expect ______",
    prompt: PROMPTS.logical,
    choices: [
      "tomato seedling sales to peak earlier than usual this year.",
      "customers to stop buying tomato seedlings entirely.",
      "frost to return in the middle of summer.",
      "tomato seedlings to grow more slowly than usual.",
    ],
    answer: "A",
    explanation:
      "Пик продаж приходится на две недели после последнего заморозка, а заморозок закончился раньше — значит, и пик продаж будет раньше: A. B и C ничем не подкреплены, о скорости роста (D) речи нет.",
  }),
  mcq({
    id: "rw-inference-042",
    skill: "inference",
    difficulty: "easy",
    passage:
      "Students in a science class grew bean plants in two rooms. The plants in a room with bright windows grew tall and green, while identical plants in a windowless room grew pale and thin, even though both groups received the same water and soil. The teacher concluded that ______",
    prompt: PROMPTS.logical,
    choices: [
      "the plants in the windowless room received too much water.",
      "the soil in the windowless room was poor.",
      "bean plants grow best in complete darkness.",
      "light was likely responsible for the difference in the plants' growth.",
    ],
    answer: "D",
    explanation:
      "Вода и почва одинаковые, различается только свет — значит, разница в росте, скорее всего, из-за света: D. A и B противоречат условию, C — наоборот.",
  }),
  mcq({
    id: "rw-inference-043",
    skill: "inference",
    difficulty: "easy",
    passage:
      "A small airline found that its flights from Almaty to Astana were often full on Fridays and Sundays but had many empty seats in the middle of the week. Many passengers on the Friday and Sunday flights said they were traveling to visit family for the weekend. This suggests that ______",
    prompt: PROMPTS.logical,
    choices: [
      "most passengers on these flights are traveling for business meetings.",
      "weekend family visits account for much of the demand on Fridays and Sundays.",
      "the airline should cancel its Friday flights.",
      "midweek flights are more expensive than weekend flights.",
    ],
    answer: "B",
    explanation:
      "Пятница и воскресенье заполнены, и пассажиры говорят, что летят к семье на выходные. Значит, спрос в эти дни создают поездки к родным: B. A противоречит опросу, C нелогично, о ценах (D) ничего не сказано.",
  }),
  mcq({
    id: "rw-inference-044",
    skill: "inference",
    difficulty: "easy",
    passage:
      "Hedgehogs eat mainly insects, worms, and snails. During winter, these foods become very scarce in cold regions. Hedgehogs in these regions spend the winter in a deep sleep called hibernation, during which their bodies use very little energy. Hibernation likely helps hedgehogs ______",
    prompt: PROMPTS.logical,
    choices: [
      "survive a season when their usual food is hard to find.",
      "find more insects during the winter.",
      "grow faster than hedgehogs in warm regions.",
      "avoid being seen by other hedgehogs.",
    ],
    answer: "A",
    explanation:
      "Зимой еды мало, а в спячке тело тратит очень мало энергии — так ежу легче пережить голодный сезон: A. Во сне еду не ищут (B), о росте (C) и других ежах (D) речи нет.",
  }),
  mcq({
    id: "rw-inference-045",
    skill: "inference",
    difficulty: "medium",
    passage:
      "Archaeologists studying an ancient village found that its oldest houses were built close to a spring, while later houses were spread across a much wider area. Around the time the village began to spread out, its residents also began digging wells. This suggests that ______",
    prompt: PROMPTS.logical,
    choices: [
      "the spring dried up completely before the first houses were built.",
      "the village's population decreased over time.",
      "wells allowed residents to live farther from the spring.",
      "the later houses were built by a different group of people.",
    ],
    answer: "C",
    explanation:
      "Сначала жили у родника, а как только появились колодцы, дома стали строить шире. Логично: колодцы позволили жить дальше от родника — C. A противоречит тому, что первые дома строили у родника. B — деревня росла, а не уменьшалась. D ничем не подкреплено.",
  }),
  mcq({
    id: "rw-inference-046",
    skill: "inference",
    difficulty: "medium",
    passage:
      "A company tested two versions of an online sign-up form. The first version asked for twelve pieces of information; the second asked for only four. Far more visitors completed the shorter form. However, the company found that customers who completed the longer form were more likely to make a purchase later. These results suggest that the longer form ______",
    prompt: PROMPTS.logical,
    choices: [
      "should be used because more people completed it.",
      "discouraged many visitors but may have been completed mainly by people already strongly interested in buying.",
      "caused customers to spend less money.",
      "was completed by the same people who completed the shorter form.",
    ],
    answer: "B",
    explanation:
      "Длинную форму заполняли реже, но заполнившие чаще покупали. Значит, длинная форма отсеяла многих, а остались в основном уже заинтересованные — B. A противоречит данным (заполняли меньше). C не следует. D — версии тестировали на разных посетителях.",
  }),
  mcq({
    id: "rw-inference-047",
    skill: "inference",
    difficulty: "medium",
    passage:
      "Some birds that eat seeds store them in hidden places during autumn and return to eat them in winter. Researchers found that one such species has a larger hippocampus—a part of the brain involved in spatial memory—than closely related species that do not store food. These findings suggest that ______",
    prompt: PROMPTS.logical,
    choices: [
      "birds that do not store food have better spatial memory.",
      "the species stores seeds only in summer.",
      "all birds with large brains store food.",
      "a larger hippocampus may help the species remember where it hid its seeds.",
    ],
    answer: "D",
    explanation:
      "Вид, прячущий семена, должен помнить места тайников, и у него больше гиппокамп — отдел пространственной памяти. Логично: это помогает находить спрятанное, D. A — наоборот, B противоречит тексту (осенью), C — необоснованное обобщение.",
  }),
  mcq({
    id: "rw-inference-048",
    skill: "inference",
    difficulty: "medium",
    passage:
      "In the 1700s, a type of blue dye was so expensive that only the wealthiest families could afford clothing colored with it. Portraits from that period, however, show many middle-class merchants wearing deep blue coats. Historian Elif Kaya suggests that the painters may have ______",
    prompt: PROMPTS.logical,
    choices: [
      "used the color to make their subjects appear wealthier than they actually were.",
      "been unable to buy blue paint.",
      "painted only the wealthiest families.",
      "lived in a period when blue dye was cheap.",
    ],
    answer: "A",
    explanation:
      "Синяя краска для тканей была по карману лишь богатым, а купцы на портретах — в синем. Логичное объяснение: художники приукрашивали заказчиков, — A. B противоречит самим портретам, C — на портретах купцы среднего класса, D противоречит первому предложению.",
  }),
  mcq({
    id: "rw-inference-049",
    skill: "inference",
    difficulty: "hard",
    passage:
      "Researchers wanted to know whether a new reading app improved children's reading speed. They found that children who used the app for three months read faster at the end than at the start. However, children who did not use the app also read faster after three months, and by almost exactly the same amount. The researchers concluded that the improvement among app users ______",
    prompt: PROMPTS.logical,
    choices: [
      "proves that the app is highly effective.",
      "was probably caused by the app's colorful design.",
      "may simply reflect the normal progress children make over three months rather than an effect of the app.",
      "shows that children who did not use the app had better teachers.",
    ],
    answer: "C",
    explanation:
      "Дети без приложения ускорились почти так же. Значит, рост у пользователей приложения может быть обычным развитием за три месяца, а не эффектом приложения — C. A и B приписывают успех приложению вопреки данным, D ничем не подкреплено.",
  }),
  mcq({
    id: "rw-inference-050",
    skill: "inference",
    difficulty: "hard",
    passage:
      "Geologists studying a mountain range found fossils of ocean creatures in rock layers near the summit. The same kinds of creatures live today only in shallow seas. Because these rocks could only have formed underwater, the geologists concluded that the rocks near the summit ______",
    prompt: PROMPTS.logical,
    choices: [
      "were carried to the mountain by ancient people.",
      "formed on the seafloor and were later lifted high above sea level.",
      "were never underwater at any point in their history.",
      "formed recently, after the mountains reached their current height.",
    ],
    answer: "B",
    explanation:
      "Породы могли образоваться только под водой, а в них окаменелости мелководных морских животных. Значит, когда-то это было морское дно, а потом слои подняло вверх — B. C прямо противоречит тексту. A не объясняет целые слои пород. D невозможно: на вершине нет моря.",
  }),
];

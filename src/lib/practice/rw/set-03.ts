import "server-only";
import { mcq, PROMPTS } from "@/lib/course/build";
import type { Question } from "@/lib/sat/types";

/** Партия 3: Information and Ideas — главная мысль, доказательство из текста, данные, вывод (по 10 задач). */
export const RW_SET_3: Question[] = [
  // ───────────── Central Ideas and Details
  mcq({
    id: "rw-central-idea-002",
    skill: "central-idea",
    difficulty: "medium",
    passage:
      "For years, wildlife managers tried to protect a wetland's frogs by removing every predator they could find. Yet frog numbers kept falling. Biologist Ana Ruiz eventually discovered that the real problem was a fungus spreading through the water—something the predator removal had done nothing to stop.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Predators are the most serious threat to frogs in wetlands.",
      "Efforts to protect the frogs failed because they did not address the actual cause of the decline.",
      "Biologists have found a way to remove fungus from wetland water.",
      "Wetlands support a greater number of predators than other habitats do.",
    ],
    answer: "B",
    explanation:
      "Хищников убирали, а лягушек всё меньше; настоящая причина — грибок, против которого эти меры не помогали. Это B. A противоречит тексту, C и D в нём не утверждаются.",
  }),
  mcq({
    id: "rw-central-idea-003",
    skill: "central-idea",
    difficulty: "easy",
    passage: [
      {
        intro: "The following text is from a novel.",
        text: "Grandfather never once said that he was proud of me. Instead, he kept every drawing I ever gave him, pinned in neat rows along the wall of his workshop, where the morning light could reach them.",
      },
    ],
    prompt: PROMPTS.mainIdea,
    choices: [
      "The narrator's grandfather was a talented artist.",
      "The narrator has never enjoyed drawing.",
      "The grandfather's workshop was too dark to work in.",
      "The narrator's grandfather showed his pride through actions rather than words.",
    ],
    answer: "D",
    explanation:
      "Он не говорил о гордости («never once said»), но бережно хранил каждый рисунок на видном месте. Это D. Сам дед не рисовал (A), рассказчик рисовал охотно (B), а мастерская как раз освещена утренним светом (C).",
  }),
  mcq({
    id: "rw-central-idea-004",
    skill: "central-idea",
    difficulty: "easy",
    passage:
      "When designing a footbridge for a rural village, engineers chose bamboo over steel. Bamboo grew nearby, so it could be harvested and replaced locally, and villagers already knew how to work with it. Steel, by contrast, would have had to be shipped in and repaired by outside specialists.",
    prompt: "According to the text, why did the engineers choose bamboo for the footbridge?",
    choices: [
      "It was available locally, and villagers could maintain it themselves.",
      "It is stronger than steel in every kind of weather.",
      "It was cheaper to ship than steel.",
      "Villagers preferred its appearance to the appearance of steel.",
    ],
    answer: "A",
    explanation:
      "Текст называет две причины: бамбук растёт рядом и жители умеют с ним работать. Это A. О прочности (B), доставке бамбука (C) и внешнем виде (D) ничего не сказано — доставлять пришлось бы как раз сталь.",
  }),
  mcq({
    id: "rw-central-idea-005",
    skill: "central-idea",
    difficulty: "medium",
    passage:
      "Linguist Hana Ito studies whistled languages, in which speakers communicate by whistling the sounds of words. In mountainous regions, whistles carry much farther than shouts, allowing shepherds to hold conversations across deep valleys. Ito argues that these whistled forms are not simple codes but complete versions of spoken languages, preserving their rhythms and sound patterns.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Whistled languages are disappearing because shepherds now use phones.",
      "Shepherds invented whistling to keep their conversations secret.",
      "Ito views whistled languages as full forms of spoken languages that suit certain environments.",
      "Whistles are easier to learn than spoken words.",
    ],
    answer: "C",
    explanation:
      "Текст объясняет, где пригодны свистовые языки (горы, долины), и передаёт главный тезис Ито: это полноценные формы языка, а не коды. Это C. Об исчезновении (A), секретности (B) и лёгкости обучения (D) не говорится.",
  }),
  mcq({
    id: "rw-central-idea-006",
    skill: "central-idea",
    difficulty: "medium",
    passage:
      "Many early photographs show people with stiff, serious faces, and it is often assumed that people of that era simply did not like to smile for pictures. But exposure times for early cameras could last many seconds or even minutes, and holding a natural smile that long is difficult. These technical limits may help explain the solemn expressions in old portraits.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "People in the past were generally less happy than people today.",
      "Technical limits of early cameras may partly explain why subjects seldom smiled in photographs.",
      "Early photographers asked their subjects not to smile.",
      "Modern cameras produce more accurate portraits than early cameras did.",
    ],
    answer: "B",
    explanation:
      "Текст ставит под сомнение объяснение «просто не любили улыбаться» и предлагает другое: долгая выдержка. «May help explain» — осторожно, поэтому B. A — слишком сильный вывод, C и D в тексте нет.",
  }),
  mcq({
    id: "rw-central-idea-007",
    skill: "central-idea",
    difficulty: "easy",
    passage:
      "Researchers mapped every tree in a large city and compared the map with summer temperature data. On hot afternoons, streets with dense tree cover were up to 5°C cooler than streets with few trees, and the cooling effect was strongest where the trees' branches joined to form a continuous canopy.",
    prompt: "According to the text, where was the cooling effect of trees strongest?",
    choices: [
      "On streets near the center of the city",
      "On streets where trees had recently been planted",
      "On streets lined with tall buildings",
      "On streets where trees formed a continuous canopy",
    ],
    answer: "D",
    explanation:
      "Последняя часть предложения: эффект сильнее всего там, где кроны смыкаются. Это D. Центр города, новые посадки и высокие здания в тексте не упоминаются.",
  }),
  mcq({
    id: "rw-central-idea-008",
    skill: "central-idea",
    difficulty: "medium",
    passage: [
      {
        intro: "The following text is from a short story.",
        text: "The orchestra had played the symphony hundreds of times, but tonight the conductor slowed the final movement almost to a standstill. For a long moment the hall seemed to hold its breath, and when the last note finally came, it sounded new to everyone—even to the musicians.",
      },
    ],
    prompt: PROMPTS.mainIdea,
    choices: [
      "A familiar piece of music feels fresh because the conductor changes the way it is played.",
      "The audience is disappointed by the conductor's unusual choice.",
      "The musicians are unprepared for the performance.",
      "The orchestra is performing the symphony for the first time.",
    ],
    answer: "A",
    explanation:
      "Симфонию играли сотни раз, но из-за нового темпа финал прозвучал «как новый» даже для музыкантов. Это A. О разочаровании (B) и неготовности (C) нет ни слова, D противоречит «hundreds of times».",
  }),
  mcq({
    id: "rw-central-idea-009",
    skill: "central-idea",
    difficulty: "medium",
    passage:
      "Sea otters eat large numbers of sea urchins, which feed on kelp. Along coastlines where otters disappeared, urchin populations grew rapidly and devoured entire kelp forests. Where otters later returned, urchin numbers dropped and the kelp grew back.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Sea urchins are the main food source for most ocean animals.",
      "Kelp forests grow back on their own regardless of which animals are present.",
      "Sea otters help keep kelp forests healthy by controlling sea urchin populations.",
      "Sea otters disappeared from coastlines because kelp forests were destroyed.",
    ],
    answer: "C",
    explanation:
      "Цепочка: выдры едят ежей, ежи едят ламинарию. Без выдр лес исчезает, с выдрами — восстанавливается. Это C. A — обобщение без опоры, B противоречит тексту, D переворачивает причину и следствие.",
  }),
  mcq({
    id: "rw-central-idea-010",
    skill: "central-idea",
    difficulty: "hard",
    passage:
      "A medieval world map in a cathedral library places a holy city at its center and draws distant lands far smaller than they really are. Rivers and coastlines are shaped to fit the design rather than the land. Historians conclude that the map was meant to express religious ideas about the world, not to help travelers find their way.",
    prompt: "Based on the text, what was the main purpose of the map?",
    choices: [
      "To help travelers plan journeys between cities",
      "To express religious ideas about the world",
      "To show accurate distances between distant lands",
      "To record the trade routes used by merchants",
    ],
    answer: "B",
    explanation:
      "Последнее предложение прямо говорит: карта выражала религиозные представления, а не помогала путникам. Это B. A прямо отрицается, C противоречит описанию (размеры искажены), о торговых путях (D) ничего нет.",
  }),
  mcq({
    id: "rw-central-idea-011",
    skill: "central-idea",
    difficulty: "medium",
    passage:
      "Food historian Priya Nair argues that the stew now called \"traditional\" in her hometown is barely a century old. Its key ingredient, a type of dried chili, became available there only after a new railway connected the town to distant farms in the early 1900s.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "The railway was built mainly to bring chili peppers to the town.",
      "The stew has been made the same way for many centuries.",
      "Nair's hometown is known for its many railways.",
      "Nair argues that a dish considered traditional is more recent than many people assume.",
    ],
    answer: "D",
    explanation:
      "Тезис Нэйр: «традиционное» блюдо появилось лишь век назад, вместе с железной дорогой. Это D. B противоречит тексту, A и C — неподтверждённые выводы.",
  }),

  // ───────────── Command of Evidence (Textual)
  mcq({
    id: "rw-evidence-text-002",
    skill: "evidence-text",
    difficulty: "easy",
    passage: "Nutritionist Elena Petrova claims that eating breakfast improves students' ability to concentrate during morning classes.",
    prompt: "Which finding, if true, would most directly support Petrova's claim?",
    choices: [
      "In a study, students who ate breakfast scored higher on morning attention tests than students who skipped breakfast.",
      "Most students surveyed said that cereal is their favorite breakfast food.",
      "Many common breakfast foods contain large amounts of sugar.",
      "Students who skip breakfast often eat lunch earlier than other students.",
    ],
    answer: "A",
    explanation:
      "Утверждение — про концентрацию на утренних уроках. Прямо его подтверждает только A: у завтракавших выше результаты тестов на внимание утром. Остальные варианты не про концентрацию.",
  }),
  mcq({
    id: "rw-evidence-text-003",
    skill: "evidence-text",
    difficulty: "medium",
    passage: "Ornithologist Theo Laurent claims that city pigeons can recognize individual people who have fed them in the past.",
    prompt: "Which finding, if true, would most directly weaken Laurent's claim?",
    choices: [
      "Pigeons are found in nearly every large city in the world.",
      "People who feed pigeons often visit the same park every day.",
      "In experiments, pigeons approached strangers and familiar feeders equally often.",
      "Pigeons can tell the difference between many colors.",
    ],
    answer: "C",
    explanation:
      "Если голуби одинаково часто подходят к незнакомым и знакомым людям, они, похоже, не различают тех, кто их кормил. Это ослабляет утверждение — C. Остальные факты к узнаванию людей не относятся.",
  }),
  mcq({
    id: "rw-evidence-text-004",
    skill: "evidence-text",
    difficulty: "medium",
    passage:
      "In the poem \"Winter Harbor,\" the speaker describes a frozen fishing town while expressing confidence that better times will come.",
    prompt: "Which quotation from the poem most effectively illustrates this claim?",
    choices: [
      "\"The boats lie still beneath their caps of snow,\"",
      "\"Yet every gull that circles overhead / still sings of spring the ice cannot forget.\"",
      "\"The nets are folded, silent, in the shed,\"",
      "\"The harbor bells are muffled by the cold.\"",
    ],
    answer: "B",
    explanation:
      "Нужны обе части: замёрзший город и уверенность в лучшем. Только в B есть и лёд, и надежда («sings of spring»). A, C и D описывают зиму, но без надежды.",
  }),
  mcq({
    id: "rw-evidence-text-005",
    skill: "evidence-text",
    difficulty: "medium",
    passage: "A local historian claims that, in the 1920s, the town's public library was used mostly by working adults rather than by students.",
    prompt: "Which finding, if true, would most directly support the historian's claim?",
    choices: [
      "The library building was designed by a well-known architect.",
      "The town's school had its own small collection of books.",
      "Many of the library's books from the 1920s are still on its shelves today.",
      "Library records show that most borrowers listed jobs on their library cards and checked out books in the evenings, after factory shifts ended.",
    ],
    answer: "D",
    explanation:
      "D прямо говорит о читателях: работа указана в карточках, книги берут вечером после смены. Это поддерживает «в основном работающие взрослые». Архитектор (A), школьная библиотека (B) и сохранность книг (C) не говорят, кто ходил в библиотеку.",
  }),
  mcq({
    id: "rw-evidence-text-006",
    skill: "evidence-text",
    difficulty: "easy",
    passage: "Psychologist Maya Lindqvist claims that people remember new information better when they explain it to someone else.",
    prompt: "Which finding, if true, would most directly support Lindqvist's claim?",
    choices: [
      "Participants who taught a lesson to a partner recalled more of the material a week later than participants who reread the lesson.",
      "Many people say they enjoy explaining ideas to their friends.",
      "Rereading a lesson takes less time than teaching it to someone else.",
      "Partners in the study asked an average of three questions each.",
    ],
    answer: "A",
    explanation:
      "Нужно сравнение запоминания: объяснял — запомнил лучше. Это A. Удовольствие (B), затраты времени (C) и число вопросов (D) не показывают, что память стала лучше.",
  }),
  mcq({
    id: "rw-evidence-text-007",
    skill: "evidence-text",
    difficulty: "medium",
    passage: "In the novel, Teodor is portrayed as an extremely cautious person, even in small everyday matters.",
    prompt: "Which quotation from the novel most effectively illustrates this claim?",
    choices: [
      "\"Teodor laughed loudly at his brother's joke.\"",
      "\"He had lived in three different cities before turning twenty.\"",
      "\"Before crossing even an empty street, Teodor looked left, then right, then left again.\"",
      "\"His sister usually called him on Sunday afternoons.\"",
    ],
    answer: "C",
    explanation:
      "Нужна осторожность в мелочах. В C он трижды смотрит по сторонам даже на пустой улице. Остальные цитаты ничего не говорят об осторожности.",
  }),
  mcq({
    id: "rw-evidence-text-008",
    skill: "evidence-text",
    difficulty: "medium",
    passage: "City officials claim that a new bus-only lane on Main Street has reduced travel times for bus riders on that route.",
    prompt: "Which finding, if true, would most directly weaken the officials' claim?",
    choices: [
      "More residents began riding bicycles after the lane opened.",
      "Average bus travel times on the route were the same in the year after the lane opened as in the year before.",
      "The bus lane is painted bright red so that drivers can see it.",
      "Some car drivers say they dislike the new bus lane.",
    ],
    answer: "B",
    explanation:
      "Если время поездки на автобусе не изменилось, полоса его не сократила — это прямо ослабляет утверждение (B). Велосипеды (A), цвет (C) и мнение водителей (D) не про время автобуса.",
  }),
  mcq({
    id: "rw-evidence-text-009",
    skill: "evidence-text",
    difficulty: "hard",
    passage: "Ecologist Imani Brooks hypothesizes that the ants living on acacia trees protect the trees from leaf-eating insects.",
    prompt: "Which finding, if true, would most directly support Brooks's hypothesis?",
    choices: [
      "Acacia trees grow in many dry regions around the world.",
      "The ants build their nests inside hollow thorns on the trees.",
      "Leaf-eating insects are more active during the day than at night.",
      "Acacia trees from which the ants were removed lost far more leaves to insects than trees that still had ants.",
    ],
    answer: "D",
    explanation:
      "Сравнение «без муравьёв — больше съеденных листьев» прямо показывает защиту. Это D. Где растут акации (A), где живут муравьи (B) и когда активны насекомые (C) — не про защиту.",
  }),
  mcq({
    id: "rw-evidence-text-010",
    skill: "evidence-text",
    difficulty: "hard",
    passage: "Economist Rafael Ortiz argues that the spread of remote work increased demand for homes in small towns.",
    prompt: "Which finding, if true, would most directly support Ortiz's argument?",
    choices: [
      "After many companies allowed remote work, home prices rose faster in small towns than in large cities, and many recent buyers said they worked remotely.",
      "Most remote workers use video calls several times a week.",
      "Large cities have more restaurants and museums than small towns do.",
      "Some small towns have built new schools in recent years.",
    ],
    answer: "A",
    explanation:
      "Нужно связать удалёнку и спрос на жильё в маленьких городах. A показывает и рост цен там, и то, что покупатели работают удалённо. B, C и D со спросом на жильё не связаны.",
  }),
  mcq({
    id: "rw-evidence-text-011",
    skill: "evidence-text",
    difficulty: "medium",
    passage: "In the short story, the narrator feels out of place at a party where she knows almost no one.",
    prompt: "Which quotation from the story most effectively illustrates this claim?",
    choices: [
      "\"The house was decorated with paper lanterns of every color.\"",
      "\"Music drifted in from the garden, where a band was playing.\"",
      "\"I stood near the coat rack, holding a glass I didn't want, waiting for someone to ask why I had come.\"",
      "\"The host greeted each guest at the door with a warm smile.\"",
    ],
    answer: "C",
    explanation:
      "В C рассказчица стоит в стороне с ненужным бокалом и ждёт вопроса «зачем ты пришла» — это ощущение чужой. A и B описывают обстановку, D — хозяина, а не её чувства.",
  }),

  // ───────────── Command of Evidence (Quantitative)
  mcq({
    id: "rw-evidence-data-002",
    skill: "evidence-data",
    difficulty: "easy",
    passage:
      "A city planner claims that, on average, residents who bike to work have shorter commutes than residents who drive or take the bus.",
    table: {
      title: "Average Commute Time by Mode",
      headers: ["Mode of transportation", "Average commute (minutes)"],
      rows: [
        ["Car", "32"],
        ["Bus", "41"],
        ["Bike", "24"],
        ["Walking", "18"],
      ],
    },
    prompt: "Which choice most effectively uses data from the table to support the planner's claim?",
    choices: [
      "Residents who walk have the shortest average commute, at 18 minutes.",
      "Residents who take the bus have the longest average commute, at 41 minutes.",
      "Residents who drive have an average commute of 32 minutes.",
      "The average commute by bike is 24 minutes, compared with 32 minutes by car and 41 minutes by bus.",
    ],
    answer: "D",
    explanation:
      "Утверждение сравнивает велосипед с машиной и автобусом. Только D называет все три: 24 < 32 и 24 < 41. A — про пешеходов, B и C — только одна сторона сравнения.",
  }),
  mcq({
    id: "rw-evidence-data-003",
    skill: "evidence-data",
    difficulty: "medium",
    passage:
      "A student tested two fertilizers on bean plants. She claims that fertilizer A used alone was more effective than fertilizer B used alone and also more effective than using both fertilizers together.",
    table: {
      title: "Average Plant Height After Six Weeks",
      headers: ["Treatment", "Height (cm)"],
      rows: [
        ["No fertilizer", "12"],
        ["Fertilizer A", "18"],
        ["Fertilizer B", "15"],
        ["A and B together", "17"],
      ],
    },
    prompt: "Which choice most effectively uses data from the table to support the student's claim?",
    choices: [
      "Plants that received no fertilizer grew to an average height of 12 cm.",
      "Plants that received fertilizer A grew to 18 cm, taller than plants given fertilizer B (15 cm) or both fertilizers together (17 cm).",
      "Plants that received both fertilizers grew taller than plants that received no fertilizer.",
      "Plants that received fertilizer B grew to an average height of 15 cm.",
    ],
    answer: "B",
    explanation:
      "Утверждение из двух частей: A лучше B и A лучше «A+B». B подтверждает обе: 18 > 15 и 18 > 17. Остальные варианты не сравнивают A с другими вариантами.",
  }),
  mcq({
    id: "rw-evidence-data-004",
    skill: "evidence-data",
    difficulty: "easy",
    passage: "A survey asked students at several schools whether they read books for fun. A researcher claims that the share of students who read for fun declines as students get older.",
    table: {
      title: "Students Who Read for Fun",
      headers: ["Grade", "Percentage of students"],
      rows: [
        ["6", "62%"],
        ["8", "48%"],
        ["10", "35%"],
        ["12", "30%"],
      ],
    },
    prompt: "Which choice most effectively uses data from the table to support the researcher's claim?",
    choices: [
      "Grade 6 students were the most likely to read for fun.",
      "Thirty-five percent of grade 10 students read for fun.",
      "The percentage of students who read for fun fell at each grade level, from 62% in grade 6 to 30% in grade 12.",
      "The percentage for grade 12 was 5 points lower than the percentage for grade 10.",
    ],
    answer: "C",
    explanation:
      "Утверждение — про снижение с возрастом в целом. C показывает падение на каждом шаге и от начала до конца. A, B и D дают лишь отдельные значения или одну пару классов.",
  }),
  mcq({
    id: "rw-evidence-data-005",
    skill: "evidence-data",
    difficulty: "medium",
    passage:
      "Researchers compared the energy used by similar buildings with and without green roofs, which are covered with plants. They concluded that green roofs reduced energy use in both summer and winter, ______",
    table: {
      title: "Average Energy Use per Building (kWh)",
      headers: ["Building type", "Summer cooling", "Winter heating"],
      rows: [
        ["Without green roof", "1,250", "2,100"],
        ["With green roof", "980", "1,950"],
      ],
    },
    prompt: "Which choice most effectively uses data from the table to complete the statement?",
    choices: [
      "since buildings with green roofs used less energy than buildings without them for both summer cooling and winter heating.",
      "since buildings without green roofs used 1,250 kWh for summer cooling.",
      "since buildings with green roofs used more energy for winter heating than buildings without them.",
      "since all buildings used more energy for winter heating than for summer cooling.",
    ],
    answer: "A",
    explanation:
      "Вывод — «меньше в оба сезона»: 980 < 1 250 летом и 1 950 < 2 100 зимой. Это A. B — одна цифра, C неверен по таблице, D верен, но не про зелёные крыши.",
  }),
  mcq({
    id: "rw-evidence-data-006",
    skill: "evidence-data",
    difficulty: "hard",
    passage: "A student who counted birds at a nature reserve claims that, of the four species she tracked, warblers experienced the largest percentage decline between 2015 and 2023.",
    table: {
      title: "Birds Counted at the Reserve",
      headers: ["Species", "2015", "2023"],
      rows: [
        ["Robin", "120", "150"],
        ["Sparrow", "300", "210"],
        ["Finch", "80", "95"],
        ["Warbler", "60", "30"],
      ],
    },
    prompt: "Which choice most effectively uses data from the table to support the student's claim?",
    choices: [
      "The number of sparrows fell by 90 birds, more than the number of warblers fell.",
      "The number of robins increased from 120 to 150.",
      "Finches were the only species whose numbers rose by fewer than 20 birds.",
      "The number of warblers fell by half, from 60 to 30, a larger percentage drop than the sparrows' 30% decline from 300 to 210.",
    ],
    answer: "D",
    explanation:
      "Речь о процентах: воробьи −90 из 300 = −30%, славки −30 из 60 = −50%. Это D. A — ловушка: воробьёв ушло больше в штуках, но меньше в процентах. B и C — про виды, которые выросли.",
  }),
  mcq({
    id: "rw-evidence-data-007",
    skill: "evidence-data",
    difficulty: "medium",
    passage: "A researcher claims that students' test scores rose with additional sleep but that the benefit of extra sleep leveled off after a certain point.",
    table: {
      title: "Average Test Score by Hours of Sleep",
      headers: ["Hours of sleep", "Average score"],
      rows: [
        ["Fewer than 6", "71"],
        ["6 to 7", "76"],
        ["7 to 8", "82"],
        ["More than 8", "81"],
      ],
    },
    prompt: "Which choice most effectively uses data from the table to support the researcher's claim?",
    choices: [
      "Students who slept fewer than 6 hours had the lowest average score.",
      "Average scores rose from 71 to 82 as sleep increased up to 7 to 8 hours but were about the same (81) for students who slept more than 8 hours.",
      "Students who slept more than 8 hours scored 81 on average.",
      "Students who slept 6 to 7 hours scored 5 points higher than students who slept fewer than 6 hours.",
    ],
    answer: "B",
    explanation:
      "Нужны обе части: рост и выход на плато. B показывает рост 71 → 82 и отсутствие прироста после 8 часов (81). A, C и D — лишь отдельные куски.",
  }),
  mcq({
    id: "rw-evidence-data-008",
    skill: "evidence-data",
    difficulty: "medium",
    passage: "A geography student claims that City A receives most of its rain in winter, while City B's rainfall is spread fairly evenly across the year.",
    table: {
      title: "Average Seasonal Rainfall (mm)",
      headers: ["Season", "City A", "City B"],
      rows: [
        ["Winter", "310", "120"],
        ["Spring", "90", "115"],
        ["Summer", "20", "110"],
        ["Fall", "80", "125"],
      ],
    },
    prompt: "Which choice most effectively uses data from the table to support the student's claim?",
    choices: [
      "City B received 125 mm of rain in the fall.",
      "City A received more rain in winter than City B did.",
      "City A received 310 mm of rain in winter but only 20 mm in summer, while City B received between 110 and 125 mm in every season.",
      "Both cities received less rain in summer than in winter.",
    ],
    answer: "C",
    explanation:
      "Нужно описать обе части: у A почти весь дождь зимой, у B — ровно по сезонам. Это делает только C. A и B — по одной цифре, D не говорит о равномерности у B.",
  }),
  mcq({
    id: "rw-evidence-data-009",
    skill: "evidence-data",
    difficulty: "hard",
    passage: "An analyst claims that although Country Q had a higher share of electric vehicles among new car sales in 2019, Country P's share grew faster and eventually overtook Q's.",
    table: {
      title: "Electric Vehicles as a Share of New Car Sales",
      headers: ["Year", "Country P", "Country Q"],
      rows: [
        ["2019", "3%", "10%"],
        ["2021", "9%", "12%"],
        ["2023", "18%", "14%"],
      ],
    },
    prompt: "Which choice most effectively uses data from the table to support the analyst's claim?",
    choices: [
      "In 2019, Country Q's share (10%) was higher than Country P's (3%), but by 2023 Country P's share (18%) was higher than Country Q's (14%).",
      "Country Q's share increased from 10% in 2019 to 14% in 2023.",
      "In 2021, Country P's share was 9%.",
      "Both countries had higher shares in 2023 than in 2019.",
    ],
    answer: "A",
    explanation:
      "Утверждение: Q был впереди, потом P обогнал. A показывает обе точки: 2019 (10% > 3%) и 2023 (18% > 14%). B и C — по одной стране, D не показывает обгона.",
  }),
  mcq({
    id: "rw-evidence-data-010",
    skill: "evidence-data",
    difficulty: "easy",
    passage: "A museum director plans to schedule extra tour guides on days when the museum has more than 1,000 visitors. Based on the table, the director should schedule extra guides on ______",
    table: {
      title: "Average Number of Museum Visitors",
      headers: ["Day", "Visitors"],
      rows: [
        ["Tuesday", "420"],
        ["Wednesday", "450"],
        ["Thursday", "480"],
        ["Friday", "900"],
        ["Saturday", "1,600"],
        ["Sunday", "1,350"],
      ],
    },
    prompt: "Which choice most effectively uses data from the table to complete the statement?",
    choices: ["Friday, Saturday, and Sunday.", "Saturday only.", "every day the museum is open.", "Saturday and Sunday."],
    answer: "D",
    explanation:
      "Больше 1 000 — только суббота (1 600) и воскресенье (1 350). Это D. В пятницу 900 — меньше порога (ловушка в A), B пропускает воскресенье.",
  }),
  mcq({
    id: "rw-evidence-data-011",
    skill: "evidence-data",
    difficulty: "medium",
    passage: "A biologist raised two groups of fish in water kept at different temperatures. She claims that the difference in growth between the groups became larger over time.",
    table: {
      title: "Average Fish Length (cm)",
      headers: ["Week", "18°C water", "24°C water"],
      rows: [
        ["2", "4.1", "4.3"],
        ["4", "5.0", "6.2"],
        ["6", "5.8", "7.9"],
      ],
    },
    prompt: "Which choice most effectively uses data from the table to support the biologist's claim?",
    choices: [
      "At week 6, the fish in 24°C water averaged 7.9 cm.",
      "At week 2, the fish in the two groups differed by only 0.2 cm, but by week 6 the difference had grown to 2.1 cm.",
      "The fish in 18°C water grew from 4.1 cm to 5.8 cm.",
      "Fish in both groups were longer at week 6 than at week 2.",
    ],
    answer: "B",
    explanation:
      "Утверждение — про разницу между группами со временем: неделя 2 — 4,3 − 4,1 = 0,2; неделя 6 — 7,9 − 5,8 = 2,1. Это B. A и C — одна группа, D — рост обеих, но не разница.",
  }),

  // ───────────── Inferences
  mcq({
    id: "rw-inference-002",
    skill: "inference",
    difficulty: "easy",
    passage:
      "Lichens grow slowly and are very sensitive to air pollution. A scientist found that lichens were almost absent from tree bark in neighborhoods next to a busy highway, while they were common on trees in a park several kilometers away. This pattern suggests that ______",
    prompt: PROMPTS.logical,
    choices: [
      "lichens grow faster in parks because parks receive more sunlight.",
      "the trees near the highway are older than the trees in the park.",
      "air pollution from the highway may have kept lichens from growing nearby.",
      "the highway was built after the lichens in the area had died.",
    ],
    answer: "C",
    explanation:
      "Лишайники чувствительны к загрязнению; у трассы их почти нет, вдали — много. Логичный вывод — C. Солнце (A), возраст деревьев (B) и история трассы (D) в тексте не упоминаются.",
  }),
  mcq({
    id: "rw-inference-003",
    skill: "inference",
    difficulty: "medium",
    passage:
      "At an ancient village site, archaeologists found that seeds of a wild grass in the oldest layers were small and fell off the stalk easily. Seeds from later layers were larger and stayed attached to the stalk—traits that make a plant much easier to harvest. Because such traits are typical of crops that people have grown for generations, the researchers concluded that ______",
    prompt: PROMPTS.logical,
    choices: [
      "the village's residents gradually began cultivating the grass over time.",
      "the wild grass stopped growing near the village in later years.",
      "the residents of the village never ate the grass's seeds.",
      "the larger seeds were brought to the village from another region all at once.",
    ],
    answer: "A",
    explanation:
      "Признаки окультуренного растения появляются постепенно, в более поздних слоях. Вывод — жители начали выращивать злак: A. B и C противоречат находкам, D не следует из «gradual» смены слоёв.",
  }),
  mcq({
    id: "rw-inference-004",
    skill: "inference",
    difficulty: "hard",
    passage:
      "Some languages use a single word for both blue and green. In one experiment, speakers of such a language took longer than English speakers to sort blue and green chips into separate groups, even though both groups performed equally well on standard eye tests. These results suggest that ______",
    prompt: PROMPTS.logical,
    choices: [
      "speakers of languages without a word for blue cannot see the color blue.",
      "English speakers have better eyesight than speakers of other languages.",
      "sorting colored chips is easier for people who do not speak English.",
      "having separate words for two colors may make it easier to sort them, even when vision is the same.",
    ],
    answer: "D",
    explanation:
      "Зрение одинаковое (тесты), а сортировка у носителей языка без слова «синий» медленнее — значит, дело в языке. Это D. A и B противоречат тестам зрения, C — противоположно результату.",
  }),
  mcq({
    id: "rw-inference-005",
    skill: "inference",
    difficulty: "easy",
    passage:
      "A neighborhood bakery raised the price of its bread by 10 percent. Over the following month, it sold about the same number of loaves as it had before the price increase. This result suggests that the bakery's customers ______",
    prompt: PROMPTS.logical,
    choices: [
      "preferred the bakery's cakes to its bread.",
      "were not very sensitive to the increase in price.",
      "stopped buying bread from the bakery.",
      "bought more bread after the price increase.",
    ],
    answer: "B",
    explanation:
      "Цена выросла, а продажи остались прежними — покупатели почти не отреагировали на цену: B. C и D противоречат «about the same number», о тортах (A) речи нет.",
  }),
  mcq({
    id: "rw-inference-006",
    skill: "inference",
    difficulty: "easy",
    passage:
      "Fossils of a certain ancient shellfish have been found high in mountain ranges, hundreds of kilometers from the nearest ocean. Because this shellfish could live only in salt water, geologists infer that ______",
    prompt: PROMPTS.logical,
    choices: [
      "the shellfish climbed into the mountains to escape predators.",
      "the mountains have always been far from any ocean.",
      "the rock that now forms these mountains was once under the sea.",
      "people carried the shells into the mountains as decorations.",
    ],
    answer: "C",
    explanation:
      "Моллюск жил только в солёной воде, а окаменелости — в горах. Значит, эти породы когда-то были морским дном: C. B противоречит выводу, A невозможно для такого животного, D текстом не поддерживается.",
  }),
  mcq({
    id: "rw-inference-007",
    skill: "inference",
    difficulty: "medium",
    passage:
      "Researchers studied two nearby forests. In one, deer had been fenced out for ten years; in the other, deer roamed freely. Tree seedlings grew much faster in the fenced forest. Because soil type and rainfall were nearly identical in the two forests, the researchers concluded that ______",
    prompt: PROMPTS.logical,
    choices: [
      "deer were likely slowing seedling growth by eating or trampling young plants.",
      "fences make soil more fertile.",
      "seedlings grow faster in forests that receive more rain.",
      "deer prefer to live in forests with older trees.",
    ],
    answer: "A",
    explanation:
      "Почва и дожди одинаковые, разница только в оленях — значит, они и тормозили рост: A. B — без опоры, C исключён (дожди одинаковые), D не связан с ростом всходов.",
  }),
  mcq({
    id: "rw-inference-008",
    skill: "inference",
    difficulty: "hard",
    passage:
      "When a museum began offering free admission on Thursdays, attendance on Thursdays tripled. Total weekly attendance, however, rose only slightly. This suggests that many of the new Thursday visitors ______",
    prompt: PROMPTS.logical,
    choices: [
      "had never visited a museum before.",
      "were tourists visiting the city for the first time.",
      "stayed longer than visitors on other days.",
      "were people who would otherwise have visited on other days of the week.",
    ],
    answer: "D",
    explanation:
      "Четверг вырос втрое, а неделя почти не изменилась — значит, люди просто перенесли визит с других дней: D. A и B предполагают новых посетителей, но тогда выросла бы и вся неделя. C — о длительности визитов, данных нет.",
  }),
  mcq({
    id: "rw-inference-009",
    skill: "inference",
    difficulty: "medium",
    passage:
      "In a garden experiment, hummingbirds visited feeders with sweeter nectar more often than feeders with less sweet nectar—but only up to a point. Feeders with extremely sweet nectar, which is thick and difficult to drink, were visited less often. This finding suggests that hummingbirds ______",
    prompt: PROMPTS.logical,
    choices: [
      "avoid all sweet foods.",
      "prefer sweeter nectar unless it becomes too hard to drink.",
      "visit feeders randomly, without regard to sweetness.",
      "cannot taste differences in sweetness.",
    ],
    answer: "B",
    explanation:
      "Чем слаще — тем чаще, но очень сладкий (густой) — реже. Вывод: любят сладкое, пока его удобно пить — B. A, C и D противоречат первой части результата.",
  }),
  mcq({
    id: "rw-inference-010",
    skill: "inference",
    difficulty: "medium",
    passage:
      "Many desert plants open the tiny pores on their leaves only at night, when the air is cooler and more humid. Because water evaporates more slowly in cool, humid air, this behavior most likely helps the plants ______",
    prompt: PROMPTS.logical,
    choices: [
      "grow taller than plants in wetter regions.",
      "attract insects that are active at night.",
      "lose less water than they would if the pores opened during the day.",
      "absorb more sunlight during the night.",
    ],
    answer: "C",
    explanation:
      "Текст сам даёт причину: ночью вода испаряется медленнее. Значит, растение теряет меньше воды — C. Рост (A) и насекомые (B) не обсуждаются, D невозможно — ночью солнца нет.",
  }),
  mcq({
    id: "rw-inference-011",
    skill: "inference",
    difficulty: "hard",
    passage:
      "A city replaced the traffic lights at several busy intersections with roundabouts. In the year that followed, the total number of crashes at those intersections stayed about the same, but the number of crashes causing serious injuries fell sharply. These results suggest that the roundabouts ______",
    prompt: PROMPTS.logical,
    choices: [
      "made crashes less severe even though they did not make crashes less frequent.",
      "reduced both the number and the severity of crashes.",
      "caused drivers to avoid the intersections entirely.",
      "had no effect on traffic safety at the intersections.",
    ],
    answer: "A",
    explanation:
      "Число аварий не изменилось, а тяжёлых стало гораздо меньше — аварии стали легче, но не реже: A. B противоречит «stayed about the same», D игнорирует падение тяжёлых аварий, C не следует из данных.",
  }),
];

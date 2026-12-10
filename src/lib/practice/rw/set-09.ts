import "server-only";
import { mcq, PROMPTS } from "@/lib/course/build";
import type { Question } from "@/lib/sat/types";

const DATA_PROMPT = "Which choice most effectively uses data from the table to support the claim?";

/** Партия 9: Information and Ideas — главная идея, доказательство из текста, данные, вывод (по 10 задач, сложных чуть больше). */
export const RW_SET_9: Question[] = [
  // ───────────── Central Ideas and Details
  mcq({
    id: "rw-central-idea-021",
    skill: "central-idea",
    difficulty: "easy",
    passage:
      "Every spring, volunteers in the village of Saryagash gather to repair the narrow canals that carry water from the mountains to the village fields. Families take turns clearing mud and fallen branches, and older residents teach younger ones how to rebuild the stone walls. Without this shared work, many fields would receive no water during the dry summer months.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Older residents of Saryagash no longer take part in village life.",
      "The village fields receive plenty of rain during the summer.",
      "Residents of Saryagash work together each year to maintain canals that their fields depend on.",
      "The canals in Saryagash were built only recently.",
    ],
    answer: "C",
    explanation:
      "Текст о том, как жители вместе чинят каналы, без которых поля летом остались бы без воды. Это C. Пожилые как раз участвуют и учат молодых (A), летом сухо (B), о времени постройки каналов (D) не сказано.",
  }),
  mcq({
    id: "rw-central-idea-022",
    skill: "central-idea",
    difficulty: "easy",
    passage:
      "Mangrove trees grow along tropical coastlines where land meets sea. Their tangled roots slow down waves, which helps protect coastal villages during storms. The roots also trap mud, building up the shoreline over time, and provide sheltered places where young fish can grow before moving out to the open ocean.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Mangrove trees provide several important benefits along tropical coasts.",
      "Mangrove trees grow best far from the ocean.",
      "Young fish spend their whole lives among mangrove roots.",
      "Storms have destroyed most mangrove forests.",
    ],
    answer: "A",
    explanation:
      "Текст перечисляет, чем полезны мангры: защищают от волн, наращивают берег, укрывают мальков. Это A. Мангры растут у самого моря (B), мальки потом уходят в океан (C), о гибели лесов (D) речи нет.",
  }),
  mcq({
    id: "rw-central-idea-023",
    skill: "central-idea",
    difficulty: "easy",
    passage:
      "When engineer Aisulu Karimova noticed that many elderly residents in her city struggled to read bus schedules on small signs, she designed a talking bus stop. With the press of a large button, the stop announces aloud when the next buses will arrive. The city has since installed the device at more than forty stops.",
    prompt: "According to the text, why did Karimova design the talking bus stop?",
    choices: [
      "Because the city wanted to reduce the number of bus routes",
      "Because buses in the city often arrived late",
      "Because the city had removed all of its bus schedules",
      "Because many elderly residents had difficulty reading the schedules on small signs",
    ],
    answer: "D",
    explanation:
      "Ответ в первом предложении: пожилые жители с трудом читали расписание на маленьких табличках. Это D. Сокращение маршрутов (A), опоздания (B) и удаление расписаний (C) не упоминаются.",
  }),
  mcq({
    id: "rw-central-idea-024",
    skill: "central-idea",
    difficulty: "medium",
    passage:
      "Many people picture glaciers as frozen and still, but glaciers are constantly moving. Pulled by their own enormous weight, they slide slowly downhill, sometimes only a few centimeters a day. As they move, they grind against the rock beneath them, carving valleys and carrying boulders many kilometers from where they started.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Glaciers melt faster than most people realize.",
      "Although they may appear motionless, glaciers move and reshape the land beneath them.",
      "Boulders are the main cause of glacier movement.",
      "Glaciers move only during the warmest months of the year.",
    ],
    answer: "B",
    explanation:
      "Текст опровергает образ неподвижного ледника: он движется и при этом прорезает долины и переносит валуны. Это B. О таянии (A) речи нет, ледник движется под собственным весом, а не из-за валунов (C), о сезонах (D) ничего не сказано.",
  }),
  mcq({
    id: "rw-central-idea-025",
    skill: "central-idea",
    difficulty: "medium",
    passage:
      "In the 1800s, many textile factories in Britain employed children as young as eight, who often worked more than twelve hours a day. Reformers collected testimony from these children and published it in newspapers and government reports. The public outcry that followed helped pass laws that limited working hours for children and required factories to provide some schooling.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Factories in Britain stopped producing textiles in the 1800s.",
      "Children preferred factory work to attending school.",
      "Reformers opposed laws that limited children's working hours.",
      "Reformers publicized the harsh conditions of child workers, which helped bring about new laws protecting them.",
    ],
    answer: "D",
    explanation:
      "Реформаторы собрали свидетельства детей и опубликовали их, это вызвало возмущение и помогло принять законы. Это D. Фабрики продолжали работать (A), о предпочтениях детей (B) не сказано, реформаторы законы поддерживали (C).",
  }),
  mcq({
    id: "rw-central-idea-026",
    skill: "central-idea",
    difficulty: "medium",
    passage: [
      {
        intro: "The following text is from a short story. Timur is learning to play the dombra from an old musician.",
        text: "The old man made Timur play the same short melody every day for a month. Timur grew bored and then angry; he wanted to learn real songs. Only when he finally heard his teacher play that melody at a wedding—slowly, then quickly, with a hundred small changes—did he understand that the simple tune contained every song he hoped to learn.",
      },
    ],
    prompt: PROMPTS.mainIdea,
    choices: [
      "Timur decides to stop studying music after a month of practice.",
      "Timur's teacher is a famous performer who rarely plays at weddings.",
      "Timur comes to see that the simple exercise he resented was the foundation of real musical skill.",
      "Timur learns many new songs during his first month of lessons.",
    ],
    answer: "C",
    explanation:
      "Тимур злился на одну и ту же мелодию, но, услышав, как учитель играет её с сотней вариаций, понял, что в ней — все песни. Это C. Он не бросает учёбу (A), о славе учителя (B) ничего нет, новых песен он не учил (D).",
  }),
  mcq({
    id: "rw-central-idea-027",
    skill: "central-idea",
    difficulty: "hard",
    passage:
      "It is often said that ancient sailors believed the Earth was flat and feared sailing off its edge. Historian Sofia Lindgren argues that this story is largely a modern invention. Educated people in many ancient societies, she notes, knew the Earth was round: Greek scholars even estimated its size with surprising accuracy. Sailors' real fears, according to Lindgren, were far more practical—running out of fresh water, losing their way, or being caught in storms far from land.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Lindgren argues that the popular story about ancient sailors' fears is mistaken, since their concerns were practical rather than based on a belief in a flat Earth.",
      "Lindgren argues that Greek scholars were the only ancient people who knew the Earth was round.",
      "Lindgren argues that ancient sailors were not afraid of anything at sea.",
      "Lindgren argues that ancient estimates of the Earth's size were highly inaccurate.",
    ],
    answer: "A",
    explanation:
      "Линдгрен считает историю о «плоской Земле» современной выдумкой: моряки боялись практических вещей — нехватки воды, потери курса, штормов. Это A. B — ловушка: греки приведены как пример, а не как единственные. C противоречит перечню страхов, D — наоборот: оценки были «with surprising accuracy».",
  }),
  mcq({
    id: "rw-central-idea-028",
    skill: "central-idea",
    difficulty: "hard",
    passage:
      "Researchers studying city trees have long focused on how many trees a neighborhood has. Ecologist Nurlan Abdrakhmanov argues that the number alone can be misleading. In his survey of one city, two neighborhoods had nearly identical numbers of trees, but in one the trees were mostly young and small, while in the other they were large and decades old. The older trees, he found, provided roughly four times as much shade and removed far more pollution from the air.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Abdrakhmanov argues that cities should stop planting young trees.",
      "Abdrakhmanov argues that the size and age of trees, not just their number, determine how much benefit they provide.",
      "Abdrakhmanov argues that neighborhoods with more trees always have cleaner air.",
      "Abdrakhmanov argues that shade is the only important benefit of city trees.",
    ],
    answer: "B",
    explanation:
      "При одинаковом числе деревьев старые и крупные дают вчетверо больше тени и сильнее очищают воздух — важны размер и возраст, а не только количество. Это B. A — ловушка: он не говорит, что молодые деревья не нужны. C противоречит его примеру, D — он называет и очистку воздуха.",
  }),
  mcq({
    id: "rw-central-idea-029",
    skill: "central-idea",
    difficulty: "hard",
    passage: [
      {
        intro: "The following text is from an essay about letter writing.",
        text: "We tend to think that faster communication must also be better communication. Yet a letter that takes two weeks to arrive demands something that a quick message does not: the writer must imagine the reader's world as it will be when the letter is opened, not as it is now. In that act of imagination, I suspect, lies much of what made old letters so thoughtful.",
      },
    ],
    prompt: PROMPTS.mainIdea,
    choices: [
      "The author argues that quick messages are always careless and should be avoided.",
      "The author explains how long letters took to travel in earlier centuries.",
      "The author describes a letter that arrived two weeks after it was sent.",
      "The author suggests that the slowness of letters encouraged a kind of thoughtfulness that faster messages may not require.",
    ],
    answer: "D",
    explanation:
      "Автор спорит с мыслью «быстрее — значит лучше»: медленное письмо заставляет представить мир читателя в будущем, и в этом, по его мнению, источник вдумчивости. Это D. A — ловушка: автор не призывает отказаться от быстрых сообщений и говорит осторожно («I suspect»). Сроки доставки (B) — лишь деталь, конкретного письма (C) в тексте нет.",
  }),
  mcq({
    id: "rw-central-idea-030",
    skill: "central-idea",
    difficulty: "hard",
    passage:
      "When a species disappears from an ecosystem, scientists often expect other species that ate the same food to increase. Ecologist Gaukhar Sultanova found a more complicated result on islands where a large lizard had vanished. Insect-eating birds did become more common at first, but within a few years spiders—which the lizard had also eaten—multiplied so quickly that they competed with the birds for insects, and bird numbers fell back to their earlier levels.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Sultanova found that the loss of a species can set off a chain of effects that cancels out an expected change.",
      "Sultanova found that birds and spiders never compete for the same food.",
      "Sultanova found that the large lizard disappeared because spiders became too common.",
      "Sultanova found that insect-eating birds permanently increased after the lizard vanished.",
    ],
    answer: "A",
    explanation:
      "Ожидали: ящерица исчезла — птиц станет больше. Сначала так и было, но пауки (которых ящерица тоже ела) размножились, стали конкурировать с птицами, и птиц стало столько же, сколько раньше. Цепочка эффектов отменила ожидаемое изменение — A. B противоречит тексту, C путает причину и следствие, D — рост был временным.",
  }),

  // ───────────── Command of Evidence: Textual
  mcq({
    id: "rw-evidence-text-021",
    skill: "evidence-text",
    difficulty: "easy",
    passage: "A librarian claims that offering free coding workshops has increased the number of teenagers who visit the library.",
    prompt: "Which finding, if true, would most directly support the librarian's claim?",
    choices: [
      "The coding workshops are taught by volunteers from a local university.",
      "Teenage visits to the library rose sharply in the months after the workshops began, and many new visitors said they came for the workshops.",
      "The library has more computers than any other building in town.",
      "Most adults who visit the library come to borrow novels.",
    ],
    answer: "B",
    explanation:
      "Утверждение: мастер-классы → больше подростков. B показывает рост посещений после запуска и то, что новички пришли именно ради мастер-классов. A, C и D не говорят о числе подростков.",
  }),
  mcq({
    id: "rw-evidence-text-022",
    skill: "evidence-text",
    difficulty: "easy",
    passage: "A farmer claims that bees from her hives help increase the amount of fruit produced by a nearby apple orchard.",
    prompt: "Which finding, if true, would most directly support the farmer's claim?",
    choices: [
      "The farmer sells honey at a market in town.",
      "Apple trees bloom in early spring.",
      "The orchard owner prefers red apples to green apples.",
      "In years when the farmer's hives were placed near the orchard, the orchard produced more apples than in years when the hives were elsewhere.",
    ],
    answer: "D",
    explanation:
      "Нужно сравнение урожая с ульями рядом и без них. D даёт именно это. Продажа мёда (A), время цветения (B) и любимый сорт хозяина сада (C) не связаны с урожаем.",
  }),
  mcq({
    id: "rw-evidence-text-023",
    skill: "evidence-text",
    difficulty: "easy",
    passage: "A historian claims that the town's annual autumn fair began as a market where farmers sold their harvest.",
    prompt: "Which finding, if true, would most directly support the historian's claim?",
    choices: [
      "Records from the fair's earliest years list mostly stalls selling grain, vegetables, and livestock.",
      "Today, the fair includes concerts and a parade.",
      "The fair is held in the town's central square.",
      "Thousands of visitors attend the fair each year.",
    ],
    answer: "A",
    explanation:
      "Если в первые годы на ярмарке продавали в основном зерно, овощи и скот, она начиналась как рынок урожая — A. Сегодняшняя программа (B), место (C) и число гостей (D) ничего не говорят о происхождении.",
  }),
  mcq({
    id: "rw-evidence-text-024",
    skill: "evidence-text",
    difficulty: "medium",
    passage: "Marine scientist Elif Demir claims that dolphins in a certain bay use unique whistles to identify one another, much as people use names.",
    prompt: "Which finding, if true, would most directly support Demir's claim?",
    choices: [
      "Dolphins in the bay whistle more often during the day than at night.",
      "Dolphins in the bay can swim at speeds of more than 30 kilometers per hour.",
      "When researchers played a recording of one dolphin's whistle, that dolphin responded far more often than other dolphins did.",
      "Dolphins in the bay usually travel in groups of five to ten.",
    ],
    answer: "C",
    explanation:
      "Если свисток — «имя», то на запись своего свиста должен откликаться именно его владелец. C это показывает. Время свиста (A), скорость (B) и размер групп (D) к «именам» не относятся.",
  }),
  mcq({
    id: "rw-evidence-text-025",
    skill: "evidence-text",
    difficulty: "medium",
    passage: "Urban planner Samat Zhunusov claims that adding benches along a city's main street encourages older residents to walk more often.",
    prompt: "Which finding, if true, would most directly weaken Zhunusov's claim?",
    choices: [
      "Older residents who were surveyed said that they enjoy sitting outdoors.",
      "After benches were added, the number of older residents walking on the main street stayed the same, though younger residents used the benches often.",
      "The benches were made from recycled wood.",
      "Older residents in the city walk more often in summer than in winter.",
    ],
    answer: "B",
    explanation:
      "Чтобы ослабить «скамейки → пожилые больше гуляют», нужен факт, что пожилых не прибавилось. B показывает именно это. A скорее поддерживает идею, C и D не связаны со скамейками.",
  }),
  mcq({
    id: "rw-evidence-text-026",
    skill: "evidence-text",
    difficulty: "medium",
    passage:
      "In the novel The Salt Road, the narrator, Erzhan, often appears confident to others while privately doubting himself.",
    prompt: "Which quotation from the novel most effectively illustrates this claim?",
    choices: [
      "\"The caravan left at dawn, and the camels moved slowly under their loads.\"",
      "\"My father had crossed this desert twelve times before I was born.\"",
      "\"I told the traders the route was safe, and my voice did not shake; only later, alone by the fire, did I wonder whether I had lied.\"",
      "\"The traders argued for an hour about the price of salt.\"",
    ],
    answer: "C",
    explanation:
      "Нужны обе стороны: уверенность при других и сомнения наедине. В C он твёрдо говорит торговцам, а потом у костра сомневается. A и D описывают караван и спор, B — отца.",
  }),
  mcq({
    id: "rw-evidence-text-027",
    skill: "evidence-text",
    difficulty: "hard",
    passage:
      "Researchers found that hospital patients whose rooms had a window view of trees recovered from surgery slightly faster than patients whose windows faced a brick wall. Psychologist Lars Engel hypothesizes that the faster recovery resulted from the view itself rather than from other differences between the rooms.",
    prompt: "Which finding, if true, would most directly support Engel's hypothesis?",
    choices: [
      "Patients in rooms with tree views were, on average, younger than patients in rooms facing the brick wall.",
      "Rooms with tree views received more sunlight than rooms facing the brick wall.",
      "Patients who faced the brick wall received more visitors than patients with tree views.",
      "The rooms with tree views and the rooms facing the brick wall were identical in size, lighting, noise level, and nursing staff.",
    ],
    answer: "D",
    explanation:
      "Гипотеза: дело в виде из окна, а не в других различиях. Её поддерживает факт, что все остальные условия одинаковы — D. A и B, наоборот, предлагают другие объяснения (возраст, свет) и ослабляют гипотезу. C тоже указывает на различие между группами, а не на вид.",
  }),
  mcq({
    id: "rw-evidence-text-028",
    skill: "evidence-text",
    difficulty: "hard",
    passage:
      "In the poem \"Night Train,\" the speaker describes a journey that is physically uncomfortable but that fills her with a sense of possibility.",
    prompt: "Which quotation from the poem most effectively illustrates this claim?",
    choices: [
      "\"The wooden bench is hard, the window cold against my cheek— / and still each dark town passing seems a door I might walk through.\"",
      "\"The conductor calls the stations in a tired voice,\"",
      "\"My suitcase holds two dresses and a book,\"",
      "\"The tracks run east beside the frozen river,\"",
    ],
    answer: "A",
    explanation:
      "Нужно и неудобство, и ощущение возможностей. В A жёсткая скамья и холодное окно (неудобство), а каждый город — «дверь, в которую можно войти» (возможность). B, C и D описывают поездку без этого чувства.",
  }),
  mcq({
    id: "rw-evidence-text-029",
    skill: "evidence-text",
    difficulty: "hard",
    passage:
      "Some historians argue that a medieval trading town declined because a new road drew merchants away. Historian Petra Novak instead claims that the town declined mainly because its harbor slowly filled with silt, making it impossible for large ships to dock.",
    prompt: "Which finding, if true, would most directly support Novak's claim over the other historians' explanation?",
    choices: [
      "The new road was completed several decades after the town's population had already fallen sharply, but soon after silt was recorded blocking the harbor.",
      "Merchants in the region often traveled by both road and sea.",
      "The town had a market square where traders sold cloth and spices.",
      "Several towns in the region declined during the same century.",
    ],
    answer: "A",
    explanation:
      "Чтобы предпочесть версию Новак, нужен факт, который отделяет одну причину от другой. Если дорогу построили через десятилетия после упадка, она не могла его вызвать, а заиливание гавани совпало по времени — A. B и C нейтральны. D ничего не говорит о причине упадка именно этого города.",
  }),
  mcq({
    id: "rw-evidence-text-030",
    skill: "evidence-text",
    difficulty: "hard",
    passage:
      "Biologist Arailym Zhakupova studied a species of desert beetle that stands on sand dunes on foggy mornings with its back tilted into the wind. She claims that the beetle collects drinking water from the fog using its back.",
    prompt: "Which finding, if true, would most directly support Zhakupova's claim?",
    choices: [
      "The beetle is most active in the cool hours of the morning.",
      "The beetle's back has a pattern of bumps that are darker than the rest of its body.",
      "Droplets were observed forming on the beetle's back and rolling down toward its mouth, after which the beetle's body weight increased.",
      "Other insects in the desert avoid areas where fog is common.",
    ],
    answer: "C",
    explanation:
      "Утверждение — жук собирает воду из тумана спиной. C показывает весь механизм: капли образуются на спине, стекают ко рту, а масса жука растёт (он пьёт). A — время активности, B — описание спины без доказательства сбора воды, D — о других насекомых.",
  }),

  // ───────────── Command of Evidence: Quantitative
  mcq({
    id: "rw-evidence-data-021",
    skill: "evidence-data",
    difficulty: "easy",
    passage: "A park ranger claims that the number of visitors to the national park increased every year from 2021 to 2024.",
    table: {
      title: "Annual Visitors to the National Park",
      headers: ["Year", "Visitors"],
      rows: [
        ["2021", "84,000"],
        ["2022", "97,000"],
        ["2023", "112,000"],
        ["2024", "126,000"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "The park had 126,000 visitors in 2024.",
      "The park had more visitors in 2023 than in 2021.",
      "The park had 84,000 visitors in 2021.",
      "The number of visitors rose from 84,000 in 2021 to 97,000 in 2022, 112,000 in 2023, and 126,000 in 2024.",
    ],
    answer: "D",
    explanation:
      "«Росло каждый год» — нужно показать рост год за годом. Только D перечисляет все четыре года по возрастанию. A и C — одно число, B сравнивает два года через один и не доказывает рост каждый год.",
  }),
  mcq({
    id: "rw-evidence-data-022",
    skill: "evidence-data",
    difficulty: "easy",
    passage: "A student claims that, of the four crops a farm grew, wheat covered the largest area.",
    table: {
      title: "Area Planted by Crop",
      headers: ["Crop", "Area (hectares)"],
      rows: [
        ["Barley", "35"],
        ["Wheat", "60"],
        ["Sunflowers", "42"],
        ["Potatoes", "18"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "Potatoes covered the smallest area, at 18 hectares.",
      "Wheat covered 60 hectares, more than barley (35), sunflowers (42), or potatoes (18).",
      "Sunflowers covered more area than barley.",
      "Barley covered 35 hectares.",
    ],
    answer: "B",
    explanation:
      "Нужно сравнить пшеницу со всеми культурами: 60 больше 35, 42 и 18 — это B. Остальные варианты пшеницу не упоминают.",
  }),
  mcq({
    id: "rw-evidence-data-023",
    skill: "evidence-data",
    difficulty: "easy",
    passage: "A coach claims that her team scored more goals in away games than in home games during the season.",
    table: {
      title: "Goals Scored During the Season",
      headers: ["Type of game", "Number of games", "Total goals"],
      rows: [
        ["Home", "10", "14"],
        ["Away", "10", "22"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "The team played 10 home games during the season.",
      "The team played the same number of home and away games.",
      "The team scored 22 goals in 10 away games but only 14 goals in 10 home games.",
      "The team scored 14 goals in home games.",
    ],
    answer: "C",
    explanation:
      "Нужно сравнить голы на выезде и дома: 22 > 14 при одинаковом числе игр — C. A и B только про количество игр, D — одна половина сравнения.",
  }),
  mcq({
    id: "rw-evidence-data-024",
    skill: "evidence-data",
    difficulty: "medium",
    passage:
      "A researcher compared how long batteries of different types lasted in a flashlight. She claims that lithium batteries lasted more than twice as long as standard batteries.",
    table: {
      title: "Battery Life in a Flashlight",
      headers: ["Battery type", "Average hours of use"],
      rows: [
        ["Standard", "9"],
        ["Rechargeable", "14"],
        ["Lithium", "21"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "Lithium batteries lasted an average of 21 hours, compared with 9 hours for standard batteries.",
      "Rechargeable batteries lasted longer than standard batteries.",
      "Lithium batteries lasted 7 hours longer than rechargeable batteries.",
      "Standard batteries lasted an average of 9 hours.",
    ],
    answer: "A",
    explanation:
      "«Более чем вдвое дольше стандартных» — нужно сравнить литиевые со стандартными: 21 > 2 × 9 = 18. Это A. B и C сравнивают с аккумуляторами, D — одно число.",
  }),
  mcq({
    id: "rw-evidence-data-025",
    skill: "evidence-data",
    difficulty: "medium",
    passage:
      "A school surveyed students about how they spend their free time. A teacher claims that students in grade 11 spend more time on sports than on video games, unlike students in grade 8.",
    table: {
      title: "Average Weekly Hours of Free-Time Activities",
      headers: ["Grade", "Sports", "Video games", "Reading"],
      rows: [
        ["8", "4", "7", "3"],
        ["11", "6", "5", "2"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "Grade 11 students spend 2 hours per week reading, less than grade 8 students.",
      "Grade 11 students spend 6 hours per week on sports and 5 on video games, while grade 8 students spend 4 hours on sports and 7 on video games.",
      "Grade 8 students spend 7 hours per week on video games.",
      "Grade 11 students spend more time on sports than grade 8 students do.",
    ],
    answer: "B",
    explanation:
      "Утверждение сравнивает спорт и игры внутри каждого класса: в 11-м спорт больше (6 > 5), в 8-м — наоборот (4 < 7). B даёт все четыре числа. A — про чтение, C — только 8-й класс. D сравнивает классы по спорту, но не показывает соотношение спорта и игр.",
  }),
  mcq({
    id: "rw-evidence-data-026",
    skill: "evidence-data",
    difficulty: "medium",
    passage:
      "Researchers measured how much of the sunlight reaching a surface was reflected back. A city official claims that painting a dark asphalt surface white would make it reflect several times as much sunlight.",
    table: {
      title: "Share of Sunlight Reflected by Surfaces",
      headers: ["Surface", "Sunlight reflected"],
      rows: [
        ["Fresh asphalt", "5%"],
        ["Old asphalt", "12%"],
        ["Concrete", "35%"],
        ["White-painted asphalt", "65%"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "Concrete reflects more sunlight than old asphalt.",
      "Old asphalt reflects 12% of sunlight, more than fresh asphalt.",
      "Concrete reflects 35% of sunlight.",
      "White-painted asphalt reflects 65% of sunlight, compared with only 5% for fresh asphalt and 12% for old asphalt.",
    ],
    answer: "D",
    explanation:
      "Нужно сравнить белую краску с тёмным асфальтом: 65% против 5% и 12% — в разы больше. Это D. A и C — про бетон, B сравнивает старый и новый асфальт, без краски.",
  }),
  mcq({
    id: "rw-evidence-data-027",
    skill: "evidence-data",
    difficulty: "hard",
    passage:
      "A team studied two methods of teaching swimming to children. The team concluded that method Y is more effective for children who start out afraid of water, even though method X works slightly better for children who are not afraid.",
    table: {
      title: "Children Able to Swim 25 Meters After Ten Lessons",
      headers: ["Group", "Method X", "Method Y"],
      rows: [
        ["Children afraid of water at start", "38%", "61%"],
        ["Children not afraid of water at start", "84%", "79%"],
      ],
    },
    prompt: "Which choice most effectively uses data from the table to support the team's conclusion?",
    choices: [
      "Among children afraid of water, 61% learned to swim 25 meters with method Y, compared with 38% with method X, while among children who were not afraid, method X's 84% slightly exceeded method Y's 79%.",
      "Among children who were not afraid of water, 84% learned to swim 25 meters with method X.",
      "Children who were not afraid of water learned to swim more often than children who were afraid, regardless of method.",
      "Method Y helped 61% of children who were afraid of water learn to swim 25 meters.",
    ],
    answer: "A",
    explanation:
      "Вывод из двух частей: Y лучше для боящихся воды, X чуть лучше для небоящихся. A подтверждает обе (61% > 38% и 84% > 79%). B — только вторая часть, D — только Y без сравнения с X. C верно по таблице, но не сравнивает методы.",
  }),
  mcq({
    id: "rw-evidence-data-028",
    skill: "evidence-data",
    difficulty: "hard",
    passage:
      "Ecologists counted frogs in ponds with and without fish. They hypothesized that fish reduce frog numbers mainly by eating tadpoles rather than adult frogs. ______",
    table: {
      title: "Average Number of Frogs per Pond",
      headers: ["Pond type", "Tadpoles", "Adult frogs"],
      rows: [
        ["Without fish", "420", "38"],
        ["With fish", "95", "31"],
      ],
    },
    prompt: "Which choice most effectively uses data from the table to complete the text?",
    choices: [
      "Ponds without fish had 38 adult frogs on average, more than ponds with fish.",
      "Ponds with fish had 95 tadpoles on average.",
      "Ponds with fish had far fewer tadpoles than ponds without fish (95 versus 420), while the numbers of adult frogs were much closer (31 versus 38).",
      "Ponds without fish had more tadpoles than adult frogs.",
    ],
    answer: "C",
    explanation:
      "Гипотеза: рыбы бьют прежде всего по головастикам, а не по взрослым. Значит, надо показать большую разницу у головастиков и малую — у взрослых. C даёт оба сравнения: 95 против 420 и 31 против 38. A — только взрослые, B — одно число, D сравнивает внутри одного типа прудов.",
  }),
  mcq({
    id: "rw-evidence-data-029",
    skill: "evidence-data",
    difficulty: "hard",
    passage:
      "An economist studied online sales at a bookstore. She claims that free shipping increased the number of orders but reduced the average amount spent per order.",
    table: {
      title: "Bookstore Online Sales per Month",
      headers: ["Period", "Number of orders", "Average order value ($)", "Total sales ($)"],
      rows: [
        ["Before free shipping", "1,200", "38", "45,600"],
        ["After free shipping", "1,900", "29", "55,100"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "After free shipping was introduced, total monthly sales rose from $45,600 to $55,100.",
      "Before free shipping, the bookstore received 1,200 orders per month.",
      "After free shipping, the average order value was $29.",
      "After free shipping was introduced, monthly orders rose from 1,200 to 1,900, while the average order value fell from $38 to $29.",
    ],
    answer: "D",
    explanation:
      "В утверждении две части: заказов больше, средний чек меньше. D показывает обе: 1 200 → 1 900 и $38 → $29. A — ловушка: рост общей выручки верен, но о нём утверждение не говорит. B и C — по одному числу.",
  }),
  mcq({
    id: "rw-evidence-data-030",
    skill: "evidence-data",
    difficulty: "hard",
    passage:
      "Researchers tested how well people remembered a list of words after different kinds of breaks. They claim that a short nap improved memory more than either quiet rest or watching a video, and that watching a video was the least helpful.",
    table: {
      title: "Words Recalled After a 20-Minute Break (out of 30)",
      headers: ["Type of break", "Average words recalled"],
      rows: [
        ["Short nap", "21"],
        ["Quiet rest", "18"],
        ["Watching a video", "14"],
      ],
    },
    prompt: DATA_PROMPT,
    choices: [
      "Participants who rested quietly recalled 18 words, more than participants who watched a video.",
      "Participants who napped recalled 21 words on average, compared with 18 after quiet rest and only 14 after watching a video.",
      "Participants who napped recalled 21 of 30 words, or 70% of the list.",
      "Participants who watched a video recalled fewer than half of the 30 words.",
    ],
    answer: "B",
    explanation:
      "Утверждение ранжирует все три перерыва: сон > тихий отдых > видео. Только B даёт полный порядок: 21 > 18 > 14. A не упоминает сон, C — только сон без сравнения, D — только видео.",
  }),

  // ───────────── Inferences
  mcq({
    id: "rw-inference-021",
    skill: "inference",
    difficulty: "easy",
    passage:
      "A coffee shop owner noticed that sales of hot drinks rise sharply on cold days, while sales of iced drinks rise on hot days. Next week, the weather forecast predicts unusually cold temperatures every day. The owner should therefore expect ______",
    prompt: PROMPTS.logical,
    choices: [
      "to sell more hot drinks than usual next week.",
      "to sell more iced drinks than usual next week.",
      "to close the shop for the week.",
      "that customers will stop buying drinks entirely.",
    ],
    answer: "A",
    explanation:
      "В холод продажи горячих напитков растут, а неделя обещает быть холодной — значит, горячих продадут больше: A. B — для жары, C и D не следуют из текста.",
  }),
  mcq({
    id: "rw-inference-022",
    skill: "inference",
    difficulty: "easy",
    passage:
      "Some plants in the Arctic have dark-colored leaves. Dark colors absorb more sunlight than light colors do, and absorbed sunlight turns into heat. In the cold Arctic climate, dark leaves therefore likely help these plants ______",
    prompt: PROMPTS.logical,
    choices: [
      "avoid being eaten by animals.",
      "stay cooler during the summer.",
      "stay warmer than plants with lighter leaves.",
      "grow without any sunlight.",
    ],
    answer: "C",
    explanation:
      "Тёмные листья поглощают больше света, свет превращается в тепло — в холоде это помогает растению согреться: C. B — наоборот, о животных (A) речи нет, D противоречит тексту: растениям нужен свет.",
  }),
  mcq({
    id: "rw-inference-023",
    skill: "inference",
    difficulty: "easy",
    passage:
      "A school started offering free breakfast to all students. In the months that followed, fewer students visited the school nurse in the morning complaining of headaches or feeling dizzy. The school nurse suspects that ______",
    prompt: PROMPTS.logical,
    choices: [
      "students had been visiting the nurse to avoid their classes.",
      "some of the earlier morning complaints were caused by students not having eaten.",
      "the nurse's office had moved to a different part of the building.",
      "headaches are more common in the afternoon than in the morning.",
    ],
    answer: "B",
    explanation:
      "После бесплатного завтрака жалоб на головную боль и головокружение утром стало меньше — логично, что часть жалоб была от голода: B. A, C и D ничем в тексте не подкреплены.",
  }),
  mcq({
    id: "rw-inference-024",
    skill: "inference",
    difficulty: "medium",
    passage:
      "Archaeologists found tools made of a rare type of black volcanic glass at a site far from any volcano. The nearest source of this glass is a mountain about 400 kilometers away, and there is no evidence that the people at the site ever traveled that far. These findings suggest that ______",
    prompt: PROMPTS.logical,
    choices: [
      "the glass formed naturally near the site.",
      "the people at the site made the glass themselves.",
      "the tools were made by people who lived near the volcano and never left it.",
      "the glass likely reached the site through trade with other groups.",
    ],
    answer: "D",
    explanation:
      "Стекло издалека, а сами жители туда не ходили — значит, стекло попало к ним от других людей, скорее всего через обмен: D. A противоречит «far from any volcano», B — это природное вулканическое стекло, C не объясняет, как орудия оказались на стоянке.",
  }),
  mcq({
    id: "rw-inference-025",
    skill: "inference",
    difficulty: "medium",
    passage:
      "A city added a new express bus that stops only at major stations. Riders who used the express bus reached downtown about ten minutes faster than riders on the regular bus. However, the number of people riding the regular bus barely changed, because most of its riders lived near stops that the express bus skips. This suggests that the express bus ______",
    prompt: PROMPTS.logical,
    choices: [
      "replaced the regular bus for most of its former riders.",
      "was slower than the regular bus for most trips.",
      "served mainly riders who live near the major stations rather than drawing many riders away from the regular bus.",
      "caused the regular bus to stop running.",
    ],
    answer: "C",
    explanation:
      "Пассажиров обычного автобуса почти не убавилось, потому что они живут у остановок, которые экспресс пропускает. Значит, экспресс возит в основном тех, кто живёт у крупных станций, а не переманил пассажиров обычного — C. A противоречит тексту, B — экспресс быстрее, D не сказано.",
  }),
  mcq({
    id: "rw-inference-026",
    skill: "inference",
    difficulty: "medium",
    passage:
      "In a study of songbirds, researchers found that young males learn their songs by listening to older males nearby. Birds raised in a laboratory where they could hear no adult songs produced simple, unusual songs unlike those of wild birds. If a young male were raised hearing only recordings of a different species, the researchers would most likely expect it to ______",
    prompt: PROMPTS.logical,
    choices: [
      "sing a song that partly resembles the other species' song.",
      "sing exactly like wild males of its own species.",
      "never sing at all.",
      "sing more loudly than wild males of its own species.",
    ],
    answer: "A",
    explanation:
      "Молодые самцы учатся песне, слушая взрослых. Если слышать только чужой вид, то и учиться будут у него — песня будет частично на него похожа: A. B противоречит опыту (без своего вида песня другая), C — птицы без образца всё же пели, громкость (D) не обсуждается.",
  }),
  mcq({
    id: "rw-inference-027",
    skill: "inference",
    difficulty: "hard",
    passage:
      "A medicine is tested by giving it to one group of patients and a sugar pill to another group, without telling patients which they received. In one trial, patients in both groups reported that their headaches improved by about the same amount. Researcher Olivia Brandt concluded that in this trial, the improvement ______",
    prompt: PROMPTS.logical,
    choices: [
      "proves that the medicine is more effective than the sugar pill.",
      "shows that the sugar pill causes headaches.",
      "means that patients knew which pill they had received.",
      "cannot be attributed to the medicine itself, since patients who did not receive it improved just as much.",
    ],
    answer: "D",
    explanation:
      "Обе группы улучшились одинаково, хотя одна получала пустышку. Значит, улучшение нельзя приписать самому лекарству — D. A противоречит данным, B абсурдно (головная боль уменьшилась), C противоречит условию: пациентам не говорили, что они получили.",
  }),
  mcq({
    id: "rw-inference-028",
    skill: "inference",
    difficulty: "hard",
    passage:
      "Tree rings are usually wider in years with plenty of rain and narrower in dry years. In a forest in Kazakhstan, researchers found a sequence of very narrow rings in trees of many species, all from the same decade in the 1700s. Old travelers' accounts from the region do not mention that decade at all. Even without written records, then, the researchers can reasonably conclude that ______",
    prompt: PROMPTS.logical,
    choices: [
      "the region likely experienced a long period of dry weather during that decade.",
      "the travelers who wrote the accounts never visited the region.",
      "the trees in the forest were planted during that decade.",
      "rainfall in the region has increased every decade since the 1700s.",
    ],
    answer: "A",
    explanation:
      "Узкие кольца — признак засухи, и они у деревьев многих видов в одно и то же десятилетие. Значит, тогда, скорее всего, была долгая засуха — A. B — ловушка: молчание источников не доказывает, что путешественники там не были. Деревья не могли быть посажены (C) в десятилетие, кольца которого уже есть в стволе, а рост осадков каждое десятилетие (D) из текста не следует.",
  }),
  mcq({
    id: "rw-inference-029",
    skill: "inference",
    difficulty: "hard",
    passage:
      "A company offered employees the option to work from home two days a week. Among employees who chose the option, productivity rose by 8%. Manager Kenji Watanabe cautions, however, that employees were allowed to decide for themselves, and those who chose to work from home were mostly experienced workers who already had high productivity ratings. Watanabe's caution suggests that ______",
    prompt: PROMPTS.logical,
    choices: [
      "working from home lowers the productivity of experienced workers.",
      "the rise in productivity might not occur if less experienced employees worked from home.",
      "the company should require all employees to work from home.",
      "productivity ratings at the company are always inaccurate.",
    ],
    answer: "B",
    explanation:
      "Работать из дома выбрали опытные и и без того продуктивные сотрудники — рост может быть связан с ними, а не с самим форматом. Значит, у менее опытных такой рост может и не случиться: B. A противоречит данным (рост, а не падение), C — вывод противоположен осторожности Ватанабэ, D слишком общее.",
  }),
  mcq({
    id: "rw-inference-030",
    skill: "inference",
    difficulty: "hard",
    passage:
      "In many species of fish, males guard eggs until they hatch. Biologist Ainur Kassymova observed that in one such species, females strongly prefer to lay their eggs in nests that already contain eggs. She also found that males guarding nests with many eggs were less likely to abandon them. Kassymova reasoned that a female choosing a nest with eggs already in it may benefit because ______",
    prompt: PROMPTS.logical,
    choices: [
      "her eggs will hatch faster than eggs in empty nests.",
      "the male guarding such a nest is more likely to stay and protect her eggs as well.",
      "males prefer to guard nests with no eggs in them.",
      "eggs in crowded nests do not need to be guarded at all.",
    ],
    answer: "B",
    explanation:
      "Самцы реже бросают гнёзда, где много икры. Значит, отложив икру в такое гнездо, самка повышает шанс, что самец останется охранять и её икру. Это B. Скорость вылупления (A) не обсуждается, C противоречит наблюдению, D — охрана нужна всей икре.",
  }),
];

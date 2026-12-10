import "server-only";
import { mcq, PROMPTS } from "@/lib/course/build";
import type { Question } from "@/lib/sat/types";

const SYNTH = (goal: string) =>
  `The student wants to ${goal}. Which choice most effectively uses relevant information from the notes to accomplish this goal?`;

/**
 * Партия 7: Standard English Conventions и Expression of Ideas — границы предложений, формы слов,
 * переходы, синтез заметок (по 9 задач; лёгких и средних больше — их не хватало в прошлых партиях).
 */
export const RW_SET_7: Question[] = [
  // ───────────── Boundaries
  mcq({
    id: "rw-boundaries-012",
    skill: "boundaries",
    difficulty: "easy",
    passage:
      "The giant sequoia can live for more than three thousand ______ some trees standing today were already old when the first cities in Europe were built.",
    prompt: PROMPTS.conventions,
    choices: ["years,", "years", "years;", "years, which"],
    answer: "C",
    explanation:
      "До и после пропуска — два полных предложения без союза. Их соединяет точка с запятой (C). Одна запятая — comma splice (A), без знака — run-on (B), «which» делает вторую часть неграмматичной (D).",
  }),
  mcq({
    id: "rw-boundaries-013",
    skill: "boundaries",
    difficulty: "easy",
    passage:
      "The novelist's latest book, a collection of short stories set in ______ was published in March and quickly became a bestseller.",
    prompt: PROMPTS.conventions,
    choices: ["Almaty;", "Almaty:", "Almaty—", "Almaty,"],
    answer: "D",
    explanation:
      "Уточнение «a collection of short stories set in Almaty» открыто запятой — закрыть его нужно тоже запятой (D). Точка с запятой и двоеточие разрывают подлежащее и сказуемое, тире не парное к запятой.",
  }),
  mcq({
    id: "rw-boundaries-014",
    skill: "boundaries",
    difficulty: "easy",
    passage:
      "Before the race, each runner received a small ______ a map of the course, a water bottle, and a numbered bib.",
    prompt: PROMPTS.conventions,
    choices: ["kit:", "kit;", "kit, which", "kit. A"],
    answer: "A",
    explanation:
      "После полного предложения идёт список того, что было в наборе, — двоеточие (A). Точка с запятой требует после себя полного предложения (B), «which» ломает фразу (C), точка оставляет обрывок без сказуемого (D).",
  }),
  mcq({
    id: "rw-boundaries-015",
    skill: "boundaries",
    difficulty: "easy",
    passage:
      "Engineers tested a model of the new bridge in a wind ______ the model swayed slightly but remained stable even at very high wind speeds.",
    prompt: PROMPTS.conventions,
    choices: ["tunnel,", "tunnel;", "tunnel", "tunnel, it"],
    answer: "B",
    explanation:
      "Два полных предложения без союза соединяет точка с запятой (B). Запятая — comma splice (A), без знака — run-on (C), D добавляет лишнее «it» и тоже даёт comma splice.",
  }),
  mcq({
    id: "rw-boundaries-016",
    skill: "boundaries",
    difficulty: "medium",
    passage:
      "The aye-aye ______ a small lemur found only in Madagascar—uses its long, thin middle finger to tap on tree bark and locate insects hiding inside.",
    prompt: PROMPTS.conventions,
    choices: ["aye-aye,", "aye-aye", "aye-aye;", "aye-aye—"],
    answer: "D",
    explanation:
      "Пояснение «a small lemur found only in Madagascar» закрывается тире, значит, открываться должно тоже тире (D). Знаки вокруг вставки должны быть парными: запятая + тире не годится (A), без знака вставка сливается с подлежащим (B), точка с запятой отрывает подлежащее от сказуемого (C).",
  }),
  mcq({
    id: "rw-boundaries-017",
    skill: "boundaries",
    difficulty: "medium",
    passage:
      "In her research on desert ______ ecologist Amara Osei has found that some species can survive for years without rain by storing water in their thick stems.",
    prompt: PROMPTS.conventions,
    choices: ["plants;", "plants:", "plants,", "plants."],
    answer: "C",
    explanation:
      "«In her research on desert plants» — вводная фраза, а не предложение; после неё ставится запятая (C). Точка с запятой и точка (A, D) оставляют вводную фразу обрывком, двоеточие (B) нужно только после полного предложения.",
  }),
  mcq({
    id: "rw-boundaries-018",
    skill: "boundaries",
    difficulty: "medium",
    passage:
      "The town's first public school opened in ______ until then, children had been taught at home or in small classrooms attached to local churches.",
    prompt: PROMPTS.conventions,
    choices: ["1874;", "1874,", "1874", "1874, which"],
    answer: "A",
    explanation:
      "«Until then, children had been taught…» — самостоятельное предложение, поэтому между частями нужна точка с запятой (A). Запятая — comma splice (B), без знака — run-on (C), «which» не связывается с продолжением (D). Запятая после «until then» лишь отделяет вводные слова и не меняет дела.",
  }),
  mcq({
    id: "rw-boundaries-019",
    skill: "boundaries",
    difficulty: "hard",
    passage:
      "The first trials of the new vaccine produced promising ______ researchers cautioned that larger studies would be needed before it could be approved for general use.",
    prompt: PROMPTS.conventions,
    choices: ["results, however,", "results; however,", "results, however;", "results however,"],
    answer: "B",
    explanation:
      "«However» здесь начинает второе самостоятельное предложение, поэтому перед ним нужна точка с запятой, а после — запятая (B). A — comma splice: «however» не союз и не может соединять предложения запятой. C ставит точку с запятой после «however» и приклеивает его к первой части, что меняет смысл. D — run-on.",
  }),
  mcq({
    id: "rw-boundaries-020",
    skill: "boundaries",
    difficulty: "hard",
    passage:
      "Sculptor Arman Bekov's most famous ______ The Listener, stands in the central square of his hometown, where it was unveiled in 1987.",
    prompt: PROMPTS.conventions,
    choices: ["work", "work—", "work:", "work,"],
    answer: "D",
    explanation:
      "Самая известная работа у скульптора одна, поэтому название «The Listener» — необязательное уточнение, его выделяют с двух сторон. Закрывающий знак — запятая, значит, и открывающий — запятая (D). Без знака (A) уточнение не выделено, тире (B) не парное к запятой, двоеточие (C) нельзя ставить между подлежащим и его уточнением посреди предложения.",
  }),

  // ───────────── Form, Structure, and Sense
  mcq({
    id: "rw-form-012",
    skill: "form",
    difficulty: "easy",
    passage: "The rare maps in the museum's collection ______ drawn more than four hundred years ago by sailors who traveled along the coast.",
    prompt: PROMPTS.conventions,
    choices: ["was", "were", "is", "has been"],
    answer: "B",
    explanation:
      "Подлежащее — maps (множественное число), а «four hundred years ago» требует прошедшего времени: were (B). Was, is и has been — формы единственного числа.",
  }),
  mcq({
    id: "rw-form-013",
    skill: "form",
    difficulty: "easy",
    passage: "By the time the rescue team arrived, the stranded hikers ______ already built a small shelter from branches and leaves.",
    prompt: PROMPTS.conventions,
    choices: ["had", "have", "has", "will have"],
    answer: "A",
    explanation:
      "Хижину построили до того, как пришли спасатели (arrived — прошедшее): нужно предпрошедшее had built (A). Have и has — настоящее время, will have — будущее.",
  }),
  mcq({
    id: "rw-form-014",
    skill: "form",
    difficulty: "easy",
    passage: "Each of the paintings in the exhibit ______ a different season in the artist's home village.",
    prompt: PROMPTS.conventions,
    choices: ["show", "are showing", "have shown", "shows"],
    answer: "D",
    explanation:
      "Подлежащее — each (каждая), это единственное число, хотя рядом стоит «paintings»: shows (D). Show, are showing и have shown — формы множественного числа.",
  }),
  mcq({
    id: "rw-form-015",
    skill: "form",
    difficulty: "medium",
    passage: "When the two scientists published ______ results, other laboratories quickly tried to repeat the experiment.",
    prompt: PROMPTS.conventions,
    choices: ["it's", "its", "their", "they're"],
    answer: "C",
    explanation:
      "Результаты принадлежат двум учёным — нужно притяжательное местоимение множественного числа their (C). Its — единственное число, it's = it is, they're = they are.",
  }),
  mcq({
    id: "rw-form-016",
    skill: "form",
    difficulty: "medium",
    passage:
      "The team of engineers, along with several students from the local university, ______ testing a new kind of flexible solar panel this year.",
    prompt: PROMPTS.conventions,
    choices: ["is", "are", "were", "have been"],
    answer: "A",
    explanation:
      "Подлежащее — team (одна команда), вставка «along with several students» число не меняет. «This year» — настоящее время: is (A). Are, were и have been — формы множественного числа; ловушка в том, что рядом стоят «engineers» и «students».",
  }),
  mcq({
    id: "rw-form-017",
    skill: "form",
    difficulty: "medium",
    passage:
      "Researchers tracked several groups of orangutans in Borneo for a decade. Over that time, the ______ habitats shrank as forests were cleared for farmland.",
    prompt: PROMPTS.conventions,
    choices: ["orangutan's", "orangutans'", "orangutans", "orangutan"],
    answer: "B",
    explanation:
      "Речь о местах обитания многих орангутанов — притяжательный падеж множественного числа: orangutans' (B). Orangutan's — один орангутан, orangutans и orangutan без апострофа не показывают принадлежность.",
  }),
  mcq({
    id: "rw-form-018",
    skill: "form",
    difficulty: "medium",
    passage: "Having ______ the steepest part of the mountain the day before, the climbers were too tired to continue toward the summit.",
    prompt: PROMPTS.conventions,
    choices: ["climb", "climbing", "climbs", "climbed"],
    answer: "D",
    explanation:
      "После «having» нужно третье причастие: having climbed (D) — «поднявшись накануне». Having climb, having climbing и having climbs — неграмматичные сочетания.",
  }),
  mcq({
    id: "rw-form-019",
    skill: "form",
    difficulty: "hard",
    passage:
      "Among the most surprising discoveries at the ancient trading post ______ a set of bronze bells and a carved wooden flute, both made far from the site.",
    prompt: PROMPTS.conventions,
    choices: ["was", "has been", "were", "is"],
    answer: "C",
    explanation:
      "Порядок слов обратный: подлежащее стоит после глагола — «a set of bronze bells and a carved wooden flute». Это два предмета, соединённые «and», значит, множественное число: were (C). Ловушка — «discoveries» и «trading post» рядом с пропуском: это не подлежащее.",
  }),
  mcq({
    id: "rw-form-020",
    skill: "form",
    difficulty: "hard",
    passage: "Neither the coach nor the players ______ sure when the canceled final match will be rescheduled.",
    prompt: PROMPTS.conventions,
    choices: ["are", "is", "was", "has been"],
    answer: "A",
    explanation:
      "С «neither … nor» глагол согласуется с ближайшим подлежащим — players (множественное), а «will be rescheduled» указывает на настоящий момент: are (A). Is, was и has been — формы единственного числа и подошли бы, только если бы последним стоял «the coach».",
  }),

  // ───────────── Transitions
  mcq({
    id: "rw-transitions-012",
    skill: "transitions",
    difficulty: "easy",
    passage:
      "Sea turtles spend almost their entire lives in the ocean. ______ females return to land to lay their eggs, often on the same beaches where they hatched.",
    prompt: PROMPTS.transition,
    choices: ["Therefore,", "Similarly,", "For example,", "However,"],
    answer: "D",
    explanation:
      "Почти всю жизнь в океане — но самки выходят на сушу. Это противопоставление: However (D). Therefore — следствие, Similarly — сходство, For example — пример того же.",
  }),
  mcq({
    id: "rw-transitions-013",
    skill: "transitions",
    difficulty: "easy",
    passage:
      "Last year, the city library began staying open until 10 p.m. on weekends. ______ many more students now use its study rooms on Saturday and Sunday evenings.",
    prompt: PROMPTS.transition,
    choices: ["Nevertheless,", "In contrast,", "As a result,", "For instance,"],
    answer: "C",
    explanation:
      "Библиотека стала работать дольше → студентов вечером стало больше. Это следствие: As a result (C). Nevertheless и In contrast противопоставляют, For instance вводит пример.",
  }),
  mcq({
    id: "rw-transitions-014",
    skill: "transitions",
    difficulty: "easy",
    passage:
      "Many desert animals avoid the extreme heat of midday. ______ the fennec fox hunts at night and spends the hottest hours resting in an underground den.",
    prompt: PROMPTS.transition,
    choices: ["However,", "For example,", "Instead,", "Finally,"],
    answer: "B",
    explanation:
      "Фенек — конкретный пример животного, которое избегает дневной жары: For example (B). However и Instead противопоставили бы его общему правилу, Finally говорит о последнем шаге.",
  }),
  mcq({
    id: "rw-transitions-015",
    skill: "transitions",
    difficulty: "medium",
    passage:
      "The first version of the language-learning app was difficult to navigate, and many users quit within a few minutes. ______ the designers simplified the menus and added clear labels to every button.",
    prompt: PROMPTS.transition,
    choices: ["In response,", "Nonetheless,", "Likewise,", "In other words,"],
    answer: "A",
    explanation:
      "Пользователи бросали приложение → дизайнеры упростили меню. Второе — ответ на проблему: In response (A). Nonetheless противопоставляет, Likewise говорит о сходстве, In other words пересказывает то же самое.",
  }),
  mcq({
    id: "rw-transitions-016",
    skill: "transitions",
    difficulty: "medium",
    passage:
      "Some species of bamboo can grow almost a meter in a single day. ______ many oak trees grow only a few centimeters per year.",
    prompt: PROMPTS.transition,
    choices: ["Thus,", "Similarly,", "By contrast,", "For instance,"],
    answer: "C",
    explanation:
      "Бамбук растёт очень быстро, дуб — очень медленно: противопоставление, By contrast (C). Thus — следствие, Similarly — сходство, For instance — пример того же (а дуб не пример быстрого роста).",
  }),
  mcq({
    id: "rw-transitions-017",
    skill: "transitions",
    difficulty: "medium",
    passage:
      "Researchers expected the new fertilizer to increase crop yields. ______ yields on the test fields turned out to be slightly lower than on fields that received no fertilizer at all.",
    prompt: PROMPTS.transition,
    choices: ["Moreover,", "Consequently,", "Specifically,", "Surprisingly,"],
    answer: "D",
    explanation:
      "Ожидали роста, а урожай оказался ниже — результат противоречит ожиданию: Surprisingly (D). Moreover добавляет к сказанному, Consequently — следствие (ожидание не может быть причиной падения), Specifically уточняет, а не противопоставляет.",
  }),
  mcq({
    id: "rw-transitions-018",
    skill: "transitions",
    difficulty: "medium",
    passage:
      "To make paper by hand, workers first soak plant fibers in water until they become soft. ______ they press the softened fibers into thin sheets and hang the sheets to dry.",
    prompt: PROMPTS.transition,
    choices: ["For example,", "Next,", "In contrast,", "Even so,"],
    answer: "B",
    explanation:
      "Текст описывает шаги процесса: first … затем … — нужен порядок, Next (B). For example вводит пример, In contrast и Even so противопоставляют, а здесь просто следующий шаг.",
  }),
  mcq({
    id: "rw-transitions-019",
    skill: "transitions",
    difficulty: "hard",
    passage:
      "Critics have called the novel's ending abrupt, and the final chapter is indeed only two pages long. ______ the brevity appears to be deliberate: the author's notebooks show that she cut the chapter from twenty pages to two over several drafts.",
    prompt: PROMPTS.transition,
    choices: ["Still,", "Therefore,", "Similarly,", "In fact,"],
    answer: "A",
    explanation:
      "Автор признаёт, что глава короткая («indeed»), но затем возражает критикам: краткость намеренная. Это уступка с последующим возражением — Still (A). Therefore — следствие, Similarly — сходство. In fact усиливает предыдущую мысль, а здесь мысль поворачивает против критиков.",
  }),
  mcq({
    id: "rw-transitions-020",
    skill: "transitions",
    difficulty: "hard",
    passage:
      "Some economists predicted that online shopping would empty city centers of stores. In many cities, the number of shops selling clothing and electronics has indeed declined. ______ the number of cafés, gyms, and hair salons—businesses offering experiences or services that cannot be delivered by mail—has grown.",
    prompt: PROMPTS.transition,
    choices: ["Accordingly,", "For instance,", "At the same time,", "In conclusion,"],
    answer: "C",
    explanation:
      "Одни магазины исчезают, а в то же время другие виды бизнеса растут — два одновременных, противоположно направленных процесса: At the same time (C). Accordingly — следствие (рост кафе не вытекает из закрытия магазинов), For instance — пример того же упадка, In conclusion — вывод, которого здесь нет.",
  }),

  // ───────────── Rhetorical Synthesis
  mcq({
    id: "rw-synthesis-012",
    skill: "synthesis",
    difficulty: "easy",
    notes: [
      "Marisol Vega is a Chilean poet.",
      "Her first collection, Salt and Stone, was published in 2009.",
      "The collection contains forty poems.",
      "Many of the poems describe the coastline of northern Chile.",
      "Salt and Stone won a national poetry prize in 2010.",
    ],
    prompt: SYNTH("describe the subject matter of Salt and Stone"),
    choices: [
      "Many of the poems in Marisol Vega's Salt and Stone describe the coastline of northern Chile.",
      "Marisol Vega's Salt and Stone was published in 2009.",
      "Salt and Stone, by Marisol Vega, contains forty poems.",
      "Marisol Vega's Salt and Stone won a national poetry prize in 2010.",
    ],
    answer: "A",
    explanation: "Цель — о чём сборник. Только A говорит о содержании (побережье северного Чили). Остальные варианты — год, число стихов и премия.",
  }),
  mcq({
    id: "rw-synthesis-013",
    skill: "synthesis",
    difficulty: "easy",
    notes: [
      "The Steppe Hawks are a robotics team from a high school in Karaganda.",
      "The team has twelve members.",
      "They built a robot that sorts recyclable materials.",
      "The robot can sort up to sixty items per minute.",
      "In 2025, the team won first place at a national robotics competition.",
    ],
    prompt: SYNTH("emphasize the team's achievement"),
    choices: [
      "The Steppe Hawks, a robotics team from Karaganda, have twelve members.",
      "In 2025, the Steppe Hawks won first place at a national robotics competition.",
      "The Steppe Hawks built a robot that sorts recyclable materials.",
      "The Steppe Hawks are a high school robotics team.",
    ],
    answer: "B",
    explanation: "Достижение — победа на национальном конкурсе: B. Число участников, описание робота и то, что это школьная команда, — не достижение.",
  }),
  mcq({
    id: "rw-synthesis-014",
    skill: "synthesis",
    difficulty: "easy",
    notes: [
      "Ingrid Halvorsen is a botanist.",
      "She studies mosses that grow in the Arctic.",
      "Some Arctic mosses can survive being frozen for centuries.",
      "Halvorsen collected moss samples from melting glaciers.",
      "Several of the samples began growing again in her laboratory.",
    ],
    prompt: SYNTH("introduce Halvorsen and her area of research"),
    choices: [
      "Several moss samples began growing again in a laboratory.",
      "Some Arctic mosses can survive being frozen for centuries.",
      "Botanist Ingrid Halvorsen studies mosses that grow in the Arctic.",
      "Halvorsen collected samples from melting glaciers.",
    ],
    answer: "C",
    explanation: "Нужно представить учёную и её область. C называет и её (ботаник Ингрид Хальворсен), и тему (арктические мхи). A и B не упоминают Хальворсен, D — один шаг работы без области исследований.",
  }),
  mcq({
    id: "rw-synthesis-015",
    skill: "synthesis",
    difficulty: "easy",
    notes: [
      "The Silk Road Music Festival is held every year.",
      "It takes place in the city of Turkistan.",
      "The first festival was held in 2016.",
      "Musicians from more than fifteen countries perform.",
      "Most concerts are held outdoors.",
    ],
    prompt: SYNTH("indicate when and where the festival first took place"),
    choices: [
      "The Silk Road Music Festival features musicians from more than fifteen countries.",
      "Most concerts at the Silk Road Music Festival are held outdoors.",
      "The Silk Road Music Festival is held every year.",
      "The Silk Road Music Festival was first held in 2016 in the city of Turkistan.",
    ],
    answer: "D",
    explanation: "Цель — когда и где прошёл первый фестиваль. Только D даёт и год (2016), и город (Туркестан). Остальные — о музыкантах, площадках и регулярности.",
  }),
  mcq({
    id: "rw-synthesis-016",
    skill: "synthesis",
    difficulty: "medium",
    notes: [
      "Adobe is a building material made from clay, sand, and straw.",
      "Adobe walls absorb heat during the day and release it slowly at night.",
      "Steel-framed buildings can be built quickly and reach great heights.",
      "Steel conducts heat easily, so steel buildings often need extra insulation.",
      "Both materials have been used for homes in hot, dry regions.",
    ],
    prompt: SYNTH("contrast how the two materials respond to heat"),
    choices: [
      "Adobe is made from clay, sand, and straw, while steel-framed buildings can be built quickly.",
      "Adobe walls absorb heat during the day and release it slowly at night, whereas steel conducts heat easily and often requires extra insulation.",
      "Both adobe and steel have been used for homes in hot, dry regions.",
      "Steel-framed buildings can reach great heights and are often insulated.",
    ],
    answer: "B",
    explanation:
      "Нужен контраст двух материалов именно по реакции на тепло. B сравнивает: саман накапливает и медленно отдаёт тепло, сталь легко проводит его. A противопоставляет состав и скорость стройки — не о тепле. C — сходство, D — только сталь.",
  }),
  mcq({
    id: "rw-synthesis-017",
    skill: "synthesis",
    difficulty: "medium",
    notes: [
      "Arctic terns migrate between the Arctic and Antarctica each year.",
      "Their round trip can exceed 70,000 kilometers.",
      "Bar-tailed godwits migrate between Alaska and New Zealand.",
      "Godwits can fly more than 11,000 kilometers without stopping to rest or feed.",
      "Both species rely on wind patterns to save energy during migration.",
    ],
    prompt: SYNTH("emphasize a similarity between the two birds"),
    choices: [
      "Both Arctic terns and bar-tailed godwits rely on wind patterns to save energy during their long migrations.",
      "Arctic terns migrate between the Arctic and Antarctica, while bar-tailed godwits migrate between Alaska and New Zealand.",
      "The round-trip migration of Arctic terns can exceed 70,000 kilometers.",
      "Bar-tailed godwits can fly more than 11,000 kilometers without stopping.",
    ],
    answer: "A",
    explanation: "Цель — сходство. A говорит, что обе птицы используют ветер, и слово «both» прямо на это указывает. B — различие маршрутов, C и D рассказывают только об одной птице.",
  }),
  mcq({
    id: "rw-synthesis-018",
    skill: "synthesis",
    difficulty: "medium",
    notes: [
      "Psychologists studied whether background music affects reading comprehension.",
      "Participants read passages either in silence or while instrumental music played.",
      "They then answered questions about what they had read.",
      "Participants who read in silence answered about 15% more questions correctly.",
      "The study was published in 2024.",
    ],
    prompt: SYNTH("present the study's main finding to an audience unfamiliar with the study"),
    choices: [
      "In a 2024 study, participants answered questions about passages they had read.",
      "Psychologists have studied background music for many years.",
      "Participants in the study read passages while instrumental music played.",
      "A 2024 study found that people who read in silence answered about 15% more comprehension questions correctly than people who read while instrumental music played.",
    ],
    answer: "D",
    explanation:
      "Главный вывод — в тишине понимание выше. Для незнакомой аудитории нужно ещё и пояснить, что сравнивали (тишина и музыка). D делает обе вещи. A и C описывают ход исследования без результата, B вообще не из заметок.",
  }),
  mcq({
    id: "rw-synthesis-019",
    skill: "synthesis",
    difficulty: "hard",
    notes: [
      "Some cities have replaced parking lots with small public parks called \"pocket parks.\"",
      "In one city, a pocket park built in 2019 attracted about 300 visitors per day.",
      "In another city, a pocket park built in 2021 attracted about 250 visitors per day.",
      "Nearby shops in both cities reported more customers after the parks opened.",
      "Urban planner Dina Sarsen argues that even very small green spaces can benefit local businesses.",
    ],
    prompt: SYNTH("present evidence supporting Sarsen's argument"),
    choices: [
      "Urban planner Dina Sarsen argues that small green spaces called \"pocket parks\" can benefit local businesses.",
      "A pocket park built in 2019 attracted about 300 visitors per day, more than a pocket park built in 2021.",
      "In two cities that replaced parking lots with pocket parks, nearby shops reported more customers after the parks opened.",
      "Some cities have replaced parking lots with pocket parks, which attract hundreds of visitors per day.",
    ],
    answer: "C",
    explanation:
      "Аргумент Сарсен — маленькие парки помогают бизнесу. Доказательство — данные о магазинах: в обоих городах покупателей стало больше (C). A лишь повторяет сам аргумент, без доказательства. B и D — о посетителях парков, а не о бизнесе: ловушка в том, что числа выглядят как доказательство.",
  }),
  mcq({
    id: "rw-synthesis-020",
    skill: "synthesis",
    difficulty: "hard",
    notes: [
      "Marine biologist Paulo Medeiros wanted to know whether coral reefs recover faster when fishing is banned.",
      "He compared ten reefs where fishing had been banned with ten nearby reefs where fishing continued.",
      "He measured coral cover on each reef every year for eight years.",
      "Reefs with fishing bans regained coral cover about twice as fast.",
      "Medeiros suggests that fish eat the seaweed that would otherwise crowd out young corals.",
    ],
    prompt: SYNTH("describe the aim and method of Medeiros's study"),
    choices: [
      "Medeiros found that reefs with fishing bans regained coral cover about twice as fast as other reefs, possibly because fish eat seaweed.",
      "To learn whether fishing bans help coral reefs recover faster, Medeiros measured coral cover each year for eight years on ten reefs with bans and ten nearby reefs without them.",
      "Medeiros, a marine biologist, suggests that fish eat the seaweed that would otherwise crowd out young corals.",
      "Medeiros studied twenty reefs and found that those with fishing bans recovered faster.",
    ],
    answer: "B",
    explanation:
      "Нужны цель (узнать, помогают ли запреты) и метод (10 + 10 рифов, замеры 8 лет). B содержит и то и другое. A и D — о результате, а не о цели и методе (D к тому же лишь упоминает число рифов). C — объяснение, предложенное учёным.",
  }),
];

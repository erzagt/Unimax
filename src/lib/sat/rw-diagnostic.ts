import "server-only";
import type { Question } from "./types";

/**
 * Диагностический пробник SAT Reading & Writing, модуль 1 (27 заданий, 32 минуты).
 *
 * Все задания ОРИГИНАЛЬНЫЕ — написаны для UniMax в формате цифрового SAT.
 * Материалы College Board и сторонних банков вопросов не используются.
 * Сюжеты либо вымышлены («a researcher», «a student»), либо опираются
 * на общеизвестные факты без ссылок на конкретных учёных.
 *
 * Модуль только серверный: ответы и разборы не попадают в браузер,
 * клиенту уходит toPublic() из tests.ts.
 */

export const RW_DIAGNOSTIC_ID = "rw-diagnostic-1";
export const RW_DIAGNOSTIC_MINUTES = 32;

export const rwDiagnostic: Question[] = [
  // ─── Craft and Structure ───────────────────────────────────────────────
  {
    id: "rw1-01",
    section: "rw",
    domain: "craft",
    skill: "words",
    difficulty: "easy",
    passages: [
      {
        text: "Unlike many older libraries, which were designed only for quiet reading, the new city library is remarkably ______: its rooms can be rearranged within minutes to host a concert, a coding class, or a community meeting.",
      },
    ],
    prompt: "Which choice completes the text with the most logical and precise word or phrase?",
    choices: ["fragile", "traditional", "expensive", "adaptable"],
    answer: "D",
    explanation:
      "После двоеточия — пояснение: комнаты за минуты превращаются в концертный зал, класс или место встречи. Значит, библиотека легко приспосабливается — adaptable. «Traditional» противоречит слову «Unlike many older libraries», а про хрупкость и цену в тексте ничего нет.",
  },
  {
    id: "rw1-02",
    section: "rw",
    domain: "craft",
    skill: "words",
    difficulty: "medium",
    passages: [
      {
        text: "The film received ______ reviews: critics praised its striking photography and powerful soundtrack, but many found its plot confusing and its ending rushed.",
      },
    ],
    prompt: "Which choice completes the text with the most logical and precise word or phrase?",
    choices: ["enthusiastic", "mixed", "hostile", "brief"],
    answer: "B",
    explanation:
      "Критики хвалят одно (операторская работа, музыка) и ругают другое (сюжет, финал). Отзывы и положительные, и отрицательные — mixed. «Enthusiastic» и «hostile» описывают только одну сторону, а «brief» говорит о длине, а не об оценке.",
  },
  {
    id: "rw1-03",
    section: "rw",
    domain: "craft",
    skill: "words",
    difficulty: "medium",
    passages: [
      {
        text: "Although the volcano had shown almost no activity for several decades, geologists warned that its calm was ______: instruments showed that magma was slowly accumulating beneath the surface.",
      },
    ],
    prompt: "Which choice completes the text with the most logical and precise word or phrase?",
    choices: ["deceptive", "permanent", "remarkable", "welcome"],
    answer: "A",
    explanation:
      "Вулкан выглядит спокойным, но под землёй копится магма — спокойствие обманчиво, deceptive. «Permanent» противоречит предупреждению геологов. «Remarkable» и «welcome» не объясняют, почему геологи о чём-то предупреждают.",
  },
  {
    id: "rw1-04",
    section: "rw",
    domain: "craft",
    skill: "words",
    difficulty: "hard",
    passages: [
      {
        text: "Supporters of the new public-transit policy concede that its benefits are ______: rather than dramatically improving any single neighborhood, the policy produces small reductions in commute times that are spread across the entire city. Taken together, however, these gains are substantial.",
      },
    ],
    prompt: "Which choice completes the text with the most logical and precise word or phrase?",
    choices: ["negligible", "immediate", "diffuse", "controversial"],
    answer: "C",
    explanation:
      "Пояснение после двоеточия: выгода небольшая и «размазана» по всему городу — это diffuse (рассеянный). Ловушка — negligible (ничтожный): последнее предложение прямо говорит, что в сумме выгода существенная. Про скорость эффекта и споры в тексте ничего нет.",
  },
  {
    id: "rw1-05",
    section: "rw",
    domain: "craft",
    skill: "words",
    difficulty: "hard",
    passages: [
      {
        text: "Critics have long described the architect's early buildings as ______, noting that they closely imitate the styles of more established designers. Her later work, by contrast, is widely regarded as strikingly original.",
      },
    ],
    prompt: "Which choice completes the text with the most logical and precise word or phrase?",
    choices: ["derivative", "ambitious", "neglected", "austere"],
    answer: "A",
    explanation:
      "Ранние здания «копируют стили известных архитекторов» и противопоставлены поздним, «поразительно оригинальным». Слово, означающее «вторичный, подражательный», — derivative. Остальные варианты не связаны с подражанием.",
  },
  {
    id: "rw1-06",
    section: "rw",
    domain: "craft",
    skill: "structure",
    difficulty: "medium",
    passages: [
      {
        text: "For decades, scientists believed that most octopuses could not distinguish colors, because their eyes contain only one type of light-sensitive cell. <u>Yet octopuses are famous for matching the colors of their surroundings with remarkable accuracy.</u> One possible explanation is that octopus skin itself contains light-sensitive proteins, which might allow the animal to detect light across its body rather than only through its eyes.",
      },
    ],
    prompt: "Which choice best describes the function of the underlined sentence in the text as a whole?",
    choices: [
      "It provides evidence that confirms the belief described in the previous sentence.",
      "It introduces a conclusion that scientists have since rejected.",
      "It describes a method that scientists used to study octopus vision.",
      "It presents a puzzle that the rest of the text attempts to address.",
    ],
    answer: "D",
    explanation:
      "Сначала: осьминоги, похоже, не различают цвета. Подчёркнутое предложение («Yet…») — противоречие: при этом они идеально подбирают цвет под фон. Дальше текст предлагает объяснение. Значит, предложение ставит загадку. Оно не подтверждает прежнее мнение (A), а спорит с ним; про метод исследования (C) речи нет.",
  },
  {
    id: "rw1-07",
    section: "rw",
    domain: "craft",
    skill: "structure",
    difficulty: "medium",
    passages: [
      {
        text: "Many people assume that buildings were constructed more carefully in the past, pointing to the sturdy old houses that still line the streets of many towns. But this view overlooks an important fact: most poorly built houses from the same era have long since collapsed or been torn down. The old buildings that remain today are therefore not a typical sample of past construction; they are the ones that happened to be built well.",
      },
    ],
    prompt: "Which choice best describes the overall structure of the text?",
    choices: [
      "It compares two building methods and argues that one is superior to the other.",
      "It describes a common belief and then explains why the evidence for that belief may be misleading.",
      "It presents a historical event and then describes its long-term consequences.",
      "It introduces a theory and then lists several studies that support it.",
    ],
    answer: "B",
    explanation:
      "Первое предложение — распространённое мнение («раньше строили лучше») и его «доказательство» (крепкие старые дома). Дальше автор объясняет, почему это доказательство обманчиво: плохие дома просто не сохранились. Методы строительства не сравниваются (A), исследований нет (D).",
  },
  {
    id: "rw1-08",
    section: "rw",
    domain: "craft",
    skill: "cross-text",
    difficulty: "hard",
    passages: [
      {
        label: "Text 1",
        text: "Some educators argue that students should be allowed to use calculators on all mathematics tests. Since calculators handle routine arithmetic quickly and accurately, students can devote their full attention to the reasoning that problems require—which, these educators point out, is the true goal of mathematics education.",
      },
      {
        label: "Text 2",
        text: "Calculators certainly reduce arithmetic errors. But the assumption that computation and reasoning can be cleanly separated is questionable. Students who work through calculations by hand often notice patterns in numbers—such as why certain results keep repeating—and these observations can lead to deeper mathematical insights. When a device performs every calculation, such opportunities for discovery may be lost.",
      },
    ],
    prompt: "Based on the texts, how would the author of Text 2 most likely respond to the argument presented in Text 1?",
    choices: [
      "By arguing that calculators make arithmetic errors more often than students do",
      "By claiming that reasoning is not an important goal of mathematics education",
      "By agreeing that calculators reduce errors but questioning whether removing hand computation leaves students' reasoning unaffected",
      "By suggesting that calculators should be allowed only on tests for advanced students",
    ],
    answer: "C",
    explanation:
      "Автор Text 2 соглашается с частью аргумента («certainly reduce arithmetic errors»), но сомневается, что вычисления можно отделить от рассуждений: ручной счёт сам ведёт к открытиям. Это вариант C. A противоречит тексту, B — автор не отрицает важность рассуждений, D — про продвинутых учеников ничего не сказано.",
  },

  // ─── Information and Ideas ─────────────────────────────────────────────
  {
    id: "rw1-09",
    section: "rw",
    domain: "ideas",
    skill: "central-idea",
    difficulty: "easy",
    passages: [
      {
        text: "Most people associate crop pollination with honeybees, which are often kept by farmers and moved from field to field. But wild insects—including many species of solitary bees, flies, and beetles—also pollinate a large share of the world's crops. Because these wild pollinators depend on patches of natural habitat near farms, some agricultural scientists now recommend that farmers preserve hedgerows and strips of wildflowers along the edges of their fields.",
      },
    ],
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "Honeybees are less effective pollinators than flies and beetles.",
      "Because wild insects are important crop pollinators, some scientists recommend protecting the habitats those insects rely on.",
      "Farmers have recently stopped using managed honeybees to pollinate crops.",
      "Hedgerows were originally planted to keep animals away from crops.",
    ],
    answer: "B",
    explanation:
      "Текст говорит: дикие насекомые тоже важны для опыления, им нужна природная среда рядом с полями, поэтому учёные советуют её сохранять. Это B. Пчёл с мухами никто не сравнивает (A), фермеры от пчёл не отказались (C), история живых изгородей не обсуждается (D).",
  },
  {
    id: "rw1-10",
    section: "rw",
    domain: "ideas",
    skill: "central-idea",
    difficulty: "medium",
    passages: [
      {
        intro: "The following text is from an original short story. Mira has just moved to a new town.",
        text: "On the first day of school, Mira arrived early and stood near the gate, quietly rehearsing the sentence she would use to introduce herself. When a group of students walked past, laughing about a game she had never heard of, she looked up its rules on her phone. By lunchtime, she knew the names of every player on the school team—though no one had yet asked her name.",
      },
    ],
    prompt: "Which choice best states the main idea of the text?",
    choices: [
      "Mira is uninterested in the games her new classmates enjoy.",
      "Mira is frustrated that her new school has no sports team.",
      "Mira prefers to spend time alone rather than with other students.",
      "Mira is eager to fit in at her new school and works hard to prepare for it.",
    ],
    answer: "D",
    explanation:
      "Мира репетирует, как представиться, изучает правила игры, о которой говорят одноклассники, учит имена игроков. Всё это — попытки влиться в коллектив. A противоречит тексту (она как раз интересуется игрой), команда в школе есть (B), и Мира не стремится к одиночеству (C).",
  },
  {
    id: "rw1-11",
    section: "rw",
    domain: "ideas",
    skill: "evidence-text",
    difficulty: "medium",
    passages: [
      {
        text: "A researcher hypothesized that sleep helps people remember newly learned information. In an experiment, two groups of students memorized a list of word pairs in the evening. One group then slept for eight hours, while the other group stayed awake through the night. The next morning, both groups were tested on the word pairs.",
      },
    ],
    prompt: "Which finding, if true, would most directly support the researcher's hypothesis?",
    choices: [
      "Students in both groups recalled about the same number of word pairs.",
      "Students who stayed awake reported feeling more tired during the test.",
      "Students who slept recalled significantly more word pairs than students who stayed awake.",
      "Students who slept took longer to finish the test than students who stayed awake.",
    ],
    answer: "C",
    explanation:
      "Гипотеза: сон помогает запоминать. Поддержит её результат, где выспавшиеся вспомнили больше. A говорит об обратном (разницы нет). B и D — про усталость и время, а не про память.",
  },
  {
    id: "rw1-12",
    section: "rw",
    domain: "ideas",
    skill: "evidence-text",
    difficulty: "hard",
    passages: [
      {
        text: "Ecologists studying a species of songbird in a large city noticed that birds living near busy roads sang at a higher pitch than birds living in quiet parks. The ecologists proposed that individual birds adjust their songs in response to traffic noise, which is mostly low in pitch, so that their songs remain easy to hear. However, another possibility is that birds that naturally sing at higher pitches are simply more likely to settle near roads.",
      },
    ],
    prompt: "Which finding, if true, would most directly support the ecologists' proposal over the alternative possibility?",
    choices: [
      "Individual birds near roads sang at higher pitches on days with heavy traffic than on days with light traffic.",
      "Birds in quiet parks sang more frequently than birds near roads.",
      "Traffic noise in the city was louder in the morning than in the evening.",
      "Birds near roads and birds in parks ate similar kinds of food.",
    ],
    answer: "A",
    explanation:
      "Нужно отличить две версии: птицы сами меняют песню из-за шума — или у дорог просто селятся «высокоголосые». Если ОДНА И ТА ЖЕ птица поёт выше в шумные дни, значит, она подстраивается — это поддерживает версию экологов и не объясняется второй. B, C и D не касаются высоты песни конкретных птиц.",
  },
  {
    id: "rw1-13",
    section: "rw",
    domain: "ideas",
    skill: "evidence-data",
    difficulty: "easy",
    passages: [
      {
        text: "A student analyzing survey data noticed that, in every age group, respondents reported more screen time on weekends than on weekdays. However, the gap between weekend and weekday screen time was not the same for all groups: it was smallest for respondents ______",
      },
    ],
    table: {
      title: "Average Daily Screen Time Reported in a Survey (hours)",
      headers: ["Age group", "Weekdays", "Weekends"],
      rows: [
        ["13–15", "4.1", "5.6"],
        ["16–18", "4.8", "6.3"],
        ["19–21", "5.2", "5.9"],
      ],
      note: "Данные вымышлены и составлены для этого задания.",
    },
    prompt: "Which choice most effectively uses data from the table to complete the statement?",
    choices: ["aged 13–15.", "aged 16–18.", "aged 19–21.", "who reported fewer than 4 hours on weekdays."],
    answer: "C",
    explanation:
      "Считаем разницу «выходные − будни»: 13–15 → 1,5 ч; 16–18 → 1,5 ч; 19–21 → 0,7 ч. Меньше всего — у группы 19–21. Вариант D не подходит: меньше 4 часов в будни нет ни у одной группы.",
  },
  {
    id: "rw1-14",
    section: "rw",
    domain: "ideas",
    skill: "evidence-data",
    difficulty: "medium",
    passages: [
      {
        text: "In a school experiment, a student grew three groups of bean plants. Each group received the same total amount of water per week, but on a different schedule. The student concluded that watering bean plants every day is not necessary for strong growth, since by the end of the experiment, ______",
      },
    ],
    table: {
      title: "Average Height of Bean Plants (cm) by Watering Schedule",
      headers: ["Watering schedule", "Week 1", "Week 2", "Week 3"],
      rows: [
        ["Daily", "8", "19", "31"],
        ["Every other day", "7", "18", "33"],
        ["Twice a week", "6", "12", "18"],
      ],
      note: "Данные вымышлены и составлены для этого задания.",
    },
    prompt: "Which choice most effectively uses data from the table to complete the statement?",
    choices: [
      "plants watered daily were taller than plants watered twice a week.",
      "plants watered every other day were slightly taller than plants watered daily.",
      "all three groups had grown at least 6 cm.",
      "plants watered twice a week had grown more slowly than the other groups.",
    ],
    answer: "B",
    explanation:
      "Вывод: поливать каждый день не обязательно. Его подтверждает то, что растения с поливом через день к 3-й неделе выросли даже чуть выше (33 см против 31). A и D, наоборот, говорят в пользу частого полива, а C хоть и верно, но ничего не говорит о том, нужен ли ежедневный полив.",
  },
  {
    id: "rw1-15",
    section: "rw",
    domain: "ideas",
    skill: "inference",
    difficulty: "medium",
    passages: [
      {
        text: "Glass frogs are named for their transparent skin, through which their internal organs can be seen. Researchers studying sleeping glass frogs discovered in 2022 that the frogs become even more transparent while they rest: they remove most red blood cells from circulation and pack them into the liver, which is covered by a mirror-like layer. Because red blood cells strongly absorb light, this behavior likely ______",
      },
    ],
    prompt: "Which choice most logically completes the text?",
    choices: [
      "helps the frogs digest food more quickly while they sleep.",
      "allows the frogs to change the color of their skin at will.",
      "causes the frogs' livers to become transparent as well.",
      "makes it harder for predators that hunt by sight to notice the resting frogs.",
    ],
    answer: "D",
    explanation:
      "Красные кровяные клетки поглощают свет и выдают лягушку. Спрятав их в печень под «зеркальный» слой, она становится почти невидимой — значит, хищникам, которые охотятся с помощью зрения, труднее её заметить. О пищеварении и смене цвета речи нет; печень, наоборот, покрыта отражающим слоем, а не становится прозрачной.",
  },
  {
    id: "rw1-16",
    section: "rw",
    domain: "ideas",
    skill: "inference",
    difficulty: "hard",
    passages: [
      {
        text: "To attract new visitors, a city museum began offering free admission on Thursday evenings and advertised the change on local radio stations. Over the following year, total attendance rose sharply, and surveys showed that most Thursday-evening visitors had never been to the museum before. Interestingly, paid attendance on other days of the week also increased, mainly among people who reported having first visited on a Thursday evening. These results suggest that ______",
      },
    ],
    prompt: "Which choice most logically completes the text?",
    choices: [
      "some people who first came for free admission later returned on days when they had to pay.",
      "the radio advertisements were the only reason attendance increased.",
      "the museum's regular visitors stopped coming on Thursday evenings.",
      "free admission reduced the museum's total income.",
    ],
    answer: "A",
    explanation:
      "Платных посещений в другие дни стало больше, и в основном за счёт тех, кто впервые пришёл в бесплатный четверг. Значит, часть «бесплатных» посетителей вернулась и заплатила. B слишком категоричен («the only reason»), про постоянных посетителей (C) и доход (D) данных нет.",
  },

  // ─── Standard English Conventions ──────────────────────────────────────
  {
    id: "rw1-17",
    section: "rw",
    domain: "conventions",
    skill: "boundaries",
    difficulty: "easy",
    passages: [
      {
        text: "As a teenager, the future marine biologist began volunteering at a sea-turtle rescue ______ there she fed injured turtles and helped return them to the ocean.",
      },
    ],
    prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["center,", "center", "center;", "center, which"],
    answer: "C",
    explanation:
      "Обе части — полноценные предложения («she began volunteering…» и «there she fed…»). Соединить их можно точкой с запятой. Запятая (A) даёт comma splice, без знака (B) — run-on, а «which» (D) ломает грамматику второй части.",
  },
  {
    id: "rw1-18",
    section: "rw",
    domain: "conventions",
    skill: "boundaries",
    difficulty: "medium",
    passages: [
      {
        text: "The concrete that ancient Romans used to build harbor ______ actually grew stronger over time, as seawater slowly reacted with the volcanic ash in the mixture.",
      },
    ],
    prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["walls", "walls,", "walls;", "walls—"],
    answer: "A",
    explanation:
      "Подлежащее — «The concrete that ancient Romans used to build harbor walls», сказуемое — «grew». Между подлежащим и сказуемым знак не ставится. Точка с запятой (C) и тире (D) разрывают предложение, а одиночная запятая (B) отделяет подлежащее от глагола.",
  },
  {
    id: "rw1-19",
    section: "rw",
    domain: "conventions",
    skill: "boundaries",
    difficulty: "hard",
    passages: [
      {
        text: "Ancient potters could not measure the temperature of their kilns directly. Instead, they judged the heat by watching the color of the fire and of the ______ modern archaeologists use similar clues, such as the minerals that form in clay at particular temperatures, to estimate how hot ancient kilns became.",
      },
    ],
    prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["clay, modern", "clay; modern", "clay modern", "clay, which modern"],
    answer: "B",
    explanation:
      "«They judged the heat by watching… the clay» и «modern archaeologists use similar clues…» — два независимых предложения. Нужна точка с запятой. Запятая (A) — comma splice, без знака (C) — run-on, «which» (D) делает вторую часть грамматически неполной.",
  },
  {
    id: "rw1-20",
    section: "rw",
    domain: "conventions",
    skill: "form",
    difficulty: "medium",
    passages: [
      {
        text: "The collection of letters written by the explorer during her travels ______ how much she relied on the knowledge of local guides.",
      },
    ],
    prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["reveal", "reveals", "are revealing", "have revealed"],
    answer: "B",
    explanation:
      "Подлежащее — «The collection» (единственное число), а «of letters written by the explorer…» — лишь уточнение. Глагол в единственном числе — reveals. Остальные варианты — формы множественного числа, они «клюют» на слово letters.",
  },
  {
    id: "rw1-21",
    section: "rw",
    domain: "conventions",
    skill: "form",
    difficulty: "medium",
    passages: [
      {
        text: "By the time the bridge finally opened to traffic in 1937, construction crews ______ on it for more than four years.",
      },
    ],
    prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: ["work", "have worked", "had worked", "will have worked"],
    answer: "C",
    explanation:
      "Действие (работа) закончилось до другого момента в прошлом («by the time… opened in 1937»). Для этого нужен Past Perfect — had worked. Present Perfect (B) и Future Perfect (D) не подходят для событий 1937 года.",
  },
  {
    id: "rw1-22",
    section: "rw",
    domain: "conventions",
    skill: "form",
    difficulty: "hard",
    passages: [
      {
        text: "After analyzing temperature records from more than two hundred weather stations, ______",
      },
    ],
    prompt: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    choices: [
      "an unexpected pattern in the data was noticed by the climatologist.",
      "the data revealed an unexpected pattern to the climatologist.",
      "there was an unexpected pattern that the climatologist noticed.",
      "the climatologist noticed an unexpected pattern in the data.",
    ],
    answer: "D",
    explanation:
      "Вводная часть «After analyzing temperature records…» описывает того, кто анализировал. Сразу после запятой должно стоять это лицо — the climatologist. В A, B и C после запятой идут «pattern», «data», «there» — получается, будто данные сами себя анализировали (dangling modifier).",
  },

  // ─── Expression of Ideas ───────────────────────────────────────────────
  {
    id: "rw1-23",
    section: "rw",
    domain: "expression",
    skill: "transitions",
    difficulty: "easy",
    passages: [
      {
        text: "Many desert plants have adaptations that help them survive long periods without rain. ______ the saguaro cactus can expand its pleated, accordion-like stem to store large amounts of water after a storm.",
      },
    ],
    prompt: "Which choice completes the text with the most logical transition?",
    choices: ["For example,", "However,", "Instead,", "In conclusion,"],
    answer: "A",
    explanation:
      "Первое предложение — общее утверждение (у пустынных растений есть приспособления), второе — конкретный случай (кактус сагуаро). Это пример — For example. Противопоставления (B, C) нет, и это не итог (D).",
  },
  {
    id: "rw1-24",
    section: "rw",
    domain: "expression",
    skill: "transitions",
    difficulty: "medium",
    passages: [
      {
        text: "Volunteers removed more than two tons of trash from the river during last spring's cleanup. Within a few months, ______ new litter had collected along the same stretch of riverbank, prompting the city to install additional trash bins near the water.",
      },
    ],
    prompt: "Which choice completes the text with the most logical transition?",
    choices: ["for instance,", "similarly,", "therefore,", "however,"],
    answer: "D",
    explanation:
      "Сначала — успех: убрали две тонны мусора. Потом — неожиданный поворот: мусор снова появился. Это противопоставление — however. «Therefore» означал бы, что уборка стала причиной нового мусора, а «for instance» и «similarly» не передают контраст.",
  },
  {
    id: "rw1-25",
    section: "rw",
    domain: "expression",
    skill: "transitions",
    difficulty: "hard",
    passages: [
      {
        text: "In the late nineteenth century, many photographers known as pictorialists used soft focus and special printing techniques to make their photographs resemble paintings, hoping to prove that photography could be a fine art. ______ a later generation of photographers argued that photography should not imitate painting at all; they favored sharp, detailed images that took advantage of what only a camera could do.",
      },
    ],
    prompt: "Which choice completes the text with the most logical transition?",
    choices: ["Similarly,", "In response,", "For instance,", "In other words,"],
    answer: "B",
    explanation:
      "Следующее поколение фотографов отреагировало на пикториализм и выступило против подражания живописи. Это реакция на предыдущее — In response. «Similarly» и «in other words» говорят о сходстве, а позиции здесь противоположные; «for instance» вводит пример, а не ответ.",
  },
  {
    id: "rw1-26",
    section: "rw",
    domain: "expression",
    skill: "synthesis",
    difficulty: "medium",
    passages: [],
    notes: [
      "The Great Wall of China is a series of fortifications built over many centuries.",
      "A survey completed in 2012 estimated the total length of all its sections at about 21,000 kilometers.",
      "A popular claim states that the wall can be seen with the naked eye from space.",
      "Astronauts have reported that the wall is very difficult or impossible to see from orbit without aid, because it is narrow and similar in color to the surrounding land.",
    ],
    prompt:
      "While researching a topic, a student has taken the notes above. The student wants to challenge a common misconception about the Great Wall. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "The Great Wall of China, a series of fortifications, was built over many centuries.",
      "A 2012 survey estimated that all sections of the Great Wall total about 21,000 kilometers.",
      "Although many people believe the Great Wall can be seen from space with the naked eye, astronauts report that the narrow, land-colored wall is very difficult or impossible to see from orbit without aid.",
      "The Great Wall is narrow, and it is similar in color to the land around it.",
    ],
    answer: "C",
    explanation:
      "Цель — опровергнуть распространённое заблуждение. Только C называет само заблуждение («видна из космоса невооружённым глазом») и тут же опровергает его словами астронавтов. A и B — просто факты о стене, D даёт причину без самого мифа.",
  },
  {
    id: "rw1-27",
    section: "rw",
    domain: "expression",
    skill: "synthesis",
    difficulty: "hard",
    passages: [],
    notes: [
      "Tardigrades are microscopic animals that are usually less than 1 millimeter long.",
      "When their environment dries out, they can enter a state called a “tun,” in which they lose most of their body water and their metabolism nearly stops.",
      "In the tun state, tardigrades can survive extreme cold, extreme heat, and high levels of radiation.",
      "In 2007, tardigrades in the tun state were carried into low Earth orbit and exposed to the vacuum of space; many survived, and some later reproduced after returning to Earth.",
    ],
    prompt:
      "While researching a topic, a student has taken the notes above. The student wants to explain how tardigrades were able to survive exposure to space. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "Tardigrades, microscopic animals usually less than 1 millimeter long, were carried into low Earth orbit in 2007.",
      "Tardigrades can survive extreme cold, extreme heat, and high levels of radiation, and they are usually less than 1 millimeter long.",
      "In 2007, many tardigrades survived a trip into space, and some later reproduced on Earth.",
      "Tardigrades sent into space in 2007 survived exposure to its vacuum because they were in the tun state, in which they lose most of their body water and their metabolism nearly stops.",
    ],
    answer: "D",
    explanation:
      "Нужно объяснить, КАК тихоходки выжили, то есть назвать причину. Только D связывает выживание в космосе с состоянием «tun» и объясняет, что это за состояние. C сообщает, что выжили, но не почему; A и B не связывают свойства тихоходок с полётом.",
  },
];

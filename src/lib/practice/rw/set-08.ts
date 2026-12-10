import "server-only";
import { mcq, PROMPTS } from "@/lib/course/build";
import type { Question } from "@/lib/sat/types";

/** Партия 8: Craft and Structure — слово по контексту, структура и цель, два текста (по 10 задач, сложных чуть больше). */
export const RW_SET_8: Question[] = [
  // ───────────── Words in Context
  mcq({
    id: "rw-words-021",
    skill: "words",
    difficulty: "easy",
    passage:
      "The hiking trail was so ______ that even small children and older visitors could complete it easily in under an hour.",
    prompt: PROMPTS.word,
    choices: ["dangerous", "manageable", "remote", "crowded"],
    answer: "B",
    explanation:
      "Маршрут легко проходят даже дети и пожилые за час — он посильный: manageable. Dangerous противоречит «easily», remote (удалённый) и crowded (людный) не объясняют, почему его легко пройти.",
  }),
  mcq({
    id: "rw-words-022",
    skill: "words",
    difficulty: "easy",
    passage:
      "The scientist was ______ about her early results: she told reporters that the findings were interesting but that many more tests were needed before anyone could draw conclusions.",
    prompt: PROMPTS.word,
    choices: ["boastful", "silent", "furious", "cautious"],
    answer: "D",
    explanation:
      "Она говорит, что результаты интересны, но нужны ещё проверки, — это осторожность: cautious. Boastful (хвастливая) противоречит «many more tests were needed», silent — она как раз говорила с журналистами, furious ничем не подкреплено.",
  }),
  mcq({
    id: "rw-words-023",
    skill: "words",
    difficulty: "easy",
    passage:
      "Because the old factory had been empty for decades, the city decided to ______ the building, turning it into apartments, shops, and a small public library.",
    prompt: PROMPTS.word,
    choices: ["transform", "demolish", "abandon", "describe"],
    answer: "A",
    explanation:
      "Фабрику превратили в квартиры, магазины и библиотеку — её преобразовали: transform. Demolish (снести) противоречит тому, что здание используют, abandon — оно и так пустовало, describe не меняет здание.",
  }),
  mcq({
    id: "rw-words-024",
    skill: "words",
    difficulty: "medium",
    passage:
      "The two languages are closely ______: they share thousands of words, and speakers of one can often understand a newspaper written in the other.",
    prompt: PROMPTS.word,
    choices: ["isolated", "disputed", "related", "translated"],
    answer: "C",
    explanation:
      "Тысячи общих слов и взаимопонимание — языки родственные: related. Isolated (обособленные) — противоположность, disputed (спорные) и translated не объясняют сходство.",
  }),
  mcq({
    id: "rw-words-025",
    skill: "words",
    difficulty: "medium",
    passage:
      "Archaeologist Dilnaz Omarova warns that a single broken pot is rarely enough to ______ a theory about an ancient trade route. Only when similar pots appear at many sites along the route, she argues, can researchers be confident that the theory is correct.",
    prompt: PROMPTS.word,
    choices: ["substantiate", "abandon", "inspire", "complicate"],
    answer: "A",
    explanation:
      "Вторая фраза объясняет: лишь множество находок позволяет быть уверенными, что теория верна. Значит, одного горшка мало, чтобы её подтвердить: substantiate. Abandon (отказаться) и complicate (усложнить) дают другой смысл, inspire — теорию одна находка как раз может подсказать.",
  }),
  mcq({
    id: "rw-words-026",
    skill: "words",
    difficulty: "medium",
    passage:
      "Although the composer's early pieces were long and full of complicated ornaments, her later works are strikingly ______, often consisting of just a few notes repeated with small variations.",
    prompt: PROMPTS.word,
    choices: ["elaborate", "dramatic", "lengthy", "spare"],
    answer: "D",
    explanation:
      "«Although» противопоставляет ранние длинные, украшенные пьесы поздним из нескольких нот — поздние скупые, аскетичные: spare. Elaborate и lengthy описывают ранние работы, dramatic не связано с простотой.",
  }),
  mcq({
    id: "rw-words-027",
    skill: "words",
    difficulty: "hard",
    passage:
      "Many visitors find the city's architecture chaotic, with modern towers rising beside centuries-old wooden houses. Urban historian Yerlan Dzhaksybekov sees the mix differently: for him, the contrast is not a failure of planning but a ______ record of how each generation added its own layer to the city.",
    prompt: PROMPTS.word,
    choices: ["misleading", "legible", "temporary", "deliberate"],
    answer: "B",
    explanation:
      "Историк видит в смешении не хаос, а летопись: по зданиям можно «прочитать», как каждое поколение добавляло свой слой. Подходит legible — читаемый, понятный. Misleading противоречит его положительной оценке, temporary не связано с историей. Deliberate — ловушка: здания добавлялись разными поколениями, а не по единому замыслу, а «not a failure of planning» не значит «спланировано».",
  }),
  mcq({
    id: "rw-words-028",
    skill: "words",
    difficulty: "hard",
    passage: [
      {
        intro: "The following text is from a short story. Rustem is waiting for news about his brother's ship.",
        text: "For three days the harbor office posted no word. Rustem went each morning to read the empty board, and each morning he returned home with his hope a little more <u>worn</u>, like a coat that is still warm but thin at the elbows.",
      },
    ],
    prompt: PROMPTS.meaning("worn"),
    choices: ["displayed", "exhausted", "weakened", "damaged"],
    answer: "C",
    explanation:
      "Надежда «как пальто, ещё тёплое, но протёртое на локтях» — она стала слабее, но не исчезла: weakened. Displayed (выставленный напоказ) — другое значение «worn». Exhausted (исчерпанный) слишком сильно: пальто «still warm», надежда ещё есть. Damaged — буквальное значение для ткани, но речь о надежде, которая постепенно ослабевает.",
  }),
  mcq({
    id: "rw-words-029",
    skill: "words",
    difficulty: "hard",
    passage:
      "Economist Hana Sato notes that the policy's benefits were not ______ across the country. Large cities saw wages rise quickly, while many rural areas experienced little change, and some small towns even lost jobs.",
    prompt: PROMPTS.word,
    choices: ["evenly distributed", "fully reported", "widely criticized", "carefully planned"],
    answer: "A",
    explanation:
      "Дальше описано: в больших городах зарплаты выросли, в сёлах почти ничего, а где-то рабочие места исчезли. Значит, выгоды распределились неравномерно: not evenly distributed. Об отчётах (B), критике (C) и планировании (D) во втором предложении ничего нет.",
  }),
  mcq({
    id: "rw-words-030",
    skill: "words",
    difficulty: "hard",
    passage:
      "Early reviewers called the novelist's prose plain, even dull. Later critics, however, came to see that plainness as ______: by stripping away decoration, they argued, she forced readers to attend to small gestures and silences that a more ornate style would have buried.",
    prompt: PROMPTS.word,
    choices: ["accidental", "excessive", "fashionable", "purposeful"],
    answer: "D",
    explanation:
      "Поздние критики считают, что простотой автор заставляла читателя замечать жесты и паузы, — простота была намеренной и имела цель: purposeful. Accidental — противоположность, excessive повторяет упрёк первых рецензентов, fashionable не связано с объяснением критиков.",
  }),

  // ───────────── Text Structure and Purpose
  mcq({
    id: "rw-structure-021",
    skill: "structure",
    difficulty: "easy",
    passage:
      "Most spiders spin webs to catch insects. The trapdoor spider, however, builds no web at all. Instead, it digs a burrow, covers the entrance with a hinged lid made of soil and silk, and waits underneath. When an insect walks past, the spider throws open the lid and grabs it.",
    prompt: PROMPTS.purpose,
    choices: [
      "To argue that web-building spiders are more successful hunters than other spiders",
      "To explain why insects avoid areas where spiders live",
      "To describe how one kind of spider catches prey without using a web",
      "To compare the burrows of several different spider species",
    ],
    answer: "C",
    explanation:
      "Текст противопоставляет обычных пауков пауку-«люку» и описывает, как он охотится без паутины. Это C. Кто успешнее (A), поведение насекомых (B) и норы нескольких видов (D) в тексте не обсуждаются.",
  }),
  mcq({
    id: "rw-structure-022",
    skill: "structure",
    difficulty: "easy",
    passage:
      "Salt was once so valuable that it was used as payment in parts of the ancient world. Workers were sometimes paid partly in salt, and trade routes stretched across deserts to carry it from mines to cities. Today, salt is so cheap and common that most people rarely think about its price.",
    prompt: PROMPTS.structure,
    choices: [
      "It describes the past value of a substance and then contrasts that with how the substance is viewed today.",
      "It explains how salt is mined and then describes how it is used in cooking.",
      "It presents a debate about the history of salt and then resolves it.",
      "It lists several trade routes and explains which was the most important.",
    ],
    answer: "A",
    explanation:
      "Сначала — какой ценной была соль в древности (оплата, торговые пути), затем — сегодня она дешёвая. Прошлое против настоящего: A. О добыче и кулинарии (B), споре (C) и важнейшем пути (D) речи нет.",
  }),
  mcq({
    id: "rw-structure-023",
    skill: "structure",
    difficulty: "easy",
    passage:
      "Some people think that birds sleep only at night, in nests. <u>Many seabirds, though, can sleep while flying, resting one half of the brain at a time.</u> This ability allows them to cross oceans without landing for days.",
    prompt: PROMPTS.function,
    choices: [
      "It describes how seabirds build their nests.",
      "It presents a fact that contrasts with the belief mentioned in the first sentence.",
      "It explains why most birds sleep only at night.",
      "It gives an example of a bird that cannot fly long distances.",
    ],
    answer: "B",
    explanation:
      "Первое предложение — мнение «птицы спят только ночью в гнёздах», подчёркнутое со словом «though» показывает противоположный факт: морские птицы спят в полёте. Это B. О гнёздах (A) и тех, кто не летает далеко (D), речи нет, C повторяет опровергаемое мнение.",
  }),
  mcq({
    id: "rw-structure-024",
    skill: "structure",
    difficulty: "medium",
    passage:
      "When the town of Kel installed sensors that measured noise on its busiest streets, officials expected the loudest spots to be near the highway. The data surprised them. The noisiest location turned out to be a quiet-looking residential street where delivery trucks unloaded every morning before dawn. Officials have since moved delivery hours to the late morning.",
    prompt: PROMPTS.structure,
    choices: [
      "It explains how noise sensors work and lists their limitations.",
      "It compares the noise levels of several towns.",
      "It describes a complaint from residents and the reasons officials rejected it.",
      "It describes an expectation, presents data that contradicted it, and notes a change made in response.",
    ],
    answer: "D",
    explanation:
      "Ожидание (шумнее всего у трассы) → неожиданные данные (жилая улица с утренними разгрузками) → изменение (перенесли время доставок). Это D. Устройства датчиков (A), других городов (B) и жалобы жителей (C) в тексте нет.",
  }),
  mcq({
    id: "rw-structure-025",
    skill: "structure",
    difficulty: "medium",
    passage:
      "The kakapo, a large flightless parrot from New Zealand, once lived across both of the country's main islands. <u>By the 1990s, fewer than sixty birds remained, mostly because of predators that humans had brought to the islands.</u> Conservationists moved the survivors to small islands free of predators, and the population has since grown to more than two hundred.",
    prompt: PROMPTS.function,
    choices: [
      "It explains why the kakapo cannot fly.",
      "It identifies a problem that the conservation effort described in the next sentence was meant to solve.",
      "It argues that conservation efforts for the kakapo have failed.",
      "It describes the kakapo's diet and habitat.",
    ],
    answer: "B",
    explanation:
      "Подчёркнутое предложение называет беду — птиц осталось меньше шестидесяти из-за завезённых хищников. Следующее предложение описывает ответ: перевезли на острова без хищников. Это B. О полёте (A) и рационе (D) речи нет, а усилия как раз успешны (C).",
  }),
  mcq({
    id: "rw-structure-026",
    skill: "structure",
    difficulty: "medium",
    passage:
      "Researchers studying how people choose where to sit in libraries found a consistent pattern: most visitors choose seats with a wall or a bookshelf behind them and a clear view of the entrance. The researchers suggest that this preference may reflect an old instinct to rest in places that feel protected while still allowing a person to watch for approaching danger.",
    prompt: PROMPTS.purpose,
    choices: [
      "To argue that libraries should remove seats that face the entrance",
      "To describe how libraries have changed their furniture over time",
      "To present a pattern in human behavior and offer a possible explanation for it",
      "To compare the seating preferences of library visitors with those of restaurant customers",
    ],
    answer: "C",
    explanation:
      "Сначала закономерность (люди садятся спиной к стене, лицом ко входу), затем возможное объяснение (инстинкт защищённости). Это C. Советов библиотекам (A), истории мебели (B) и ресторанов (D) в тексте нет.",
  }),
  mcq({
    id: "rw-structure-027",
    skill: "structure",
    difficulty: "hard",
    passage:
      "Historians have often described the medieval guilds of European cities as organizations that blocked competition, keeping prices high and newcomers out. Economic historian Katarzyna Wolny accepts that some guilds behaved this way. Drawing on court records, however, she shows that many guilds also enforced quality standards and settled disputes between merchants, services that may have made trade more reliable for buyers and sellers alike.",
    prompt: PROMPTS.purpose,
    choices: [
      "To argue that guilds never restricted competition in medieval cities",
      "To present a more balanced view of guilds by acknowledging a common criticism while adding evidence of their benefits",
      "To explain why medieval guilds eventually disappeared",
      "To describe the methods historians use to study medieval court records",
    ],
    answer: "B",
    explanation:
      "Вольны признаёт (accepts) часть критики, но по судебным записям показывает и пользу гильдий. Это более взвешенный взгляд — B. A — ловушка: она не отрицает, что некоторые гильдии ограничивали конкуренцию. Об исчезновении гильдий (C) речи нет, судебные записи — лишь источник, а не тема (D).",
  }),
  mcq({
    id: "rw-structure-028",
    skill: "structure",
    difficulty: "hard",
    passage: [
      {
        intro: "The following text is from a short story.",
        text: "Gulnara had rehearsed the speech for a week. She knew where to pause, which words to stress, when to look up at the audience. <u>But when she stepped onto the stage and saw her grandmother in the front row, wearing the scarf she saved for weddings, every planned word fell away.</u> She spoke instead about the kitchen where she had learned to read, and the room went quiet.",
      },
    ],
    prompt: PROMPTS.function,
    choices: [
      "It explains why Gulnara had spent a week rehearsing her speech.",
      "It describes the audience's reaction to the speech Gulnara had prepared.",
      "It reveals that Gulnara's grandmother disapproved of her speech.",
      "It marks a turning point at which Gulnara abandons her preparation and speaks more personally.",
    ],
    answer: "D",
    explanation:
      "До подчёркнутого — тщательная подготовка; в подчёркнутом «But» и «every planned word fell away»; после — она говорит о личном (кухня, где училась читать). Это поворотный момент — D. Причина репетиций (A) не названа, реакция зала (B) — в последнем предложении и на импровизацию, неодобрения бабушки (C) нет: праздничный платок говорит об обратном.",
  }),
  mcq({
    id: "rw-structure-029",
    skill: "structure",
    difficulty: "hard",
    passage:
      "Researchers once believed that the ability to use tools set humans apart from all other animals. Observations of chimpanzees using sticks to fish for termites challenged that view, and the list of tool-using species has since grown to include crows, sea otters, and even some fish. Biologist Tomasz Kral argues that the more revealing question is no longer whether an animal uses tools but whether it can improve a tool or pass a technique on to others.",
    prompt: PROMPTS.structure,
    choices: [
      "It describes how chimpanzees make tools and then compares their methods with those of crows.",
      "It presents a theory, offers evidence that supports it, and concludes that the theory is correct.",
      "It traces how an earlier view was undermined and then presents a researcher's proposal for a different focus of study.",
      "It lists several tool-using species and ranks them by intelligence.",
    ],
    answer: "C",
    explanation:
      "Сначала старое мнение (орудия есть только у людей), затем наблюдения, которые его опровергли, и, наконец, предложение Краля задавать другой вопрос (улучшают ли животные орудия и передают ли навык). Это C. B — ловушка: доказательства теорию опровергают, а не подтверждают. Сравнения методов (A) и ранжирования по уму (D) нет.",
  }),
  mcq({
    id: "rw-structure-030",
    skill: "structure",
    difficulty: "hard",
    passage:
      "Writing about the poet's letters, critic Aliya Seitova observes that the poet seems to address two readers at once. <u>On the surface, each letter speaks to a friend, asking after family and describing the weather.</u> Beneath those details, Seitova argues, the poet is also writing for an imagined future audience, shaping each sentence as carefully as a line of verse.",
    prompt: PROMPTS.function,
    choices: [
      "It describes the first of two levels of address that Seitova identifies in the letters.",
      "It presents a criticism of the poet that Seitova later rejects.",
      "It explains why the poet stopped writing verse and began writing letters.",
      "It provides evidence that the letters were never sent to the poet's friends.",
    ],
    answer: "A",
    explanation:
      "Сейтова говорит, что поэт обращается к двум читателям. Подчёркнутое предложение описывает первого — друга («On the surface»), следующее — второго, будущую аудиторию («Beneath those details»). Это A. Критики (B), отказа от стихов (C) и доказательств, что письма не отправлялись (D), в тексте нет.",
  }),

  // ───────────── Cross-Text Connections
  mcq({
    id: "rw-cross-text-021",
    skill: "cross-text",
    difficulty: "easy",
    passage: [
      { label: "Text 1", text: "Some cities have begun turning off a portion of their streetlights late at night to save energy. Officials say the change cuts electricity costs without causing problems, since few people are outside after midnight." },
      { label: "Text 2", text: "Residents of one city that dimmed its streetlights reported feeling less safe walking home from late shifts. Nurses, bakers, and factory workers, they pointed out, are often outside after midnight precisely because of their jobs." },
    ],
    prompt: "Based on the texts, how would the residents in Text 2 most likely respond to the officials' reasoning in Text 1?",
    choices: [
      "By pointing out that the officials overlook people who must be outside late at night for work",
      "By agreeing that turning off streetlights causes no problems",
      "By arguing that the change does not actually save electricity",
      "By claiming that most residents prefer darker streets",
    ],
    answer: "A",
    explanation:
      "Чиновники говорят, что после полуночи на улице почти никого нет. Жители отвечают: те, кто работает в ночную смену, как раз на улице. Это A. B противоречит тексту 2, экономию (C) жители не оспаривают, о предпочтении тёмных улиц (D) речи нет.",
  }),
  mcq({
    id: "rw-cross-text-022",
    skill: "cross-text",
    difficulty: "easy",
    passage: [
      { label: "Text 1", text: "Many parents worry that video games are a waste of time for teenagers. They argue that hours spent gaming would be better used for homework, sports, or reading." },
      { label: "Text 2", text: "Researcher Bolat Iskakov found that teenagers who played cooperative online games often developed strong teamwork and planning skills. He notes, however, that these benefits appeared mainly among players who limited gaming to a few hours a week." },
    ],
    prompt: "Based on the texts, how would Iskakov (Text 2) most likely respond to the parents' view in Text 1?",
    choices: [
      "By agreeing that video games have no benefits for teenagers",
      "By arguing that teenagers should spend more time gaming than doing homework",
      "By suggesting that some games can be useful when played in moderation",
      "By claiming that sports are less valuable than gaming",
    ],
    answer: "C",
    explanation:
      "Искаков нашёл пользу кооперативных игр, но лишь у тех, кто играет несколько часов в неделю. Значит, в умеренном количестве игры полезны — C. A противоречит его выводу, B и D он не утверждает.",
  }),
  mcq({
    id: "rw-cross-text-023",
    skill: "cross-text",
    difficulty: "easy",
    passage: [
      { label: "Text 1", text: "For many years, people believed that goldfish could remember things for only a few seconds. This idea appeared in jokes, cartoons, and even some books about pets." },
      { label: "Text 2", text: "In laboratory studies, goldfish have learned to push a lever to get food and have remembered how to do it after several months without practice. Some have even learned to respond to a particular sound that signals feeding time." },
    ],
    prompt: "Which choice best describes how Text 2 relates to Text 1?",
    choices: [
      "Text 2 explains why goldfish are popular pets.",
      "Text 2 agrees that goldfish have very short memories.",
      "Text 2 describes how cartoons have changed people's views of goldfish.",
      "Text 2 presents evidence that contradicts the belief described in Text 1.",
    ],
    answer: "D",
    explanation:
      "Текст 1 — мнение о памяти в несколько секунд, текст 2 — опыты, где рыбки помнят навык месяцами. Это опровержение — D. B — наоборот, о популярности (A) и мультфильмах (C) текст 2 не говорит.",
  }),
  mcq({
    id: "rw-cross-text-024",
    skill: "cross-text",
    difficulty: "easy",
    passage: [
      { label: "Text 1", text: "Architect Ruslan Bekmuratov argues that new schools should be built with large windows. Natural light, he says, helps students stay alert and reduces the need for electric lighting." },
      { label: "Text 2", text: "A study of classrooms found that students in rooms with more daylight scored slightly higher on tests than students in rooms lit mainly by lamps. The researchers also found that classrooms with large windows used less electricity during the day." },
    ],
    prompt: "Based on the texts, how would the researchers in Text 2 most likely view Bekmuratov's argument in Text 1?",
    choices: [
      "As contradicted by their finding that daylight lowers test scores",
      "As consistent with their findings about daylight and electricity use",
      "As irrelevant, because their study did not involve schools",
      "As incorrect, because large windows increase electricity use",
    ],
    answer: "B",
    explanation:
      "Бекмуратов: свет помогает ученикам и экономит электричество. Исследование: при дневном свете оценки чуть выше и электричества тратится меньше. Данные согласуются с его аргументом — B. A и D противоречат тексту 2, а исследование как раз про классы (C).",
  }),
  mcq({
    id: "rw-cross-text-025",
    skill: "cross-text",
    difficulty: "medium",
    passage: [
      { label: "Text 1", text: "The Great Wall of China is often described as a single continuous barrier built to keep out invaders. In popular imagination, it stretches unbroken across mountains and deserts." },
      { label: "Text 2", text: "Historian Liang Wen points out that the structures called the Great Wall were built by different dynasties over roughly two thousand years. Many sections do not connect, and some were designed less to stop armies than to control trade and the movement of people." },
    ],
    prompt: "Based on the texts, how would Liang Wen (Text 2) most likely respond to the description in Text 1?",
    choices: [
      "By arguing that the wall was never used to defend against invaders",
      "By agreeing that the wall is one continuous structure built at one time",
      "By claiming that the wall was built mainly in deserts",
      "By noting that the popular image oversimplifies both the wall's structure and its purposes",
    ],
    answer: "D",
    explanation:
      "Популярный образ — одна сплошная стена против захватчиков. Лян Вэнь показывает: участки строили разные династии, многие не соединены, а цели были и другие (торговля, перемещение людей). Образ упрощает и устройство, и назначение — D. A — ловушка: «less to stop armies» не значит «никогда не защищала». B противоречит тексту 2, C нигде не сказано.",
  }),
  mcq({
    id: "rw-cross-text-026",
    skill: "cross-text",
    difficulty: "medium",
    passage: [
      { label: "Text 1", text: "Supporters of a four-day school week argue that it saves money on buses, heating, and meals. They also claim that students return on Monday more rested and ready to learn." },
      { label: "Text 2", text: "Education researcher Anel Mukhanova studied districts that switched to a four-day week. She found that the districts did save money, but students' math scores grew more slowly than in similar five-day districts, especially among younger students." },
    ],
    prompt: "Based on the texts, how would Mukhanova (Text 2) most likely respond to the supporters' claims in Text 1?",
    choices: [
      "She would accept the claim about saving money but question whether the schedule helps students learn.",
      "She would reject the claim that the four-day week saves money.",
      "She would argue that students in four-day districts are less rested.",
      "She would agree that the four-day week improves learning for younger students.",
    ],
    answer: "A",
    explanation:
      "У сторонников два довода: экономия и лучшая учёба. Муханова подтверждает экономию («did save money»), но показывает, что математика росла медленнее. Значит, первый довод она принимает, второй ставит под сомнение — A. B противоречит её данным, об отдыхе (C) она не говорит, D — наоборот.",
  }),
  mcq({
    id: "rw-cross-text-027",
    skill: "cross-text",
    difficulty: "medium",
    passage: [
      { label: "Text 1", text: "Many people assume that bilingual children fall behind in school because learning two languages confuses them. Some parents even stop speaking their home language to their children for this reason." },
      { label: "Text 2", text: "Linguist Saule Akhmetova reviewed decades of research on bilingual children. She found that while young bilinguals sometimes know fewer words in each language than monolingual children of the same age, their total vocabulary across both languages is usually similar or larger, and the gap in each language tends to close by the early school years." },
    ],
    prompt: "Based on the texts, how would Akhmetova (Text 2) most likely respond to the assumption described in Text 1?",
    choices: [
      "By agreeing that bilingual children remain behind throughout school",
      "By arguing that parents should stop speaking their home language",
      "By explaining that an early difference may be misleading because it disappears and does not reflect the children's total knowledge",
      "By claiming that monolingual children always have larger vocabularies",
    ],
    answer: "C",
    explanation:
      "Ахметова признаёт, что в каждом языке у малышей-билингвов может быть меньше слов, но в сумме — столько же или больше, и разрыв закрывается к началу школы. Значит, ранняя разница обманчива — C. A и D противоречат её выводам, B — вывод из ошибочного мнения текста 1, а не её.",
  }),
  mcq({
    id: "rw-cross-text-028",
    skill: "cross-text",
    difficulty: "hard",
    passage: [
      { label: "Text 1", text: "Biologist Maren Holt argues that the bright colors of many poison dart frogs evolved as warnings. Predators that try to eat a brightly colored, toxic frog quickly learn to avoid frogs that look like it, so the colors protect the frogs." },
      { label: "Text 2", text: "Some researchers note that in certain poison dart frog species, the brightest frogs are also the ones females most often choose as mates. In these species, color may have been shaped not only by predators but also by mate choice." },
    ],
    prompt: "Based on the texts, how would the researchers in Text 2 most likely respond to Holt's argument in Text 1?",
    choices: [
      "By suggesting that Holt's explanation may be incomplete for some species, since another factor could also have influenced the frogs' colors",
      "By arguing that predators do not learn to avoid brightly colored frogs",
      "By claiming that poison dart frogs are not actually toxic",
      "By agreeing that warning predators is the only reason the frogs are brightly colored",
    ],
    answer: "A",
    explanation:
      "Исследователи текста 2 пишут, что окраску могли формировать «not only by predators but also by mate choice». Они не отвергают Холт, а дополняют: её объяснение может быть неполным для некоторых видов — A. B и C противоречат тексту 1 и не утверждаются в тексте 2. D — наоборот: «only» исключает второй фактор.",
  }),
  mcq({
    id: "rw-cross-text-029",
    skill: "cross-text",
    difficulty: "hard",
    passage: [
      { label: "Text 1", text: "Many economists argue that raising the price of sugary drinks through a special tax reduces how much of those drinks people buy. They point to cities where sales of sugary drinks fell sharply after such taxes took effect." },
      { label: "Text 2", text: "Economist Darkhan Ospanov studied one city with a sugary-drink tax and found that sales inside the city did fall. However, sales in stores just outside the city limits rose by nearly the same amount, as many residents simply crossed the border to shop." },
    ],
    prompt: "Based on the texts, how would Ospanov (Text 2) most likely respond to the evidence cited in Text 1?",
    choices: [
      "He would argue that the tax caused people to buy more sugary drinks overall.",
      "He would caution that falling sales within a city may overstate the tax's effect if people buy the drinks elsewhere.",
      "He would deny that sales inside taxed cities fell after the tax took effect.",
      "He would agree that the drop in city sales proves people are drinking fewer sugary drinks.",
    ],
    answer: "B",
    explanation:
      "Экономисты текста 1 ссылаются на падение продаж в городах. Оспанов показывает: продажи внутри города упали, но почти столько же выросло за его границей. Значит, падение в городе может преувеличивать эффект налога — B. A — ловушка: рост снаружи «почти такой же», а не больший. C противоречит его данным, D — он как раз сомневается в этом выводе.",
  }),
  mcq({
    id: "rw-cross-text-030",
    skill: "cross-text",
    difficulty: "hard",
    passage: [
      { label: "Text 1", text: "Literary scholar Inès Moreau reads the novel's final scene, in which the heroine burns her old letters, as an act of liberation: by destroying the record of her past, Moreau argues, the heroine frees herself to begin a new life." },
      { label: "Text 2", text: "Critic Arman Tulegenov points out that earlier in the novel, the heroine copies each letter into a notebook before mailing it. Burning the originals in the final scene, he suggests, may therefore be less a break with the past than a private ritual, since the words themselves survive in the notebook she keeps." },
    ],
    prompt: "Based on the texts, how would Tulegenov (Text 2) most likely respond to Moreau's interpretation in Text 1?",
    choices: [
      "He would agree that the heroine destroys every record of her past.",
      "He would argue that the final scene never actually takes place.",
      "He would question the interpretation by pointing to a detail suggesting that the heroine has not truly erased her past.",
      "He would claim that the heroine burns the letters because she wants to hide them from another character.",
    ],
    answer: "C",
    explanation:
      "Моро: сжигая письма, героиня уничтожает прошлое и освобождается. Тулегенов напоминает деталь — она переписывала каждое письмо в тетрадь, значит, слова сохранились, и прошлое не стёрто. Это C. A противоречит его аргументу, B он не утверждает, а версии о том, что она прячет письма от кого-то (D), в тексте нет.",
  }),
];

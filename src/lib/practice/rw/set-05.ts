import "server-only";
import { mcq, PROMPTS } from "@/lib/course/build";
import type { Question } from "@/lib/sat/types";

/** Партия 5: Craft and Structure — слово по контексту, структура и цель, два текста (по 3 лёгких, средних и сложных). */
export const RW_SET_5: Question[] = [
  // ───────────── Words in Context
  mcq({
    id: "rw-words-012",
    skill: "words",
    difficulty: "easy",
    passage:
      "The museum's new exhibit was so ______ that visitors waited in line for over an hour, and the gallery had to extend its opening hours for the rest of the month.",
    prompt: PROMPTS.word,
    choices: ["popular", "brief", "costly", "outdated"],
    answer: "A",
    explanation:
      "Очередь больше часа и продлённые часы работы — выставка пользовалась спросом: popular. Brief (короткая) и outdated (устаревшая) не объясняют очередей, costly (дорогая) скорее отпугнула бы посетителей.",
  }),
  mcq({
    id: "rw-words-013",
    skill: "words",
    difficulty: "easy",
    passage:
      "Unlike her older brother, who spoke at length about every topic, Mariam was ______: she rarely said more than a few words, but each one was carefully chosen.",
    prompt: PROMPTS.word,
    choices: ["talkative", "careless", "concise", "nervous"],
    answer: "C",
    explanation:
      "«Unlike» противопоставляет её брату, который говорил долго; после двоеточия — немного слов, но точных. Это concise (краткая). Talkative — как раз брат, careless противоречит «carefully chosen», nervous ничем не подкреплено.",
  }),
  mcq({
    id: "rw-words-014",
    skill: "words",
    difficulty: "easy",
    passage:
      "After weeks of heavy rain, the river rose above its banks and began to ______ the low fields nearby, leaving farmers unable to plant their crops until summer.",
    prompt: PROMPTS.word,
    choices: ["irrigate", "survey", "border", "flood"],
    answer: "D",
    explanation:
      "Река вышла из берегов, и фермеры не могли сеять — поля затопило: flood. Irrigate (орошать) звучит как польза, а не беда; survey (обследовать) и border (граничить) не объясняют, почему нельзя сеять.",
  }),
  mcq({
    id: "rw-words-015",
    skill: "words",
    difficulty: "medium",
    passage:
      "Early reviews of the novel were ______, praising its vivid descriptions of village life while criticizing its slow pace and unconvincing ending.",
    prompt: PROMPTS.word,
    choices: ["enthusiastic", "mixed", "hostile", "anonymous"],
    answer: "B",
    explanation:
      "Отзывы одновременно хвалили (praising) и критиковали (criticizing) — значит, они были неоднозначными: mixed. Enthusiastic и hostile описывают только одну сторону, anonymous не связано с содержанием отзывов.",
  }),
  mcq({
    id: "rw-words-016",
    skill: "words",
    difficulty: "medium",
    passage:
      "Some critics dismissed the composer's use of folk melodies as a passing trend. Yet the influence of those melodies proved ______: decades later, younger composers were still borrowing from the same tunes.",
    prompt: PROMPTS.word,
    choices: ["controversial", "superficial", "sudden", "enduring"],
    answer: "D",
    explanation:
      "«Yet» противопоставляет мнению «мимолётная мода», а через десятилетия мелодии всё ещё заимствуют — влияние оказалось долговечным: enduring. Superficial (поверхностное) соглашается с критиками, controversial и sudden не связаны с длительностью.",
  }),
  mcq({
    id: "rw-words-017",
    skill: "words",
    difficulty: "medium",
    passage:
      "Engineer Tomás Reyes designed the footbridge to be ______ to the conditions of the canyon. Its cables loosen slightly in summer heat and tighten in winter cold, so the structure adjusts rather than cracks as temperatures change.",
    prompt: PROMPTS.word,
    choices: ["responsive", "vulnerable", "identical", "unrelated"],
    answer: "A",
    explanation:
      "Тросы ослабевают в жару и натягиваются в холод — мост подстраивается под условия: responsive (откликающийся, реагирующий). Vulnerable (уязвимый) противоречит «adjusts rather than cracks», identical и unrelated бессмысленны в контексте.",
  }),
  mcq({
    id: "rw-words-018",
    skill: "words",
    difficulty: "hard",
    passage:
      "Historian Leila Darwish argues that the merchants' letters, though written only to arrange shipments of cloth and spices, are far from ______ sources. Read closely, they reveal how traders judged one another's honesty, settled disputes, and built trust across great distances.",
    prompt: PROMPTS.word,
    choices: ["reliable", "personal", "trivial", "ancient"],
    answer: "C",
    explanation:
      "Письма писали по делу, но «far from ___»: при внимательном чтении они многое раскрывают о доверии и спорах. Значит, они далеко не незначительные: trivial. Reliable дало бы обратный смысл («далеко не надёжные»), personal и ancient не связаны со второй фразой о ценности писем.",
  }),
  mcq({
    id: "rw-words-019",
    skill: "words",
    difficulty: "hard",
    passage: [
      {
        intro: "The following text is from a short story. Helen has just arrived at her aunt's farmhouse.",
        text: "The house was plain and the furniture worn, yet everything had been arranged with such care that Helen found the rooms <u>arresting</u>; she paused in each doorway, unwilling to hurry past.",
      },
    ],
    prompt: PROMPTS.meaning("arresting"),
    choices: ["confining", "striking", "alarming", "delaying"],
    answer: "B",
    explanation:
      "Хелен останавливается в каждом дверном проёме и не хочет проходить мимо — комнаты её поразили, привлекли внимание: striking. Arresting здесь не «задерживающий под арест» (confining) и не «пугающий» (alarming): рядом сказано про заботу и уют. Delaying цепляется за буквальное «остановила», но комнаты не мешали ей идти — она сама не хотела спешить.",
  }),
  mcq({
    id: "rw-words-020",
    skill: "words",
    difficulty: "hard",
    passage:
      "Many assume that a city's street grid is the product of a single master plan. In fact, researcher Ana Lindqvist notes, most older cities grew ______, with lanes and squares added one by one as residents' needs changed over centuries.",
    prompt: PROMPTS.word,
    choices: ["uniformly", "deliberately", "rapidly", "piecemeal"],
    answer: "D",
    explanation:
      "«In fact» опровергает идею единого плана: улицы добавлялись по одной на протяжении веков — город рос по частям: piecemeal. Uniformly и deliberately как раз подходят к «единому плану», rapidly противоречит «over centuries».",
  }),

  // ───────────── Text Structure and Purpose
  mcq({
    id: "rw-structure-012",
    skill: "structure",
    difficulty: "easy",
    passage:
      "Honeybees cannot see the color red, but they can see ultraviolet light, which is invisible to humans. Many flowers that look plain to us have ultraviolet patterns on their petals. To a bee, these patterns work like arrows, pointing toward the center of the flower where nectar is found.",
    prompt: PROMPTS.purpose,
    choices: [
      "To argue that bees prefer red flowers to other flowers",
      "To explain how a feature of bee vision helps bees find nectar",
      "To compare the eyesight of bees with that of other insects",
      "To describe how flowers change color over time",
    ],
    answer: "B",
    explanation:
      "Текст рассказывает, что пчёлы видят ультрафиолет, а узоры на лепестках указывают им путь к нектару. Это B. Красный пчёлы как раз не видят (A), других насекомых (C) и смены цвета (D) в тексте нет.",
  }),
  mcq({
    id: "rw-structure-013",
    skill: "structure",
    difficulty: "easy",
    passage:
      "For years, the town library had closed at 5 p.m., when most working adults were still at their jobs. Last spring, the library began staying open until 9 p.m. three nights a week. Since then, the number of adults who visit after work has more than doubled.",
    prompt: PROMPTS.structure,
    choices: [
      "It describes two libraries and explains why one is more popular.",
      "It presents an argument and then lists objections to it.",
      "It describes a library's history from its founding to the present.",
      "It identifies a limitation, describes a change, and reports a result of that change.",
    ],
    answer: "D",
    explanation:
      "Три шага: ограничение (закрывалась в 5, когда люди на работе) → изменение (открыта до 9) → результат (взрослых посетителей вдвое больше). Это D. Библиотека одна (A), возражений нет (B), истории с основания тоже нет (C).",
  }),
  mcq({
    id: "rw-structure-014",
    skill: "structure",
    difficulty: "easy",
    passage:
      "Many people believe that camels store water in their humps. <u>In fact, a camel's hump is made mostly of fat, which the animal can break down for energy when food is scarce.</u> Camels survive long periods without drinking because their bodies lose very little water.",
    prompt: PROMPTS.function,
    choices: [
      "It corrects a common belief mentioned in the previous sentence.",
      "It explains why camels need to drink large amounts of water.",
      "It introduces a debate among scientists about camel behavior.",
      "It describes how camels find food in the desert.",
    ],
    answer: "A",
    explanation:
      "Первое предложение — распространённое мнение (горб хранит воду), подчёркнутое начинается с «In fact» и поправляет его: в горбе жир. Это A. Текст говорит обратное B (верблюды мало теряют воды), спора учёных (C) и поиска еды (D) нет.",
  }),
  mcq({
    id: "rw-structure-015",
    skill: "structure",
    difficulty: "medium",
    passage: [
      {
        intro: "The following text is from a short story.",
        text: "The train had been late, the hotel had lost his reservation, and rain had soaked through his only coat. Yet when Daniel finally sat down by the window of the small café and saw the harbor lights flickering through the mist, he felt, for the first time in months, entirely at peace.",
      },
    ],
    prompt: PROMPTS.structure,
    choices: [
      "It describes a character's plans and then explains why they fail.",
      "It compares two places that a character visits on the same day.",
      "It lists a series of setbacks and then presents a character's unexpectedly calm reaction.",
      "It introduces a conflict between two characters and then resolves it.",
    ],
    answer: "C",
    explanation:
      "Сначала — цепочка неудач (поезд, отель, дождь), затем «Yet» и неожиданное спокойствие героя у окна кафе. Это C. Планов героя (A) и сравнения двух мест (B) в тексте нет, второго персонажа тоже нет (D).",
  }),
  mcq({
    id: "rw-structure-016",
    skill: "structure",
    difficulty: "medium",
    passage:
      "Sea otters spend much of their time eating sea urchins, which feed on kelp. <u>Where otters disappeared in the 1800s, urchin populations grew rapidly and stripped large areas of kelp forest bare.</u> When otters later returned to some of these coasts, the kelp forests recovered, along with the fish that shelter in them.",
    prompt: PROMPTS.function,
    choices: [
      "It explains why sea otters disappeared from certain coasts.",
      "It shows what happened when otters were absent, supporting the idea that otters protect kelp forests.",
      "It describes a method scientists used to count sea urchins.",
      "It presents an exception to the pattern described in the rest of the text.",
    ],
    answer: "B",
    explanation:
      "Подчёркнутое предложение показывает последствия исчезновения выдр: ежи размножились и съели водоросли. Вместе с концом текста (выдры вернулись — лес восстановился) это доказывает роль выдр. Это B. Причины исчезновения (A) и метода подсчёта (C) нет, а предложение не исключение, а часть общей картины (D).",
  }),
  mcq({
    id: "rw-structure-017",
    skill: "structure",
    difficulty: "medium",
    passage:
      "Linguist Farida Nurlanova studies whistled languages, in which speakers communicate by whistling the melody and rhythm of spoken words. Such languages have developed in mountainous regions and dense forests around the world. In these places, a whistle can carry several kilometers, much farther than a shout, allowing people to talk across valleys without walking to meet one another.",
    prompt: PROMPTS.purpose,
    choices: [
      "To explain why whistled languages tend to develop in certain kinds of environments",
      "To argue that whistled languages are easier to learn than spoken languages",
      "To describe how Nurlanova first became interested in linguistics",
      "To show that whistled languages are disappearing in mountainous regions",
    ],
    answer: "A",
    explanation:
      "Текст называет, где возникают свистовые языки (горы, леса), и объясняет почему: свист слышно дальше крика. Это A. Сравнения сложности изучения (B), биографии Нурлановой (C) и исчезновения языков (D) в тексте нет.",
  }),
  mcq({
    id: "rw-structure-018",
    skill: "structure",
    difficulty: "hard",
    passage:
      "Economists have long noted that people tend to value objects more once they own them. In one classic type of experiment, participants given a mug ask for a higher price to sell it than other participants are willing to pay for the same mug. Psychologist Arjun Mehta, however, points out that this gap shrinks considerably when sellers are professional traders, suggesting that experience may weaken the effect.",
    prompt: PROMPTS.structure,
    choices: [
      "It introduces a theory, presents evidence that disproves it, and proposes an alternative.",
      "It describes an experiment and then explains why its results were never repeated.",
      "It compares two economists' interpretations of the same experiment.",
      "It describes a tendency, gives an example of how it is observed, and notes a circumstance that may limit it.",
    ],
    answer: "D",
    explanation:
      "Структура: склонность (ценим своё больше) → пример эксперимента с кружкой → оговорка Мехты: у профессионалов эффект слабее. Это D. A — ловушка: Мехта не опровергает эффект и не предлагает другую теорию, он лишь говорит, что опыт может его ослабить. Повторяемости (B) и двух экономистов (C) в тексте нет.",
  }),
  mcq({
    id: "rw-structure-019",
    skill: "structure",
    difficulty: "hard",
    passage: [
      {
        intro: "The following text is from an essay about walking in the countryside.",
        text: "I have heard it said that a walk without a destination is a walk wasted. <u>I would answer that the destination is precisely what spoils most walks</u>, for the walker who hurries toward some distant hill sees nothing of the hedges, the birds, or the changing sky along the way.",
      },
    ],
    prompt: PROMPTS.function,
    choices: [
      "It summarizes a view that the author shares with most other walkers.",
      "It describes a specific walk that the author once took.",
      "It responds to an opinion by reversing its central claim.",
      "It introduces a list of destinations the author recommends.",
    ],
    answer: "C",
    explanation:
      "Автор приводит мнение «прогулка без цели — потерянная», а подчёркнутое отвечает на него, переворачивая: именно цель портит прогулку. Это C. A — наоборот: автор не согласен с мнением. Конкретной прогулки (B) и списка мест (D) в тексте нет.",
  }),
  mcq({
    id: "rw-structure-020",
    skill: "structure",
    difficulty: "hard",
    passage:
      "Paleontologists once pictured the largest dinosaurs as slow, cold-blooded creatures similar to oversized lizards. Studies of bone tissue have complicated that picture: the bones of many large dinosaurs show growth patterns resembling those of fast-growing birds and mammals. Still, researchers caution that growth rate alone cannot settle how dinosaurs regulated their body temperature, since some modern reptiles also grow quickly when food is plentiful.",
    prompt: PROMPTS.purpose,
    choices: [
      "To discuss evidence that has challenged an older view while noting a limit on what that evidence shows",
      "To argue that large dinosaurs were warm-blooded like modern mammals",
      "To explain why paleontologists have stopped studying dinosaur bones",
      "To describe how modern reptiles regulate their body temperature",
    ],
    answer: "A",
    explanation:
      "Старое представление (медленные «ящерицы») → данные о костях, которые его усложняют → оговорка: по скорости роста нельзя окончательно судить о теплокровности. Это A. B — ловушка: текст прямо предупреждает, что такой вывод пока нельзя сделать. Изучение костей не прекращалось (C), рептилии упомянуты лишь как пример (D).",
  }),

  // ───────────── Cross-Text Connections
  mcq({
    id: "rw-cross-text-011",
    skill: "cross-text",
    difficulty: "easy",
    passage: [
      { label: "Text 1", text: "Some schools have begun requiring students to lock away their phones during the school day. Supporters say that without the constant distraction of notifications, students pay closer attention in class and talk more with one another at lunch." },
      { label: "Text 2", text: "Critics of phone bans argue that phones can be useful learning tools. Students use them to look up unfamiliar words, take photos of notes on the board, and contact their parents in an emergency. Banning phones entirely, critics say, removes these benefits along with the distractions." },
    ],
    prompt: "Based on the texts, how would the critics in Text 2 most likely respond to the supporters' view in Text 1?",
    choices: [
      "By agreeing that phones offer no real benefits to students",
      "By arguing that notifications are not actually distracting",
      "By pointing out that a ban would also eliminate useful ways students rely on phones",
      "By claiming that students talk less at lunch when phones are banned",
    ],
    answer: "C",
    explanation:
      "Критики не спорят с тем, что телефоны отвлекают, но говорят, что запрет убирает и пользу — словарь, фото доски, связь с родителями. Это C. A противоречит тексту 2, B критики не утверждают, о разговорах за обедом (D) они не говорят.",
  }),
  mcq({
    id: "rw-cross-text-012",
    skill: "cross-text",
    difficulty: "easy",
    passage: [
      { label: "Text 1", text: "Ecologist Dana Whitfield argues that planting a single fast-growing tree species is the most efficient way to restore cleared forests. Such trees provide shade quickly and begin absorbing carbon within a few years." },
      { label: "Text 2", text: "Forests restored with a single tree species often support far fewer birds, insects, and fungi than natural forests do. Planting a mix of native species takes longer, but it produces forests that are home to a much wider variety of life." },
    ],
    prompt: "Based on the texts, how would the author of Text 2 most likely respond to Whitfield's argument in Text 1?",
    choices: [
      "By agreeing that single-species planting is the best approach in every situation",
      "By noting that the efficiency Whitfield describes may come at the cost of biodiversity",
      "By arguing that fast-growing trees do not absorb carbon",
      "By claiming that cleared forests cannot be restored at all",
    ],
    answer: "B",
    explanation:
      "Автор текста 2 признаёт, что смешанная посадка медленнее, но говорит, что лес из одного вида беднее жизнью. То есть эффективность Уитфилд достигается ценой разнообразия — B. A противоречит тексту 2, про углерод (C) автор не спорит, а восстановление он считает возможным (D).",
  }),
  mcq({
    id: "rw-cross-text-013",
    skill: "cross-text",
    difficulty: "easy",
    passage: [
      { label: "Text 1", text: "Many music teachers insist that beginners learn to read sheet music before anything else. Reading notes, they argue, gives students a foundation that makes every later skill easier to learn." },
      { label: "Text 2", text: "Music teacher Pavel Ostrov has his beginning students play simple songs by ear for several months before introducing written notes. He finds that students who start this way stay motivated longer, because they are making real music from their very first lesson." },
    ],
    prompt: "Which choice best describes how Text 2 relates to Text 1?",
    choices: [
      "Text 2 provides evidence that reading sheet music is too difficult for most beginners.",
      "Text 2 explains why teachers in Text 1 have stopped teaching sheet music.",
      "Text 2 agrees with Text 1 that sheet music should come first.",
      "Text 2 describes an approach that differs from the one recommended in Text 1.",
    ],
    answer: "D",
    explanation:
      "Учителя в тексте 1 начинают с нот, Остров — с игры на слух и вводит ноты позже. Это другой подход — D. Остров не говорит, что ноты слишком трудны (A), учителя из текста 1 ничего не прекращали (B), C прямо противоречит тексту 2.",
  }),
  mcq({
    id: "rw-cross-text-014",
    skill: "cross-text",
    difficulty: "medium",
    passage: [
      { label: "Text 1", text: "The ancient city of Mohenjo-daro had covered drains running beneath its streets, an unusual feature for its time. Many archaeologists have concluded that the city must have had a strong central government capable of planning and paying for such a system." },
      { label: "Text 2", text: "Archaeologist Imran Qureshi notes that no palaces, royal tombs, or monuments to rulers have been found at Mohenjo-daro. He suggests that the drains could instead have been built and maintained through cooperation among neighborhoods, without a powerful ruler directing the work." },
    ],
    prompt: "Based on the texts, how would Qureshi (Text 2) most likely respond to the conclusion of the archaeologists in Text 1?",
    choices: [
      "He would argue that the drains do not necessarily show that a strong central government existed.",
      "He would agree that the drains prove the city was governed by a powerful ruler.",
      "He would claim that Mohenjo-daro did not actually have covered drains.",
      "He would argue that the drains were built long after the city was abandoned.",
    ],
    answer: "A",
    explanation:
      "Археологи текста 1 делают вывод «дренаж → сильная власть». Куреши указывает, что следов правителей нет, и предлагает другое объяснение — сотрудничество кварталов. Значит, дренаж не обязательно доказывает сильную власть — A. B противоположно, существование дренажа он не оспаривает (C), о времени постройки речи нет (D).",
  }),
  mcq({
    id: "rw-cross-text-015",
    skill: "cross-text",
    difficulty: "medium",
    passage: [
      { label: "Text 1", text: "Writers who keep a daily journal often say the habit improves their published work. Writing every day, even when inspiration is absent, trains them to find words quickly and to notice small details worth recording." },
      { label: "Text 2", text: "Novelist Sun-hee Park kept a daily journal for ten years. She agrees that it sharpened her eye for detail, but she warns that it also tempted her to describe every passing thought. Only when she began revising her journal entries ruthlessly did her novels become tighter and more focused." },
    ],
    prompt: "Based on the texts, how would Park (Text 2) most likely respond to the claim in Text 1 about journaling?",
    choices: [
      "She would reject the claim, arguing that journaling harmed her writing in every way.",
      "She would argue that journaling is useful only for writers of nonfiction.",
      "She would partly accept the claim but add that journaling can also create a habit writers need to correct.",
      "She would claim that inspiration is necessary before any writing can begin.",
    ],
    answer: "C",
    explanation:
      "Пак соглашается (she agrees), что дневник развил внимание к деталям, но предупреждает о минусе — привычке записывать всё подряд, которую пришлось исправлять правкой. Частичное согласие с оговоркой — C. A слишком категорично, о нон-фикшне (B) и вдохновении (D) она не говорит.",
  }),
  mcq({
    id: "rw-cross-text-016",
    skill: "cross-text",
    difficulty: "medium",
    passage: [
      { label: "Text 1", text: "Octopuses can change the color and texture of their skin in a fraction of a second. Because they are also skilled at solving puzzles in laboratory tanks, many researchers describe octopuses as among the most intelligent invertebrates." },
      { label: "Text 2", text: "Marine biologist Rhea Castillo cautions against judging octopus intelligence mainly by how they perform in tanks. In the wild, she observes, octopuses use shells and coconut halves as portable shelters, a behavior that may reveal more about their problem-solving than any laboratory puzzle can." },
    ],
    prompt: "Which choice best describes the relationship between the two texts?",
    choices: [
      "Text 2 argues that octopuses are less intelligent than Text 1 suggests.",
      "Text 2 questions the kind of evidence Text 1 relies on and points to another source of evidence.",
      "Text 2 explains how octopuses change the color of their skin.",
      "Text 2 provides laboratory results that confirm the claim in Text 1.",
    ],
    answer: "B",
    explanation:
      "Кастильо не спорит, что осьминоги умны, а предлагает судить об этом не по задачкам в аквариуме, а по поведению в природе (укрытия из раковин). Это сомнение в типе доказательств и указание на другой источник — B. A — ловушка: умнее или глупее, она не говорит. Окраска (C) — тема текста 1, лабораторных данных (D) в тексте 2 нет.",
  }),
  mcq({
    id: "rw-cross-text-017",
    skill: "cross-text",
    difficulty: "medium",
    passage: [
      { label: "Text 1", text: "When one midsize city added protected bus lanes on several major streets, average bus travel times fell noticeably. Transit planners concluded that dedicated lanes are an effective way to make buses faster and more attractive to riders." },
      { label: "Text 2", text: "Transportation researcher Olga Vance studied bus lanes in a dozen cities. She found that lanes reduced travel times only where they were enforced; in cities where cars and delivery trucks regularly used the lanes, buses moved hardly any faster than before." },
    ],
    prompt: "Based on the texts, how would Vance (Text 2) most likely respond to the planners' conclusion in Text 1?",
    choices: [
      "She would argue that bus lanes slow buses down in most cities.",
      "She would claim that travel times in that city did not actually fall.",
      "She would argue that buses are less attractive to riders than cars are.",
      "She would suggest that the lanes' effectiveness depends on whether other vehicles are kept out of them.",
    ],
    answer: "D",
    explanation:
      "Вэнс выяснила, что выделенные полосы помогают только там, где их соблюдают. Значит, вывод планировщиков верен с условием — D. Она не говорит, что полосы замедляют автобусы (A), не оспаривает данные по этому городу (B) и не сравнивает привлекательность автобусов и машин (C).",
  }),
  mcq({
    id: "rw-cross-text-018",
    skill: "cross-text",
    difficulty: "hard",
    passage: [
      { label: "Text 1", text: "Many historians describe the printing press as the main force that spread literacy across Europe in the 1500s. Printed books were far cheaper than handwritten ones, so for the first time large numbers of ordinary people could afford to own them." },
      { label: "Text 2", text: "Historian Marguerite Lacoste points out that in several regions, the share of people able to read began rising decades before printing presses arrived, driven by the growth of trade and the need to keep written accounts. In her view, printing accelerated a change that was already under way rather than starting it." },
    ],
    prompt: "Based on the texts, how would Lacoste (Text 2) most likely characterize the view of the historians in Text 1?",
    choices: [
      "As overstating the role of the printing press in a change that had other, earlier causes",
      "As correct in identifying the printing press as the only cause of rising literacy",
      "As mistaken in claiming that printed books were cheaper than handwritten ones",
      "As ignoring evidence that literacy declined after printing presses arrived",
    ],
    answer: "A",
    explanation:
      "Историки текста 1 называют печать главной силой. Лакост показывает, что грамотность росла и раньше (из-за торговли), а печать лишь ускорила процесс. Значит, роль печати преувеличена — A. B противоречит её позиции, цену книг (C) она не оспаривает, о спаде грамотности (D) речи нет. Тонкость: Лакост не отрицает влияние печати, она спорит только со словом «главная».",
  }),
  mcq({
    id: "rw-cross-text-019",
    skill: "cross-text",
    difficulty: "hard",
    passage: [
      { label: "Text 1", text: "In a study of office workers, those who took short breaks every hour reported feeling less tired at the end of the day than those who worked without stopping. The researchers recommended that employers encourage frequent breaks to protect workers' well-being." },
      { label: "Text 2", text: "Psychologist Kwame Asante notes that the workers in such studies usually choose for themselves whether to take breaks. People who already feel energetic and in control of their schedules may be more likely to take breaks in the first place, so the breaks themselves might not be what makes them feel less tired." },
    ],
    prompt: "Based on the texts, how would Asante (Text 2) most likely respond to the researchers' recommendation in Text 1?",
    choices: [
      "He would argue that breaks make workers more tired, not less.",
      "He would caution that the study's results might reflect differences between the workers rather than an effect of the breaks.",
      "He would agree that the study proves breaks reduce tiredness.",
      "He would claim that office workers rarely take breaks during the day.",
    ],
    answer: "B",
    explanation:
      "Асанте указывает: работники сами решали, делать ли перерывы, и бодрые люди могли чаще их делать. Тогда разница в усталости может объясняться самими людьми, а не перерывами (корреляция ≠ причина). Это B. Он не утверждает обратный эффект (A), не соглашается, что исследование что-то доказывает (C), и не говорит о редкости перерывов (D).",
  }),
  mcq({
    id: "rw-cross-text-020",
    skill: "cross-text",
    difficulty: "hard",
    passage: [
      { label: "Text 1", text: "Critics have often praised the painter Yuki Tanabe for the realism of her portraits, noting that her subjects look so lifelike they seem ready to speak. For these critics, her achievement lies in capturing exactly what the eye sees." },
      { label: "Text 2", text: "Art historian Nikolai Brandt argues that Tanabe's portraits are less faithful to appearance than they seem. Comparing the paintings with photographs of her sitters, he found that she consistently enlarged their eyes and softened the lines of their faces. The lifelike effect, Brandt suggests, comes from these careful alterations, not from exact copying." },
    ],
    prompt: "Based on the texts, how would Brandt (Text 2) most likely respond to the critics' explanation in Text 1 of Tanabe's achievement?",
    choices: [
      "He would deny that Tanabe's portraits appear lifelike to viewers.",
      "He would agree that Tanabe copied her subjects' features exactly.",
      "He would accept that the portraits seem lifelike but attribute that quality to deliberate changes rather than precise reproduction.",
      "He would argue that photographs are a more valuable art form than painted portraits.",
    ],
    answer: "C",
    explanation:
      "Брандт не спорит с тем, что портреты выглядят живыми, но объясняет это иначе: эффект создают намеренные изменения (глаза крупнее, черты мягче), а не точное копирование. Это C. A — ловушка: эффект «живости» он признаёт. B противоречит его сравнению с фотографиями, о ценности фотографии (D) он не говорит.",
  }),
];

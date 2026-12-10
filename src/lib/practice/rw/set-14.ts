import "server-only";
import { mcq, PROMPTS } from "@/lib/course/build";
import type { Question } from "@/lib/sat/types";

/** Партия 14: Craft and Structure — слово по контексту, структура и цель, два текста (по 10 задач). */
export const RW_SET_14: Question[] = [
  // ───────────── Words in Context
  mcq({
    id: "rw-words-041",
    skill: "words",
    difficulty: "easy",
    passage:
      "The old bridge was so ______ that city engineers closed it to cars and allowed only pedestrians to cross until repairs could be made.",
    prompt: PROMPTS.word,
    choices: ["modern", "popular", "wide", "unsafe"],
    answer: "D",
    explanation:
      "Мост закрыли для машин до ремонта — он был опасен: unsafe. Modern противоречит «old» и ремонту, popular и wide не объясняют закрытие.",
  }),
  mcq({
    id: "rw-words-042",
    skill: "words",
    difficulty: "easy",
    passage:
      "Aigerim is known for being ______: she arrives early to every meeting, answers messages within minutes, and has never missed a deadline.",
    prompt: PROMPTS.word,
    choices: ["forgetful", "reliable", "secretive", "impatient"],
    answer: "B",
    explanation:
      "Приходит заранее, быстро отвечает, не срывает сроки — на неё можно положиться: reliable. Forgetful — наоборот, secretive и impatient не связаны с перечисленным.",
  }),
  mcq({
    id: "rw-words-043",
    skill: "words",
    difficulty: "easy",
    passage:
      "Because the desert receives almost no rain for most of the year, the few plants that grow there must ______ water whenever they can, storing it in thick leaves and stems.",
    prompt: PROMPTS.word,
    choices: ["conserve", "waste", "avoid", "release"],
    answer: "A",
    explanation:
      "Дождей почти нет, растения запасают воду в листьях и стеблях — они её берегут: conserve. Waste и release — противоположность, avoid бессмысленно: вода им нужна.",
  }),
  mcq({
    id: "rw-words-044",
    skill: "words",
    difficulty: "medium",
    passage:
      "Although the explorer's journals describe the expedition in heroic terms, letters from other members of the group ______ that account, revealing frequent arguments, poor planning, and several near disasters.",
    prompt: PROMPTS.word,
    choices: ["confirm", "summarize", "contradict", "inspire"],
    answer: "C",
    explanation:
      "«Although»: в дневниках — героизм, в письмах — ссоры и плохое планирование. Письма противоречат дневникам: contradict. Confirm — наоборот, summarize и inspire не передают противоречия.",
  }),
  mcq({
    id: "rw-words-045",
    skill: "words",
    difficulty: "medium",
    passage:
      "Researchers had hoped the new treatment would work quickly, but its effects proved ______: patients showed little change in the first month, and real improvement appeared only after several months of use.",
    prompt: PROMPTS.word,
    choices: ["gradual", "immediate", "harmful", "temporary"],
    answer: "A",
    explanation:
      "Надеялись на быстрый эффект, но первый месяц почти без изменений, улучшение — через месяцы: эффект постепенный, gradual. Immediate — то, на что надеялись. Harmful и temporary не следуют из текста.",
  }),
  mcq({
    id: "rw-words-046",
    skill: "words",
    difficulty: "medium",
    passage:
      "The museum's director wanted the new building to ______ its surroundings rather than dominate them, so the architects used local stone and kept the roofline lower than the nearby trees.",
    prompt: PROMPTS.word,
    choices: ["overshadow", "replace", "ignore", "complement"],
    answer: "D",
    explanation:
      "Местный камень, крыша ниже деревьев — здание должно гармонировать с окружением, а не подавлять его: complement. Overshadow и replace — то самое «dominate», которого избегали, ignore противоречит учёту окружения.",
  }),
  mcq({
    id: "rw-words-047",
    skill: "words",
    difficulty: "medium",
    passage:
      "Many early critics found the playwright's dialogue ______, complaining that her characters spoke in short, broken sentences and often left thoughts unfinished. Later audiences, however, recognized this style as a realistic portrait of how people actually talk.",
    prompt: PROMPTS.word,
    choices: ["poetic", "disjointed", "formal", "humorous"],
    answer: "B",
    explanation:
      "Критики жаловались на короткие обрывистые фразы и недосказанные мысли — диалоги казались им бессвязными: disjointed. Poetic и formal противоречат описанию, humorous не связано с жалобой.",
  }),
  mcq({
    id: "rw-words-048",
    skill: "words",
    difficulty: "hard",
    passage:
      "Historian Kamila Rakhimova argues that the treaty's importance has been ______. Although it is often described as ending the conflict, she notes, fighting continued in several regions for years afterward, and the treaty's main terms were rarely enforced.",
    prompt: PROMPTS.word,
    choices: ["underestimated", "documented", "overstated", "forgotten"],
    answer: "C",
    explanation:
      "Договор называют концом войны, а бои шли ещё годы, и условия почти не соблюдались — значит, его значение преувеличено: overstated. Underestimated — наоборот. Documented не выражает оценки. Forgotten противоречит тому, что договор «often described».",
  }),
  mcq({
    id: "rw-words-049",
    skill: "words",
    difficulty: "hard",
    passage: [
      {
        intro: "The following text is from a short story. Nurlan has just moved into his late grandfather's house.",
        text: "The rooms still held his grandfather's habits: the chair angled toward the window, the pencil worn short beside the crossword, the radio tuned to a station that played only old songs. Nurlan found he could not bring himself to <u>disturb</u> any of it, as though moving the chair might erase the last trace of the man who had sat there.",
      },
    ],
    prompt: PROMPTS.meaning("disturb"),
    choices: ["worry", "interrupt", "criticize", "rearrange"],
    answer: "D",
    explanation:
      "Нурлан не может сдвинуть кресло и вещи деда — «disturb» здесь значит переставить, нарушить порядок: rearrange. Worry (беспокоить человека) и interrupt (прерывать) — другие значения слова. Criticize не подходит к предметам.",
  }),
  mcq({
    id: "rw-words-050",
    skill: "words",
    difficulty: "hard",
    passage:
      "Biologists once regarded the tiny worms living in deep-sea mud as ______ to understanding the ocean, rarely bothering to count or study them. Recent research has shown, however, that these worms mix and aerate vast amounts of sediment, shaping the chemistry of the seafloor itself.",
    prompt: PROMPTS.word,
    choices: ["peripheral", "essential", "harmful", "visible"],
    answer: "A",
    explanation:
      "Червей почти не изучали — их считали неважными, второстепенными: peripheral. «However» и новые данные показывают обратное. Essential — вывод новых исследований, а не старый взгляд. Harmful и visible не связаны с тем, что их не изучали.",
  }),

  // ───────────── Text Structure and Purpose
  mcq({
    id: "rw-structure-041",
    skill: "structure",
    difficulty: "easy",
    passage:
      "Snow is not as white as it seems. Each snowflake is made of clear ice crystals. Snow looks white because its many crystal surfaces scatter all colors of sunlight in every direction, and when all colors reach our eyes together, we see white.",
    prompt: PROMPTS.purpose,
    choices: [
      "To explain why snow appears white even though ice crystals are clear",
      "To argue that snow is more beautiful than rain",
      "To describe how snowflakes form in clouds",
      "To compare snow in different parts of the world",
    ],
    answer: "A",
    explanation:
      "Текст объясняет, почему снег белый, хотя кристаллы прозрачные: свет рассеивается. Это A. Сравнения с дождём (B), образования снежинок (C) и снега в разных странах (D) нет.",
  }),
  mcq({
    id: "rw-structure-042",
    skill: "structure",
    difficulty: "easy",
    passage:
      "Every year, the village of Kokzhar held a horse race across the steppe. In 2010, the race was canceled because too few riders signed up. Two years later, a group of young residents revived it, adding a music festival and food stalls. Today, the event draws visitors from across the region.",
    prompt: PROMPTS.structure,
    choices: [
      "It explains how horses are trained for long races.",
      "It compares two different villages and their traditions.",
      "It traces the history of an event, including its decline and revival.",
      "It argues that horse races should be replaced with music festivals.",
    ],
    answer: "C",
    explanation:
      "История скачек: традиция → отмена в 2010 году → возрождение → популярность сегодня. Это C. О тренировке лошадей (A) и второй деревне (B) речи нет, фестиваль добавили к скачкам, а не вместо них (D).",
  }),
  mcq({
    id: "rw-structure-043",
    skill: "structure",
    difficulty: "easy",
    passage:
      "Owls can turn their heads much farther than people can—up to about 270 degrees. <u>Unlike human eyes, an owl's eyes are fixed in place and cannot move within their sockets.</u> To look around, an owl must therefore turn its entire head.",
    prompt: PROMPTS.function,
    choices: [
      "It describes how owls hunt at night.",
      "It explains why owls have such large eyes.",
      "It argues that owls see better than humans do.",
      "It gives a fact that explains why owls need to turn their heads so far.",
    ],
    answer: "D",
    explanation:
      "Глаза совы неподвижны в глазницах, поэтому (therefore) ей приходится поворачивать всю голову. Подчёркнутое объясняет причину — D. Об охоте (A), размере глаз (B) и остроте зрения (C) речи нет.",
  }),
  mcq({
    id: "rw-structure-044",
    skill: "structure",
    difficulty: "easy",
    passage:
      "Many people think that bats are blind. In fact, all bat species can see, and some see quite well. Many bats also use echolocation: they make high-pitched sounds and listen for echoes, which helps them find insects in complete darkness.",
    prompt: PROMPTS.purpose,
    choices: [
      "To explain why bats sleep during the day",
      "To correct a common misconception about bats and describe how some bats find food",
      "To argue that bats are dangerous to humans",
      "To compare the hearing of bats with that of other animals",
    ],
    answer: "B",
    explanation:
      "Сначала опровергается мнение «летучие мыши слепые», затем — как они находят насекомых эхолокацией. Это B. О сне днём (A), опасности (C) и слухе других животных (D) речи нет.",
  }),
  mcq({
    id: "rw-structure-045",
    skill: "structure",
    difficulty: "medium",
    passage:
      "When the town of Shalkar replaced its streetlights with LED lamps, officials expected to save money on electricity, and they did. <u>They did not expect, however, that residents would complain that the new lights were too harsh and bright.</u> The town eventually added shades that softened the light while keeping most of the savings.",
    prompt: PROMPTS.function,
    choices: [
      "It explains why the town decided to replace its streetlights.",
      "It introduces an unexpected problem that the town later addressed.",
      "It shows that the LED lamps did not save money.",
      "It describes how LED lamps are manufactured.",
    ],
    answer: "B",
    explanation:
      "Экономия была ожидаемой, а подчёркнутое вводит неожиданную проблему — жалобы на резкий свет, которую потом решили абажурами. Это B. Причина замены — в первом предложении (A), деньги сэкономили (C), о производстве (D) нет.",
  }),
  mcq({
    id: "rw-structure-046",
    skill: "structure",
    difficulty: "medium",
    passage:
      "Researchers studying penguin colonies in Antarctica once relied on counting birds from the ground, a slow and dangerous task. Today, they increasingly use satellite images, in which the brown stains left by penguin droppings on the ice are visible from space. By measuring the size of these stains, scientists can estimate the size of colonies that no researcher has ever visited.",
    prompt: PROMPTS.structure,
    choices: [
      "It describes a problem with penguin colonies and proposes a way to protect them.",
      "It compares the behavior of penguins in different parts of Antarctica.",
      "It describes an older research method and then explains a newer one and its advantages.",
      "It argues that satellite images are less accurate than ground counts.",
    ],
    answer: "C",
    explanation:
      "Сначала старый метод (подсчёт с земли, медленно и опасно), затем новый (спутники по пятнам помёта) и его преимущество — можно оценить колонии, где никто не был. Это C. Защиты колоний (A), сравнения поведения (B) и утверждения о меньшей точности (D) нет.",
  }),
  mcq({
    id: "rw-structure-047",
    skill: "structure",
    difficulty: "medium",
    passage: [
      {
        intro: "The following text is from a short story.",
        text: "For weeks, Dina had practiced the piano piece every evening, stumbling over the same difficult passage. On the morning of the recital, her hands shook so badly she could barely button her coat. Yet when she sat down at the piano and played the first notes, the shaking stopped, and the difficult passage flowed as if she had always known it.",
      },
    ],
    prompt: PROMPTS.structure,
    choices: [
      "It describes a character's struggle and nervousness and then her unexpected success.",
      "It explains why the character decided to stop playing the piano.",
      "It compares two pianists preparing for the same recital.",
      "It describes a disagreement between a character and her teacher.",
    ],
    answer: "A",
    explanation:
      "Недели трудностей с пассажем, дрожь в руках утром — и неожиданно лёгкое исполнение (Yet). Это A. Она не бросает музыку (B), второго пианиста (C) и учителя (D) в тексте нет.",
  }),
  mcq({
    id: "rw-structure-048",
    skill: "structure",
    difficulty: "hard",
    passage:
      "Economic historians have often treated the arrival of railways in the nineteenth century as the main reason that distant regions became connected to national markets. Historian Pavel Sorokin does not deny the railways' importance. He points out, though, that in several regions, local merchants had already built networks of roads, river barges, and seasonal fairs that linked villages to cities decades earlier; the railways, he argues, often followed routes those merchants had already established.",
    prompt: PROMPTS.purpose,
    choices: [
      "To argue that railways had no effect on nineteenth-century markets",
      "To describe how railway lines were built across difficult terrain",
      "To explain why seasonal fairs disappeared after railways arrived",
      "To present a historian's view that adds earlier trade networks to the usual account of how regions became connected",
    ],
    answer: "D",
    explanation:
      "Сорокин не отрицает роль железных дорог, но добавляет: торговые сети существовали раньше, и дороги часто шли по их маршрутам. Это дополнение к привычному объяснению — D. A — ловушка: «does not deny the railways' importance». B и C в тексте не обсуждаются.",
  }),
  mcq({
    id: "rw-structure-049",
    skill: "structure",
    difficulty: "hard",
    passage:
      "The poet's early work is full of bright images of her coastal hometown: gulls, fishing boats, the smell of salt. <u>After she moved inland in her forties, the sea all but disappears from her poems, replaced by dry fields and distant mountains.</u> Critic Zarina Abenova argues, however, that the sea never truly vanishes; it returns in the poet's rhythms, in long lines that rise and fall like waves.",
    prompt: PROMPTS.function,
    choices: [
      "It explains why the poet decided to move away from the coast.",
      "It describes a change in the poet's subject matter that Abenova goes on to qualify.",
      "It argues that the poet's later work is weaker than her early work.",
      "It provides evidence that the poet stopped writing poetry in her forties.",
    ],
    answer: "B",
    explanation:
      "Подчёркнутое описывает перемену: море исчезает из образов. Затем Абенова «however» уточняет: море осталось в ритме строк. То есть подчёркнутое — изменение, которое потом оговаривается, B. Причины переезда (A) нет, оценки качества (C) нет, она продолжала писать (D).",
  }),
  mcq({
    id: "rw-structure-050",
    skill: "structure",
    difficulty: "hard",
    passage:
      "Some plants respond to being eaten by producing bitter chemicals that discourage further damage. Ecologist Mira Hassan wondered whether undamaged plants nearby also prepare their defenses. In her experiments, tomato plants exposed to the air around damaged neighbors began producing defensive chemicals before any insect touched them. Hassan cautions, however, that her results come from greenhouses, where air moves less than in open fields, so the effect may be weaker outdoors.",
    prompt: PROMPTS.structure,
    choices: [
      "It describes a question, reports an experimental finding related to it, and notes a limitation of that finding.",
      "It describes two competing theories and argues that one of them is correct.",
      "It explains how tomato plants are grown in greenhouses.",
      "It reports a finding and then explains why the finding was later shown to be false.",
    ],
    answer: "A",
    explanation:
      "Вопрос (готовятся ли соседние растения) → результат опыта (готовятся до нападения) → ограничение (теплицы, на открытом поле эффект может быть слабее). Это A. B — двух теорий нет. C — теплица лишь условие опыта. D — ловушка: результат не опровергнут, только оговорен.",
  }),

  // ───────────── Cross-Text Connections
  mcq({
    id: "rw-cross-text-041",
    skill: "cross-text",
    difficulty: "easy",
    passage: [
      { label: "Text 1", text: "Some people believe that reading on a screen is just as good as reading on paper. They point out that screens are convenient and that e-books can store thousands of titles in one small device." },
      { label: "Text 2", text: "In several studies, students who read long texts on paper understood and remembered the material better than students who read the same texts on screens. The difference was largest for complex texts read under time pressure." },
    ],
    prompt: "Based on the texts, how would the author of Text 2 most likely respond to the belief described in Text 1?",
    choices: [
      "By agreeing that screens and paper are equally good for all reading",
      "By pointing out evidence that paper may be better for understanding long or complex texts",
      "By arguing that e-books cannot store many titles",
      "By claiming that students prefer reading on screens",
    ],
    answer: "B",
    explanation:
      "Текст 2 приводит исследования: с бумаги длинные и сложные тексты понимают и запоминают лучше. Это возражение против «одинаково хорошо» — B. A противоречит тексту 2, вместимость (C) и предпочтения (D) он не обсуждает.",
  }),
  mcq({
    id: "rw-cross-text-042",
    skill: "cross-text",
    difficulty: "easy",
    passage: [
      { label: "Text 1", text: "City planners often add trees to streets to make neighborhoods more pleasant. Trees provide shade, reduce noise, and make walking more enjoyable." },
      { label: "Text 2", text: "A study of one city found that summer temperatures on streets lined with large trees were several degrees lower than on similar streets without trees. Residents of tree-lined streets also used less electricity for air conditioning." },
    ],
    prompt: "Which choice best describes how Text 2 relates to Text 1?",
    choices: [
      "Text 2 argues that trees make streets noisier.",
      "Text 2 explains why some residents dislike trees.",
      "Text 2 describes a way of planting trees that is cheaper than the one in Text 1.",
      "Text 2 provides evidence of a specific benefit of street trees that is related to a point made in Text 1.",
    ],
    answer: "D",
    explanation:
      "Текст 1 говорит, что деревья дают тень, текст 2 подтверждает это данными: на улицах с деревьями прохладнее и меньше тратится на кондиционеры. Это D. A противоречит тексту 1, B и C в текстах нет.",
  }),
  mcq({
    id: "rw-cross-text-043",
    skill: "cross-text",
    difficulty: "easy",
    passage: [
      { label: "Text 1", text: "Many parents encourage their children to choose one sport early and practice it seriously, believing that early focus is the best path to success." },
      { label: "Text 2", text: "Sports scientist Yerbol Akhmetov found that many top athletes played several different sports as children and chose one only in their teens. Playing many sports, he suggests, builds a wider range of skills and may reduce injuries from repeating the same movements." },
    ],
    prompt: "Based on the texts, how would Akhmetov (Text 2) most likely respond to the parents' belief in Text 1?",
    choices: [
      "By suggesting that playing several sports in childhood may be at least as helpful as specializing early",
      "By agreeing that children should choose a single sport as early as possible",
      "By arguing that children should not play sports at all",
      "By claiming that top athletes rarely get injured",
    ],
    answer: "A",
    explanation:
      "Ахметов нашёл, что многие топ-спортсмены в детстве занимались разными видами и выбрали один лишь подростками, а разнообразие даёт навыки и снижает травмы. Значит, ранняя специализация не единственный путь — A. B противоречит его выводам, C и D он не утверждает.",
  }),
  mcq({
    id: "rw-cross-text-044",
    skill: "cross-text",
    difficulty: "easy",
    passage: [
      { label: "Text 1", text: "Some historians describe the ancient city of Otrar as a quiet trading post of little importance." },
      { label: "Text 2", text: "Excavations at Otrar have uncovered large public baths, workshops for making pottery and glass, and a library building. Archaeologist Saltanat Ermekova argues that these finds show Otrar was a major center of trade, craft, and learning." },
    ],
    prompt: "Based on the texts, how would Ermekova (Text 2) most likely respond to the historians' description in Text 1?",
    choices: [
      "By agreeing that Otrar was a small and unimportant settlement",
      "By arguing that Otrar was never used for trade",
      "By claiming that the library at Otrar was built in modern times",
      "By pointing to archaeological evidence that Otrar was far more important than the historians suggest",
    ],
    answer: "D",
    explanation:
      "Историки называют Отрар тихим и малозначимым, Ермекова по раскопкам (бани, мастерские, библиотека) считает его крупным центром. Это D. A — наоборот, B противоречит её словам о торговле, C она не утверждает.",
  }),
  mcq({
    id: "rw-cross-text-045",
    skill: "cross-text",
    difficulty: "easy",
    passage: [
      { label: "Text 1", text: "Supporters of school uniforms argue that uniforms reduce pressure on students to wear expensive clothing and help them focus on their studies." },
      { label: "Text 2", text: "Critics argue that uniforms can be costly for families, since they must often be bought from specific stores, and that uniforms limit students' ability to express themselves." },
    ],
    prompt: "Based on the texts, how would the critics in Text 2 most likely respond to the supporters' argument in Text 1?",
    choices: [
      "By agreeing that uniforms are always cheaper than regular clothing",
      "By pointing out that uniforms may themselves be a financial burden and have other drawbacks",
      "By arguing that students do not care about clothing",
      "By claiming that uniforms improve students' grades",
    ],
    answer: "B",
    explanation:
      "Сторонники говорят, что форма снимает давление дорогой одежды. Критики отвечают, что сама форма может обходиться дорого, и ещё ограничивает самовыражение. Это B. A и D противоречат критикам, C они не утверждают.",
  }),
  mcq({
    id: "rw-cross-text-046",
    skill: "cross-text",
    difficulty: "medium",
    passage: [
      { label: "Text 1", text: "Many nutrition guides advise people to eat breakfast every day, claiming that skipping it leads to weight gain because people overeat later in the day." },
      { label: "Text 2", text: "In a controlled study, researchers randomly assigned adults either to eat breakfast or to skip it for four months. At the end, weight changes in the two groups were nearly identical. The researchers suggest that the effect of breakfast on weight may be smaller than often believed." },
    ],
    prompt: "Based on the texts, how would the researchers in Text 2 most likely respond to the claim in Text 1?",
    choices: [
      "By suggesting that their results do not support the claim that skipping breakfast causes weight gain",
      "By arguing that eating breakfast causes weight gain",
      "By agreeing that people who skip breakfast always overeat later",
      "By claiming that breakfast has no nutritional value",
    ],
    answer: "A",
    explanation:
      "В рандомизированном опыте вес в группах изменился почти одинаково — данные не подтверждают, что пропуск завтрака ведёт к набору веса. Это A. B — ловушка: из одинаковых результатов не следует, что вредит завтрак. C противоречит их данным, о питательности (D) они не говорят.",
  }),
  mcq({
    id: "rw-cross-text-047",
    skill: "cross-text",
    difficulty: "medium",
    passage: [
      { label: "Text 1", text: "Architect Daniyar Saparov argues that cities should build tall apartment towers to house growing populations. Tall buildings, he says, use land efficiently and leave more room for parks." },
      { label: "Text 2", text: "Urban researcher Inga Paulsen agrees that cities need more housing but notes that neighborhoods of four- to six-story buildings can house nearly as many people per hectare as towers. Such buildings, she argues, are cheaper to build and maintain and keep residents closer to street life." },
    ],
    prompt: "Based on the texts, how would Paulsen (Text 2) most likely respond to Saparov's argument in Text 1?",
    choices: [
      "By agreeing that only tall towers can house growing populations",
      "By arguing that cities do not need more housing",
      "By suggesting that medium-height buildings can achieve similar density with additional advantages",
      "By claiming that parks are unnecessary in cities",
    ],
    answer: "C",
    explanation:
      "Паулсен согласна, что жильё нужно, но показывает: дома в 4–6 этажей вмещают почти столько же людей, дешевле и ближе к уличной жизни. Это C. A противоречит её словам, B — она согласна с нуждой в жилье, о парках (D) она не спорит.",
  }),
  mcq({
    id: "rw-cross-text-048",
    skill: "cross-text",
    difficulty: "medium",
    passage: [
      { label: "Text 1", text: "Ornithologist Laila Omarova argues that birds sing at dawn mainly because the still, cool morning air carries sound farther than at any other time of day, letting their songs reach more listeners." },
      { label: "Text 2", text: "Ornithologist Ben Hartley notes that in some forests, sound actually travels just as well at midday. He proposes that birds sing at dawn partly because it is too dark to search efficiently for food, so singing is a good use of time that would otherwise be wasted." },
    ],
    prompt: "Based on the texts, how would Hartley (Text 2) most likely respond to Omarova's explanation in Text 1?",
    choices: [
      "By agreeing that sound always travels farther at dawn than at midday",
      "By arguing that birds do not sing at dawn",
      "By claiming that birds find food more easily in the dark",
      "By questioning whether sound conditions alone explain dawn singing and offering another reason",
    ],
    answer: "D",
    explanation:
      "Хартли указывает, что в некоторых лесах звук днём распространяется не хуже, и предлагает другую причину: в темноте трудно искать еду. То есть он сомневается в объяснении Омаровой и даёт своё — D. A и C противоречат ему, B — птицы поют, вопрос лишь почему.",
  }),
  mcq({
    id: "rw-cross-text-049",
    skill: "cross-text",
    difficulty: "hard",
    passage: [
      { label: "Text 1", text: "Psychologist Ruslan Kim argues that people who make lists of their daily tasks are more productive because writing tasks down frees the mind from trying to remember them, leaving more attention for the work itself." },
      { label: "Text 2", text: "Psychologist Hana Okafor found that list-makers completed more tasks only when their lists were short and specific. Workers who wrote long lists of vague goals, such as \"improve project,\" often completed fewer tasks than people who made no lists at all, apparently because the lists made their workload seem overwhelming." },
    ],
    prompt: "Based on the texts, how would Okafor (Text 2) most likely respond to Kim's argument in Text 1?",
    choices: [
      "By suggesting that the benefit Kim describes depends on the kind of list people make",
      "By arguing that writing tasks down never helps people remember them",
      "By agreeing that any list improves productivity regardless of its content",
      "By claiming that people who make no lists are always more productive",
    ],
    answer: "A",
    explanation:
      "Окафор показала: польза есть только у коротких конкретных списков, а длинные расплывчатые даже вредят. Значит, эффект, который описывает Ким, зависит от типа списка — A. B и D — преувеличения, C противоречит её данным.",
  }),
  mcq({
    id: "rw-cross-text-050",
    skill: "cross-text",
    difficulty: "hard",
    passage: [
      { label: "Text 1", text: "Many archaeologists have concluded that a large stone structure in the steppe was built as an astronomical observatory, since several of its openings line up with the rising sun on the longest and shortest days of the year." },
      { label: "Text 2", text: "Archaeologist Timur Bekenov points out that the structure has dozens of openings facing many directions. With so many openings, he argues, it would be surprising if none happened to line up with an important sunrise, so the alignments alone may not show that the builders intended to track the sun." },
    ],
    prompt: "Based on the texts, how would Bekenov (Text 2) most likely respond to the archaeologists' conclusion in Text 1?",
    choices: [
      "He would argue that the structure was definitely not built by people of the steppe.",
      "He would agree that the alignments prove the structure was an observatory.",
      "He would caution that the alignments could be a matter of chance and are not enough on their own to establish the builders' purpose.",
      "He would claim that the sun did not rise in the same place in ancient times.",
    ],
    answer: "C",
    explanation:
      "Бекенов замечает: проёмов десятки, и какой-то совпадёт с важным восходом случайно. Значит, одних совпадений мало, чтобы доказать, что строители следили за солнцем, — C. Он не утверждает, что это точно не обсерватория, и не спорит о строителях (A), не соглашается с доказанностью (B), о смещении солнца (D) речи нет.",
  }),
];

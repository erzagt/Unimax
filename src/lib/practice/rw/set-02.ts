import "server-only";
import { mcq, PROMPTS } from "@/lib/course/build";
import type { Question } from "@/lib/sat/types";

/** Партия 2: Craft and Structure — слово по контексту, структура и цель, два текста (по 10 задач). */
export const RW_SET_2: Question[] = [
  // ───────────── Words in Context
  mcq({
    id: "rw-words-002",
    skill: "words",
    difficulty: "easy",
    passage:
      "Although the city council expected residents to oppose the new bike lanes, the response at the public meeting was largely ______: most speakers praised the plan and asked for even more lanes.",
    prompt: PROMPTS.word,
    choices: ["hostile", "indifferent", "favorable", "confused"],
    answer: "C",
    explanation:
      "После двоеточия — подсказка: выступавшие хвалили план и просили больше дорожек. Нужно «одобрительный» — favorable. Hostile (враждебный) — то, чего ждали, а не что случилось; indifferent (безразличный) и confused (растерянный) не подходят к похвале.",
  }),
  mcq({
    id: "rw-words-003",
    skill: "words",
    difficulty: "easy",
    passage:
      "The physicist's explanation was so ______ that even audience members with no background in science could follow every step of her argument.",
    prompt: PROMPTS.word,
    choices: ["lucid", "elaborate", "tentative", "obscure"],
    answer: "A",
    explanation:
      "«So … that even beginners could follow» — объяснение было ясным: lucid. Obscure — противоположность (туманный). Elaborate (сложный, подробный) скорее мешал бы новичкам, tentative (неуверенный) не связан с понятностью.",
  }),
  mcq({
    id: "rw-words-004",
    skill: "words",
    difficulty: "medium",
    passage:
      "Marine biologist Kenji Oda points out that coral reefs are not as ______ as they appear. Although a reef looks like solid rock, it is built by colonies of tiny animals that are alive and highly sensitive to changes in water temperature.",
    prompt: PROMPTS.word,
    choices: ["colorful", "fragile", "ancient", "inert"],
    answer: "D",
    explanation:
      "Риф выглядит как камень, но на самом деле живой: «not as ___ as they appear» — не такой неживой, каким кажется. Inert — инертный, неживой. Fragile противоречит второй фразе (животные очень чувствительны), colorful и ancient не связаны с противопоставлением «камень — живое».",
  }),
  mcq({
    id: "rw-words-005",
    skill: "words",
    difficulty: "medium",
    passage:
      "In her memoir, the architect describes her earliest designs as ______, admitting that she copied features from buildings she admired rather than developing ideas of her own.",
    prompt: PROMPTS.word,
    choices: ["innovative", "derivative", "ambitious", "practical"],
    answer: "B",
    explanation:
      "Она копировала чужие решения вместо своих идей — значит, ранние проекты были подражательными: derivative. Innovative — ровно наоборот. Ambitious и practical ничего не говорят о копировании.",
  }),
  mcq({
    id: "rw-words-006",
    skill: "words",
    difficulty: "medium",
    passage:
      "Because the town's official records from the 1800s are ______, historians must piece together its early history from scattered letters, diaries, and fragments of old newspapers.",
    prompt: PROMPTS.word,
    choices: ["abundant", "detailed", "sparse", "official"],
    answer: "C",
    explanation:
      "Историкам приходится собирать историю по обрывкам — значит, официальных записей мало: sparse. Abundant и detailed означают обратное, official просто повторяет то, что уже сказано.",
  }),
  mcq({
    id: "rw-words-007",
    skill: "words",
    difficulty: "easy",
    passage:
      "The new medication did not cure the disease, but it did ______ its symptoms, allowing many patients to return to work within a few weeks.",
    prompt: PROMPTS.word,
    choices: ["alleviate", "intensify", "reveal", "predict"],
    answer: "A",
    explanation:
      "«Не вылечило, но…» и пациенты вернулись к работе — значит, симптомы ослабли: alleviate. Intensify (усилить) противоречит смыслу, reveal и predict не объясняют, почему людям стало лучше.",
  }),
  mcq({
    id: "rw-words-008",
    skill: "words",
    difficulty: "hard",
    passage:
      "Critics had expected the director's second film to be as ______ as her first, a quiet drama with almost no dialogue and very little music. Instead, it was a fast-paced comedy packed with jokes and loud chase scenes.",
    prompt: PROMPTS.word,
    choices: ["humorous", "chaotic", "expensive", "restrained"],
    answer: "D",
    explanation:
      "Первый фильм описан как тихая драма почти без диалогов — сдержанный: restrained. «Instead» противопоставляет его шумной комедии. Humorous и chaotic описывают второй фильм, expensive ни с чем в тексте не связан.",
  }),
  mcq({
    id: "rw-words-009",
    skill: "words",
    difficulty: "easy",
    passage:
      "The committee's decision was ______: after two years of debate, all fourteen members voted to approve the proposal, and none voted against it.",
    prompt: PROMPTS.word,
    choices: ["contested", "unanimous", "provisional", "delayed"],
    answer: "B",
    explanation:
      "Все четырнадцать «за», никого «против» — решение единогласное: unanimous. Contested (оспоренное) противоречит этому. Provisional (временное) и delayed (отложенное) не следуют из текста.",
  }),
  mcq({
    id: "rw-words-010",
    skill: "words",
    difficulty: "medium",
    passage:
      "After reviewing the data, the panel concluded that the engineers' reasoning was sound: each step followed logically from the evidence, and the calculations contained no errors.",
    prompt: PROMPTS.meaning("sound"),
    choices: ["loud", "healthy", "valid", "audible"],
    answer: "C",
    explanation:
      "После двоеточия объяснено: каждый шаг логично следует из данных, ошибок нет. Здесь sound — «обоснованный, верный»: valid. Loud и audible — значения про звук, healthy — про здоровье («a sound body»), к рассуждению не подходят.",
  }),
  mcq({
    id: "rw-words-011",
    skill: "words",
    difficulty: "hard",
    passage:
      "Though friendly with her students, Professor Amari maintained a certain reserve, rarely sharing details about her own life even with colleagues she had known for years.",
    prompt: PROMPTS.meaning("reserve"),
    choices: ["restraint", "supply", "booking", "substitute"],
    answer: "A",
    explanation:
      "Она редко рассказывает о себе — речь о сдержанности: restraint. Supply (запас), booking (бронь) и substitute (запасной игрок) — другие значения слова reserve, которые здесь не подходят.",
  }),

  // ───────────── Text Structure and Purpose
  mcq({
    id: "rw-structure-002",
    skill: "structure",
    difficulty: "easy",
    passage:
      "Many people assume that the loudest birds in a forest must be the largest. While studying a rainforest in Panama, however, ecologist Rosa Ibáñez found that several of the loudest species were among the smallest, producing songs that carried farther than those of birds three times their size.",
    prompt: PROMPTS.purpose,
    choices: [
      "To describe the equipment researchers use to record bird songs",
      "To present a finding that challenges a common assumption",
      "To explain why large birds rarely sing in rainforests",
      "To compare the rainforests of different regions",
    ],
    answer: "B",
    explanation:
      "Сначала — распространённое мнение («самые громкие — самые крупные»), затем — наблюдение, которое ему противоречит (However). Это B. Об оборудовании, редкости пения у крупных птиц и сравнении лесов в тексте ничего нет.",
  }),
  mcq({
    id: "rw-structure-003",
    skill: "structure",
    difficulty: "medium",
    passage:
      "Dark rooftops absorb sunlight and can make city neighborhoods noticeably hotter than nearby rural areas. To address this, some cities have begun coating roofs with reflective white paint, which can lower rooftop temperatures significantly. The coatings, however, must be cleaned and reapplied every few years, because dust and dirt gradually reduce how much light they reflect.",
    prompt: PROMPTS.structure,
    choices: [
      "It presents two competing solutions to a problem and argues in favor of one of them.",
      "It describes a historical event and then discusses its long-term effects.",
      "It explains a scientific theory and lists several pieces of evidence that support it.",
      "It identifies a problem, describes a response to that problem, and notes a drawback of the response.",
    ],
    answer: "D",
    explanation:
      "Три части: проблема (тёмные крыши нагревают город) → решение (белая краска) → недостаток (краску надо обновлять, however). Это D. Двух конкурирующих решений (A), исторического события (B) и теории с доказательствами (C) в тексте нет.",
  }),
  mcq({
    id: "rw-structure-004",
    skill: "structure",
    difficulty: "medium",
    passage:
      "The painter Rosalind Okafor spent years working as a set designer for small theaters. <u>On stage, every object had to be visible from the back row of the audience.</u> Her later canvases, with their bold outlines and oversized objects, reflect that same concern with being seen clearly from a distance.",
    prompt: PROMPTS.function,
    choices: [
      "It provides a detail from Okafor's earlier career that helps explain a feature of her later paintings.",
      "It describes a criticism that audiences often made of Okafor's stage designs.",
      "It introduces a contrast between theater and painting that the text later rejects.",
      "It explains why Okafor eventually stopped working as a set designer.",
    ],
    answer: "A",
    explanation:
      "Подчёркнутое предложение — требование театра (всё видно с последнего ряда), а следующее связывает его с её картинами: «that same concern». Это A. Критики (B), отвергнутого контраста (C) и причины ухода из театра (D) в тексте нет.",
  }),
  mcq({
    id: "rw-structure-005",
    skill: "structure",
    difficulty: "easy",
    passage: [
      {
        intro: "The following text is from a short story.",
        text: "Mira had rehearsed her speech so many times that the words had worn smooth, like stones in a river. But when she stepped onto the stage and saw the rows of faces turned toward her, every sentence slipped away, and she was left holding only the first word.",
      },
    ],
    prompt: PROMPTS.purpose,
    choices: [
      "To describe the appearance of an auditorium in detail",
      "To explain why Mira agreed to give a speech",
      "To convey how Mira's careful preparation failed her at an important moment",
      "To suggest that Mira's audience was unfriendly toward her",
    ],
    answer: "C",
    explanation:
      "Сначала — долгая подготовка, затем «But» — на сцене всё забылось. Главное — подготовка не помогла в решающий момент: C. Зал не описан подробно (A), причина выступления не названа (B), о враждебности публики ничего не сказано (D).",
  }),
  mcq({
    id: "rw-structure-006",
    skill: "structure",
    difficulty: "medium",
    passage:
      "Bees are best known for visiting flowers, but some species also collect sticky resin from trees. <u>Researchers once assumed that bees used this resin only to build and seal their nests.</u> More recent observations show that bees also spread it on the inner walls of their hives, where it appears to slow the growth of harmful bacteria.",
    prompt: PROMPTS.function,
    choices: [
      "It states the main conclusion of the observations described in the text.",
      "It presents an earlier view that the text then expands on with newer findings.",
      "It offers evidence that bees avoid trees that produce resin.",
      "It describes the method researchers used to observe bees inside hives.",
    ],
    answer: "B",
    explanation:
      "«Once assumed … only» — прежнее представление, а следующее предложение («More recent observations show… also») его дополняет. Это B. Главный вывод (A) — в последнем предложении, а не в подчёркнутом. C и D в тексте не обсуждаются.",
  }),
  mcq({
    id: "rw-structure-007",
    skill: "structure",
    difficulty: "medium",
    passage:
      "Some economists argue that raising the minimum wage leads businesses to hire fewer workers. Economist Lina Faraj tested this idea by comparing restaurants in two neighboring counties, only one of which had raised its minimum wage. Over the following two years, employment at restaurants changed by about the same amount in both counties.",
    prompt: PROMPTS.purpose,
    choices: [
      "To argue that every county should raise its minimum wage",
      "To explain how restaurant owners decide what wages to pay",
      "To compare the methods that different economists use",
      "To describe a study whose results do not support a particular claim",
    ],
    answer: "D",
    explanation:
      "Текст: утверждение (зарплата выросла → наймут меньше) → исследование → результат: занятость изменилась одинаково, то есть утверждение не подтвердилось. Это D. Автор ничего не советует (A), не объясняет, как назначают зарплаты (B), и не сравнивает методы (C).",
  }),
  mcq({
    id: "rw-structure-008",
    skill: "structure",
    difficulty: "easy",
    passage:
      "Astronomers noticed that a distant star dimmed slightly for several hours every 18 days. One possible explanation was that a planet was passing in front of the star at regular intervals. To test this idea, the team measured the star's brightness during the next predicted dimming, which occurred exactly on schedule.",
    prompt: PROMPTS.structure,
    choices: [
      "It describes an observation, offers a possible explanation for it, and then describes how that explanation was tested.",
      "It presents a theory about planets and then explains why astronomers rejected it.",
      "It compares two stars that dim at different rates.",
      "It describes a discovery and explains its importance for other sciences.",
    ],
    answer: "A",
    explanation:
      "Наблюдение (звезда тускнеет каждые 18 дней) → объяснение (планета) → проверка (предсказание сбылось). Это A. Теорию не отвергли (B), звезда одна (C), о других науках нет ни слова (D).",
  }),
  mcq({
    id: "rw-structure-009",
    skill: "structure",
    difficulty: "medium",
    passage:
      "<u>Unlike most frogs, which lay their eggs in water,</u> the coquí frog of Puerto Rico lays its eggs on land, and its young hatch as tiny, fully formed frogs rather than as swimming tadpoles.",
    prompt: PROMPTS.function,
    choices: [
      "It explains why the coquí frog is found only in Puerto Rico.",
      "It describes the habitat where most frogs in Puerto Rico live.",
      "It sets up a contrast that highlights an unusual feature of the coquí frog.",
      "It introduces a claim that the rest of the sentence disputes.",
    ],
    answer: "C",
    explanation:
      "«Unlike most frogs…» — сравнение с обычными лягушками, чтобы подчеркнуть, чем необычна коки: яйца на суше и детёныши без стадии головастика. Это C. Причины ареала (A) и среда обитания других лягушек (B) не обсуждаются; часть предложения не оспаривается (D), а противопоставляется.",
  }),
  mcq({
    id: "rw-structure-010",
    skill: "structure",
    difficulty: "easy",
    passage: [
      {
        intro: "The following text is from a novel.",
        text: "The house had been empty for so long that it seemed to have forgotten how to be lived in. The doors stuck in their frames, the stairs complained under every step, and the windows held the dust of a dozen winters.",
      },
    ],
    prompt: PROMPTS.purpose,
    choices: [
      "To explain why the house's previous owners decided to leave",
      "To describe the house in a way that suggests it has long been neglected",
      "To show that the narrator is afraid of the house",
      "To compare the house with other houses in the neighborhood",
    ],
    answer: "B",
    explanation:
      "Все детали — заедающие двери, скрипящая лестница, пыль «дюжины зим» — показывают, что в доме давно никто не жил. Это B. Причин отъезда (A), страха рассказчика (C) и других домов (D) в тексте нет.",
  }),
  mcq({
    id: "rw-structure-011",
    skill: "structure",
    difficulty: "hard",
    passage:
      "Many museums now allow visitors to photograph the artworks on display. Some curators worry that this practice distracts visitors from actually looking at the art. A recent survey of museum visitors, however, found that those who took photographs spent just as long in front of each artwork as those who did not.",
    prompt: "Which choice best describes the function of the second sentence in the text as a whole?",
    choices: [
      "It provides background on how museums decide which artworks to display.",
      "It states the main conclusion that the text argues for.",
      "It describes the method used in the survey mentioned in the third sentence.",
      "It presents a concern that the survey described in the third sentence addresses.",
    ],
    answer: "D",
    explanation:
      "Второе предложение — опасение кураторов (фото отвлекают), третье — опрос, который на это опасение отвечает (however: время у картин одинаковое). Это D. Главный вывод (B) — в третьем предложении, о выборе картин (A) и методе опроса (C) ничего не сказано.",
  }),

  // ───────────── Cross-Text Connections
  mcq({
    id: "rw-cross-text-002",
    skill: "cross-text",
    difficulty: "medium",
    passage: [
      { label: "Text 1", text: "Some linguists argue that young children learn grammar mainly by imitating the adults around them. In this view, a child's sentences are largely copies of sentences the child has already heard." },
      { label: "Text 2", text: "Researchers who recorded young children's speech noticed forms such as \"goed\" and \"mouses,\" which adults almost never say. These errors suggest that children are applying general rules they have figured out on their own, not simply repeating what they hear." },
    ],
    prompt: "Based on the texts, how would the author of Text 2 most likely respond to the linguists' view in Text 1?",
    choices: [
      "By arguing that children's errors show they do more than imitate adults",
      "By agreeing that imitation is the main way children learn grammar",
      "By claiming that children do not learn grammar until they start school",
      "By suggesting that adults make more grammatical errors than children do",
    ],
    answer: "A",
    explanation:
      "Текст 1: дети копируют взрослых. Текст 2: дети говорят «goed», чего взрослые не говорят, — значит, применяют правила сами. Ответ автора 2 — A. B — позиция текста 1, C и D в текстах не обсуждаются.",
  }),
  mcq({
    id: "rw-cross-text-003",
    skill: "cross-text",
    difficulty: "easy",
    passage: [
      { label: "Text 1", text: "Community gardens in cities give residents access to fresh fruits and vegetables, which can be difficult to find in some neighborhoods. For many families, a garden plot is an important source of healthy food." },
      { label: "Text 2", text: "Most community gardens produce relatively small amounts of food. Their greatest benefit may be social: gardeners meet neighbors they would not otherwise know, and many gardens become gathering places for the whole block." },
    ],
    prompt: "Based on the texts, the authors of both texts would most likely agree with which statement?",
    choices: [
      "Community gardens are the main source of food for most city residents.",
      "The social benefits of community gardens matter more than the food they produce.",
      "Community gardens can provide benefits to the people who live near them.",
      "Cities should replace community gardens with larger commercial farms.",
    ],
    answer: "C",
    explanation:
      "Оба автора видят пользу садов — один в еде, другой в общении. Общее — C. A слишком сильно (даже текст 1 говорит «для многих семей»), B — только позиция текста 2, D не поддерживает ни один.",
  }),
  mcq({
    id: "rw-cross-text-004",
    skill: "cross-text",
    difficulty: "hard",
    passage: [
      { label: "Text 1", text: "Historian Omar Haddad argues that the ancient trading city of Talmar declined because of a long drought. Without enough rain, he claims, the farms that fed the city failed, and residents gradually moved away." },
      { label: "Text 2", text: "Tree-ring records from the region show only a mild dry period during Talmar's decline, not a severe drought. At the same time, coins and pottery found along nearby roads suggest that merchants began using a different route that bypassed the city entirely." },
    ],
    prompt: "Based on the texts, how would the author of Text 2 most likely respond to Haddad's argument in Text 1?",
    choices: [
      "By agreeing that a severe drought was the main cause of Talmar's decline",
      "By arguing that Talmar never depended on nearby farms for food",
      "By claiming that tree-ring records cannot provide information about rainfall",
      "By suggesting that a change in trade routes may better explain Talmar's decline",
    ],
    answer: "D",
    explanation:
      "Автор 2 ставит под сомнение засуху (было лишь «mild dry period») и предлагает другую причину — торговцы сменили маршрут. Это D. A — противоположно, B и C в тексте 2 не утверждаются.",
  }),
  mcq({
    id: "rw-cross-text-005",
    skill: "cross-text",
    difficulty: "medium",
    passage: [
      { label: "Text 1", text: "The final chapter of Lena Brooks's new novel is a genuine shock. Readers who think they have figured out the mystery will be stunned when the true culprit is revealed in the last pages." },
      { label: "Text 2", text: "Careful readers of Brooks's novel will notice small clues scattered throughout the early chapters: a misplaced glove, a train ticket with the wrong date, a remark that seems out of place. By the end, the culprit's identity feels less like a surprise than like a confirmation." },
    ],
    prompt: "How would the author of Text 2 most likely respond to the claim in Text 1 that the novel's ending is a \"genuine shock\"?",
    choices: [
      "By agreeing that no reader could predict the ending",
      "By noting that the ending is hinted at earlier in the novel",
      "By arguing that the novel's early chapters are too slow",
      "By claiming that the culprit is never actually revealed",
    ],
    answer: "B",
    explanation:
      "Автор 2 перечисляет подсказки в ранних главах и говорит, что финал — скорее подтверждение, чем сюрприз. Это B. A — противоположно, о темпе глав (C) речи нет, а виновный раскрыт (D неверно).",
  }),
  mcq({
    id: "rw-cross-text-006",
    skill: "cross-text",
    difficulty: "medium",
    passage: [
      { label: "Text 1", text: "In a laboratory study, participants who slept fewer than six hours remembered significantly fewer words from a list than participants who slept eight hours. The researchers concluded that short sleep harms memory." },
      { label: "Text 2", text: "The participants in the sleep study were all college students between 18 and 22 years old. Sleep patterns and memory change considerably with age, so the study's findings may not describe what happens in older adults." },
    ],
    prompt: "Based on the texts, the author of Text 2 would most likely say that the conclusion in Text 1",
    choices: [
      "may not apply to people in every age group.",
      "is based on a misunderstanding of how memory works.",
      "proves that older adults need more sleep than students do.",
      "should be rejected because laboratory studies are unreliable.",
    ],
    answer: "A",
    explanation:
      "Автор 2 не спорит с результатом, а ограничивает его: участники — только студенты, на пожилых выводы переносить нельзя. Это A. B и D — слишком сильная критика, C — вывод, которого в тексте нет.",
  }),
  mcq({
    id: "rw-cross-text-007",
    skill: "cross-text",
    difficulty: "medium",
    passage: [
      { label: "Text 1", text: "Architects often praise glass skyscrapers for filling offices with natural light. Workers in bright spaces, they note, tend to report feeling more alert and comfortable during the day." },
      { label: "Text 2", text: "Glass towers are certainly bright, but in warm climates their walls let in so much heat that the buildings require enormous amounts of air conditioning. Over a year, a glass tower can use far more energy than a similar building with smaller windows." },
    ],
    prompt: "Based on the texts, how would the author of Text 2 most likely respond to the architects in Text 1?",
    choices: [
      "By denying that glass buildings let in natural light",
      "By arguing that office workers prefer dark spaces",
      "By acknowledging the appeal of glass buildings while pointing out an environmental cost",
      "By agreeing that glass buildings use less energy than other buildings",
    ],
    answer: "C",
    explanation:
      "«Glass towers are certainly bright, but…» — автор 2 признаёт плюс (свет) и указывает минус (расход энергии на охлаждение). Это C. A противоречит «certainly bright», B не утверждается, D — противоположно.",
  }),
  mcq({
    id: "rw-cross-text-008",
    skill: "cross-text",
    difficulty: "hard",
    passage: [
      { label: "Text 1", text: "Octopuses have long been described as solitary animals. Apart from mating, most species are thought to avoid one another, each defending its own den." },
      { label: "Text 2", text: "Off the coast of Australia, divers have observed groups of gloomy octopuses living close together on the seafloor, sharing den sites and interacting frequently—sometimes cooperatively, sometimes aggressively." },
    ],
    prompt: "Based on the texts, how would the author of Text 2 most likely respond to the description of octopuses in Text 1?",
    choices: [
      "By arguing that all octopus species prefer to live in groups",
      "By agreeing that octopuses interact only when mating",
      "By claiming that octopuses do not use dens",
      "By noting an observation that complicates the view that octopuses always live alone",
    ],
    answer: "D",
    explanation:
      "Текст 2 описывает конкретный случай: осьминоги одного вида живут рядом и взаимодействуют. Это не опровергает текст 1 полностью, но усложняет его — D. A слишком широко («all species»), B и C противоречат тексту 2.",
  }),
  mcq({
    id: "rw-cross-text-009",
    skill: "cross-text",
    difficulty: "medium",
    passage: [
      { label: "Text 1", text: "Researcher Dana Cole argues that social media use harms teenagers' ability to concentrate. In her surveys, teens who spent more time on social media reported more difficulty focusing on homework." },
      { label: "Text 2", text: "A larger study that tracked how teens used social media found mixed effects. Teens who mostly scrolled passively reported more trouble concentrating, while those who used the platforms to message friends or join study groups showed no such difference." },
    ],
    prompt: "Based on the texts, how would the author of Text 2 most likely respond to Cole's argument in Text 1?",
    choices: [
      "By agreeing that any use of social media harms concentration",
      "By suggesting that the effect of social media may depend on how teens use it",
      "By arguing that teens no longer use social media to talk with friends",
      "By claiming that surveys about homework are always inaccurate",
    ],
    answer: "B",
    explanation:
      "Текст 2: эффект разный — пассивный скроллинг мешает, общение и учебные группы — нет. Значит, всё зависит от способа использования: B. A — позиция, которую текст 2 уточняет, C и D в тексте не утверждаются.",
  }),
  mcq({
    id: "rw-cross-text-010",
    skill: "cross-text",
    difficulty: "hard",
    passage: [
      { label: "Text 1", text: "Concrete structures built by the ancient Romans have lasted for nearly two thousand years. Scholars have long credited this durability to volcanic ash, which the Romans mixed with lime to create an unusually strong material." },
      { label: "Text 2", text: "Studying samples of Roman concrete, a team of scientists found small white chunks of lime scattered throughout the material. When cracks form and water seeps in, these chunks can dissolve and refill the cracks, allowing the concrete to partly repair itself." },
    ],
    prompt: "Which choice best describes the relationship between the two texts?",
    choices: [
      "Text 2 identifies an additional factor that may help explain the durability discussed in Text 1.",
      "Text 2 argues that the durability described in Text 1 has been greatly exaggerated.",
      "Text 2 shows that Roman concrete did not contain volcanic ash.",
      "Text 2 explains why modern concrete is stronger than Roman concrete.",
    ],
    answer: "A",
    explanation:
      "Текст 2 не спорит с вулканическим пеплом, а добавляет ещё одну причину долговечности — кусочки извести, которые «залечивают» трещины. Это A. B и C противоречат тексту 2, о современном бетоне (D) речи нет.",
  }),
];

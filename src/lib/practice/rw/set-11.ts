import "server-only";
import { mcq, PROMPTS } from "@/lib/course/build";
import type { Question } from "@/lib/sat/types";

/** Партия 11: Craft and Structure — слово по контексту, структура и цель, два текста (по 10 задач). */
export const RW_SET_11: Question[] = [
  // ───────────── Words in Context
  mcq({
    id: "rw-words-031",
    skill: "words",
    difficulty: "easy",
    passage:
      "The recipe was handed down through five generations, and the family considered it so ______ that they refused to share it even with close friends.",
    prompt: PROMPTS.word,
    choices: ["ordinary", "simple", "precious", "recent"],
    answer: "C",
    explanation:
      "Рецепт передавали пять поколений и не давали даже друзьям — он для семьи очень ценный: precious. Ordinary и simple не объясняют, почему его прячут, recent противоречит «five generations».",
  }),
  mcq({
    id: "rw-words-032",
    skill: "words",
    difficulty: "easy",
    passage:
      "After the long winter, the first warm days of spring seemed to ______ the whole town: children played in the streets, and neighbors stopped to chat on every corner.",
    prompt: PROMPTS.word,
    choices: ["energize", "exhaust", "silence", "divide"],
    answer: "A",
    explanation:
      "Дети играют на улицах, соседи болтают — город оживился: energize. Exhaust (утомить) и silence (заставить замолчать) — наоборот, divide (разделить) противоречит общению соседей.",
  }),
  mcq({
    id: "rw-words-033",
    skill: "words",
    difficulty: "easy",
    passage:
      "The instructions for assembling the bookshelf were so ______ that it took Daniyar three hours and several phone calls to his sister to figure out where each piece belonged.",
    prompt: PROMPTS.word,
    choices: ["helpful", "brief", "accurate", "confusing"],
    answer: "D",
    explanation:
      "Три часа и звонки сестре — инструкция была непонятной: confusing. Helpful и accurate означают обратное. Brief (краткая) — возможная причина трудностей, но само слово не говорит, что понять было тяжело.",
  }),
  mcq({
    id: "rw-words-034",
    skill: "words",
    difficulty: "medium",
    passage:
      "The mayor's response to the flooding was ______: within hours, she had opened emergency shelters, called in rescue teams, and arranged deliveries of food and water.",
    prompt: PROMPTS.word,
    choices: ["hesitant", "swift", "costly", "symbolic"],
    answer: "B",
    explanation:
      "«Within hours» — укрытия, спасатели, еда. Реакция была быстрой: swift. Hesitant (нерешительная) — наоборот, costly и symbolic не связаны со скоростью, а symbolic противоречит реальным действиям.",
  }),
  mcq({
    id: "rw-words-035",
    skill: "words",
    difficulty: "medium",
    passage:
      "Botanist Rahel Tesfaye found that the rare orchid is unusually ______ about where it grows: it appears only on the bark of one tree species, and only on trees older than about eighty years.",
    prompt: PROMPTS.word,
    choices: ["generous", "careless", "flexible", "particular"],
    answer: "D",
    explanation:
      "Растёт только на одном виде деревьев и только на старых — орхидея очень «разборчива»: particular. Flexible (гибкая) — противоположность, generous и careless к растению и условиям не подходят.",
  }),
  mcq({
    id: "rw-words-036",
    skill: "words",
    difficulty: "medium",
    passage:
      "Although the two scientists disagreed sharply about how to interpret their data, their exchange of letters remained ______; each praised the other's care and thanked the other for raising difficult questions.",
    prompt: PROMPTS.word,
    choices: ["courteous", "hostile", "brief", "secret"],
    answer: "A",
    explanation:
      "«Although» противопоставляет резкое несогласие тону писем: они хвалили и благодарили друг друга — переписка была вежливой: courteous. Hostile — то, чего можно было ждать при споре, brief и secret не связаны с похвалой.",
  }),
  mcq({
    id: "rw-words-037",
    skill: "words",
    difficulty: "hard",
    passage:
      "Critics who call the film's slow opening a flaw, argues reviewer Madina Kenzhebek, misunderstand its purpose. The long, quiet scenes of the village are ______ rather than wasteful: they make the audience feel the stillness that the sudden arrival of the soldiers later shatters.",
    prompt: PROMPTS.word,
    choices: ["accidental", "decorative", "deliberate", "repetitive"],
    answer: "C",
    explanation:
      "Рецензент говорит: медленные сцены нужны, чтобы зритель почувствовал тишину, которую потом нарушат. Значит, они намеренные: deliberate. Accidental — противоположность, decorative (украшение) не передаёт цели. Repetitive — ловушка: сцены, может, и однообразны, но слово не противопоставлено «wasteful».",
  }),
  mcq({
    id: "rw-words-038",
    skill: "words",
    difficulty: "hard",
    passage: [
      {
        intro: "The following text is from a short story. Saule has just received a letter from the university.",
        text: "She did not open it at once. She set the envelope on the table and walked twice around the kitchen, as though the letter might <u>keep</u> a little longer if she did not look at it—as though, unopened, it could still hold both answers.",
      },
    ],
    prompt: PROMPTS.meaning("keep"),
    choices: ["stay unchanged", "be owned", "continue moving", "be hidden"],
    answer: "A",
    explanation:
      "Пока письмо закрыто, в нём «оба ответа» — Сауле хочет, чтобы такое состояние сохранилось подольше: keep = оставаться неизменным, stay unchanged. Be owned (принадлежать) и continue moving — другие значения «keep», не подходящие к письму. Be hidden — ловушка: письмо лежит на столе, оно не спрятано.",
  }),
  mcq({
    id: "rw-words-039",
    skill: "words",
    difficulty: "hard",
    passage:
      "Historian Viktor Ilyin cautions against treating the merchant's diary as a ______ account of life in the port city. The merchant, Ilyin notes, rarely left the wealthy district where he lived and almost never mentioned the dockworkers, sailors, and servants who made up most of the population.",
    prompt: PROMPTS.word,
    choices: ["vivid", "comprehensive", "fictional", "recent"],
    answer: "B",
    explanation:
      "Купец почти не выходил из богатого района и не писал о большинстве жителей — значит, дневник не даёт полной картины города: нельзя считать его comprehensive (всеобъемлющим). Vivid (яркий) может быть верно и не связано с охватом, fictional и recent второе предложение не обосновывает.",
  }),
  mcq({
    id: "rw-words-040",
    skill: "words",
    difficulty: "hard",
    passage:
      "In many species of birds, young males practice their songs for months before the breeding season, producing rough, broken versions that gradually improve. Ornithologist Zhanna Utepova compares this stage to a child's babbling: the early attempts are not failures but ______ steps toward a mature song.",
    prompt: PROMPTS.word,
    choices: ["final", "unnecessary", "harmful", "formative"],
    answer: "D",
    explanation:
      "Неумелые попытки — не неудачи, а этапы, из которых вырастает взрослая песня, как лепет ребёнка. Нужно «формирующие»: formative. Final противоречит «toward a mature song», unnecessary и harmful повторяют мысль «failures», которую автор отвергает.",
  }),

  // ───────────── Text Structure and Purpose
  mcq({
    id: "rw-structure-031",
    skill: "structure",
    difficulty: "easy",
    passage:
      "The axolotl, a salamander from lakes near Mexico City, has a remarkable ability. If it loses a leg, it can grow a complete new one, including bones, muscles, and nerves. Scientists study the axolotl in hopes of learning how this regrowth works.",
    prompt: PROMPTS.purpose,
    choices: [
      "To argue that axolotls should be kept as pets",
      "To describe an unusual ability of an animal and note why scientists are interested in it",
      "To compare axolotls with other salamanders",
      "To explain why the lakes near Mexico City are shrinking",
    ],
    answer: "B",
    explanation:
      "Текст описывает способность аксолотля отращивать конечности и говорит, что учёные хотят понять, как это работает. Это B. О питомцах (A), других саламандрах (C) и обмелении озёр (D) речи нет.",
  }),
  mcq({
    id: "rw-structure-032",
    skill: "structure",
    difficulty: "easy",
    passage:
      "Many students believe that rereading their notes is the best way to prepare for a test. Research suggests otherwise. Students who quiz themselves on the material tend to remember much more than students who simply reread it, even when both groups study for the same amount of time.",
    prompt: PROMPTS.structure,
    choices: [
      "It describes a study method and then lists its advantages.",
      "It compares two schools and explains which has better test results.",
      "It tells the story of one student's preparation for a test.",
      "It presents a common belief and then describes evidence that challenges it.",
    ],
    answer: "D",
    explanation:
      "Сначала распространённое мнение (перечитывать — лучше всего), затем «Research suggests otherwise» и данные против него. Это D. A — ловушка: текст как раз опровергает пользу перечитывания. Школ (B) и истории одного ученика (C) нет.",
  }),
  mcq({
    id: "rw-structure-033",
    skill: "structure",
    difficulty: "easy",
    passage:
      "The town's annual kite festival began in 1985 with just a dozen participants. <u>Today, more than three thousand people attend, and kite makers travel from neighboring countries to compete.</u> Organizers say the festival has become the town's most important event of the year.",
    prompt: PROMPTS.function,
    choices: [
      "It explains how kites are made for the festival.",
      "It describes a problem the festival's organizers are trying to solve.",
      "It shows how much the festival has grown since it began.",
      "It introduces a disagreement among kite makers.",
    ],
    answer: "C",
    explanation:
      "Подчёркнутое предложение противопоставляет «дюжину участников» в 1985 году трём тысячам сегодня — показывает рост фестиваля. Это C. Изготовления змеев (A), проблемы (B) и спора (D) в тексте нет.",
  }),
  mcq({
    id: "rw-structure-034",
    skill: "structure",
    difficulty: "medium",
    passage:
      "Researchers studying a population of wild horses noticed that some mares stayed close to the same companions for years, while others moved between groups. <u>The researchers then compared how many foals each mare raised over her lifetime.</u> Mares with stable friendships raised significantly more foals, suggesting that close social bonds may help horses survive and reproduce.",
    prompt: PROMPTS.function,
    choices: [
      "It describes the step the researchers took to test whether the pattern they observed mattered.",
      "It explains why some mares move between groups.",
      "It presents the main conclusion of the study.",
      "It describes a problem with the researchers' methods.",
    ],
    answer: "A",
    explanation:
      "Сначала наблюдение (одни кобылы держатся друзей, другие нет), затем подчёркнутое — что сделали исследователи (сравнили число жеребят), и наконец вывод. Подчёркнутое — шаг проверки, A. Причин переходов (B) нет, вывод — в следующем предложении (C), критики метода (D) нет.",
  }),
  mcq({
    id: "rw-structure-035",
    skill: "structure",
    difficulty: "medium",
    passage: [
      {
        intro: "The following text is from a short story.",
        text: "The new teacher wrote her name on the board in large, careful letters and turned to face the class. Thirty faces stared back, unsmiling. She had planned to begin with a joke; instead, she set down the chalk, sat on the edge of her desk, and asked them what they hoped to learn that year.",
      },
    ],
    prompt: PROMPTS.structure,
    choices: [
      "It describes a teacher's childhood and explains why she became a teacher.",
      "It shows a teacher reacting to an unexpected situation by changing her plan.",
      "It compares two different classes taught by the same teacher.",
      "It describes a conflict between students and then explains how it is resolved.",
    ],
    answer: "B",
    explanation:
      "Учительница собиралась начать с шутки, но, увидев хмурые лица, сменила план (instead) и спросила учеников, чему они хотят научиться. Это B. О детстве (A), двух классах (C) и конфликте учеников (D) речи нет.",
  }),
  mcq({
    id: "rw-structure-036",
    skill: "structure",
    difficulty: "hard",
    passage:
      "Linguists once assumed that languages spoken by small, isolated communities would have simpler grammar than widely spoken languages. Studies of hundreds of languages have revealed the opposite tendency: many small languages have extremely complex systems of word endings, while languages used by millions—especially those often learned by adults as second languages—tend to have simpler ones. Linguist Daria Volkova suggests that when many adults learn a language, the hardest features gradually wear away.",
    prompt: PROMPTS.structure,
    choices: [
      "It describes the history of one language and explains how it became widely spoken.",
      "It argues that small languages should be taught in schools.",
      "It presents an assumption, describes findings that reversed it, and offers a possible explanation for those findings.",
      "It compares two linguists' theories and concludes that both are incorrect.",
    ],
    answer: "C",
    explanation:
      "Предположение (у малых языков грамматика проще) → данные, показавшие обратное → объяснение Волковой (взрослые ученики «стирают» сложное). Это C. Одного языка (A), призыва учить малые языки (B) и двух теорий (D) нет.",
  }),
  mcq({
    id: "rw-structure-037",
    skill: "structure",
    difficulty: "hard",
    passage:
      "The photographs Arman Kul took of his neighborhood in the 1970s were long dismissed as amateur snapshots. <u>Many are slightly blurred, and people often appear cut off at the edges of the frame.</u> Yet historians now value the images precisely because Kul was not trying to make art: he recorded ordinary streets, shops, and gatherings that professional photographers of the time ignored.",
    prompt: PROMPTS.function,
    choices: [
      "It explains why Kul stopped taking photographs.",
      "It describes the subjects that Kul chose to photograph.",
      "It presents evidence that historians use to date the photographs.",
      "It gives details that help explain why the photographs were once dismissed.",
    ],
    answer: "D",
    explanation:
      "Предыдущее предложение говорит, что снимки считали любительскими, подчёркнутое объясняет почему: размытость, обрезанные фигуры. Это D. Отказа от съёмки (A) нет, сюжеты снимков (B) названы позже, о датировке (C) речи нет.",
  }),
  mcq({
    id: "rw-structure-038",
    skill: "structure",
    difficulty: "hard",
    passage:
      "Popular accounts often describe the honeybee colony as a kingdom ruled by its queen. Entomologist Bekzat Nurmagambetov argues that the image is misleading. The queen lays eggs, he notes, but decisions about when to swarm, where to build a new nest, and how much food to gather are made collectively by thousands of worker bees, each responding to signals from the others.",
    prompt: PROMPTS.purpose,
    choices: [
      "To argue that worker bees are larger than queen bees",
      "To challenge a common description of bee colonies by explaining how decisions in a colony are actually made",
      "To describe the process by which a queen bee lays eggs",
      "To explain why honeybee colonies sometimes fail to find new nests",
    ],
    answer: "B",
    explanation:
      "Нурмагамбетов оспаривает образ «королевства с королевой»: решения принимают сообща рабочие пчёлы. Это B. Размеров пчёл (A) нет, кладка яиц (C) — лишь деталь, о неудачах колоний (D) не сказано.",
  }),
  mcq({
    id: "rw-structure-039",
    skill: "structure",
    difficulty: "hard",
    passage: [
      {
        intro: "The following text is from an essay about memory.",
        text: "We like to think of memory as a recording, faithfully storing what happened. <u>But each time I recall my grandmother's kitchen, I notice that it has changed a little: the table has grown longer, the window brighter, the smell of bread stronger than it could ever have been.</u> Memory, I have come to believe, is less a recording than a retelling, revised a little with every visit.",
      },
    ],
    prompt: PROMPTS.function,
    choices: [
      "It describes the author's grandmother in order to explain why the author admired her.",
      "It argues that the author's memories of the kitchen are completely false.",
      "It offers a personal example that challenges the view of memory presented in the first sentence.",
      "It explains how the author's grandmother baked bread.",
    ],
    answer: "C",
    explanation:
      "Первое предложение — взгляд на память как на запись. Подчёркнутое («But…») — личный пример: каждый раз кухня вспоминается немного иначе. Это пример, опровергающий взгляд, — C. A и D уводят к бабушке, B — ловушка: автор говорит, что память «пересказывает», а не что воспоминания полностью ложны.",
  }),
  mcq({
    id: "rw-structure-040",
    skill: "structure",
    difficulty: "hard",
    passage:
      "When a city builds a new subway line, property values near the stations often rise. Economists have usually explained this as a direct result of easier travel: homes near stations become more desirable because residents can reach jobs more quickly. Urban economist Aidos Bekov adds a further factor. In several cities he studied, values began rising years before the stations opened—as soon as the routes were announced—suggesting that buyers' expectations, not just actual travel times, drive much of the change.",
    prompt: PROMPTS.structure,
    choices: [
      "It describes a pattern, gives the usual explanation for it, and then presents evidence pointing to an additional cause.",
      "It describes a pattern and then argues that the usual explanation for it is completely wrong.",
      "It compares subway systems in several cities and ranks them by cost.",
      "It explains how subway routes are chosen and why some are never built.",
    ],
    answer: "A",
    explanation:
      "Закономерность (цены у станций растут) → привычное объяснение (удобная дорога) → Беков «adds a further factor»: цены растут ещё до открытия, значит, важны ожидания. Это A. B — ловушка: Беков не отвергает привычное объяснение («not just actual travel times»). C и D не о тексте.",
  }),

  // ───────────── Cross-Text Connections
  mcq({
    id: "rw-cross-text-031",
    skill: "cross-text",
    difficulty: "easy",
    passage: [
      { label: "Text 1", text: "Many people believe that cracking your knuckles causes arthritis, a painful disease of the joints. Parents often warn children to stop the habit for this reason." },
      { label: "Text 2", text: "A doctor who cracked the knuckles of only one hand for several decades compared his two hands later in life. He found no difference in arthritis between them. Larger studies have reached a similar conclusion." },
    ],
    prompt: "Based on the texts, how would the author of Text 2 most likely respond to the belief described in Text 1?",
    choices: [
      "By agreeing that knuckle cracking is a major cause of arthritis",
      "By arguing that parents should encourage children to crack their knuckles",
      "By claiming that arthritis is not painful",
      "By pointing out that the available evidence does not support the belief",
    ],
    answer: "D",
    explanation:
      "Текст 2 приводит опыт врача и большие исследования: связи хруста суставов с артритом не нашли. Значит, данные не подтверждают убеждение — D. A противоречит тексту 2, B и C в нём не утверждаются.",
  }),
  mcq({
    id: "rw-cross-text-032",
    skill: "cross-text",
    difficulty: "easy",
    passage: [
      { label: "Text 1", text: "Some city officials want to replace a downtown parking garage with a public square. They argue that the square would attract more visitors to nearby shops and restaurants." },
      { label: "Text 2", text: "Owners of shops near the garage worry that removing it would hurt their businesses. Many of their customers, they say, drive in from surrounding towns and would have nowhere to park." },
    ],
    prompt: "Which choice best describes how the shop owners in Text 2 would most likely view the officials' argument in Text 1?",
    choices: [
      "As correct, because a public square would definitely bring more customers",
      "As overlooking the needs of customers who depend on the parking garage",
      "As irrelevant, because the shops do not depend on visitors",
      "As unclear, because the officials do not say where the square would be built",
    ],
    answer: "B",
    explanation:
      "Владельцы магазинов указывают, что многие покупатели приезжают на машинах и им негде будет парковаться — чиновники это не учли. Это B. A противоречит их опасениям, магазинам покупатели нужны (C), а место площади известно — на месте парковки (D).",
  }),
  mcq({
    id: "rw-cross-text-033",
    skill: "cross-text",
    difficulty: "easy",
    passage: [
      { label: "Text 1", text: "Researchers have found that people who spend time in green spaces, such as parks and forests, often report feeling calmer and less stressed afterward." },
      { label: "Text 2", text: "In a recent study, office workers who took a twenty-minute walk in a park during lunch had lower levels of a stress hormone in the afternoon than workers who walked the same distance along busy city streets." },
    ],
    prompt: "Which choice best describes how Text 2 relates to Text 1?",
    choices: [
      "Text 2 provides a specific study whose results are consistent with the findings described in Text 1.",
      "Text 2 argues that the findings in Text 1 apply only to forests.",
      "Text 2 shows that walking along city streets reduces stress more than walking in parks.",
      "Text 2 explains why some people dislike spending time outdoors.",
    ],
    answer: "A",
    explanation:
      "Текст 1 — общий вывод о пользе зелёных мест, текст 2 — конкретное исследование: после прогулки в парке гормона стресса меньше. Он согласуется с текстом 1 — A. B и C противоречат тексту 2, о нелюбви к прогулкам (D) не сказано.",
  }),
  mcq({
    id: "rw-cross-text-034",
    skill: "cross-text",
    difficulty: "easy",
    passage: [
      { label: "Text 1", text: "Some educators argue that students should learn cursive handwriting, saying it improves fine motor skills and allows students to read historical documents." },
      { label: "Text 2", text: "Other educators argue that time spent teaching cursive would be better spent teaching typing, since most students will write far more on keyboards than by hand in their adult lives." },
    ],
    prompt: "Based on the texts, how would the educators in Text 2 most likely respond to the argument in Text 1?",
    choices: [
      "By agreeing that cursive should be the main focus of writing instruction",
      "By arguing that historical documents should not be studied",
      "By suggesting that the benefits of cursive matter less than the practical value of typing",
      "By claiming that fine motor skills cannot be improved in school",
    ],
    answer: "C",
    explanation:
      "Педагоги текста 2 не спорят с пользой прописи напрямую, но считают время на неё лучше потратить на печать — она нужнее во взрослой жизни. Это C. A противоречит тексту 2, B и D они не утверждают.",
  }),
  mcq({
    id: "rw-cross-text-035",
    skill: "cross-text",
    difficulty: "medium",
    passage: [
      { label: "Text 1", text: "Wolves were reintroduced to a large national park in the 1990s. Many ecologists credit the wolves with helping riverside trees recover: by hunting elk, which feed on young trees, the wolves allowed willows and aspens to grow again along streams." },
      { label: "Text 2", text: "Ecologist Rosa Jimenez agrees that the trees have recovered in some areas but notes that beavers also returned to the park during the same period. Beaver dams raise water levels along streams, which helps willows grow. The recovery, she argues, likely had several causes working together." },
    ],
    prompt: "Based on the texts, how would Jimenez (Text 2) most likely respond to the ecologists' view in Text 1?",
    choices: [
      "By suggesting that the view credits wolves alone for a change that probably had more than one cause",
      "By arguing that wolves have harmed riverside trees in the park",
      "By denying that any trees have recovered along the park's streams",
      "By claiming that elk do not eat young trees",
    ],
    answer: "A",
    explanation:
      "Хименес соглашается, что деревья восстановились, но указывает на бобров, вернувшихся в то же время, и считает, что причин было несколько. Значит, взгляд текста 1 приписывает всё волкам — A. B и D она не утверждает, C противоречит её согласию с восстановлением.",
  }),
  mcq({
    id: "rw-cross-text-036",
    skill: "cross-text",
    difficulty: "medium",
    passage: [
      { label: "Text 1", text: "Writer Ilyas Akhmetov argues that translators should stay as close as possible to the original wording of a text. A translator who changes the words, he says, risks replacing the author's voice with his or her own." },
      { label: "Text 2", text: "Translator Mariya Lebedeva points out that jokes, idioms, and wordplay often make no sense when translated word for word. To preserve the effect an author intended—a laugh, for example—a translator sometimes has to choose completely different words." },
    ],
    prompt: "Based on the texts, how would Lebedeva (Text 2) most likely respond to Akhmetov's position in Text 1?",
    choices: [
      "She would agree that translators should never change an author's wording.",
      "She would argue that translators should add their own jokes to every text.",
      "She would claim that idioms are impossible to translate in any way.",
      "She would suggest that staying close to the original words can sometimes fail to preserve what the author intended.",
    ],
    answer: "D",
    explanation:
      "Ахметов: держись слов оригинала, чтобы сохранить голос автора. Лебедева: при дословном переводе шутка теряется, и чтобы сохранить замысел, иногда нужны другие слова. То есть буквальность иногда не сохраняет задуманного — D. A противоречит ей, B — преувеличение, C — она как раз говорит, что их можно передать иначе.",
  }),
  mcq({
    id: "rw-cross-text-037",
    skill: "cross-text",
    difficulty: "hard",
    passage: [
      { label: "Text 1", text: "Many scientists have argued that the ability to recognize oneself in a mirror is a sign of self-awareness. Animals such as chimpanzees and dolphins pass the mirror test, touching a mark on their bodies that they can see only in their reflection, while most other animals do not." },
      { label: "Text 2", text: "Biologist Takumi Sato points out that the mirror test relies heavily on vision. Dogs, which depend more on smell than on sight, usually fail the test. Yet in experiments where dogs were presented with their own scent altered by an unfamiliar odor, they investigated it far longer than unaltered samples—suggesting they may recognize their own scent as their own." },
    ],
    prompt: "Based on the texts, how would Sato (Text 2) most likely respond to the use of the mirror test described in Text 1?",
    choices: [
      "He would argue that chimpanzees and dolphins do not actually pass the mirror test.",
      "He would caution that failing the test may not show a lack of self-awareness in animals that rely mainly on senses other than sight.",
      "He would agree that animals that fail the mirror test lack self-awareness.",
      "He would claim that smell is a more important sense than sight for all animals.",
    ],
    answer: "B",
    explanation:
      "Сато указывает, что тест опирается на зрение, а собаки, живущие обонянием, «узнают» свой запах. Значит, провал теста может не означать отсутствия самосознания у животных, которые полагаются на другие чувства, — B. A он не утверждает, C противоречит его опытам, D — преувеличение («for all animals»).",
  }),
  mcq({
    id: "rw-cross-text-038",
    skill: "cross-text",
    difficulty: "hard",
    passage: [
      { label: "Text 1", text: "Historian Gulmira Saparova argues that the decline of the caravan trade across Central Asia in the 1600s was caused mainly by European ships. Once merchants could carry silk and spices by sea, she argues, the long overland routes lost their importance." },
      { label: "Text 2", text: "Historian Henrik Dahl points out that overland trade in several regions of Central Asia actually grew during parts of the 1600s, as merchants shifted from luxury goods toward everyday items such as cotton cloth, horses, and tea for nearby markets. Sea routes, he suggests, replaced only one part of the overland trade." },
    ],
    prompt: "Based on the texts, how would Dahl (Text 2) most likely respond to Saparova's claim in Text 1?",
    choices: [
      "By agreeing that overland trade disappeared entirely after European ships arrived",
      "By arguing that European ships never carried silk or spices",
      "By suggesting that Saparova describes a decline in one kind of trade as if it were a decline in overland trade as a whole",
      "By claiming that luxury goods were never traded overland",
    ],
    answer: "C",
    explanation:
      "Даль показывает: в части регионов сухопутная торговля даже росла, просто сменился товар (повседневный вместо роскоши), а морские пути заменили лишь одну её часть. Значит, Сапарова принимает спад торговли роскошью за спад всей сухопутной торговли — C. A противоречит Далю, B и D он не утверждает.",
  }),
  mcq({
    id: "rw-cross-text-039",
    skill: "cross-text",
    difficulty: "hard",
    passage: [
      { label: "Text 1", text: "A study found that people who regularly use public libraries report higher levels of life satisfaction than people who rarely use them. Some library advocates have cited this result as evidence that libraries improve people's well-being." },
      { label: "Text 2", text: "Sociologist Nadia Farouk notes that frequent library users in the study also tended to have more free time, live closer to city centers, and belong to more community groups than other participants. Any of these factors, she argues, could also be linked to greater life satisfaction." },
    ],
    prompt: "Based on the texts, how would Farouk (Text 2) most likely respond to the advocates' use of the study described in Text 1?",
    choices: [
      "She would argue that the association found in the study may not show that libraries themselves cause greater well-being.",
      "She would argue that library users are less satisfied with their lives than other people.",
      "She would agree that the study proves libraries improve well-being.",
      "She would claim that the study's participants did not actually use libraries.",
    ],
    answer: "A",
    explanation:
      "Фарук перечисляет другие отличия активных читателей (свободное время, жизнь в центре, общественные группы), каждое из которых может быть связано с удовлетворённостью. Значит, связь не доказывает, что причина — библиотеки: A. B противоречит данным, C — наоборот, D она не утверждает.",
  }),
  mcq({
    id: "rw-cross-text-040",
    skill: "cross-text",
    difficulty: "hard",
    passage: [
      { label: "Text 1", text: "Critic Elena Morozova praises the composer's late symphonies for their emotional restraint. Unlike his early works, which she finds overly dramatic, the late symphonies express sorrow quietly, through sparse melodies and long silences." },
      { label: "Text 2", text: "Musicologist Oskar Brenner agrees that the late symphonies are quieter on the surface. But studying the composer's handwritten scores, he found instructions to performers—\"tear at the strings,\" \"almost a scream\"—that are often ignored in modern recordings. Played as the composer directed, Brenner argues, the late works are hardly restrained at all." },
    ],
    prompt: "Based on the texts, how would Brenner (Text 2) most likely respond to Morozova's praise in Text 1?",
    choices: [
      "He would agree that the late symphonies express emotion quietly and with restraint.",
      "He would argue that the early works are more restrained than the late ones.",
      "He would deny that the late symphonies contain any silences.",
      "He would suggest that the restraint Morozova admires may reflect how the works are usually performed rather than what the composer intended.",
    ],
    answer: "D",
    explanation:
      "Бреннер признаёт, что звучат поздние симфонии тише, но в рукописях нашёл указания играть яростно, которые в современных записях не выполняют. Значит, сдержанность, которую хвалит Морозова, может идти от исполнения, а не от замысла композитора — D. A — ловушка: он соглашается лишь с поверхностным впечатлением. B и C он не утверждает.",
  }),
];

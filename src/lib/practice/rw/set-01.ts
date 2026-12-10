import "server-only";
import { mcq, PROMPTS } from "@/lib/course/build";
import type { Question } from "@/lib/sat/types";

/** Партия 1: по одной задаче на каждый навык RW. */
export const RW_SET_1: Question[] = [
  mcq({
    id: "rw-words-001",
    skill: "words",
    difficulty: "easy",
    passage:
      "Botanist Lena Ortiz expected the long drought to destroy the orchard, but the old pear trees proved surprisingly ______: by late summer, most of them had recovered and were bearing fruit again.",
    prompt: PROMPTS.word,
    choices: ["fragile", "resilient", "ornamental", "dormant"],
    answer: "B",
    explanation:
      "После двоеточия — подсказка: деревья восстановились и снова плодоносят. Нужно слово «способный восстановиться» — resilient. Fragile (хрупкий) говорит обратное, ornamental (декоративный) не связан со смыслом, dormant (в спячке) противоречит тому, что деревья плодоносят.",
  }),
  mcq({
    id: "rw-structure-001",
    skill: "structure",
    difficulty: "medium",
    passage:
      "For decades, many city planners assumed that building wider roads would reduce traffic. A study of traffic in dozens of American cities, however, found that adding lanes led to an almost equal increase in driving, as the new road space attracted new trips. Since then, some planners have shifted their attention from building roads to improving public transit.",
    prompt: PROMPTS.structure,
    choices: [
      "It describes a study, questions the study's methods, and proposes a different study.",
      "It presents two competing theories about traffic and concludes that both are incorrect.",
      "It explains how city roads are built and then lists several costs of building them.",
      "It states a long-held assumption, presents evidence that challenges it, and notes a response to that evidence.",
    ],
    answer: "D",
    explanation:
      "Три части текста: «долго считали, что широкие дороги уменьшают пробки» → «исследование показало обратное» → «часть планировщиков переключилась на транспорт». Это и описывает D. В A методы исследования никто не критикует, в B нет двух теорий, в C ничего нет о строительстве и затратах.",
  }),
  mcq({
    id: "rw-cross-text-001",
    skill: "cross-text",
    difficulty: "hard",
    passage: [
      {
        label: "Text 1",
        text: "Many historians describe the printing press as the main cause of rising literacy in fifteenth-century Europe. Cheaper books, they argue, gave ordinary people a reason to learn to read for the first time.",
      },
      {
        label: "Text 2",
        text: "Records from several German towns show that schools for merchants' children were expanding decades before printed books became common. Demand for reading, it seems, may have helped create the market for printing rather than the other way around.",
      },
    ],
    prompt: "Based on the texts, how would the author of Text 2 most likely respond to the historians' claim in Text 1?",
    choices: [
      "By suggesting that the relationship between printing and literacy may have run in the opposite direction",
      "By agreeing that cheaper books were the main reason ordinary people learned to read",
      "By arguing that printed books had no effect on European society",
      "By claiming that schools for merchants' children were less common than historians believe",
    ],
    answer: "A",
    explanation:
      "В тексте 1: печать → грамотность. Автор текста 2 говорит, что школы росли раньше книг и спрос на чтение «мог создать рынок для печати» — то есть причина и следствие, возможно, наоборот. Это A. B — позиция текста 1. C — слишком сильно: автор не говорит, что влияния не было. D противоречит тексту 2: школы как раз расширялись.",
  }),
  mcq({
    id: "rw-central-idea-001",
    skill: "central-idea",
    difficulty: "medium",
    passage:
      "Octopuses have no bones, yet they can open jars, squeeze through gaps barely larger than their eyes, and change both the color and the texture of their skin within seconds. Researchers studying these abilities point out that much of the animal's control does not come from its brain alone: about two-thirds of an octopus's neurons are located in its arms, which allows each arm to respond to its surroundings with surprising independence.",
    prompt: PROMPTS.mainIdea,
    choices: [
      "Octopuses are more intelligent than any other animal that lacks bones.",
      "Researchers have only recently discovered how octopuses change the color of their skin.",
      "An octopus's unusual abilities depend partly on a nervous system that spreads control into its arms.",
      "Octopuses use their arms mainly to open jars and to escape through small gaps.",
    ],
    answer: "C",
    explanation:
      "Первое предложение перечисляет умения осьминога, второе объясняет их: большая часть нейронов — в щупальцах, и каждое щупальце действует почти самостоятельно. Это C. A — сравнения с другими животными в тексте нет. B — о «недавнем открытии» ничего не сказано. D — деталь из первого предложения, а не главная мысль.",
  }),
  mcq({
    id: "rw-evidence-text-001",
    skill: "evidence-text",
    difficulty: "medium",
    passage:
      "Ecologist Mariam Haddad argues that even small gardens in cities can support a surprising variety of pollinating insects, such as bees and butterflies.",
    prompt: "Which finding, if true, would most directly support Haddad's argument?",
    choices: [
      "Most city residents surveyed said that they would like more gardens in their neighborhoods.",
      "In a survey of 40 small city gardens, researchers recorded more than 90 species of bees, butterflies, and hoverflies.",
      "Large rural farms produce more fruit per acre than small urban gardens do.",
      "Some urban gardens are planted mainly with grasses that do not produce flowers.",
    ],
    answer: "B",
    explanation:
      "Утверждение — про разнообразие опылителей в маленьких городских садах. Прямо его подтверждает только B: в 40 небольших садах нашли больше 90 видов. A — о мнении жителей, а не о насекомых. C сравнивает урожай. D скорее ослабляет утверждение.",
  }),
  mcq({
    id: "rw-evidence-data-001",
    skill: "evidence-data",
    difficulty: "medium",
    passage:
      "A middle school started a program that lets students choose their own library books. The school librarian claims that the program increased average daily reading time in every grade and that the increase was largest among the oldest students.",
    table: {
      title: "Average Daily Reading Time (minutes)",
      headers: ["Grade", "Before program", "After program"],
      rows: [
        ["6", "18", "27"],
        ["7", "15", "26"],
        ["8", "12", "24"],
      ],
    },
    prompt: "Which choice most effectively uses data from the table to support the librarian's claim?",
    choices: [
      "Grade 6 students read for an average of 18 minutes per day before the program.",
      "After the program, grade 7 students read for more minutes per day than grade 6 students did.",
      "Before the program, grade 8 students read less than students in any other grade.",
      "Reading time rose in all three grades, and the increase was greatest in grade 8, at 12 minutes per day.",
    ],
    answer: "D",
    explanation:
      "Утверждение из двух частей: рост в каждом классе и самый большой рост у старших. Прирост: 6 класс +9, 7 класс +11, 8 класс +12 — обе части подтверждает только D. A и C описывают время только до программы. B неверно по таблице: 26 < 27.",
  }),
  mcq({
    id: "rw-inference-001",
    skill: "inference",
    difficulty: "medium",
    passage:
      "Archaeologists excavating an ancient coastal settlement found thousands of fish bones in household trash pits from the settlement's early years but almost none in pits from its final decades. Over the same period, the number of sheep and goat bones in the pits rose sharply. This pattern suggests that ______",
    prompt: PROMPTS.logical,
    choices: [
      "residents relied less on fishing and more on raising animals as time went on.",
      "the settlement was abandoned because the nearby sea became too polluted for fish.",
      "residents stopped eating meat during the settlement's final decades.",
      "fish were more common near the coast in later years than in earlier ones.",
    ],
    answer: "A",
    explanation:
      "Рыбьих костей со временем почти не стало, а костей овец и коз — гораздо больше. Самый осторожный вывод: жители меньше рыбачили и больше разводили скот — это A. B добавляет причину (загрязнение), о которой текст молчит. C противоречит росту числа костей овец. D противоречит данным.",
  }),
  mcq({
    id: "rw-boundaries-001",
    skill: "boundaries",
    difficulty: "medium",
    passage:
      "The city's new marathon route passes through five ______ organizers expect more than 30,000 spectators to line the course on race day.",
    prompt: PROMPTS.conventions,
    choices: ["neighborhoods,", "neighborhoods", "neighborhoods;", "neighborhoods, which"],
    answer: "C",
    explanation:
      "До пропуска — полное предложение (маршрут проходит через пять районов), после — ещё одно (организаторы ждут зрителей). Два независимых предложения без союза соединяет точка с запятой — C. Одна запятая (A) — comma splice, без знака (B) — run-on, «which» (D) ломает грамматику второй части.",
  }),
  mcq({
    id: "rw-form-001",
    skill: "form",
    difficulty: "easy",
    passage:
      "The collection of rare maps that the university library acquired last spring ______ now available for students to view online.",
    prompt: PROMPTS.conventions,
    choices: ["are", "have been", "were", "is"],
    answer: "D",
    explanation:
      "Подлежащее — collection (единственное число), а не maps и не library. Слово now требует настоящего времени. Значит, is — D. «Are», «have been», «were» — формы для множественного числа, и «were» к тому же прошедшее время.",
  }),
  mcq({
    id: "rw-transitions-001",
    skill: "transitions",
    difficulty: "easy",
    passage:
      "Around 1900, electric cars were popular in many American cities because they were quiet and easy to start. ______ gasoline-powered cars soon took over the market, largely because gasoline was cheap and the new cars could travel much farther on a single tank.",
    prompt: PROMPTS.transition,
    choices: ["Nevertheless,", "Similarly,", "For example,", "In addition,"],
    answer: "A",
    explanation:
      "Сначала — электромобили были популярны, затем — бензиновые всё равно вытеснили их. Это противопоставление: Nevertheless (тем не менее) — A. Similarly и In addition добавляют сходную мысль, For example вводит пример — ни то, ни другое здесь не подходит.",
  }),
  mcq({
    id: "rw-synthesis-001",
    skill: "synthesis",
    difficulty: "medium",
    notes: [
      "Wangari Maathai was a Kenyan environmental activist.",
      "In 1977, she founded the Green Belt Movement.",
      "The movement organized groups of women to plant trees across Kenya.",
      "The trees helped reduce soil erosion and provided firewood for local communities.",
      "In 2004, Maathai became the first African woman to receive the Nobel Peace Prize.",
    ],
    prompt:
      "The student wants to emphasize what the Green Belt Movement did. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    choices: [
      "Wangari Maathai, a Kenyan environmental activist, received the Nobel Peace Prize in 2004.",
      "Founded by Wangari Maathai in 1977, the Green Belt Movement organized groups of women to plant trees across Kenya.",
      "In 2004, the first African woman to receive the Nobel Peace Prize was Wangari Maathai.",
      "Trees can reduce soil erosion and also provide firewood for local communities.",
    ],
    answer: "B",
    explanation:
      "Цель — показать, что делало движение. Только B говорит о самом движении и его работе: женщины сажали деревья по всей Кении. A и C — о премии Маатаи, D — о пользе деревьев вообще, без упоминания движения.",
  }),
];

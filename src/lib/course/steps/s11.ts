import "server-only";
import { afterLesson, example, mcq, PROMPTS, type CourseStep } from "../build";

const C = "central-idea" as const;
const E = "evidence-text" as const;

export const step11: CourseStep = {
  id: "sat-11",
  course: "sat",
  n: 11,
  section: "rw",
  title: "Central Ideas and Details, Command of Evidence",
  lesson: "Урок 11 · понедельник, 25 января",
  opensAt: afterLesson("2027-01-25"),
  summary:
    "На уроке тренировали главную мысль короткого текста (Central Ideas and Details) и выбор доказательства: какая цитата или результат эксперимента подтверждает утверждение учёных (Command of Evidence: Textual).",
  goals: [
    "Формулировать главную мысль одной фразой и не путать её с частным примером",
    "Узнавать ловушки: too narrow, too broad, not mentioned, distortion",
    "Находить утверждение учёных и сверять с ним цитату или результат эксперимента",
  ],
  minutes: 55,
  blocks: [
    { kind: "heading", text: "Главная мысль" },
    {
      kind: "steps",
      items: [
        "Переводи каждое предложение простыми словами.",
        "Найди, ради чего написан текст. Часто это первое или последнее предложение, особенно после however.",
        "Скажи главную мысль одной фразой — это и есть прогноз.",
        "Ищи вариант, который охватывает весь текст, а не один его кусок.",
      ],
    },
    {
      kind: "traps",
      title: "Ловушки главной мысли",
      items: [
        { name: "Too narrow — слишком узко", text: "Вариант верно пересказывает одно предложение или частный пример, но текст не о нём." },
        { name: "Too broad — слишком широко", text: "Вариант говорит о теме вообще («музыка важна для людей»), а не о том, что утверждает текст." },
        { name: "Not mentioned — нет в тексте", text: "Звучит разумно, но в тексте этого нет: другие люди, причины, сравнения." },
        { name: "Distortion — искажение", text: "Слова из текста, но смысл изменён: «критики считают X, и лингвисты согласны» — а лингвисты против; proves и always вместо suggests и some." },
      ],
    },
    { kind: "heading", text: "Доказательство из текста" },
    {
      kind: "text",
      text: "Три вида вопросов: какая цитата иллюстрирует утверждение (часто из стихотворения или романа), какая находка подтверждает гипотезу, какая находка её ослабляет.",
    },
    {
      kind: "steps",
      items: [
        "<b>Вопрос:</b> подтвердить (support), проиллюстрировать (illustrate) или ослабить (weaken)?",
        "<b>Утверждение</b> — обычно в последних 1–2 предложениях. Разбери: о ком оно, что утверждает, в какую сторону.",
        "<b>Прогноз:</b> что должно быть в цитате или находке, чтобы утверждение подтвердилось?",
        "<b>Отсев:</b> не о том, только половина утверждения, обратное направление.",
        "Для «ослабить» ищи противоположное прогнозу.",
      ],
    },
    {
      kind: "tip",
      title: "Причина и следствие",
      text: "Если гипотеза «X вызывает Y», лучшее подтверждение — эксперимент: убрали X — Y исчез или изменился. Просто «X и Y встречаются вместе» доказывает слабее.",
    },
    { kind: "heading", text: "Разберём на примерах" },
    example(
      mcq({
        id: "c11-e1",
        skill: C,
        difficulty: "medium",
        passage:
          "Many cities plant trees mainly to make streets more attractive. But trees also cool neighborhoods: shade lowers the temperature of pavement, and water evaporating from leaves cools the surrounding air. In one study of a large city, blocks with many trees were up to 4°C cooler on summer afternoons than blocks with few trees, a difference that can reduce how much energy residents use for air conditioning.",
        prompt: PROMPTS.mainIdea,
        choices: [
          "Cities plant trees mainly because trees make streets more attractive.",
          "In addition to making streets attractive, trees can lower temperatures in city neighborhoods.",
          "Water evaporating from leaves is the main reason trees cool the air.",
          "Air conditioning uses more energy in large cities than in small ones.",
        ],
        answer: "B",
        explanation: "",
      }),
      [
        "Перевод: деревья сажают для красоты → но они ещё и охлаждают → исследование: на 4°C прохладнее, меньше кондиционеров.",
        "Главная мысль: деревья не только украшают, но и охлаждают город. Это B.",
        "A — деталь из первого предложения, и текст как раз говорит «но не только». C — деталь (одна из двух причин, к тому же «main» — слишком сильно). D — вне текста.",
      ],
      "Пример 1 · главная мысль",
    ),
    example(
      mcq({
        id: "c11-e2",
        skill: E,
        difficulty: "medium",
        passage:
          "A biologist hypothesizes that a species of desert lizard changes color mainly to control its body temperature rather than to hide from predators. The lizard is dark in the cool morning and becomes much lighter by midday.",
        prompt: "Which finding, if true, would most directly support the biologist's hypothesis?",
        choices: [
          "Lizards kept in a lab at a constant warm temperature stayed light all day, even when a model of a predator was placed nearby.",
          "The lizard's main predators are birds that hunt in the early morning.",
          "Other species of lizards in the same desert do not change color.",
          "The lizard is lighter in color than the sand where it usually rests.",
        ],
        answer: "A",
        explanation: "",
      }),
      [
        "Гипотеза: цвет меняется из-за температуры, а не из-за хищников.",
        "Прогноз: нужен результат, где цвет зависит от температуры и не зависит от хищника.",
        "A: температура постоянная — цвет не менялся, даже рядом с «хищником». Это именно то, что нужно.",
        "B скорее связывает цвет с хищниками. C и D не говорят о связи цвета с температурой.",
      ],
      "Пример 2 · какая находка подтвердит гипотезу",
    ),
  ],
  remember: [
    "Главная мысль — про весь текст, а не про одно предложение.",
    "Утверждение разбери до вариантов: о ком, что, в какую сторону.",
    "Support — ищи совпадение с прогнозом, weaken — противоположное.",
  ],
  practice: [
    mcq({
      id: "c11-p01",
      skill: C,
      difficulty: "easy",
      passage:
        "For years, the old train station in the town of Millbrook stood empty. In 2019, a group of residents raised money to repair the building and turned it into a community center. Today, the station hosts art classes, a weekly farmers' market, and meetings of local clubs, and it has become one of the busiest places in town.",
      prompt: PROMPTS.mainIdea,
      choices: [
        "The train station in Millbrook was built many years ago.",
        "Residents of Millbrook turned an unused train station into a busy community center.",
        "Farmers' markets are popular in small towns.",
        "Millbrook needs a new train station.",
      ],
      answer: "B",
      explanation: "Текст: станция пустовала → жители отремонтировали → теперь это оживлённый центр. B охватывает всё. A и C — детали или вне текста, D — вне текста.",
    }),
    mcq({
      id: "c11-p02",
      skill: C,
      difficulty: "medium",
      passage:
        "Some critics complain that the slang teenagers use online, such as newly invented words and shortened phrases, shows that young people are losing the ability to communicate clearly. Linguists, however, point out that every generation has created slang that older people disliked, and that inventing new words is a normal way for languages to change. In their view, new slang does not mean that language as a whole is getting worse.",
      prompt: PROMPTS.mainIdea,
      choices: [
        "Critics and linguists agree that online slang harms communication.",
        "Teenagers today invent more slang than any previous generation did.",
        "Although some critics see online slang as a sign of decline, linguists view it as a normal part of language change.",
        "Linguists are the main source of concern about how teenagers write online.",
      ],
      answer: "C",
      explanation:
        "Критики против сленга, лингвисты — что это нормально. C передаёт обе позиции. A — наполовину верно (лингвисты не согласны), B — вне текста, D — противоречие.",
    }),
    mcq({
      id: "c11-p03",
      skill: C,
      difficulty: "medium",
      passage: [
        {
          intro: "The following text is from a novel.",
          text: "Grandmother Ruth never wrote her recipes down. When Eliza asked how much flour went into the bread, Ruth only laughed and said, \"Enough.\" So Eliza began standing beside her every Sunday, watching her hands, measuring the flour in her own palm, until one morning she baked a loaf that Ruth tasted in silence and then quietly asked for a second slice.",
        },
      ],
      prompt: PROMPTS.mainIdea,
      choices: [
        "Eliza learns her grandmother's baking by patiently watching and practicing, and finally earns her approval.",
        "Ruth refuses to teach Eliza because she wants to keep her recipes secret.",
        "Eliza prefers to bake from written recipes rather than from memory.",
        "Ruth bakes bread every Sunday for her entire family.",
      ],
      answer: "A",
      explanation:
        "Рецептов нет → Элиза каждое воскресенье смотрит и пробует → бабушка молча просит второй кусок (одобрение). Это A. B — вне текста (о секрете ничего нет), D — деталь, которой в тексте нет.",
    }),
    mcq({
      id: "c11-p04",
      skill: C,
      difficulty: "hard",
      passage:
        "Octopuses can solve puzzles in laboratory settings, such as unscrewing jars and finding their way through mazes. Unlike animals with backbones, octopuses have most of their neurons in their arms rather than in a central brain. Researchers have found that even an arm separated from the body can still respond to its surroundings in goal-directed ways, such as reaching toward food.",
      prompt: "Which choice best states the main idea of the text?",
      choices: [
        "Octopus intelligence is best understood as located entirely in a central brain.",
        "Octopus arms can think independently in the same way a whole animal can.",
        "The study of octopuses will soon replace other areas of brain research.",
        "Much of an octopus's ability to process information may be located in its arms rather than only in its brain.",
      ],
      answer: "D",
      explanation:
        "Нейроны в основном в щупальцах, отделённое щупальце реагирует на окружение — обработка информации распределена. Это D. B — слишком сильно (как целое животное), A — противоречие, C — вне текста.",
    }),
    mcq({
      id: "c11-p05",
      skill: C,
      difficulty: "hard",
      passage:
        "Economists have long used the number of new businesses opened each year as a sign of a healthy economy. Economist Priya Raman argues that this number can be misleading. In regions where good jobs are scarce, she notes, many people start small businesses because they have few other options, not because economic conditions are strong. A rise in new businesses, then, may sometimes reflect hardship rather than growth.",
      prompt: PROMPTS.mainIdea,
      choices: [
        "Economists should stop measuring how many new businesses open each year.",
        "Raman suggests that an increase in new businesses does not always indicate a strong economy.",
        "Most small businesses are started by people who cannot find other jobs.",
        "Regions with many new businesses always have weak economies.",
      ],
      answer: "B",
      explanation:
        "Раман: рост числа новых бизнесов иногда означает трудности, а не рост. Это B. A — вне текста (она не предлагает перестать считать), C и D — слишком сильно (most, always).",
    }),
    mcq({
      id: "c11-p06",
      skill: E,
      difficulty: "medium",
      passage:
        "A team of marine biologists hypothesizes that a recent decline in kelp forests along part of a coastline is caused mainly by an increase in the population of sea urchins, which feed on kelp.",
      prompt: "Which finding, if true, would most directly support the team's hypothesis?",
      choices: [
        "Sea urchins are an important food source for sea otters along the same coastline.",
        "Kelp forests in the area grow at different rates at different ocean depths.",
        "In areas where sea urchins were removed by divers, kelp forests grew back.",
        "Sea urchin populations stayed the same in regions where kelp forests did not decline.",
      ],
      answer: "C",
      explanation:
        "Гипотеза «ежи → меньше ламинарии». Сильнее всего подтверждает эксперимент: ежей убрали — ламинария вернулась (C). A и B — вне гипотезы, D — не показывает, что ежи вызывают упадок.",
    }),
    mcq({
      id: "c11-p07",
      skill: E,
      difficulty: "medium",
      passage:
        "A historian claims that workers in a certain ancient temple understood how building materials affect sound and deliberately used this knowledge to shape how sound was heard inside the temple.",
      prompt: "Which finding, if true, would most directly support the historian's claim?",
      choices: [
        "The temple's main hall had a high ceiling, a feature common in many ancient buildings.",
        "Records show that during ceremonies, workers hung thick curtains in certain rooms to reduce echoes and keep music in designated areas.",
        "The innermost room of the temple was probably one of the quietest spaces in the building.",
        "Musicians who performed in the temple used drums and flutes.",
      ],
      answer: "B",
      explanation:
        "Утверждение: знали, как материалы влияют на звук, и использовали это намеренно. B — повесили занавесы, чтобы убрать эхо: и знание, и намеренное действие. A и C — не показывают намерения, D — вне утверждения.",
    }),
    mcq({
      id: "c11-p08",
      skill: E,
      difficulty: "medium",
      passage:
        "\"The Lighthouse Keeper\" is a poem by a student writer. In the poem, the speaker describes the solitude of living alone on a rocky island but also suggests that the speaker finds meaning in helping others from a distance.",
      prompt: "Which quotation from the poem most effectively illustrates the claim?",
      choices: [
        "\"The waves rise up in winter, gray and wide, / And crash against the rocks on every side.\"",
        "\"The lamp was built a hundred years ago / By hands whose names the island does not know.\"",
        "\"No neighbor knocks; no voice but wind replies— / Yet every ship I guide home is a friend.\"",
        "\"In spring the gulls return to nest and cry / Above the cliffs beneath a pale blue sky.\"",
      ],
      answer: "C",
      explanation:
        "В утверждении две части: одиночество и смысл в помощи другим. C содержит обе: никто не стучит — одиночество; каждый корабль, который я веду домой, — друг. Остальные описывают природу или историю маяка.",
    }),
    mcq({
      id: "c11-p09",
      skill: E,
      difficulty: "hard",
      passage:
        "A researcher hypothesizes that students remember new vocabulary better when they study words spread out over several days rather than all at once in a single long session.",
      prompt: "Which finding, if true, would most directly weaken the researcher's hypothesis?",
      choices: [
        "Students who studied words over several days reported enjoying the process more.",
        "Students who studied in a single long session finished studying more quickly.",
        "Students who studied over several days remembered more words a month later.",
        "A month later, students who studied in one long session remembered as many words as students who studied over several days.",
      ],
      answer: "D",
      explanation:
        "Ослабить — значит показать, что распределённое повторение не лучше. D: через месяц результаты одинаковы. C, наоборот, подтверждает. A и B — не про запоминание.",
    }),
    mcq({
      id: "c11-p10",
      skill: E,
      difficulty: "hard",
      passage:
        "A team of ecologists claims that wolves returning to a national park helped riverside willow trees recover by reducing the number of elk, which eat young willows. The team argues that the effect came from fewer elk rather than from changes in rainfall.",
      prompt: "Which finding, if true, would most directly support the team's claim?",
      choices: [
        "Willows recovered only along rivers where elk numbers fell, even though rainfall was similar across the park.",
        "Rainfall in the park increased in the years after the wolves returned.",
        "Wolves in the park also hunt smaller animals, such as rabbits.",
        "Willows are one of several kinds of trees that grow along rivers in the park.",
      ],
      answer: "A",
      explanation:
        "Нужно показать, что дело в лосях, а не в дождях. A: дожди везде одинаковые, а ивы восстановились только там, где лосей стало меньше. B подтверждает другую причину — это ослабляет утверждение. C и D — не о связи лосей и ив.",
    }),
  ],
};

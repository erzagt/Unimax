import "server-only";
import { afterLesson, quiz, type CourseStep } from "../build";

export const essay03: CourseStep = {
  id: "essay-03",
  course: "essay",
  n: 3,
  section: "rw",
  title: "Сцена и детали",
  lesson: "Урок 16 · пятница, 5 февраля",
  opensAt: afterLesson("2027-02-05"),
  summary:
    "На уроке учились превращать абстрактную фразу («я очень волновался») в сцену, по которой читатель сам поймёт, что происходит. Разобрали пять опор воспоминания и пять ошибок деталей.",
  goals: [
    "Восстанавливать момент по пяти опорам",
    "Писать сцену, из которой читатель сам делает вывод",
    "Узнавать ошибки деталей и убирать их",
  ],
  minutes: 50,
  blocks: [
    { kind: "heading", text: "Показ и рассказ — пара, а не правило" },
    {
      kind: "table",
      headers: ["Показ (сцена)", "Рассказ"],
      rows: [
        ["Замедляет время", "Сжимает время"],
        ["Ставит читателя внутрь момента", "Даёт контекст"],
        ["Даёт доказательство, которое можно увидеть", "Коротко называет мысль"],
        ["Читатель делает вывод сам", "Соединяет моменты между собой"],
      ],
    },
    {
      kind: "tip",
      title: "Когда рассказ не работает",
      text: "Когда утверждение о тебе требует доказательства. «Я много работал» — рассказ. Чтобы в это поверили, нужна сцена.",
    },
    { kind: "heading", text: "Пять опор, чтобы восстановить момент" },
    {
      kind: "steps",
      items: [
        "<b>Место.</b> Где ты был? Что было под руками?",
        "<b>Время.</b> Когда это было? Сколько длился момент?",
        "<b>Предмет.</b> Что ты держал, во что был одет, на что смотрел?",
        "<b>Мысль дословно.</b> Какая фраза крутилась в голове?",
        "<b>Звук и ещё одно ощущение.</b> Один звук плюс запах, вкус или физическое ощущение.",
      ],
    },
    {
      kind: "text",
      text: "Бери то, что даёт память, а не всё подряд: пять чувств в одном абзаце — это перегруз, а не сцена.",
    },
    { kind: "heading", text: "Абстрактная фраза → сцена" },
    {
      kind: "table",
      headers: ["Абстрактно", "Сцена (пример, написан для курса)"],
      rows: [
        [
          "<i>I was extremely nervous before the competition.</i>",
          "<i>I read the first line of my speech for the fifth time and still could not remember the second. The judge's pen clicked twice. I wiped my palm on my blazer, left a dark print on the navy fabric, and stood up before they called my name.</i>",
        ],
      ],
    },
    {
      kind: "text",
      text: "Слово «nervous» в сцене не встречается — читатель видит его сам: забытая строка, щелчок ручки, мокрая ладонь, вскочил раньше времени.",
    },
    {
      kind: "traps",
      title: "Пять ошибок деталей",
      items: [
        { name: "Украшение", text: "Деталь ничего не сообщает о тебе: «солнце светило ярко»." },
        { name: "Перегруз", text: "Слишком много чувств и подробностей сразу — читатель не понимает, что важно." },
        { name: "Прилагательное вместо доказательства", text: "«It was a stressful moment» — ярлык, а не сцена." },
        { name: "Диалог для читателя", text: "Герои говорят то, что нужно объяснить читателю: «As you know, Mom, I have trained for years…»." },
        { name: "Объяснение после показа", text: "Сцена всё показала, а потом: «This shows how nervous I was». Удали — это самая частая правка." },
      ],
    },
  ],
  remember: [
    "Показ замедляет и доказывает, рассказ сжимает и связывает.",
    "Место, время, предмет, мысль дословно, звук + ощущение.",
    "Не называй чувство — покажи то, из чего его видно. И не объясняй после.",
  ],
  practice: [
    quiz({
      id: "e03-q1",
      difficulty: "easy",
      prompt: "Какой вариант — сцена, а не рассказ?",
      choices: [
        "I worked very hard that summer.",
        "That summer was one of the most important in my life.",
        "By August, the handle of my uncle's shovel had a groove where my thumb rested.",
        "I learned a lot about responsibility that summer.",
      ],
      answer: "C",
      explanation: "C показывает работу через деталь, которую можно увидеть. Остальные — утверждения и выводы.",
    }),
    quiz({
      id: "e03-q2",
      difficulty: "medium",
      passage:
        "The kitchen was warm. The sun was bright. The walls were yellow. The clock was ticking. The fridge was humming. The window was open.",
      prompt: "Какая ошибка деталей здесь?",
      choices: [
        "Объяснение после показа",
        "Диалог для читателя",
        "Ошибок нет",
        "Украшение и перегруз: много деталей, ни одна ничего не сообщает об авторе",
      ],
      answer: "D",
      explanation: "Шесть деталей подряд, ни одна не работает на смысл. Лучше одна деталь, из которой читатель что-то поймёт.",
    }),
    quiz({
      id: "e03-q3",
      difficulty: "medium",
      passage:
        "When the results went up, I scanned the list twice, then a third time, slower. My name was not there. I folded the printout into a small square and put it in my pocket. This moment showed how disappointed I was.",
      prompt: "Что стоит удалить в этом отрывке?",
      choices: [
        "«I scanned the list twice, then a third time, slower»",
        "«This moment showed how disappointed I was»",
        "«I folded the printout into a small square»",
        "«My name was not there»",
      ],
      answer: "B",
      explanation: "Сцена уже показала разочарование. Последняя фраза объясняет то, что читатель понял сам, — это «объяснение после показа».",
    }),
    quiz({
      id: "e03-q4",
      difficulty: "medium",
      prompt: "Какая деталь сообщает о герое больше всего?",
      choices: [
        "My grandfather kept every receipt from his shop in shoeboxes, sorted by year, going back to 1991.",
        "The sky was gray that morning.",
        "My grandfather's hands were old.",
        "The room smelled nice.",
      ],
      answer: "A",
      explanation: "Коробки с чеками с 1991 года показывают характер дедушки — аккуратность, бережливость, привязанность к делу. Остальные детали — украшение.",
    }),
    quiz({
      id: "e03-q5",
      difficulty: "hard",
      passage: "\"As you know, Mom, I have been practicing piano for eight years, and this recital is very important for my future,\" I said.",
      prompt: "Какая ошибка в этом диалоге?",
      choices: [
        "Диалог для читателя: герой сообщает то, что мама и так знает, — ради объяснения",
        "Перегруз деталями",
        "Слишком короткий диалог",
        "Ошибок нет: диалог всегда оживляет эссе",
      ],
      answer: "A",
      explanation: "Живые люди не говорят «as you know». Это информация для читателя, замаскированная под реплику. Лучше дать её одной фразой рассказа.",
    }),
    quiz({
      id: "e03-q6",
      difficulty: "hard",
      prompt: "Какую абстрактную фразу заменяет сцена: «I kept refreshing the page even though I knew the results would not come out until noon. At 11:58 I closed the laptop and opened it again.»?",
      choices: [
        "I was bored that morning.",
        "I was anxious to see the results.",
        "I did not care about the results.",
        "My laptop was broken.",
      ],
      answer: "B",
      explanation: "Обновлять страницу, зная, что рано, закрыть и открыть ноутбук за две минуты — это тревожное ожидание, хотя слово anxious не названо.",
    }),
  ],
  task: {
    title: "Сцена 150–200 слов + абстрактная фраза",
    items: [
      "Выбери один момент из своего банка историй.",
      "Первой строкой напиши абстрактную фразу, которую заменяет сцена: <i>Abstract: I was afraid to disappoint my father.</i>",
      "Ниже — сцена на 150–200 слов на английском. Используй минимум две опоры из пяти. Само чувство не называй.",
      "Проверь, нет ли в конце объяснения того, что сцена уже показала.",
    ],
    minWords: 150,
    maxWords: 230,
    placeholder: "Abstract: …\n\nСцена:",
    checklist: [
      "Чувство из абстрактной фразы в сцене не названо",
      "В сцене есть место и время",
      "Есть деталь, которая сообщает обо мне, а не украшает",
      "В конце нет фразы, объясняющей сцену",
      "Я прочитал сцену вслух",
    ],
  },
};

import "server-only";
import { afterLesson, quiz, type CourseStep } from "../build";

export const essay07: CourseStep = {
  id: "essay-07",
  course: "essay",
  n: 7,
  section: "rw",
  title: "Рефлексия без морали",
  lesson: "Урок 20 · понедельник, 15 февраля",
  opensAt: afterLesson("2027-02-15"),
  summary:
    "На уроке разобрали, как сказать, что значил опыт, не объявляя мораль в последнем абзаце: чем рефлексия отличается от описания, какие бывают ходы мысли и где их ставить.",
  goals: [
    "Отличать описание от рефлексии",
    "Использовать четыре хода рефлексии",
    "Вплетать рефлексию в эссе, а не складывать её в конец",
  ],
  minutes: 45,
  blocks: [
    { kind: "heading", text: "Описание и рефлексия" },
    {
      kind: "table",
      headers: ["Описание", "Рефлексия"],
      rows: [
        ["Что произошло", "Что я думаю об этом — и как это мышление менялось"],
        ["<i>I translated forty leaflets that summer.</i>", "<i>I had assumed the problem was language. By the tenth leaflet I suspected the problem was that no one expected these readers to ask questions.</i>"],
      ],
    },
    {
      kind: "text",
      text: "Рефлексия — это не вывод «это научило меня». Это видимая работа мысли: читатель видит, как автор думал, сомневался, пересматривал.",
    },
    { kind: "heading", text: "Четыре хода рефлексии" },
    {
      kind: "steps",
      items: [
        "<b>Тогда и сейчас.</b> Что я думал тогда — и что вижу сейчас. <i>At fourteen I called it shyness; now I think I was waiting for permission.</i>",
        "<b>Заметил потом.</b> Деталь, смысл которой я понял позже. <i>Only later did I notice that she had asked me, not my brother.</i>",
        "<b>Открытый вопрос.</b> Честно оставить то, на что нет ответа. <i>I still don't know whether I helped her or just made myself feel useful.</i>",
        "<b>Связь с сегодняшним.</b> Как это продолжается в том, что я делаю сейчас — конкретным действием, а не обещанием.",
      ],
    },
    {
      kind: "tip",
      title: "Где ставить рефлексию",
      text: "Не только в последнем абзаце. Лучше, когда мысль появляется рядом со сценами: сцена → короткая мысль → следующая сцена, которая эту мысль усложняет.",
    },
    { kind: "heading", text: "Разметка С / Р / К" },
    {
      kind: "text",
      text: "Отметь каждый абзац черновика буквой: <b>С</b> — сцена, <b>Р</b> — рефлексия, <b>К</b> — контекст. Например: К — С — Р — С — Р+С — Р. Важен узор, а не пропорция: если все Р стоят в конце подряд, рефлексию стоит распределить.",
    },
    {
      kind: "traps",
      items: [
        { name: "Мораль в конце", text: "«This experience taught me that hard work pays off.» Вывод вместо мысли." },
        { name: "Больше, чем доказано", text: "Одна поездка — и «I realized my purpose in life». Не утверждай больше, чем показал." },
        { name: "Рефлексия без сцен", text: "Абзацы рассуждений без одного видимого момента — читателю не на что опереться." },
        { name: "Пересказ вместо мысли", text: "«Looking back, I remember that we went to the hospital» — это снова описание." },
      ],
    },
  ],
  remember: [
    "Рефлексия — видимая работа мысли, а не мораль.",
    "Тогда/сейчас, заметил потом, открытый вопрос, связь с сегодняшним.",
    "Разметь абзацы С/Р/К: рефлексия должна быть не только в конце.",
  ],
  practice: [
    quiz({
      id: "e07-q1",
      difficulty: "easy",
      prompt: "Какая фраза — рефлексия, а не описание и не мораль?",
      choices: [
        "I thought I was quitting because of the coach; months later I admitted I was afraid of losing in front of my sister.",
        "We practiced every day after school for two months.",
        "This experience taught me the value of teamwork.",
        "In conclusion, I learned a lot.",
      ],
      answer: "A",
      explanation: "A показывает, как изменилось понимание автора. C и D — мораль, B — описание.",
    }),
    quiz({
      id: "e07-q2",
      difficulty: "medium",
      prompt: "Какой это ход рефлексии: «I still don't know whether I helped him or just made myself feel useful»?",
      choices: ["Тогда и сейчас", "Заметил потом", "Открытый вопрос", "Связь с сегодняшним"],
      answer: "C",
      explanation: "Автор честно оставляет вопрос без ответа — это открытый вопрос. Он делает эссе живым, а не «правильным».",
    }),
    quiz({
      id: "e07-q3",
      difficulty: "medium",
      prompt: "Разметка черновика: К — С — С — С — С — Р — Р. Что стоит сделать?",
      choices: [
        "Ничего: так и должно быть",
        "Убрать все сцены",
        "Распределить рефлексию: поставить короткие мысли рядом со сценами, а не только в конце",
        "Добавить ещё две сцены",
      ],
      answer: "C",
      explanation: "Вся мысль сложена в конец. Если вплести её между сценами, каждая следующая сцена будет её усложнять.",
    }),
    quiz({
      id: "e07-q4",
      difficulty: "medium",
      prompt: "Какая фраза утверждает больше, чем может доказать короткая история о волонтёрстве в приюте на выходных?",
      choices: [
        "That weekend I realized my life's purpose is to save every animal in the world.",
        "I noticed I kept returning to the oldest dog, the one no one asked about.",
        "I'm still not sure why that dog mattered to me more than the puppies.",
        "By Sunday I had learned all their names.",
      ],
      answer: "A",
      explanation: "Одни выходные не доказывают «смысл жизни». Остальные фразы скромнее и потому убедительнее.",
    }),
    quiz({
      id: "e07-q5",
      difficulty: "hard",
      prompt: "Какой ход — «связь с сегодняшним», сделанный правильно?",
      choices: [
        "I will always remember this lesson.",
        "Now I know that I can do anything.",
        "This changed my life forever.",
        "Now, before every team meeting, I ask the quietest person their opinion first — the thing nobody did for me.",
      ],
      answer: "D",
      explanation: "D показывает продолжение конкретным действием. A, B, C — обещания и громкие слова без доказательства.",
    }),
    quiz({
      id: "e07-q6",
      difficulty: "hard",
      prompt: "Чем «Looking back, I remember that we drove to the hospital at night» отличается от рефлексии?",
      choices: [
        "Ничем — это рефлексия, ведь есть «looking back»",
        "Это описание: автор вспоминает событие, но не показывает, что он о нём думает",
        "Это мораль",
        "Это открытый вопрос",
      ],
      answer: "B",
      explanation: "Слова «looking back» не делают фразу рефлексией. Рефлексия — когда видно, как автор понимает событие.",
    }),
  ],
  task: {
    title: "Черновик с рефлексией + разметка С/Р/К",
    items: [
      "Возьми черновик 1 и отклик наставника.",
      "Добавь или переработай рефлексию: используй хотя бы два из четырёх ходов. Убери мораль из последнего абзаца, если она там есть.",
      "Вставь черновик целиком.",
      "В конце — разметка абзацев: 1 — К, 2 — С, 3 — Р и так далее.",
    ],
    minWords: 550,
    maxWords: 850,
    placeholder: "Черновик:\n\n\nРазметка: 1 — , 2 — , 3 — …",
    checklist: [
      "Рефлексия есть не только в последнем абзаце",
      "Нет фраз «this taught me», «I learned that» без доказательства",
      "Я не утверждаю больше, чем показал",
      "Разметка С/Р/К есть для каждого абзаца",
    ],
  },
};

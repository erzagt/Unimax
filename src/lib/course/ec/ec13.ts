import "server-only";
import { afterLesson, quiz, type CourseStep } from "../build";

export const ec13: CourseStep = {
  id: "ec-13",
  course: "ec",
  n: 13,
  section: "rw",
  title: "Финальные правки Activities list и Honors",
  lesson: "Урок 38 · понедельник, 29 марта",
  opensAt: afterLesson("2027-03-29"),
  summary:
    "На уроке собрали Activities list и Honors целиком: добавили проект этого месяца, проверили лимиты, порядок и то, что все цифры — правда.",
  goals: [
    "Добавить проект в список активностей",
    "Проверить весь список по чеклисту",
    "Понимать, как будешь обновлять список до подачи",
  ],
  minutes: 30,
  blocks: [
    { kind: "heading", text: "Проект — в список" },
    {
      kind: "text",
      text: "Проект этого месяца — новая активность. Опиши его по той же формуле: сильный глагол, для кого, результат с цифрой. Если он продолжит жить летом, в поле о планах на колледж можно отметить, что собираешься продолжать.",
    },
    {
      kind: "table",
      headers: ["Поле", "Пример"],
      rows: [
        ["Position", "Founder"],
        ["Organization", "Battery Box — school recycling project"],
        ["Description", "Placed collection boxes in 3 schools; collected 46 kg of batteries in March; partnered with a city recycler."],
      ],
    },
    { kind: "heading", text: "Чеклист всего раздела" },
    {
      kind: "steps",
      items: [
        "Каждое описание — до 150 символов, Honors — до 100.",
        "Каждое описание начинается с сильного глагола.",
        "В каждом — результат, а не только участие.",
        "Порядок: главное и связанное со spike — сверху.",
        "Часы и недели честные и правдоподобные (их сумма за неделю реальна).",
        "Каждую цифру можно подтвердить.",
      ],
    },
    {
      kind: "tip",
      title: "Документ живой",
      text: "До подачи осенью список ещё изменится: лето, новые награды. Сохрани его в одном месте и обновляй раз в месяц, а не в ночь перед дедлайном.",
    },
  ],
  remember: [
    "Проект добавляется в список как новая активность — по той же формуле.",
    "Проверь лимиты, глаголы, результат, порядок, честные часы.",
    "Список живой: обновляй раз в месяц до подачи.",
  ],
  practice: [
    quiz({
      id: "x13-q1",
      difficulty: "easy",
      prompt: "Какая роль подходит автору собственного проекта?",
      choices: ["Member", "Participant", "Founder", "Visitor"],
      answer: "C",
      explanation: "Founder — тот, кто проект придумал и запустил. Остальные роли описывают участие.",
    }),
    quiz({
      id: "x13-q2",
      difficulty: "easy",
      prompt: "Как часто обновлять список активностей до подачи?",
      choices: [
        "Регулярно, например раз в месяц",
        "Только в ночь перед дедлайном",
        "Никогда — он уже готов",
        "Раз в три года",
      ],
      answer: "A",
      explanation: "Список меняется: лето, новые награды. Регулярное обновление спасает от спешки и забытых деталей.",
    }),
    quiz({
      id: "x13-q3",
      difficulty: "medium",
      prompt: "Ученик указал 40 часов в неделю на спорт и 30 — на волонтёрство при учёбе в школе. Что не так?",
      choices: [
        "Ничего, так и надо",
        "Нужно указать ещё больше",
        "Часы нужно скрыть",
        "Сумма неправдоподобна — часы должны быть честными",
      ],
      answer: "D",
      explanation: "70 часов в неделю вне школы нереальны. Завышенные часы вызывают сомнение во всём списке.",
    }),
    quiz({
      id: "x13-q4",
      difficulty: "medium",
      prompt: "Какое описание проекта сильнее?",
      choices: [
        "I did a recycling project in March.",
        "Placed collection boxes in 3 schools; collected 46 kg of batteries in March; partnered with a city recycler.",
        "Recycling project.",
        "I was very interested in ecology and wanted to help.",
      ],
      answer: "B",
      explanation: "B — действия, масштаб, результат с цифрой и партнёр. Остальное не показывает, что сделано.",
    }),
  ],
  task: {
    title: "Финальный Activities list и Honors",
    items: [
      "Собери весь Activities list в итоговом порядке, включая проект: Position, Organization, Description, классы, часы в неделю, недели в году.",
      "Добавь Honors из шага 11.",
      "Пройди чеклист урока и в конце напиши, что ты поправил после проверки.",
    ],
    minWords: 120,
    maxWords: 700,
    placeholder: "ACTIVITIES\n1. Position:\n   Organization:\n   Description:\n   Grades / hours / weeks:\n…\n\nHONORS\n1. …\n\nЧто поправил:",
    checklist: [
      "Проект добавлен как активность",
      "Все лимиты соблюдены",
      "Часы правдоподобны",
      "Каждую цифру могу подтвердить",
    ],
  },
};

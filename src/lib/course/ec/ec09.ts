import "server-only";
import { afterLesson, quiz, type CourseStep } from "../build";

export const ec09: CourseStep = {
  id: "ec-09",
  course: "ec",
  n: 9,
  section: "rw",
  title: "Activities list: как писать",
  lesson: "Урок 34 · пятница, 19 марта",
  opensAt: afterLesson("2027-03-19"),
  summary:
    "На уроке учились писать описание активности для Common App: роль, действия и результат — в 150 символах, сильными глаголами и цифрами.",
  goals: [
    "Знать поля раздела Activities и их лимиты",
    "Писать описание по формуле «глагол — что — результат»",
    "Сокращать без потери смысла",
  ],
  minutes: 40,
  blocks: [
    { kind: "heading", text: "Поля одной активности" },
    {
      kind: "table",
      headers: ["Поле", "Лимит", "Совет"],
      rows: [
        ["Position / Leadership", "50 символов", "Твоя роль: Founder, Captain, Tutor, Volunteer"],
        ["Organization name", "100 символов", "Где: школа, клуб, проект"],
        ["Description", "150 символов", "Что сделал и чего добился"],
        ["Grades, hours, weeks", "—", "Честно: классы, часы в неделю, недели в году"],
      ],
    },
    { kind: "heading", text: "Формула описания" },
    {
      kind: "steps",
      items: [
        "Начни с сильного глагола: Founded, Organized, Taught, Built, Led, Raised.",
        "Что именно: для кого и что.",
        "Результат с цифрой: сколько людей, часов, денег, штук.",
        "Без «I», без лишних слов; точка с запятой вместо «and».",
      ],
    },
    {
      kind: "table",
      headers: ["Слабо", "Сильно"],
      rows: [
        ["I was a member of the English club and I helped younger students.", "Tutored 12 fifth-graders in English weekly; designed picture cards now used by 3 teachers."],
        ["I volunteered at the animal shelter.", "Walked and fed 20+ dogs every Saturday; ran shelter's Instagram, doubling adoption inquiries."],
      ],
    },
    {
      kind: "tip",
      title: "Только правда",
      text: "Каждую цифру ты должен уметь подтвердить. Если не знаешь точно — пиши осторожно («about 40») или опиши действие без цифры.",
    },
    {
      kind: "traps",
      items: [
        { name: "Повтор названия", text: "Описание повторяет то, что уже есть в полях роли и организации." },
        { name: "Слабые глаголы", text: "«Participated», «helped», «was part of» — ничего не говорят о твоём вкладе." },
        { name: "Преувеличение", text: "«Changed thousands of lives» — неправдоподобно и не проверяется." },
      ],
    },
  ],
  remember: [
    "Роль — 50 символов, организация — 100, описание — 150.",
    "Описание: сильный глагол → что и для кого → результат с цифрой.",
    "Только правда: каждую цифру можно подтвердить.",
  ],
  practice: [
    quiz({
      id: "x09-q1",
      difficulty: "easy",
      prompt: "Какое описание сильнее?",
      choices: [
        "I was a member of the English club.",
        "I participated in many activities in the club.",
        "I helped people.",
        "Tutored 12 fifth-graders in English weekly; designed picture cards now used by 3 teachers.",
      ],
      answer: "D",
      explanation: "В D сильный глагол, конкретные люди и измеримый результат. Остальное — участие без вклада.",
    }),
    quiz({
      id: "x09-q2",
      difficulty: "easy",
      prompt: "Какой глагол лучше начинает описание?",
      choices: ["Participated", "Founded", "Was part of", "Joined"],
      answer: "B",
      explanation: "Founded показывает инициативу и роль. Остальные глаголы описывают простое участие.",
    }),
    quiz({
      id: "x09-q3",
      difficulty: "medium",
      prompt: "Ученик не помнит точное число участников, примерно 40. Как написать?",
      choices: [
        "Написать 100 — звучит солиднее",
        "Не упоминать активность",
        "Написать осторожно: «about 40» — или описать действие без цифры",
        "Придумать точное число",
      ],
      answer: "C",
      explanation: "Цифры должны быть правдой. Осторожная формулировка честна; преувеличение может стоить доверия ко всей заявке.",
    }),
    quiz({
      id: "x09-q4",
      difficulty: "medium",
      prompt: "Что лишнее в описании «As captain of the school debate club, I led the debate club»?",
      choices: [
        "Повтор роли и названия, которые уже есть в других полях",
        "Слово «captain»",
        "Слово «led»",
        "Ничего, описание идеальное",
      ],
      answer: "A",
      explanation: "Роль и организация уже указаны в своих полях. 150 символов описания нужно потратить на действия и результат.",
    }),
  ],
  task: {
    title: "Три описания активностей",
    items: [
      "Выбери три главные активности (включая проект).",
      "Для каждой заполни: Position (до 50 символов), Organization (до 100), Description (до 150), классы, часы в неделю, недели в году.",
      "Описания пиши на английском по формуле урока и посчитай символы.",
    ],
    minWords: 60,
    maxWords: 350,
    placeholder: "1. Position:\n   Organization:\n   Description (… символов):\n   Grades / hours per week / weeks per year:\n\n2. …",
    checklist: [
      "Каждое описание до 150 символов",
      "Каждое начинается с сильного глагола",
      "Есть результат, и цифры правдивые",
      "Описание не повторяет роль и организацию",
    ],
  },
};

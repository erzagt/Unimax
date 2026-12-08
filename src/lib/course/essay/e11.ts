import "server-only";
import { afterLesson, quiz, type CourseStep } from "../build";

export const essay11: CourseStep = {
  id: "essay-11",
  course: "essay",
  n: 11,
  section: "rw",
  title: "Why us: от фактов к аргументу",
  lesson: "Урок 24 · среда, 24 февраля",
  opensAt: afterLesson("2027-02-24"),
  summary:
    "На уроке превращали собранные факты о вузе в аргумент: что можно сказать именно об этом вузе и почему это важно именно тебе. Проверяли каждую фразу тестом замены.",
  goals: [
    "Проверять фразы тестом замены",
    "Связывать возможность вуза с тем, что ты уже делал",
    "Писать «Why us» на 150–250 слов",
  ],
  minutes: 45,
  blocks: [
    { kind: "heading", text: "Тест замены" },
    {
      kind: "text",
      text: "Замени название вуза на другое. Если фраза осталась правдой — она не работает. «NYU has world-class professors and a diverse community» подходит сотне вузов.",
    },
    {
      kind: "table",
      headers: ["Не проходит тест", "Проходит"],
      rows: [
        ["<i>The university has excellent research opportunities.</i>", "<i>The Urban Water Lab takes first-year students onto its river-sampling team in the spring term.</i>"],
        ["<i>I love the beautiful campus and the city.</i>", "<i>The required first-year writing seminar is built around one question per section — I would choose \"Who gets to read medicine?\"</i>"],
      ],
    },
    {
      kind: "tip",
      title: "Примеры условные",
      text: "Названия лаборатории и семинара выше придуманы для курса. В своём эссе каждый факт должен быть проверяемым: ссылка и дата у тебя в сборе фактов.",
    },
    { kind: "heading", text: "Как построить «Why us»" },
    {
      kind: "steps",
      items: [
        "Выбери 2–3 факта, которые прошли тест замены и связаны друг с другом.",
        "Для каждого: <b>почему это важно мне</b> — с опорой на то, что я уже делал.",
        "Хотя бы один факт — о том, <b>как</b> там учат (формат занятий, устройство программы), а не только что там есть.",
        "Вклад: что ты принесёшь — через то, что уже делал, а не через качества («I am hardworking»).",
      ],
    },
    {
      kind: "traps",
      items: [
        { name: "Рейтинг и престиж", text: "«One of the top universities in the world» — вуз и так это знает." },
        { name: "Погода и город", text: "Красивый кампус и большой город не аргумент для учёбы." },
        { name: "Список без «почему»", text: "Пять названий курсов подряд без связи с тобой." },
        { name: "Непроверяемое", text: "Факт, который ты не можешь подтвердить ссылкой." },
      ],
    },
    {
      kind: "list",
      title: "Самопроверка",
      items: [
        "Если заменить название вуза, остаётся ли хоть одна фраза правдой?",
        "Есть ли факт, для которого пришлось внимательно читать сайт?",
        "Для каждой названной вещи сказано, почему она важна мне?",
        "После исследования — я правда хочу туда, и почему?",
      ],
    },
  ],
  remember: [
    "Тест замены: если подходит другому вузу — фраза не работает.",
    "Факт → почему мне → опора на то, что я уже делал.",
    "Хотя бы один факт о том, как там учат. Каждый факт — со ссылкой.",
  ],
  practice: [
    quiz({
      id: "e11-q1",
      difficulty: "easy",
      prompt: "Какая фраза проходит тест замены?",
      choices: [
        "The university offers a wide range of majors.",
        "I am excited by the diverse and vibrant community.",
        "The professors are experts in their fields.",
        "In the second year, every engineering student spends a term building a device for a local clinic — I want my translation leaflets to become a project like that.",
      ],
      answer: "D",
      explanation: "D описывает конкретную особенность программы и связывает её с опытом автора. A, B, C подходят почти любому вузу.",
    }),
    quiz({
      id: "e11-q2",
      difficulty: "medium",
      prompt: "Чего не хватает фразе «The university has a Robotics Club»?",
      choices: [
        "Ссылки на рейтинг",
        "Почему это важно лично автору, с опорой на то, что он уже делал",
        "Описания кампуса",
        "Ничего, фраза готова",
      ],
      answer: "B",
      explanation: "Факт без «почему мне» — просто строка с сайта. Связь с твоим опытом превращает его в аргумент.",
    }),
    quiz({
      id: "e11-q3",
      difficulty: "medium",
      prompt: "Какой факт говорит о том, КАК учат, а не что есть?",
      choices: [
        "The university has a large library.",
        "There are more than 300 student clubs.",
        "First-year math is taught in groups of 15 that solve problems on whiteboards instead of listening to lectures.",
        "The campus is near the ocean.",
      ],
      answer: "C",
      explanation: "C описывает формат обучения. Остальное — что есть в вузе, и это часто не проходит тест замены.",
    }),
    quiz({
      id: "e11-q4",
      difficulty: "medium",
      prompt: "Какой «вклад» звучит убедительно?",
      choices: [
        "I am a hardworking and passionate student.",
        "I will bring my unique perspective to campus.",
        "I would bring the Kazakh–English swap night I have run every Thursday for two years.",
        "I am a team player who loves challenges.",
      ],
      answer: "C",
      explanation: "C — вклад через то, что автор уже делает. Остальные — качества, которые может написать каждый.",
    }),
    quiz({
      id: "e11-q5",
      difficulty: "hard",
      prompt: "Ученик нашёл факт о программе в блоге «10 скрытых фишек университета» трёхлетней давности. Что делать?",
      choices: [
        "Вставить в эссе как есть",
        "Найти подтверждение на официальном сайте вуза и записать ссылку и дату; если не находится — не использовать",
        "Добавить ещё больше таких фактов",
        "Написать, что это слухи",
      ],
      answer: "B",
      explanation: "Каждый факт должен быть проверяемым по официальному источнику. Программы меняются, старые блоги ошибаются.",
    }),
    quiz({
      id: "e11-q6",
      difficulty: "hard",
      prompt: "Какой абзац «Why us» сильнее?",
      choices: [
        "Your university is one of the best in the world, located in an amazing city with a beautiful campus.",
        "I want to study at your university because of its excellent professors, research, and diverse students.",
        "Your university has many great programs, clubs, and opportunities that will help me grow.",
        "The Health Communication minor pairs a semester of public-health courses with writing for real clinics. After two summers translating leaflets in my uncle's pharmacy, I want to learn why instructions fail — and how to test better ones.",
      ],
      answer: "D",
      explanation: "D проходит тест замены, говорит, как устроена программа, и связывает её с опытом автора. Остальные подходят любому вузу.",
    }),
  ],
  task: {
    title: "«Why us» для одного вуза + сбор фактов",
    items: [
      "Выбери один вуз из двух, о которых собирал факты.",
      "Сбор фактов — минимум 8: что это, ссылка, дата проверки, почему важно мне.",
      "Напиши «Why us» на 150–250 слов на английском. Проверь каждую фразу тестом замены.",
      "Если у вуза есть свой вопрос и лимит — пиши под них. Проверь их на сайте вуза.",
    ],
    minWords: 150,
    maxWords: 600,
    placeholder: "Вуз:\n\nСбор фактов:\n1. Что — / ссылка — / дата — / почему мне —\n…\n\nWhy us (150–250 слов):",
    checklist: [
      "Ни одна фраза не остаётся правдой, если заменить название вуза",
      "Хотя бы один факт я нашёл, внимательно читая сайт",
      "Для каждой названной вещи сказано, почему она важна мне",
      "Есть факт о том, как там учат",
      "Мой вклад — через то, что я уже делал, а не через качества",
      "Для каждого факта есть ссылка и дата",
    ],
  },
};

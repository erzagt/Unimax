/**
 * Общие данные сайта: контакты, навигация, тексты hero.
 * Всё в квадратных скобках — ЗАГЛУШКА, заменить реальными данными.
 */

const WHATSAPP_NUMBER = "77076691509";

export const site = {
  name: "UniMax",
  logo: "UniMax",
  description:
    "Онлайн-буткэмп на 3 месяца по поступлению в зарубежные вузы: SAT, эссе и внеклассные активности. Уроки в Google Meet или Zoom. В первую очередь для 10 класса.",

  contacts: {
    phoneDisplay: "+7 707 669 15 09",
    phoneHref: "tel:+77076691509",
    whatsappNumber: WHATSAPP_NUMBER,
    whatsappHref: `https://wa.me/${WHATSAPP_NUMBER}`,
    telegramHandle: "@yizziyo",
    telegramHref: "https://t.me/yizziyo",
    // Пока не заданы — в футере не показываются
    instagramHandle: null as string | null, // например "@unimax.kz"
    instagramHref: null as string | null, // например "https://instagram.com/unimax.kz"
    email: null as string | null, // например "hello@unimax.kz"
    emailHref: null as string | null,
  },

  // Навигация главной (буткэмп)
  nav: [
    { label: "Программа", href: "/#program" },
    { label: "Цена", href: "/#price" },
    { label: "FAQ", href: "/#faq" },
    { label: "Пробник SAT", href: "/tools/sat-mini" },
  ],

  cta: { label: "Подать заявку", href: "/#apply" },
  login: { label: "Войти", href: "/login" },

  // Hero онлайн-версии сайта (сейчас не на главной, см. src/components/sections/Hero.tsx)
  hero: {
    title: "Твой путь в топ-вуз",
    italic: "начинается сейчас.",
    subtitle:
      "Готовим к SAT, IELTS, внеклассным активностям и эссе по понятному плану — с наставником на каждом шаге, от 9 класса до подачи заявок.",
    primary: { label: "Записаться бесплатно", href: "#apply" },
    secondary: { label: "Пройти мини-тест SAT", href: "/tools/sat-mini" },
    badge: "ПОСТУПЛЕНИЕ БЕЗ ПАНИКИ • ",
    // Пазл поступления в hero: каждая деталь — элемент заявки.
    // Порядок = приоритет: первые детали стоят ближе к центру пазла.
    puzzle: {
      // Перенос строки — "\n"; для длинных слов — перенос с дефисом "-\n".
      pieces: [
        { title: "SAT", sub: "1400+" },
        { title: "IELTS", sub: "7.0+" },
        { title: "Эссе", sub: "история" },
        { title: "EC", sub: "проект" },
        { title: "GPA", sub: "оценки" },
        { title: "Олимпи-\nады" },
        { title: "Рекомен-\nдации" },
        { title: "Вуз\nмечты" },
        { title: "Дедлайны" },
        { title: "Волон-\nтёрство" },
        { title: "Интервью" },
        { title: "Порт-\nфолио" },
        { title: "Лето", sub: "программы" },
        { title: "Стипен-\nдия" },
        { title: "Список", sub: "вузов" },
        { title: "Common\nApp" },
      ],
      // Деталь, которой не хватает в центре
      missing: "Оффер",
      // Выпавшие детали вокруг пазла — личные качества
      loose: ["Амбици-\nозность", "Моти-\nвация", "Дисцип-\nлина"],
    },
    leftCard: { title: "Превращаем цель в план.", text: "Шаг за шагом — от 9 класса до подачи." },
    rightCard: { title: "Наставник всегда рядом.", text: "Честная обратная связь по каждой работе." },
    studentsCount: "[N]", // ЗАГЛУШКА: реальное число учеников
    studentsLabel: "учеников готовятся с нами",
    tagline: ["Меньше стресса.", "Больше офферов."],
  },
} as const;

/** Ссылка на WhatsApp с предзаполненным текстом. */
export function whatsappLink(text: string) {
  return `${site.contacts.whatsappHref}?text=${encodeURIComponent(text)}`;
}

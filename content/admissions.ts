/**
 * Справочник поступления для кабинета: календарь сезона и вузы с полной финпомощью.
 * Источник — материалы основателя UniMax (календарь 2026–2027, список вузов).
 * Даты и условия меняются каждый год — в интерфейсе всегда просим сверяться с сайтом вуза.
 */

export const ADMISSIONS_SEASON = "2026–2027";

export type CalendarKind = "sat" | "sat-reg" | "opens" | "closes" | "nomination";

export type CalendarEvent = {
  /** Стабильный id — по нему событие добавляется в «Мои дедлайны». */
  id: string;
  /** Дата по времени Казахстана, YYYY-MM-DD. */
  date: string;
  /** Вуз, программа или экзамен. */
  org: string;
  /** Что происходит. */
  what: string;
  kind: CalendarKind;
};

export const CALENDAR_KIND_LABELS: Record<CalendarKind, string> = {
  sat: "SAT",
  "sat-reg": "Регистрация на SAT",
  opens: "Открытие приёма",
  closes: "Дедлайн",
  nomination: "Номинация",
};

const sat = (date: string): CalendarEvent => ({
  id: `sat-${date}`,
  date,
  org: "SAT в НИШ Семей",
  what: "День экзамена",
  kind: "sat",
});
const satReg = (date: string, test: string): CalendarEvent => ({
  id: `sat-reg-${date}`,
  date,
  org: `SAT ${test}`,
  what: "Последний день регистрации",
  kind: "sat-reg",
});
const ev = (id: string, date: string, org: string, what: string, kind: CalendarKind): CalendarEvent => ({
  id,
  date,
  org,
  what,
  kind,
});

export const ADMISSIONS_CALENDAR: CalendarEvent[] = [
  // Сентябрь 2026
  ev("mbzuai-ed-open", "2026-08-31", "MBZUAI", "Старт раннего раунда (ED)", "opens"),
  sat("2026-09-12"),
  ev("cuhk-sz-open", "2026-09-14", "CUHK-Shenzhen", "Старт приёма", "opens"),
  satReg("2026-09-18", "3 октября"),
  ev("kaist-early-open", "2026-09-19", "KAIST", "Старт раннего раунда", "opens"),
  ev("polyu-early-open", "2026-09-24", "PolyU", "Открытие раннего раунда", "opens"),
  ev("cityu-early-open", "2026-09-25", "CityU", "Открытие раннего раунда", "opens"),
  ev("hku-first-open", "2026-09-26", "HKU", "Открытие первого раунда", "opens"),
  ev("eduhk-open", "2026-09-27", "EduHK", "Открытие приёма", "opens"),
  ev("tsinghua-first-open", "2026-09-29", "Tsinghua University", "Старт первого раунда", "opens"),
  ev("constructor-early-open", "2026-09-30", "Constructor University Bremen", "Открытие раннего раунда", "opens"),
  // Октябрь 2026
  ev("hkmu-cuhk-first-open", "2026-10-01", "HKMU / CUHK", "Открытие первого раунда", "opens"),
  ev("hkbu-early-open", "2026-10-02", "HKBU", "Открытие раннего раунда", "opens"),
  sat("2026-10-03"),
  ev("hkust-early-open", "2026-10-03", "HKUST", "Открытие раннего раунда", "opens"),
  ev("lingnan-early-open", "2026-10-08", "Lingnan University", "Открытие раннего раунда", "opens"),
  ev("uot-nomination", "2026-10-09", "UOT", "Дедлайн номинации", "nomination"),
  ev("ntu-smu-open", "2026-10-10", "Nanyang Technological University, SMU", "Открытие приёма", "opens"),
  ev("kaist-early-close", "2026-10-22", "KAIST", "Закрытие раннего раунда", "closes"),
  satReg("2026-10-23", "7 ноября"),
  ev("davidson-nomination", "2026-10-31", "Davidson College", "Дедлайн номинации", "nomination"),
  // Ноябрь 2026
  ev("us-early-nov1", "2026-11-01", "Вузы США", "Ранние дедлайны EA/ED (у части вузов — 1 ноября)", "closes"),
  ev("iu-wells", "2026-11-02", "IU Wells Scholars Program", "Дедлайн", "closes"),
  ev("kaist-regular-open", "2026-11-05", "KAIST", "Открытие основного раунда", "opens"),
  sat("2026-11-07"),
  ev("hkbu-early-close", "2026-11-09", "HKBU", "Закрытие раннего раунда", "closes"),
  ev("hkbu-main-open", "2026-11-10", "HKBU", "Открытие основного раунда", "opens"),
  ev("cuhk-advance", "2026-11-12", "CUHK", "Дедлайн Advance Offer Round", "closes"),
  ev("cityu-early-close", "2026-11-14", "CityU", "Закрытие раннего раунда", "closes"),
  ev("mbzuai-early-close", "2026-11-14", "MBZUAI", "Закрытие раннего раунда", "closes"),
  ev("jsf-nomination", "2026-11-14", "JSF", "Закрытие номинации", "nomination"),
  ev("us-early-nov15", "2026-11-15", "Вузы США", "Ранние дедлайны EA/ED (у части вузов — 15 ноября)", "closes"),
  ev("sh-open", "2026-11-15", "Stipendium Hungaricum", "Открытие приёма", "opens"),
  ev("polyu-early-close", "2026-11-18", "PolyU", "Закрытие раннего раунда", "closes"),
  ev("hkust-early-close", "2026-11-19", "HKUST", "Дедлайн раннего раунда", "closes"),
  satReg("2026-11-20", "5 декабря"),
  ev("gist-open", "2026-11-23", "GIST", "Старт приёма", "opens"),
  ev("hku-first-close", "2026-11-25", "HKU", "Закрытие первого раунда", "closes"),
  ev("hku-rolling", "2026-11-26", "HKU", "Старт приёма в порядке очереди (rolling)", "opens"),
  ev("lingnan-early-close", "2026-11-29", "Lingnan University", "Дедлайн раннего раунда", "closes"),
  ev("dgist-open", "2026-11-30", "DGIST", "Старт приёма", "opens"),
  // Декабрь 2026
  ev("nus-open", "2026-12-02", "National University of Singapore", "Открытие приёма", "opens"),
  sat("2026-12-05"),
  ev("unist-open", "2026-12-07", "UNIST", "Старт приёма", "opens"),
  ev("egov-sh-open", "2026-12-14", "Stipendium Hungaricum (eGov)", "Открытие заявки через eGov", "opens"),
  // Январь 2027
  ev("kaist-regular-close", "2027-01-05", "KAIST", "Закрытие основного раунда", "closes"),
  ev("hkust-cuhk-main-close", "2027-01-07", "HKUST / CUHK", "Дедлайн основного раунда", "closes"),
  ev("turkiye-open", "2027-01-09", "Türkiye Bursları", "Открытие приёма", "opens"),
  ev("sh-close", "2027-01-13", "Stipendium Hungaricum", "Закрытие приёма", "closes"),
  ev("cityu-main-close", "2027-01-14", "CityU", "Закрытие основного раунда", "closes"),
  ev("egov-sh-close", "2027-01-15", "Stipendium Hungaricum (eGov)", "Закрытие заявки через eGov", "closes"),
  ev("unist-close", "2027-01-21", "UNIST", "Закрытие приёма", "closes"),
  ev("gist-close", "2027-01-22", "GIST", "Закрытие приёма", "closes"),
  ev("hkbu-main-close", "2027-01-30", "HKBU", "Закрытие основного раунда", "closes"),
  // Февраль 2027
  ev("hkbu-extended-open", "2027-02-07", "HKBU", "Открытие дополнительного раунда", "opens"),
  ev("constructor-early-close", "2027-02-09", "Constructor University Bremen", "Закрытие раннего раунда", "closes"),
  ev("constructor-rolling-open", "2027-02-10", "Constructor University Bremen", "Старт приёма в порядке очереди (rolling)", "opens"),
  ev("polyu-main-close", "2027-02-12", "PolyU", "Закрытие основного раунда", "closes"),
  satReg("2027-02-19", "6 марта"),
  ev("turkiye-close", "2027-02-26", "Türkiye Bursları", "Закрытие приёма", "closes"),
  // Март 2027
  ev("nus-close", "2027-03-01", "National University of Singapore", "Закрытие приёма", "closes"),
  ev("lingnan-main-close", "2027-03-06", "Lingnan University", "Дедлайн основного раунда", "closes"),
  sat("2027-03-06"),
  ev("hkmu-main-open", "2027-03-31", "HKMU", "Старт основного раунда", "opens"),
  // Апрель 2027
  ev("yonsei-open", "2027-04-01", "Yonsei University", "Старт приёма", "opens"),
  ev("hkmu-first-close", "2027-04-06", "HKMU", "Дедлайн первого раунда", "closes"),
  satReg("2027-04-16", "1 мая"),
  ev("dgist-close", "2027-04-29", "DGIST", "Закрытие приёма", "closes"),
  // Май — август 2027
  sat("2027-05-01"),
  satReg("2027-05-21", "5 июня"),
  ev("hkbu-extended-close", "2027-05-29", "HKBU", "Закрытие дополнительного раунда", "closes"),
  ev("hkmu-main-close", "2027-05-30", "HKMU", "Закрытие основного раунда", "closes"),
  sat("2027-06-05"),
  ev("constructor-rolling-close", "2027-08-21", "Constructor University Bremen", "Закрытие приёма в порядке очереди", "closes"),
];

export type FullNeedUniversity = {
  name: string;
  country: "США" | "ОАЭ" | "Германия";
  /** Важная оговорка по финпомощи. */
  note?: string;
};

/** Вузы, которые закрывают полную финансовую потребность принятых студентов (по списку UniMax). */
export const FULL_NEED_UNIVERSITIES: FullNeedUniversity[] = [
  { name: "Amherst College", country: "США" },
  { name: "Bard College", country: "США" },
  { name: "Barnard College", country: "США" },
  { name: "Bates College", country: "США" },
  { name: "Bennington College", country: "США" },
  { name: "Berea College", country: "США" },
  { name: "Bowdoin College", country: "США" },
  { name: "Brandeis University", country: "США" },
  { name: "Brown University", country: "США" },
  { name: "Bryn Mawr College", country: "США" },
  { name: "Bucknell University", country: "США" },
  { name: "Carleton College", country: "США" },
  { name: "Claremont McKenna College", country: "США" },
  { name: "Colby College", country: "США" },
  { name: "Colgate University", country: "США" },
  { name: "Colorado College", country: "США" },
  { name: "Columbia University", country: "США" },
  { name: "Dartmouth College", country: "США" },
  { name: "Davidson College", country: "США" },
  { name: "Deep Springs College", country: "США" },
  { name: "Denison University", country: "США" },
  { name: "Dickinson College", country: "США" },
  { name: "Duke University", country: "США" },
  { name: "Georgetown University", country: "США" },
  { name: "Grinnell College", country: "США" },
  { name: "Hamilton College", country: "США" },
  { name: "Harvard University", country: "США" },
  { name: "Constructor University (бывш. Jacobs University Bremen)", country: "Германия" },
  { name: "Johns Hopkins University", country: "США" },
  { name: "Kalamazoo College", country: "США", note: "Минимальный вклад семьи (EFC) — около $30 000" },
  { name: "Kenyon College", country: "США" },
  { name: "Lafayette College", country: "США" },
  { name: "Lehigh University", country: "США" },
  { name: "Macalester College", country: "США" },
  { name: "MIT", country: "США" },
  { name: "Middlebury College", country: "США" },
  { name: "Mount Holyoke College", country: "США" },
  { name: "NYU Abu Dhabi", country: "ОАЭ" },
  { name: "Northwestern University", country: "США" },
  { name: "Oberlin College", country: "США", note: "Студенты платят около $35 000 в год" },
  { name: "Pomona College", country: "США" },
  { name: "Princeton University", country: "США" },
  { name: "Reed College", country: "США" },
  { name: "Rice University", country: "США" },
  { name: "Sarah Lawrence College", country: "США" },
  { name: "Skidmore College", country: "США" },
  { name: "Smith College", country: "США" },
  { name: "Stanford University", country: "США" },
  { name: "Swarthmore College", country: "США" },
  { name: "The College of Wooster", country: "США" },
  { name: "Tufts University", country: "США" },
  { name: "Union College", country: "США" },
  { name: "University of Pennsylvania", country: "США" },
  { name: "University of Rochester", country: "США" },
  { name: "Vanderbilt University", country: "США" },
  { name: "Vassar College", country: "США" },
  { name: "Wellesley College", country: "США" },
  { name: "Wesleyan University", country: "США" },
  { name: "Whitman College", country: "США" },
  { name: "Williams College", country: "США" },
  { name: "Yale University", country: "США" },
];

import "server-only";
import { COURSE_STEPS } from "@/lib/course";
import { ESSAY_STEPS } from "@/lib/course/essay";
import { bootcamp } from "@content/bootcamp";
import type { Track } from "./shared";

/**
 * Готовое расписание буткэмпа: пн/ср/пт 19:00–20:30 по Казахстану, январь — SAT, февраль — эссе,
 * март — активности. Даты и темы SAT и эссе берём из шагов курсов (шаг открывается в день урока),
 * темы марта — список ниже. Наставник создаёт всё одной кнопкой в «Обучении» и потом правит что нужно.
 */
export const BOOTCAMP_TIME = "19:00";
export const BOOTCAMP_DURATION = 90;

export const TEMPLATE_TRACKS = ["sat", "essay", "ec"] as const;
export type TemplateTrack = (typeof TEMPLATE_TRACKS)[number];

/** Темы уроков месяца активностей (курса в кабинете пока нет). Последний урок — Demo Day. */
const EC_TOPICS = [
  "Что такое активности и как их читают приёмные комиссии",
  "Разбор своих активностей: ищем spike",
  "Идея своего проекта",
  "План проекта: цель, шаги, результат",
  "Запуск проекта: первые шаги",
  "Олимпиады и конкурсы: как выбрать",
  "Летние программы: как найти и подать заявку",
  "Проект: промежуточные итоги",
  "Activities list: как писать",
  "Activities list: разбор черновиков",
  "Honors: что засчитывать и как описывать",
  "Проект: подготовка к Demo Day",
  "Финальные правки Activities list и Honors",
  "Demo Day",
] as const;

export type TemplateLesson = { date: string; track: TemplateTrack; title: string };

export type TemplateSummary = {
  track: TemplateTrack;
  month: string;
  count: number;
  first: string;
  last: string;
};

const MONTHS: Record<TemplateTrack, string> = { sat: "Январь", essay: "Февраль", ec: "Март" };

/** «2027-01-01T20:30:00+05:00» → «2027-01-01». */
const dateOf = (opensAt: string) => opensAt.slice(0, 10);

/** Следующие n дат пн/ср/пт после указанного дня. */
function nextLessonDays(after: string, n: number) {
  const out: string[] = [];
  const d = new Date(`${after}T12:00:00Z`);
  while (out.length < n) {
    d.setUTCDate(d.getUTCDate() + 1);
    if ([1, 3, 5].includes(d.getUTCDay())) out.push(d.toISOString().slice(0, 10));
  }
  return out;
}

export function bootcampTemplate(): TemplateLesson[] {
  let n = 0;
  const label = (title: string) => `Урок ${++n} · ${title}`;
  const sat = COURSE_STEPS.map((s) => ({ date: dateOf(s.opensAt), track: "sat" as const, title: label(s.title) }));
  const essay = ESSAY_STEPS.map((s) => ({ date: dateOf(s.opensAt), track: "essay" as const, title: label(s.title) }));
  const lastEssay = essay.at(-1)?.date ?? sat.at(-1)?.date ?? "2027-02-28";
  const ec = nextLessonDays(lastEssay, EC_TOPICS.length).map((date, i) => ({
    date,
    track: "ec" as const,
    title: label(EC_TOPICS[i]),
  }));
  return [...sat, ...essay, ...ec];
}

export function templateSummary(): TemplateSummary[] {
  const all = bootcampTemplate();
  return TEMPLATE_TRACKS.map((track) => {
    const items = all.filter((l) => l.track === track);
    return { track, month: MONTHS[track], count: items.length, first: items[0]?.date ?? "", last: items.at(-1)?.date ?? "" };
  });
}

/** Начало урока в ISO: дата + 19:00 по Казахстану. */
export const lessonStart = (date: string) => new Date(`${date}T${BOOTCAMP_TIME}:00+05:00`).toISOString();

export const isTemplateTrack = (t: Track): t is TemplateTrack => (TEMPLATE_TRACKS as readonly string[]).includes(t);

/** Для подсказок в форме. */
export const BOOTCAMP_HOURS = `пн, ср, пт · ${BOOTCAMP_TIME}–20:30 · ${bootcamp.online}`;

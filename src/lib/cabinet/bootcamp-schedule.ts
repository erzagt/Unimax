import "server-only";
import { COURSE_STEPS } from "@/lib/course";
import { EC_STEPS } from "@/lib/course/ec";
import { ESSAY_STEPS } from "@/lib/course/essay";
import { bootcamp } from "@content/bootcamp";
import type { Track } from "./shared";

/**
 * Готовое расписание буткэмпа: пн/ср/пт 19:00–20:30 по Казахстану, январь — SAT, февраль — эссе,
 * март — активности. Даты и темы берём из шагов курсов (шаг открывается в день урока). Наставник создаёт всё одной кнопкой в «Обучении» и потом правит что нужно.
 */
export const BOOTCAMP_TIME = "19:00";
export const BOOTCAMP_DURATION = 90;

export const TEMPLATE_TRACKS = ["sat", "essay", "ec"] as const;
export type TemplateTrack = (typeof TEMPLATE_TRACKS)[number];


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

export function bootcampTemplate(): TemplateLesson[] {
  let n = 0;
  const label = (title: string) => `Урок ${++n} · ${title}`;
  const sat = COURSE_STEPS.map((s) => ({ date: dateOf(s.opensAt), track: "sat" as const, title: label(s.title) }));
  const essay = ESSAY_STEPS.map((s) => ({ date: dateOf(s.opensAt), track: "essay" as const, title: label(s.title) }));
  const ec = EC_STEPS.map((s) => ({ date: dateOf(s.opensAt), track: "ec" as const, title: label(s.title) }));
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

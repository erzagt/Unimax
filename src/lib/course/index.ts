import "server-only";
import { isCorrect } from "@/lib/sat/grade";
import type { Answers } from "@/lib/sat/score";
import type { Track } from "@/lib/cabinet/shared";
import { toPublic, type CourseStep } from "./build";
import { EC_STEPS } from "./ec";
import { ESSAY_STEPS } from "./essay";
import { step01 } from "./steps/s01";
import { step02 } from "./steps/s02";
import { step03 } from "./steps/s03";
import { step04 } from "./steps/s04";
import { step05 } from "./steps/s05";
import { step06 } from "./steps/s06";
import { step07 } from "./steps/s07";
import { step08 } from "./steps/s08";
import { step09 } from "./steps/s09";
import { step10 } from "./steps/s10";
import { step11 } from "./steps/s11";
import { step12 } from "./steps/s12";
import { step13 } from "./steps/s13";
import type { CourseId, CourseStepMeta, PracticeReview, PublicCourseStep, StepProgress, StepState } from "./types";

/** Курс SAT: шаги по урокам января. */
export const COURSE_STEPS: CourseStep[] = [
  step01, step02, step03, step04, step05, step06, step07, step08, step09, step10, step11, step12, step13,
];

export type Course = {
  id: CourseId;
  title: string;
  /** Короткое название для вкладок. */
  short: string;
  /** Направление наставника, который видит прогресс и проверяет задания. */
  track: Track;
  month: string;
  steps: CourseStep[];
};

/**
 * Курсы кабинета. В каждом курсе шаг открывается после своего урока и только когда
 * пройден предыдущий шаг этого же курса. Наставникам и админу открыто всё.
 */
export const COURSES: Course[] = [
  { id: "sat", title: "Курс SAT", short: "SAT", track: "sat", month: "январь", steps: COURSE_STEPS },
  { id: "essay", title: "Курс эссе", short: "Эссе", track: "essay", month: "февраль", steps: ESSAY_STEPS },
  { id: "ec", title: "Курс активностей", short: "Активности", track: "ec", month: "март", steps: EC_STEPS },
];

export const ALL_STEPS = COURSES.flatMap((c) => c.steps);

export function getCourse(id: string | undefined | null) {
  return COURSES.find((c) => c.id === id) ?? null;
}

export function getStep(id: string) {
  return ALL_STEPS.find((s) => s.id === id) ?? null;
}

export function stepMeta(s: CourseStep): CourseStepMeta {
  const { id, course, n, section, title, lesson, opensAt, summary, goals, minutes } = s;
  return { id, course, n, section, title, lesson, opensAt, summary, goals, minutes };
}

/** Шаг без ответов — для страницы. */
export function publicStep(s: CourseStep): PublicCourseStep {
  return { ...stepMeta(s), blocks: s.blocks, remember: s.remember, task: s.task, practice: s.practice.map(toPublic) };
}

/** Шаг пройден: тест сдан (если он есть) и задание сдано (если оно есть). */
export function isStepDone(s: CourseStep, progress: Map<string, StepProgress>, works: Set<string>) {
  const quizDone = s.practice.length === 0 || progress.has(s.id);
  const taskDone = !s.task || works.has(s.id);
  return quizDone && taskDone;
}

/** Состояние каждого шага всех курсов: пройден, открыт, ждёт урока или ждёт предыдущий шаг. */
export function stepStates(
  progress: Map<string, StepProgress>,
  works: Set<string>,
  staff: boolean,
  now: number,
): Map<string, StepState> {
  const out = new Map<string, StepState>();
  for (const course of COURSES) {
    let prevDone = true;
    for (const s of course.steps) {
      const done = isStepDone(s, progress, works);
      let state: StepState;
      if (done) state = { kind: "done" };
      else if (staff) state = { kind: "open" };
      else if (Date.parse(s.opensAt) > now) state = { kind: "date", opensAt: s.opensAt };
      else if (!prevDone) state = { kind: "prev" };
      else state = { kind: "open" };
      out.set(s.id, state);
      prevDone = done;
    }
  }
  return out;
}

/** Проверка практики: число верных и разбор по каждому вопросу. Лишние ответы игнорируются. */
export function gradePractice(step: CourseStep, answers: Answers): { correct: number; review: PracticeReview[] } {
  let correct = 0;
  const review = step.practice.map((q) => {
    const chosen = answers[q.id] ?? null;
    const ok = isCorrect(q, chosen);
    if (ok) correct += 1;
    return { id: q.id, chosen, correct: ok, answer: q.answer, explanation: q.explanation };
  });
  return { correct, review };
}

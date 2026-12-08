import "server-only";
import { isCorrect } from "@/lib/sat/grade";
import type { Answers } from "@/lib/sat/score";
import { toPublic, type CourseStep } from "./build";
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
import type { CourseStepMeta, PracticeReview, PublicCourseStep, StepProgress, StepState } from "./types";

/**
 * Курс SAT: шаги по порядку уроков января. Шаг открывается после своего урока
 * и только когда пройден предыдущий. Наставникам и админу открыто всё.
 */
export const COURSE_STEPS: CourseStep[] = [
  step01, step02, step03, step04, step05, step06, step07, step08, step09, step10, step11, step12, step13,
];

export function getStep(id: string) {
  return COURSE_STEPS.find((s) => s.id === id) ?? null;
}

export function stepMeta(s: CourseStep): CourseStepMeta {
  const { id, n, section, title, lesson, opensAt, summary, goals, minutes } = s;
  return { id, n, section, title, lesson, opensAt, summary, goals, minutes };
}

/** Шаг без ответов — для страницы. */
export function publicStep(s: CourseStep): PublicCourseStep {
  return { ...stepMeta(s), blocks: s.blocks, remember: s.remember, practice: s.practice.map(toPublic) };
}

/** Состояние каждого шага: пройден, открыт, ждёт урока или ждёт предыдущий шаг. */
export function stepStates(progress: Map<string, StepProgress>, staff: boolean, now: number): Map<string, StepState> {
  const out = new Map<string, StepState>();
  let prevDone = true;
  for (const s of COURSE_STEPS) {
    const done = progress.has(s.id);
    let state: StepState;
    if (done) state = { kind: "done" };
    else if (staff) state = { kind: "open" };
    else if (Date.parse(s.opensAt) > now) state = { kind: "date", opensAt: s.opensAt };
    else if (!prevDone) state = { kind: "prev" };
    else state = { kind: "open" };
    out.set(s.id, state);
    prevDone = done;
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

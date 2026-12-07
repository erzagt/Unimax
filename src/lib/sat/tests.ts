import "server-only";
import { MATH_DIAGNOSTIC_ID, MATH_DIAGNOSTIC_MINUTES, mathDiagnostic } from "./math-diagnostic";
import { RW_DIAGNOSTIC_ID, RW_DIAGNOSTIC_MINUTES, rwDiagnostic } from "./rw-diagnostic";
import type { Mode, PublicQuestion, PublicSection, Question, SectionId } from "./types";
import { MODE_SECTIONS, SECTION_TITLES } from "./types";

/** Разделы мини-пробника. Ответы — только на сервере. */
export const SAT_SECTIONS: Record<SectionId, { id: SectionId; minutes: number; questions: Question[] }> = {
  rw: { id: "rw", minutes: RW_DIAGNOSTIC_MINUTES, questions: rwDiagnostic },
  math: { id: "math", minutes: MATH_DIAGNOSTIC_MINUTES, questions: mathDiagnostic },
};

/** test_id в таблице sat_attempts для каждого режима. */
export const TEST_IDS: Record<Mode, string> = {
  full: "sat-mini-1",
  rw: RW_DIAGNOSTIC_ID,
  math: MATH_DIAGNOSTIC_ID,
};

export function modeOfTestId(testId: string): Mode | null {
  const found = (Object.keys(TEST_IDS) as Mode[]).find((m) => TEST_IDS[m] === testId);
  return found ?? null;
}

export function sectionsFor(mode: Mode) {
  return MODE_SECTIONS[mode].map((id) => SAT_SECTIONS[id]);
}

/** Вопрос без ответа и разбора — для отправки в браузер. */
function toPublic(q: Question): PublicQuestion {
  return {
    id: q.id,
    section: q.section,
    domain: q.domain,
    skill: q.skill,
    difficulty: q.difficulty,
    passages: q.passages,
    table: q.table,
    notes: q.notes,
    figure: q.figure,
    prompt: q.prompt,
    choices: q.choices,
  };
}

export function publicSections(): PublicSection[] {
  return (Object.keys(SAT_SECTIONS) as SectionId[]).map((id) => ({
    id,
    title: SECTION_TITLES[id],
    minutes: SAT_SECTIONS[id].minutes,
    questions: SAT_SECTIONS[id].questions.map(toPublic),
  }));
}

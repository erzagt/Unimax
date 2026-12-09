import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { gradeSections, toPublic, type LoadedMock } from "./bank";
import type { ModuleId } from "./bank-shared";
import { grade, isCorrect, type Graded, type GradeSection } from "./grade";
import type { Answers } from "./score";
import { MODE_SECTIONS, type Mode, type PublicQuestion, type Route, type SectionId, type Skill } from "./types";

/** Попытка пробника из банка (читает только сервер после проверки роли). */
export type MockAttemptRow = {
  id: string;
  user_id: string;
  created_at: string;
  answers: Answers;
  assignment_id: string | null;
  duration_sec: number | null;
  details: { mode?: string; title?: string; sections?: { section?: string; route?: string }[] } | null;
};
const ATTEMPT_COLUMNS = "id, user_id, created_at, answers, assignment_id, duration_sec, details";

export function attemptMode(a: Pick<MockAttemptRow, "details">): Mode {
  const raw = a.details?.mode;
  return raw === "rw" || raw === "math" ? raw : "full";
}

/** Маршрут адаптивных разделов, сохранённый в попытке. */
export function attemptRoutes(a: Pick<MockAttemptRow, "details">): Partial<Record<SectionId, Route>> {
  const routes: Partial<Record<SectionId, Route>> = {};
  for (const s of a.details?.sections ?? []) {
    if ((s.section === "rw" || s.section === "math") && (s.route === "easy" || s.route === "hard")) routes[s.section] = s.route;
  }
  return routes;
}

/** Проверка попытки по загруженному (полному) пробнику. */
export function gradeAttempt(loaded: LoadedMock, a: MockAttemptRow): { mode: Mode; sections: GradeSection[]; graded: Graded } {
  const mode = attemptMode(a);
  const own = loaded.sections.filter((s) => MODE_SECTIONS[mode].includes(s.id));
  const sections = gradeSections(own, a.answers ?? {}, attemptRoutes(a));
  return { mode, sections, graded: grade(mode, sections, a.answers ?? {}) };
}

/** Попытки пробника: все или по одному заданию. */
export async function loadMockAttempts(mockId: string, assignmentId: string | null): Promise<MockAttemptRow[]> {
  let q = createAdminClient()
    .from("sat_attempts")
    .select(ATTEMPT_COLUMNS)
    .eq("test_id", "mock")
    .eq("mock_id", mockId)
    .order("created_at", { ascending: true })
    .limit(2000);
  if (assignmentId) q = q.eq("assignment_id", assignmentId);
  const { data } = await q;
  return (data ?? []) as MockAttemptRow[];
}

/** Первая попытка каждого ученика (повторные прохождения статистику не размывают). */
export function firstAttempts(rows: MockAttemptRow[]) {
  const seen = new Map<string, MockAttemptRow>();
  for (const r of rows) if (!seen.has(r.user_id)) seen.set(r.user_id, r);
  return [...seen.values()];
}

export type QuestionStat = {
  q: PublicQuestion;
  answer: string;
  explanation: string;
  module: ModuleId;
  /** Номер вопроса внутри модуля (как видел ученик). */
  number: number;
  shown: number;
  correct: number;
  blank: number;
  /** Сколько раз выбрали каждый ответ (буквы или вписанные значения). */
  picks: Record<string, number>;
  /** Кто ошибся (id учеников). */
  missedBy: string[];
};

export type SkillGroupStat = { skill: Skill; section: SectionId; correct: number; total: number; students: number };

export type GroupStats = {
  attempts: number;
  questions: QuestionStat[];
  skills: SkillGroupStat[];
};

/** Сводка по группе: навыки и вопросы, на которых ошиблись. */
export function groupStats(loaded: LoadedMock, attempts: MockAttemptRow[]): GroupStats {
  const meta = new Map<string, { module: ModuleId; number: number }>();
  for (const s of loaded.sections) {
    s.questions.forEach((q, i) => meta.set(q.id, { module: "m1", number: i + 1 }));
    s.easy.forEach((q, i) => meta.set(q.id, { module: "easy", number: i + 1 }));
    s.hard.forEach((q, i) => meta.set(q.id, { module: "hard", number: i + 1 }));
  }
  const qs = new Map<string, QuestionStat>();
  const skills = new Map<Skill, SkillGroupStat & { who: Set<string> }>();

  for (const a of attempts) {
    const { sections } = gradeAttempt(loaded, a);
    for (const sec of sections) {
      for (const q of sec.questions) {
        const chosen = a.answers?.[q.id] ?? null;
        const ok = isCorrect(q, chosen);
        const m = meta.get(q.id) ?? { module: "m1" as const, number: 0 };
        const st = qs.get(q.id) ?? {
          q: toPublic(q),
          answer: q.answer,
          explanation: q.explanation,
          module: m.module,
          number: m.number,
          shown: 0,
          correct: 0,
          blank: 0,
          picks: {},
          missedBy: [],
        };
        st.shown += 1;
        if (ok) st.correct += 1;
        else st.missedBy.push(a.user_id);
        if (chosen == null || chosen === "") st.blank += 1;
        else st.picks[chosen] = (st.picks[chosen] ?? 0) + 1;
        qs.set(q.id, st);

        const sk = skills.get(q.skill) ?? { skill: q.skill, section: sec.id, correct: 0, total: 0, students: 0, who: new Set<string>() };
        sk.total += 1;
        if (ok) sk.correct += 1;
        sk.who.add(a.user_id);
        skills.set(q.skill, sk);
      }
    }
  }

  const share = (c: number, t: number) => (t > 0 ? c / t : 1);
  return {
    attempts: attempts.length,
    questions: [...qs.values()].sort(
      (x, y) => share(x.correct, x.shown) - share(y.correct, y.shown) || y.shown - x.shown || x.number - y.number,
    ),
    skills: [...skills.values()]
      .map(({ who, ...s }) => ({ ...s, students: who.size }))
      .sort((x, y) => share(x.correct, x.total) - share(y.correct, y.total)),
  };
}

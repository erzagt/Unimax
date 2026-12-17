import "server-only";
import { COURSE_STEPS } from "@/lib/course";
import { getItem } from "@/lib/practice/bank";
import { createAdminClient } from "@/lib/supabase/admin";
import { loadMock, type LoadedMock } from "./bank";
import { isCorrect, grade, type GradeSection } from "./grade";
import { gradeAttempt, type MockAttemptRow } from "./mock-stats";
import type { Answers, SectionSummary } from "./score";
import { modeOfTestId, sectionsFor } from "./tests";
import { MODE_SECTIONS, type Mode, type Question, type SectionId } from "./types";
import {
  ERROR_TYPES,
  mid,
  type ErrorEntry,
  type ErrorNote,
  type ErrorType,
  type SkillLoss,
  type TestRow,
} from "./error-log-shared";

/**
 * Журнал ошибок ученика. Ошибки не хранятся отдельно — собираются из уже сохранённых ответов:
 *   • пробники из банка и мини-пробник (sat_attempts) — неверные и пропущенные вопросы;
 *   • практика курса SAT (course_progress.last_answers) — ошибки последней попытки шага;
 *   • тренировка дня (practice_answers, correct = false).
 * Разбор ученика (тип, «своими словами», правило) — error_notes, цель — sat_goals, вывод — attempt_notes.
 * Читает service role: вызывать только после проверки, что пользователь — сам ученик или видит его.
 */

const ATTEMPT_LIMIT = 60;
const PRACTICE_LIMIT = 400;

type AttemptRow = MockAttemptRow & { test_id: string; mock_id: string | null };

export type ErrorLog = {
  entries: ErrorEntry[];
  tests: TestRow[];
  losses: SkillLoss[];
  goal: number | null;
  /** Ученику: ошибки домашек, у которых ещё не прошёл срок (разбор закрыт). */
  hiddenHomework: number;
};

/** Кэш пробников между учениками (страница наставника со списком). */
export type MockCache = Map<string, Promise<LoadedMock | null>>;

function questionLabel(section: GradeSection, i: number) {
  const prefix = section.id === "rw" ? "RW" : "Math";
  if (!section.adaptive) return `${prefix} Q${i + 1}`;
  const m1 = section.adaptive.m1Count;
  return i < m1 ? `${prefix} M1 Q${i + 1}` : `${prefix} M2 Q${i - m1 + 1}`;
}

export async function loadErrorLog(studentId: string, opts: { forStudent: boolean; cache?: MockCache }): Promise<ErrorLog> {
  const db = createAdminClient();
  const cache = opts.cache ?? new Map();
  const [attemptsRes, progressRes, practiceRes, notesRes, goalRes, conclusionsRes] = await Promise.all([
    db
      .from("sat_attempts")
      .select("id, user_id, created_at, test_id, mock_id, answers, assignment_id, duration_sec, details")
      .eq("user_id", studentId)
      .order("created_at", { ascending: true })
      .limit(ATTEMPT_LIMIT),
    db.from("course_progress").select("step_id, last_answers, updated_at").eq("user_id", studentId),
    db
      .from("practice_answers")
      .select("item_id, day, answer, correct")
      .eq("user_id", studentId)
      .order("day", { ascending: false })
      .limit(PRACTICE_LIMIT),
    db.from("error_notes").select("item_key, error_type, note, rule").eq("student_id", studentId),
    db.from("sat_goals").select("target").eq("student_id", studentId).maybeSingle<{ target: number }>(),
    db.from("attempt_notes").select("attempt_id, conclusion").eq("student_id", studentId),
  ]);

  const notes = new Map<string, ErrorNote>();
  for (const n of (notesRes.data ?? []) as { item_key: string; error_type: string | null; note: string | null; rule: string | null }[]) {
    const type = ERROR_TYPES.includes(n.error_type as ErrorType) ? (n.error_type as ErrorType) : null;
    notes.set(n.item_key, { error_type: type, note: n.note, rule: n.rule });
  }
  const conclusions = new Map(
    ((conclusionsRes.data ?? []) as { attempt_id: string; conclusion: string }[]).map((c) => [c.attempt_id, c.conclusion]),
  );

  const entries: ErrorEntry[] = [];
  const losses = new Map<string, SkillLoss>();
  const count = (q: Question, wrong: boolean) => {
    const l = losses.get(q.skill) ?? { skill: q.skill, section: q.section, domain: q.domain, total: 0, wrong: 0 };
    l.total += 1;
    if (wrong) l.wrong += 1;
    losses.set(q.skill, l);
  };
  const push = (e: Omit<ErrorEntry, "note">) => entries.push({ ...e, note: notes.get(e.key) ?? null });

  // --- Пробники и мини-пробник ---
  const attempts = (attemptsRes.data ?? []) as AttemptRow[];
  // Разбор домашки-теста закрыт до срока: ученику эти ошибки пока не показываем
  const hwIds = [...new Set(attempts.map((a) => a.assignment_id).filter((x): x is string => Boolean(x)))];
  const { data: hwRows } = hwIds.length
    ? await db.from("assignments").select("id, due_at").in("id", hwIds)
    : { data: [] as { id: string; due_at: string | null }[] };
  const locked = new Set(
    ((hwRows ?? []) as { id: string; due_at: string | null }[])
      .filter((h) => opts.forStudent && h.due_at && Date.parse(h.due_at) > Date.now())
      .map((h) => h.id),
  );

  let hiddenHomework = 0;
  const tests: TestRow[] = [];
  const lastByMode = new Map<Mode, number>();
  for (const a of attempts) {
    let sections: GradeSection[];
    let summaries: SectionSummary[];
    let mode: Mode;
    let title: string;
    let source: "mock" | "mini";
    if (a.test_id === "mock" && a.mock_id) {
      if (!cache.has(a.mock_id)) cache.set(a.mock_id, loadMock(a.mock_id, "full"));
      const loaded = await cache.get(a.mock_id)!;
      if (!loaded) continue;
      const g = gradeAttempt(loaded, a);
      sections = g.sections;
      summaries = g.graded.sections;
      mode = g.mode;
      title = a.details?.title ?? loaded.mock.title;
      source = "mock";
    } else {
      const m = modeOfTestId(a.test_id);
      if (!m) continue;
      sections = sectionsFor(m).map((s) => ({ id: s.id, questions: s.questions }));
      summaries = grade(m, sections, a.answers ?? {}).sections;
      mode = m;
      title = "Мини-пробник SAT";
      source = "mini";
    }

    const answers: Answers = a.answers ?? {};
    const isLocked = Boolean(a.assignment_id && locked.has(a.assignment_id));
    for (const section of sections) {
      if (!MODE_SECTIONS[mode].includes(section.id)) continue;
      section.questions.forEach((q, i) => {
        const chosen = answers[q.id] ?? null;
        const wrong = !isCorrect(q, chosen);
        count(q, wrong);
        if (!wrong) return;
        if (isLocked) {
          hiddenHomework += 1;
          return;
        }
        push({
          key: `a:${a.id}:${q.id}`,
          date: a.created_at,
          source,
          sourceTitle: title,
          section: q.section,
          domain: q.domain,
          skill: q.skill,
          where: questionLabel(section, i),
          chosen,
          answer: q.answer,
          attemptId: a.id,
        });
      });
    }

    const range = (id: SectionId) => summaries.find((s) => s.section === id)?.range ?? null;
    const rw = range("rw");
    const math = range("math");
    const total =
      rw && math ? { low: rw.low + math.low, high: rw.high + math.high } : (rw ?? math ?? { low: 0, high: 0 });
    const prev = lastByMode.get(mode);
    tests.push({
      attemptId: a.id,
      date: a.created_at,
      title,
      mode,
      rw,
      math,
      total,
      growth: prev === undefined ? null : mid(total) - prev,
      conclusion: conclusions.get(a.id) ?? null,
    });
    lastByMode.set(mode, mid(total));
  }

  // --- Практика курса SAT: ошибки последней попытки шага ---
  const steps = new Map(COURSE_STEPS.map((s) => [s.id, s]));
  for (const p of (progressRes.data ?? []) as { step_id: string; last_answers: Answers | null; updated_at: string }[]) {
    const step = steps.get(p.step_id);
    if (!step) continue;
    const answers = p.last_answers ?? {};
    step.practice.forEach((q, i) => {
      const chosen = answers[q.id] ?? null;
      const wrong = !isCorrect(q, chosen);
      count(q, wrong);
      if (!wrong) return;
      push({
        key: `c:${step.id}:${q.id}`,
        date: p.updated_at,
        source: "course",
        sourceTitle: `Шаг ${step.n} · ${step.title}`,
        section: q.section,
        domain: q.domain,
        skill: q.skill,
        where: `Вопрос ${i + 1}`,
        chosen,
        answer: q.answer,
        stepId: step.id,
      });
    });
  }

  // --- Тренировка дня ---
  for (const r of (practiceRes.data ?? []) as { item_id: string; day: string; answer: string; correct: boolean }[]) {
    const q = getItem(r.item_id);
    if (!q) continue;
    count(q, !r.correct);
    if (r.correct) continue;
    push({
      key: `p:${r.day}:${r.item_id}`,
      date: `${r.day}T12:00:00+05:00`,
      source: "practice",
      sourceTitle: "Тренировка дня",
      section: q.section,
      domain: q.domain,
      skill: q.skill,
      where: "—",
      chosen: r.answer || null,
      answer: q.answer,
    });
  }

  entries.sort((x, y) => y.date.localeCompare(x.date));
  tests.reverse();
  return {
    entries,
    tests,
    losses: [...losses.values()].filter((l) => l.wrong > 0).sort((a, b) => b.wrong - a.wrong || a.total - b.total),
    goal: goalRes.data?.target ?? null,
    hiddenHomework,
  };
}

/** Сводка для списка учеников у наставника. */
export function logSummary(log: ErrorLog) {
  const reviewed = log.entries.filter((e) => e.note && (e.note.error_type || e.note.rule)).length;
  const lastFull = log.tests.find((t) => t.mode === "full") ?? null;
  return {
    errors: log.entries.length,
    reviewed,
    top: log.losses.slice(0, 3),
    last: lastFull,
    goal: log.goal,
  };
}

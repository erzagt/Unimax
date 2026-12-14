import "server-only";
import { randomBytes } from "node:crypto";
import { createAdminClient } from "@/lib/supabase/admin";
import { loadGroups, studentGroups } from "@/lib/cabinet/groups";
import { COURSES, isStepDone } from "@/lib/course";
import { PROGRESS_COLUMNS, type StepProgress } from "@/lib/course/types";
import { modeOfTestId } from "@/lib/sat/tests";
import type { AttendanceStatus } from "./shared";

/**
 * Отчёт для родителей (/report/<token>). Данные собираем через service role
 * на дату создания отчёта: родитель видит срез на этот день, а не то, что было потом.
 */

export const REPORT_STAGES = ["start", "middle", "end", "other"] as const;
export type ReportStage = (typeof REPORT_STAGES)[number];
export const REPORT_STAGE_LABELS: Record<ReportStage, string> = {
  start: "Начало курса",
  middle: "Середина курса",
  end: "Конец курса",
  other: "Промежуточный отчёт",
};

/** 24 случайных байта → 32 символа base64url. */
export const newReportToken = () => randomBytes(24).toString("base64url");

export const TOKEN_RE = /^[A-Za-z0-9_-]{32}$/;

export type ReportRow = {
  id: string;
  student_id: string;
  token: string;
  stage: ReportStage;
  comment: string | null;
  created_at: string;
  revoked_at: string | null;
  views: number;
  last_viewed_at: string | null;
};

export type ReportData = {
  name: string;
  attendance: { held: number; present: number; late: number; absent: number; excused: number };
  tests: { date: string; title: string; low: number; high: number; max: number; correct: number; total: number }[];
  courses: { title: string; month: string; done: number; opened: number; accuracy: number | null }[];
  homework: { assigned: number; submitted: number; reviewed: number };
  essays: { submitted: number; reviewed: number };
  practice: { answered: number; accuracy: number | null };
  activeDays30: number;
};

const pct = (a: number, b: number) => (b > 0 ? Math.round((a / b) * 100) : null);

export async function loadReportData(studentId: string, asOf: string): Promise<ReportData> {
  const db = createAdminClient();
  // Уроки и задания считаем по группе ученика (без миграции групп — все)
  const groups = await loadGroups();
  const groupId = groups ? ((await studentGroups()).get(studentId) ?? null) : undefined;
  let lessonsQuery = db.from("lessons").select("id", { count: "exact", head: true }).lte("starts_at", asOf);
  let assignmentsQuery = db.from("assignments").select("id", { count: "exact", head: true }).lte("created_at", asOf);
  if (groupId !== undefined) {
    lessonsQuery = groupId ? lessonsQuery.eq("group_id", groupId) : lessonsQuery.is("group_id", null);
    assignmentsQuery = groupId ? assignmentsQuery.eq("group_id", groupId) : assignmentsQuery.is("group_id", null);
  }
  const asOfMs = Date.parse(asOf);
  const monthAgo = new Date(asOfMs - 30 * 864e5).toISOString().slice(0, 10);

  const [profile, lessons, marks, attempts, progress, works, assignments, subs, essays, practice, activity] = await Promise.all([
    db.from("profiles").select("full_name").eq("id", studentId).maybeSingle(),
    lessonsQuery,
    db.from("attendance").select("status, lesson_id").eq("student_id", studentId),
    db
      .from("sat_attempts")
      .select("created_at, test_id, correct, total, score_low, score_high, details")
      .eq("user_id", studentId)
      .lte("created_at", asOf)
      .order("created_at", { ascending: false })
      .limit(10),
    db.from("course_progress").select(PROGRESS_COLUMNS).eq("user_id", studentId).lte("completed_at", asOf),
    db.from("course_work").select("step_id, submitted_at").eq("user_id", studentId).lte("submitted_at", asOf),
    assignmentsQuery,
    db.from("submissions").select("status, submitted_at").eq("student_id", studentId).lte("submitted_at", asOf),
    db.from("essays").select("status, submitted_at").eq("student_id", studentId).not("submitted_at", "is", null).lte("submitted_at", asOf),
    db.from("practice_answers").select("correct, day").eq("user_id", studentId).lte("day", asOf.slice(0, 10)),
    db.from("student_activity").select("day").eq("user_id", studentId).gte("day", monthAgo).lte("day", asOf.slice(0, 10)),
  ]);

  const markRows = (marks.data ?? []) as { status: AttendanceStatus; lesson_id: string }[];
  const count = (st: AttendanceStatus) => markRows.filter((m) => m.status === st).length;

  type Attempt = { created_at: string; test_id: string; correct: number; total: number; score_low: number; score_high: number; details: { mode?: string; title?: string } | null };
  const tests = ((attempts.data ?? []) as Attempt[]).map((a) => {
    const mode = a.details?.mode ?? modeOfTestId(a.test_id) ?? "full";
    return {
      date: a.created_at,
      title: a.details?.title ?? "Мини-пробник SAT",
      low: a.score_low,
      high: a.score_high,
      max: mode === "rw" || mode === "math" ? 800 : 1600,
      correct: a.correct,
      total: a.total,
    };
  });

  const progressMap = new Map(((progress.data ?? []) as StepProgress[]).map((p) => [p.step_id, p]));
  const workSet = new Set(((works.data ?? []) as { step_id: string }[]).map((w) => w.step_id));
  const courses = COURSES.map((c) => {
    const opened = c.steps.filter((s) => Date.parse(s.opensAt) <= asOfMs);
    const done = opened.filter((s) => isStepDone(s, progressMap, workSet));
    const scored = c.steps.map((s) => progressMap.get(s.id)).filter((p): p is NonNullable<typeof p> => Boolean(p));
    const best = scored.reduce((a, p) => a + p.best_correct, 0);
    const total = scored.reduce((a, p) => a + p.total, 0);
    return { title: c.title, month: c.month, done: done.length, opened: opened.length, accuracy: pct(best, total) };
  }).filter((c) => c.opened > 0 || c.done > 0);

  const subRows = (subs.data ?? []) as { status: string }[];
  const essayRows = (essays.data ?? []) as { status: string }[];
  const practiceRows = (practice.data ?? []) as { correct: boolean }[];

  return {
    name: ((profile.data?.full_name as string | null) ?? "").trim() || "Ученик",
    attendance: { held: lessons.count ?? 0, present: count("present"), late: count("late"), absent: count("absent"), excused: count("excused") },
    tests,
    courses,
    homework: { assigned: assignments.count ?? 0, submitted: subRows.length, reviewed: subRows.filter((s) => s.status === "reviewed").length },
    essays: { submitted: essayRows.length, reviewed: essayRows.filter((e) => e.status === "reviewed").length },
    practice: { answered: practiceRows.length, accuracy: pct(practiceRows.filter((p) => p.correct).length, practiceRows.length) },
    activeDays30: new Set(((activity.data ?? []) as { day: string }[]).map((a) => a.day)).size,
  };
}

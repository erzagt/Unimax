import "server-only";
import type { Session } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { COURSES, getStep, stepStates } from "@/lib/course";
import { loadProgress, loadWorks } from "@/lib/course/progress";
import { loadMock, type LoadedMock } from "@/lib/sat/bank";
import { grade, isCorrect } from "@/lib/sat/grade";
import { gradeAttempt, type MockAttemptRow } from "@/lib/sat/mock-stats";
import type { Answers, SkillStat } from "@/lib/sat/score";
import { modeOfTestId, sectionsFor } from "@/lib/sat/tests";
import type { Skill } from "@/lib/sat/types";
import { loadDeck } from "@/lib/vocab/daily";
import { hasPracticeSkill, practiceSkills } from "@/lib/practice/bank";
import { PRACTICE_DAILY } from "@/lib/practice/types";
import { dayKey, formatDateTime, formatTime } from "./shared";

// ---------------------------------------------------------------------------
// Активность: календарь и серия дней подряд
// ---------------------------------------------------------------------------

export type ActivityDay = { day: string; count: number; kinds: string[] };
export type Activity = {
  today: string;
  /** Дни с занятиями за последние ~4 месяца. */
  days: Map<string, ActivityDay>;
  /** Сколько дней подряд (включая сегодня или до вчера, если сегодня ещё не занимался). */
  streak: number;
  best: number;
  doneToday: boolean;
};

const DAY = 86_400_000;
const shift = (day: string, n: number) => new Date(Date.parse(`${day}T12:00:00Z`) + n * DAY).toISOString().slice(0, 10);

export async function loadActivity(userId: string, now = new Date()): Promise<Activity> {
  const today = dayKey(now);
  const { data, error } = await createAdminClient()
    .from("student_activity")
    .select("day, kind, count")
    .eq("user_id", userId)
    .gte("day", shift(today, -130));
  if (error) console.error("[activity] загрузка:", error.message);
  const days = new Map<string, ActivityDay>();
  for (const r of (data ?? []) as { day: string; kind: string; count: number }[]) {
    const d = days.get(r.day) ?? { day: r.day, count: 0, kinds: [] };
    d.count += r.count;
    if (!d.kinds.includes(r.kind)) d.kinds.push(r.kind);
    days.set(r.day, d);
  }
  const doneToday = days.has(today);
  // Серия не обрывается, пока сегодняшний день не закончился
  let streak = 0;
  for (let d = doneToday ? today : shift(today, -1); days.has(d); d = shift(d, -1)) streak++;
  let best = 0;
  let run = 0;
  for (let k = -130; k <= 0; k++) {
    run = days.has(shift(today, k)) ? run + 1 : 0;
    best = Math.max(best, run);
  }
  return { today, days, streak, best: Math.max(best, streak), doneToday };
}

// ---------------------------------------------------------------------------
// Слабые навыки: пробники (последние 6) + практика курса SAT
// ---------------------------------------------------------------------------

export type WeakSkill = SkillStat & { href: string };

/** Шаг курса SAT, где больше всего практики по навыку, — туда ведёт «Потренировать». */
function stepForSkill(skill: Skill) {
  let best: { id: string; n: number } | null = null;
  for (const s of COURSES.find((c) => c.id === "sat")?.steps ?? []) {
    const n = s.practice.filter((q) => q.skill === skill).length;
    if (n > (best?.n ?? 0)) best = { id: s.id, n };
  }
  return best ? `/dashboard/course/${best.id}` : "/dashboard/tests";
}

export async function weakSkills(userId: string, limit = 3): Promise<WeakSkill[]> {
  const db = createAdminClient();
  const [attempts, course, practice] = await Promise.all([
    db
      .from("sat_attempts")
      .select("id, user_id, created_at, test_id, answers, mock_id, assignment_id, duration_sec, details")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(6),
    db.from("course_progress").select("step_id, last_answers").eq("user_id", userId),
    // Тренировка дня за последние 30 дней (таблицы может не быть, если миграция не применена)
    db
      .from("practice_answers")
      .select("skill, correct")
      .eq("user_id", userId)
      .gte("day", new Date(Date.now() - 30 * DAY).toISOString().slice(0, 10))
      .limit(2000),
  ]);
  const tally = new Map<Skill, SkillStat>();
  const add = (stats: SkillStat[]) => {
    for (const s of stats) {
      const t = tally.get(s.skill) ?? { skill: s.skill, correct: 0, total: 0 };
      t.correct += s.correct;
      t.total += s.total;
      tally.set(s.skill, t);
    }
  };

  const mocks = new Map<string, LoadedMock | null>();
  for (const a of (attempts.data ?? []) as (MockAttemptRow & { test_id: string; mock_id: string | null })[]) {
    try {
      if (a.mock_id) {
        if (!mocks.has(a.mock_id)) mocks.set(a.mock_id, await loadMock(a.mock_id, "full"));
        const loaded = mocks.get(a.mock_id);
        if (loaded) add(gradeAttempt(loaded, a).graded.skills);
      } else {
        const mode = modeOfTestId(a.test_id);
        if (mode) add(grade(mode, sectionsFor(mode), a.answers ?? {}).skills);
      }
    } catch (e) {
      console.error("[home] навыки попытки:", e instanceof Error ? e.message : e);
    }
  }

  for (const r of (course.data ?? []) as { step_id: string; last_answers: Answers | null }[]) {
    const step = getStep(r.step_id);
    if (!step || step.course !== "sat" || !r.last_answers) continue;
    add(
      step.practice.map((q) => ({
        skill: q.skill,
        correct: isCorrect(q, r.last_answers?.[q.id] ?? null) ? 1 : 0,
        total: 1,
      })),
    );
  }

  add(
    ((practice.data ?? []) as { skill: Skill; correct: boolean }[]).map((p) => ({
      skill: p.skill,
      correct: p.correct ? 1 : 0,
      total: 1,
    })),
  );

  return [...tally.values()]
    .filter((s) => s.total >= 3 && s.correct / s.total < 0.8)
    .sort((a, b) => a.correct / a.total - b.correct / b.total || b.total - a.total)
    .slice(0, limit)
    .map((s) => ({ ...s, href: hasPracticeSkill(s.skill) ? `/dashboard/practice?skill=${s.skill}` : stepForSkill(s.skill) }));
}

// ---------------------------------------------------------------------------
// План на сегодня
// ---------------------------------------------------------------------------

export type PlanItem = { id: string; title: string; hint: string; href: string; done: boolean };

export async function todayPlan(session: Session, now = new Date()): Promise<PlanItem[]> {
  const today = dayKey(now);
  const nowMs = now.getTime();
  const items: PlanItem[] = [];
  const db = session.supabase;

  const [lessons, progress, works, assignments, subs, deck, practice] = await Promise.all([
    db
      .from("lessons")
      .select("starts_at, duration_min, title")
      .gte("starts_at", new Date(nowMs - DAY).toISOString())
      .lte("starts_at", new Date(nowMs + DAY).toISOString())
      .order("starts_at"),
    loadProgress(session),
    loadWorks(session),
    db.from("assignments").select("id, title, due_at, mock_id").not("due_at", "is", null).order("due_at"),
    db.from("submissions").select("assignment_id").eq("student_id", session.user.id),
    loadDeck(session.user.id, now).catch(() => null),
    practiceProgress(session.user.id, today).catch(() => null),
  ]);

  // 1. Урок сегодня
  for (const l of (lessons.data ?? []) as { starts_at: string; duration_min: number; title: string }[]) {
    if (dayKey(l.starts_at) !== today) continue;
    const ended = Date.parse(l.starts_at) + l.duration_min * 60_000 < nowMs;
    items.push({
      id: `lesson-${l.starts_at}`,
      title: `Урок в ${formatTime(l.starts_at)}`,
      hint: l.title,
      href: "/dashboard/schedule",
      done: ended,
    });
  }

  // 2. Шаг курса, который сейчас открыт (или пройден сегодня)
  const states = stepStates(progress, new Set(works.keys()), false, nowMs);
  const doneToday = [...progress.values()].find((p) => dayKey(p.completed_at) === today);
  const open = COURSES.flatMap((c) => c.steps).find((s) => states.get(s.id)?.kind === "open");
  if (open) {
    items.push({ id: "course", title: "Шаг курса после урока", hint: open.title, href: `/dashboard/course/${open.id}`, done: false });
  } else if (doneToday) {
    const s = getStep(doneToday.step_id);
    items.push({ id: "course", title: "Шаг курса после урока", hint: s?.title ?? "Пройден", href: "/dashboard/course", done: true });
  }

  // 3. Слова дня
  if (deck && deck.total > 0) {
    items.push({
      id: "vocab",
      title: "Слова дня",
      hint: deck.cards.length ? `${deck.done} из ${deck.total} карточек` : `Все ${deck.total} карточек пройдены`,
      href: "/dashboard/vocab",
      done: deck.cards.length === 0,
    });
  }

  // 4. Тренировка дня
  if (practice) {
    items.push({
      id: "practice",
      title: "Тренировка дня",
      hint: practice.done >= practice.total ? `Все ${practice.total} задач решены` : `${practice.done} из ${practice.total} задач`,
      href: "/dashboard/practice",
      done: practice.done >= practice.total,
    });
  }

  // 5. Ближайшая домашка (срок в ближайшие 3 дня или уже прошёл, но не сдана)
  const handed = new Set(((subs.data ?? []) as { assignment_id: string }[]).map((s) => s.assignment_id));
  const hw = ((assignments.data ?? []) as { id: string; title: string; due_at: string }[]).find(
    (a) => !handed.has(a.id) && Date.parse(a.due_at) < nowMs + 3 * DAY,
  );
  if (hw) {
    const late = Date.parse(hw.due_at) < nowMs;
    const dueDay = dayKey(hw.due_at);
    items.push({
      id: `hw-${hw.id}`,
      title: late ? "Просроченная домашка" : "Домашка",
      hint: `${hw.title} — ${late ? "срок прошёл" : dueDay === today ? `сегодня до ${formatTime(hw.due_at)}` : dueDay === shift(today, 1) ? "срок завтра" : `до ${formatDateTime(hw.due_at)}`}`,
      href: `/dashboard/homework/${hw.id}`,
      done: false,
    });
  }

  return items;
}

/** Прогресс «Микса дня» для плана (набор не создаём — только читаем). Нет задач в банке — null. */
async function practiceProgress(userId: string, day: string): Promise<{ done: number; total: number } | null> {
  if (!practiceSkills().length) return null;
  const db = createAdminClient();
  const { data, error } = await db
    .from("practice_sets")
    .select("items")
    .eq("user_id", userId)
    .eq("day", day)
    .eq("mode", "mix")
    .maybeSingle<{ items: string[] }>();
  if (error) return null;
  if (!data?.items.length) return { done: 0, total: PRACTICE_DAILY };
  const { data: rows } = await db.from("practice_answers").select("item_id").eq("user_id", userId).eq("day", day).in("item_id", data.items);
  return { done: (rows ?? []).length, total: data.items.length };
}

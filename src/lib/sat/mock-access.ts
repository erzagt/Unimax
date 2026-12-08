import "server-only";
import { hasCabinet, type Session } from "@/lib/auth";
import { formatDateTime } from "@/lib/cabinet/shared";
import { createAdminClient } from "@/lib/supabase/admin";
import { countsOf, loadMock, mockCounts, type LoadedMock } from "./bank";
import { emptyCounts, mockModes, ROUTE_LABELS, sectionShape } from "./bank-shared";
import type { Summary } from "./score";
import { SECTION_TITLES, type Mode } from "./types";

export type MockHomework = {
  id: string;
  title: string;
  due_at: string | null;
  mock_id: string;
  mock_mode: Mode | null;
};

export type MockAccess =
  | {
      ok: true;
      loaded: LoadedMock;
      /** Доступные режимы (для домашки — ровно один). */
      modes: Mode[];
      homework: MockHomework | null;
      /** Домашка уже сдана — попытка, которая пошла в зачёт. */
      doneAttemptId: string | null;
    }
  | { ok: false; reason: "no-cabinet" | "not-found" | "not-open" };

/**
 * Может ли ученик проходить пробник: опубликован и либо открыт как тренировка,
 * либо задан домашкой (assignmentId). Ответы остаются на сервере.
 */
export async function mockAccess(session: Session, mockId: string, assignmentId: string | null): Promise<MockAccess> {
  if (!hasCabinet(session)) return { ok: false, reason: "no-cabinet" };
  const loaded = await loadMock(mockId, "full");
  if (!loaded || loaded.mock.status !== "published") return { ok: false, reason: "not-found" };

  const available = mockModes(countsOf(loaded));
  if (available.length === 0) return { ok: false, reason: "not-found" };

  if (assignmentId) {
    // Домашку ученик видит через RLS (has_cabinet) — читаем под его сессией
    const { data: hw } = await session.supabase
      .from("assignments")
      .select("id, title, due_at, mock_id, mock_mode")
      .eq("id", assignmentId)
      .maybeSingle<MockHomework>();
    if (!hw || hw.mock_id !== mockId) return { ok: false, reason: "not-found" };
    const mode = hw.mock_mode && available.includes(hw.mock_mode) ? hw.mock_mode : available[0];
    const { data: sub } = await session.supabase
      .from("submissions")
      .select("attempt_id")
      .eq("assignment_id", hw.id)
      .eq("student_id", session.user.id)
      .maybeSingle<{ attempt_id: string | null }>();
    return { ok: true, loaded, modes: [mode], homework: hw, doneAttemptId: sub ? (sub.attempt_id ?? "") : null };
  }

  if (!loaded.mock.practice) return { ok: false, reason: "not-open" };
  return { ok: true, loaded, modes: available, homework: null, doneAttemptId: null };
}

/** Разбор домашки-пробника закрыт до срока сдачи, чтобы ответы не расходились по группе. */
export function reviewLockedNote(homework: Pick<MockHomework, "due_at"> | null, now = Date.now()) {
  if (!homework?.due_at || Date.parse(homework.due_at) <= now) return null;
  return `Разбор с правильными ответами откроется после срока сдачи — ${formatDateTime(homework.due_at)}. Пока виден только балл.`;
}

/** Строка результата для сдачи домашки (видят ученик и наставник). */
export function mockResultText(title: string, summary: Summary, durationSec: number) {
  const parts = summary.sections.map(
    (s) =>
      `${SECTION_TITLES[s.section]} ${s.correct}/${s.total} (≈${s.range.low}–${s.range.high}${s.route ? `, ${ROUTE_LABELS[s.route]}` : ""})`,
  );
  const total = summary.sections.length > 1 ? ` · итого ≈${summary.range.low}–${summary.range.high} из 1600` : "";
  const minutes = Math.max(1, Math.round(durationSec / 60));
  return `Тест «${title}»: ${parts.join(", ")}${total} · время ${minutes} мин.`;
}

/** Опубликованные тренировки с числом вопросов — для раздела «Пробники». */
export async function practiceMocks() {
  const db = createAdminClient();
  const { data } = await db
    .from("mocks")
    .select("id, title, description, rw_minutes, math_minutes")
    .eq("status", "published")
    .eq("practice", true)
    .order("created_at", { ascending: false });
  const mocks = (data ?? []) as { id: string; title: string; description: string; rw_minutes: number; math_minutes: number }[];
  if (mocks.length === 0) return [];
  const counts = await mockCounts(mocks.map((m) => m.id));
  return mocks
    .map((m) => {
      const c = counts.get(m.id) ?? emptyCounts();
      const adaptive = { rw: sectionShape("rw", c.rw) === "adaptive", math: sectionShape("math", c.math) === "adaptive" };
      return {
        ...m,
        /** Вопросов, которые решает ученик: модуль 1 + модуль 2 у адаптивного. */
        questions: { rw: c.rw.m1 + (adaptive.rw ? c.rw.easy : 0), math: c.math.m1 + (adaptive.math ? c.math.easy : 0) },
        adaptive,
        modes: mockModes(c),
      };
    })
    .filter((m) => m.modes.length > 0);
}

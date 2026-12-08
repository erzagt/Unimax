import "server-only";
import type { Session } from "@/lib/auth";
import { PROGRESS_COLUMNS, type StepProgress } from "./types";

/** Прогресс ученика по курсу (RLS: только свои строки). Ошибка запроса — пустой прогресс. */
export async function loadProgress(session: Session) {
  const { data, error } = await session.supabase
    .from("course_progress")
    .select(PROGRESS_COLUMNS)
    .eq("user_id", session.user.id);
  if (error) console.error("[course] прогресс не загрузился:", error.message);
  return new Map(((data ?? []) as StepProgress[]).map((r) => [r.step_id, r]));
}

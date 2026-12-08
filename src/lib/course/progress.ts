import "server-only";
import type { Session } from "@/lib/auth";
import { PROGRESS_COLUMNS, WORK_COLUMNS, type CourseWork, type StepProgress } from "./types";

/** Прогресс ученика по тестам курсов (RLS: только свои строки). Ошибка запроса — пустой прогресс. */
export async function loadProgress(session: Session) {
  const { data, error } = await session.supabase
    .from("course_progress")
    .select(PROGRESS_COLUMNS)
    .eq("user_id", session.user.id);
  if (error) console.error("[course] прогресс не загрузился:", error.message);
  return new Map(((data ?? []) as StepProgress[]).map((r) => [r.step_id, r]));
}

/** Сданные задания ученика (RLS: только свои). Ошибка запроса — пусто. */
export async function loadWorks(session: Session) {
  const { data, error } = await session.supabase.from("course_work").select(WORK_COLUMNS).eq("user_id", session.user.id);
  if (error) console.error("[course] задания не загрузились:", error.message);
  return new Map(((data ?? []) as CourseWork[]).map((r) => [r.step_id, r]));
}

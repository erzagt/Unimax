"use server";

import { refresh } from "next/cache";
import { fieldErrorsOf, type ActionState } from "@/lib/action-state";
import { getAuth } from "@/lib/auth";
import { visibleStudentIds } from "@/lib/cabinet/groups";
import { conclusionSchema, goalSchema } from "@/lib/sat/error-log-shared";
import { createAdminClient } from "@/lib/supabase/admin";

/** Журнал ошибок у наставника SAT: вывод после пробника и цель ученика. Ученик должен быть из его групп. */

const NO_ACCESS: ActionState = { status: "error", message: "Нет доступа" };
const FAILED: ActionState = { status: "error", message: "Не удалось сохранить" };

async function satStaff() {
  const auth = await getAuth("teacher");
  return auth.status === "ok" && auth.tracks.includes("sat") ? auth : null;
}

export async function saveConclusion(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const auth = await satStaff();
  if (!auth) return NO_ACCESS;
  const parsed = conclusionSchema.safeParse({ attemptId: fd.get("attemptId"), conclusion: fd.get("conclusion") ?? "" });
  if (!parsed.success) return { status: "error", message: "Проверьте поле", fieldErrors: fieldErrorsOf(parsed.error.issues) };
  const db = createAdminClient();
  const { data: attempt } = await db
    .from("sat_attempts")
    .select("user_id")
    .eq("id", parsed.data.attemptId)
    .maybeSingle<{ user_id: string }>();
  if (!attempt || !(await visibleStudentIds(auth)).includes(attempt.user_id)) return NO_ACCESS;
  const { error } = parsed.data.conclusion
    ? await db.from("attempt_notes").upsert({
        attempt_id: parsed.data.attemptId,
        student_id: attempt.user_id,
        conclusion: parsed.data.conclusion,
        author_id: auth.user.id,
        updated_at: new Date().toISOString(),
      })
    : await db.from("attempt_notes").delete().eq("attempt_id", parsed.data.attemptId);
  if (error) return FAILED;
  refresh();
  return { status: "ok", message: "Сохранено — ученик видит вывод в своём журнале" };
}

export async function saveStudentGoal(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const auth = await satStaff();
  if (!auth) return NO_ACCESS;
  const parsed = goalSchema.safeParse({ studentId: fd.get("studentId") ?? undefined, target: fd.get("target") });
  if (!parsed.success || !parsed.data.studentId) {
    return { status: "error", message: "Проверьте поле", fieldErrors: parsed.success ? {} : fieldErrorsOf(parsed.error.issues) };
  }
  const studentId = parsed.data.studentId;
  if (!(await visibleStudentIds(auth)).includes(studentId)) return NO_ACCESS;
  const { error } = await createAdminClient()
    .from("sat_goals")
    .upsert({ student_id: studentId, target: parsed.data.target, updated_by: auth.user.id, updated_at: new Date().toISOString() });
  if (error) return FAILED;
  refresh();
  return { status: "ok", message: "Цель сохранена" };
}

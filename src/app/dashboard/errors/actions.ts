"use server";

import { refresh } from "next/cache";
import { fieldErrorsOf, type ActionState } from "@/lib/action-state";
import { getSession, hasCabinet } from "@/lib/auth";
import { rateLimit } from "@/lib/rate-limit";
import { conclusionSchema, errorNoteSchema, goalSchema } from "@/lib/sat/error-log-shared";
import { createAdminClient } from "@/lib/supabase/admin";

/** Журнал ошибок ученика: разбор ошибки, цель и вывод после пробника. Пишет service role после проверок. */

const NO_ACCESS: ActionState = { status: "error", message: "Журнал ошибок открыт для учеников UniMax" };
const FAILED: ActionState = { status: "error", message: "Не удалось сохранить. Попробуй ещё раз." };
const TOO_MANY: ActionState = { status: "error", message: "Слишком много сохранений подряд. Передохни немного." };

async function student() {
  const s = await getSession();
  if (!s || s.blocked || !hasCabinet(s)) return null;
  if (!(await rateLimit(`errors:${s.user.id}`, 300, 60 * 60))) return "limited" as const;
  return s;
}

export async function saveErrorNote(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const s = await student();
  if (!s) return NO_ACCESS;
  if (s === "limited") return TOO_MANY;
  const parsed = errorNoteSchema.safeParse({
    key: fd.get("key") ?? "",
    type: fd.get("type") ?? "",
    note: fd.get("note") ?? "",
    rule: fd.get("rule") ?? "",
  });
  if (!parsed.success) return { status: "error", message: "Проверь поля", fieldErrors: fieldErrorsOf(parsed.error.issues) };
  const v = parsed.data;
  const db = createAdminClient();
  const { error } =
    v.type || v.note || v.rule
      ? await db.from("error_notes").upsert(
          { student_id: s.user.id, item_key: v.key, error_type: v.type, note: v.note, rule: v.rule, updated_at: new Date().toISOString() },
          { onConflict: "student_id,item_key" },
        )
      : await db.from("error_notes").delete().eq("student_id", s.user.id).eq("item_key", v.key);
  if (error) {
    console.error("[errors] разбор:", error.message);
    return FAILED;
  }
  refresh();
  return { status: "ok", message: "Сохранено" };
}

export async function saveGoal(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const s = await student();
  if (!s) return NO_ACCESS;
  if (s === "limited") return TOO_MANY;
  const parsed = goalSchema.safeParse({ target: fd.get("target") });
  if (!parsed.success) return { status: "error", message: "Проверь поле", fieldErrors: fieldErrorsOf(parsed.error.issues) };
  const { error } = await createAdminClient()
    .from("sat_goals")
    .upsert({ student_id: s.user.id, target: parsed.data.target, updated_by: s.user.id, updated_at: new Date().toISOString() });
  if (error) return FAILED;
  refresh();
  return { status: "ok", message: "Цель сохранена" };
}

/** «Главный вывод» после своего пробника. */
export async function saveMyConclusion(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const s = await student();
  if (!s) return NO_ACCESS;
  if (s === "limited") return TOO_MANY;
  const parsed = conclusionSchema.safeParse({ attemptId: fd.get("attemptId"), conclusion: fd.get("conclusion") ?? "" });
  if (!parsed.success) return { status: "error", message: "Проверь поле", fieldErrors: fieldErrorsOf(parsed.error.issues) };
  const db = createAdminClient();
  const { data: own } = await db.from("sat_attempts").select("id").eq("id", parsed.data.attemptId).eq("user_id", s.user.id).maybeSingle();
  if (!own) return NO_ACCESS;
  const { error } = parsed.data.conclusion
    ? await db.from("attempt_notes").upsert({
        attempt_id: parsed.data.attemptId,
        student_id: s.user.id,
        conclusion: parsed.data.conclusion,
        author_id: s.user.id,
        updated_at: new Date().toISOString(),
      })
    : await db.from("attempt_notes").delete().eq("attempt_id", parsed.data.attemptId);
  if (error) return FAILED;
  refresh();
  return { status: "ok", message: "Сохранено" };
}

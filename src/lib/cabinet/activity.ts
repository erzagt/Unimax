import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";

export type ActivityKind = "course" | "vocab" | "test" | "homework" | "essay" | "practice";

/**
 * Отметить, что ученик сегодня занимался. Ошибки не мешают основному действию
 * (например, если миграция активности ещё не применена).
 */
export async function logActivity(userId: string, kind: ActivityKind) {
  try {
    const { error } = await createAdminClient().rpc("bump_activity", { p_user: userId, p_kind: kind });
    if (error) console.error("[activity]", error.message);
  } catch (e) {
    console.error("[activity]", e instanceof Error ? e.message : e);
  }
}

import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";

/** Сколько работ ждут проверки — для счётчиков в подразделах «Обучения». */
export async function pendingCounts(db: SupabaseClient) {
  const [subs, essays] = await Promise.all([
    db.from("submissions").select("id", { count: "exact", head: true }).eq("status", "submitted"),
    db.from("essays").select("id", { count: "exact", head: true }).eq("status", "submitted"),
  ]);
  return { homework: subs.count ?? 0, essays: essays.count ?? 0 };
}

/** Имена учеников по id (для списков работ). */
export async function profileNames(db: SupabaseClient, ids: string[]) {
  if (ids.length === 0) return new Map<string, string>();
  const { data } = await db.from("profiles").select("id, full_name, email").in("id", [...new Set(ids)]);
  return new Map((data ?? []).map((p) => [p.id as string, (p.full_name as string | null) || (p.email as string | null) || "Без имени"]));
}

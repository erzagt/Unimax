import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { createAdminClient } from "@/lib/supabase/admin";

/**
 * Запросы раздела «Обучение» (админ и наставник). Профили учеников читаем
 * через service role и отдаём только имя: наставнику не нужен доступ
 * к телефонам и заметкам через RLS. Вызывать только после getAuth("teacher").
 */

/** Сколько работ ждут проверки — для счётчиков в подразделах «Обучения». */
export async function pendingCounts(db: SupabaseClient) {
  const [subs, essays, works] = await Promise.all([
    db.from("submissions").select("id", { count: "exact", head: true }).eq("status", "submitted"),
    db.from("essays").select("id", { count: "exact", head: true }).eq("status", "submitted"),
    // Задания из курсов: RLS отдаёт наставнику только его направления
    db.from("course_work").select("id", { count: "exact", head: true }).eq("status", "submitted"),
  ]);
  return { homework: subs.count ?? 0, essays: essays.count ?? 0, course: works.count ?? 0 };
}

/** Имена учеников по id (для списков работ). */
export async function profileNames(ids: string[]) {
  if (ids.length === 0) return new Map<string, string>();
  const { data } = await createAdminClient().from("profiles").select("id, full_name, email").in("id", [...new Set(ids)]);
  return new Map((data ?? []).map((p) => [p.id as string, (p.full_name as string | null) || (p.email as string | null) || "Без имени"]));
}

/** id учеников с оплаченным доступом (их видят задания). */
export async function activeStudentIds() {
  const { data } = await createAdminClient()
    .from("profiles")
    .select("id")
    .eq("role", "student")
    .eq("access", "active")
    .is("blocked_at", null);
  return (data ?? []).map((p) => p.id as string);
}

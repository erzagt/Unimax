"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { fieldErrorsOf, type ActionState } from "@/lib/action-state";
import { audit } from "@/lib/admin/audit";
import { getAuth } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { plural } from "@/lib/utils";
import { groupMembersSchema, groupSchema, idSchema } from "@/lib/validation/cabinet";

/**
 * Группы — только админ. Пишем через service role после getAuth("admin").
 * Ученик — максимум в одной группе (group_members.student_id — первичный ключ),
 * поэтому отметка ученика в другой группе переносит его.
 */

const NO_ACCESS: ActionState = { status: "error", message: "Нет доступа" };
const FAILED: ActionState = { status: "error", message: "Не удалось сохранить" };
const NO_TABLE: ActionState = {
  status: "error",
  message: "Группы ещё не включены: выполните миграцию 20261224000001_groups.sql в Supabase",
};

async function requireAdmin() {
  const auth = await getAuth("admin");
  return auth.status === "ok" && auth.role === "admin" ? auth : null;
}

export async function saveGroup(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth) return NO_ACCESS;
  const parsed = groupSchema.safeParse({ id: fd.get("id") ?? "", name: fd.get("name") ?? "" });
  if (!parsed.success) return { status: "error", message: "Проверьте поля", fieldErrors: fieldErrorsOf(parsed.error.issues) };
  const v = parsed.data;
  const db = createAdminClient();

  const res = v.id
    ? await db.from("groups").update({ name: v.name }).eq("id", v.id).select("id").single()
    : await db.from("groups").insert({ name: v.name }).select("id").single();
  if (res.error || !res.data) {
    if (res.error?.code === "23505") return { status: "error", fieldErrors: { name: "Группа с таким названием уже есть" } };
    if (res.error?.code === "42P01" || res.error?.code === "PGRST205") return NO_TABLE;
    console.error("[groups] сохранение:", res.error?.message);
    return FAILED;
  }
  await audit(auth.user, "group_save", { type: "group", id: res.data.id, label: v.name });
  if (!v.id) redirect(`/admin/groups/${res.data.id}`);
  refresh();
  return { status: "ok", message: "Сохранено" };
}

/** Удалить можно только группу без занятий и заданий — иначе их увидели бы не те ученики или они пропали бы. */
export async function deleteGroup(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth) return NO_ACCESS;
  const parsed = idSchema.safeParse({ id: fd.get("id") });
  if (!parsed.success) return FAILED;
  const id = parsed.data.id;
  const db = createAdminClient();

  const [lessons, assignments, { data: group }] = await Promise.all([
    db.from("lessons").select("id", { count: "exact", head: true }).eq("group_id", id),
    db.from("assignments").select("id", { count: "exact", head: true }).eq("group_id", id),
    db.from("groups").select("name").eq("id", id).maybeSingle<{ name: string }>(),
  ]);
  if (!group) return { status: "error", message: "Группа не найдена" };
  const busy = (lessons.count ?? 0) + (assignments.count ?? 0);
  if (busy > 0) {
    return {
      status: "error",
      message: `У группы ${lessons.count ?? 0} ${plural(lessons.count ?? 0, ["занятие", "занятия", "занятий"])} и ${assignments.count ?? 0} ${plural(assignments.count ?? 0, ["задание", "задания", "заданий"])}. Сначала удалите их или перенесите в другую группу.`,
    };
  }
  const { error } = await db.from("groups").delete().eq("id", id);
  if (error) {
    console.error("[groups] удаление:", error.message);
    return FAILED;
  }
  await audit(auth.user, "group_delete", { type: "group", id, label: group.name });
  redirect("/admin/groups");
}

/** Состав группы целиком: отмеченные ученики и наставники. */
export async function saveGroupMembers(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth) return NO_ACCESS;
  const parsed = groupMembersSchema.safeParse({
    id: fd.get("id"),
    students: fd.getAll("students"),
    teachers: fd.getAll("teachers"),
  });
  if (!parsed.success) return FAILED;
  const v = parsed.data;
  const db = createAdminClient();

  const { data: group } = await db.from("groups").select("name").eq("id", v.id).maybeSingle<{ name: string }>();
  if (!group) return { status: "error", message: "Группа не найдена" };

  // Отмечать можно только учеников и наставников (роль проверяем по базе, а не по форме)
  const people = [...new Set([...v.students, ...v.teachers])];
  const { data: profiles } = people.length
    ? await db.from("profiles").select("id, role").in("id", people)
    : { data: [] as { id: string; role: string }[] };
  const roleOf = new Map((profiles ?? []).map((p) => [p.id as string, p.role as string]));
  const students = v.students.filter((id) => roleOf.get(id) === "student");
  const teachers = v.teachers.filter((id) => roleOf.get(id) === "teacher");

  // Ученики: отмеченные — в эту группу (из другой — переносом), снятые — «Без группы»
  const { data: before } = await db.from("group_members").select("student_id").eq("group_id", v.id);
  const removed = (before ?? []).map((r) => r.student_id as string).filter((id) => !students.includes(id));
  if (removed.length) {
    const { error } = await db.from("group_members").delete().eq("group_id", v.id).in("student_id", removed);
    if (error) return FAILED;
  }
  if (students.length) {
    const now = new Date().toISOString();
    const { error } = await db
      .from("group_members")
      .upsert(students.map((student_id) => ({ student_id, group_id: v.id, added_at: now })), { onConflict: "student_id" });
    if (error) {
      console.error("[groups] ученики:", error.message);
      return FAILED;
    }
  }

  // Наставники: заменяем список целиком
  const { error: delError } = await db.from("group_teachers").delete().eq("group_id", v.id);
  if (delError) return FAILED;
  if (teachers.length) {
    const { error } = await db.from("group_teachers").insert(teachers.map((teacher_id) => ({ group_id: v.id, teacher_id })));
    if (error) {
      console.error("[groups] наставники:", error.message);
      return FAILED;
    }
  }

  await audit(auth.user, "group_members", { type: "group", id: v.id, label: group.name }, {
    students: students.length,
    teachers: teachers.length,
    removed: removed.length,
  });
  refresh();
  return {
    status: "ok",
    message: `Сохранено: ${students.length} ${plural(students.length, ["ученик", "ученика", "учеников"])}, ${teachers.length} ${plural(teachers.length, ["наставник", "наставника", "наставников"])}`,
  };
}

import "server-only";
import type { User } from "@supabase/supabase-js";
import type { Role } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { activeStudentIds } from "@/lib/cabinet/admin-queries";
import type { GroupOption } from "@/lib/cabinet/shared";

/**
 * Группы (миграция 20261224000001_groups.sql). Ученик — максимум в одной группе,
 * у группы может быть несколько наставников. null = «Без группы».
 * Видимость продублирована в RLS (staff_sees_group / staff_sees_student),
 * здесь — для запросов через service role и для форм.
 */

export type Group = { id: string; name: string };

/** Какие группы видит сотрудник: админ — все; наставник — свои, а без групп — «Без группы». */
export type GroupScope = { all: true } | { all: false; ids: (string | null)[] };

export const NO_GROUP_LABEL = "Без группы";

type Staff = { role: Role; user: Pick<User, "id"> };

/**
 * Все группы по алфавиту. null — миграция групп ещё не применена:
 * тогда не выбираем и не пишем group_id (страницы работают как до групп).
 */
export async function loadGroups(): Promise<Group[] | null> {
  const { data, error } = await createAdminClient().from("groups").select("id, name").order("name");
  if (error) return null;
  return (data ?? []) as Group[];
}

export async function groupScope(auth: Staff): Promise<GroupScope> {
  if (auth.role === "admin") return { all: true };
  const { data, error } = await createAdminClient().from("group_teachers").select("group_id").eq("teacher_id", auth.user.id);
  const ids = error ? [] : (data ?? []).map((r) => r.group_id as string);
  return { all: false, ids: ids.length ? ids : [null] };
}

export function scopeHas(scope: GroupScope, groupId: string | null) {
  return scope.all || scope.ids.includes(groupId);
}

/** Ученик → группа (только распределённые). */
export async function studentGroups(): Promise<Map<string, string>> {
  const { data, error } = await createAdminClient().from("group_members").select("student_id, group_id");
  if (error) return new Map();
  return new Map((data ?? []).map((r) => [r.student_id as string, r.group_id as string]));
}

/**
 * Ученики с оплаченным доступом, которых видит сотрудник.
 * group — только эта группа (null — «Без группы»); undefined — все видимые.
 */
export async function visibleStudentIds(auth: Staff, group?: string | null): Promise<string[]> {
  const [ids, scope, map] = await Promise.all([activeStudentIds(), groupScope(auth), studentGroups()]);
  return ids.filter((id) => {
    const g = map.get(id) ?? null;
    if (group !== undefined && g !== group) return false;
    return scopeHas(scope, g);
  });
}

/** Группы, в которые сотрудник может ставить занятия и задания (null — «Без группы»). */
export function pickableGroups(scope: GroupScope, groups: Group[]): GroupOption[] {
  const all: GroupOption[] = [{ id: null, name: NO_GROUP_LABEL }, ...groups];
  return all.filter((g) => scopeHas(scope, g.id));
}

/** Всё для страницы «Обучения»: группы, видимость и варианты для форм (пусто — миграции нет). */
export async function groupContext(auth: Staff) {
  const [groups, scope] = await Promise.all([loadGroups(), groupScope(auth)]);
  return { groups, scope, options: groups === null ? [] : pickableGroups(scope, groups) };
}

export function groupLabel(groups: Group[] | null, id: string | null | undefined) {
  if (!id) return NO_GROUP_LABEL;
  return groups?.find((g) => g.id === id)?.name ?? "Группа";
}

/**
 * Проверка группы из формы: существует и доступна сотруднику.
 * Возвращает значение для group_id или undefined, если миграции нет (поле не пишем).
 */
export async function checkGroup(auth: Staff, group: string | null): Promise<{ ok: true; value: string | null | undefined } | { ok: false }> {
  const groups = await loadGroups();
  if (groups === null) return { ok: true, value: undefined };
  if (group && !groups.some((g) => g.id === group)) return { ok: false };
  if (!scopeHas(await groupScope(auth), group)) return { ok: false };
  return { ok: true, value: group };
}

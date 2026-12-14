import "server-only";
import type { User } from "@supabase/supabase-js";
import { createAdminClient } from "@/lib/supabase/admin";

export const AUDIT_LABELS: Record<string, string> = {
  invite: "Пригласил пользователя",
  role_change: "Сменил роль",
  access_change: "Сменил доступ",
  block: "Заблокировал",
  unblock: "Разблокировал",
  delete_user: "Удалил аккаунт",
  update_profile: "Изменил данные профиля",
  notes: "Обновил заметки",
  send_link: "Отправил ссылку для входа",
  lead_status: "Изменил заявку",
  lead_delete: "Удалил заявку",
  lead_convert: "Создал аккаунт из заявки",
  lesson_save: "Сохранил занятие",
  lesson_delete: "Удалил занятие",
  lesson_template: "Создал расписание из шаблона",
  lesson_links: "Сменил ссылку будущих занятий",
  attendance_save: "Отметил посещаемость",
  report_create: "Создал отчёт для родителей",
  report_comment: "Изменил комментарий в отчёте",
  report_revoke: "Отозвал ссылку на отчёт",
  payment_plan: "Изменил тариф оплаты",
  payment_add: "Записал платёж",
  payment_delete: "Удалил платёж",
  assignment_save: "Сохранил задание",
  assignment_delete: "Удалил задание",
  submission_review: "Проверил домашку",
  essay_review: "Разобрал эссе",
  teacher_tracks: "Изменил направления наставника",
  mock_save: "Сохранил пробник",
  mock_delete: "Удалил пробник",
  mock_publish: "Изменил публикацию пробника",
  mock_practice: "Изменил доступ к тренировке",
  mock_question_save: "Сохранил вопрос пробника",
  mock_question_delete: "Удалил вопрос пробника",
  mock_question_import: "Импортировал вопросы в пробник",
  course_work_review: "Дал отклик на задание курса",
  group_save: "Сохранил группу",
  group_delete: "Удалил группу",
  group_members: "Изменил состав группы",
};

export type AuditTarget = "user" | "lead" | "lesson" | "assignment" | "submission" | "essay" | "mock" | "course_work" | "group";

/**
 * Запись в журнал действий админов. Пишется через service role;
 * ошибка записи не должна ломать само действие — только логируем.
 */
export async function audit(
  actor: User,
  action: keyof typeof AUDIT_LABELS,
  target: { type: AuditTarget; id: string; label?: string | null },
  details: Record<string, unknown> = {},
) {
  const { error } = await createAdminClient()
    .from("admin_audit_log")
    .insert({
      actor_id: actor.id,
      actor_email: actor.email ?? null,
      action,
      target_type: target.type,
      target_id: target.id,
      target_label: target.label?.slice(0, 200) ?? null,
      details,
    });
  if (error) console.error("[audit] не удалось записать:", error.message);
}

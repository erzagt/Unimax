"use server";

import type { SupabaseClient } from "@supabase/supabase-js";
import { refresh } from "next/cache";
import { fieldErrorsOf, type ActionState } from "@/lib/action-state";
import { audit } from "@/lib/admin/audit";
import { getAuth } from "@/lib/auth";
import { visibleStudentIds } from "@/lib/cabinet/groups";
import { newReportToken, REPORT_STAGE_LABELS } from "@/lib/cabinet/parent-report";
import { createAdminClient } from "@/lib/supabase/admin";
import { idSchema, reportCommentSchema, reportCreateSchema } from "@/lib/validation/cabinet";

const NO_ACCESS: ActionState = { status: "error", message: "Нет доступа" };
const FAILED: ActionState = { status: "error", message: "Не удалось сохранить" };

/** Отчёты создают админ и наставник (учитель) — любого направления. */
async function requireStaff() {
  const auth = await getAuth("teacher");
  return auth.status === "ok" ? auth : null;
}

export async function createReport(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const auth = await requireStaff();
  if (!auth) return NO_ACCESS;
  const parsed = reportCreateSchema.safeParse({
    studentId: fd.get("studentId"),
    stage: fd.get("stage"),
    comment: fd.get("comment") ?? "",
  });
  if (!parsed.success) return { status: "error", message: "Проверьте поля", fieldErrors: fieldErrorsOf(parsed.error.issues) };
  const v = parsed.data;
  if (!(await visibleStudentIds(auth)).includes(v.studentId)) {
    return { status: "error", message: "Ученик не из ваших групп или без оплаченного доступа" };
  }

  const { data, error } = await createAdminClient()
    .from("parent_reports")
    .insert({ student_id: v.studentId, token: newReportToken(), stage: v.stage, comment: v.comment, created_by: auth.user.id })
    .select("id")
    .single();
  if (error || !data) {
    console.error("[reports] создание:", error?.message);
    return FAILED;
  }
  await audit(auth.user, "report_create", { type: "user", id: v.studentId, label: REPORT_STAGE_LABELS[v.stage] });
  refresh();
  return { status: "ok", message: "Отчёт создан — скопируйте ссылку ниже и отправьте родителю" };
}

/** Отчёт виден наставнику под RLS только по ученикам его групп. */
async function canSee(auth: { supabase: SupabaseClient }, id: string) {
  const { data } = await auth.supabase.from("parent_reports").select("id").eq("id", id).maybeSingle();
  return Boolean(data);
}

export async function saveReportComment(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const auth = await requireStaff();
  if (!auth) return NO_ACCESS;
  const parsed = reportCommentSchema.safeParse({ id: fd.get("id"), comment: fd.get("comment") ?? "" });
  if (!parsed.success) return { status: "error", message: "Проверьте поля", fieldErrors: fieldErrorsOf(parsed.error.issues) };
  if (!(await canSee(auth, parsed.data.id))) return NO_ACCESS;
  const { data, error } = await createAdminClient()
    .from("parent_reports")
    .update({ comment: parsed.data.comment })
    .eq("id", parsed.data.id)
    .is("revoked_at", null)
    .select("student_id")
    .maybeSingle();
  if (error || !data) return FAILED;
  await audit(auth.user, "report_comment", { type: "user", id: data.student_id as string });
  refresh();
  return { status: "ok", message: "Сохранено" };
}

export async function revokeReport(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const auth = await requireStaff();
  if (!auth) return NO_ACCESS;
  const parsed = idSchema.safeParse({ id: fd.get("id") });
  if (!parsed.success) return FAILED;
  if (!(await canSee(auth, parsed.data.id))) return NO_ACCESS;
  const { data, error } = await createAdminClient()
    .from("parent_reports")
    .update({ revoked_at: new Date().toISOString() })
    .eq("id", parsed.data.id)
    .is("revoked_at", null)
    .select("student_id")
    .maybeSingle();
  if (error || !data) return FAILED;
  await audit(auth.user, "report_revoke", { type: "user", id: data.student_id as string });
  refresh();
  return { status: "ok", message: "Ссылка отозвана — отчёт больше не открывается" };
}

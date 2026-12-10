"use server";

import { refresh } from "next/cache";
import { fieldErrorsOf, type ActionState } from "@/lib/action-state";
import { audit } from "@/lib/admin/audit";
import { getAuth } from "@/lib/auth";
import { money } from "@/lib/payments";
import { createAdminClient } from "@/lib/supabase/admin";
import { idSchema } from "@/lib/validation/cabinet";
import { paymentSchema, planSchema } from "@/lib/validation/payments";

const NO_ACCESS: ActionState = { status: "error", message: "Нет доступа" };
const FAILED: ActionState = { status: "error", message: "Не удалось сохранить" };

/** Оплаты видит и меняет только админ. */
async function requireAdmin() {
  const auth = await getAuth("admin");
  return auth.status === "ok" ? auth : null;
}

export async function savePlan(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth) return NO_ACCESS;
  const parsed = planSchema.safeParse({
    studentId: fd.get("studentId"),
    total: fd.get("total") ?? "",
    installments: fd.get("installments"),
    firstDue: fd.get("firstDue") ?? "",
    note: fd.get("note") ?? "",
  });
  if (!parsed.success) return { status: "error", message: "Проверьте поля", fieldErrors: fieldErrorsOf(parsed.error.issues) };
  const v = parsed.data;
  const { error } = await createAdminClient()
    .from("payment_plans")
    .upsert(
      { student_id: v.studentId, total: v.total, installments: v.installments, first_due: v.firstDue, note: v.note, updated_at: new Date().toISOString() },
      { onConflict: "student_id" },
    );
  if (error) {
    console.error("[payments] тариф:", error.message);
    return FAILED;
  }
  await audit(auth.user, "payment_plan", { type: "user", id: v.studentId, label: `${money(v.total)} × ${v.installments}` });
  refresh();
  return { status: "ok", message: "Тариф сохранён" };
}

export async function addPayment(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth) return NO_ACCESS;
  const parsed = paymentSchema.safeParse({
    studentId: fd.get("studentId"),
    amount: fd.get("amount") ?? "",
    paidOn: fd.get("paidOn") ?? "",
    method: fd.get("method"),
    note: fd.get("note") ?? "",
  });
  if (!parsed.success) return { status: "error", message: "Проверьте поля", fieldErrors: fieldErrorsOf(parsed.error.issues) };
  const v = parsed.data;
  const { error } = await createAdminClient()
    .from("payments")
    .insert({ student_id: v.studentId, amount: v.amount, paid_on: v.paidOn, method: v.method, note: v.note, created_by: auth.user.id });
  if (error) {
    console.error("[payments] платёж:", error.message);
    return FAILED;
  }
  await audit(auth.user, "payment_add", { type: "user", id: v.studentId, label: money(v.amount) }, { paid_on: v.paidOn, method: v.method });
  refresh();
  return { status: "ok", message: `Платёж ${money(v.amount)} записан` };
}

export async function deletePayment(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const auth = await requireAdmin();
  if (!auth) return NO_ACCESS;
  const parsed = idSchema.safeParse({ id: fd.get("id") });
  if (!parsed.success) return FAILED;
  const { data, error } = await createAdminClient().from("payments").delete().eq("id", parsed.data.id).select("student_id, amount").maybeSingle();
  if (error || !data) return FAILED;
  await audit(auth.user, "payment_delete", { type: "user", id: data.student_id as string, label: money(data.amount as number) });
  refresh();
  return { status: "ok", message: "Платёж удалён" };
}

import { Badge } from "@/components/ui";
import { ActionForm } from "@/components/admin/ActionForm";
import { AddPaymentForm, PlanForm } from "@/components/admin/PaymentForms";
import { deletePayment } from "@/app/admin/payments/actions";
import { dayKey, formatDateOnly } from "@/lib/cabinet/shared";
import {
  DEFAULT_FIRST_DUE,
  INSTALLMENTS,
  METHOD_LABELS,
  money,
  PAYMENT_COLUMNS,
  paymentState,
  PLAN_COLUMNS,
  PRICE,
  schedule,
  type Payment,
  type PaymentPlan,
  type PaymentState,
} from "@/lib/payments";
import { createAdminClient } from "@/lib/supabase/admin";
import { cn } from "@/lib/utils";

export function PaymentStatus({ state }: { state: PaymentState | null }) {
  if (!state) return <Badge tone="outline">Тариф не назначен</Badge>;
  if (state.status === "paid") return <Badge tone="neutral">Оплачено полностью</Badge>;
  if (state.status === "overdue") return <Badge tone="dark">Долг {money(state.overdue)}</Badge>;
  return <Badge tone="outline">В срок</Badge>;
}

/** Блок «Оплата» в карточке ученика (только админ — вызывать после getAuth("admin")). */
export async function PaymentSection({ studentId }: { studentId: string }) {
  const db = createAdminClient();
  const [{ data: planRow, error }, { data: payRows }] = await Promise.all([
    db.from("payment_plans").select(PLAN_COLUMNS).eq("student_id", studentId).maybeSingle(),
    db.from("payments").select(PAYMENT_COLUMNS).eq("student_id", studentId).order("paid_on", { ascending: true }),
  ]);
  if (error && /does not exist|schema cache/i.test(error.message)) {
    return (
      <p className="text-sm text-muted">
        Сначала выполните в Supabase миграцию <code>20261222000001_payments.sql</code>.
      </p>
    );
  }
  const plan = (planRow ?? null) as PaymentPlan | null;
  const payments = (payRows ?? []) as Payment[];
  const today = dayKey(new Date());
  const state = plan ? paymentState(plan, payments, today) : null;
  const paid = state?.paid ?? payments.reduce((a, p) => a + p.amount, 0);
  // Каждый платёж графика с накопленной суммой: покрыт ли он уже внесёнными деньгами
  const steps = plan
    ? schedule(plan).map((s, i, all) => ({ ...s, upTo: all.slice(0, i + 1).reduce((a, x) => a + x.amount, 0) }))
    : [];

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <PaymentStatus state={state} />
        {state && (
          <span className="text-sm text-muted">
            Оплачено {money(state.paid)} из {money(state.total)}
            {state.next && ` · следующий: ${money(state.next.amount)} до ${formatDateOnly(state.next.due)}`}
          </span>
        )}
      </div>

      {steps.length > 0 && (
        <ol className="grid gap-1.5 text-sm">
          {steps.map((s, i) => {
            const covered = paid >= s.upTo;
            const late = !covered && s.due < today;
            return (
              <li key={s.due} className="flex flex-wrap items-center justify-between gap-2 border-b border-line py-2 last:border-0">
                <span className="text-ink">
                  Платёж {i + 1}: {money(s.amount)} <span className="text-muted">до {formatDateOnly(s.due)}</span>
                </span>
                <span className={cn("text-xs", covered ? "text-muted" : late ? "font-medium text-danger" : "text-muted")}>
                  {covered ? "оплачен" : late ? "просрочен" : "ожидается"}
                </span>
              </li>
            );
          })}
        </ol>
      )}

      <PlanForm studentId={studentId} plan={plan} price={PRICE} installments={INSTALLMENTS} firstDue={DEFAULT_FIRST_DUE} />

      <div className="grid gap-4 border-t border-line pt-6">
        <h3 className="font-medium text-ink">Платежи</h3>
        {payments.length === 0 ? (
          <p className="text-sm text-muted">Платежей пока нет.</p>
        ) : (
          <ul className="grid gap-2">
            {payments.map((p) => (
              <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 rounded-tile border border-line px-4 py-3 text-sm">
                <span className="min-w-0">
                  <span className="font-medium text-ink">{money(p.amount)}</span>
                  <span className="text-muted">
                    {" "}
                    · {formatDateOnly(p.paid_on)} · {METHOD_LABELS[p.method]}
                    {p.note && ` · ${p.note}`}
                  </span>
                </span>
                <ActionForm action={deletePayment} fields={{ id: p.id }} label="Удалить" variant="ghost" confirmText={`Удалить платёж ${money(p.amount)}?`} />
              </li>
            ))}
          </ul>
        )}
        <AddPaymentForm studentId={studentId} amount={state?.next?.amount ?? 0} today={today} />
      </div>
    </div>
  );
}

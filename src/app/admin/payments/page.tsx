import type { Metadata } from "next";
import Link from "next/link";
import { Card, Container, Heading } from "@/components/ui";
import { AdminFrame } from "@/components/admin/AdminFrame";
import { PaymentStatus } from "@/components/admin/PaymentSection";
import { activeStudentIds, profileNames } from "@/lib/cabinet/admin-queries";
import { dayKey, formatDateOnly } from "@/lib/cabinet/shared";
import { money, PAYMENT_COLUMNS, paymentState, PLAN_COLUMNS, type Payment, type PaymentPlan } from "@/lib/payments";
import { createAdminClient } from "@/lib/supabase/admin";

export const metadata: Metadata = {
  title: "Оплаты — админка UniMax",
  robots: { index: false, follow: false },
};

export default function PaymentsPage() {
  return <AdminFrame active="payments" next="/admin/payments" render={() => <Payments />} />;
}

async function Payments() {
  const db = createAdminClient();
  const [studentIds, { data: planRows, error }, { data: payRows }] = await Promise.all([
    activeStudentIds(),
    db.from("payment_plans").select(PLAN_COLUMNS),
    db.from("payments").select(PAYMENT_COLUMNS),
  ]);
  const plans = (planRows ?? []) as PaymentPlan[];
  const payments = (payRows ?? []) as Payment[];
  const ids = [...new Set([...studentIds, ...plans.map((p) => p.student_id)])];
  const names = await profileNames(ids);
  const today = dayKey(new Date());

  const rows = ids
    .map((id) => {
      const plan = plans.find((p) => p.student_id === id) ?? null;
      const own = payments.filter((p) => p.student_id === id);
      const state = plan ? paymentState(plan, own, today) : null;
      return { id, name: names.get(id) ?? "Ученик", plan, state, paid: own.reduce((a, p) => a + p.amount, 0) };
    })
    .sort((a, b) => (b.state?.overdue ?? 0) - (a.state?.overdue ?? 0) || Number(!!a.plan) - Number(!!b.plan) || a.name.localeCompare(b.name, "ru"));

  const received = payments.reduce((a, p) => a + p.amount, 0);
  const expected = plans.reduce((a, p) => a + p.total, 0);
  const overdue = rows.reduce((a, r) => a + (r.state?.overdue ?? 0), 0);
  const debtors = rows.filter((r) => r.state?.status === "overdue").length;

  return (
    <Container className="py-8 sm:py-10">
      <Heading as="h1" title="Оплаты" className="text-4xl sm:text-5xl" />
      <p className="mt-3 max-w-2xl text-sm text-muted">
        Тариф и платежи записываются в карточке ученика. Здесь — сводка: кто оплатил, у кого платёж скоро и у кого просрочка.
      </p>

      {error && /does not exist|schema cache/i.test(error.message) ? (
        <Card padding="md" className="mt-8 text-sm text-muted">
          Сначала выполните в Supabase миграцию <code>20261222000001_payments.sql</code>.
        </Card>
      ) : (
        <>
          <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Stat label="Получено" value={money(received)} />
            <Stat label="По тарифам всего" value={money(expected)} />
            <Stat label="Просрочено" value={money(overdue)} danger={overdue > 0} />
            <Stat label="Должников" value={String(debtors)} danger={debtors > 0} />
          </div>

          {rows.length === 0 ? (
            <Card padding="md" className="mt-8 text-sm text-muted">
              Учеников с оплаченным доступом пока нет.
            </Card>
          ) : (
            <div className="mt-8 overflow-x-auto rounded-card border border-line/70 bg-surface shadow-soft">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="border-b border-line text-left text-xs text-muted">
                    <th scope="col" className="px-4 py-3 font-medium">Ученик</th>
                    <th scope="col" className="px-4 py-3 font-medium">Статус</th>
                    <th scope="col" className="px-4 py-3 text-right font-medium">Оплачено</th>
                    <th scope="col" className="px-4 py-3 font-medium">Следующий платёж</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.id} className="border-b border-line last:border-0">
                      <td className="px-4 py-3">
                        <Link href={`/admin/users/${r.id}`} className="font-medium text-ink underline-offset-4 hover:underline">
                          {r.name}
                        </Link>
                      </td>
                      <td className="px-4 py-3">
                        <PaymentStatus state={r.state} />
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums whitespace-nowrap">
                        {money(r.paid)}
                        {r.plan && <span className="text-muted"> из {money(r.plan.total)}</span>}
                      </td>
                      <td className="px-4 py-3 text-muted">
                        {r.state?.next ? `${money(r.state.next.amount)} до ${formatDateOnly(r.state.next.due)}` : r.plan ? "—" : "назначьте тариф в карточке"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </Container>
  );
}

function Stat({ label, value, danger }: { label: string; value: string; danger?: boolean }) {
  return (
    <Card padding="sm">
      <p className="text-sm text-muted">{label}</p>
      <p className={`mt-1 font-serif text-2xl tabular-nums lining-nums ${danger ? "text-danger" : "text-ink"}`}>{value}</p>
    </Card>
  );
}

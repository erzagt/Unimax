"use client";

import { Loader2 } from "lucide-react";
import { Button, Input, Select } from "@/components/ui";
import { ActionStatus } from "@/components/admin/ActionForm";
import { useFormAction } from "@/components/cabinet/useFormAction";
import { addPayment, savePlan } from "@/app/admin/payments/actions";
import { METHOD_LABELS, PAYMENT_METHODS, type PaymentPlan } from "@/lib/payments";

const spinner = <Loader2 className="size-4 animate-spin" aria-hidden="true" />;

export function PlanForm({
  studentId,
  plan,
  price,
  installments,
  firstDue,
}: {
  studentId: string;
  plan: PaymentPlan | null;
  price: number;
  installments: number;
  firstDue: string;
}) {
  const { state, pending, errors, form } = useFormAction(savePlan);
  return (
    <form {...form} className="grid gap-4 sm:grid-cols-3">
      <input type="hidden" name="studentId" value={studentId} />
      <Input
        name="total"
        id={`plan-total-${studentId}`}
        label="Сумма за курс, ₸"
        inputMode="numeric"
        defaultValue={String(plan?.total ?? price)}
        error={errors.total}
        hint="Со скидкой — укажите итоговую сумму"
      />
      <Select
        name="installments"
        id={`plan-inst-${studentId}`}
        label="Как платит"
        defaultValue={String(plan?.installments ?? installments)}
        options={[
          { value: "1", label: "Целиком" },
          { value: String(installments), label: `${installments} платежа раз в месяц` },
          ...(plan && plan.installments !== 1 && plan.installments !== installments
            ? [{ value: String(plan.installments), label: `${plan.installments} платежей` }]
            : []),
        ]}
        error={errors.installments}
      />
      <Input
        name="firstDue"
        id={`plan-first-${studentId}`}
        label="Первый платёж до"
        type="date"
        defaultValue={plan?.first_due ?? firstDue}
        error={errors.firstDue}
      />
      <Input
        name="note"
        id={`plan-note-${studentId}`}
        label="Заметка"
        optional
        maxLength={500}
        defaultValue={plan?.note ?? ""}
        placeholder="Скидка за брата, оплата от родителя и т. п."
        error={errors.note}
        wrapperClassName="sm:col-span-3"
      />
      <div className="flex flex-wrap items-center gap-3 sm:col-span-3">
        <Button type="submit" variant="secondary" disabled={pending} iconLeft={pending ? spinner : undefined}>
          {plan ? "Сохранить тариф" : "Назначить тариф"}
        </Button>
        <ActionStatus state={state} pending={pending} />
      </div>
    </form>
  );
}

export function AddPaymentForm({ studentId, amount, today }: { studentId: string; amount: number; today: string }) {
  const { state, pending, errors, form } = useFormAction(addPayment, { resetOnOk: true });
  return (
    <form {...form} className="grid gap-4 sm:grid-cols-3">
      <input type="hidden" name="studentId" value={studentId} />
      <Input name="amount" id={`pay-amount-${studentId}`} label="Сумма, ₸" inputMode="numeric" defaultValue={amount ? String(amount) : ""} error={errors.amount} />
      <Input name="paidOn" id={`pay-date-${studentId}`} label="Дата" type="date" defaultValue={today} error={errors.paidOn} />
      <Select
        name="method"
        id={`pay-method-${studentId}`}
        label="Способ"
        defaultValue="kaspi"
        options={PAYMENT_METHODS.map((m) => ({ value: m, label: METHOD_LABELS[m] }))}
        error={errors.method}
      />
      <Input
        name="note"
        id={`pay-note-${studentId}`}
        label="Комментарий"
        optional
        maxLength={300}
        placeholder="Номер чека, кто платил"
        error={errors.note}
        wrapperClassName="sm:col-span-3"
      />
      <div className="flex flex-wrap items-center gap-3 sm:col-span-3">
        <Button type="submit" disabled={pending} iconLeft={pending ? spinner : undefined}>
          Записать платёж
        </Button>
        <ActionStatus state={state} pending={pending} />
      </div>
    </form>
  );
}

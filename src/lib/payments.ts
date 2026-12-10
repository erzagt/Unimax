/**
 * Учёт оплат буткэмпа: график платежей по тарифу и состояние «оплачено / в срок / просрочено».
 * Модуль без секретов — используется и на сервере, и в формах админки.
 */
import { bootcamp } from "@content/bootcamp";

export const PRICE = bootcamp.price.amount;
/** Рассрочка буткэмпа: 3 платежа раз в месяц. */
export const INSTALLMENTS = 3;
/** Первый платёж по умолчанию — день старта буткэмпа. */
export const DEFAULT_FIRST_DUE = "2027-01-01";

export const PAYMENT_METHODS = ["kaspi", "transfer", "cash", "other"] as const;
export type PaymentMethod = (typeof PAYMENT_METHODS)[number];
export const METHOD_LABELS: Record<PaymentMethod, string> = {
  kaspi: "Kaspi",
  transfer: "Перевод",
  cash: "Наличные",
  other: "Другое",
};

export type PaymentPlan = { student_id: string; total: number; installments: number; first_due: string; note: string | null };
export type Payment = { id: string; student_id: string; amount: number; paid_on: string; method: PaymentMethod; note: string | null; created_at: string };

export const PLAN_COLUMNS = "student_id, total, installments, first_due, note";
export const PAYMENT_COLUMNS = "id, student_id, amount, paid_on, method, note, created_at";

/** «120 000 ₸» */
export const money = (n: number) => `${new Intl.NumberFormat("ru-RU").format(n)}\u00a0₸`;

/** «2027-01-01» + n месяцев. */
function addMonths(date: string, n: number) {
  const [y, m, d] = date.split("-").map(Number);
  const first = new Date(Date.UTC(y, m - 1 + n, 1));
  // 31 января + месяц = 28 (29) февраля, а не 3 марта
  const last = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  first.setUTCDate(Math.min(d, last));
  return first.toISOString().slice(0, 10);
}

/** График: n равных платежей раз в месяц, остаток от деления — в последний. */
export function schedule(plan: Pick<PaymentPlan, "total" | "installments" | "first_due">) {
  const base = Math.floor(plan.total / plan.installments);
  return Array.from({ length: plan.installments }, (_, i) => ({
    due: addMonths(plan.first_due, i),
    amount: i === plan.installments - 1 ? plan.total - base * (plan.installments - 1) : base,
  }));
}

export type PaymentState = {
  paid: number;
  total: number;
  /** Ближайший неоплаченный платёж (с учётом уже внесённого). */
  next: { due: string; amount: number } | null;
  /** Сколько должно было прийти к сегодняшнему дню, но не пришло. */
  overdue: number;
  status: "paid" | "ok" | "overdue";
};

/** Состояние оплаты на день `today` («2027-01-15», по Казахстану). */
export function paymentState(plan: PaymentPlan, payments: Pick<Payment, "amount">[], today: string): PaymentState {
  const paid = payments.reduce((a, p) => a + p.amount, 0);
  if (paid >= plan.total) return { paid, total: plan.total, next: null, overdue: 0, status: "paid" };
  let cumulative = 0;
  let next: PaymentState["next"] = null;
  let dueByToday = 0;
  for (const s of schedule(plan)) {
    cumulative += s.amount;
    if (s.due <= today) dueByToday = cumulative;
    if (!next && cumulative > paid) next = { due: s.due, amount: cumulative - paid > s.amount ? s.amount : cumulative - paid };
  }
  const overdue = Math.max(0, dueByToday - paid);
  return { paid, total: plan.total, next, overdue, status: overdue > 0 ? "overdue" : "ok" };
}

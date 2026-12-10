import { z } from "zod";
import { PAYMENT_METHODS } from "@/lib/payments";

const date = (msg: string) => z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/, msg);
const optional = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Не больше ${max} символов`)
    .transform((v) => v || null);
const tenge = (msg: string) =>
  z
    .string()
    .trim()
    .transform((v, ctx) => {
      const n = Number(v.replace(/[\s\u00a0₸]/g, ""));
      if (!Number.isInteger(n) || n < 1 || n > 100_000_000) {
        ctx.addIssue({ code: "custom", message: msg });
        return z.NEVER;
      }
      return n;
    });

/** Тариф ученика: сумма за курс, сколько платежей, дата первого. */
export const planSchema = z.object({
  studentId: z.uuid(),
  total: tenge("Укажите сумму в тенге"),
  installments: z.coerce.number().int().min(1).max(12, "Не больше 12 платежей"),
  firstDue: date("Укажите дату первого платежа"),
  note: optional(500),
});

export const paymentSchema = z.object({
  studentId: z.uuid(),
  amount: tenge("Укажите сумму в тенге"),
  paidOn: date("Укажите дату платежа"),
  method: z.enum(PAYMENT_METHODS),
  note: optional(300),
});

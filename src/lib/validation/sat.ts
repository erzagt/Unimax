import { z } from "zod";
import { gradeOptions } from "@content/lead-form";
import { parseContact } from "./bootcamp";

const gradeValues = gradeOptions.map((o) => o.value) as [string, ...string[]];

/** Ответ: буква A–D или вписанное число (до 6 символов: цифры, точка, запятая, дробь, минус). */
const answerValue = z.string().regex(/^(?:[ABCD]|-?[0-9.,/]{1,5})$/);

/** Ответы: { "rw1-01": "A", "m1-02": "148", … }. Неизвестные id отбрасываются при проверке. */
export const satAnswersSchema = z
  .record(z.string().regex(/^[a-z0-9-]{1,20}$/), answerValue)
  .refine((v) => Object.keys(v).length <= 100, "Слишком много ответов");

export const satSubmitSchema = z.object({
  mode: z.enum(["full", "rw", "math"]),
  answers: satAnswersSchema,
  durationSec: z.number().int().min(0).max(86400),
});

/** Контакт, чтобы открыть разбор. Общая схема для формы (UX) и сервера. */
export const satUnlockSchema = z.object({
  name: z.string().trim().min(2, "Укажи имя").max(80, "Слишком длинное имя"),
  grade: z.enum(gradeValues, { error: "Выбери класс" }),
  contact: z
    .string()
    .max(100)
    .transform((v, ctx) => {
      const c = parseContact(v);
      if (!c) {
        ctx.addIssue({ code: "custom", message: "Укажи телефон (+7…) или Telegram (@username)" });
        return z.NEVER;
      }
      return c;
    }),
  pdConsent: z.literal(true, { error: "Нужно согласие на обработку персональных данных" }),
  parentConsent: z.literal(true, { error: "Нужно подтверждение согласия родителя" }),
});

export type SatUnlockInput = z.input<typeof satUnlockSchema>;
export type SatUnlock = z.output<typeof satUnlockSchema>;

export const satUnlockRequestSchema = satUnlockSchema.extend({
  attemptId: z.uuid(),
  website: z.string().max(200).optional().default(""),
});

/** Пробник из банка: id вопросов — uuid. */
export const mockSubmitSchema = z.object({
  mockId: z.uuid(),
  assignmentId: z.uuid().nullable(),
  mode: z.enum(["full", "rw", "math"]),
  answers: z
    .record(z.uuid(), answerValue)
    .refine((v) => Object.keys(v).length <= 120, "Слишком много ответов"),
  durationSec: z.number().int().min(0).max(86400),
});

/** Конец модуля 1 адаптивного раздела: ответы модуля 1 → вопросы модуля 2. */
export const mockModuleSchema = z.object({
  mockId: z.uuid(),
  assignmentId: z.uuid().nullable(),
  mode: z.enum(["full", "rw", "math"]),
  section: z.enum(["rw", "math"]),
  answers: z
    .record(z.uuid(), answerValue)
    .refine((v) => Object.keys(v).length <= 120, "Слишком много ответов"),
});

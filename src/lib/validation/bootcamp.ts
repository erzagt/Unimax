import { z } from "zod";
import { bootcamp } from "@content/bootcamp";
import { normalizePhone } from "./lead";

const gradeValues = bootcamp.apply.grades.map((g) => g.value) as [string, ...string[]];
const countryValues = bootcamp.apply.countries.map((c) => c.value) as [string, ...string[]];

export type Contact = { phone: string | null; telegram: string | null };

/**
 * Разбирает поле «Телефон или Telegram».
 * @username, t.me/username, username → telegram; цифры → телефон.
 */
export function parseContact(raw: string): Contact | null {
  const v = raw.trim();
  if (!v) return null;
  const tg = v
    .replace(/^https?:\/\//i, "")
    .replace(/^(www\.)?(t\.me|telegram\.me)\//i, "")
    .replace(/^@/, "");
  if (/[a-z_]/i.test(tg)) {
    return /^[A-Za-z0-9_]{5,32}$/.test(tg) ? { phone: null, telegram: tg } : null;
  }
  const phone = normalizePhone(v);
  return phone.length >= 10 && phone.length <= 15 ? { phone, telegram: null } : null;
}

/** Заявка на буткэмп — общая для формы (UX) и сервера. */
export const bootcampLeadSchema = z.object({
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
  country: z.enum(countryValues, { error: "Выбери страну" }),
  pdConsent: z.literal(true, { error: "Нужно согласие на обработку персональных данных" }),
  parentConsent: z.literal(true, { error: "Нужно подтверждение согласия родителя" }),
});

export type BootcampLeadInput = z.input<typeof bootcampLeadSchema>;
export type BootcampLead = z.output<typeof bootcampLeadSchema>;

/** Тело запроса POST /api/leads для буткэмпа. */
export const bootcampRequestSchema = bootcampLeadSchema.extend({
  source: z.literal("bootcamp"),
  website: z.string().max(200).optional().default(""),
});

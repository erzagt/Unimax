import { z } from "zod";
import { gradeOptions } from "@content/lead-form";

const gradeValues = gradeOptions.map((o) => o.value) as [string, ...string[]];

export const emailField = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email("Введите корректный email").max(254, "Слишком длинный email"));

/** Новый пароль: от 8 символов (лимит bcrypt в Supabase — 72 байта). */
export const passwordField = z
  .string()
  .min(8, "Пароль — минимум 8 символов")
  .max(72, "Пароль — не длиннее 72 символов")
  .refine((v) => /[A-Za-zА-Яа-яЁё]/.test(v) && /\d/.test(v), "Добавьте в пароль хотя бы одну букву и одну цифру");

/** Вход по коду: только email. */
export const loginSchema = z.object({
  email: emailField,
});

/** Вход по паролю. */
export const passwordLoginSchema = z.object({
  email: emailField,
  password: z.string().min(1, "Введите пароль").max(72, "Пароль — не длиннее 72 символов"),
});

/** Смена пароля в аккаунте. */
export const setPasswordSchema = z
  .object({ password: passwordField, confirm: z.string() })
  .refine((v) => v.password === v.confirm, { message: "Пароли не совпадают", path: ["confirm"] });

/** Регистрация ученика. */
export const registerSchema = z.object({
  email: emailField,
  fullName: z.string().trim().min(2, "Укажите имя и фамилию ученика").max(80, "Слишком длинное имя"),
  grade: z.enum(gradeValues, { error: "Выберите класс" }),
  password: passwordField,
  consent: z.literal(true, { error: "Нужно согласие родителя или законного представителя" }),
});

/** Код из письма (Supabase: 6 цифр по умолчанию, допускаем до 8). */
export const codeSchema = z.object({
  email: emailField,
  token: z
    .string()
    .transform((v) => v.replace(/\s/g, ""))
    .pipe(z.string().regex(/^\d{6,8}$/, "Код — это 6 цифр из письма")),
});

export type RegisterInput = z.input<typeof registerSchema>;

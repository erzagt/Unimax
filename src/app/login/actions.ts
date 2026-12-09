"use server";

import { redirect } from "next/navigation";
import type { EmailOtpType, SupabaseClient } from "@supabase/supabase-js";
import { homeFor, safeNext, type Role } from "@/lib/auth";
import { clientIp, hashKey, rateLimit } from "@/lib/rate-limit";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import {
  codeSchema,
  loginSchema,
  passwordField,
  passwordLoginSchema,
  registerSchema,
  setPasswordSchema,
} from "@/lib/validation/auth";

export type AuthResult =
  | { ok: true }
  | { ok: false; error: string; fieldErrors?: Record<string, string>; notFound?: boolean };

function fieldErrorsOf(issues: { path: PropertyKey[]; message: string }[]) {
  const out: Record<string, string> = {};
  for (const i of issues) out[String(i.path[0] ?? "form")] ??= i.message;
  return out;
}

async function limited(kind: string, email: string, perEmail: number) {
  const ip = await clientIp();
  const [ipOk, emailOk] = await Promise.all([
    rateLimit(`${kind}:ip:${hashKey(ip)}`, 20, 15 * 60),
    rateLimit(`${kind}:email:${hashKey(email)}`, perEmail, 15 * 60),
  ]);
  return !ipOk || !emailOk;
}

const notConfigured: AuthResult = { ok: false, error: "Вход пока не настроен." };

/** Отправить код (и ссылку) на почту — для входа существующего пользователя. */
export async function requestLoginCode(input: { email: string }): Promise<AuthResult> {
  if (!isSupabaseConfigured()) return notConfigured;
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Проверьте email", fieldErrors: fieldErrorsOf(parsed.error.issues) };
  const { email } = parsed.data;

  if (await limited("otp", email, 5)) {
    return { ok: false, error: "Слишком много попыток. Подождите 15 минут." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithOtp({ email, options: { shouldCreateUser: false } });
  if (error) {
    // Пользователя нет, а создавать новых при входе нельзя
    if (error.code === "otp_disabled" || error.status === 422 || /signups? not allowed/i.test(error.message)) {
      return { ok: false, notFound: true, error: "Аккаунт с этим email не найден." };
    }
    if (error.status === 429) return { ok: false, error: "Письмо уже отправлено. Подождите минуту и попробуйте снова." };
    console.error("[auth] signInWithOtp:", error.status, error.message);
    return { ok: false, error: "Не удалось отправить письмо. Попробуйте позже." };
  }
  return { ok: true };
}

/** Регистрация ученика: создаёт аккаунт и отправляет код. */
export async function requestRegisterCode(input: {
  email: string;
  fullName: string;
  grade: string;
  password: string;
  consent: boolean;
}): Promise<AuthResult> {
  if (!isSupabaseConfigured()) return notConfigured;
  const parsed = registerSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Проверьте поля формы", fieldErrors: fieldErrorsOf(parsed.error.issues) };
  }
  const { email, fullName, grade } = parsed.data;

  if (await limited("otp", email, 5)) {
    return { ok: false, error: "Слишком много попыток. Подождите 15 минут." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithOtp({
    email,
    // Метаданные читает триггер handle_new_user (роль всегда student)
    options: { shouldCreateUser: true, data: { full_name: fullName, grade, consent: true } },
  });
  if (error) {
    if (error.status === 429) return { ok: false, error: "Письмо уже отправлено. Подождите минуту и попробуйте снова." };
    console.error("[auth] signUp otp:", error.status, error.message);
    return { ok: false, error: "Не удалось отправить письмо. Попробуйте позже." };
  }
  return { ok: true };
}

async function destination(supabase: SupabaseClient, next: string | null | undefined) {
  const wanted = safeNext(next);
  if (wanted) return wanted;
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return "/login";
  const { data } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
  return homeFor((data?.role ?? "student") as Role);
}

/** Проверить код из письма и войти. При регистрации сразу сохраняем пароль, который ученик придумал на первом шаге. */
export async function verifyLoginCode(input: {
  email: string;
  token: string;
  next?: string;
  password?: string;
}): Promise<AuthResult> {
  if (!isSupabaseConfigured()) return notConfigured;
  const parsed = codeSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Неверный код" };
  const { email, token } = parsed.data;

  if (await limited("verify", email, 10)) {
    return { ok: false, error: "Слишком много попыток. Запросите новый код через 15 минут." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.verifyOtp({ email, token, type: "email" });
  if (error) {
    return { ok: false, error: "Код неверный или устарел. Проверьте письмо или запросите новый код." };
  }
  if (input.password) {
    const pwd = passwordField.safeParse(input.password);
    const { error: pwdError } = pwd.success ? await supabase.auth.updateUser({ password: pwd.data }) : { error: true };
    // Вход уже выполнен — если пароль не сохранился, отправляем задать его заново
    if (pwdError) redirect("/account/password?retry=1");
  }
  redirect(await destination(supabase, input.next));
}

/** Вход по email и паролю. */
export async function signInWithPassword(input: { email: string; password: string; next?: string }): Promise<AuthResult> {
  if (!isSupabaseConfigured()) return notConfigured;
  const parsed = passwordLoginSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Проверьте поля", fieldErrors: fieldErrorsOf(parsed.error.issues) };
  const { email, password } = parsed.data;

  if (await limited("pwd", email, 10)) {
    return { ok: false, error: "Слишком много попыток. Подождите 15 минут или войдите по коду из письма." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    if (error.code === "email_not_confirmed") {
      return { ok: false, error: "Email ещё не подтверждён. Войдите по коду из письма." };
    }
    if (error.status === 429) return { ok: false, error: "Слишком много попыток. Подождите немного." };
    if (error.status && error.status >= 500) {
      console.error("[auth] signInWithPassword:", error.status, error.message);
      return { ok: false, error: "Не удалось войти. Попробуйте позже." };
    }
    return {
      ok: false,
      error: "Неверный email или пароль. Если вы ещё не задавали пароль, войдите по коду из письма — потом его можно задать в аккаунте.",
    };
  }
  redirect(await destination(supabase, input.next));
}

export type PasswordResult = { ok: true } | { ok: false; error: string; fieldErrors?: Record<string, string> };

/** Задать или сменить пароль вошедшему пользователю. */
export async function setPassword(input: { password: string; confirm: string }): Promise<PasswordResult> {
  if (!isSupabaseConfigured()) return notConfigured;
  const parsed = setPasswordSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Проверьте поля", fieldErrors: fieldErrorsOf(parsed.error.issues) };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Сессия закончилась. Войдите заново." };
  if (!(await rateLimit(`pwd-set:${user.id}`, 10, 60 * 60))) {
    return { ok: false, error: "Слишком много попыток. Попробуйте через час." };
  }

  const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
  if (error) {
    if (error.code === "same_password") return { ok: false, error: "Это ваш текущий пароль — придумайте новый." };
    if (error.code === "weak_password") return { ok: false, error: "Пароль слишком простой — сделайте его длиннее и сложнее." };
    if (error.code === "reauthentication_needed") {
      return { ok: false, error: "Для смены пароля войдите заново по коду из письма и повторите." };
    }
    console.error("[auth] updateUser password:", error.status, error.code, error.message);
    return { ok: false, error: "Не удалось сохранить пароль. Попробуйте позже." };
  }
  return { ok: true };
}

/** Вход по кнопке из письма (token_hash). Вызывается кнопкой на /auth/confirm. */
export async function confirmEmailLink(formData: FormData) {
  const tokenHash = String(formData.get("token_hash") ?? "");
  const type = String(formData.get("type") ?? "email") as EmailOtpType;
  const next = String(formData.get("next") ?? "");
  if (!isSupabaseConfigured() || !tokenHash) redirect("/login?error=link");

  const supabase = await createClient();
  const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type });
  if (error) redirect("/login?error=link");
  redirect(await destination(supabase, next));
}

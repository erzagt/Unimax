"use client";

import { useState, useTransition, type FormEvent } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui";
import { setPassword } from "@/app/login/actions";
import { PasswordInput } from "./PasswordInput";

/** Задать или сменить пароль вошедшему пользователю. */
export function SetPasswordForm({ email, retry }: { email: string; retry: boolean }) {
  const [values, setValues] = useState({ password: "", confirm: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<string | null>(
    retry ? "Аккаунт создан, но пароль сохранить не удалось. Задайте его ещё раз." : null,
  );
  const [done, setDone] = useState(false);
  const [pending, start] = useTransition();

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage(null);
    start(async () => {
      const res = await setPassword(values);
      if (res.ok) {
        setDone(true);
        setErrors({});
        setValues({ password: "", confirm: "" });
        return;
      }
      setErrors(res.fieldErrors ?? {});
      setMessage(res.error);
    });
  }

  if (done) {
    return (
      <div className="flex flex-col gap-5">
        <p className="flex items-start gap-3 text-[15px] leading-relaxed text-ink" role="status">
          <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
          Пароль сохранён. Теперь на странице входа можно выбрать «Пароль».
        </p>
        <Button href="/auth/home" size="lg" icon={<ArrowRight aria-hidden="true" className="size-4" />}>
          В кабинет
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      {/* Подсказка менеджерам паролей, к какому аккаунту относится пароль */}
      <input type="email" name="username" autoComplete="username" value={email} readOnly hidden />
      <PasswordInput
        name="password"
        label="Новый пароль"
        autoComplete="new-password"
        value={values.password}
        onChange={(e) => setValues((v) => ({ ...v, password: e.target.value }))}
        error={errors.password}
        hint="Минимум 8 символов, хотя бы одна буква и одна цифра."
      />
      <PasswordInput
        name="confirm"
        label="Повторите пароль"
        autoComplete="new-password"
        value={values.confirm}
        onChange={(e) => setValues((v) => ({ ...v, confirm: e.target.value }))}
        error={errors.confirm}
      />
      {message && (
        <p role="alert" className="rounded-2xl border border-danger/30 bg-surface p-4 text-sm text-danger">
          {message}
        </p>
      )}
      <Button
        type="submit"
        size="lg"
        disabled={pending}
        icon={pending ? <Loader2 aria-hidden="true" className="size-4 animate-spin" /> : <ArrowRight aria-hidden="true" className="size-4" />}
      >
        {pending ? "Сохраняем…" : "Сохранить пароль"}
      </Button>
      <p className="text-center text-xs text-muted">Аккаунт: {email}</p>
    </form>
  );
}

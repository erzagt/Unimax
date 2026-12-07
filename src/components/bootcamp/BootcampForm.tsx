"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { AlertCircle, ArrowRight, Check, Loader2 } from "lucide-react";
import { bootcamp } from "@content/bootcamp";
import { site, whatsappLink } from "@content/site";
import { Button, Checkbox, GlassCard, Input, Select } from "@/components/ui";
import { TelegramIcon, WhatsAppIcon } from "@/components/icons";
import { bootcampLeadSchema } from "@/lib/validation/bootcamp";

type Errors = Record<string, string>;
type ApiResult = { ok: true } | { ok: false; error: string; fieldErrors?: Record<string, string> };

const labelOf = (list: readonly { value: string; label: string }[], v: string) =>
  list.find((o) => o.value === v)?.label ?? v;

/** Форма заявки на буткэмп: имя, класс, телефон/Telegram, страна, согласия. */
export function BootcampForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<{ name: string; grade: string; country: string } | null>(null);

  function showErrors(next: Errors) {
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const data = new FormData(e.currentTarget);
    const raw = {
      name: String(data.get("name") ?? ""),
      grade: String(data.get("grade") ?? ""),
      contact: String(data.get("contact") ?? ""),
      country: String(data.get("country") ?? ""),
      pdConsent: data.get("pdConsent") === "on",
      parentConsent: data.get("parentConsent") === "on",
    };

    const check = bootcampLeadSchema.safeParse(raw);
    if (!check.success) {
      const next: Errors = {};
      for (const i of check.error.issues) next[String(i.path[0])] ??= i.message;
      showErrors(next);
      return;
    }

    setErrors({});
    setFormError(null);
    setSending(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...raw, source: "bootcamp", website: String(data.get("website") ?? "") }),
      });
      const json = (await res.json().catch(() => null)) as ApiResult | null;
      if (!res.ok || !json?.ok) {
        const err = json && !json.ok ? json : null;
        if (err?.fieldErrors) showErrors(err.fieldErrors);
        setFormError(err?.error ?? "Не удалось отправить заявку. Попробуй ещё раз.");
        return;
      }
      setDone({ name: check.data.name, grade: raw.grade, country: raw.country });
    } catch {
      setFormError("Нет соединения. Проверь интернет и попробуй ещё раз.");
    } finally {
      setSending(false);
    }
  }

  if (done) {
    const text = [
      `Здравствуйте! Я подал(а) заявку на буткэмп ${site.name}.`,
      `Имя: ${done.name}`,
      `Класс: ${labelOf(bootcamp.apply.grades, done.grade)}`,
      `Страна: ${labelOf(bootcamp.apply.countries, done.country)}`,
    ].join("\n");
    return (
      <GlassCard padding="lg" className="text-center" role="status" aria-live="polite">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-ink text-white">
          <Check aria-hidden="true" className="size-6" />
        </span>
        <h3 className="mt-6 font-serif text-3xl font-medium text-ink">
          Заявка <em>принята!</em>
        </h3>
        <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-muted">
          Скоро напишем и пришлём анкету с диагностическим тестом. Хочешь быстрее — напиши сам.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Button
            href={site.contacts.telegramHref}
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            iconLeft={<TelegramIcon className="size-5" />}
          >
            Telegram
          </Button>
          <Button
            href={whatsappLink(text)}
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            variant="secondary"
            iconLeft={<WhatsAppIcon className="size-5" />}
          >
            WhatsApp
          </Button>
        </div>
      </GlassCard>
    );
  }

  return (
    <GlassCard padding="lg">
      <form ref={formRef} noValidate onSubmit={onSubmit} className="relative grid gap-5 sm:grid-cols-2">
        {/* Ловушка для ботов: скрыта от людей и скринридеров */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <Input name="website" label="Сайт" tabIndex={-1} autoComplete="off" defaultValue="" />
        </div>

        <Input name="name" label="Имя и фамилия" autoComplete="name" placeholder="Например, Алия Нурланова" error={errors.name} />
        <Select
          name="grade"
          label="Класс"
          options={bootcamp.apply.grades}
          placeholder="Выбери класс"
          defaultValue=""
          error={errors.grade}
        />
        <Input
          name="contact"
          label="Телефон или Telegram"
          autoComplete="tel"
          placeholder="+7 7__ ___ __ __ или @username"
          hint="Куда прислать анкету и тест"
          error={errors.contact}
        />
        <Select
          name="country"
          label="Куда хочешь поступать"
          options={bootcamp.apply.countries}
          placeholder="Выбери страну"
          defaultValue=""
          error={errors.country}
        />

        <Checkbox
          name="pdConsent"
          wrapperClassName="sm:col-span-2"
          error={errors.pdConsent}
          label={
            <>
              Согласен(на) на обработку персональных данных в соответствии с{" "}
              <Link href="/privacy" className="font-medium text-ink underline underline-offset-4">
                политикой конфиденциальности
              </Link>
              .
            </>
          }
        />
        <Checkbox
          name="parentConsent"
          wrapperClassName="sm:col-span-2"
          error={errors.parentConsent}
          label="Мне есть 18 лет, или мой родитель (законный представитель) согласен с подачей заявки."
        />

        {formError && (
          <div role="alert" className="flex gap-3 rounded-2xl border border-danger/30 bg-surface p-4 text-sm text-danger sm:col-span-2">
            <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            <p>{formError}</p>
          </div>
        )}

        <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">Набор до {bootcamp.applyUntil}. Без спама.</p>
          <Button
            type="submit"
            size="lg"
            disabled={sending}
            aria-busy={sending}
            icon={
              sending ? (
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              ) : (
                <ArrowRight className="size-4" aria-hidden="true" />
              )
            }
          >
            {sending ? "Отправляем…" : "Подать заявку"}
          </Button>
        </div>
      </form>
    </GlassCard>
  );
}

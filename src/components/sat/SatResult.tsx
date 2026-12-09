"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { AlertCircle, ArrowRight, Check, Loader2, Lock, RotateCcw, X } from "lucide-react";
import { gradeOptions } from "@content/lead-form";
import { site } from "@content/site";
import { unlockSatReview, type UnlockResult } from "@/app/tools/sat-mini/actions";
import type { PublicQuestion, PublicSection, Route } from "@/lib/sat/types";
import { DOMAIN_LABELS, DOMAIN_RU, LETTERS, SECTION_TITLES, SKILL_LABELS } from "@/lib/sat/types";
import type { ReviewItem, SkillStat } from "@/lib/sat/score";
import { satUnlockSchema } from "@/lib/validation/sat";
import { Badge, Button, Card, Checkbox, Container, GlassCard, Heading, Input, Select } from "@/components/ui";
import { TelegramIcon } from "@/components/icons";
import { Logo } from "@/components/layout/Logo";
import { cn } from "@/lib/utils";
import { RichText } from "./RichText";
import { Stimulus } from "./QuestionView";
import type { MockConfig } from "./MockIntro";
import type { Finished } from "./SatTest";

export type Unlocked = { review: ReviewItem[]; skills: SkillStat[] };

type Props = {
  sections: PublicSection[];
  finished: Finished;
  onUnlocked: (u: Unlocked) => void;
  onRestart: () => void;
  /** Просмотр прошлой попытки в кабинете ученика. */
  cabinet?: boolean;
  /** Пробник из банка: свой заголовок, ссылка назад, без формы контакта. */
  mock?: Pick<MockConfig, "title" | "backHref" | "backLabel" | "assignmentId">;
  /** Смотрит наставник: «Ответ ученика» вместо «Твой ответ», без кнопок ученика. */
  staff?: boolean;
};

export function SatResult({ sections, finished, onUnlocked, onRestart, cabinet, mock, staff }: Props) {
  const { summary, unlocked } = finished;
  const full = summary.sections.length > 1;
  const max = full ? 1600 : 800;
  const base = mock ? mock.title : "Мини-пробник SAT";
  // У домашки своё название (обычно уже с разделом) — не дублируем
  const title = full || mock?.assignmentId ? base : `${base} · ${SECTION_TITLES[summary.sections[0]?.section ?? "rw"]}`;

  return (
    <div className="min-h-dvh">
      <header>
        <Container className="flex h-18 items-center justify-between">
          <Logo />
          {mock ? (
            <Link href={mock.backHref} className="text-sm font-medium text-muted underline-offset-4 hover:text-ink hover:underline">
              ← {mock.backLabel}
            </Link>
          ) : cabinet || finished.inCabinet ? (
            <Link
              href="/dashboard/tests"
              className="text-sm font-medium text-muted underline-offset-4 hover:text-ink hover:underline"
            >
              {cabinet ? "← Все пробники" : "Мои пробники"}
            </Link>
          ) : (
            <Link href="/" className="text-sm font-medium text-muted underline-offset-4 hover:text-ink hover:underline">
              На главную
            </Link>
          )}
        </Container>
      </header>

      <main className="pb-section">
        <Container className="max-w-[860px] space-y-6 pt-6 sm:pt-10">
          {/* Итог */}
          <Card tone="dark" padding="lg">
            <h1 className="text-sm text-canvas/70">{title}</h1>
            <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-serif text-5xl font-medium italic sm:text-6xl">
                  ≈ {summary.range.low}–{summary.range.high}
                </p>
                <p className="mt-1 text-sm text-canvas/70">ориентировочный балл (из {max})</p>
              </div>
              <dl className={cn("grid gap-5", full && "grid-cols-2")}>
                {summary.sections.map((s) => (
                  <div key={s.section} className="sm:text-right">
                    <dt className="text-sm text-canvas/70">{SECTION_TITLES[s.section]}</dt>
                    <dd className="font-serif text-3xl font-medium">
                      {s.correct}
                      <span className="text-xl text-canvas/60"> / {s.total}</span>
                    </dd>
                    {full && (
                      <dd className="text-xs text-canvas/70">
                        ≈ {s.range.low}–{s.range.high}
                      </dd>
                    )}
                    {s.route && <dd className="text-xs text-canvas/70">модуль 2: {s.route === "hard" ? "сложный" : "лёгкий"}</dd>}
                  </div>
                ))}
              </dl>
            </div>
            <p className="mt-6 border-t border-canvas/15 pt-5 text-xs leading-relaxed text-canvas/70">
              {summary.sections.some((s) => s.route)
                ? "Оценка по двум модулям: после сложного модуля 2 потолок выше, после лёгкого — ниже. Это наше приближение, а не шкала College Board, поэтому реальный балл может отличаться."
                : "Это грубая оценка по одному модулю каждого раздела. На настоящем SAT модули адаптивные, а итог считается по шкале College Board, поэтому реальный балл может отличаться."}
            </p>
          </Card>

          {/* По разделам */}
          <GlassCard padding="lg">
            <h2 className="font-serif text-2xl font-medium text-ink">По темам</h2>
            {summary.sections.map((s) => (
              <div key={s.section} className="mt-6">
                {full && <p className="mb-4 text-xs font-semibold tracking-wide text-muted uppercase">{SECTION_TITLES[s.section]}</p>}
                <ul className="space-y-5">
                  {s.domains.map((d) => (
                    <li key={d.domain}>
                      <div className="flex items-baseline justify-between gap-4">
                        <div>
                          <p className="text-[15px] font-medium text-ink">{DOMAIN_LABELS[d.domain]}</p>
                          <p className="text-xs text-muted">{DOMAIN_RU[d.domain]}</p>
                        </div>
                        <p className="shrink-0 text-sm font-semibold text-ink tabular-nums">
                          {d.correct} / {d.total}
                        </p>
                      </div>
                      <Bar value={d.correct} total={d.total} label={DOMAIN_LABELS[d.domain]} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </GlassCard>

          {unlocked ? (
            <Review sections={sections} finished={finished} unlocked={unlocked} staff={staff} />
          ) : finished.lockedNote ? (
            <Card padding="lg" className="flex gap-4">
              <Lock aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-muted" />
              <p className="text-[15px] leading-relaxed text-ink">{finished.lockedNote}</p>
            </Card>
          ) : mock ? null : (
            <UnlockForm attemptId={finished.attemptId} onUnlocked={onUnlocked} />
          )}

          {finished.inCabinet && (
            <p className="text-center text-sm text-muted">
              Результат сохранён в{" "}
              <Link href="/dashboard/tests" className="font-medium text-ink underline underline-offset-4">
                личном кабинете
              </Link>
              .
            </p>
          )}

          {/* Что дальше */}
          {mock ? (
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href={mock.backHref} icon={<ArrowRight aria-hidden="true" className="size-4" />}>
                {mock.backLabel}
              </Button>
              {!mock.assignmentId && !cabinet && (
                <Button variant="secondary" onClick={onRestart} iconLeft={<RotateCcw aria-hidden="true" className="size-4" />}>
                  Пройти ещё раз
                </Button>
              )}
            </div>
          ) : cabinet ? (
            <div className="flex justify-center">
              <Button href="/tools/sat-mini" iconLeft={<RotateCcw aria-hidden="true" className="size-4" />}>
                Пройти пробник ещё раз
              </Button>
            </div>
          ) : (
            <Card padding="lg" className="text-center">
              <Heading as="h2" title="Хочешь поднять балл" italic="с наставником?" className="text-3xl sm:text-4xl" />
              <p className="mx-auto mt-3 max-w-lg text-[15px] leading-relaxed text-muted">
                На буткэмпе разбираем такие задания по темам, а пробник в формате SAT — каждую неделю.
              </p>
              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button href="/" icon={<ArrowRight aria-hidden="true" className="size-4" />}>
                  О буткэмпе
                </Button>
                <Button variant="secondary" onClick={onRestart} iconLeft={<RotateCcw aria-hidden="true" className="size-4" />}>
                  Пройти заново
                </Button>
              </div>
            </Card>
          )}
        </Container>
      </main>
    </div>
  );
}

function Bar({ value, total, label }: { value: number; total: number; label: string }) {
  const pct = total > 0 ? Math.round((value / total) * 100) : 0;
  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={value}
      className="mt-2 h-2 overflow-hidden rounded-full bg-line"
    >
      <div className="h-full rounded-full bg-ink" style={{ width: `${pct}%` }} />
    </div>
  );
}

type Errors = Record<string, string>;

/** Контакт → заявка → разбор. */
function UnlockForm({ attemptId, onUnlocked }: { attemptId: string | null; onUnlocked: (u: Unlocked) => void }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  if (!attemptId) {
    return (
      <GlassCard padding="lg" className="text-center">
        <Lock aria-hidden="true" className="mx-auto size-6 text-muted" />
        <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-muted">
          Не получилось сохранить результат, поэтому разбор сейчас недоступен. Напиши нам — пришлём объяснения вручную.
        </p>
        <Button
          href={site.contacts.telegramHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6"
          iconLeft={<TelegramIcon className="size-5" />}
        >
          Написать в Telegram
        </Button>
      </GlassCard>
    );
  }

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
      pdConsent: data.get("pdConsent") === "on",
      parentConsent: data.get("parentConsent") === "on",
    };
    const check = satUnlockSchema.safeParse(raw);
    if (!check.success) {
      const next: Errors = {};
      for (const i of check.error.issues) next[String(i.path[0])] ??= i.message;
      showErrors(next);
      return;
    }

    setErrors({});
    setFormError(null);
    setSending(true);
    let res: UnlockResult;
    try {
      res = await unlockSatReview({ ...raw, attemptId, website: String(data.get("website") ?? "") });
    } catch {
      res = { ok: false, error: "Нет соединения. Проверь интернет и попробуй ещё раз." };
    }
    setSending(false);
    if (!res.ok) {
      if (res.fieldErrors) showErrors(res.fieldErrors);
      setFormError(res.error);
      return;
    }
    onUnlocked({ review: res.review, skills: res.skills });
  }

  return (
    <GlassCard padding="lg">
      <div className="flex items-start gap-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-ink text-canvas">
          <Lock aria-hidden="true" className="size-5" />
        </span>
        <div>
          <h2 className="font-serif text-2xl font-medium text-ink">
            Открой <em>разбор</em>
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">
            Покажем правильные ответы, объяснения на русском к каждому вопросу и твои слабые темы. Результат увидит
            основатель буткэмпа и сможет подсказать, с чего начать.
          </p>
        </div>
      </div>

      <form ref={formRef} noValidate onSubmit={onSubmit} className="relative mt-7 grid gap-5 sm:grid-cols-2">
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <Input name="website" label="Сайт" tabIndex={-1} autoComplete="off" defaultValue="" />
        </div>
        <Input name="name" label="Имя и фамилия" autoComplete="name" placeholder="Например, Алия Нурланова" error={errors.name} />
        <Select name="grade" label="Класс" options={gradeOptions} placeholder="Выбери класс" defaultValue="" error={errors.grade} />
        <Input
          name="contact"
          label="Телефон или Telegram"
          autoComplete="tel"
          placeholder="+7 7__ ___ __ __ или @username"
          wrapperClassName="sm:col-span-2"
          error={errors.contact}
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
          label="Мне есть 18 лет, или мой родитель (законный представитель) согласен с отправкой данных."
        />
        {formError && (
          <div role="alert" className="flex gap-3 rounded-2xl border border-danger/30 bg-surface p-4 text-sm text-danger sm:col-span-2">
            <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            <p>{formError}</p>
          </div>
        )}
        <div className="sm:col-span-2 sm:flex sm:justify-end">
          <Button
            type="submit"
            size="lg"
            className="w-full sm:w-auto"
            disabled={sending}
            aria-busy={sending}
            icon={sending ? <Loader2 aria-hidden="true" className="size-4 animate-spin" /> : <ArrowRight aria-hidden="true" className="size-4" />}
          >
            {sending ? "Открываем…" : "Открыть разбор"}
          </Button>
        </div>
      </form>
    </GlassCard>
  );
}

/** Вопросы раздела по модулям (у адаптивного — модуль 1 и доставшийся модуль 2). */
function modulesOf(section: PublicSection, route: Route | undefined): { label: string | null; questions: PublicQuestion[] }[] {
  const m2 = section.module2 ?? 0;
  if (!m2 || section.questions.length <= m2) return [{ label: null, questions: section.questions }];
  const cut = section.questions.length - m2;
  return [
    { label: "Модуль 1", questions: section.questions.slice(0, cut) },
    { label: `Модуль 2${route ? ` · ${route === "hard" ? "сложный" : "лёгкий"}` : ""}`, questions: section.questions.slice(cut) },
  ];
}

/** Слабые темы и разбор каждого вопроса. */
function Review({
  sections,
  finished,
  unlocked,
  staff,
}: {
  sections: PublicSection[];
  finished: Finished;
  unlocked: Unlocked;
  staff?: boolean;
}) {
  const byId = new Map(unlocked.review.map((r) => [r.id, r]));
  const skills = [...unlocked.skills].sort((a, b) => a.correct / a.total - b.correct / b.total);
  const taken = sections.filter((s) => s.questions.some((q) => byId.has(q.id)));

  return (
    <>
      <GlassCard padding="lg">
        <h2 className="font-serif text-2xl font-medium text-ink">
          Навыки — от <em>слабых</em> к сильным
        </h2>
        <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {skills.map((s) => (
            <li key={s.skill}>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="text-ink">{SKILL_LABELS[s.skill]}</span>
                <span className="shrink-0 font-semibold text-ink tabular-nums">
                  {s.correct} / {s.total}
                </span>
              </div>
              <Bar value={s.correct} total={s.total} label={SKILL_LABELS[s.skill]} />
            </li>
          ))}
        </ul>
      </GlassCard>

      {taken.map((section) => (
        <section key={section.id} aria-labelledby={`review-${section.id}`} className="space-y-3">
          <h2 id={`review-${section.id}`} className="px-1 pt-4 font-serif text-3xl font-medium text-ink">
            Разбор: <em>{section.title}</em>
          </h2>
          {modulesOf(section, finished.summary.sections.find((x) => x.section === section.id)?.route).map((m) => (
            <div key={m.label ?? "all"} className="space-y-3">
              {m.label && <h3 className="px-1 pt-2 text-sm font-semibold tracking-wide text-muted uppercase">{m.label}</h3>}
              {m.questions.map((q, i) => {
                const r = byId.get(q.id);
                if (!r) return null;
                return (
                  <ReviewCard key={q.id} q={q} number={i + 1} r={r} chosen={finished.answers[q.id] ?? r.chosen} staff={staff} />
                );
              })}
            </div>
          ))}
        </section>
      ))}
    </>
  );
}

function ReviewCard({
  q,
  number,
  r,
  chosen,
  staff,
}: {
  q: PublicQuestion;
  number: number;
  r: ReviewItem;
  chosen: string | null;
  staff?: boolean;
}) {
  const ok = r.correct;
  const yours = staff ? "Ответ ученика" : "Твой ответ";
  return (
    <details className="group rounded-card border border-line/70 bg-surface shadow-soft">
      <summary className="flex cursor-pointer list-none items-center gap-3 p-4 sm:p-5 [&::-webkit-details-marker]:hidden">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-ink text-sm font-semibold text-canvas">
          {number}
        </span>
        <span className="min-w-0 flex-1 text-[15px] text-ink">{SKILL_LABELS[q.skill]}</span>
        <Badge tone={ok ? "ielts" : chosen ? "ec" : "outline"} className="shrink-0">
          {ok ? <Check aria-hidden="true" className="size-3.5" /> : chosen ? <X aria-hidden="true" className="size-3.5" /> : null}
          {ok ? "Верно" : chosen ? "Ошибка" : "Без ответа"}
        </Badge>
      </summary>
      <div className="border-t border-line px-4 pt-5 pb-6 sm:px-6">
        <Stimulus q={q} />
        <p className="mt-6 text-[15px] font-medium text-ink">
          <RichText text={q.prompt} />
        </p>
        {q.choices ? (
          <ul className="mt-4 grid gap-2">
            {q.choices.map((c, k) => {
              const l = LETTERS[k];
              const isAnswer = l === r.answer;
              const isChosen = l === chosen;
              return (
                <li
                  key={l}
                  className={cn(
                    "flex items-start gap-3 rounded-2xl border px-4 py-3 text-[15px] leading-relaxed",
                    isAnswer ? "border-ink bg-canvas" : "border-line",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex size-7 shrink-0 items-center justify-center rounded-full border text-sm font-semibold",
                      isAnswer ? "border-ink bg-ink text-canvas" : "border-ink/40 text-muted",
                    )}
                  >
                    {l}
                  </span>
                  <span className="flex-1 text-ink">
                    <RichText text={c} />
                    {(isAnswer || isChosen) && (
                      <span className="mt-1 block text-xs font-medium text-muted">
                        {isAnswer && isChosen ? `${yours} — верный` : isAnswer ? "Правильный ответ" : yours}
                      </span>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        ) : (
          <dl className="mt-4 grid grid-cols-2 gap-3 text-[15px]">
            <div className="rounded-2xl border border-line px-4 py-3">
              <dt className="text-xs font-medium text-muted">{yours}</dt>
              <dd className="mt-1 font-semibold text-ink tabular-nums">{chosen ?? "—"}</dd>
            </div>
            <div className="rounded-2xl border border-ink bg-canvas px-4 py-3">
              <dt className="text-xs font-medium text-muted">Правильный ответ</dt>
              <dd className="mt-1 font-semibold text-ink tabular-nums">{r.answer}</dd>
            </div>
          </dl>
        )}
        <div className="mt-5 rounded-2xl bg-canvas p-4 text-[15px] leading-relaxed text-ink">
          <p className="mb-1 text-xs font-semibold tracking-wide text-muted uppercase">Объяснение</p>
          {r.explanation}
        </div>
      </div>
    </details>
  );
}

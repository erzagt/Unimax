"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Bookmark } from "lucide-react";
import type { Mode, PublicSection } from "@/lib/sat/types";
import { MODE_SECTIONS } from "@/lib/sat/types";
import { Badge, Button, Container, GlassCard, Heading } from "@/components/ui";
import { Logo } from "@/components/layout/Logo";
import { cn, plural } from "@/lib/utils";

/** Пробник из банка вопросов в кабинете ученика. */
export type MockConfig = {
  id: string;
  title: string;
  description: string;
  /** Доступные режимы; у домашки — ровно один. */
  modes: Mode[];
  /** Домашка, в зачёт которой идёт попытка (null — тренировка). */
  assignmentId: string | null;
  /** Срок сдачи домашки — для подсказки. */
  dueLabel?: string | null;
  backHref: string;
  backLabel: string;
};

const MODE_TITLES: Record<Mode, { title: string; scale: string }> = {
  full: { title: "Весь пробник", scale: "балл из 1600" },
  rw: { title: "Reading & Writing", scale: "балл из 800" },
  math: { title: "Math", scale: "балл из 800" },
};

type Props = { mock: MockConfig; sections: PublicSection[]; onStart: (mode: Mode) => void };

/** Экран перед пробником из банка: что проходим, правила, кнопка «Начать». */
export function MockIntro({ mock, sections, onStart }: Props) {
  const [mode, setMode] = useState<Mode>(mock.modes[0]);
  const byId = new Map(sections.map((s) => [s.id, s]));
  const stats = (m: Mode) => {
    const list = MODE_SECTIONS[m].map((id) => byId.get(id)).filter((s) => s !== undefined);
    const count = (s: PublicSection) => s.questions.length + (s.module2 ?? 0);
    const mins = (s: PublicSection) => s.minutes * (s.module2 ? 2 : 1);
    return {
      questions: list.reduce((a, s) => a + count(s), 0),
      minutes: list.reduce((a, s) => a + mins(s), 0),
      parts: list.map((s) =>
        s.module2
          ? `${s.title}: 2 модуля по ${s.questions.length} ${plural(s.questions.length, ["вопросу", "вопроса", "вопросов"])} и ${s.minutes} мин`
          : `${s.title}: ${s.questions.length} ${plural(s.questions.length, ["вопрос", "вопроса", "вопросов"])}, ${s.minutes} мин`,
      ),
    };
  };
  const homework = mock.assignmentId !== null;
  const current = stats(mode);
  const adaptive = MODE_SECTIONS[mode].some((id) => byId.get(id)?.module2);

  const rules = [
    adaptive
      ? "Формат — как цифровой SAT: в разделе два модуля, и второй легче или сложнее в зависимости от того, как прошёл первый. Вопросы на английском. В Math часть ответов вписывается, калькулятор разрешён — свой или Desmos."
      : "Формат — как первый модуль цифрового SAT. Вопросы на английском. В Math часть ответов вписывается, калькулятор разрешён — свой или Desmos.",
    "Таймер не останавливается: когда время выйдет, модуль завершится сам. Между модулями и разделами — пауза без таймера.",
    "Можно отмечать вопросы и возвращаться к ним. Если случайно обновишь страницу, прогресс в этой вкладке сохранится.",
    homework
      ? "Это домашка: сдать можно один раз, результат сразу появится в задании и у наставника."
      : "Это тренировка: можно проходить сколько угодно раз, каждая попытка сохранится в «Пробниках».",
  ];

  return (
    <div className="flex min-h-dvh flex-col">
      <header>
        <Container className="flex h-18 items-center justify-between">
          <Logo />
          <Link
            href={mock.backHref}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted underline-offset-4 hover:text-ink hover:underline"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            {mock.backLabel}
          </Link>
        </Container>
      </header>

      <main className="flex flex-1 items-center py-10 sm:py-16">
        <Container className="max-w-[800px]">
          <GlassCard padding="lg">
            <Badge tone={homework ? "dark" : "sat"}>{homework ? "Домашнее задание" : "Тренировка"}</Badge>
            <Heading as="h1" title={mock.title} className="mt-5 text-4xl sm:text-5xl" />
            {mock.description && (
              <p className="mt-4 text-[15px] leading-relaxed whitespace-pre-line text-muted sm:text-base">{mock.description}</p>
            )}
            {homework && mock.dueLabel && <p className="mt-3 text-sm font-medium text-ink">Сдать до {mock.dueLabel}</p>}

            {mock.modes.length > 1 ? (
              <fieldset className="mt-8">
                <legend className="text-sm font-medium text-ink">Что проходим</legend>
                <div className={cn("mt-3 grid gap-3", mock.modes.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2")}>
                  {mock.modes.map((m) => {
                    const s = stats(m);
                    const checked = mode === m;
                    return (
                      <label
                        key={m}
                        className={cn(
                          "cursor-pointer rounded-2xl border bg-surface p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink",
                          checked ? "border-ink ring-1 ring-ink ring-inset" : "border-line-strong hover:border-ink/50",
                        )}
                      >
                        <input type="radio" name="mode" value={m} checked={checked} onChange={() => setMode(m)} className="sr-only" />
                        <span className="block text-[15px] font-semibold text-ink">{MODE_TITLES[m].title}</span>
                        <span className="mt-2 block text-sm text-muted">
                          {s.questions} {plural(s.questions, ["вопрос", "вопроса", "вопросов"])} · {s.minutes} мин
                        </span>
                        <span className="block text-sm text-muted">{MODE_TITLES[m].scale}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            ) : (
              <ul className="mt-8 grid gap-2 rounded-2xl border border-line-strong bg-surface p-4 text-[15px] text-ink">
                {current.parts.map((p) => (
                  <li key={p}>{p}</li>
                ))}
                <li className="text-sm text-muted">
                  Всего {current.minutes} мин · {MODE_TITLES[mode].scale}
                </li>
              </ul>
            )}

            <ul className="mt-8 space-y-3">
              {rules.map((r) => (
                <li key={r} className="flex gap-3 text-[15px] leading-relaxed text-ink">
                  <Bookmark aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted" />
                  {r}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-sm text-xs leading-relaxed text-muted">
                Задания составлены UniMax в формате цифрового SAT. Это не официальный тест College Board, а балл — грубая
                оценка.
              </p>
              <Button size="lg" onClick={() => onStart(mode)} icon={<ArrowRight aria-hidden="true" className="size-4" />}>
                Начать тест
              </Button>
            </div>
          </GlassCard>
        </Container>
      </main>
    </div>
  );
}

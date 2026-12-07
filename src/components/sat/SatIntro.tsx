"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Bookmark } from "lucide-react";
import type { Mode, PublicSection } from "@/lib/sat/types";
import { MODE_SECTIONS } from "@/lib/sat/types";
import { Badge, Button, Container, GlassCard, Heading } from "@/components/ui";
import { Logo } from "@/components/layout/Logo";
import { cn, plural } from "@/lib/utils";

type Props = { sections: PublicSection[]; onStart: (mode: Mode) => void };

const MODES: { mode: Mode; title: string; scale: string }[] = [
  { mode: "full", title: "Полный пробник", scale: "балл из 1600" },
  { mode: "rw", title: "Только Reading & Writing", scale: "балл из 800" },
  { mode: "math", title: "Только Math", scale: "балл из 800" },
];

/** Экран перед началом: выбор режима, правила, что будет в конце. */
export function SatIntro({ sections, onStart }: Props) {
  const [mode, setMode] = useState<Mode>("full");
  const byId = new Map(sections.map((s) => [s.id, s]));
  const stats = (m: Mode) => {
    const list = MODE_SECTIONS[m].map((id) => byId.get(id)).filter((s) => s !== undefined);
    return {
      questions: list.reduce((a, s) => a + s.questions.length, 0),
      minutes: list.reduce((a, s) => a + s.minutes, 0),
    };
  };

  const rules = [
    "Формат — как первый модуль цифрового SAT: Reading and Writing (27 вопросов, 32 минуты) и Math (22 вопроса, 35 минут). Вопросы на английском.",
    "В Math часть ответов нужно вписать самому. Калькулятор разрешён — свой или Desmos.",
    "Таймер не останавливается. Когда время выйдет, раздел завершится сам. Между разделами — перерыв без таймера.",
    "Можно отмечать вопросы и возвращаться к ним. Если случайно обновишь страницу, прогресс в этой вкладке сохранится.",
  ];

  return (
    <div className="flex min-h-dvh flex-col">
      <header>
        <Container className="flex h-18 items-center justify-between">
          <Logo />
          <Link href="/" className="text-sm font-medium text-muted underline-offset-4 hover:text-ink hover:underline">
            На главную
          </Link>
        </Container>
      </header>

      <main className="flex flex-1 items-center py-10 sm:py-16">
        <Container className="max-w-[800px]">
          <GlassCard padding="lg">
            <Badge tone="sat">Бесплатно · без регистрации</Badge>
            <Heading as="h1" title="Мини-пробник" italic="SAT" className="mt-5 text-4xl sm:text-5xl" />
            <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-base">
              Проверь, где ты сейчас. Сразу после теста увидишь число верных ответов и ориентировочный балл, а разбор
              каждого вопроса на русском откроется, когда оставишь контакт.
            </p>

            <fieldset className="mt-8">
              <legend className="text-sm font-medium text-ink">Что проходим</legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {MODES.map((m) => {
                  const s = stats(m.mode);
                  const checked = mode === m.mode;
                  return (
                    <label
                      key={m.mode}
                      className={cn(
                        "cursor-pointer rounded-2xl border bg-surface p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink",
                        checked ? "border-ink ring-1 ring-ink ring-inset" : "border-line-strong hover:border-ink/50",
                      )}
                    >
                      <input
                        type="radio"
                        name="mode"
                        value={m.mode}
                        checked={checked}
                        onChange={() => setMode(m.mode)}
                        className="sr-only"
                      />
                      <span className="block text-[15px] font-semibold text-ink">{m.title}</span>
                      <span className="mt-2 block text-sm text-muted">
                        {s.questions} {plural(s.questions, ["вопрос", "вопроса", "вопросов"])} · {s.minutes} мин
                      </span>
                      <span className="block text-sm text-muted">{m.scale}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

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
                Задания оригинальные, составлены UniMax в формате цифрового SAT. Это не официальный тест College Board,
                а балл — грубая оценка по одному модулю каждого раздела.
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

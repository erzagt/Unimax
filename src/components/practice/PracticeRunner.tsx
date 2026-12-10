"use client";

import { useState, useTransition } from "react";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { Button, Card } from "@/components/ui";
import { PracticeQuestionCard } from "@/components/sat/PracticeQuestionCard";
import { answerPractice } from "@/app/dashboard/practice/actions";
import type { PracticeCard, PracticeMode, PracticeTopicOption } from "@/lib/practice/types";
import { cn, plural } from "@/lib/utils";

type Props = {
  mode: PracticeMode;
  initial: PracticeCard[];
  topics: PracticeTopicOption[];
};

/** Тренировка: задачи по одной, проверка сразу после ответа, итог в конце. */
export function PracticeRunner({ mode, initial, topics }: Props) {
  const [cards, setCards] = useState(initial);
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(initial.filter((c) => c.review).map((c) => [c.q.id, c.review?.chosen ?? ""])),
  );
  const firstOpen = initial.findIndex((c) => !c.review);
  const [index, setIndex] = useState(firstOpen === -1 ? 0 : firstOpen);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  const done = cards.filter((c) => c.review).length;
  const correct = cards.filter((c) => c.review?.correct).length;
  const allDone = done === cards.length;
  const card = cards[index];
  const value = card ? (values[card.q.id] ?? "") : "";

  function go(i: number) {
    setIndex(i);
    setError(null);
    requestAnimationFrame(() => document.getElementById("practice-card")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  function check() {
    if (!card || !value.trim()) return;
    setError(null);
    start(async () => {
      const res = await answerPractice({ mode, itemId: card.q.id, answer: value });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      const review = { id: res.id, chosen: res.chosen, correct: res.correct, answer: res.answer, explanation: res.explanation };
      setCards((cs) => cs.map((c) => (c.q.id === card.q.id ? { ...c, review } : c)));
    });
  }

  const nextOpen = () => {
    for (let k = 1; k <= cards.length; k++) {
      const i = (index + k) % cards.length;
      if (!cards[i].review) return i;
    }
    return -1;
  };

  // Темы, где сегодня были ошибки, — предложим потренировать отдельно
  const missed = [...new Set(cards.filter((c) => c.review && !c.review.correct && c.topic).map((c) => c.topic))]
    .map((t) => topics.find((o) => o.id === t))
    .filter((o): o is PracticeTopicOption => Boolean(o) && o?.id !== mode)
    .slice(0, 3);

  return (
    <div className="grid gap-6">
      <div>
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-sm font-medium text-ink">
            {allDone ? "Набор решён" : `Задача ${index + 1} из ${cards.length}`}
          </p>
          <p className="text-sm text-muted tabular-nums">
            верно {correct} из {done}
          </p>
        </div>
        <ol className="mt-3 flex flex-wrap gap-1.5" aria-label="Задачи набора">
          {cards.map((c, i) => (
            <li key={c.q.id}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-current={i === index ? "step" : undefined}
                aria-label={`Задача ${i + 1}${c.review ? (c.review.correct ? ", верно" : ", ошибка") : ""}`}
                className={cn(
                  "flex size-9 items-center justify-center rounded-xl border text-sm font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                  c.review?.correct
                    ? "border-ink bg-ink text-canvas"
                    : c.review
                      ? "border-ec-ink/30 bg-ec text-ec-ink"
                      : "border-line-strong bg-surface text-ink hover:border-ink/50",
                  i === index && "ring-2 ring-ink ring-offset-2 ring-offset-canvas",
                )}
              >
                {i + 1}
              </button>
            </li>
          ))}
        </ol>
      </div>

      {allDone && (
        <Card padding="md">
          <p className="text-sm text-muted">Итог тренировки</p>
          <p className="mt-1 font-serif text-4xl text-ink tabular-nums">
            {correct} <span className="text-muted">из {cards.length}</span>
          </p>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink">
            {correct === cards.length
              ? "Без ошибок — отличный день. Завтра будет новый набор."
              : "Разбери ошибки — нажми на оранжевые номера выше. Через несколько дней эти задачи вернутся на повтор."}
          </p>
          {missed.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {missed.map((o) => (
                <Button key={o.id} href={`/dashboard/practice?topic=${o.id}`} variant="secondary" size="sm" iconLeft={<RotateCcw aria-hidden="true" className="size-4" />}>
                  {o.label}
                </Button>
              ))}
            </div>
          )}
        </Card>
      )}

      {card && (
        <div id="practice-card" className="scroll-mt-24">
          <PracticeQuestionCard
            q={card.q}
            n={index + 1}
            value={value || null}
            review={card.review}
            onChange={(v) => setValues((vs) => ({ ...vs, [card.q.id]: v }))}
            highlightKey={`practice:${card.q.id}`}
            tag={card.repeat ? "Повтор ошибки" : undefined}
          />
          <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            {!card.review ? (
              <Button type="button" onClick={check} disabled={pending || !value.trim()} iconLeft={<Check aria-hidden="true" className="size-4" />}>
                {pending ? "Проверяем…" : "Проверить"}
              </Button>
            ) : nextOpen() !== -1 ? (
              <Button type="button" onClick={() => go(nextOpen())} icon={<ArrowRight aria-hidden="true" className="size-4" />}>
                Следующая задача
              </Button>
            ) : null}
            {!allDone && (
              <p className="text-sm text-muted" aria-live="polite">
                Осталось {cards.length - done} {plural(cards.length - done, ["задача", "задачи", "задач"])}
              </p>
            )}
          </div>
          {error && (
            <p role="alert" className="mt-3 text-sm font-medium text-ink">
              {error}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

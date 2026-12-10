"use client";

import { useState, useTransition } from "react";
import { ArrowRight, Check, RotateCcw, X } from "lucide-react";
import { Badge, Button, Card, IconTile } from "@/components/ui";
import { RichText } from "@/components/sat/RichText";
import { Highlightable } from "@/components/sat/Highlighter";
import { hasStimulus, Stimulus } from "@/components/sat/QuestionView";
import { submitCoursePractice } from "@/app/dashboard/course/actions";
import type { PracticeResult } from "@/lib/course/types";
import type { PublicQuestion } from "@/lib/sat/types";
import { LETTERS } from "@/lib/sat/types";
import { cn, plural } from "@/lib/utils";

type Next = { href: string; title: string } | { lockedNote: string } | null;

type Props = {
  stepId: string;
  questions: PublicQuestion[];
  /** Прошлая попытка: показываем её разбор, пока ученик не начнёт заново. */
  initial: (PracticeResult & { answers: Record<string, string> }) | null;
  next: Next;
};

/** Практика шага: вопросы по одному блоку, проверка на сервере, разбор каждого ответа. */
export function CoursePractice({ stepId, questions, initial, next }: Props) {
  const [answers, setAnswers] = useState<Record<string, string>>(initial?.answers ?? {});
  const [result, setResult] = useState<PracticeResult | null>(initial);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  const left = questions.filter((q) => !answers[q.id]?.trim()).length;
  const byId = new Map(result?.review.map((r) => [r.id, r]));

  function submit() {
    setError(null);
    start(async () => {
      const res = await submitCoursePractice({ stepId, answers });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      setResult(res);
      document.getElementById("practice-result")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function retry() {
    setAnswers({});
    setResult(null);
    setError(null);
    document.getElementById("practice")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div>
      {result && <Summary result={result} next={next} onRetry={retry} />}

      <ol className="mt-6 space-y-5">
        {questions.map((q, i) => (
          <li key={q.id}>
            <QuestionCard
              q={q}
              n={i + 1}
              value={answers[q.id] ?? null}
              review={byId.get(q.id) ?? null}
              onChange={(v) => setAnswers((a) => ({ ...a, [q.id]: v }))}
            />
          </li>
        ))}
      </ol>

      {!result && (
        <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <Button type="button" onClick={submit} disabled={pending || left > 0}>
            {pending ? "Проверяем…" : "Проверить ответы"}
          </Button>
          <p className="text-sm text-muted" aria-live="polite">
            {left > 0 ? `Осталось ответить: ${left} ${plural(left, ["вопрос", "вопроса", "вопросов"])}` : "Все ответы на месте."}
          </p>
        </div>
      )}
      {error && (
        <p role="alert" className="mt-4 text-sm font-medium text-ink">
          {error}
        </p>
      )}
      {result && (
        <div className="mt-8">
          <Button type="button" variant="secondary" onClick={retry} iconLeft={<RotateCcw className="size-4" aria-hidden="true" />}>
            Пройти ещё раз
          </Button>
        </div>
      )}
    </div>
  );
}

function Summary({ result, next, onRetry }: { result: PracticeResult; next: Next; onRetry: () => void }) {
  const share = result.correct / result.total;
  const verdict =
    share >= 0.8
      ? "Тема закреплена. Ошибки — разбери ниже и запиши в журнал."
      : share >= 0.5
        ? "Неплохо, но тему стоит дожать: перечитай алгоритм и разбор ошибок ниже."
        : "Тема пока не закреплена. Перечитай теорию, разбери ошибки и пройди практику ещё раз.";
  return (
    <Card id="practice-result" padding="md" className="scroll-mt-24">
      <p className="text-sm text-muted">Результат</p>
      <p className="mt-1 font-serif text-4xl text-ink tabular-nums">
        {result.correct} <span className="text-muted">из {result.total}</span>
      </p>
      <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink">{verdict}</p>
      <p className="mt-2 text-sm text-muted">
        Лучший результат: {result.best} из {result.total} · попыток: {result.attempts}
      </p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {next && "href" in next ? (
          <Button href={next.href} icon={<ArrowRight className="size-4" aria-hidden="true" />}>
            Следующий шаг: {next.title}
          </Button>
        ) : next ? (
          <p className="text-sm text-muted">{next.lockedNote}</p>
        ) : (
          <Button href="/dashboard/course" variant="secondary">
            Ко всем шагам
          </Button>
        )}
        {share < 0.8 && (
          <Button type="button" variant="ghost" onClick={onRetry} iconLeft={<RotateCcw className="size-4" aria-hidden="true" />}>
            Пройти заново
          </Button>
        )}
      </div>
    </Card>
  );
}

type CardProps = {
  q: PublicQuestion;
  n: number;
  value: string | null;
  review: PracticeResult["review"][number] | null;
  onChange: (v: string) => void;
};

function QuestionCard({ q, n, value, review, onChange }: CardProps) {
  const locked = review !== null;
  return (
    <Card padding="md">
      <div className="flex items-center justify-between gap-3">
        <span className="flex size-8 items-center justify-center rounded-lg bg-ink text-sm font-semibold text-canvas">{n}</span>
        {review &&
          (review.correct ? (
            <Badge tone="ielts">
              <Check className="size-3.5" aria-hidden="true" /> Верно
            </Badge>
          ) : (
            <Badge tone="ec">
              <X className="size-3.5" aria-hidden="true" /> Ошибка
            </Badge>
          ))}
      </div>

      {hasStimulus(q) &&
        (q.section === "rw" ? (
          <Highlightable storageKey={`course:${q.id}`} className="mt-5">
            <Stimulus q={q} />
          </Highlightable>
        ) : (
          <div className="mt-5">
            <Stimulus q={q} />
          </div>
        ))}

      {q.choices ? (
        <fieldset className="mt-5" disabled={locked}>
          <legend className="text-[16px] leading-relaxed font-medium text-ink">
            <RichText text={q.prompt} />
          </legend>
          <div className="mt-4 grid gap-2.5">
            {q.choices.map((choice, i) => {
              const letter = LETTERS[i];
              const checked = value === letter;
              const isAnswer = review?.answer === letter;
              return (
                <label
                  key={letter}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl border bg-surface px-4 py-3 text-[15px] leading-relaxed text-ink transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink",
                    locked ? "cursor-default" : "cursor-pointer hover:border-ink/50",
                    review && isAnswer
                      ? "border-ink ring-1 ring-ink ring-inset"
                      : checked && !review
                        ? "border-ink ring-1 ring-ink ring-inset"
                        : "border-line-strong",
                    review && checked && !isAnswer && "border-dashed",
                  )}
                >
                  <input
                    type="radio"
                    name={`cq-${q.id}`}
                    value={letter}
                    checked={checked}
                    onChange={() => onChange(letter)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex size-7 shrink-0 items-center justify-center rounded-full border text-sm font-semibold",
                      checked ? "border-ink bg-ink text-canvas" : "border-ink/60",
                    )}
                  >
                    {letter}
                  </span>
                  <span className="flex-1">
                    <RichText text={choice} />
                  </span>
                  {review && isAnswer && <span className="text-xs font-medium text-muted">верный</span>}
                  {review && checked && !isAnswer && <span className="text-xs font-medium text-muted">твой ответ</span>}
                </label>
              );
            })}
          </div>
        </fieldset>
      ) : (
        <div className="mt-5">
          <p className="text-[16px] leading-relaxed font-medium text-ink">
            <RichText text={q.prompt} />
          </p>
          <label htmlFor={`cspr-${q.id}`} className="mt-4 block text-sm font-medium text-ink">
            Твой ответ
          </label>
          <input
            id={`cspr-${q.id}`}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            spellCheck={false}
            maxLength={6}
            disabled={locked}
            value={value ?? ""}
            onChange={(e) => onChange(e.target.value.replace(/[^0-9.,/-]/g, ""))}
            className="mt-2 h-12 w-full max-w-[200px] rounded-2xl border border-line-strong bg-surface px-4 text-lg font-semibold text-ink tabular-nums focus:border-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:opacity-80"
          />
          <p className="mt-2 text-xs text-muted">Число: целое, десятичное через точку (0.75) или дробь (3/4).</p>
          {review && !review.correct && (
            <p className="mt-3 text-sm text-ink">
              Верный ответ: <b className="font-semibold">{review.answer}</b>
            </p>
          )}
        </div>
      )}

      {review && (
        <div className="mt-5 flex gap-3 rounded-2xl bg-canvas p-4">
          <IconTile tone={review.correct ? "ielts" : "ec"} size="sm">
            {review.correct ? <Check /> : <X />}
          </IconTile>
          <p className="text-[15px] leading-relaxed text-ink">
            <RichText text={review.explanation} />
          </p>
        </div>
      )}
    </Card>
  );
}

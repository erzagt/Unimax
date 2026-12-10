"use client";

import { useState, useTransition } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { Button, Card } from "@/components/ui";
import { PracticeQuestionCard } from "@/components/sat/PracticeQuestionCard";
import { submitCoursePractice } from "@/app/dashboard/course/actions";
import type { PracticeResult } from "@/lib/course/types";
import type { PublicQuestion } from "@/lib/sat/types";
import { plural } from "@/lib/utils";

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
            <PracticeQuestionCard
              q={q}
              n={i + 1}
              highlightKey={`course:${q.id}`}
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

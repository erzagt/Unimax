import { Check, X } from "lucide-react";
import { Badge, Card, IconTile } from "@/components/ui";
import type { PracticeReview } from "@/lib/course/types";
import type { PublicQuestion } from "@/lib/sat/types";
import { LETTERS } from "@/lib/sat/types";
import { cn } from "@/lib/utils";
import { Highlightable } from "./Highlighter";
import { hasStimulus, Stimulus } from "./QuestionView";
import { RichText } from "./RichText";

type CardProps = {
  q: PublicQuestion;
  n: number;
  value: string | null;
  review: PracticeReview | null;
  onChange: (v: string) => void;
  /** Ключ для маркера в RW (sessionStorage). */
  highlightKey: string;
  /** Подпись рядом с номером, например «Повтор». */
  tag?: string;
};

/** Карточка вопроса с вариантами или полем ответа и разбором после проверки (курс, тренировка дня). */
export function PracticeQuestionCard({ q, n, value, review, onChange, highlightKey, tag }: CardProps) {
  const locked = review !== null;
  return (
    <Card padding="md">
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-ink text-sm font-semibold text-canvas">{n}</span>
          {tag && <Badge tone="outline">{tag}</Badge>}
        </span>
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
          <Highlightable storageKey={highlightKey} className="mt-5">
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

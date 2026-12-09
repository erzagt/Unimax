import { LETTERS, type PublicQuestion } from "@/lib/sat/types";
import { cn, plural } from "@/lib/utils";
import { Stimulus } from "./QuestionView";
import { RichText } from "./RichText";

/** Вопрос для наставника: текст, варианты со счётчиком выборов группы, ответ и объяснение. */
export function QuestionPeek({
  q,
  answer,
  explanation,
  picks,
  blank,
}: {
  q: PublicQuestion;
  answer: string;
  explanation: string;
  picks: Record<string, number>;
  blank: number;
}) {
  const people = (n: number) => `${n} ${plural(n, ["ученик", "ученика", "учеников"])}`;
  const other = q.choices ? [] : Object.entries(picks).filter(([v]) => v !== answer).sort((a, b) => b[1] - a[1]);
  return (
    <div>
      <Stimulus q={q} />
      <p className="mt-6 text-[15px] font-medium text-ink">
        <RichText text={q.prompt} />
      </p>
      {q.choices ? (
        <ul className="mt-4 grid gap-2">
          {q.choices.map((c, k) => {
            const l = LETTERS[k];
            const isAnswer = l === answer;
            const n = picks[l] ?? 0;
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
                <span className="min-w-0 flex-1 text-ink">
                  <RichText text={c} />
                  {isAnswer && <span className="mt-1 block text-xs font-medium text-muted">Правильный ответ</span>}
                </span>
                <span className={cn("shrink-0 text-sm tabular-nums", n ? "font-semibold text-ink" : "text-muted")}>
                  {n ? people(n) : "—"}
                </span>
              </li>
            );
          })}
        </ul>
      ) : (
        <dl className="mt-4 grid gap-3 text-[15px] sm:grid-cols-2">
          <div className="rounded-2xl border border-ink bg-canvas px-4 py-3">
            <dt className="text-xs font-medium text-muted">Правильный ответ</dt>
            <dd className="mt-1 font-semibold text-ink tabular-nums">
              {answer} · {people(picks[answer] ?? 0)}
            </dd>
          </div>
          <div className="rounded-2xl border border-line px-4 py-3">
            <dt className="text-xs font-medium text-muted">Неверные ответы группы</dt>
            <dd className="mt-1 text-ink tabular-nums">
              {other.length ? other.map(([v, n]) => `${v} (${n})`).join(", ") : "—"}
            </dd>
          </div>
        </dl>
      )}
      {blank > 0 && <p className="mt-3 text-sm text-muted">Без ответа: {people(blank)}</p>}
      <div className="mt-5 rounded-2xl bg-canvas p-4 text-[15px] leading-relaxed text-ink">
        <p className="mb-1 text-xs font-semibold tracking-wide text-muted uppercase">Объяснение</p>
        {explanation || "—"}
      </div>
    </div>
  );
}

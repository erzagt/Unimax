import { Bookmark } from "lucide-react";
import type { Letter, PublicQuestion } from "@/lib/sat/types";
import { LETTERS } from "@/lib/sat/types";
import { cn } from "@/lib/utils";
import { RichText } from "./RichText";

/** Текст(ы), таблица или заметки к заданию — левая колонка на десктопе. */
export function Stimulus({ q }: { q: PublicQuestion }) {
  return (
    <div className="space-y-5 text-[16px] leading-[1.75] text-ink sm:text-[17px]">
      {q.passages.map((p, i) => (
        <div key={i}>
          {p.label && <p className="mb-1 font-semibold">{p.label}</p>}
          {p.intro && <p className="mb-2 text-[15px] text-muted italic">{p.intro}</p>}
          <p>
            <RichText text={p.text} />
          </p>
        </div>
      ))}

      {q.notes && (
        <div>
          <p className="mb-2 text-[15px] text-muted">While researching a topic, a student has taken the following notes:</p>
          <ul className="list-disc space-y-2 pl-5">
            {q.notes.map((n, i) => (
              <li key={i}>{n}</li>
            ))}
          </ul>
        </div>
      )}

      {q.table && (
        <figure className="overflow-x-auto">
          <figcaption className="mb-2 text-center text-[15px] font-semibold">{q.table.title}</figcaption>
          <table className="w-full min-w-[280px] border-collapse text-center text-[15px]">
            <thead>
              <tr>
                {q.table.headers.map((h) => (
                  <th key={h} scope="col" className="border border-line-strong bg-canvas px-3 py-2 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {q.table.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) =>
                    c === 0 ? (
                      <th key={c} scope="row" className="border border-line-strong px-3 py-2 font-medium">
                        {cell}
                      </th>
                    ) : (
                      <td key={c} className="border border-line-strong px-3 py-2 tabular-nums">
                        {cell}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          {q.table.note && <p className="mt-2 text-xs text-muted">{q.table.note}</p>}
        </figure>
      )}
    </div>
  );
}

type QuestionPanelProps = {
  q: PublicQuestion;
  number: number;
  selected: Letter | null;
  marked: boolean;
  onSelect: (l: Letter) => void;
  onToggleMark: () => void;
};

/** Номер, отметка «вернуться позже», вопрос и варианты ответа. */
export function QuestionPanel({ q, number, selected, marked, onSelect, onToggleMark }: QuestionPanelProps) {
  const name = `q-${q.id}`;
  return (
    <div>
      <div className="flex items-center gap-3 border-b border-dashed border-line-strong pb-3">
        <span className="flex size-8 items-center justify-center rounded-lg bg-ink text-sm font-semibold text-white">
          {number}
        </span>
        <button
          type="button"
          onClick={onToggleMark}
          aria-pressed={marked}
          className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-sm text-ink transition-colors hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-ink"
        >
          <Bookmark aria-hidden="true" className={cn("size-4", marked && "fill-ink")} />
          {marked ? "Отмечен" : "Вернуться позже"}
        </button>
      </div>

      <fieldset className="mt-5">
        <legend className="text-[16px] leading-relaxed font-medium text-ink sm:text-[17px]">{q.prompt}</legend>
        <div className="mt-5 grid gap-3">
          {q.choices.map((choice, i) => {
            const letter = LETTERS[i];
            const checked = selected === letter;
            return (
              <label
                key={letter}
                className={cn(
                  "flex cursor-pointer items-start gap-3 rounded-2xl border bg-surface px-4 py-3.5 text-[15px] leading-relaxed text-ink transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink sm:text-[16px]",
                  checked ? "border-ink ring-1 ring-ink ring-inset" : "border-line-strong hover:border-ink/50",
                )}
              >
                <input
                  type="radio"
                  name={name}
                  value={letter}
                  checked={checked}
                  onChange={() => onSelect(letter)}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-7 shrink-0 items-center justify-center rounded-full border text-sm font-semibold",
                    checked ? "border-ink bg-ink text-white" : "border-ink/60",
                  )}
                >
                  {letter}
                </span>
                <span className="pt-0.5">{choice}</span>
              </label>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}

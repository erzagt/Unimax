import { Bookmark } from "lucide-react";
import type { PublicQuestion } from "@/lib/sat/types";
import { LETTERS } from "@/lib/sat/types";
import { cn } from "@/lib/utils";
import { Figure } from "./Figure";
import { RichText } from "./RichText";

/** Есть ли у задания отдельный блок (текст, таблица, заметки, рисунок). */
export function hasStimulus(q: PublicQuestion) {
  return q.passages.length > 0 || Boolean(q.table || q.notes || q.figure);
}

/** Текст(ы), таблица, заметки или рисунок к заданию — левая колонка на десктопе. */
export function Stimulus({ q }: { q: PublicQuestion }) {
  const math = q.section === "math";
  return (
    <div className={cn("space-y-5 leading-[1.75] text-ink", math ? "text-[17px] sm:text-[18px]" : "text-[16px] sm:text-[17px]")}>
      {q.passages.map((p, i) => {
        // Короткая формула или система уравнений — по центру, как на экзамене
        const formula = math && p.text.length < 60;
        return (
          <div key={i}>
            {p.label && <p className="mb-1 font-semibold">{p.label}</p>}
            {p.intro && <p className="mb-2 text-[15px] text-muted italic">{p.intro}</p>}
            <p className={cn("whitespace-pre-line", formula && "text-center")}>
              <RichText text={p.text} />
            </p>
          </div>
        );
      })}

      {q.figure && <Figure figure={q.figure} />}

      {q.notes && (
        <div>
          <p className="mb-2 text-[15px] text-muted">While researching a topic, a student has taken the following notes:</p>
          <ul className="list-disc space-y-2 pl-5">
            {q.notes.map((n, i) => (
              <li key={i}>
                <RichText text={n} />
              </li>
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
                {q.table.headers.map((h, i) => (
                  <th key={i} scope="col" className="border border-line-strong bg-canvas px-3 py-2 font-semibold">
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
  selected: string | null;
  marked: boolean;
  onSelect: (value: string) => void;
  onToggleMark: () => void;
};

/** Номер, отметка «вернуться позже», вопрос и варианты (или поле для ответа). */
export function QuestionPanel({ q, number, selected, marked, onSelect, onToggleMark }: QuestionPanelProps) {
  const name = `q-${q.id}`;
  return (
    <div>
      <div className="flex items-center gap-3 border-b border-dashed border-line-strong pb-3">
        <span className="flex size-8 items-center justify-center rounded-lg bg-ink text-sm font-semibold text-canvas">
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

      {q.choices ? (
        <fieldset className="mt-5">
          <legend className="text-[16px] leading-relaxed font-medium text-ink sm:text-[17px]">
            <RichText text={q.prompt} />
          </legend>
          <div className="mt-5 grid gap-3">
            {q.choices.map((choice, i) => {
              const letter = LETTERS[i];
              const checked = selected === letter;
              return (
                <label
                  key={letter}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-2xl border bg-surface px-4 py-3.5 text-[15px] leading-relaxed text-ink transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink sm:text-[16px]",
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
                      checked ? "border-ink bg-ink text-canvas" : "border-ink/60",
                    )}
                  >
                    {letter}
                  </span>
                  <span>
                    <RichText text={choice} />
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ) : (
        <div className="mt-5">
          <p className="text-[16px] leading-relaxed font-medium text-ink sm:text-[17px]">
            <RichText text={q.prompt} />
          </p>
          <label htmlFor={`spr-${q.id}`} className="mt-5 block text-sm font-medium text-ink">
            Твой ответ
          </label>
          <input
            id={`spr-${q.id}`}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            spellCheck={false}
            maxLength={6}
            value={selected ?? ""}
            onChange={(e) => onSelect(e.target.value.replace(/[^0-9.,/-]/g, ""))}
            aria-describedby={`spr-${q.id}-hint`}
            className="mt-2 h-14 w-full max-w-[220px] rounded-2xl border border-line-strong bg-surface px-4 text-xl font-semibold text-ink tabular-nums transition-colors hover:border-ink/50 focus:border-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          />
          <p id={`spr-${q.id}-hint`} className="mt-2 text-xs leading-relaxed text-muted">
            Впиши число: целое, десятичное через точку (0.75) или дробь через / (3/4). Не больше 5 символов, минус —
            шестой.
          </p>
        </div>
      )}
    </div>
  );
}

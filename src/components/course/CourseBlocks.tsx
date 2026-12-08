import { Lightbulb, TriangleAlert } from "lucide-react";
import { Card, IconTile } from "@/components/ui";
import { RichText } from "@/components/sat/RichText";
import { Stimulus } from "@/components/sat/QuestionView";
import type { CourseBlock } from "@/lib/course/types";
import { LETTERS } from "@/lib/sat/types";

/** Теория шага курса: подзаголовки, текст, алгоритмы, таблицы, ловушки, разобранные примеры. */
export function CourseBlocks({ blocks }: { blocks: CourseBlock[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((b, i) => (
        <Block key={i} b={b} />
      ))}
    </div>
  );
}

const text = "text-[15px] leading-relaxed text-ink sm:text-base";

function Title({ children }: { children?: string }) {
  if (!children) return null;
  return (
    <p className="mb-3 font-medium text-ink">
      <RichText text={children} />
    </p>
  );
}

function Block({ b }: { b: CourseBlock }) {
  switch (b.kind) {
    case "heading":
      return <h2 className="pt-6 font-serif text-2xl leading-tight text-ink sm:text-3xl">{b.text}</h2>;
    case "text":
      return (
        <p className={text}>
          <RichText text={b.text} />
        </p>
      );
    case "steps":
      return (
        <div>
          <Title>{b.title}</Title>
          <ol className="space-y-3">
            {b.items.map((item, i) => (
              <li key={i} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="flex size-7 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-semibold text-canvas"
                >
                  {i + 1}
                </span>
                <span className={`${text} pt-0.5`}>
                  <RichText text={item} />
                </span>
              </li>
            ))}
          </ol>
        </div>
      );
    case "list":
      return (
        <div>
          <Title>{b.title}</Title>
          <ul className="space-y-2.5">
            {b.items.map((item, i) => (
              <li key={i} className={`${text} flex gap-3`}>
                <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ink/60" />
                <span>
                  <RichText text={item} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      );
    case "table":
      return (
        <figure className="overflow-x-auto">
          {b.title && <figcaption className="mb-3 font-medium text-ink">{b.title}</figcaption>}
          <table className="w-full min-w-[300px] border-collapse text-left text-[14px] sm:text-[15px]">
            <thead>
              <tr>
                {b.headers.map((h, i) => (
                  <th key={i} scope="col" className="border border-line-strong bg-canvas px-3 py-2 font-semibold text-ink">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (
                    <td key={c} className="border border-line-strong px-3 py-2 align-top leading-relaxed text-ink">
                      <RichText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </figure>
      );
    case "traps":
      return (
        <div>
          <div className="mb-3 flex items-center gap-3">
            <IconTile tone="ec" size="sm">
              <TriangleAlert />
            </IconTile>
            <p className="font-medium text-ink">{b.title ?? "Ловушки"}</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {b.items.map((t, i) => (
              <li key={i} className="rounded-2xl border border-line-strong p-4">
                <p className="font-medium text-ink">
                  <RichText text={t.name} />
                </p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted sm:text-[15px]">
                  <RichText text={t.text} />
                </p>
              </li>
            ))}
          </ul>
        </div>
      );
    case "tip":
      return (
        <div className="flex gap-4 rounded-2xl border border-line-strong bg-canvas p-5">
          <IconTile tone="sat" size="sm">
            <Lightbulb />
          </IconTile>
          <div>
            {b.title && <p className="font-medium text-ink">{b.title}</p>}
            <p className={`${text} ${b.title ? "mt-1" : ""}`}>
              <RichText text={b.text} />
            </p>
          </div>
        </div>
      );
    case "example":
      return <Example b={b} />;
  }
}

function Example({ b }: { b: Extract<CourseBlock, { kind: "example" }> }) {
  const q = b.question;
  return (
    <Card padding="md">
      <p className="text-xs font-medium tracking-wide text-muted uppercase">{b.title ?? "Разобранный пример"}</p>
      <div className="mt-5">
        <Stimulus q={q} />
      </div>
      <p className="mt-5 text-[16px] leading-relaxed font-medium text-ink">
        <RichText text={q.prompt} />
      </p>
      {q.choices && (
        <ul className="mt-4 grid gap-2">
          {q.choices.map((c, i) => (
            <li key={i} className="flex gap-3 rounded-2xl border border-line-strong px-4 py-3 text-[15px] leading-relaxed text-ink">
              <span className="font-semibold">{LETTERS[i]})</span>
              <span>
                <RichText text={c} />
              </span>
            </li>
          ))}
        </ul>
      )}
      <details className="group mt-5 rounded-2xl border border-line-strong">
        <summary className="cursor-pointer list-none px-4 py-3 text-sm font-medium text-ink [&::-webkit-details-marker]:hidden">
          <span className="group-open:hidden">Сначала реши сам, потом нажми — покажу разбор</span>
          <span className="hidden group-open:inline">Разбор</span>
        </summary>
        <div className="border-t border-line-strong px-4 py-4">
          <p className="text-[15px] text-ink">
            Ответ: <b className="font-semibold">
              <RichText text={b.answer} />
            </b>
          </p>
          <ol className="mt-3 space-y-2.5">
            {b.solution.map((s, i) => (
              <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-ink">
                <span aria-hidden="true" className="w-5 shrink-0 font-semibold tabular-nums text-muted">
                  {i + 1}.
                </span>
                <span>
                  <RichText text={s} />
                </span>
              </li>
            ))}
          </ol>
        </div>
      </details>
    </Card>
  );
}

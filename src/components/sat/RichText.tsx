import { Fragment, type ReactNode } from "react";

const TOKEN = /(<frac>.*?<\/frac>|<u>.*?<\/u>|<i>.*?<\/i>|<b>.*?<\/b>|<sup>.*?<\/sup>|<sub>.*?<\/sub>|_{4,})/g;

/**
 * Рендерит простую разметку заданий без dangerouslySetInnerHTML:
 * <u>…</u> — подчёркнуто, <i>…</i> — курсив, <b>…</b> — жирный (теория курса),
 * <sup>…</sup> — степень, <sub>…</sub> — индекс,
 * <frac>числитель|знаменатель</frac> — дробь, ______ — пропуск.
 */
export function RichText({ text }: { text: string }) {
  return <>{render(text)}</>;
}

function render(text: string): ReactNode[] {
  return text
    .split(TOKEN)
    .filter(Boolean)
    .map((part, i) => {
      if (part.startsWith("<frac>")) {
        const [num = "", den = ""] = part.slice(6, -7).split("|");
        return (
          <span key={i} className="mx-0.5 inline-flex flex-col items-center align-middle text-[0.9em] leading-tight">
            <span aria-hidden="true" className="border-b border-current px-0.5">{render(num)}</span>
            <span aria-hidden="true" className="px-0.5">{render(den)}</span>
            <span className="sr-only">
              {" "}
              ({num.replace(/<\/?sup>/g, "")}) / ({den.replace(/<\/?sup>/g, "")})
            </span>
          </span>
        );
      }
      if (part.startsWith("<u>")) {
        return (
          <u key={i} className="decoration-ink decoration-2 underline-offset-4">
            {part.slice(3, -4)}
          </u>
        );
      }
      if (part.startsWith("<i>")) return <i key={i}>{render(part.slice(3, -4))}</i>;
      if (part.startsWith("<b>")) return <b key={i} className="font-semibold">{render(part.slice(3, -4))}</b>;
      if (part.startsWith("<sup>")) return <sup key={i}>{part.slice(5, -6)}</sup>;
      if (part.startsWith("<sub>")) return <sub key={i}>{part.slice(5, -6)}</sub>;
      if (/^_{4,}$/.test(part)) {
        return (
          <span key={i} className="mx-0.5 inline-block w-16 border-b-2 border-ink align-baseline" role="img" aria-label="пропуск">
            {" "}
          </span>
        );
      }
      return <Fragment key={i}>{part}</Fragment>;
    });
}

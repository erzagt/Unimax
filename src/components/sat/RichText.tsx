import { Fragment } from "react";

const TOKEN = /(<u>.*?<\/u>|<i>.*?<\/i>|_{4,})/g;

/**
 * Рендерит простую разметку заданий без dangerouslySetInnerHTML:
 * <u>…</u> — подчёркнуто, <i>…</i> — курсив, ______ — пропуск.
 */
export function RichText({ text }: { text: string }) {
  const parts = text.split(TOKEN).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("<u>")) {
          return (
            <u key={i} className="decoration-ink decoration-2 underline-offset-4">
              {part.slice(3, -4)}
            </u>
          );
        }
        if (part.startsWith("<i>")) return <i key={i}>{part.slice(3, -4)}</i>;
        if (/^_{4,}$/.test(part)) {
          return (
            <span key={i} className="mx-0.5 inline-block w-16 border-b-2 border-ink align-baseline" role="img" aria-label="пропуск">
              {" "}
            </span>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

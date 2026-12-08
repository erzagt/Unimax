import { Fragment } from "react";

const URL_RE = /(https?:\/\/[^\s<>"]+[^\s<>".,;:!?)\]»])/g;

/** Текст с переносами строк; ссылки становятся кликабельными. */
export function Linkify({ text, className }: { text: string; className?: string }) {
  const parts = text.split(URL_RE);
  return (
    <p className={className ?? "whitespace-pre-line"}>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <a
            key={i}
            href={part}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="break-all text-ink underline underline-offset-4 hover:no-underline"
          >
            {part}
          </a>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </p>
  );
}

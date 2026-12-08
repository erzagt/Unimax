import { Fragment } from "react";
import { shortUrl } from "@/lib/cabinet/shared";

const URL_RE = /(https?:\/\/[^\s<>"]+[^\s<>".,;:!?)\]»])/g;

/** Текст с переносами строк; ссылки становятся кликабельными. `short` — показывать домен вместо полной ссылки. */
export function Linkify({ text, className, short }: { text: string; className?: string; short?: boolean }) {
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
            title={short ? part : undefined}
            className="break-all text-ink underline underline-offset-4 hover:no-underline"
          >
            {short ? shortUrl(part) : part}
          </a>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </p>
  );
}

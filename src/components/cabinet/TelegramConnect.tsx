"use client";

import { useState, useTransition } from "react";
import { BellRing, ExternalLink, Loader2 } from "lucide-react";
import { Button, Card } from "@/components/ui";
import { createTelegramLink, unlinkTelegram } from "@/app/dashboard/telegram/actions";

/** Карточка «Напоминания в Telegram»: подключить через одноразовую ссылку на бота или отключить. */
export function TelegramConnect({ linked }: { linked: boolean }) {
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLinked, setLinked] = useState(linked);
  const [pending, start] = useTransition();

  return (
    <Card padding="sm" className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <BellRing aria-hidden="true" className="size-5 shrink-0 text-muted" />
      <div className="min-w-0 flex-1">
        <p className="font-medium text-ink">{isLinked ? "Напоминания в Telegram включены" : "Напоминания в Telegram"}</p>
        <p className="mt-0.5 text-sm text-muted">
          {isLinked
            ? "Утром — план на день, перед уроком — ссылка на звонок."
            : url
              ? "Открой бота и нажми «Старт» — ссылка действует 30 минут."
              : "Утром — уроки и домашка на сегодня, перед уроком — ссылка на звонок."}
        </p>
        <p role="status" aria-live="polite" className="text-sm text-danger">
          {error}
        </p>
      </div>
      {isLinked ? (
        <Button
          variant="secondary"
          size="sm"
          disabled={pending}
          onClick={() =>
            start(async () => {
              const r = await unlinkTelegram();
              if (r.ok) setLinked(false);
              else setError(r.error);
            })
          }
        >
          Отключить
        </Button>
      ) : url ? (
        <Button href={url} target="_blank" rel="noopener noreferrer" size="sm" icon={<ExternalLink aria-hidden="true" className="size-4" />}>
          Открыть бота
        </Button>
      ) : (
        <Button
          size="sm"
          disabled={pending}
          iconLeft={pending ? <Loader2 aria-hidden="true" className="size-4 animate-spin" /> : undefined}
          onClick={() =>
            start(async () => {
              setError(null);
              const r = await createTelegramLink();
              if (r.ok && r.url) setUrl(r.url);
              else if (!r.ok) setError(r.error);
            })
          }
        >
          Подключить Telegram
        </Button>
      )}
    </Card>
  );
}

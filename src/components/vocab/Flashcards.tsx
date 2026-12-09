"use client";

import { useCallback, useEffect, useState, useTransition } from "react";
import { ArrowRight, Check, RotateCcw, Sparkles, Volume2 } from "lucide-react";
import { Badge, Button, Card } from "@/components/ui";
import { markWord } from "@/app/dashboard/vocab/actions";
import { POS_LABELS, type DeckCard } from "@/lib/vocab/types";
import { cn } from "@/lib/utils";
import { Highlighted } from "./Highlighted";

/** Произнести слово голосом браузера (если поддерживается). */
function speak(text: string) {
  try {
    const synth = window.speechSynthesis;
    if (!synth) return;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = 0.9;
    synth.speak(u);
  } catch {
    // нет синтеза речи — просто молчим
  }
}

/**
 * Карточки дня. Нажатие (или пробел) переворачивает карточку.
 * «Помню» — слово уходит в «Мои слова»; «Ещё учу» — один раз вернётся в конец сегодняшней колоды
 * и придёт на повтор в другой день. Клавиши: ← / 1 — «Ещё учу», → / 2 — «Помню».
 */
export function Flashcards({ cards, doneBefore, total }: { cards: DeckCard[]; doneBefore: number; total: number }) {
  const [queue, setQueue] = useState(cards);
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState(doneBefore);
  const [requeued, setRequeued] = useState<Set<string>>(() => new Set());
  const [knownToday, setKnownToday] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [, start] = useTransition();
  const [canSpeak, setCanSpeak] = useState(false);
  const card = queue[0];

  useEffect(() => {
    // Синтез речи есть только в браузере — узнаём после гидратации
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCanSpeak(typeof window !== "undefined" && "speechSynthesis" in window);
  }, []);

  const answer = useCallback(
    (result: "known" | "learning") => {
      if (!card) return;
      setError(null);
      start(async () => {
        const res = await markWord({ word: card.key, result });
        if (!res.ok) setError(res.error);
      });
      const again = result === "learning" && !requeued.has(card.key);
      setQueue((q) => (again ? [...q.slice(1), q[0]] : q.slice(1)));
      if (again) setRequeued((s) => new Set(s).add(card.key));
      else setDone((d) => d + 1);
      if (result === "known") setKnownToday((n) => n + 1);
      setFlipped(false);
    },
    [card, requeued],
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!card || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === " " || e.key === "Enter") {
        if ((e.target as HTMLElement)?.closest?.("button, a")) return;
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === "ArrowLeft" || e.key === "1") answer("learning");
      else if (e.key === "ArrowRight" || e.key === "2") answer("known");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [answer, card]);

  if (!card) {
    return (
      <Card tone="dark" padding="lg" className="text-center">
        <Sparkles aria-hidden="true" className="mx-auto size-8" />
        <h2 className="mt-4 font-serif text-3xl">{total === 0 ? "Все слова пройдены" : "На сегодня всё!"}</h2>
        <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-canvas/80">
          {total === 0
            ? "Ты открыл весь словарь. Повторяй «Мои слова», чтобы не забывать."
            : `Карточек пройдено: ${done} из ${total}${knownToday ? `, запомнено сегодня: ${knownToday}` : ""}. Новые слова откроются завтра.`}
        </p>
        <Button href="/dashboard/vocab/known" variant="inverse" className="mt-6" icon={<ArrowRight aria-hidden="true" className="size-4" />}>
          Мои слова
        </Button>
      </Card>
    );
  }

  const position = Math.min(done + 1, total);
  return (
    <section aria-label="Карточки дня" className="mx-auto grid w-full max-w-xl gap-5">
      <div className="flex items-center justify-between gap-3 text-sm text-muted">
        <span className="tabular-nums">
          Карточка {position} из {total}
        </span>
        <span className="flex items-center gap-2">
          {card.kind === "review" && <Badge tone="outline">Повтор</Badge>}
          {requeued.has(card.key) && <Badge tone="outline">Ещё раз</Badge>}
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-line" aria-hidden="true">
        <div className="h-full rounded-full bg-ink transition-[width] duration-300" style={{ width: `${(done / Math.max(1, total)) * 100}%` }} />
      </div>

      {/* Карточка: лицо — слово, оборот — перевод, определение, пример */}
      <div className="perspective-distant">
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          aria-label={flipped ? `${card.word}: ${card.ru}. Нажми, чтобы снова увидеть слово` : `${card.word}. Нажми, чтобы увидеть перевод`}
          className={cn(
            "relative grid min-h-80 w-full text-left transition-transform duration-500 ease-out transform-3d motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink",
            flipped && "rotate-y-180",
          )}
        >
          <span className="col-start-1 row-start-1 flex flex-col items-center justify-center rounded-card border border-line/70 bg-surface p-8 text-center shadow-soft backface-hidden">
            <span className="font-serif text-5xl font-medium text-ink sm:text-6xl">{card.word}</span>
            <span className="mt-3 text-sm text-muted">
              {card.pos} · {POS_LABELS[card.pos] ?? ""}
            </span>
            <span className="mt-8 inline-flex items-center gap-2 text-xs text-muted">
              <RotateCcw aria-hidden="true" className="size-3.5" /> Нажми или пробел — перевернуть
            </span>
          </span>
          <span className="col-start-1 row-start-1 flex rotate-y-180 flex-col justify-center rounded-card border border-line/70 bg-surface p-6 shadow-soft backface-hidden sm:p-8">
            <span className="flex items-baseline justify-between gap-3">
              <span className="font-serif text-3xl font-medium text-ink">{card.word}</span>
              <span className="text-xs text-muted">{card.pos}</span>
            </span>
            <span className="mt-2 text-xl font-medium text-ink">{card.ru}</span>
            <span className="mt-4 text-[15px] leading-relaxed text-muted">{card.def}</span>
            <span className="mt-4 rounded-2xl bg-canvas p-4 text-[15px] leading-relaxed text-ink italic">
              <Highlighted text={card.ex} word={card.key} />
            </span>
          </span>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Button type="button" variant="secondary" size="lg" onClick={() => answer("learning")} iconLeft={<RotateCcw aria-hidden="true" className="size-4" />}>
          Ещё учу
        </Button>
        <Button type="button" size="lg" onClick={() => answer("known")} iconLeft={<Check aria-hidden="true" className="size-4" />}>
          Помню
        </Button>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
        {canSpeak ? (
          <button
            type="button"
            onClick={() => speak(card.word)}
            className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 hover:text-ink focus-visible:outline-2 focus-visible:outline-ink"
          >
            <Volume2 aria-hidden="true" className="size-4" /> Произношение
          </button>
        ) : (
          <span />
        )}
        <span className="hidden sm:inline">Клавиши: ← ещё учу · → помню</span>
      </div>
      {error && (
        <p role="alert" className="text-center text-sm font-medium text-danger">
          {error}
        </p>
      )}
    </section>
  );
}

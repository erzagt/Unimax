"use client";

import { useMemo, useState, useTransition } from "react";
import { RotateCcw, Search } from "lucide-react";
import { Button, Card, Input } from "@/components/ui";
import { unlearnWord } from "@/app/dashboard/vocab/actions";
import { formatDateOnly } from "@/lib/cabinet/shared";
import type { VocabWord } from "@/lib/vocab/types";
import { cn } from "@/lib/utils";
import { Highlighted } from "./Highlighted";

export type KnownWord = VocabWord & { knownAt: string | null };

/** Выученные слова: поиск, сортировка (по алфавиту / недавние), группы по буквам, возврат в изучение. */
export function KnownWords({ initial }: { initial: KnownWord[] }) {
  const [words, setWords] = useState(initial);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"abc" | "recent">("abc");
  const [error, setError] = useState<string | null>(null);
  const [, start] = useTransition();

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? words.filter((w) => w.key.includes(q) || w.ru.toLowerCase().includes(q) || w.def.toLowerCase().includes(q))
      : words;
    return [...list].sort((a, b) =>
      sort === "abc" ? a.key.localeCompare(b.key) : (b.knownAt ?? "").localeCompare(a.knownAt ?? ""),
    );
  }, [words, query, sort]);

  const groups = useMemo(() => {
    if (sort !== "abc") return [{ letter: "", items: shown }];
    const m = new Map<string, KnownWord[]>();
    for (const w of shown) {
      const l = w.key[0].toUpperCase();
      m.set(l, [...(m.get(l) ?? []), w]);
    }
    return [...m.entries()].map(([letter, items]) => ({ letter, items }));
  }, [shown, sort]);

  function unlearn(w: KnownWord) {
    setError(null);
    setWords((list) => list.filter((x) => x.key !== w.key));
    start(async () => {
      const res = await unlearnWord({ word: w.key });
      if (!res.ok) {
        setError(res.error);
        setWords((list) => [...list, w]);
      }
    });
  }

  if (words.length === 0) {
    return (
      <Card padding="lg" className="text-center text-[15px] leading-relaxed text-muted">
        Пока здесь пусто. Отмечай «Помню» на карточках дня — слова будут собираться здесь.
      </Card>
    );
  }

  return (
    <div className="grid gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <Input
          name="q"
          label="Поиск"
          placeholder="Слово, перевод или определение"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          wrapperClassName="flex-1"
          suffix={<Search aria-hidden="true" className="mr-2.5 size-4 text-muted" />}
        />
        <div role="radiogroup" aria-label="Сортировка" className="grid h-12 grid-cols-2 gap-1 rounded-full border border-line bg-surface/70 p-1">
          {(
            [
              ["abc", "А–Я"],
              ["recent", "Недавние"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={sort === id}
              onClick={() => setSort(id)}
              className={cn(
                "rounded-full px-4 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-ink",
                sort === id ? "bg-ink text-canvas" : "text-ink hover:bg-canvas",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {sort === "abc" && !query && groups.length > 1 && (
        <nav aria-label="Буквы" className="flex flex-wrap gap-1.5">
          {groups.map((g) => (
            <a
              key={g.letter}
              href={`#letter-${g.letter}`}
              className="inline-flex size-8 items-center justify-center rounded-full border border-line-strong text-sm text-ink hover:border-ink"
            >
              {g.letter}
            </a>
          ))}
        </nav>
      )}

      {error && (
        <p role="alert" className="text-sm font-medium text-danger">
          {error}
        </p>
      )}
      {shown.length === 0 && <p className="text-sm text-muted">Ничего не нашлось.</p>}

      {groups.map((g) => (
        <section key={g.letter || "all"} id={g.letter ? `letter-${g.letter}` : undefined} className="scroll-mt-24">
          {g.letter && <h2 className="mb-3 font-serif text-3xl text-ink">{g.letter}</h2>}
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {g.items.map((w) => (
              <li key={w.key}>
                <Card padding="md" className="flex h-full flex-col">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="font-serif text-2xl font-medium text-ink">{w.word}</p>
                    <span className="text-xs text-muted">{w.pos}</span>
                  </div>
                  <p className="mt-1 font-medium text-ink">{w.ru}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{w.def}</p>
                  <p className="mt-3 rounded-2xl bg-canvas p-3 text-sm leading-relaxed text-ink italic">
                    <Highlighted text={w.ex} word={w.key} />
                  </p>
                  <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                    <span className="text-xs text-muted">{w.knownAt ? `выучено ${formatDateOnly(w.knownAt.slice(0, 10))}` : ""}</span>
                    <Button type="button" variant="ghost" size="sm" onClick={() => unlearn(w)} iconLeft={<RotateCcw aria-hidden="true" className="size-3.5" />}>
                      Вернуть
                    </Button>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

import type { Metadata } from "next";
import { ArrowRight, BookmarkCheck } from "lucide-react";
import { Button, Card } from "@/components/ui";
import { CabinetFrame, PageTitle } from "@/components/cabinet/CabinetFrame";
import { Flashcards } from "@/components/vocab/Flashcards";
import type { Session } from "@/lib/auth";
import { loadDeck } from "@/lib/vocab/daily";
import { DAILY_NEW, DAILY_REVIEW } from "@/lib/vocab/types";
import { VOCAB } from "@/lib/vocab/words";
import { plural } from "@/lib/utils";

export const metadata: Metadata = {
  title: "SAT Vocab — кабинет UniMax",
  robots: { index: false, follow: false },
};

export default function VocabPage() {
  return (
    <CabinetFrame
      active="vocab"
      next="/dashboard/vocab"
      needsCabinet
      lockedTitle="SAT Vocab"
      render={(s) => <Vocab session={s} />}
    />
  );
}

async function Vocab({ session }: { session: Session }) {
  let deck;
  try {
    deck = await loadDeck(session.user.id);
  } catch (e) {
    console.error("[vocab] loadDeck:", e instanceof Error ? e.message : e);
    return (
      <Card padding="lg" className="max-w-xl text-[15px] text-muted">
        Словарь пока недоступен. Если ты админ — выполни миграцию <code>20261217000001_vocab.sql</code> в Supabase.
      </Card>
    );
  }
  const words = (n: number) => `${n} ${plural(n, ["слово", "слова", "слов"])}`;

  return (
    <div className="grid gap-8">
      <PageTitle
        title="SAT"
        italic="Vocab"
        text={`Каждый день — до ${DAILY_NEW} новых слов в твоём личном порядке и до ${DAILY_REVIEW} на повтор. «Помню» — слово уходит в «Мои слова» и больше не попадётся. «Ещё учу» — вернётся на повтор в другой день.`}
        action={
          <Button
            href="/dashboard/vocab/known"
            variant="secondary"
            iconLeft={<BookmarkCheck aria-hidden="true" className="size-4" />}
            icon={<ArrowRight aria-hidden="true" className="size-4" />}
          >
            Мои слова · {deck.known}
          </Button>
        }
      />

      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <Card padding="sm">
          <p className="text-xs text-muted">Запомнено</p>
          <p className="mt-1 font-serif text-2xl text-ink tabular-nums sm:text-3xl">
            {deck.known}
            <span className="text-sm text-muted sm:text-lg"> / {VOCAB.length}</span>
          </p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line" aria-hidden="true">
            <div className="h-full rounded-full bg-ink" style={{ width: `${Math.round((deck.known / VOCAB.length) * 100)}%` }} />
          </div>
        </Card>
        <Card padding="sm">
          <p className="text-xs text-muted">Сегодня</p>
          <p className="mt-1 font-serif text-2xl text-ink tabular-nums sm:text-3xl">
            {deck.done}
            <span className="text-sm text-muted sm:text-lg"> / {deck.total}</span>
          </p>
          <p className="mt-1 hidden text-xs text-muted sm:block">карточек пройдено</p>
        </Card>
        <Card padding="sm">
          <p className="text-xs text-muted">Не открыто</p>
          <p className="mt-1 font-serif text-2xl text-ink tabular-nums sm:text-3xl">{deck.unseen}</p>
          <p className="mt-1 hidden text-xs text-muted sm:block">{deck.unseen ? `≈ ${Math.ceil(deck.unseen / DAILY_NEW)} дн. по ${DAILY_NEW}` : "все слова открыты"}</p>
        </Card>
      </div>

      <Flashcards key={`${deck.day}:${deck.cards.map((c) => c.key).join(",")}`} cards={deck.cards} doneBefore={deck.done} total={deck.total} />

      <p className="text-center text-xs text-muted">
        Всего в словаре {words(VOCAB.length)}. Новые слова дня открываются в полночь по времени Казахстана.
      </p>
    </div>
  );
}

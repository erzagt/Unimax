import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Card } from "@/components/ui";
import { CabinetFrame, PageTitle } from "@/components/cabinet/CabinetFrame";
import { KnownWords, type KnownWord } from "@/components/vocab/KnownWords";
import type { Session } from "@/lib/auth";
import { loadProgress } from "@/lib/vocab/daily";
import { VOCAB, VOCAB_BY_KEY } from "@/lib/vocab/words";

export const metadata: Metadata = {
  title: "Мои слова — кабинет UniMax",
  robots: { index: false, follow: false },
};

export default function KnownWordsPage() {
  return (
    <CabinetFrame
      active="vocab"
      next="/dashboard/vocab/known"
      needsCabinet
      lockedTitle="SAT Vocab"
      render={(s) => <Known session={s} />}
    />
  );
}

async function Known({ session }: { session: Session }) {
  let rows;
  try {
    rows = await loadProgress(session.user.id);
  } catch {
    return (
      <Card padding="lg" className="max-w-xl text-[15px] text-muted">
        Словарь пока недоступен.
      </Card>
    );
  }
  const words: KnownWord[] = rows
    .filter((r) => r.status === "known")
    .flatMap((r) => {
      const w = VOCAB_BY_KEY.get(r.word);
      return w ? [{ ...w, knownAt: r.known_at }] : [];
    });

  return (
    <div className="grid gap-8">
      <Link href="/dashboard/vocab" className="inline-flex w-fit items-center gap-2 text-sm text-muted hover:text-ink">
        <ArrowLeft aria-hidden="true" className="size-4" /> Карточки дня
      </Link>
      <PageTitle
        title="Мои"
        italic="слова"
        text={`Все слова, которые ты отметил «Помню»: ${words.length} из ${VOCAB.length}. Если слово забылось — верни его в изучение, и оно снова придёт на повтор.`}
      />
      <KnownWords initial={words} />
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Plus } from "lucide-react";
import { Badge, Button, Card } from "@/components/ui";
import { CabinetFrame, Empty, PageTitle } from "@/components/cabinet/CabinetFrame";
import type { Session } from "@/lib/auth";
import { ESSAY_STATUS_LABELS, ESSAY_TONES, formatDateTime, wordCount, type Essay } from "@/lib/cabinet/shared";
import { plural } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Эссе — кабинет UniMax",
  robots: { index: false, follow: false },
};

export default function EssaysPage() {
  return (
    <CabinetFrame
      active="essays"
      next="/dashboard/essays"
      needsCabinet
      lockedTitle="Эссе с разбором наставника"
      render={(s) => <Essays session={s} />}
    />
  );
}

async function Essays({ session }: { session: Session }) {
  const { data } = await session.supabase
    .from("essays")
    .select("id, title, body, status, updated_at")
    .eq("student_id", session.user.id)
    .order("updated_at", { ascending: false });
  const essays = (data ?? []) as Pick<Essay, "id" | "title" | "body" | "status" | "updated_at">[];

  return (
    <>
      <PageTitle
        title="Эссе"
        italic="с разбором."
        text="Пиши здесь черновики и отправляй наставнику. Разбор — это комментарии и вопросы к твоему тексту: эссе за тебя никто не пишет."
        action={
          <Button href="/dashboard/essays/new" iconLeft={<Plus aria-hidden="true" className="size-4" />}>
            Новое эссе
          </Button>
        }
      />
      <div className="mt-8">
        {essays.length === 0 ? (
          <Empty>Пока нет ни одного эссе. Начни с черновика — даже 100 слов достаточно для первого разбора.</Empty>
        ) : (
          <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {essays.map((e) => {
              const words = wordCount(e.body);
              return (
                <li key={e.id}>
                  <Link
                    href={`/dashboard/essays/${e.id}`}
                    className="group block h-full rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                  >
                    <Card padding="sm" className="flex h-full items-center gap-4 transition-colors group-hover:border-ink/30">
                      <div className="min-w-0 flex-1">
                        <Badge tone={ESSAY_TONES[e.status]}>{ESSAY_STATUS_LABELS[e.status]}</Badge>
                        <p className="mt-2 truncate font-serif text-xl text-ink">{e.title}</p>
                        <p className="mt-1 text-xs text-muted">
                          {words} {plural(words, ["слово", "слова", "слов"])} · изменено {formatDateTime(e.updated_at)}
                        </p>
                      </div>
                      <ChevronRight aria-hidden="true" className="size-5 shrink-0 text-muted" />
                    </Card>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </>
  );
}

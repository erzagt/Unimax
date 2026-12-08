import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageSquareText } from "lucide-react";
import { Badge, Card, Heading } from "@/components/ui";
import { CabinetFrame } from "@/components/cabinet/CabinetFrame";
import { Linkify } from "@/components/cabinet/Linkify";
import { DeleteEssayButton, EssayEditor } from "@/components/cabinet/StudentForms";
import type { Session } from "@/lib/auth";
import { ESSAY_COLUMNS, ESSAY_STATUS_LABELS, ESSAY_TONES, formatDateTime, type Essay } from "@/lib/cabinet/shared";

export const metadata: Metadata = {
  title: "Эссе — кабинет UniMax",
  robots: { index: false, follow: false },
};

export default function EssayPage({ params }: PageProps<"/dashboard/essays/[id]">) {
  return (
    <CabinetFrame
      active="essays"
      next="/dashboard/essays"
      needsCabinet
      lockedTitle="Эссе с разбором наставника"
      render={async (s) => <EssayView session={s} id={(await params).id} />}
    />
  );
}

async function EssayView({ session, id }: { session: Session; id: string }) {
  const isNew = id === "new";
  if (!isNew && !/^[0-9a-f-]{36}$/i.test(id)) notFound();

  let essay: Essay | null = null;
  if (!isNew) {
    const { data } = await session.supabase
      .from("essays")
      .select(ESSAY_COLUMNS)
      .eq("id", id)
      .eq("student_id", session.user.id)
      .maybeSingle<Essay>();
    if (!data) notFound();
    essay = data;
  }

  return (
    <div className="max-w-[820px]">
      <Link href="/dashboard/essays" className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
        <ArrowLeft aria-hidden="true" className="size-4" /> Все эссе
      </Link>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {essay ? (
            <Badge tone={ESSAY_TONES[essay.status]}>{ESSAY_STATUS_LABELS[essay.status]}</Badge>
          ) : (
            <Badge tone="outline">Новое</Badge>
          )}
          {essay?.submitted_at && essay.status === "submitted" && (
            <span className="text-xs text-muted">отправлено {formatDateTime(essay.submitted_at)}</span>
          )}
        </div>
        {essay && essay.status !== "submitted" && <DeleteEssayButton id={essay.id} />}
      </div>
      <Heading as="h1" title={essay?.title ?? "Новое эссе"} className="mt-3 text-4xl leading-tight sm:text-5xl" />

      {essay?.feedback && (
        <Card tone="dark" padding="md" className="mt-6">
          <p className="flex items-center gap-2 text-sm text-canvas/70">
            <MessageSquareText aria-hidden="true" className="size-4" />
            {essay.status === "reviewed" ? "Разбор наставника" : "Разбор прошлой версии"}
            {essay.reviewed_at && <> · {formatDateTime(essay.reviewed_at)}</>}
          </p>
          <Linkify text={essay.feedback} className="mt-3 text-[15px] leading-relaxed whitespace-pre-line [&_a]:text-canvas" />
        </Card>
      )}

      <Card padding="md" className="mt-6">
        <EssayEditor
          essay={
            essay
              ? { id: essay.id, title: essay.title, prompt: essay.prompt, body: essay.body, status: essay.status }
              : undefined
          }
        />
      </Card>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Badge, Card, Container, Heading } from "@/components/ui";
import { AdminFrame, type AdminAuth } from "@/components/admin/AdminFrame";
import { ReviewForm } from "@/components/admin/SchoolForms";
import { profileNames } from "@/lib/cabinet/admin-queries";
import { ESSAY_COLUMNS, ESSAY_STATUS_LABELS, ESSAY_TONES, formatDateTime, wordCount, type Essay } from "@/lib/cabinet/shared";

export const metadata: Metadata = {
  title: "Эссе — админка UniMax",
  robots: { index: false, follow: false },
};

export default function SchoolEssayPage({ params }: PageProps<"/admin/school/essays/[id]">) {
  return (
    <AdminFrame
      active="school"
      next="/admin/school/essays"
      render={async (auth) => <EssayReview auth={auth} id={(await params).id} />}
    />
  );
}

async function EssayReview({ auth, id }: { auth: AdminAuth; id: string }) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { data: e } = await auth.supabase.from("essays").select(ESSAY_COLUMNS).eq("id", id).maybeSingle<Essay>();
  if (!e || e.status === "draft") notFound();
  const names = await profileNames(auth.supabase, [e.student_id]);

  return (
    <Container className="max-w-[860px] py-8 sm:py-10">
      <Link href="/admin/school/essays" className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
        <ArrowLeft aria-hidden="true" className="size-4" /> Все эссе
      </Link>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Badge tone={ESSAY_TONES[e.status]}>{ESSAY_STATUS_LABELS[e.status]}</Badge>
        <Link href={`/admin/users/${e.student_id}`} className="text-sm text-ink underline-offset-4 hover:underline">
          {names.get(e.student_id) ?? "Ученик"}
        </Link>
        {e.submitted_at && <span className="text-xs text-muted">отправлено {formatDateTime(e.submitted_at)}</span>}
      </div>
      <Heading as="h1" title={e.title} className="mt-3 text-4xl sm:text-5xl" />

      {e.prompt && (
        <Card padding="md" className="mt-6">
          <p className="text-xs font-semibold tracking-wide text-muted uppercase">Тема / промпт</p>
          <p className="mt-2 text-[15px] leading-relaxed whitespace-pre-line text-ink">{e.prompt}</p>
        </Card>
      )}

      <Card padding="lg" className="mt-6">
        <p className="mb-4 text-xs text-muted">{wordCount(e.body)} слов</p>
        <div className="font-serif text-[18px] leading-relaxed whitespace-pre-line text-ink">{e.body}</div>
      </Card>

      <Card padding="md" className="mt-6">
        <ReviewForm id={e.id} kind="essay" feedback={e.feedback} />
      </Card>
    </Container>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Badge, Card, Container, Heading } from "@/components/ui";
import { ActionForm } from "@/components/admin/ActionForm";
import { AdminFrame, type AdminAuth } from "@/components/admin/AdminFrame";
import { AssignmentForm, ReviewForm } from "@/components/admin/SchoolForms";
import { Linkify } from "@/components/cabinet/Linkify";
import { profileNames } from "@/lib/cabinet/admin-queries";
import {
  ASSIGNMENT_COLUMNS,
  formatDateTime,
  SUBMISSION_COLUMNS,
  SUBMISSION_STATUS_LABELS,
  type Assignment,
  type Submission,
} from "@/lib/cabinet/shared";
import { deleteAssignment } from "../../actions";

export const metadata: Metadata = {
  title: "Задание — админка UniMax",
  robots: { index: false, follow: false },
};

export default function SchoolAssignmentPage({ params }: PageProps<"/admin/school/homework/[id]">) {
  return (
    <AdminFrame
      active="school"
      next="/admin/school/homework"
      render={async (auth) => <AssignmentView auth={auth} id={(await params).id} />}
    />
  );
}

async function AssignmentView({ auth, id }: { auth: AdminAuth; id: string }) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const [{ data: a }, { data: subs }, { data: students }] = await Promise.all([
    auth.supabase.from("assignments").select(ASSIGNMENT_COLUMNS).eq("id", id).maybeSingle<Assignment>(),
    auth.supabase.from("submissions").select(SUBMISSION_COLUMNS).eq("assignment_id", id).order("submitted_at"),
    auth.supabase
      .from("profiles")
      .select("id")
      .eq("role", "student")
      .eq("access", "active")
      .is("blocked_at", null),
  ]);
  if (!a) notFound();
  const submissions = ((subs ?? []) as Submission[]).sort((x, y) => (x.status === y.status ? 0 : x.status === "submitted" ? -1 : 1));
  const names = await profileNames(auth.supabase, [
    ...submissions.map((s) => s.student_id),
    ...(students ?? []).map((s) => s.id as string),
  ]);
  const done = new Set(submissions.map((s) => s.student_id));
  const missing = (students ?? []).map((s) => s.id as string).filter((sid) => !done.has(sid));

  return (
    <Container className="max-w-[920px] py-8 sm:py-10">
      <Link href="/admin/school/homework" className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
        <ArrowLeft aria-hidden="true" className="size-4" /> Все задания
      </Link>
      <Heading as="h1" title={a.title} className="mt-4 text-4xl sm:text-5xl" />

      <h2 className="mt-10 mb-3 text-sm font-medium text-muted">Работы · {submissions.length}</h2>
      {submissions.length === 0 ? (
        <Card padding="md" className="text-sm text-muted">
          Пока никто не сдал.
        </Card>
      ) : (
        <ul className="grid gap-4">
          {submissions.map((s) => (
            <li key={s.id}>
              <Card padding="md">
                <div className="flex flex-wrap items-center gap-2">
                  <Link href={`/admin/users/${s.student_id}`} className="font-medium text-ink underline-offset-4 hover:underline">
                    {names.get(s.student_id) ?? "Ученик"}
                  </Link>
                  <Badge tone={s.status === "reviewed" ? "ielts" : "dark"}>{SUBMISSION_STATUS_LABELS[s.status]}</Badge>
                  <span className="text-xs text-muted">сдано {formatDateTime(s.submitted_at)}</span>
                </div>
                {s.answer && (
                  <Linkify text={s.answer} className="mt-4 rounded-2xl bg-canvas p-4 text-[15px] leading-relaxed whitespace-pre-line text-ink" />
                )}
                {s.link && (
                  <a
                    href={s.link}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="mt-3 inline-flex items-center gap-1 text-sm break-all text-ink underline underline-offset-4"
                  >
                    {s.link} <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />
                  </a>
                )}
                <div className="mt-5">
                  <ReviewForm id={s.id} kind="submission" feedback={s.feedback} />
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}

      {missing.length > 0 && (
        <p className="mt-4 text-sm text-muted">
          Не сдали: {missing.map((sid) => names.get(sid) ?? "ученик").join(", ")}
        </p>
      )}

      <details className="mt-10 rounded-card border border-line/70 bg-surface shadow-soft">
        <summary className="cursor-pointer list-none p-5 font-medium text-ink [&::-webkit-details-marker]:hidden">
          Изменить задание
        </summary>
        <div className="space-y-5 border-t border-line p-5">
          <AssignmentForm assignment={a} />
          <ActionForm
            action={deleteAssignment}
            fields={{ id: a.id }}
            label="Удалить задание"
            variant="danger"
            confirmText={`Удалить задание «${a.title}» вместе со всеми сданными работами?`}
          />
        </div>
      </details>
    </Container>
  );
}

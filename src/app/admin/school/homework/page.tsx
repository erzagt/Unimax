import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Plus } from "lucide-react";
import { Badge, Card, Container } from "@/components/ui";
import { AdminFrame, type AdminAuth } from "@/components/admin/AdminFrame";
import { AssignmentForm } from "@/components/admin/SchoolForms";
import { SchoolNav } from "@/components/admin/SchoolNav";
import { activeStudentIds, pendingCounts } from "@/lib/cabinet/admin-queries";
import { publishedMocks } from "@/lib/sat/bank";
import { ASSIGNMENT_COLUMNS, formatDateTime, TRACK_LABELS, TRACK_TONES, type Assignment } from "@/lib/cabinet/shared";

export const metadata: Metadata = {
  title: "Задания — админка UniMax",
  robots: { index: false, follow: false },
};

export default function SchoolHomeworkPage() {
  return <AdminFrame allowTeacher active="school" next="/admin/school/homework" render={(auth) => <Homework auth={auth} />} />;
}

async function Homework({ auth }: { auth: AdminAuth }) {
  const [{ data }, { data: subs }, counts, studentIds, mocks] = await Promise.all([
    auth.supabase.from("assignments").select(ASSIGNMENT_COLUMNS).order("created_at", { ascending: false }).limit(500),
    auth.supabase.from("submissions").select("assignment_id, status"),
    pendingCounts(auth.supabase),
    activeStudentIds(),
    auth.tracks.includes("sat") ? publishedMocks() : Promise.resolve([]),
  ]);
  const students = studentIds.length;
  const assignments = ((data ?? []) as Assignment[]).filter((a) => auth.tracks.includes(a.track));
  const stats = new Map<string, { submitted: number; reviewed: number }>();
  for (const s of subs ?? []) {
    const k = s.assignment_id as string;
    const cur = stats.get(k) ?? { submitted: 0, reviewed: 0 };
    if (s.status === "reviewed") cur.reviewed++;
    else cur.submitted++;
    stats.set(k, cur);
  }

  return (
    <Container className="py-8 sm:py-10">
      <SchoolNav active="homework" badges={counts} tracks={auth.tracks} teacher={auth.role !== "admin"} />
      <p className="mt-3 max-w-2xl text-sm text-muted">
        Задание видят все ученики с оплаченным доступом (сейчас: {students ?? 0}). Сданные работы проверяются в
        карточке задания.
      </p>

      <details className="mt-8 rounded-card border border-line/70 bg-surface shadow-soft" open={assignments.length === 0}>
        <summary className="flex cursor-pointer list-none items-center gap-2 p-5 font-medium text-ink [&::-webkit-details-marker]:hidden">
          <Plus aria-hidden="true" className="size-4" /> Новое задание
        </summary>
        <div className="border-t border-line p-5">
          <AssignmentForm tracks={auth.tracks} mocks={mocks} />
        </div>
      </details>

      <ul className="mt-8 grid gap-3">
        {assignments.map((a) => {
          const st = stats.get(a.id) ?? { submitted: 0, reviewed: 0 };
          return (
            <li key={a.id}>
              <Link
                href={`/admin/school/homework/${a.id}`}
                className="group block rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                <Card padding="sm" className="flex items-center gap-4 transition-colors group-hover:border-ink/30">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={TRACK_TONES[a.track]}>{TRACK_LABELS[a.track]}</Badge>
                      {a.mock_id && <Badge tone="outline">Тест</Badge>}
                      {st.submitted > 0 && <Badge tone="dark">Ждут проверки: {st.submitted}</Badge>}
                    </div>
                    <p className="mt-2 font-medium text-ink">{a.title}</p>
                    <p className="text-xs text-muted">
                      {a.due_at ? `Срок: ${formatDateTime(a.due_at)}` : "Без срока"} · сдали {st.submitted + st.reviewed} из{" "}
                      {students ?? 0}
                    </p>
                  </div>
                  <ChevronRight aria-hidden="true" className="size-5 shrink-0 text-muted" />
                </Card>
              </Link>
            </li>
          );
        })}
      </ul>
    </Container>
  );
}

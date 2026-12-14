import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Plus } from "lucide-react";
import { Badge, Card, Container } from "@/components/ui";
import { AdminFrame, type AdminAuth } from "@/components/admin/AdminFrame";
import { AssignmentForm } from "@/components/admin/SchoolForms";
import { SchoolNav } from "@/components/admin/SchoolNav";
import { pendingCounts } from "@/lib/cabinet/admin-queries";
import { groupContext, groupLabel, scopeHas, studentGroups, visibleStudentIds } from "@/lib/cabinet/groups";
import { GroupFilter, groupFilterOf } from "@/components/admin/GroupFilter";
import { publishedMocks } from "@/lib/sat/bank";
import { ASSIGNMENT_COLUMNS, ASSIGNMENT_GROUP_COLUMNS, formatDateTime, TRACK_LABELS, TRACK_TONES, type Assignment } from "@/lib/cabinet/shared";

export const metadata: Metadata = {
  title: "Задания — админка UniMax",
  robots: { index: false, follow: false },
};

export default function SchoolHomeworkPage({ searchParams }: PageProps<"/admin/school/homework">) {
  return (
    <AdminFrame
      allowTeacher
      active="school"
      next="/admin/school/homework"
      render={async (auth) => <Homework auth={auth} group={(await searchParams).group} />}
    />
  );
}

async function Homework({ auth, group }: { auth: AdminAuth; group: string | string[] | undefined }) {
  const ctx = await groupContext(auth);
  const [{ data }, { data: subs }, counts, studentIds, memberOf, mocks] = await Promise.all([
    auth.supabase
      .from("assignments")
      .select(ctx.groups ? ASSIGNMENT_GROUP_COLUMNS : ASSIGNMENT_COLUMNS)
      .order("created_at", { ascending: false })
      .limit(500),
    auth.supabase.from("submissions").select("assignment_id, status"),
    pendingCounts(auth.supabase),
    visibleStudentIds(auth),
    studentGroups(),
    auth.tracks.includes("sat") ? publishedMocks() : Promise.resolve([]),
  ]);
  const filter = groupFilterOf(group, ctx.options);
  const showGroups = ctx.options.length > 1;
  /** Сколько учеников должны сдать задание: ученики его группы. */
  const studentsOf = (a: Assignment) =>
    ctx.groups ? studentIds.filter((id) => (memberOf.get(id) ?? null) === (a.group_id ?? null)).length : studentIds.length;
  const assignments = ((data ?? []) as unknown as Assignment[]).filter(
    (a) =>
      auth.tracks.includes(a.track) &&
      (!ctx.groups || scopeHas(ctx.scope, a.group_id ?? null)) &&
      (filter === undefined || (a.group_id ?? null) === filter),
  );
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
        {ctx.groups && ctx.groups.length > 0
          ? "Задание видят ученики с оплаченным доступом из его группы."
          : `Задание видят все ученики с оплаченным доступом (сейчас: ${studentIds.length}).`}{" "}
        Сданные работы проверяются в карточке задания.
      </p>
      {showGroups && <GroupFilter options={ctx.options} active={filter} basePath="/admin/school/homework" />}

      <details className="mt-8 rounded-card border border-line/70 bg-surface shadow-soft" open={assignments.length === 0}>
        <summary className="flex cursor-pointer list-none items-center gap-2 p-5 font-medium text-ink [&::-webkit-details-marker]:hidden">
          <Plus aria-hidden="true" className="size-4" /> Новое задание
        </summary>
        <div className="border-t border-line p-5">
          <AssignmentForm tracks={auth.tracks} mocks={mocks} groups={ctx.options} />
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
                      {showGroups && <Badge>{groupLabel(ctx.groups, a.group_id)}</Badge>}
                      {a.mock_id && <Badge tone="outline">Тест</Badge>}
                      {st.submitted > 0 && <Badge tone="dark">Ждут проверки: {st.submitted}</Badge>}
                    </div>
                    <p className="mt-2 font-medium text-ink">{a.title}</p>
                    <p className="text-xs text-muted">
                      {a.due_at ? `Срок: ${formatDateTime(a.due_at)}` : "Без срока"} · сдали {st.submitted + st.reviewed} из {studentsOf(a)}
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

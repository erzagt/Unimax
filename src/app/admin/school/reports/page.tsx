import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Badge, Card, Container } from "@/components/ui";
import { AdminFrame, type AdminAuth } from "@/components/admin/AdminFrame";
import { SchoolNav } from "@/components/admin/SchoolNav";
import { pendingCounts, profileNames } from "@/lib/cabinet/admin-queries";
import { visibleStudentIds } from "@/lib/cabinet/groups";
import { REPORT_STAGE_LABELS, type ReportRow } from "@/lib/cabinet/parent-report";
import { formatDateTime } from "@/lib/cabinet/shared";

export const metadata: Metadata = {
  title: "Отчёты родителям — админка UniMax",
  robots: { index: false, follow: false },
};

export default function ReportsPage() {
  return <AdminFrame allowTeacher active="school" next="/admin/school/reports" render={(auth) => <Reports auth={auth} />} />;
}

async function Reports({ auth }: { auth: AdminAuth }) {
  const studentIds = await visibleStudentIds(auth);
  const [names, counts, { data }] = await Promise.all([
    profileNames(studentIds),
    pendingCounts(auth.supabase),
    auth.supabase.from("parent_reports").select("id, student_id, stage, created_at, revoked_at, views").order("created_at", { ascending: false }).limit(1000),
  ]);
  const reports = (data ?? []) as Pick<ReportRow, "id" | "student_id" | "stage" | "created_at" | "revoked_at" | "views">[];
  const students = studentIds
    .map((id) => {
      const own = reports.filter((r) => r.student_id === id && !r.revoked_at);
      return { id, name: names.get(id) ?? "Ученик", count: own.length, last: own[0] };
    })
    .sort((a, b) => a.name.localeCompare(b.name, "ru"));

  return (
    <Container className="py-8 sm:py-10">
      <SchoolNav active="reports" badges={counts} tracks={auth.tracks} teacher={auth.role !== "admin"} />
      <p className="mt-3 max-w-2xl text-sm text-muted">
        Отчёт о прогрессе для родителей — страница по секретной ссылке, без входа в аккаунт. Отправляйте в начале, середине и
        конце курса: посещаемость, пробники, курсы и домашку отчёт соберёт сам, от вас — комментарий.
      </p>

      {students.length === 0 ? (
        <Card padding="md" className="mt-8 text-sm text-muted">
          Учеников с оплаченным доступом пока нет.
        </Card>
      ) : (
        <ul className="mt-8 grid gap-2">
          {students.map((s) => (
            <li key={s.id}>
              <Link
                href={`/admin/school/reports/${s.id}`}
                className="flex items-center gap-3 rounded-card border border-line/70 bg-surface p-4 shadow-soft transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <span className="min-w-0 flex-1 font-medium break-words text-ink">{s.name}</span>
                <span className="shrink-0 text-right text-xs text-muted">
                  {s.last ? (
                    <>
                      <Badge tone="neutral">{REPORT_STAGE_LABELS[s.last.stage]}</Badge>
                      <span className="mt-1 block">{formatDateTime(s.last.created_at)}</span>
                    </>
                  ) : (
                    <Badge tone="outline">Отчётов нет</Badge>
                  )}
                </span>
                <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-muted" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Container>
  );
}

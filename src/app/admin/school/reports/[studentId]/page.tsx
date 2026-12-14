import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Eye } from "lucide-react";
import { Badge, Card, Container, Heading } from "@/components/ui";
import { AdminFrame, type AdminAuth } from "@/components/admin/AdminFrame";
import { CopyReportLink, CreateReportForm, ReportCommentForm, RevokeReportForm } from "@/components/admin/ReportForms";
import { profileNames } from "@/lib/cabinet/admin-queries";
import { visibleStudentIds } from "@/lib/cabinet/groups";
import { REPORT_STAGE_LABELS, REPORT_STAGES, type ReportRow } from "@/lib/cabinet/parent-report";
import { formatDateTime } from "@/lib/cabinet/shared";
import { plural } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Отчёт родителям — админка UniMax",
  robots: { index: false, follow: false },
};

export default function StudentReportsPage({ params }: PageProps<"/admin/school/reports/[studentId]">) {
  return (
    <AdminFrame
      allowTeacher
      active="school"
      next="/admin/school/reports"
      render={async (auth) => <StudentReports auth={auth} studentId={(await params).studentId} />}
    />
  );
}

async function StudentReports({ auth, studentId }: { auth: AdminAuth; studentId: string }) {
  if (!/^[0-9a-f-]{36}$/i.test(studentId)) notFound();
  if (!(await visibleStudentIds(auth)).includes(studentId)) notFound();
  const [names, { data }] = await Promise.all([
    profileNames([studentId]),
    auth.supabase.from("parent_reports").select("*").eq("student_id", studentId).order("created_at", { ascending: false }),
  ]);
  const reports = (data ?? []) as ReportRow[];
  const active = reports.filter((r) => !r.revoked_at);
  const revoked = reports.filter((r) => r.revoked_at);
  // Следующий по порядку этап: начало → середина → конец
  const usedStages = new Set(active.map((r) => r.stage));
  const nextStage = REPORT_STAGES.find((st) => st !== "other" && !usedStages.has(st)) ?? "other";

  return (
    <Container className="py-8 sm:py-10">
      <Link href="/admin/school/reports" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink">
        <ArrowLeft aria-hidden="true" className="size-4" /> Отчёты родителям
      </Link>
      <Heading as="h1" title={names.get(studentId) ?? "Ученик"} className="mt-4 text-3xl sm:text-4xl" />

      <Card padding="md" className="mt-8">
        <h2 className="mb-4 font-medium text-ink">Новый отчёт</h2>
        <CreateReportForm studentId={studentId} defaultStage={nextStage} />
      </Card>

      <h2 className="mt-10 mb-3 text-sm font-medium text-muted">Отчёты · {active.length}</h2>
      {active.length === 0 ? (
        <Card padding="md" className="text-sm text-muted">
          Пока нет — создайте первый отчёт выше.
        </Card>
      ) : (
        <ul className="grid gap-3">
          {active.map((r) => (
            <li key={r.id}>
              <Card padding="md" className="grid gap-5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="dark">{REPORT_STAGE_LABELS[r.stage]}</Badge>
                  <span className="text-sm text-muted">от {formatDateTime(r.created_at)}</span>
                  <span className="inline-flex items-center gap-1 text-xs text-muted">
                    <Eye aria-hidden="true" className="size-3.5" />
                    {r.views ? `${r.views} ${plural(r.views, ["просмотр", "просмотра", "просмотров"])}` : "ещё не открывали"}
                  </span>
                </div>
                <CopyReportLink path={`/report/${r.token}`} />
                <ReportCommentForm id={r.id} comment={r.comment} />
                <div className="border-t border-line pt-4">
                  <RevokeReportForm id={r.id} />
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}

      {revoked.length > 0 && (
        <p className="mt-6 text-xs text-muted">
          Отозванных ссылок: {revoked.length} — они больше не открываются.
        </p>
      )}
    </Container>
  );
}

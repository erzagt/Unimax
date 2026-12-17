import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Download } from "lucide-react";
import { Card, Container, Heading } from "@/components/ui";
import { buttonClasses } from "@/components/ui/Button";
import { AdminFrame, type AdminAuth } from "@/components/admin/AdminFrame";
import { GoalForm } from "@/components/sat/ErrorLogForms";
import { applyFilter, EntriesTable, LogFilters, LossesTable, TestsTable, TypeBreakdown, type LogFilter } from "@/components/sat/ErrorLogView";
import { profileNames } from "@/lib/cabinet/admin-queries";
import { visibleStudentIds } from "@/lib/cabinet/groups";
import { loadErrorLog } from "@/lib/sat/error-log";
import { parseLogFilter } from "@/lib/sat/error-log-filter";

export const metadata: Metadata = {
  title: "Журнал ошибок ученика — админка UniMax",
  robots: { index: false, follow: false },
};

const PAGE = 100;

export default function StudentErrorsPage({ params, searchParams }: PageProps<"/admin/school/errors/[studentId]">) {
  return (
    <AdminFrame
      allowTeacher
      active="school"
      next="/admin/school/errors"
      render={async (auth) => <StudentErrors auth={auth} studentId={(await params).studentId} query={await searchParams} />}
    />
  );
}

async function StudentErrors({
  auth,
  studentId,
  query,
}: {
  auth: AdminAuth;
  studentId: string;
  query: Record<string, string | string[] | undefined>;
}) {
  if (!/^[0-9a-f-]{36}$/i.test(studentId) || !auth.tracks.includes("sat")) notFound();
  if (!(await visibleStudentIds(auth)).includes(studentId)) notFound();
  const [names, log] = await Promise.all([profileNames([studentId]), loadErrorLog(studentId, { forStudent: false })]);
  const name = names.get(studentId) ?? "Ученик";
  const filter: LogFilter = parseLogFilter(query);
  const base = `/admin/school/errors/${studentId}`;
  const list = applyFilter(log.entries, filter);
  const shown = list.slice(0, PAGE);
  const reviewed = log.entries.filter((e) => e.note && (e.note.error_type || e.note.rule)).length;

  return (
    <Container className="py-8 sm:py-10">
      <Link href="/admin/school/errors" className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
        <ArrowLeft aria-hidden="true" className="size-4" /> Все ученики
      </Link>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Heading as="h1" title="Журнал ошибок" italic={name} className="text-4xl sm:text-5xl" />
          <p className="mt-2 text-sm text-muted">
            Ошибок {log.entries.length} · разобрано учеником {reviewed}
          </p>
        </div>
        {/* Обычная ссылка, не Link: это файл, а не страница */}
        <a href={`${base}/export`} className={buttonClasses("secondary", "sm", "gap-2")}>
          <Download aria-hidden="true" className="size-4" /> Скачать Excel
        </a>
      </div>

      <section aria-labelledby="tests-title" className="mt-10 grid gap-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="tests-title" className="font-serif text-2xl text-ink">
            Пробники
          </h2>
          <GoalForm goal={log.goal} studentId={studentId} />
        </div>
        <TestsTable tests={log.tests} goal={log.goal} staff />
      </section>

      <section aria-labelledby="loss-title" className="mt-10 grid gap-4">
        <h2 id="loss-title" className="font-serif text-2xl text-ink">
          Где теряются баллы
        </h2>
        {log.losses.length === 0 ? (
          <Card padding="md" className="text-sm text-muted">
            Ошибок пока нет.
          </Card>
        ) : (
          <>
            <LossesTable losses={log.losses.slice(0, 12)} hrefFor={(s) => `${base}?skill=${s}`} />
            {log.losses.length > 12 && <p className="text-xs text-muted">Самые проблемные 12 тем. Все темы — на листе «Темы» в Excel.</p>}
            <div className="grid gap-2">
              <h3 className="text-sm font-medium text-muted">Типы ошибок, которые отметил ученик</h3>
              <TypeBreakdown entries={log.entries} />
            </div>
          </>
        )}
      </section>

      <section aria-labelledby="log-title" className="mt-10 grid gap-4">
        <h2 id="log-title" className="font-serif text-2xl text-ink">
          Error Log · {list.length}
        </h2>
        <LogFilters base={base} filter={filter} staff />
        {list.length === 0 ? (
          <Card padding="md" className="text-sm text-muted">
            Ошибок по этому фильтру нет.
          </Card>
        ) : (
          <EntriesTable entries={shown} />
        )}
        {list.length > PAGE && <p className="text-sm text-muted">Показаны последние {PAGE}. Весь журнал — в файле Excel.</p>}
      </section>
    </Container>
  );
}

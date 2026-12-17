import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Card, Container } from "@/components/ui";
import { AdminFrame, type AdminAuth } from "@/components/admin/AdminFrame";
import { SchoolNav } from "@/components/admin/SchoolNav";
import { pendingCounts, profileNames } from "@/lib/cabinet/admin-queries";
import { visibleStudentIds } from "@/lib/cabinet/groups";
import { loadErrorLog, logSummary, type MockCache } from "@/lib/sat/error-log";
import { rangeText, SKILL_EN } from "@/lib/sat/error-log-shared";

export const metadata: Metadata = {
  title: "Журнал ошибок — админка UniMax",
  robots: { index: false, follow: false },
};

export default function ErrorsPage() {
  return <AdminFrame allowTeacher active="school" next="/admin/school/errors" render={(auth) => <Errors auth={auth} />} />;
}

async function Errors({ auth }: { auth: AdminAuth }) {
  const admin = auth.role === "admin";
  if (!auth.tracks.includes("sat")) {
    return (
      <Container className="py-8 sm:py-10">
        <SchoolNav active="errors" tracks={auth.tracks} teacher={!admin} />
        <Card padding="md" className="mt-8 text-sm text-muted">
          Журнал ошибок видят наставники направления SAT.
        </Card>
      </Container>
    );
  }
  const [ids, counts] = await Promise.all([visibleStudentIds(auth), pendingCounts(auth.supabase)]);
  const cache: MockCache = new Map();
  const [names, logs] = await Promise.all([
    profileNames(ids),
    Promise.all(ids.map(async (id) => [id, logSummary(await loadErrorLog(id, { forStudent: false, cache }))] as const)),
  ]);
  const rows = logs
    .map(([id, s]) => ({ id, name: names.get(id) ?? "Ученик", ...s }))
    .sort((a, b) => b.errors - b.reviewed - (a.errors - a.reviewed) || a.name.localeCompare(b.name, "ru"));

  return (
    <Container className="py-8 sm:py-10">
      <SchoolNav active="errors" badges={counts} tracks={auth.tracks} teacher={!admin} />
      <p className="mt-3 max-w-2xl text-sm text-muted">
        Журнал ведётся сам: сюда попадает каждый неверный или пропущенный ответ из пробников, мини-пробника, практики курса
        SAT и тренировки дня. Ученик дописывает тип ошибки, «своими словами» и правило. Баллы — оценка UniMax, не шкала College
        Board.
      </p>

      {rows.length === 0 ? (
        <Card padding="md" className="mt-8 text-sm text-muted">
          Учеников с оплаченным доступом пока нет.
        </Card>
      ) : (
        <ul className="mt-8 grid gap-3">
          {rows.map((r) => (
            <li key={r.id}>
              <Link
                href={`/admin/school/errors/${r.id}`}
                className="group block rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                <Card padding="sm" className="flex items-center gap-4 transition-colors group-hover:border-ink/30">
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-ink">{r.name}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      Ошибок {r.errors} · разобрано {r.reviewed}
                      {r.last && ` · последний пробник ${rangeText(r.last.total)}`}
                      {r.goal && ` · цель ${r.goal}`}
                    </p>
                    {r.top.length > 0 && (
                      <p className="mt-1 text-xs text-muted">Чаще всего: {r.top.map((t) => `${SKILL_EN[t.skill]} (${t.wrong})`).join(", ")}</p>
                    )}
                  </div>
                  <ChevronRight aria-hidden="true" className="size-5 shrink-0 text-muted" />
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Container>
  );
}

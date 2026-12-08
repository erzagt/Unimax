import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button, Card, Container } from "@/components/ui";
import { AdminFrame, type AdminAuth } from "@/components/admin/AdminFrame";
import { SchoolNav, StudentName } from "@/components/admin/SchoolNav";
import { activeStudentIds, pendingCounts, profileNames } from "@/lib/cabinet/admin-queries";
import { COURSE_STEPS } from "@/lib/course";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Курс SAT — админка UniMax",
  robots: { index: false, follow: false },
};

export default function CourseProgressPage() {
  return (
    <AdminFrame allowTeacher active="school" next="/admin/school/course" render={(auth) => <Progress auth={auth} />} />
  );
}

type Row = { user_id: string; step_id: string; first_correct: number; best_correct: number; total: number; attempts: number };

async function Progress({ auth }: { auth: AdminAuth }) {
  const admin = auth.role === "admin";
  const nav = <SchoolNav active="course" tracks={auth.tracks} teacher={!admin} />;
  if (!auth.tracks.includes("sat")) {
    return (
      <Container className="py-8 sm:py-10">
        {nav}
        <Card padding="md" className="mt-8 text-sm text-muted">
          Прогресс курса SAT видят наставники направления SAT.
        </Card>
      </Container>
    );
  }

  const [ids, { data }, counts] = await Promise.all([
    activeStudentIds(),
    auth.supabase.from("course_progress").select("user_id, step_id, first_correct, best_correct, total, attempts").limit(5000),
    pendingCounts(auth.supabase),
  ]);
  const rows = (data ?? []) as Row[];
  // Только ученики с оплаченным доступом: тестовые прохождения наставников и админа не показываем
  const students = [...ids];
  const names = await profileNames(students);
  const byUser = new Map<string, Map<string, Row>>();
  for (const r of rows) {
    const m = byUser.get(r.user_id) ?? new Map<string, Row>();
    m.set(r.step_id, r);
    byUser.set(r.user_id, m);
  }
  students.sort((a, b) => (names.get(a) ?? "").localeCompare(names.get(b) ?? "", "ru"));

  return (
    <Container className="py-8 sm:py-10">
      <SchoolNav active="course" badges={counts} tracks={auth.tracks} teacher={!admin} />
      <Button
        href="/dashboard/course"
        variant="secondary"
        size="sm"
        className="mt-6"
        icon={<ArrowUpRight className="size-4" aria-hidden="true" />}
      >
        Открыть курс (все шаги открыты для наставника)
      </Button>
      <p className="mt-4 max-w-2xl text-sm text-muted">
        В клетке — результат первой попытки практики (сколько верных из 10). Если ученик пересдавал, в подсказке —
        лучший результат и число попыток. Тёмная клетка — 8 и больше, пунктир — меньше половины: тему стоит разобрать.
      </p>

      {students.length === 0 ? (
        <Card padding="md" className="mt-8 text-sm text-muted">
          Учеников с оплаченным доступом пока нет.
        </Card>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-card border border-line/70 bg-surface shadow-soft">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="sticky left-0 bg-surface px-4 py-3 text-left font-medium text-muted">
                  Ученик
                </th>
                {COURSE_STEPS.map((s) => (
                  <th key={s.id} scope="col" className="px-2 py-3 text-center font-medium text-muted tabular-nums">
                    <Link href={`/dashboard/course/${s.id}`} title={s.title} className="underline-offset-4 hover:text-ink hover:underline">
                      {s.n}
                    </Link>
                  </th>
                ))}
                <th scope="col" className="px-4 py-3 text-right font-medium text-muted">
                  Пройдено
                </th>
              </tr>
            </thead>
            <tbody>
              {students.map((id) => {
                const own = byUser.get(id);
                return (
                  <tr key={id} className="border-b border-line last:border-0">
                    <th scope="row" className="sticky left-0 bg-surface px-4 py-3 text-left font-normal">
                      <StudentName id={id} name={names.get(id)} admin={admin} />
                    </th>
                    {COURSE_STEPS.map((s) => {
                      const r = own?.get(s.id);
                      if (!r) {
                        return (
                          <td key={s.id} className="px-2 py-3 text-center text-muted">
                            —
                          </td>
                        );
                      }
                      const share = r.first_correct / r.total;
                      return (
                        <td key={s.id} className="px-1.5 py-2 text-center">
                          <span
                            title={`${s.title}: первая попытка ${r.first_correct}/${r.total}, лучшая ${r.best_correct}/${r.total}, попыток ${r.attempts}`}
                            className={cn(
                              "inline-flex min-w-9 justify-center rounded-lg px-1.5 py-1 font-medium tabular-nums",
                              share >= 0.8 ? "bg-ink text-canvas" : share < 0.5 ? "border border-dashed border-ink text-ink" : "border border-line-strong text-ink",
                            )}
                          >
                            {r.first_correct}
                          </span>
                        </td>
                      );
                    })}
                    <td className="px-4 py-3 text-right text-muted tabular-nums">
                      {own?.size ?? 0}/{COURSE_STEPS.length}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </Container>
  );
}

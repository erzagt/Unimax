import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { Badge, Button, Card, Container } from "@/components/ui";
import { AdminFrame, type AdminAuth } from "@/components/admin/AdminFrame";
import { SchoolNav, StudentName } from "@/components/admin/SchoolNav";
import { activeStudentIds, pendingCounts, profileNames } from "@/lib/cabinet/admin-queries";
import { visibleStudentIds } from "@/lib/cabinet/groups";
import { formatDateTime } from "@/lib/cabinet/shared";
import { COURSES, getStep, type Course } from "@/lib/course";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Курсы — админка UniMax",
  robots: { index: false, follow: false },
};

export default function CourseProgressPage({ searchParams }: PageProps<"/admin/school/course">) {
  return (
    <AdminFrame
      allowTeacher
      active="school"
      next="/admin/school/course"
      render={async (auth) => <Progress auth={auth} courseId={(await searchParams).course} />}
    />
  );
}

type Row = { user_id: string; step_id: string; first_correct: number; best_correct: number; total: number; attempts: number };
type Work = { id: string; user_id: string; step_id: string; status: "submitted" | "reviewed"; submitted_at: string };

async function Progress({ auth, courseId }: { auth: AdminAuth; courseId: string | string[] | undefined }) {
  const admin = auth.role === "admin";
  const visible = COURSES.filter((c) => auth.tracks.includes(c.track));
  const course = visible.find((c) => c.id === courseId) ?? visible[0];
  if (!course) {
    return (
      <Container className="py-8 sm:py-10">
        <SchoolNav active="course" tracks={auth.tracks} teacher={!admin} />
        <Card padding="md" className="mt-8 text-sm text-muted">
          Курсы видят наставники направлений SAT, эссе и активностей.
        </Card>
      </Container>
    );
  }

  const ids = course.steps.map((s) => s.id);
  const [students, allStudents, progressRes, worksRes, counts] = await Promise.all([
    visibleStudentIds(auth),
    activeStudentIds(),
    auth.supabase
      .from("course_progress")
      .select("user_id, step_id, first_correct, best_correct, total, attempts")
      .in("step_id", ids)
      .limit(5000),
    auth.supabase
      .from("course_work")
      .select("id, user_id, step_id, status, submitted_at")
      .in("step_id", ids)
      .order("submitted_at", { ascending: true })
      .limit(5000),
    pendingCounts(auth.supabase),
  ]);
  const rows = (progressRes.data ?? []) as Row[];
  const works = (worksRes.data ?? []) as Work[];
  // Ученики с оплаченным доступом + все, кто что-то сдал (тестовые сдачи наставников и админа — с пометкой)
  const studentSet = new Set(students);
  // Ученики чужих групп (RLS их и так не отдаёт) не попадают в «тестовые»
  const allSet = new Set(allStudents);
  const testers = [...new Set([...works.map((w) => w.user_id), ...rows.map((r) => r.user_id)])].filter(
    (id) => !studentSet.has(id) && !allSet.has(id),
  );
  const names = await profileNames([...students, ...testers]);
  const byUser = new Map<string, Map<string, Row>>();
  for (const r of rows) {
    const m = byUser.get(r.user_id) ?? new Map<string, Row>();
    m.set(r.step_id, r);
    byUser.set(r.user_id, m);
  }
  const workByUser = new Map<string, Map<string, Work>>();
  for (const w of works) {
    const m = workByUser.get(w.user_id) ?? new Map<string, Work>();
    m.set(w.step_id, w);
    workByUser.set(w.user_id, m);
  }
  const pending = works.filter((w) => w.status === "submitted");
  const byName = (a: string, b: string) => (names.get(a) ?? "").localeCompare(names.get(b) ?? "", "ru");
  students.sort(byName);
  testers.sort(byName);
  const people = [...students, ...testers];
  const hasTasks = course.steps.some((s) => s.task);

  return (
    <Container className="py-8 sm:py-10">
      <SchoolNav active="course" badges={counts} tracks={auth.tracks} teacher={!admin} />

      <div className="mt-6 flex flex-wrap items-center gap-2">
        {visible.map((c) => (
          <Link
            key={c.id}
            href={`/admin/school/course?course=${c.id}`}
            aria-current={c.id === course.id ? "page" : undefined}
            className={cn(
              "inline-flex rounded-full border px-4 py-1.5 text-sm transition-colors",
              c.id === course.id ? "border-ink bg-ink text-canvas" : "border-line-strong text-ink hover:border-ink",
            )}
          >
            {c.title}
          </Link>
        ))}
        <Button
          href={course.id === "sat" ? "/dashboard/course" : `/dashboard/course?course=${course.id}`}
          variant="ghost"
          size="sm"
          icon={<ArrowUpRight className="size-4" aria-hidden="true" />}
        >
          Открыть курс как ученик
        </Button>
      </div>

      {hasTasks && <PendingWorks course={course} works={pending} names={names} students={studentSet} />}

      <h2 className="mt-10 mb-3 text-sm font-medium text-muted">Прогресс учеников</h2>
      <p className="max-w-2xl text-sm text-muted">
        В клетке — результат первой попытки теста. Тёмная клетка — 80% и больше, пунктир — меньше половины: тему стоит
        разобрать.{hasTasks && " Точка под числом — задание: ● ждёт отклика, ✓ отклик дан."} Номер шага — ссылка на него.
      </p>

      {people.length === 0 ? (
        <Card padding="md" className="mt-4 text-sm text-muted">
          Учеников с оплаченным доступом пока нет.
        </Card>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-card border border-line/70 bg-surface shadow-soft">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="sticky left-0 bg-surface px-4 py-3 text-left font-medium text-muted">
                  Ученик
                </th>
                {course.steps.map((s) => (
                  <th key={s.id} scope="col" className="px-2 py-3 text-center font-medium text-muted tabular-nums">
                    <Link href={`/dashboard/course/${s.id}`} title={s.title} className="underline-offset-4 hover:text-ink hover:underline">
                      {s.n}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {people.map((id) => {
                const own = byUser.get(id);
                const ownWorks = workByUser.get(id);
                return (
                  <tr key={id} className="border-b border-line last:border-0">
                    <th scope="row" className="sticky left-0 bg-surface px-4 py-3 text-left font-normal">
                      <StudentName id={id} name={names.get(id)} admin={admin} />
                      {!studentSet.has(id) && <span className="ml-2 text-xs text-muted">тест</span>}
                    </th>
                    {course.steps.map((s) => {
                      const r = own?.get(s.id);
                      const w = ownWorks?.get(s.id);
                      const share = r ? r.first_correct / r.total : 0;
                      return (
                        <td key={s.id} className="px-1.5 py-2 text-center align-top">
                          {r ? (
                            <span
                              title={`${s.title}: первая попытка ${r.first_correct}/${r.total}, лучшая ${r.best_correct}/${r.total}, попыток ${r.attempts}`}
                              className={cn(
                                "inline-flex min-w-9 justify-center rounded-lg px-1.5 py-1 font-medium tabular-nums",
                                share >= 0.8
                                  ? "bg-ink text-canvas"
                                  : share < 0.5
                                    ? "border border-dashed border-ink text-ink"
                                    : "border border-line-strong text-ink",
                              )}
                            >
                              {r.first_correct}
                            </span>
                          ) : (
                            <span className="inline-block py-1 text-muted">—</span>
                          )}
                          {w && (
                            <Link
                              href={`/admin/school/course/work/${w.id}`}
                              className="mt-1 block text-xs text-ink hover:underline"
                              title={w.status === "reviewed" ? "Отклик дан" : "Задание ждёт отклика"}
                            >
                              {w.status === "reviewed" ? "✓" : "●"}
                            </Link>
                          )}
                        </td>
                      );
                    })}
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

function PendingWorks({
  course,
  works,
  names,
  students,
}: {
  course: Course;
  works: Work[];
  names: Map<string, string>;
  students: Set<string>;
}) {
  return (
    <section aria-labelledby="pending-works" className="mt-8">
      <h2 id="pending-works" className="mb-3 text-sm font-medium text-muted">
        Задания ждут отклика · {works.length}
      </h2>
      {works.length === 0 ? (
        <Card padding="md" className="text-sm text-muted">
          Все задания курса «{course.title}» с откликом.
        </Card>
      ) : (
        <ul className="grid gap-2">
          {works.map((w) => {
            const step = getStep(w.step_id);
            return (
              <li key={w.id}>
                <Link
                  href={`/admin/school/course/work/${w.id}`}
                  className="group block rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                >
                  <Card padding="sm" className="flex items-center gap-4">
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-ink">
                        {names.get(w.user_id) ?? "Ученик"}
                        {!students.has(w.user_id) && <span className="ml-2 text-xs font-normal text-muted">тестовая сдача</span>}
                      </p>
                      <p className="mt-0.5 text-sm text-muted">
                        Шаг {step?.n} · {step?.task?.title ?? step?.title} · {formatDateTime(w.submitted_at)}
                      </p>
                    </div>
                    <Badge tone="ec">Ждёт отклика</Badge>
                    <ChevronRight aria-hidden="true" className="size-5 shrink-0 text-muted" />
                  </Card>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

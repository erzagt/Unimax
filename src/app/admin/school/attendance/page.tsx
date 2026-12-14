import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Badge, Card, Container } from "@/components/ui";
import { AdminFrame, type AdminAuth } from "@/components/admin/AdminFrame";
import { SchoolNav, StudentName } from "@/components/admin/SchoolNav";
import { pendingCounts, profileNames } from "@/lib/cabinet/admin-queries";
import { groupContext, groupLabel, scopeHas, studentGroups, visibleStudentIds } from "@/lib/cabinet/groups";
import { GroupFilter, groupFilterOf } from "@/components/admin/GroupFilter";
import {
  ABSENCE_LIMIT,
  formatDay,
  formatTime,
  LESSON_COLUMNS,
  LESSON_GROUP_COLUMNS,
  nowMs,
  TRACK_LABELS,
  TRACK_TONES,
  type AttendanceStatus,
  type Lesson,
} from "@/lib/cabinet/shared";
import { plural } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Посещаемость — админка UniMax",
  robots: { index: false, follow: false },
};

export default function AttendancePage({ searchParams }: PageProps<"/admin/school/attendance">) {
  return (
    <AdminFrame
      allowTeacher
      active="school"
      next="/admin/school/attendance"
      render={async (auth) => <Attendance auth={auth} group={(await searchParams).group} />}
    />
  );
}

type Mark = { lesson_id: string; student_id: string; status: AttendanceStatus };

async function Attendance({ auth, group }: { auth: AdminAuth; group: string | string[] | undefined }) {
  const admin = auth.role === "admin";
  const now = nowMs();
  const ctx = await groupContext(auth);
  const filter = groupFilterOf(group, ctx.options);
  const showGroups = ctx.options.length > 1;
  const [{ data: lessonRows }, { data: markRows }, counts, visible, memberOf] = await Promise.all([
    auth.supabase
      .from("lessons")
      .select(ctx.groups ? LESSON_GROUP_COLUMNS : LESSON_COLUMNS)
      .lte("starts_at", new Date(now + 60 * 60_000).toISOString())
      .order("starts_at", { ascending: false })
      .limit(200),
    auth.supabase.from("attendance").select("lesson_id, student_id, status").limit(10000),
    pendingCounts(auth.supabase),
    visibleStudentIds(auth),
    studentGroups(),
  ]);
  const groupOf = (id: string) => memberOf.get(id) ?? null;
  const studentIds = filter === undefined ? visible : visible.filter((id) => groupOf(id) === filter);
  const lessons = ((lessonRows ?? []) as unknown as Lesson[]).filter(
    (l) =>
      auth.tracks.includes(l.track) &&
      (!ctx.groups || scopeHas(ctx.scope, l.group_id ?? null)) &&
      (filter === undefined || (l.group_id ?? null) === filter),
  );
  /** Ученики урока: его группы (без миграции групп — все). */
  const studentsOf = (l: Lesson) => (ctx.groups ? visible.filter((id) => groupOf(id) === (l.group_id ?? null)) : visible);
  const marks = (markRows ?? []) as Mark[];
  const names = await profileNames(studentIds);

  // Сводка по ученикам — по всем урокам буткэмпа: правило пропусков общее
  const stats = studentIds
    .map((id) => {
      const own = marks.filter((m) => m.student_id === id);
      const count = (st: AttendanceStatus) => own.filter((m) => m.status === st).length;
      return { id, name: names.get(id) ?? "Ученик", absent: count("absent"), excused: count("excused"), late: count("late"), marked: own.length };
    })
    .sort((a, b) => b.absent - a.absent || a.name.localeCompare(b.name, "ru"));
  const atRisk = stats.filter((s) => s.absent >= ABSENCE_LIMIT);

  return (
    <Container className="py-8 sm:py-10">
      <SchoolNav active="attendance" badges={counts} tracks={auth.tracks} teacher={!admin} />
      <p className="mt-3 max-w-2xl text-sm text-muted">
        Отмечайте учеников на каждом уроке. Правило буткэмпа: {ABSENCE_LIMIT} пропуска без уважительной причины — исключение.
        Ученик видит свои отметки в расписании.
      </p>
      {showGroups && <GroupFilter options={ctx.options} active={filter} basePath="/admin/school/attendance" />}

      {atRisk.length > 0 && (
        <Card padding="md" className="mt-6 border-danger/40">
          <p className="font-medium text-danger">
            {atRisk.length} {plural(atRisk.length, ["ученик", "ученика", "учеников"])} с {ABSENCE_LIMIT} и более пропусками без причины
          </p>
          <p className="mt-1 text-sm text-muted">{atRisk.map((s) => s.name).join(", ")}</p>
        </Card>
      )}

      <h2 className="mt-8 mb-3 text-sm font-medium text-muted">Ученики · {stats.length}</h2>
      {stats.length === 0 ? (
        <Card padding="md" className="text-sm text-muted">
          Учеников с оплаченным доступом пока нет.
        </Card>
      ) : (
        <div className="overflow-x-auto rounded-card border border-line/70 bg-surface shadow-soft">
          <table className="w-full min-w-[520px] text-sm">
            <thead>
              <tr className="border-b border-line text-left text-xs text-muted">
                <th scope="col" className="px-4 py-3 font-medium">Ученик</th>
                <th scope="col" className="px-4 py-3 text-right font-medium">Пропуски</th>
                <th scope="col" className="px-4 py-3 text-right font-medium">Уважительные</th>
                <th scope="col" className="px-4 py-3 text-right font-medium">Опоздания</th>
                <th scope="col" className="px-4 py-3 text-right font-medium">Отметок</th>
              </tr>
            </thead>
            <tbody>
              {stats.map((s) => (
                <tr key={s.id} className="border-b border-line last:border-0">
                  <td className="px-4 py-3">
                    <StudentName id={s.id} name={s.name} admin={admin} />
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums">
                    {s.absent >= ABSENCE_LIMIT ? <Badge tone="dark">{s.absent}</Badge> : s.absent}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-muted">{s.excused}</td>
                  <td className="px-4 py-3 text-right tabular-nums text-muted">{s.late}</td>
                  <td className="px-4 py-3 text-right tabular-nums text-muted">{s.marked}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <h2 className="mt-10 mb-3 text-sm font-medium text-muted">Уроки · {lessons.length}</h2>
      {lessons.length === 0 ? (
        <Card padding="md" className="text-sm text-muted">
          Прошедших уроков пока нет — отметка открывается с начала урока.
        </Card>
      ) : (
        <ul className="grid gap-2">
          {lessons.map((l) => {
            const own = studentsOf(l);
            const lm = marks.filter((m) => m.lesson_id === l.id && own.includes(m.student_id));
            const absent = lm.filter((m) => m.status === "absent").length;
            const done = lm.length >= own.length && own.length > 0;
            return (
              <li key={l.id}>
                <Link
                  href={`/admin/school/attendance/${l.id}`}
                  className="flex items-center gap-3 rounded-card border border-line/70 bg-surface p-4 shadow-soft transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  <span className="flex min-w-0 flex-1 flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-4">
                    <span className="flex flex-wrap items-center gap-2 sm:contents">
                      <span className="text-sm text-muted first-letter:uppercase sm:w-40 sm:shrink-0">
                        {formatDay(l.starts_at)}, {formatTime(l.starts_at)}
                      </span>
                      <Badge tone={TRACK_TONES[l.track]}>{TRACK_LABELS[l.track]}</Badge>
                      {showGroups && <Badge>{groupLabel(ctx.groups, l.group_id)}</Badge>}
                    </span>
                    <span className="min-w-0 font-medium break-words text-ink sm:flex-1">{l.title}</span>
                  </span>
                  <span className="shrink-0 text-right text-xs text-muted">
                    {lm.length === 0 ? (
                      <Badge tone="outline">Не отмечен</Badge>
                    ) : (
                      <>
                        {done ? "Отмечены все" : `${lm.length} из ${own.length}`}
                        {absent > 0 && <span className="block text-danger">{absent} {plural(absent, ["пропуск", "пропуска", "пропусков"])}</span>}
                      </>
                    )}
                  </span>
                  <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-muted" />
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </Container>
  );
}

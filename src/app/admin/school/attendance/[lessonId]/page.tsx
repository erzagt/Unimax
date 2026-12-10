import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Badge, Card, Container, Heading } from "@/components/ui";
import { AdminFrame, type AdminAuth } from "@/components/admin/AdminFrame";
import { AttendanceForm, type AttendanceRow } from "@/components/admin/AttendanceForm";
import { activeStudentIds, profileNames } from "@/lib/cabinet/admin-queries";
import { formatDay, formatTime, LESSON_COLUMNS, nowMs, TRACK_LABELS, TRACK_TONES, type AttendanceStatus, type Lesson } from "@/lib/cabinet/shared";

export const metadata: Metadata = {
  title: "Отметка урока — админка UniMax",
  robots: { index: false, follow: false },
};

export default function LessonAttendancePage({ params }: PageProps<"/admin/school/attendance/[lessonId]">) {
  return (
    <AdminFrame
      allowTeacher
      active="school"
      next="/admin/school/attendance"
      render={async (auth) => <LessonAttendance auth={auth} lessonId={(await params).lessonId} />}
    />
  );
}

async function LessonAttendance({ auth, lessonId }: { auth: AdminAuth; lessonId: string }) {
  if (!/^[0-9a-f-]{36}$/i.test(lessonId)) notFound();
  const { data } = await auth.supabase.from("lessons").select(LESSON_COLUMNS).eq("id", lessonId).maybeSingle();
  const lesson = data as Lesson | null;
  if (!lesson || !auth.tracks.includes(lesson.track)) notFound();

  const studentIds = await activeStudentIds();
  const [names, { data: marks }] = await Promise.all([
    profileNames(studentIds),
    auth.supabase.from("attendance").select("lesson_id, student_id, status").in("student_id", studentIds.length ? studentIds : ["00000000-0000-0000-0000-000000000000"]),
  ]);
  const rows = (marks ?? []) as { lesson_id: string; student_id: string; status: AttendanceStatus }[];
  const students: AttendanceRow[] = studentIds
    .map((id) => ({
      id,
      name: names.get(id) ?? "Ученик",
      status: rows.find((m) => m.lesson_id === lessonId && m.student_id === id)?.status ?? ("" as const),
      absencesElsewhere: rows.filter((m) => m.student_id === id && m.lesson_id !== lessonId && m.status === "absent").length,
    }))
    .sort((a, b) => a.name.localeCompare(b.name, "ru"));
  const started = Date.parse(lesson.starts_at) <= nowMs() + 60 * 60_000;

  return (
    <Container className="py-8 sm:py-10">
      <Link href="/admin/school/attendance" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink">
        <ArrowLeft aria-hidden="true" className="size-4" /> Посещаемость
      </Link>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Badge tone={TRACK_TONES[lesson.track]}>{TRACK_LABELS[lesson.track]}</Badge>
        <span className="text-sm text-muted first-letter:uppercase">
          {formatDay(lesson.starts_at)}, {formatTime(lesson.starts_at)}
        </span>
      </div>
      <Heading as="h1" title={lesson.title} className="mt-3 text-3xl sm:text-4xl" />

      <Card padding="md" className="mt-8">
        {!started ? (
          <p className="text-sm text-muted">Отметка откроется с начала урока.</p>
        ) : students.length === 0 ? (
          <p className="text-sm text-muted">Учеников с оплаченным доступом пока нет.</p>
        ) : (
          <AttendanceForm lessonId={lesson.id} students={students} />
        )}
      </Card>
    </Container>
  );
}

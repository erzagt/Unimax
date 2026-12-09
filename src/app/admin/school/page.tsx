import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { Badge, Card, Container } from "@/components/ui";
import { ActionForm } from "@/components/admin/ActionForm";
import { AdminFrame, type AdminAuth } from "@/components/admin/AdminFrame";
import { LessonForm } from "@/components/admin/SchoolForms";
import { SchoolNav } from "@/components/admin/SchoolNav";
import { pendingCounts } from "@/lib/cabinet/admin-queries";
import { formatDay, formatTime, LESSON_COLUMNS, nowMs, TRACK_LABELS, TRACK_TONES, type Lesson, type Track } from "@/lib/cabinet/shared";
import { deleteLesson } from "./actions";

export const metadata: Metadata = {
  title: "Расписание — админка UniMax",
  robots: { index: false, follow: false },
};

export default function SchoolPage() {
  return <AdminFrame allowTeacher active="school" next="/admin/school" render={(auth) => <Schedule auth={auth} />} />;
}

async function Schedule({ auth }: { auth: AdminAuth }) {
  const [{ data }, counts] = await Promise.all([
    auth.supabase.from("lessons").select(LESSON_COLUMNS).order("starts_at", { ascending: true }).limit(500),
    pendingCounts(auth.supabase),
  ]);
  const lessons = ((data ?? []) as Lesson[]).filter((l) => auth.tracks.includes(l.track));
  const now = nowMs();
  const upcoming = lessons.filter((l) => Date.parse(l.starts_at) + l.duration_min * 60_000 > now);
  const past = lessons.filter((l) => !upcoming.includes(l)).reverse();

  return (
    <Container className="py-8 sm:py-10">
      <SchoolNav active="schedule" badges={counts} tracks={auth.tracks} teacher={auth.role !== "admin"} />
      <p className="mt-3 max-w-2xl text-sm text-muted">
        Занятия видят все ученики с доступом «Ученик (оплачен)». Время — по Казахстану (UTC+5).
        {auth.role !== "admin" && " Здесь — занятия ваших направлений и «Общие»."}
      </p>

      <details className="group mt-8 rounded-card border border-line/70 bg-surface shadow-soft" open={lessons.length === 0}>
        <summary className="flex cursor-pointer list-none items-center gap-2 p-5 font-medium text-ink [&::-webkit-details-marker]:hidden">
          <Plus aria-hidden="true" className="size-4" /> Добавить занятие
        </summary>
        <div className="border-t border-line p-5">
          <LessonForm tracks={auth.tracks} />
        </div>
      </details>

      <h2 className="mt-10 mb-3 text-sm font-medium text-muted">Впереди · {upcoming.length}</h2>
      {upcoming.length === 0 ? (
        <Card padding="md" className="text-sm text-muted">
          Ближайших занятий нет.
        </Card>
      ) : (
        <ul className="grid gap-3">
          {upcoming.map((l) => (
            <LessonRow key={l.id} lesson={l} tracks={auth.tracks} />
          ))}
        </ul>
      )}

      {past.length > 0 && (
        <details className="mt-10">
          <summary className="cursor-pointer text-sm font-medium text-muted hover:text-ink">Прошедшие · {past.length}</summary>
          <ul className="mt-3 grid gap-3">
            {past.map((l) => (
              <LessonRow key={l.id} lesson={l} tracks={auth.tracks} />
            ))}
          </ul>
        </details>
      )}
    </Container>
  );
}

function LessonRow({ lesson: l, tracks }: { lesson: Lesson; tracks: readonly Track[] }) {
  return (
    <li>
      <details className="group rounded-card border border-line/70 bg-surface shadow-soft">
        <summary className="flex cursor-pointer list-none items-start gap-3 p-4 sm:items-center [&::-webkit-details-marker]:hidden">
          <span className="flex min-w-0 flex-1 flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-4">
            <span className="flex flex-wrap items-center gap-2 sm:contents">
              <span className="text-sm text-muted first-letter:uppercase sm:w-40 sm:shrink-0">
                {formatDay(l.starts_at)}, {formatTime(l.starts_at)}
              </span>
              <Badge tone={TRACK_TONES[l.track]}>{TRACK_LABELS[l.track]}</Badge>
            </span>
            <span className="min-w-0 font-medium break-words text-ink sm:flex-1">{l.title}</span>
          </span>
          <span className="shrink-0 text-sm text-muted group-open:hidden">Изменить</span>
        </summary>
        <div className="space-y-5 border-t border-line p-5">
          <LessonForm lesson={l} tracks={tracks} />
          <ActionForm
            action={deleteLesson}
            fields={{ id: l.id }}
            label="Удалить занятие"
            variant="danger"
            confirmText={`Удалить занятие «${l.title}»?`}
          />
        </div>
      </details>
    </li>
  );
}

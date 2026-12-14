import type { Metadata } from "next";
import { CalendarPlus, Plus } from "lucide-react";
import { Badge, Card, Container } from "@/components/ui";
import { ActionForm } from "@/components/admin/ActionForm";
import { AdminFrame, type AdminAuth } from "@/components/admin/AdminFrame";
import { LessonForm, ScheduleTemplateForm, TrackLinkForm, type TemplateMonth } from "@/components/admin/SchoolForms";
import { SchoolNav } from "@/components/admin/SchoolNav";
import { pendingCounts } from "@/lib/cabinet/admin-queries";
import { groupContext, groupLabel, scopeHas, type Group } from "@/lib/cabinet/groups";
import { GroupFilter, groupFilterOf } from "@/components/admin/GroupFilter";
import { BOOTCAMP_HOURS, isTemplateTrack, templateSummary } from "@/lib/cabinet/bootcamp-schedule";
import {
  formatDay,
  formatTime,
  LESSON_COLUMNS,
  LESSON_GROUP_COLUMNS,
  nowMs,
  TIME_ZONE,
  TRACK_LABELS,
  TRACK_TONES,
  type GroupOption,
  type Lesson,
  type Track,
} from "@/lib/cabinet/shared";
import { deleteLesson } from "./actions";

export const metadata: Metadata = {
  title: "Расписание — админка UniMax",
  robots: { index: false, follow: false },
};

/** «2027-01-04» → «4 января». */
const dayMonth = (date: string) =>
  new Intl.DateTimeFormat("ru-RU", { timeZone: TIME_ZONE, day: "numeric", month: "long" }).format(new Date(`${date}T12:00:00+05:00`));

export default function SchoolPage({ searchParams }: PageProps<"/admin/school">) {
  return (
    <AdminFrame
      allowTeacher
      active="school"
      next="/admin/school"
      render={async (auth) => <Schedule auth={auth} group={(await searchParams).group} />}
    />
  );
}

async function Schedule({ auth, group }: { auth: AdminAuth; group: string | string[] | undefined }) {
  const [ctx, counts] = await Promise.all([groupContext(auth), pendingCounts(auth.supabase)]);
  // Под RLS наставник получает только занятия своих направлений и групп
  const { data } = await auth.supabase
    .from("lessons")
    .select(ctx.groups ? LESSON_GROUP_COLUMNS : LESSON_COLUMNS)
    .order("starts_at", { ascending: true })
    .limit(1000);
  const filter = groupFilterOf(group, ctx.options);
  const lessons = ((data ?? []) as unknown as Lesson[]).filter(
    // Группы проверяет и RLS; здесь — на случай, если политики ещё старые
    (l) =>
      auth.tracks.includes(l.track) &&
      (!ctx.groups || scopeHas(ctx.scope, l.group_id ?? null)) &&
      (filter === undefined || (l.group_id ?? null) === filter),
  );
  const showGroups = ctx.options.length > 1;
  const now = nowMs();
  const upcoming = lessons.filter((l) => Date.parse(l.starts_at) + l.duration_min * 60_000 > now);
  const past = lessons.filter((l) => !upcoming.includes(l)).reverse();
  const months: TemplateMonth[] = templateSummary()
    .filter((m) => isTemplateTrack(m.track) && auth.tracks.includes(m.track))
    .map((m) => ({ track: m.track, month: m.month, count: m.count, range: `${dayMonth(m.first)} — ${dayMonth(m.last)}` }));

  return (
    <Container className="py-8 sm:py-10">
      <SchoolNav active="schedule" badges={counts} tracks={auth.tracks} teacher={auth.role !== "admin"} />
      <p className="mt-3 max-w-2xl text-sm text-muted">
        {ctx.groups && ctx.groups.length > 0
          ? "Занятие видят ученики с доступом «Ученик (оплачен)» из его группы."
          : "Занятия видят все ученики с доступом «Ученик (оплачен)»."}{" "}
        Время — по Казахстану (UTC+5).
        {auth.role !== "admin" && " Здесь — занятия ваших направлений и «Общие»."}
      </p>
      {showGroups && <GroupFilter options={ctx.options} active={filter} basePath="/admin/school" />}

      {months.length > 0 && (
        <details className="group mt-8 rounded-card border border-line/70 bg-surface shadow-soft" open={lessons.length === 0}>
          <summary className="flex cursor-pointer list-none items-center gap-2 p-5 font-medium text-ink [&::-webkit-details-marker]:hidden">
            <CalendarPlus aria-hidden="true" className="size-4" /> Расписание буткэмпа одной кнопкой
          </summary>
          <div className="grid gap-8 border-t border-line p-5">
            <ScheduleTemplateForm months={months} hours={BOOTCAMP_HOURS} groups={ctx.options} />
            {upcoming.length > 0 && (
              <div className="grid gap-3 border-t border-line pt-6">
                <h3 className="font-medium text-ink">Сменить ссылку у будущих занятий</h3>
                <TrackLinkForm tracks={auth.tracks} groups={ctx.options} />
              </div>
            )}
          </div>
        </details>
      )}

      <details className="group mt-4 rounded-card border border-line/70 bg-surface shadow-soft" open={lessons.length === 0 && months.length === 0}>
        <summary className="flex cursor-pointer list-none items-center gap-2 p-5 font-medium text-ink [&::-webkit-details-marker]:hidden">
          <Plus aria-hidden="true" className="size-4" /> Добавить занятие
        </summary>
        <div className="border-t border-line p-5">
          <LessonForm tracks={auth.tracks} groups={ctx.options} />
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
            <LessonRow key={l.id} lesson={l} tracks={auth.tracks} groups={ctx.options} badge={showGroups} all={ctx.groups} />
          ))}
        </ul>
      )}

      {past.length > 0 && (
        <details className="mt-10">
          <summary className="cursor-pointer text-sm font-medium text-muted hover:text-ink">Прошедшие · {past.length}</summary>
          <ul className="mt-3 grid gap-3">
            {past.map((l) => (
              <LessonRow key={l.id} lesson={l} tracks={auth.tracks} groups={ctx.options} badge={showGroups} all={ctx.groups} />
            ))}
          </ul>
        </details>
      )}
    </Container>
  );
}

function LessonRow({
  lesson: l,
  tracks,
  groups,
  badge,
  all,
}: {
  lesson: Lesson;
  tracks: readonly Track[];
  /** Группы, доступные в форме. */
  groups: GroupOption[];
  /** Показывать группу в строке (когда групп больше одной). */
  badge: boolean;
  all: Group[] | null;
}) {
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
              {badge && <Badge>{groupLabel(all, l.group_id)}</Badge>}
            </span>
            <span className="min-w-0 font-medium break-words text-ink sm:flex-1">{l.title}</span>
          </span>
          <span className="shrink-0 text-sm text-muted group-open:hidden">Изменить</span>
        </summary>
        <div className="space-y-5 border-t border-line p-5">
          <LessonForm lesson={l} tracks={tracks} groups={groups} />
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

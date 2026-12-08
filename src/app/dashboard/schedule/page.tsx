import type { Metadata } from "next";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { Badge, Button, Card } from "@/components/ui";
import { CabinetFrame, Empty, PageTitle } from "@/components/cabinet/CabinetFrame";
import { Linkify } from "@/components/cabinet/Linkify";
import type { Session } from "@/lib/auth";
import {
  dayKey,
  formatDay,
  formatTime,
  isUrl,
  LESSON_COLUMNS,
  TRACK_LABELS,
  TRACK_TONES,
  type Lesson,
  nowMs,
} from "@/lib/cabinet/shared";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Расписание — кабинет UniMax",
  robots: { index: false, follow: false },
};

export default function SchedulePage() {
  return (
    <CabinetFrame
      active="schedule"
      next="/dashboard/schedule"
      needsCabinet
      lockedTitle="Расписание занятий"
      render={(s) => <Schedule session={s} />}
    />
  );
}

/** Группирует занятия по дням (по времени Казахстана). */
function byDay(lessons: Lesson[]) {
  const map = new Map<string, Lesson[]>();
  for (const l of lessons) {
    const k = dayKey(l.starts_at);
    map.set(k, [...(map.get(k) ?? []), l]);
  }
  return [...map.entries()];
}

async function Schedule({ session }: { session: Session }) {
  const since = new Date(nowMs() - 1000 * 60 * 60 * 24 * 60).toISOString();
  const { data } = await session.supabase
    .from("lessons")
    .select(LESSON_COLUMNS)
    .gte("starts_at", since)
    .order("starts_at", { ascending: true })
    .limit(300);
  const lessons = (data ?? []) as Lesson[];
  const now = nowMs();
  const upcoming = lessons.filter((l) => Date.parse(l.starts_at) + l.duration_min * 60_000 > now);
  const past = lessons.filter((l) => Date.parse(l.starts_at) + l.duration_min * 60_000 <= now).reverse();

  return (
    <>
      <PageTitle
        title="Расписание"
        italic="занятий."
        text="Время указано по Казахстану. Ссылки на звонок и материалы появляются в карточке занятия."
      />
      <div className="mt-8 space-y-8">
        {upcoming.length === 0 ? (
          <Empty>Ближайших занятий пока нет — расписание появится здесь, как только наставник его добавит.</Empty>
        ) : (
          byDay(upcoming).map(([day, items], i) => (
            <section key={day} aria-label={formatDay(items[0].starts_at)}>
              <h2 className="mb-3 flex items-center gap-3 text-sm font-medium text-muted first-letter:uppercase">
                {formatDay(items[0].starts_at)}
                {i === 0 && dayKey(new Date()) === day && <Badge tone="dark">Сегодня</Badge>}
              </h2>
              <ul className="grid gap-3">
                {items.map((l) => (
                  <li key={l.id}>
                    <LessonCard lesson={l} />
                  </li>
                ))}
              </ul>
            </section>
          ))
        )}

        {past.length > 0 && (
          <details className="group">
            <summary className="cursor-pointer list-none text-sm font-medium text-muted underline-offset-4 hover:text-ink hover:underline [&::-webkit-details-marker]:hidden">
              Прошедшие занятия ({past.length})
            </summary>
            <ul className="mt-4 grid gap-3">
              {past.map((l) => (
                <li key={l.id}>
                  <LessonCard lesson={l} past />
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </>
  );
}

function LessonCard({ lesson: l, past }: { lesson: Lesson; past?: boolean }) {
  const end = new Date(Date.parse(l.starts_at) + l.duration_min * 60_000).toISOString();
  return (
    <Card padding="sm" className={cn("flex flex-col gap-4 sm:flex-row sm:items-start", past && "bg-surface/60")}>
      <div className="shrink-0 sm:w-28">
        <p className="font-serif text-2xl text-ink tabular-nums">{formatTime(l.starts_at)}</p>
        <p className="flex items-center gap-1 text-xs text-muted">
          <Clock aria-hidden="true" className="size-3.5" />
          до {formatTime(end)}
        </p>
        {past && <p className="mt-1 text-xs text-muted first-letter:uppercase">{formatDay(l.starts_at)}</p>}
      </div>
      <div className="min-w-0 flex-1">
        <Badge tone={TRACK_TONES[l.track]}>{TRACK_LABELS[l.track]}</Badge>
        <p className="mt-2 text-[17px] font-medium text-ink">{l.title}</p>
        {l.location && !isUrl(l.location) && (
          <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
            <MapPin aria-hidden="true" className="size-4" />
            {l.location}
          </p>
        )}
        {l.materials && <Linkify text={l.materials} className="mt-3 text-sm leading-relaxed whitespace-pre-line text-muted" />}
      </div>
      {isUrl(l.location) && !past && (
        <Button
          href={l.location}
          target="_blank"
          rel="noopener noreferrer"
          size="sm"
          icon={<ArrowUpRight aria-hidden="true" className="size-4" />}
          className="self-start"
        >
          Подключиться
        </Button>
      )}
    </Card>
  );
}

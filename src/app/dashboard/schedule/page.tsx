import type { Metadata } from "next";
import { ArrowUpRight, MapPin, Paperclip, Video } from "lucide-react";
import { Badge, Button, Card } from "@/components/ui";
import { CabinetFrame, Empty, PageTitle } from "@/components/cabinet/CabinetFrame";
import { Linkify } from "@/components/cabinet/Linkify";
import { TelegramConnect } from "@/components/cabinet/TelegramConnect";
import { telegramConfigured } from "@/lib/telegram";
import type { Session } from "@/lib/auth";
import {
  ABSENCE_LIMIT,
  ATTENDANCE_LABELS,
  ATTENDANCE_TONES,
  type AttendanceStatus,
  dayKey,
  formatDay,
  formatDuration,
  formatTime,
  LESSON_COLUMNS,
  lessonLink,
  lessonWhen,
  shortUrl,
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
  const [{ data: markRows }, { data: tg }] = await Promise.all([
    session.supabase.from("attendance").select("lesson_id, status").eq("student_id", session.user.id),
    session.supabase.from("telegram_links").select("chat_id").eq("user_id", session.user.id).maybeSingle(),
  ]);
  const marks = new Map(((markRows ?? []) as { lesson_id: string; status: AttendanceStatus }[]).map((m) => [m.lesson_id, m.status]));
  const absences = [...marks.values()].filter((st) => st === "absent").length;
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
        {telegramConfigured() && <TelegramConnect linked={Boolean(tg?.chat_id)} />}
        {marks.size > 0 && <AttendanceNote absences={absences} marked={marks.size} />}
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
                    <LessonCard lesson={l} now={now} />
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
                  <LessonCard lesson={l} now={now} past mark={marks.get(l.id)} />
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </>
  );
}

function WhenBadge({ when }: { when: ReturnType<typeof lessonWhen> }) {
  if (when.kind === "live" || when.kind === "soon") {
    return (
      <Badge tone="dark">
        <span aria-hidden="true" className="size-1.5 animate-pulse rounded-full bg-current motion-reduce:animate-none" />
        {when.label}
      </Badge>
    );
  }
  return <Badge tone={when.kind === "today" ? "outline" : "neutral"}>{when.label}</Badge>;
}

function AttendanceNote({ absences, marked }: { absences: number; marked: number }) {
  const over = absences >= ABSENCE_LIMIT;
  return (
    <Card padding="sm" className={cn("text-sm", over && "border-danger/40")}>
      <p className="font-medium text-ink">
        Пропусков без уважительной причины: {absences} из {ABSENCE_LIMIT} допустимых
      </p>
      <p className={cn("mt-1", over ? "text-danger" : "text-muted")}>
        {over
          ? "Лимит пропусков исчерпан — по правилу буткэмпа это исключение. Напиши наставнику."
          : `Отмечено уроков: ${marked}. Если не можешь прийти — предупреди наставника заранее, тогда пропуск будет уважительным.`}
      </p>
    </Card>
  );
}

function LessonCard({ lesson: l, now, past, mark }: { lesson: Lesson; now: number; past?: boolean; mark?: AttendanceStatus }) {
  const end = new Date(Date.parse(l.starts_at) + l.duration_min * 60_000).toISOString();
  const link = lessonLink(l.location);
  const when = lessonWhen(l.starts_at, l.duration_min, now);
  const showButton = link && !past;

  return (
    <Card
      padding="sm"
      className={cn(
        "grid grid-cols-1 gap-4 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:gap-x-6",
        past && "bg-surface/60 shadow-none",
        when.kind === "live" && "ring-2 ring-ink",
      )}
    >
      {/* Время: на телефоне — строка, на десктопе — плитка слева */}
      <div className="flex items-center gap-4 rounded-tile bg-canvas px-4 py-3 sm:w-36 sm:flex-col sm:items-start sm:gap-1.5 sm:self-stretch sm:py-4">
        <p className="font-serif text-3xl leading-none text-ink tabular-nums">{formatTime(l.starts_at)}</p>
        <p className="text-xs leading-relaxed text-muted">
          до {formatTime(end)}
          <span className="sm:hidden"> · </span>
          <br className="hidden sm:block" />
          {formatDuration(l.duration_min)}
        </p>
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={TRACK_TONES[l.track]}>{TRACK_LABELS[l.track]}</Badge>
          {past ? (
            <>
              <span className="text-xs text-muted first-letter:uppercase">{formatDay(l.starts_at)}</span>
              {mark && <Badge tone={ATTENDANCE_TONES[mark]}>{ATTENDANCE_LABELS[mark]}</Badge>}
            </>
          ) : (
            <WhenBadge when={when} />
          )}
        </div>
        <h3 className="mt-2.5 text-lg leading-snug font-semibold text-ink sm:text-xl">{l.title}</h3>
        {l.location && (
          <p className="mt-1.5 flex min-w-0 items-center gap-2 text-sm text-muted">
            {link ? (
              <Video aria-hidden="true" className="size-4 shrink-0" />
            ) : (
              <MapPin aria-hidden="true" className="size-4 shrink-0" />
            )}
            <span className="truncate">{link ? `Онлайн · ${shortUrl(link)}` : l.location}</span>
          </p>
        )}
      </div>

      {showButton && (
        <Button
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          iconLeft={<Video aria-hidden="true" className="size-4" />}
          icon={<ArrowUpRight aria-hidden="true" className="size-4" />}
          className="w-full sm:w-auto"
          aria-label={`Открыть урок «${l.title}» (в новой вкладке)`}
        >
          Открыть урок
        </Button>
      )}

      {l.materials && (
        <div className="rounded-tile border border-line px-4 py-3 sm:col-span-2 sm:col-start-2">
          <p className="mb-1 flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted uppercase">
            <Paperclip aria-hidden="true" className="size-3.5" />
            Материалы
          </p>
          <Linkify text={l.materials} short className="text-sm leading-relaxed whitespace-pre-line text-ink" />
        </div>
      )}
    </Card>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import {
  ADMISSIONS_CALENDAR,
  ADMISSIONS_SEASON,
  CALENDAR_KIND_LABELS,
  type CalendarEvent,
  type CalendarKind,
} from "@content/admissions";
import { Badge, Card, type Tone } from "@/components/ui";
import { AdmissionsNav, CabinetFrame, Empty, PageTitle } from "@/components/cabinet/CabinetFrame";
import { AddCalendarButton } from "@/components/cabinet/StudentForms";
import { daysUntil, formatDateOnly } from "@/lib/cabinet/shared";
import { cn, plural } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Календарь сезона — кабинет UniMax",
  robots: { index: false, follow: false },
};

const KIND_TONES: Record<CalendarKind, Tone> = {
  sat: "sat",
  "sat-reg": "sat",
  opens: "ielts",
  closes: "ec",
  nomination: "essay",
};

const FILTERS: { id: string; label: string; kinds: CalendarKind[] | null }[] = [
  { id: "all", label: "Всё", kinds: null },
  { id: "deadlines", label: "Дедлайны", kinds: ["closes", "nomination"] },
  { id: "sat", label: "SAT", kinds: ["sat", "sat-reg"] },
  { id: "opens", label: "Открытие приёма", kinds: ["opens"] },
];

const monthFmt = new Intl.DateTimeFormat("ru-RU", { month: "long", year: "numeric", timeZone: "UTC" });

export default function CalendarPage({ searchParams }: PageProps<"/dashboard/deadlines/calendar">) {
  return (
    <CabinetFrame
      active="deadlines"
      next="/dashboard/deadlines/calendar"
      render={async () => {
        const f = (await searchParams).show;
        return <Calendar filter={FILTERS.find((x) => x.id === f) ?? FILTERS[0]} />;
      }}
    />
  );
}

function byMonth(events: CalendarEvent[]) {
  const map = new Map<string, CalendarEvent[]>();
  for (const e of events) {
    const k = e.date.slice(0, 7);
    map.set(k, [...(map.get(k) ?? []), e]);
  }
  return [...map.entries()];
}

function left(days: number) {
  if (days === 0) return "сегодня";
  if (days === 1) return "завтра";
  return `через ${days} ${plural(days, ["день", "дня", "дней"])}`;
}

function Calendar({ filter }: { filter: (typeof FILTERS)[number] }) {
  const now = new Date();
  const events = [...ADMISSIONS_CALENDAR]
    .sort((a, b) => a.date.localeCompare(b.date))
    .filter((e) => !filter.kinds || filter.kinds.includes(e.kind));
  const upcoming = events.filter((e) => daysUntil(e.date, now) >= 0);
  const past = events.filter((e) => daysUntil(e.date, now) < 0).reverse();

  return (
    <>
      <PageTitle
        title="Календарь"
        italic="сезона."
        text={`Ключевые даты поступления ${ADMISSIONS_SEASON}: SAT в НИШ Семей, регистрация на SAT, раунды вузов Азии и Европы, стипендии. Даты меняются — перед подачей сверяйся с сайтом вуза.`}
      />
      <AdmissionsNav active="calendar" />

      <nav aria-label="Фильтр событий" className="mt-6">
        <ul className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <li key={f.id}>
              <Link
                href={f.id === "all" ? "/dashboard/deadlines/calendar" : `/dashboard/deadlines/calendar?show=${f.id}`}
                aria-current={f.id === filter.id ? "true" : undefined}
                className={cn(
                  "inline-flex rounded-full px-3 py-1 text-sm transition-colors",
                  f.id === filter.id ? "bg-ink/[0.08] font-medium text-ink" : "text-muted hover:text-ink",
                )}
              >
                {f.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-6 space-y-8">
        {upcoming.length === 0 ? (
          <Empty>В этом сезоне больше нет событий такого типа.</Empty>
        ) : (
          byMonth(upcoming).map(([month, items]) => (
            <section key={month} aria-label={monthFmt.format(new Date(`${month}-01T00:00:00Z`))}>
              <h2 className="mb-3 text-sm font-medium text-muted first-letter:uppercase">
                {monthFmt.format(new Date(`${month}-01T00:00:00Z`)).replace(" г.", "")}
              </h2>
              <ul className="grid gap-3">
                {items.map((e) => (
                  <EventRow key={e.id} event={e} days={daysUntil(e.date, now)} />
                ))}
              </ul>
            </section>
          ))
        )}

        {past.length > 0 && (
          <details>
            <summary className="cursor-pointer text-sm font-medium text-muted hover:text-ink">
              Прошедшие события · {past.length}
            </summary>
            <ul className="mt-4 grid gap-3">
              {past.map((e) => (
                <EventRow key={e.id} event={e} days={daysUntil(e.date, now)} past />
              ))}
            </ul>
          </details>
        )}
      </div>
    </>
  );
}

function EventRow({ event: e, days, past }: { event: CalendarEvent; days: number; past?: boolean }) {
  return (
    <li>
      <Card padding="sm" className={cn("flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5", past && "bg-surface/60")}>
        <div className="shrink-0 sm:w-36">
          <p className={cn("text-[15px] font-medium", past ? "text-muted" : "text-ink")}>{formatDateOnly(e.date)}</p>
          {!past && <p className="text-xs text-muted">{left(days)}</p>}
        </div>
        <div className="min-w-0 flex-1">
          <Badge tone={past ? "outline" : KIND_TONES[e.kind]}>{CALENDAR_KIND_LABELS[e.kind]}</Badge>
          <p className="mt-2 text-ink">
            <span className="font-medium">{e.org}</span>
            <span className="text-muted"> — {e.what}</span>
          </p>
        </div>
        {!past && <AddCalendarButton eventId={e.id} label={`${e.org}, ${formatDateOnly(e.date)}`} />}
      </Card>
    </li>
  );
}

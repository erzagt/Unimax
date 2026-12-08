import type { Metadata } from "next";
import Link from "next/link";
import { ADMISSIONS_CALENDAR } from "@content/admissions";
import { Badge, Card } from "@/components/ui";
import { AdmissionsNav, CabinetFrame, Empty, PageTitle } from "@/components/cabinet/CabinetFrame";
import { DeadlineForm, DeadlineStatusForm, DeleteDeadlineButton } from "@/components/cabinet/StudentForms";
import type { Session } from "@/lib/auth";
import {
  DEADLINE_COLUMNS,
  daysUntil,
  formatDateOnly,
  ROUND_LABELS,
  type Deadline,
} from "@/lib/cabinet/shared";
import { cn, plural } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Дедлайны — кабинет UniMax",
  robots: { index: false, follow: false },
};

export default function DeadlinesPage({ searchParams }: PageProps<"/dashboard/deadlines">) {
  return (
    <CabinetFrame
      active="deadlines"
      next="/dashboard/deadlines"
      render={async (s) => {
        const u = (await searchParams).university;
        return <Deadlines session={s} university={typeof u === "string" ? u.slice(0, 150) : ""} />;
      }}
    />
  );
}

function left(days: number) {
  if (days === 0) return "сегодня";
  if (days === 1) return "завтра";
  if (days < 0) return "прошёл";
  return `через ${days} ${plural(days, ["день", "дня", "дней"])}`;
}

async function Deadlines({ session, university }: { session: Session; university: string }) {
  const { data } = await session.supabase
    .from("deadlines")
    .select(DEADLINE_COLUMNS)
    .eq("student_id", session.user.id)
    .order("due_on", { ascending: true });
  const rows = (data ?? []) as Deadline[];
  const now = new Date();
  const active = rows.filter((r) => r.status !== "submitted" && daysUntil(r.due_on, now) >= 0);
  const rest = rows.filter((r) => !active.includes(r));
  const soon = ADMISSIONS_CALENDAR.filter((e) => daysUntil(e.date, now) >= 0).slice(0, 4);

  return (
    <>
      <PageTitle
        title="Дедлайны"
        italic="поступления."
        text="Твой список вузов и стипендий. Проверяй даты на официальных сайтах — они меняются каждый год."
      />
      <AdmissionsNav active="mine" />

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px] lg:items-start">
        <div className="space-y-8">
          <section aria-labelledby="dl-active">
            <h2 id="dl-active" className="mb-3 text-sm font-medium text-muted">
              Впереди · {active.length}
            </h2>
            {active.length === 0 ? (
              <Empty>Добавь первый вуз — и мы посчитаем, сколько дней осталось.</Empty>
            ) : (
              <ul className="grid gap-3">
                {active.map((r) => (
                  <Row key={r.id} row={r} days={daysUntil(r.due_on, now)} />
                ))}
              </ul>
            )}
          </section>
          {rest.length > 0 && (
            <section aria-labelledby="dl-rest">
              <h2 id="dl-rest" className="mb-3 text-sm font-medium text-muted">
                Поданные и прошедшие · {rest.length}
              </h2>
              <ul className="grid gap-3">
                {rest.map((r) => (
                  <Row key={r.id} row={r} days={daysUntil(r.due_on, now)} muted />
                ))}
              </ul>
            </section>
          )}
        </div>

        <div className="grid gap-4 lg:sticky lg:top-6">
          <Card padding="md" id="add" className="scroll-mt-6">
            <h2 className="font-serif text-2xl font-medium text-ink">Добавить</h2>
            <div className="mt-5">
              <DeadlineForm key={university} university={university} />
            </div>
          </Card>
          {soon.length > 0 && (
            <Card padding="md">
              <h2 className="font-serif text-xl font-medium text-ink">Скоро в календаре</h2>
              <ul className="mt-4 space-y-3">
                {soon.map((e) => (
                  <li key={e.id} className="text-sm">
                    <p className="text-xs text-muted">{formatDateOnly(e.date)}</p>
                    <p className="text-ink">
                      <span className="font-medium">{e.org}</span> — {e.what.toLowerCase()}
                    </p>
                  </li>
                ))}
              </ul>
              <Link
                href="/dashboard/deadlines/calendar"
                className="mt-4 inline-block text-sm font-medium text-ink underline underline-offset-4"
              >
                Весь календарь сезона
              </Link>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}

function Row({ row: r, days, muted }: { row: Deadline; days: number; muted?: boolean }) {
  const urgent = !muted && days <= 14;
  return (
    <li>
      <Card padding="sm" className={cn("flex flex-col gap-4 sm:flex-row sm:items-center", muted && "bg-surface/60")}>
        <div className="shrink-0 sm:w-24">
          <p className={cn("font-serif text-3xl tabular-nums", muted ? "text-muted" : "text-ink")}>
            {r.status === "submitted" ? "✓" : days >= 0 ? days : "—"}
          </p>
          <p className="text-xs text-muted">{r.status === "submitted" ? "подано" : left(days)}</p>
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="outline">{ROUND_LABELS[r.round]}</Badge>
            {urgent && <Badge tone="ec">Скоро</Badge>}
          </div>
          <p className="mt-2 text-[16px] font-medium text-ink">
            {r.university}
            {r.program && <span className="font-normal text-muted"> · {r.program}</span>}
          </p>
          <p className="text-sm text-muted">{formatDateOnly(r.due_on)}</p>
          {r.note && <p className="mt-2 text-sm leading-relaxed text-muted">{r.note}</p>}
        </div>
        <div className="flex items-center gap-1">
          <DeadlineStatusForm id={r.id} status={r.status} label={r.university} />
          <DeleteDeadlineButton id={r.id} label={r.university} />
        </div>
      </Card>
    </li>
  );
}

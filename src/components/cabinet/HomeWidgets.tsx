import Link from "next/link";
import { ArrowRight, Check, ChevronRight, Flame, Target } from "lucide-react";
import { Card } from "@/components/ui";
import type { Activity, PlanItem, WeakSkill } from "@/lib/cabinet/home";
import { SECTION_TITLES, SKILL_LABELS, type SectionId } from "@/lib/sat/types";
import { cn, plural } from "@/lib/utils";

const SKILL_SECTION: Record<string, SectionId> = {};
for (const s of ["words", "structure", "cross-text", "central-idea", "evidence-text", "evidence-data", "inference", "boundaries", "form", "transitions", "synthesis"]) {
  SKILL_SECTION[s] = "rw";
}

function WidgetTitle({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <h2 className="font-serif text-2xl font-medium text-ink">{children}</h2>
      {aside && <span className="text-xs text-muted tabular-nums">{aside}</span>}
    </div>
  );
}

// ---------------------------------------------------------------------------
// План на сегодня
// ---------------------------------------------------------------------------

export function TodayPlan({ items }: { items: PlanItem[] }) {
  const done = items.filter((i) => i.done).length;
  return (
    <Card padding="md">
      <WidgetTitle aside={items.length ? `${done} из ${items.length}` : undefined}>План на сегодня</WidgetTitle>
      {items.length === 0 ? (
        <p className="mt-3 text-sm leading-relaxed sm:text-base text-muted">
          Сегодня без обязательных дел. Хороший день, чтобы повторить слова или пройти пробник.
        </p>
      ) : (
        <ul className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-2">
          {items.map((it) => (
            <li key={it.id}>
              <Link
                href={it.href}
                className="group flex items-center gap-3 rounded-2xl border border-line px-3.5 py-3 transition-colors hover:border-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-6 shrink-0 items-center justify-center rounded-full border",
                    it.done ? "border-ink bg-ink text-canvas" : "border-line-strong",
                  )}
                >
                  {it.done && <Check className="size-3.5" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={cn("block text-base font-medium", it.done ? "text-muted line-through" : "text-ink")}>
                    {it.title}
                  </span>
                  <span className="block truncate text-sm text-muted">{it.hint}</span>
                </span>
                <span className="sr-only">{it.done ? "— выполнено" : "— не выполнено"}</span>
                <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

// ---------------------------------------------------------------------------
// Над чем поработать
// ---------------------------------------------------------------------------

export function WeakSkills({ skills }: { skills: WeakSkill[] }) {
  return (
    <Card padding="md">
      <WidgetTitle aside="по пробникам и практике">Над чем поработать</WidgetTitle>
      {skills.length === 0 ? (
        <p className="mt-3 text-sm leading-relaxed sm:text-base text-muted">
          Пока мало данных. Пройди пробник или практику курса — здесь появятся темы с самой низкой точностью.
        </p>
      ) : (
        <ul className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-4">
          {skills.map((s) => {
            const p = Math.round((s.correct / s.total) * 100);
            return (
              <li key={s.skill}>
                <div className="flex items-start justify-between gap-3 text-sm">
                  <span className="flex min-w-0 items-start gap-2">
                    <Target aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-muted" />
                    <span className="min-w-0">
                      <span className="block font-medium text-ink">{SKILL_LABELS[s.skill]}</span>
                      <span className="block text-xs text-muted">{SECTION_TITLES[SKILL_SECTION[s.skill] ?? "math"]}</span>
                    </span>
                  </span>
                  <span className="shrink-0 font-semibold text-ink tabular-nums">{p}%</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line" aria-hidden="true">
                  <div className="h-full rounded-full bg-ink" style={{ width: `${p}%` }} />
                </div>
                <div className="mt-1.5 flex items-center justify-between gap-3 text-xs text-muted">
                  <span className="tabular-nums">
                    {s.correct} из {s.total} {plural(s.total, ["ответа", "ответов", "ответов"])} верно
                  </span>
                  <Link href={s.href} className="inline-flex items-center gap-1 font-medium text-ink underline-offset-4 hover:underline">
                    Потренировать <ArrowRight aria-hidden="true" className="size-3.5" />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}

// ---------------------------------------------------------------------------
// Серия и календарь активности
// ---------------------------------------------------------------------------

const WEEK = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];
const MONTHS = ["январь", "февраль", "март", "апрель", "май", "июнь", "июль", "август", "сентябрь", "октябрь", "ноябрь", "декабрь"];
const KIND_LABELS: Record<string, string> = { course: "курс", vocab: "слова", test: "пробник", homework: "домашка", essay: "эссе", practice: "тренировка" };

function level(count: number) {
  if (count <= 0) return 0;
  if (count <= 3) return 1;
  if (count <= 10) return 2;
  return 3;
}

export function ActivityCard({ activity }: { activity: Activity }) {
  const [y, m] = activity.today.split("-").map(Number);
  const daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const firstWeekday = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7;
  const cells: (string | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => `${y}-${String(m).padStart(2, "0")}-${String(i + 1).padStart(2, "0")}`),
  ];
  const activeThisMonth = cells.filter((d) => d && activity.days.has(d)).length;

  return (
    <Card padding="md">
      <div className="flex items-start gap-4">
        <span
          className={cn(
            "flex size-14 shrink-0 items-center justify-center rounded-2xl",
            activity.streak > 0 ? "bg-ink text-canvas" : "bg-line text-muted",
          )}
        >
          <Flame aria-hidden="true" className="size-7" />
        </span>
        <div className="min-w-0">
          <p className="font-serif text-3xl font-medium text-ink tabular-nums">
            {activity.streak} <span className="text-lg text-muted">{plural(activity.streak, ["день", "дня", "дней"])} подряд</span>
          </p>
          <p className="mt-0.5 text-sm text-muted">
            {activity.streak > 0 && !activity.doneToday
              ? "Позанимайся сегодня, чтобы не прервать серию."
              : activity.doneToday
                ? "Сегодня уже занимался — так держать!"
                : "Начни серию: шаг курса, слова или пробник."}
          </p>
          {activity.best > 1 && <p className="mt-0.5 text-xs text-muted">Лучшая серия: {activity.best}</p>}
        </div>
      </div>

      <div className="mt-6 flex items-baseline justify-between gap-3">
        <p className="text-sm font-medium text-ink first-letter:uppercase">
          {MONTHS[m - 1]} {y}
        </p>
        <p className="text-xs text-muted tabular-nums">
          {activeThisMonth} {plural(activeThisMonth, ["день", "дня", "дней"])} с занятиями
        </p>
      </div>
      <div className="mt-3 grid grid-cols-7 gap-1.5 text-center" role="grid" aria-label="Календарь занятий">
        {WEEK.map((d) => (
          <span key={d} className="pb-1 text-xs text-muted" aria-hidden="true">
            {d}
          </span>
        ))}
        {cells.map((d, k) => {
          if (!d) return <span key={`e${k}`} aria-hidden="true" />;
          const a = activity.days.get(d);
          const lv = level(a?.count ?? 0);
          const future = d > activity.today;
          const label = `${Number(d.slice(8))} ${MONTHS[m - 1]}: ${a ? `занимался (${a.kinds.map((x) => KIND_LABELS[x] ?? x).join(", ")})` : future ? "впереди" : "без занятий"}`;
          return (
            <span
              key={d}
              role="gridcell"
              aria-label={label}
              title={label}
              className={cn(
                "flex h-9 items-center justify-center rounded-lg sm:h-10 text-xs tabular-nums",
                lv === 0 && (future ? "bg-transparent text-muted/50" : "bg-line/60 text-muted"),
                lv === 1 && "bg-ink/20 text-ink",
                lv === 2 && "bg-ink/50 text-canvas",
                lv === 3 && "bg-ink text-canvas",
                d === activity.today && "ring-2 ring-ink ring-offset-2 ring-offset-surface",
              )}
            >
              {Number(d.slice(8))}
            </span>
          );
        })}
      </div>
      <div className="mt-3 flex items-center justify-end gap-1.5 text-xs text-muted" aria-hidden="true">
        меньше
        <span className="size-3 rounded bg-line/60" />
        <span className="size-3 rounded bg-ink/20" />
        <span className="size-3 rounded bg-ink/50" />
        <span className="size-3 rounded bg-ink" />
        больше
      </div>
    </Card>
  );
}

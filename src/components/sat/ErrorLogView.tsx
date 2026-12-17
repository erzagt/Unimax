import Link from "next/link";
import { Badge, Card } from "@/components/ui";
import { ConclusionForm, ErrorNoteForm } from "@/components/sat/ErrorLogForms";
import { formatDateOnly } from "@/lib/cabinet/shared";
import {
  ERROR_TYPE_LABELS,
  mid,
  rangeText,
  SKILL_EN,
  SOURCE_LABELS,
  type ErrorEntry,
  type ErrorSource,
  type SkillLoss,
  type TestRow,
} from "@/lib/sat/error-log-shared";
import { DOMAIN_LABELS, SECTION_TITLES, type SectionId, type Skill } from "@/lib/sat/types";
import { cn } from "@/lib/utils";

/** Журнал ошибок: таблицы для ученика (/dashboard/errors) и наставника (/admin/school/errors/[id]). */

const day = (iso: string) => formatDateOnly(iso.slice(0, 10));
const answerText = (e: Pick<ErrorEntry, "chosen" | "answer">) => `${e.chosen ?? "пропуск"} → ${e.answer}`;

/** Ссылка на разбор вопроса: у ученика и наставника разные страницы. */
export function entryHref(e: ErrorEntry, staff: boolean) {
  if (e.attemptId) return staff ? `/admin/school/tests/attempt/${e.attemptId}` : `/dashboard/tests/${e.attemptId}`;
  if (e.stepId) return `/dashboard/course/${e.stepId}`;
  return null;
}

export function TestsTable({ tests, goal, staff }: { tests: TestRow[]; goal: number | null; staff?: boolean }) {
  if (tests.length === 0) {
    return (
      <Card padding="md" className="text-sm text-muted">
        Пробников пока нет. После каждого пробника здесь появятся баллы, прирост и расстояние до цели.
      </Card>
    );
  }
  return (
    <ul className="grid gap-3">
      {tests.map((t) => {
        const gap = goal && t.mode === "full" ? goal - mid(t.total) : null;
        return (
          <li key={t.attemptId}>
            <Card padding="md" className="grid gap-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-muted">{day(t.date)}</p>
                  <p className="font-medium text-ink">{t.title}</p>
                </div>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm tabular-nums">
                  {t.rw && (
                    <span>
                      <span className="block text-xs text-muted">RW</span>
                      {rangeText(t.rw)}
                    </span>
                  )}
                  {t.math && (
                    <span>
                      <span className="block text-xs text-muted">Math</span>
                      {rangeText(t.math)}
                    </span>
                  )}
                  {t.mode === "full" && (
                    <span>
                      <span className="block text-xs text-muted">Общий</span>
                      <b className="text-ink">{rangeText(t.total)}</b>
                    </span>
                  )}
                  <span>
                    <span className="block text-xs text-muted">Прирост</span>
                    {t.growth == null ? "—" : `${t.growth > 0 ? "+" : ""}${t.growth}`}
                  </span>
                  {gap != null && (
                    <span>
                      <span className="block text-xs text-muted">До цели</span>
                      {gap <= 0 ? "цель есть" : gap}
                    </span>
                  )}
                </div>
              </div>
              <ConclusionForm attemptId={t.attemptId} conclusion={t.conclusion} staff={staff} />
            </Card>
          </li>
        );
      })}
    </ul>
  );
}

export function LossesTable({ losses, hrefFor }: { losses: SkillLoss[]; hrefFor?: (s: Skill) => string }) {
  if (losses.length === 0) return null;
  return (
    <div className="overflow-x-auto rounded-card border border-line/70 bg-surface shadow-soft">
      <table className="w-full min-w-[520px] text-sm">
        <thead>
          <tr className="border-b border-line text-left text-xs text-muted">
            <th scope="col" className="px-4 py-3 font-medium">Тема (Skill)</th>
            <th scope="col" className="px-4 py-3 font-medium">Направление (Domain)</th>
            <th scope="col" className="px-4 py-3 text-right font-medium">Ошибок</th>
            <th scope="col" className="px-4 py-3 text-right font-medium">Точность</th>
          </tr>
        </thead>
        <tbody>
          {losses.map((l) => {
            const acc = Math.round(((l.total - l.wrong) / l.total) * 100);
            return (
              <tr key={l.skill} className="border-b border-line last:border-0">
                <td className="px-4 py-3">
                  {hrefFor ? (
                    <Link href={hrefFor(l.skill)} className="font-medium text-ink underline-offset-4 hover:underline">
                      {SKILL_EN[l.skill]}
                    </Link>
                  ) : (
                    <span className="font-medium text-ink">{SKILL_EN[l.skill]}</span>
                  )}
                  <span className="block text-xs text-muted">{SECTION_TITLES[l.section]}</span>
                </td>
                <td className="px-4 py-3 text-muted">{DOMAIN_LABELS[l.domain]}</td>
                <td className="px-4 py-3 text-right tabular-nums">{l.wrong}</td>
                <td className={cn("px-4 py-3 text-right tabular-nums", acc < 70 ? "font-medium text-danger" : "text-muted")}>
                  {acc}% <span className="text-xs text-muted">из {l.total}</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export type LogFilter = { section?: SectionId; source?: ErrorSource; skill?: Skill; todo?: boolean };

/** Капсулы фильтров журнала. */
export function LogFilters({ base, filter, staff }: { base: string; filter: LogFilter; staff?: boolean }) {
  const href = (patch: Partial<Record<keyof LogFilter, string | undefined>>) => {
    const cur: Record<string, string | undefined> = {
      section: filter.section,
      source: filter.source,
      skill: filter.skill,
      todo: filter.todo ? "1" : undefined,
      ...patch,
    };
    const q = new URLSearchParams(Object.entries(cur).filter((e): e is [string, string] => Boolean(e[1])));
    const s = q.toString();
    return s ? `${base}?${s}` : base;
  };
  const chip = (label: string, to: string, on: boolean) => (
    <Link
      key={label}
      href={to}
      aria-current={on ? "page" : undefined}
      className={cn(
        "rounded-full border px-3.5 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
        on ? "border-ink bg-ink text-canvas" : "border-line bg-surface text-muted hover:text-ink",
      )}
    >
      {label}
    </Link>
  );
  return (
    <nav aria-label="Фильтры журнала" className="flex flex-wrap gap-2">
      {chip("Все разделы", href({ section: undefined }), !filter.section)}
      {chip("Reading and Writing", href({ section: "rw" }), filter.section === "rw")}
      {chip("Math", href({ section: "math" }), filter.section === "math")}
      <span aria-hidden="true" className="mx-1 self-center text-line-strong">|</span>
      {chip("Все источники", href({ source: undefined }), !filter.source)}
      {(Object.keys(SOURCE_LABELS) as ErrorSource[]).map((s) => chip(SOURCE_LABELS[s], href({ source: s }), filter.source === s))}
      <span aria-hidden="true" className="mx-1 self-center text-line-strong">|</span>
      {chip(staff ? "Не разобраны учеником" : "Не разобраны", href({ todo: filter.todo ? undefined : "1" }), Boolean(filter.todo))}
      {filter.skill && chip(`${SKILL_EN[filter.skill]} ✕`, href({ skill: undefined }), true)}
    </nav>
  );
}

export function applyFilter(entries: ErrorEntry[], f: LogFilter) {
  return entries.filter(
    (e) =>
      (!f.section || e.section === f.section) &&
      (!f.source || e.source === f.source) &&
      (!f.skill || e.skill === f.skill) &&
      (!f.todo || !e.note || (!e.note.error_type && !e.note.rule)),
  );
}

/** Ученику: карточки ошибок с формой разбора. */
export function EntryCards({ entries }: { entries: ErrorEntry[] }) {
  return (
    <ul className="grid gap-3">
      {entries.map((e) => {
        const href = entryHref(e, false);
        const done = Boolean(e.note && (e.note.error_type || e.note.rule));
        return (
          <li key={e.key}>
            <details className="group rounded-card border border-line/70 bg-surface shadow-soft" open={false}>
              <summary className="flex cursor-pointer list-none flex-col gap-2 p-4 [&::-webkit-details-marker]:hidden">
                <span className="flex flex-wrap items-center gap-2 text-xs text-muted">
                  {day(e.date)} · {SOURCE_LABELS[e.source]}
                  <Badge>{e.section === "rw" ? "RW" : "Math"}</Badge>
                  {done ? <Badge tone="dark">Разобрано</Badge> : <Badge tone="outline">Разобрать</Badge>}
                </span>
                <span className="font-medium text-ink">{SKILL_EN[e.skill]}</span>
                <span className="text-sm text-muted">
                  {e.sourceTitle}
                  {e.where !== "—" && ` · ${e.where}`} · <span className="tabular-nums text-ink">{answerText(e)}</span>
                </span>
                {done && e.note && (
                  <span className="text-sm text-muted">
                    {e.note.error_type && <b className="font-medium text-ink">{ERROR_TYPE_LABELS[e.note.error_type]}. </b>}
                    {e.note.rule}
                  </span>
                )}
              </summary>
              <div className="grid gap-3 border-t border-line p-4">
                {href && (
                  <Link href={href} className="text-sm font-medium text-ink underline underline-offset-4">
                    Открыть вопрос и разбор
                  </Link>
                )}
                <ErrorNoteForm itemKey={e.key} note={e.note} />
              </div>
            </details>
          </li>
        );
      })}
    </ul>
  );
}

/** Наставнику: таблица как в журнале ошибок (Excel-формат). */
export function EntriesTable({ entries, offset = 0 }: { entries: ErrorEntry[]; offset?: number }) {
  return (
    <div className="overflow-x-auto rounded-card border border-line/70 bg-surface shadow-soft">
      <table className="w-full min-w-[980px] text-sm">
        <thead>
          <tr className="border-b border-line text-left align-bottom text-xs text-muted">
            {["№", "Дата", "Источник", "Раздел", "Тема (Skill)", "№ вопроса", "Ответ → верный", "Тип ошибки", "Своими словами", "Правило"].map((h) => (
              <th key={h} scope="col" className="px-3 py-3 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {entries.map((e, i) => {
            const href = entryHref(e, true);
            return (
              <tr key={e.key} className="border-b border-line align-top last:border-0">
                <td className="px-3 py-3 tabular-nums text-muted">{offset + i + 1}</td>
                <td className="px-3 py-3 whitespace-nowrap text-muted">{day(e.date)}</td>
                <td className="px-3 py-3">
                  {SOURCE_LABELS[e.source]}
                  <span className="block max-w-48 text-xs text-muted">{e.sourceTitle}</span>
                </td>
                <td className="px-3 py-3">{e.section === "rw" ? "RW" : "Math"}</td>
                <td className="px-3 py-3">
                  <span className="text-ink">{SKILL_EN[e.skill]}</span>
                  <span className="block text-xs text-muted">{DOMAIN_LABELS[e.domain]}</span>
                </td>
                <td className="px-3 py-3 whitespace-nowrap">
                  {href ? (
                    <Link href={href} className="underline-offset-4 hover:underline">
                      {e.where}
                    </Link>
                  ) : (
                    e.where
                  )}
                </td>
                <td className="px-3 py-3 whitespace-nowrap tabular-nums">{answerText(e)}</td>
                <td className="px-3 py-3">{e.note?.error_type ? ERROR_TYPE_LABELS[e.note.error_type] : <span className="text-muted">—</span>}</td>
                <td className="max-w-64 px-3 py-3 text-muted">{e.note?.note ?? "—"}</td>
                <td className="max-w-64 px-3 py-3 text-muted">{e.note?.rule ?? "—"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** Сколько ошибок какого типа отметил ученик. */
export function TypeBreakdown({ entries }: { entries: ErrorEntry[] }) {
  const counts = new Map<string, number>();
  for (const e of entries) if (e.note?.error_type) counts.set(e.note.error_type, (counts.get(e.note.error_type) ?? 0) + 1);
  const list = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  if (list.length === 0) return <p className="text-sm text-muted">Ученик ещё не отметил типы ошибок.</p>;
  return (
    <ul className="flex flex-wrap gap-2">
      {list.map(([t, n]) => (
        <li key={t}>
          <Badge>
            {ERROR_TYPE_LABELS[t as keyof typeof ERROR_TYPE_LABELS]} · {n}
          </Badge>
        </li>
      ))}
    </ul>
  );
}

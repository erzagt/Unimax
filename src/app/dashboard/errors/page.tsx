import type { Metadata } from "next";
import { Card } from "@/components/ui";
import { CabinetFrame, PageTitle } from "@/components/cabinet/CabinetFrame";
import { GoalForm } from "@/components/sat/ErrorLogForms";
import { applyFilter, EntryCards, LogFilters, LossesTable, TestsTable } from "@/components/sat/ErrorLogView";
import type { Session } from "@/lib/auth";
import { loadErrorLog } from "@/lib/sat/error-log";
import { parseLogFilter } from "@/lib/sat/error-log-filter";
import { plural } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Журнал ошибок — кабинет UniMax",
  robots: { index: false, follow: false },
};

const PAGE = 40;

export default function ErrorsPage({ searchParams }: PageProps<"/dashboard/errors">) {
  return (
    <CabinetFrame
      active="errors"
      next="/dashboard/errors"
      needsCabinet
      lockedTitle="Журнал ошибок"
      render={async (s) => <Errors session={s} query={await searchParams} />}
    />
  );
}

async function Errors({ session, query }: { session: Session; query: Record<string, string | string[] | undefined> }) {
  const log = await loadErrorLog(session.user.id, { forStudent: true });
  const filter = parseLogFilter(query);
  const list = applyFilter(log.entries, filter);
  const todo = log.entries.filter((e) => !e.note || (!e.note.error_type && !e.note.rule)).length;

  return (
    <div className="grid gap-10">
      <PageTitle
        title="Журнал"
        italic="ошибок"
        text="Балл растёт от разобранных ошибок. Все неверные ответы из пробников, курса SAT и тренировки собираются здесь сами — открой ошибку, посмотри разбор и запиши тип, что произошло и правило на будущее. Журнал видит твой наставник."
      />

      <section aria-labelledby="tests-title" className="grid gap-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="tests-title" className="font-serif text-2xl text-ink">
            Пробники
          </h2>
          <GoalForm goal={log.goal} />
        </div>
        <TestsTable tests={log.tests} goal={log.goal} />
        <p className="text-xs text-muted">Баллы — оценка UniMax по твоим ответам, а не официальная шкала College Board.</p>
      </section>

      {log.losses.length > 0 && (
        <section aria-labelledby="loss-title" className="grid gap-4">
          <h2 id="loss-title" className="font-serif text-2xl text-ink">
            Где теряются баллы
          </h2>
          <LossesTable losses={log.losses.slice(0, 8)} hrefFor={(s) => `/dashboard/errors?skill=${s}`} />
        </section>
      )}

      <section aria-labelledby="log-title" className="grid gap-4">
        <h2 id="log-title" className="font-serif text-2xl text-ink">
          Ошибки · {log.entries.length}
          {todo > 0 && (
            <span className="ml-2 align-middle font-sans text-sm text-muted">
              ждут разбора: {todo}
            </span>
          )}
        </h2>
        <LogFilters base="/dashboard/errors" filter={filter} />
        {log.hiddenHomework > 0 && (
          <p className="text-sm text-muted">
            Ещё {log.hiddenHomework} {plural(log.hiddenHomework, ["ошибка", "ошибки", "ошибок"])} из домашки-теста появятся после
            срока сдачи — тогда откроется разбор.
          </p>
        )}
        {list.length === 0 ? (
          <Card padding="md" className="text-sm text-muted">
            {log.entries.length === 0
              ? "Ошибок пока нет. Они появятся после пробника, практики курса или тренировки дня."
              : "По этому фильтру ошибок нет."}
          </Card>
        ) : (
          <EntryCards entries={list.slice(0, PAGE)} />
        )}
        {list.length > PAGE && (
          <p className="text-sm text-muted">
            Показаны последние {PAGE}. Чтобы увидеть остальные, выбери раздел, источник или тему.
          </p>
        )}
      </section>
    </div>
  );
}

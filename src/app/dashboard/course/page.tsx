import type { Metadata } from "next";
import Link from "next/link";
import { Check, ChevronRight, Lock } from "lucide-react";
import { Badge, Card } from "@/components/ui";
import { CabinetFrame, PageTitle } from "@/components/cabinet/CabinetFrame";
import type { Session } from "@/lib/auth";
import { COURSE_STEPS, stepStates } from "@/lib/course";
import { loadProgress } from "@/lib/course/progress";
import type { StepState } from "@/lib/course/types";
import { formatDateTime, nowMs } from "@/lib/cabinet/shared";
import { SECTION_TITLES } from "@/lib/sat/types";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Курс SAT — кабинет UniMax",
  robots: { index: false, follow: false },
};

export default function CoursePage() {
  return (
    <CabinetFrame
      active="course"
      next="/dashboard/course"
      needsCabinet
      lockedTitle="Курс SAT"
      render={(s) => <Course session={s} />}
    />
  );
}

async function Course({ session }: { session: Session }) {
  const progress = await loadProgress(session);
  const states = stepStates(progress, session.role !== "student", nowMs());
  const done = COURSE_STEPS.filter((s) => progress.has(s.id)).length;
  const total = COURSE_STEPS.length;

  return (
    <>
      <PageTitle
        title="Курс"
        italic="SAT."
        text="После каждого урока — свой шаг: конспект, алгоритм, ловушки, разобранные примеры и практика. Шаг открывается вечером после урока, по порядку."
      />
      <div className="mt-6 max-w-md">
        <div className="flex justify-between text-sm text-muted">
          <span>Пройдено</span>
          <span className="tabular-nums">
            {done} из {total}
          </span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} aria-label="Прогресс курса">
          <div className="h-full rounded-full bg-ink transition-[width]" style={{ width: `${total ? (done / total) * 100 : 0}%` }} />
        </div>
      </div>

      <ol className="mt-8 grid gap-3">
        {COURSE_STEPS.map((s) => {
          const state = states.get(s.id) ?? { kind: "prev" };
          const p = progress.get(s.id);
          const reachable = state.kind === "open" || state.kind === "done";
          const body = (
            <Card padding="sm" className={cn("flex items-center gap-4", !reachable && "bg-surface/60")}>
              <span
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-tile font-semibold tabular-nums",
                  state.kind === "done" ? "bg-ink text-canvas" : reachable ? "border border-ink text-ink" : "border border-line-strong text-muted",
                )}
              >
                {state.kind === "done" ? <Check className="size-5" aria-label="пройден" /> : s.n}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-muted">
                  {SECTION_TITLES[s.section]} · {s.lesson}
                </p>
                <p className={cn("mt-0.5 font-medium", reachable ? "text-ink" : "text-muted")}>{s.title}</p>
                <p className="mt-1 text-sm text-muted">
                  <StateLine state={state} score={p ? `${p.best_correct} из ${p.total}` : null} minutes={s.minutes} />
                </p>
              </div>
              {reachable ? (
                <ChevronRight aria-hidden="true" className="size-5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5" />
              ) : (
                <Lock aria-hidden="true" className="size-4 shrink-0 text-muted" />
              )}
            </Card>
          );
          return (
            <li key={s.id}>
              {reachable ? (
                <Link
                  href={`/dashboard/course/${s.id}`}
                  className="group block rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                >
                  {body}
                </Link>
              ) : (
                body
              )}
            </li>
          );
        })}
      </ol>
    </>
  );
}

function StateLine({ state, score, minutes }: { state: StepState; score: string | null; minutes: number }) {
  switch (state.kind) {
    case "done":
      return <>Пройден · лучший результат {score}</>;
    case "open":
      return (
        <>
          <Badge tone="sat" className="mr-2 px-2 py-0.5">
            Открыт
          </Badge>
          ≈ {minutes} мин
        </>
      );
    case "date":
      return <>Откроется {formatDateTime(state.opensAt)}, после урока</>;
    case "prev":
      return <>Сначала пройди предыдущий шаг</>;
  }
}

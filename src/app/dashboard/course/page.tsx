import type { Metadata } from "next";
import type { CourseId } from "@/lib/course/types";
import Link from "next/link";
import { Check, ChevronRight, Lock } from "lucide-react";
import { Badge, Card } from "@/components/ui";
import { CabinetFrame, PageTitle } from "@/components/cabinet/CabinetFrame";
import type { Session } from "@/lib/auth";
import { COURSES, getCourse, stepStates } from "@/lib/course";
import { loadProgress, loadWorks } from "@/lib/course/progress";
import type { StepState } from "@/lib/course/types";
import { formatDateTime, nowMs } from "@/lib/cabinet/shared";
import { SECTION_TITLES } from "@/lib/sat/types";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Курсы — кабинет UniMax",
  robots: { index: false, follow: false },
};

export default function CoursePage({ searchParams }: PageProps<"/dashboard/course">) {
  return (
    <CabinetFrame
      active="course"
      next="/dashboard/course"
      needsCabinet
      lockedTitle="Курсы UniMax"
      render={async (s) => <Course session={s} courseId={(await searchParams).course} />}
    />
  );
}

const DESCRIPTIONS: Record<CourseId, string> = {
  sat: "После каждого урока — свой шаг: конспект, алгоритм, ловушки, разобранные примеры и практика с разбором.",
  essay:
    "После каждого урока — свой шаг: конспект, приёмы, примеры, тест на понимание и письменное задание. Задание сдаёшь прямо в шаге, наставник отвечает там же.",
  ec: "После каждого урока — свой шаг: конспект, примеры, тест на понимание и задание по твоему проекту и списку активностей. Наставник отвечает прямо в шаге.",
};

async function Course({ session, courseId }: { session: Session; courseId: string | string[] | undefined }) {
  const course = getCourse(typeof courseId === "string" ? courseId : null) ?? COURSES[0];
  const [progress, works] = await Promise.all([loadProgress(session), loadWorks(session)]);
  const states = stepStates(progress, new Set(works.keys()), session.role !== "student", nowMs());
  const done = course.steps.filter((s) => states.get(s.id)?.kind === "done").length;
  const total = course.steps.length;

  return (
    <>
      <PageTitle title="Курс" italic={`${course.short}.`} text={`${DESCRIPTIONS[course.id]} Шаг открывается вечером после урока, по порядку.`} />

      <nav aria-label="Курсы" className="mt-6">
        <ul className="flex flex-wrap gap-2">
          {COURSES.map((c) => (
            <li key={c.id}>
              <Link
                href={c.id === "sat" ? "/dashboard/course" : `/dashboard/course?course=${c.id}`}
                aria-current={c.id === course.id ? "page" : undefined}
                className={cn(
                  "inline-flex rounded-full border px-4 py-1.5 text-sm transition-colors",
                  c.id === course.id ? "border-ink bg-ink text-canvas" : "border-line-strong text-ink hover:border-ink",
                )}
              >
                {c.title} · {c.month}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-6 max-w-md">
        <div className="flex justify-between text-sm text-muted">
          <span>Пройдено</span>
          <span className="tabular-nums">
            {done} из {total}
          </span>
        </div>
        <div
          className="mt-2 h-2 overflow-hidden rounded-full bg-line"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={done}
          aria-label={`Прогресс: ${course.title}`}
        >
          <div className="h-full rounded-full bg-ink transition-[width]" style={{ width: `${total ? (done / total) * 100 : 0}%` }} />
        </div>
      </div>

      <ol className="mt-8 grid gap-3">
        {course.steps.map((s) => {
          const state = states.get(s.id) ?? { kind: "prev" };
          const p = progress.get(s.id);
          const w = works.get(s.id);
          const reachable = state.kind === "open" || state.kind === "done";
          const tag = s.course === "essay" ? "Эссе" : s.course === "ec" ? "Активности" : SECTION_TITLES[s.section];
          const score =
            s.course !== "sat"
              ? w?.status === "reviewed"
                ? "есть отклик наставника"
                : w
                  ? "задание у наставника"
                  : null
              : p
                ? `лучший результат ${p.best_correct} из ${p.total}`
                : null;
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
                  {tag} · {s.lesson}
                </p>
                <p className={cn("mt-0.5 font-medium", reachable ? "text-ink" : "text-muted")}>{s.title}</p>
                <p className="mt-1 text-sm text-muted">
                  <StateLine state={state} score={score} minutes={s.minutes} />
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
      return <>Пройден{score ? ` · ${score}` : ""}</>;
    case "open":
      return (
        <>
          <Badge tone="sat" className="mr-2 px-2 py-0.5">
            Открыт
          </Badge>
          ≈ {minutes} мин{score ? ` · ${score}` : ""}
        </>
      );
    case "date":
      return <>Откроется {formatDateTime(state.opensAt)}, после урока</>;
    case "prev":
      return <>Сначала пройди предыдущий шаг</>;
  }
}

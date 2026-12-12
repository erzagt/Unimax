import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Lock } from "lucide-react";
import { Badge, Button, Card, IconTile } from "@/components/ui";
import { CabinetFrame } from "@/components/cabinet/CabinetFrame";
import { CourseBlocks } from "@/components/course/CourseBlocks";
import { CoursePractice } from "@/components/course/CoursePractice";
import { signFiles } from "@/lib/files-server";
import { CourseTaskForm, type InitialWork } from "@/components/course/CourseTaskForm";
import type { Session } from "@/lib/auth";
import { getCourse, getStep, gradePractice, publicStep, stepStates } from "@/lib/course";
import { loadProgress, loadWorks } from "@/lib/course/progress";
import type { PracticeResult } from "@/lib/course/types";
import { formatDateTime, nowMs } from "@/lib/cabinet/shared";
import type { Answers } from "@/lib/sat/score";
import { SECTION_TITLES } from "@/lib/sat/types";

export const metadata: Metadata = {
  title: "Шаг курса SAT — кабинет UniMax",
  robots: { index: false, follow: false },
};

export default function StepPage({ params }: PageProps<"/dashboard/course/[step]">) {
  return (
    <CabinetFrame
      active="course"
      next="/dashboard/course"
      needsCabinet
      lockedTitle="Курс SAT"
      render={(s) => <Step session={s} params={params} />}
    />
  );
}

async function Step({ session, params }: { session: Session; params: PageProps<"/dashboard/course/[step]">["params"] }) {
  const { step: id } = await params;
  const step = getStep(id);
  if (!step) notFound();

  const course = getCourse(step.course);
  if (!course) notFound();
  const [progress, works] = await Promise.all([loadProgress(session), loadWorks(session)]);
  const now = nowMs();
  const states = stepStates(progress, new Set(works.keys()), session.role !== "student", now);
  const state = states.get(step.id);
  const idx = course.steps.indexOf(step);
  const prev = course.steps[idx - 1];
  const next = course.steps[idx + 1];
  const allHref = step.course === "sat" ? "/dashboard/course" : `/dashboard/course?course=${step.course}`;
  const work = works.get(step.id);
  const initialWork: InitialWork | null = work
    ? {
        body: work.body,
        checklist: work.checklist ?? {},
        status: work.status,
        feedback: work.feedback,
        submitted_at: work.submitted_at,
        reviewed_at: work.reviewed_at,
        files: await signFiles(work.files),
      }
    : null;

  if (!state || state.kind === "date" || state.kind === "prev") {
    return (
      <Card padding="lg" className="max-w-xl">
        <IconTile tone="neutral">
          <Lock />
        </IconTile>
        <h1 className="mt-6 font-serif text-3xl text-ink">Шаг {step.n} пока закрыт</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">
          {state?.kind === "date"
            ? `Он откроется ${formatDateTime(state.opensAt)}, после урока.`
            : `Сначала пройди шаг ${prev?.n}: «${prev?.title}».`}
        </p>
        <Button href={allHref} variant="secondary" className="mt-6">
          Ко всем шагам
        </Button>
      </Card>
    );
  }

  const pub = publicStep(step);

  // Прошлая попытка: разбор открыт ученику, который уже сдавал практику
  let initial: (PracticeResult & { answers: Record<string, string> }) | null = null;
  const own = progress.get(step.id);
  if (own) {
    const { data } = await session.supabase
      .from("course_progress")
      .select("last_answers")
      .eq("user_id", session.user.id)
      .eq("step_id", step.id)
      .maybeSingle();
    const answers = (data?.last_answers ?? {}) as Answers;
    const graded = gradePractice(step, answers);
    initial = {
      answers: Object.fromEntries(Object.entries(answers).filter((e): e is [string, string] => typeof e[1] === "string")),
      correct: graded.correct,
      total: step.practice.length,
      review: graded.review,
      best: own.best_correct,
      attempts: own.attempts,
    };
  }

  const nextLink = !next
    ? null
    : Date.parse(next.opensAt) > now && session.role === "student"
      ? { lockedNote: `Шаг ${next.n} откроется ${formatDateTime(next.opensAt)}, после урока.` }
      : { href: `/dashboard/course/${next.id}`, title: next.title };

  return (
    <article className="mx-auto max-w-3xl">
      <Link href={allHref} className="inline-flex items-center gap-1.5 text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
        <ArrowLeft className="size-4" aria-hidden="true" /> Все шаги
      </Link>

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="dark">Шаг {step.n}</Badge>
          <Badge tone={step.course === "essay" ? "essay" : step.course === "ec" ? "ec" : step.section === "rw" ? "essay" : "sat"}>
            {step.course === "essay" ? "Эссе" : step.course === "ec" ? "Активности" : SECTION_TITLES[step.section]}
          </Badge>
          <span className="inline-flex items-center gap-1 text-sm text-muted">
            <Clock className="size-3.5" aria-hidden="true" /> ≈ {step.minutes} мин
          </span>
        </div>
        <h1 className="mt-4 font-serif text-4xl leading-[1.05] text-ink sm:text-5xl">{step.title}</h1>
        <p className="mt-3 text-sm text-muted">{step.lesson}</p>
      </header>

      <Card padding="md" className="mt-8">
        <p className="text-sm font-medium text-muted">Что прошли на уроке</p>
        <p className="mt-2 text-[15px] leading-relaxed text-ink sm:text-base">{pub.summary}</p>
        <p className="mt-5 text-sm font-medium text-muted">После этого шага ты умеешь</p>
        <ul className="mt-2 space-y-1.5">
          {pub.goals.map((g) => (
            <li key={g} className="flex gap-3 text-[15px] leading-relaxed text-ink">
              <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ink/60" />
              {g}
            </li>
          ))}
        </ul>
      </Card>

      <section aria-label="Теория" className="mt-4">
        <CourseBlocks blocks={pub.blocks} />
      </section>

      <Card tone="dark" padding="md" className="mt-10">
        <p className="text-sm font-medium opacity-70">Главное</p>
        <ul className="mt-3 space-y-2">
          {pub.remember.map((r) => (
            <li key={r} className="flex gap-3 text-[15px] leading-relaxed">
              <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-canvas/70" />
              {r}
            </li>
          ))}
        </ul>
      </Card>

      {pub.practice.length > 0 && (
        <section id="practice" aria-labelledby="practice-title" className="mt-12 scroll-mt-24">
          <h2 id="practice-title" className="font-serif text-3xl text-ink sm:text-4xl">
            {step.course !== "sat" ? "Тест на понимание" : "Практика"} · {pub.practice.length} вопросов
          </h2>
          <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted">
            {step.course !== "sat"
              ? "Проверь, что приёмы урока понятны. После проверки у каждого вопроса появится разбор."
              : "Решай по алгоритму, без спешки. После проверки у каждого вопроса появится разбор — ошибки запиши в журнал."}{" "}
            Наставник видит результат первой попытки.
          </p>
          <div className="mt-6">
            <CoursePractice stepId={step.id} questions={pub.practice} initial={initial} next={pub.task ? null : nextLink} />
          </div>
        </section>
      )}

      {pub.task && (
        <section id="task" aria-labelledby="task-title" className="mt-12 scroll-mt-24">
          <h2 id="task-title" className="font-serif text-3xl text-ink sm:text-4xl">
            Домашнее задание
          </h2>
          <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted">
            Пишешь здесь и отправляешь наставнику. Он ответит в этом же шаге. Можно отправить новую версию — прошлый
            отклик останется.
          </p>
          <div className="mt-6">
            <CourseTaskForm stepId={step.id} task={pub.task} initial={initialWork} userId={session.user.id} />
          </div>
          {nextLink && "href" in nextLink && state.kind === "done" && (
            <Button href={nextLink.href} className="mt-6" variant="secondary">
              Следующий шаг: {nextLink.title}
            </Button>
          )}
        </section>
      )}
    </article>
  );
}

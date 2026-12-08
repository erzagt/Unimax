"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Calculator,
  ChevronDown,
  Clock,
  Coffee,
  Eye,
  EyeOff,
  Loader2,
  X,
} from "lucide-react";
import type { SubmitResult } from "@/app/tools/sat-mini/actions";
import { submitSatTest } from "@/app/tools/sat-mini/actions";
import { submitMock } from "@/app/dashboard/tests/actions";
import type { Answers, Summary } from "@/lib/sat/score";
import type { Mode, PublicQuestion, PublicSection, SectionId } from "@/lib/sat/types";
import { MODE_SECTIONS } from "@/lib/sat/types";
import { Button, Container } from "@/components/ui";
import { cn, plural } from "@/lib/utils";
import { QuestionPanel, Stimulus, hasStimulus } from "./QuestionView";
import { MockIntro, type MockConfig } from "./MockIntro";
import { SatIntro } from "./SatIntro";
import { SatResult, type Unlocked } from "./SatResult";

type Progress = {
  mode: Mode;
  /** Номер текущего раздела в MODE_SECTIONS[mode]. */
  sectionIdx: number;
  phase: "test" | "check" | "break";
  answers: Answers;
  marked: string[];
  index: number;
  startedAt: number;
  /** Конец времени текущего раздела (0 — раздел ещё не начат). */
  deadline: number;
};

export type Finished = {
  attemptId: string | null;
  summary: Summary;
  answers: Answers;
  unlocked?: Unlocked;
  /** Попытка сохранена в кабинете вошедшего ученика. */
  inCabinet?: boolean;
  /** Разбор пока закрыт (домашка до срока сдачи). */
  lockedNote?: string | null;
};

type Stored = { progress?: Progress; finished?: Finished };

const STORAGE_KEY = "unimax:sat:v2";
const DESMOS = "https://www.desmos.com/calculator";
const VALID_ANSWER = /^(?:[ABCD]|-?[0-9.,/]{1,5})$/;

function load(key: string): Stored {
  try {
    const raw = window.sessionStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Stored) : {};
  } catch {
    return {};
  }
}

function save(key: string, value: Stored) {
  try {
    window.sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // приватный режим или переполнение — прогресс просто не сохранится
  }
}

function formatTime(ms: number) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

/**
 * Тест SAT: выбор режима → раздел(ы) с таймером → проверка → результат.
 * Без `mock` — бесплатный мини-пробник; с `mock` — пробник из банка в кабинете.
 */
export function SatTest({ sections, mock }: { sections: PublicSection[]; mock?: MockConfig }) {
  const storageKey = mock ? `unimax:mock:v1:${mock.id}:${mock.assignmentId ?? "practice"}` : STORAGE_KEY;
  const [progress, setProgress] = useState<Progress | null>(null);
  const [finished, setFinished] = useState<Finished | null>(null);
  const [now, setNow] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [timerHidden, setTimerHidden] = useState(false);
  const navRef = useRef<HTMLDialogElement>(null);
  const timeoutHandled = useRef<string | null>(null);

  const byId = new Map(sections.map((s) => [s.id, s]));
  const sectionIds: SectionId[] = progress ? MODE_SECTIONS[progress.mode] : [];
  const section = progress ? byId.get(sectionIds[progress.sectionIdx]) : undefined;
  const isLastSection = progress ? progress.sectionIdx === sectionIds.length - 1 : false;

  // Восстановление после перезагрузки вкладки
  useEffect(() => {
    const stored = load(storageKey);
    /* eslint-disable react-hooks/set-state-in-effect -- sessionStorage доступен только в браузере */
    if (stored.finished) setFinished(stored.finished);
    else if (stored.progress) setProgress(stored.progress);
    setNow(Date.now());
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [storageKey]);

  useEffect(() => {
    if (finished) save(storageKey, { finished });
    else if (progress) save(storageKey, { progress });
  }, [progress, finished, storageKey]);

  const running = progress !== null && finished === null && progress.phase !== "break";

  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, [running]);

  const index = progress?.index ?? 0;
  const phase = progress?.phase;
  const sectionIdx = progress?.sectionIdx;
  useEffect(() => {
    if (progress) window.scrollTo({ top: 0 });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- прокрутка только при смене вопроса/экрана
  }, [index, phase, sectionIdx]);

  const submit = useCallback(async () => {
    if (!progress || submitting) return;
    setSubmitting(true);
    setError(null);
    const answers = Object.fromEntries(Object.entries(progress.answers).filter(([, v]) => VALID_ANSWER.test(v)));
    const durationSec = Math.max(0, Math.round((Math.min(Date.now(), progress.deadline) - progress.startedAt) / 1000));
    let res: SubmitResult & { lockedNote?: string | null };
    try {
      res = mock
        ? await submitMock({ mockId: mock.id, assignmentId: mock.assignmentId, mode: progress.mode, answers, durationSec })
        : await submitSatTest({ mode: progress.mode, answers, durationSec });
    } catch {
      res = { ok: false, error: "Нет соединения. Проверь интернет и нажми «Сдать тест» ещё раз." };
    }
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error);
      setProgress({ ...progress, phase: "check" });
      return;
    }
    setFinished({
      attemptId: res.attemptId,
      summary: res.summary,
      answers,
      unlocked: res.unlocked,
      inCabinet: Boolean((mock || res.unlocked) && res.attemptId),
      lockedNote: res.lockedNote,
    });
    setProgress(null);
  }, [progress, submitting, mock]);

  /** Завершить текущий раздел: следующий раздел через перерыв или сдача. */
  const finishSection = useCallback(() => {
    if (!progress) return;
    if (isLastSection) void submit();
    else setProgress({ ...progress, phase: "break", sectionIdx: progress.sectionIdx + 1, index: 0, deadline: 0 });
  }, [progress, isLastSection, submit]);

  const remaining = progress ? progress.deadline - now : 0;

  // Время раздела вышло — завершаем раздел (один раз на раздел)
  useEffect(() => {
    if (!running || !progress || now === 0 || remaining > 0) return;
    const key = `${progress.startedAt}:${progress.sectionIdx}`;
    if (timeoutHandled.current === key) return;
    timeoutHandled.current = key;
    finishSection();
  }, [running, progress, now, remaining, finishSection]);

  function start(mode: Mode) {
    const t = Date.now();
    const first = byId.get(MODE_SECTIONS[mode][0]);
    if (!first) return;
    setNow(t);
    setFinished(null);
    setError(null);
    setProgress({
      mode,
      sectionIdx: 0,
      phase: "test",
      answers: {},
      marked: [],
      index: 0,
      startedAt: t,
      deadline: t + first.minutes * 60_000,
    });
  }

  function startSection() {
    if (!progress || !section) return;
    const t = Date.now();
    setNow(t);
    setProgress({ ...progress, phase: "test", index: 0, deadline: t + section.minutes * 60_000 });
  }

  function restart() {
    setFinished(null);
    setProgress(null);
    try {
      window.sessionStorage.removeItem(storageKey);
    } catch {
      // ничего страшного
    }
  }

  if (finished) {
    return (
      <SatResult
        sections={sections}
        finished={finished}
        onUnlocked={(unlocked) => setFinished({ ...finished, unlocked })}
        onRestart={restart}
        mock={mock}
      />
    );
  }

  if (!progress || !section) {
    return mock ? <MockIntro mock={mock} sections={sections} onStart={start} /> : <SatIntro sections={sections} onStart={start} />;
  }

  if (progress.phase === "break") {
    return (
      <main className="flex min-h-dvh items-center py-16">
        <Container className="max-w-[640px] text-center">
          <Coffee aria-hidden="true" className="mx-auto size-8 text-muted" />
          <h1 className="mt-5 font-serif text-4xl font-medium text-ink sm:text-5xl">
            Раздел {progress.sectionIdx} <em>сдан</em>
          </h1>
          <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-muted">
            Можно передохнуть — таймер стоит. Дальше {section.title}: {section.questions.length}{" "}
            {plural(section.questions.length, ["вопрос", "вопроса", "вопросов"])}, {section.minutes}{" "}
            {plural(section.minutes, ["минута", "минуты", "минут"])}. На настоящем SAT между разделами 10 минут перерыва.
          </p>
          {section.id === "math" && (
            <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-muted">
              В разделе Math можно пользоваться калькулятором: своим или{" "}
              <a href={DESMOS} target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline underline-offset-4">
                Desmos
              </a>{" "}
              — он встроен и в настоящий экзамен. Черновик тоже пригодится.
            </p>
          )}
          <Button size="lg" className="mt-8" onClick={startSection} icon={<ArrowRight aria-hidden="true" className="size-4" />}>
            Начать {section.title}
          </Button>
        </Container>
      </main>
    );
  }

  const questions = section.questions;
  const q: PublicQuestion = questions[Math.min(progress.index, questions.length - 1)];
  const answeredCount = questions.filter((x) => progress.answers[x.id]).length;
  const lowTime = remaining <= 5 * 60_000;
  const moduleLabel = sectionIds.length > 1 ? `Раздел ${progress.sectionIdx + 1} из ${sectionIds.length}` : "Модуль 1";

  const goTo = (i: number) => {
    navRef.current?.close();
    setProgress({ ...progress, phase: "test", index: i });
  };
  const select = (value: string) => {
    const answers = { ...progress.answers };
    if (value) answers[q.id] = value;
    else delete answers[q.id];
    setProgress({ ...progress, answers });
  };
  const toggleMark = () =>
    setProgress({
      ...progress,
      marked: progress.marked.includes(q.id) ? progress.marked.filter((id) => id !== q.id) : [...progress.marked, q.id],
    });

  return (
    <div className="flex min-h-dvh flex-col">
      {/* Верхняя панель: раздел и таймер */}
      <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur-md">
        <Container className="flex h-14 items-center justify-between gap-3">
          <p className="min-w-0 truncate text-sm font-medium text-ink">
            {section.title} <span className="text-muted max-sm:hidden">· {moduleLabel}</span>
          </p>
          <div className="flex items-center gap-1">
            {section.id === "math" && (
              <a
                href={DESMOS}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Калькулятор Desmos (откроется в новой вкладке)"
                className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-sm text-muted transition-colors hover:bg-ink/5 hover:text-ink focus-visible:outline-2 focus-visible:outline-ink"
              >
                <Calculator aria-hidden="true" className="size-4" />
                <span className="max-sm:hidden">Калькулятор</span>
              </a>
            )}
            {!timerHidden && (
              <span
                role="timer"
                aria-label={`Осталось ${formatTime(remaining)}`}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[15px] font-semibold tabular-nums",
                  lowTime ? "bg-ink text-white" : "text-ink",
                )}
              >
                <Clock aria-hidden="true" className="size-4" />
                {formatTime(remaining)}
              </span>
            )}
            <button
              type="button"
              onClick={() => setTimerHidden((v) => !v)}
              aria-label={timerHidden ? "Показать таймер" : "Скрыть таймер"}
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-sm text-muted transition-colors hover:bg-ink/5 hover:text-ink focus-visible:outline-2 focus-visible:outline-ink"
            >
              {timerHidden ? <Eye aria-hidden="true" className="size-4" /> : <EyeOff aria-hidden="true" className="size-4" />}
              <span className="max-sm:hidden">{timerHidden ? "Показать" : "Скрыть"}</span>
            </button>
          </div>
        </Container>
      </header>

      <main className="flex-1 pb-28">
        {progress.phase === "test" ? (
          hasStimulus(q) ? (
            <Container className="grid gap-6 py-6 lg:grid-cols-2 lg:gap-0 lg:py-10">
              <section aria-label="Условие" className="lg:border-r lg:border-line-strong lg:pr-10">
                <Stimulus q={q} />
              </section>
              <section aria-label={`Вопрос ${progress.index + 1}`} className="lg:pl-10">
                <QuestionPanel
                  q={q}
                  number={progress.index + 1}
                  selected={progress.answers[q.id] ?? null}
                  marked={progress.marked.includes(q.id)}
                  onSelect={select}
                  onToggleMark={toggleMark}
                />
              </section>
            </Container>
          ) : (
            <Container className="max-w-[720px] py-6 lg:py-10">
              <section aria-label={`Вопрос ${progress.index + 1}`}>
                <QuestionPanel
                  q={q}
                  number={progress.index + 1}
                  selected={progress.answers[q.id] ?? null}
                  marked={progress.marked.includes(q.id)}
                  onSelect={select}
                  onToggleMark={toggleMark}
                />
              </section>
            </Container>
          )
        ) : (
          <Container className="max-w-[760px] py-10 text-center">
            <h1 className="font-serif text-3xl font-medium text-ink sm:text-4xl">
              Проверь <em>ответы</em>
            </h1>
            <p className="mx-auto mt-3 max-w-md text-[15px] text-muted">
              {section.title}: отвечено {answeredCount} из {questions.length}. За неверные ответы баллы не снимаются — лучше
              ответить на всё. Нажми на номер, чтобы вернуться к вопросу.
            </p>
            <QuestionGrid
              questions={questions}
              answers={progress.answers}
              marked={progress.marked}
              current={-1}
              onPick={goTo}
              className="mx-auto mt-8 max-w-[520px]"
            />
            {error && (
              <div role="alert" className="mx-auto mt-6 flex max-w-md gap-3 rounded-2xl border border-danger/30 bg-surface p-4 text-left text-sm text-danger">
                <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                <p>{error}</p>
              </div>
            )}
            {!isLastSection && (
              <p className="mx-auto mt-6 max-w-md text-sm text-muted">
                После перехода к следующему разделу вернуться к этому будет нельзя — как на настоящем SAT.
              </p>
            )}
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button variant="secondary" onClick={() => goTo(questions.length - 1)} iconLeft={<ArrowLeft aria-hidden="true" className="size-4" />}>
                К вопросам
              </Button>
              <Button
                onClick={finishSection}
                disabled={submitting}
                aria-busy={submitting}
                icon={submitting ? <Loader2 aria-hidden="true" className="size-4 animate-spin" /> : <ArrowRight aria-hidden="true" className="size-4" />}
              >
                {submitting ? "Проверяем…" : isLastSection ? "Сдать тест" : "Следующий раздел"}
              </Button>
            </div>
          </Container>
        )}
      </main>

      {/* Нижняя панель: навигация */}
      {progress.phase === "test" && (
        <nav aria-label="Навигация по вопросам" className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-canvas/95 backdrop-blur-md">
          <Container className="flex h-18 items-center justify-between gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => goTo(progress.index - 1)}
              disabled={progress.index === 0}
              iconLeft={<ArrowLeft aria-hidden="true" className="size-4" />}
            >
              <span className="max-sm:sr-only">Назад</span>
            </Button>
            <button
              type="button"
              onClick={() => navRef.current?.showModal()}
              aria-haspopup="dialog"
              className="inline-flex h-9 items-center gap-1 rounded-full bg-ink px-4 text-sm font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              Вопрос {progress.index + 1} из {questions.length}
              <ChevronDown aria-hidden="true" className="size-4" />
            </button>
            <Button
              size="sm"
              onClick={() =>
                progress.index === questions.length - 1 ? setProgress({ ...progress, phase: "check" }) : goTo(progress.index + 1)
              }
              icon={<ArrowRight aria-hidden="true" className="size-4" />}
            >
              <span className="max-sm:sr-only">Далее</span>
            </Button>
          </Container>
        </nav>
      )}

      <dialog
        ref={navRef}
        aria-labelledby="sat-nav-title"
        className="m-auto w-[calc(100%-2rem)] max-w-[480px] rounded-panel bg-surface p-6 text-ink shadow-float backdrop:bg-ink/40 backdrop:backdrop-blur-sm"
        onClick={(e) => e.target === e.currentTarget && navRef.current?.close()}
      >
        <div className="flex items-center justify-between gap-4">
          <h2 id="sat-nav-title" className="font-serif text-2xl font-medium">
            {section.title}
          </h2>
          <button
            type="button"
            onClick={() => navRef.current?.close()}
            aria-label="Закрыть"
            className="flex size-9 items-center justify-center rounded-full hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-ink"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
        <QuestionGrid
          questions={questions}
          answers={progress.answers}
          marked={progress.marked}
          current={progress.index}
          onPick={goTo}
          className="mt-5"
        />
        <Button
          variant="secondary"
          className="mt-6 w-full"
          onClick={() => {
            navRef.current?.close();
            setProgress({ ...progress, phase: "check" });
          }}
        >
          Перейти к проверке
        </Button>
      </dialog>
    </div>
  );
}

type GridProps = {
  questions: PublicQuestion[];
  answers: Answers;
  marked: string[];
  current: number;
  onPick: (i: number) => void;
  className?: string;
};

/** Сетка номеров: отвечен / без ответа / отмечен / текущий. */
function QuestionGrid({ questions, answers, marked, current, onPick, className }: GridProps) {
  return (
    <div className={className}>
      <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-muted">
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden="true" className="size-3 rounded-sm bg-ink" /> Отвечен
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden="true" className="size-3 rounded-sm border border-dashed border-ink" /> Без ответа
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Bookmark aria-hidden="true" className="size-3 fill-ink text-ink" /> Отмечен
        </span>
      </div>
      <ol className="mt-4 grid grid-cols-6 gap-2 sm:grid-cols-9">
        {questions.map((q, i) => {
          const answered = Boolean(answers[q.id]);
          const isMarked = marked.includes(q.id);
          return (
            <li key={q.id}>
              <button
                type="button"
                onClick={() => onPick(i)}
                aria-current={i === current ? "step" : undefined}
                aria-label={`Вопрос ${i + 1}: ${answered ? "отвечен" : "без ответа"}${isMarked ? ", отмечен" : ""}`}
                className={cn(
                  "relative flex h-10 w-full items-center justify-center rounded-lg text-sm font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                  answered ? "bg-ink text-white" : "border border-dashed border-ink text-ink hover:bg-ink/5",
                  i === current && "ring-2 ring-ink ring-offset-2 ring-offset-surface",
                )}
              >
                {i + 1}
                {isMarked && (
                  <Bookmark
                    aria-hidden="true"
                    className={cn("absolute -top-1.5 -right-1 size-3.5", answered ? "fill-surface text-ink" : "fill-ink text-ink")}
                  />
                )}
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

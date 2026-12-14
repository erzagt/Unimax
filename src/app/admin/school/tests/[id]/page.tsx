import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight, Target } from "lucide-react";
import { Badge, Card, Container, Heading } from "@/components/ui";
import { AdminFrame, type AdminAuth } from "@/components/admin/AdminFrame";
import { QuestionPeek } from "@/components/sat/QuestionPeek";
import { activeStudentIds, profileNames } from "@/lib/cabinet/admin-queries";
import { visibleStudentIds } from "@/lib/cabinet/groups";
import { formatDateTime } from "@/lib/cabinet/shared";
import { loadMock } from "@/lib/sat/bank";
import { DIFFICULTY_LABELS, MODULE_SHORT } from "@/lib/sat/bank-shared";
import {
  firstAttempts,
  gradeAttempt,
  groupStats,
  loadMockAttempts,
  type MockAttemptRow,
  type QuestionStat,
} from "@/lib/sat/mock-stats";
import { SECTION_TITLES, SKILL_LABELS, type SectionId } from "@/lib/sat/types";
import { cn, plural } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Разбор пробника — админка UniMax",
  robots: { index: false, follow: false },
};

export default function MockStatsPage({ params, searchParams }: PageProps<"/admin/school/tests/[id]">) {
  return (
    <AdminFrame
      allowTeacher
      active="school"
      next="/admin/school/tests"
      render={async (auth) => {
        const hw = (await searchParams).hw;
        return <Stats auth={auth} id={(await params).id} hw={typeof hw === "string" ? hw : null} />;
      }}
    />
  );
}

const UUID = /^[0-9a-f-]{36}$/i;
const pct = (c: number, t: number) => (t > 0 ? Math.round((c / t) * 100) : 0);
const SECTION_SHORT: Record<SectionId, string> = { rw: "RW", math: "Math" };

async function Stats({ auth, id, hw }: { auth: AdminAuth; id: string; hw: string | null }) {
  if (!UUID.test(id) || (hw && !UUID.test(hw))) notFound();
  if (!auth.tracks.includes("sat")) {
    return (
      <Container className="py-10">
        <Card padding="md" className="text-sm text-muted">
          Пробники видят наставники направления SAT.
        </Card>
      </Container>
    );
  }

  const [loaded, rows, students, allStudents, { data: assignments }] = await Promise.all([
    loadMock(id, "full"),
    loadMockAttempts(id, hw),
    visibleStudentIds(auth),
    activeStudentIds(),
    auth.supabase.from("assignments").select("id, title, due_at").eq("mock_id", id).order("created_at"),
  ]);
  if (!loaded) notFound();
  const homeworks = (assignments ?? []) as { id: string; title: string; due_at: string | null }[];
  const current = hw ? homeworks.find((a) => a.id === hw) : null;
  if (hw && !current) notFound();

  const studentSet = new Set(students);
  // Ученики чужих групп в разбор не попадают; прохождения наставников — да
  const others = new Set(allStudents.filter((sid) => !studentSet.has(sid)));
  const first = firstAttempts(rows).filter((a) => !others.has(a.user_id));
  const real = first.filter((a) => studentSet.has(a.user_id));
  // Тестовые прохождения наставников не портят статистику; если учеников ещё нет — показываем их, с пометкой
  const counted = real.length ? real : first;
  const onlyTests = real.length === 0 && first.length > 0;
  const stats = groupStats(loaded, counted);
  const names = await profileNames(first.map((a) => a.user_id));
  const here = `/admin/school/tests/${id}${hw ? `?hw=${hw}` : ""}`;

  const graded = first.map((a) => ({ a, ...gradeAttempt(loaded, a) }));
  const avg = (key: "low" | "high") => {
    const list = graded.filter((g) => counted.includes(g.a));
    return list.length ? Math.round(list.reduce((s, g) => s + g.graded.range[key], 0) / list.length / 10) * 10 : 0;
  };
  const missed = stats.questions.filter((q) => q.correct < q.shown);
  const weakSkills = stats.skills.filter((s) => pct(s.correct, s.total) < 70).slice(0, 3);
  const hardest = missed.filter((q) => q.shown >= 2 && pct(q.correct, q.shown) <= 50).slice(0, 5);

  return (
    <Container className="max-w-[980px] py-8 sm:py-10">
      <Link
        href={current ? `/admin/school/homework/${current.id}` : "/admin/school/tests"}
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink"
      >
        <ArrowLeft aria-hidden="true" className="size-4" /> {current ? "К заданию" : "Все пробники"}
      </Link>
      <Heading as="h1" title={loaded.mock.title} className="mt-4 text-4xl sm:text-5xl" />
      <p className="mt-2 text-sm text-muted">
        Разбор группы{current ? ` · задание «${current.title}»` : " · все попытки (домашки и тренировки)"}. Считается первая
        попытка каждого ученика.
      </p>

      {homeworks.length > 0 && (
        <nav aria-label="Какие попытки показать" className="mt-5 flex flex-wrap gap-2">
          {[{ id: null, title: "Все попытки" }, ...homeworks].map((h) => (
            <Link
              key={h.id ?? "all"}
              href={`/admin/school/tests/${id}${h.id ? `?hw=${h.id}` : ""}`}
              aria-current={(h.id ?? null) === hw ? "page" : undefined}
              className={cn(
                "inline-flex rounded-full border px-4 py-1.5 text-sm transition-colors",
                (h.id ?? null) === hw ? "border-ink bg-ink text-canvas" : "border-line-strong text-ink hover:border-ink",
              )}
            >
              {h.title}
            </Link>
          ))}
        </nav>
      )}

      {first.length === 0 ? (
        <Card padding="md" className="mt-8 text-sm text-muted">
          Пока никто не сдал этот пробник.
        </Card>
      ) : (
        <>
          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <Card padding="sm">
              <dt className="text-xs text-muted">Сдали</dt>
              <dd className="mt-1 font-serif text-3xl font-medium text-ink tabular-nums">{counted.length}</dd>
            </Card>
            <Card padding="sm">
              <dt className="text-xs text-muted">Средний балл</dt>
              <dd className="mt-1 font-serif text-2xl font-medium whitespace-nowrap text-ink tabular-nums sm:text-3xl">
                ≈ {avg("low")}–{avg("high")}
              </dd>
            </Card>
            <Card padding="sm" className="col-span-2 sm:col-span-1">
              <dt className="text-xs text-muted">Вопросов с ошибками</dt>
              <dd className="mt-1 font-serif text-3xl font-medium text-ink tabular-nums">
                {missed.length}
                <span className="text-lg text-muted"> / {stats.questions.length}</span>
              </dd>
            </Card>
          </dl>
          {onlyTests && (
            <p className="mt-3 text-sm text-muted">
              Учеников с доступом среди сдавших пока нет — статистика по тестовым прохождениям.
            </p>
          )}

          {(weakSkills.length > 0 || hardest.length > 0) && (
            <Card tone="dark" padding="md" className="mt-8">
              <p className="flex items-center gap-2 text-sm text-canvas/70">
                <Target aria-hidden="true" className="size-4" /> Фокус разбора
              </p>
              {weakSkills.length > 0 && (
                <ul className="mt-3 space-y-1.5">
                  {weakSkills.map((s) => (
                    <li key={s.skill} className="flex items-baseline justify-between gap-4 text-[15px]">
                      <span>
                        {SKILL_LABELS[s.skill]} <span className="text-canvas/60">· {SECTION_SHORT[s.section]}</span>
                      </span>
                      <span className="shrink-0 font-semibold tabular-nums">{pct(s.correct, s.total)}% верно</span>
                    </li>
                  ))}
                </ul>
              )}
              {hardest.length > 0 && (
                <p className="mt-4 border-t border-canvas/15 pt-4 text-sm leading-relaxed">
                  Разобрать на уроке:{" "}
                  {hardest.map((q, i) => (
                    <span key={q.q.id}>
                      {i > 0 && ", "}
                      <a href={`#q-${q.q.id}`} className="font-semibold underline underline-offset-4">
                        {qLabel(q)}
                      </a>{" "}
                      <span className="text-canvas/70">({pct(q.shown - q.correct, q.shown)}% ошиблись)</span>
                    </span>
                  ))}
                </p>
              )}
            </Card>
          )}

          <h2 className="mt-10 mb-3 text-sm font-medium text-muted">Навыки группы — от слабых к сильным</h2>
          <Card padding="md">
            <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {stats.skills.map((s) => {
                const p = pct(s.correct, s.total);
                return (
                  <li key={s.skill}>
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <span className="text-ink">
                        {SKILL_LABELS[s.skill]} <span className="text-muted">· {SECTION_SHORT[s.section]}</span>
                      </span>
                      <span className="shrink-0 font-semibold text-ink tabular-nums">{p}%</span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line" aria-hidden="true">
                      <div className="h-full rounded-full bg-ink" style={{ width: `${p}%` }} />
                    </div>
                    <p className="mt-1 text-xs text-muted tabular-nums">
                      {s.correct} из {s.total} {plural(s.total, ["ответа", "ответов", "ответов"])} верно
                    </p>
                  </li>
                );
              })}
            </ul>
          </Card>

          <h2 className="mt-10 mb-3 text-sm font-medium text-muted">
            Где ошибались · {missed.length} — сначала вопросы, на которых споткнулось больше всего
          </h2>
          {missed.length === 0 ? (
            <Card padding="md" className="text-sm text-muted">
              Ошибок нет — все ответили верно.
            </Card>
          ) : (
            <ul className="grid gap-3">
              {missed.map((q) => (
                <li key={q.q.id} id={`q-${q.q.id}`} className="scroll-mt-24">
                  <QuestionRow q={q} names={names} />
                </li>
              ))}
            </ul>
          )}

          <h2 className="mt-10 mb-3 text-sm font-medium text-muted">Ученики · {first.length}</h2>
          <ul className="grid gap-2">
            {graded
              .sort((x, y) => y.graded.range.low - x.graded.range.low)
              .map(({ a, graded: g }) => (
                <li key={a.id}>
                  <Link
                    href={`/admin/school/tests/attempt/${a.id}?from=${encodeURIComponent(here)}`}
                    className="group block rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                  >
                    <Card padding="sm" className="flex items-center gap-4">
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-ink">
                          {names.get(a.user_id) ?? "Ученик"}
                          {!studentSet.has(a.user_id) && <span className="ml-2 text-xs font-normal text-muted">тест</span>}
                        </p>
                        <p className="mt-0.5 text-sm text-muted">
                          {g.sections
                            .map(
                              (s) =>
                                `${SECTION_TITLES[s.section]} ${s.correct}/${s.total}${s.route ? ` (${s.route === "hard" ? "сложный" : "лёгкий"} м2)` : ""}`,
                            )
                            .join(" · ")}
                          {" · "}
                          {formatDateTime(a.created_at)}
                          {attemptsOf(rows, a) > 1 && ` · попыток: ${attemptsOf(rows, a)}`}
                        </p>
                      </div>
                      <span className="shrink-0 font-semibold text-ink tabular-nums">
                        {g.range.low}–{g.range.high}
                      </span>
                      <ChevronRight aria-hidden="true" className="size-5 shrink-0 text-muted" />
                    </Card>
                  </Link>
                </li>
              ))}
          </ul>
        </>
      )}
    </Container>
  );
}

function attemptsOf(rows: MockAttemptRow[], a: MockAttemptRow) {
  return rows.filter((r) => r.user_id === a.user_id).length;
}

function qLabel(q: QuestionStat) {
  return `${SECTION_SHORT[q.q.section]} ${MODULE_SHORT[q.module]} №${q.number}`;
}

function QuestionRow({ q, names }: { q: QuestionStat; names: Map<string, string> }) {
  const wrong = q.shown - q.correct;
  const p = pct(wrong, q.shown);
  const topWrong = Object.entries(q.picks)
    .filter(([v]) => v !== q.answer)
    .sort((a, b) => b[1] - a[1])[0];
  return (
    <details className="group rounded-card border border-line/70 bg-surface shadow-soft">
      <summary className="flex cursor-pointer list-none flex-col gap-2 p-4 sm:flex-row sm:items-center sm:gap-3 sm:p-5 [&::-webkit-details-marker]:hidden">
        <span className="flex items-center justify-between gap-3 sm:contents">
          <span className="inline-flex h-8 shrink-0 items-center rounded-lg bg-ink px-2.5 text-xs font-semibold text-canvas tabular-nums sm:order-1">
            {qLabel(q)}
          </span>
          <Badge tone={p >= 50 ? "ec" : "outline"} className="shrink-0 tabular-nums sm:order-3">
            ошиблись {wrong} из {q.shown}
          </Badge>
        </span>
        <span className="min-w-0 sm:order-2 sm:flex-1">
          <span className="block text-[15px] text-ink">{SKILL_LABELS[q.q.skill]}</span>
          <span className="block text-xs text-muted">
            {DIFFICULTY_LABELS[q.q.difficulty]}
            {topWrong && ` · чаще всего неверно: ${topWrong[0]} (${topWrong[1]})`}
          </span>
        </span>
      </summary>
      <div className="border-t border-line px-4 pt-5 pb-6 sm:px-6">
        <p className="mb-5 text-sm text-muted">
          Ошиблись: {[...new Set(q.missedBy)].map((u) => names.get(u) ?? "ученик").join(", ")}
        </p>
        <QuestionPeek q={q.q} answer={q.answer} explanation={q.explanation} picks={q.picks} blank={q.blank} />
      </div>
    </details>
  );
}

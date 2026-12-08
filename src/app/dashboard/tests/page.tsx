import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight, Lock, Play } from "lucide-react";
import { Badge, Button, Card } from "@/components/ui";
import { CabinetFrame, Empty, PageTitle } from "@/components/cabinet/CabinetFrame";
import { hasCabinet, type Session } from "@/lib/auth";
import { practiceMocks } from "@/lib/sat/mock-access";
import { formatDateTime } from "@/lib/cabinet/shared";
import type { Summary } from "@/lib/sat/score";
import { modeOfTestId } from "@/lib/sat/tests";
import { SECTION_TITLES, type Mode } from "@/lib/sat/types";
import { cn, plural } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Пробники SAT — кабинет UniMax",
  robots: { index: false, follow: false },
};

const MODE_LABELS: Record<Mode, string> = {
  full: "Полный пробник",
  rw: "Reading & Writing",
  math: "Math",
};

type Row = {
  id: string;
  created_at: string;
  test_id: string;
  correct: number;
  total: number;
  score_low: number;
  score_high: number;
  duration_sec: number | null;
  mock_id: string | null;
  details: { sections?: Summary["sections"]; mode?: string; title?: string } | null;
};

function modeOf(r: Row): Mode | null {
  if (r.mock_id) return r.details?.mode === "rw" || r.details?.mode === "math" ? r.details.mode : "full";
  return modeOfTestId(r.test_id);
}

export default function TestsPage() {
  return <CabinetFrame active="tests" next="/dashboard/tests" render={(s) => <Tests session={s} />} />;
}

async function Tests({ session }: { session: Session }) {
  const { data } = await session.supabase
    .from("sat_attempts")
    .select("id, created_at, test_id, correct, total, score_low, score_high, duration_sec, mock_id, details")
    .eq("user_id", session.user.id)
    .order("created_at", { ascending: false })
    .limit(100);
  const rows = ((data ?? []) as Row[]).flatMap((r) => {
    const mode = modeOf(r);
    return mode ? [{ ...r, mode }] : [];
  });
  // Список видят все: метаданные без вопросов. Пройти пробник может только ученик с доступом (mockAccess).
  const open = hasCabinet(session);
  const practice = await practiceMocks();

  const full = rows.filter((r) => r.mode === "full");
  const best = full.reduce<(typeof rows)[number] | null>((b, r) => (!b || r.score_high > b.score_high ? r : b), null);
  const last = full[0];
  const first = full.at(-1);
  const growth = last && first && last !== first ? last.score_low - first.score_low : null;

  return (
    <>
      <PageTitle
        title="Пробники"
        italic="и прогресс."
        text="Пробники от наставников и бесплатный мини-пробник SAT: результат и разбор каждого вопроса сохраняются здесь."
        action={
          <Button href="/tools/sat-mini" variant={practice.length && open ? "secondary" : "primary"} icon={<ArrowRight aria-hidden="true" className="size-4" />}>
            Мини-пробник
          </Button>
        }
      />

      {practice.length > 0 && (
        <section aria-labelledby="practice-title" className="mt-8">
          <h2 id="practice-title" className="mb-3 text-sm font-medium text-muted">
            Тренировочные пробники
          </h2>
          {!open && (
            <p className="mb-4 flex items-start gap-2 text-sm leading-relaxed text-muted">
              <Lock aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              <span>
                Полные адаптивные пробники SAT — для учеников UniMax: откроются после записи на курс. Бесплатно уже сейчас — мини-пробник SAT.
              </span>
            </p>
          )}
          <ul className="grid gap-3 sm:grid-cols-2">
            {practice.map((m) => (
              <li key={m.id}>
                <Card padding="sm" className={cn("flex h-full flex-col gap-3", !open && "bg-surface/60")}>
                  <div className="flex flex-wrap gap-2">
                    {m.questions.rw > 0 && <Badge tone="essay">Reading & Writing · {m.questions.rw}</Badge>}
                    {m.questions.math > 0 && <Badge tone="ielts">Math · {m.questions.math}</Badge>}
                    {(m.adaptive.rw || m.adaptive.math) && <Badge tone="outline">Адаптивный</Badge>}
                  </div>
                  <div className="flex-1">
                    <p className={cn("text-lg font-semibold", open ? "text-ink" : "text-muted")}>{m.title}</p>
                    {m.description && <p className="mt-1 line-clamp-2 text-sm text-muted">{m.description}</p>}
                    <p className="mt-1 text-xs text-muted">
                      {(m.questions.rw ? m.rw_minutes * (m.adaptive.rw ? 2 : 1) : 0) +
                        (m.questions.math ? m.math_minutes * (m.adaptive.math ? 2 : 1) : 0)}{" "}
                      мин · можно проходить много раз
                    </p>
                  </div>
                  {open ? (
                    <Button
                      href={`/dashboard/tests/mock/${m.id}`}
                      size="sm"
                      iconLeft={<Play aria-hidden="true" className="size-4" />}
                      className="self-start"
                    >
                      Начать
                    </Button>
                  ) : (
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="flex items-center gap-1.5 text-sm text-muted">
                        <Lock aria-hidden="true" className="size-3.5" /> Откроется после записи
                      </span>
                      <Button href="/#apply" size="sm" variant="secondary" icon={<ArrowRight aria-hidden="true" className="size-4" />}>
                        Подать заявку
                      </Button>
                    </div>
                  )}
                </Card>
              </li>
            ))}
          </ul>
        </section>
      )}

      {best && (
        <dl className="mt-8 grid gap-3 sm:grid-cols-3">
          <Stat label="Последний полный" value={`${last.score_low}–${last.score_high}`} hint={formatDateTime(last.created_at)} />
          <Stat label="Лучший полный" value={`${best.score_low}–${best.score_high}`} hint={formatDateTime(best.created_at)} />
          <Stat
            label="Рост с первого"
            value={growth === null ? "—" : `${growth > 0 ? "+" : ""}${growth}`}
            hint={growth === null ? "Нужно минимум 2 полных пробника" : `за ${full.length} ${plural(full.length, ["пробник", "пробника", "пробников"])}`}
          />
        </dl>
      )}

      <div className="mt-8">
        {rows.length === 0 ? (
          <Empty>
            Здесь пока пусто. Пройди{" "}
            <Link href="/tools/sat-mini" className="font-medium text-ink underline underline-offset-4">
              мини-пробник SAT
            </Link>{" "}
            — займёт до 67 минут, можно только один раздел.
          </Empty>
        ) : (
          <ul className="grid gap-3">
            {rows.map((r) => (
              <li key={r.id}>
                <Link
                  href={`/dashboard/tests/${r.id}`}
                  className="group block rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                >
                  <Card
                    padding="sm"
                    className="flex flex-col gap-3 transition-colors group-hover:border-ink/30 sm:flex-row sm:items-center sm:gap-4"
                  >
                    <div className="shrink-0 sm:w-36">
                      <p className="font-serif text-2xl text-ink tabular-nums">
                        {r.score_low}–{r.score_high}
                      </p>
                      <p className="text-xs text-muted">из {r.mode === "full" ? 1600 : 800}</p>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge tone={r.mode === "math" ? "ielts" : r.mode === "rw" ? "essay" : "sat"}>{MODE_LABELS[r.mode]}</Badge>
                        <span className="text-xs text-muted">{r.mock_id ? (r.details?.title ?? "Пробник UniMax") : "Мини-пробник"}</span>
                      </div>
                      <p className="mt-2 text-sm text-ink">
                        {(r.details?.sections ?? []).map((s) => `${SECTION_TITLES[s.section]}: ${s.correct}/${s.total}`).join(" · ") ||
                          `${r.correct}/${r.total}`}
                      </p>
                      <p className="text-xs text-muted">
                        {formatDateTime(r.created_at)}
                        {r.duration_sec != null && <> · {Math.max(1, Math.round(r.duration_sec / 60))} мин.</>}
                      </p>
                    </div>
                    <ChevronRight aria-hidden="true" className="hidden size-5 shrink-0 text-muted sm:block" />
                  </Card>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
      <p className="mt-6 text-xs leading-relaxed text-muted">
        Балл — наша грубая оценка, а не официальный результат SAT.
      </p>
    </>
  );
}

function Stat({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <Card padding="sm">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-1 font-serif text-3xl text-ink tabular-nums">{value}</dd>
      <dd className="text-xs text-muted">{hint}</dd>
    </Card>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Card } from "@/components/ui";
import { CabinetFrame, PageTitle } from "@/components/cabinet/CabinetFrame";
import { PracticeRunner } from "@/components/practice/PracticeRunner";
import type { Session } from "@/lib/auth";
import { practiceTopics, topicsForSkill } from "@/lib/practice/bank";
import { isPracticeMode, loadPractice } from "@/lib/practice/daily";
import { TOPIC_BY_ID, TOPIC_GROUPS } from "@/lib/practice/topics";
import { PRACTICE_DAILY, type PracticeMode, type PracticeTopicOption } from "@/lib/practice/types";
import { SKILL_LABELS, type Skill } from "@/lib/sat/types";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Тренировка — кабинет UniMax",
  robots: { index: false, follow: false },
};

export default function PracticePage({ searchParams }: PageProps<"/dashboard/practice">) {
  return (
    <CabinetFrame
      active="practice"
      next="/dashboard/practice"
      needsCabinet
      lockedTitle="Тренировка SAT"
      render={async (s) => {
        const sp = await searchParams;
        return <Practice session={s} topic={sp.topic} skill={sp.skill} />;
      }}
    />
  );
}

type Param = string | string[] | undefined;

/** ?topic= — одна тема; ?skill= — крупный навык (из «Над чем поработать»): одна тема или все его темы. */
function resolveMode(topic: Param, skill: Param): PracticeMode {
  if (typeof topic === "string" && isPracticeMode(topic) && !topic.startsWith("s:")) return topic;
  if (typeof skill === "string") {
    const topics = topicsForSkill(skill as Skill);
    if (topics.length === 1) return topics[0];
    if (topics.length > 1 && isPracticeMode(`s:${skill}`)) return `s:${skill}` as PracticeMode;
  }
  return "mix";
}

async function Practice({ session, topic, skill }: { session: Session; topic: Param; skill: Param }) {
  const mode = resolveMode(topic, skill);
  const topics: PracticeTopicOption[] = practiceTopics().map((t) => ({ id: t.id, label: t.label, group: t.group }));

  let set;
  try {
    set = await loadPractice(session.user.id, mode);
  } catch (e) {
    console.error("[practice] loadPractice:", e instanceof Error ? e.message : e);
    return (
      <Card padding="lg" className="max-w-xl text-[15px] text-muted">
        Тренировка пока недоступна. Если ты админ — выполни миграцию <code>20261219000001_practice.sql</code> в Supabase.
      </Card>
    );
  }

  const title =
    mode === "mix"
      ? "Микс дня"
      : mode.startsWith("s:")
        ? SKILL_LABELS[mode.slice(2) as Skill]
        : (TOPIC_BY_ID.get(mode)?.label ?? "Тренировка");
  const chip = (href: string, label: string, active: boolean) => (
    <Link
      key={href}
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-full border px-3.5 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
        active ? "border-ink bg-ink text-canvas" : "border-line-strong bg-surface text-ink hover:border-ink/50",
      )}
    >
      {label}
    </Link>
  );

  return (
    <div className="grid gap-8">
      <PageTitle
        title="Тренировка"
        italic="дня"
        text={`Каждый день — ${PRACTICE_DAILY} новых задач: больше всего по навыкам, где ты ошибаешься, и немного вперемешку. Разбор — сразу после ответа, ошибки вернутся на повтор через несколько дней. Можно выбрать одну тему.`}
      />

      <nav aria-label="Что тренировать" className="flex flex-wrap items-start gap-2">
        {chip("/dashboard/practice", "Микс дня", mode === "mix")}
        <details className="group w-full rounded-3xl border border-line-strong bg-surface open:p-4 sm:w-auto sm:min-w-0 sm:flex-1">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-full px-3.5 py-1.5 text-sm text-ink group-open:px-0 group-open:pt-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink [&::-webkit-details-marker]:hidden">
            <span>{mode === "mix" ? "Выбрать тему" : `Тема: ${title}`}</span>
            <ChevronDown aria-hidden="true" className="size-4 text-muted transition-transform group-open:rotate-180" />
          </summary>
          <div className="mt-3 grid gap-4">
            {TOPIC_GROUPS.map((g) => {
              const list = topics.filter((t) => t.group === g.id);
              if (!list.length) return null;
              return (
                <div key={g.id}>
                  <p className="mb-2 text-xs font-medium tracking-wide text-muted uppercase">{g.label}</p>
                  <div className="flex flex-wrap gap-2">
                    {list.map((t) => chip(`/dashboard/practice?topic=${t.id}`, t.label, mode === t.id))}
                  </div>
                </div>
              );
            })}
          </div>
        </details>
      </nav>

      <section aria-labelledby="practice-title" className="grid gap-4">
        <h2 id="practice-title" className="font-serif text-2xl text-ink">
          {title}
        </h2>
        {set.cards.length ? (
          <PracticeRunner key={`${set.day}:${mode}`} mode={mode} initial={set.cards} topics={topics} />
        ) : (
          <Card padding="md" className="max-w-xl text-[15px] leading-relaxed text-muted">
            По этой теме ты решил все задачи, что у нас есть. Выбери другую тему или «Микс дня».
          </Card>
        )}
      </section>
    </div>
  );
}

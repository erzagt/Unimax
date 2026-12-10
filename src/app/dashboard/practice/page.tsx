import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Card } from "@/components/ui";
import { CabinetFrame, PageTitle } from "@/components/cabinet/CabinetFrame";
import { PracticeRunner } from "@/components/practice/PracticeRunner";
import type { Session } from "@/lib/auth";
import { skillOptions } from "@/lib/practice/bank";
import { isPracticeMode, loadPractice } from "@/lib/practice/daily";
import { PRACTICE_DAILY, type PracticeMode } from "@/lib/practice/types";
import { SECTION_TITLES, SKILL_LABELS, type Skill } from "@/lib/sat/types";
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
      render={async (s) => <Practice session={s} skill={(await searchParams).skill} />}
    />
  );
}

async function Practice({ session, skill }: { session: Session; skill: string | string[] | undefined }) {
  const mode: PracticeMode = typeof skill === "string" && isPracticeMode(skill) ? skill : "mix";
  const skills = skillOptions();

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

  const title = mode === "mix" ? "Микс дня" : SKILL_LABELS[mode as Skill];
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
        text={`Каждый день — ${PRACTICE_DAILY} новых задач: больше всего по навыкам, где ты ошибаешься, и немного вперемешку. Разбор — сразу после ответа, ошибки вернутся на повтор через несколько дней. Можно выбрать один навык.`}
      />

      <nav aria-label="Что тренировать" className="flex flex-wrap items-start gap-2">
        {chip("/dashboard/practice", "Микс дня", mode === "mix")}
        <details className="group w-full rounded-3xl border border-line-strong bg-surface open:p-4 sm:w-auto sm:min-w-0 sm:flex-1">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-full px-3.5 py-1.5 text-sm text-ink group-open:px-0 group-open:pt-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink [&::-webkit-details-marker]:hidden">
            <span>{mode === "mix" ? "Выбрать навык" : `Навык: ${SKILL_LABELS[mode as Skill]}`}</span>
            <ChevronDown aria-hidden="true" className="size-4 text-muted transition-transform group-open:rotate-180" />
          </summary>
          <div className="mt-3 grid gap-4">
            {(["rw", "math"] as const).map((section) => {
              const list = skills.filter((o) => o.section === section);
              if (!list.length) return null;
              return (
                <div key={section}>
                  <p className="mb-2 text-xs font-medium tracking-wide text-muted uppercase">{SECTION_TITLES[section]}</p>
                  <div className="flex flex-wrap gap-2">
                    {list.map((o) => chip(`/dashboard/practice?skill=${o.skill}`, o.label, mode === o.skill))}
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
          <PracticeRunner key={`${set.day}:${mode}`} mode={mode} initial={set.cards} skills={skills} />
        ) : (
          <Card padding="md" className="max-w-xl text-[15px] leading-relaxed text-muted">
            По этому навыку ты решил все задачи, что у нас есть. Выбери другой навык или «Микс дня».
          </Card>
        )}
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { Container } from "@/components/ui";
import { AttemptResult } from "@/components/sat/AttemptResult";
import { getSession } from "@/lib/auth";
import { gradeSections, loadMock, publicAttemptSections } from "@/lib/sat/bank";
import { grade } from "@/lib/sat/grade";
import { reviewLockedNote } from "@/lib/sat/mock-access";
import type { Answers } from "@/lib/sat/score";
import { modeOfTestId, publicSections, sectionsFor } from "@/lib/sat/tests";
import type { Mode, Route, SectionId } from "@/lib/sat/types";

export const metadata: Metadata = {
  title: "Разбор пробника — кабинет UniMax",
  robots: { index: false, follow: false },
};

export default function AttemptPage({ params }: PageProps<"/dashboard/tests/[id]">) {
  return (
    <Suspense fallback={<Container className="py-10" aria-busy="true" />}>
      <Attempt params={params} />
    </Suspense>
  );
}

async function Attempt({ params }: { params: PageProps<"/dashboard/tests/[id]">["params"] }) {
  const { id } = await params;
  const session = await getSession();
  if (!session) redirect("/login?next=/dashboard/tests");
  if (session.blocked) redirect("/dashboard");
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();

  const { data } = await session.supabase
    .from("sat_attempts")
    .select("id, test_id, answers, mock_id, assignment_id, details")
    .eq("id", id)
    .eq("user_id", session.user.id)
    .maybeSingle<{
      id: string;
      test_id: string;
      answers: Answers;
      mock_id: string | null;
      assignment_id: string | null;
      details: { mode?: string; title?: string } | null;
    }>();
  if (data?.mock_id) return <MockAttempt session={session} attempt={{ ...data, mock_id: data.mock_id }} />;
  const mode = data ? modeOfTestId(data.test_id) : null;
  if (!data || !mode) notFound();

  const g = grade(mode, sectionsFor(mode), data.answers);
  return (
    <AttemptResult
      sections={publicSections()}
      finished={{
        attemptId: data.id,
        answers: data.answers,
        summary: { mode: g.mode, sections: g.sections, range: g.range, correct: g.correct, total: g.total },
        unlocked: { review: g.review, skills: g.skills },
      }}
    />
  );
}

async function MockAttempt({
  session,
  attempt,
}: {
  session: NonNullable<Awaited<ReturnType<typeof getSession>>>;
  attempt: {
    id: string;
    answers: Answers;
    mock_id: string;
    assignment_id: string | null;
    details: { mode?: string; title?: string; sections?: { section?: string; route?: string }[] } | null;
  };
}) {
  const raw = attempt.details?.mode;
  const mode: Mode = raw === "rw" || raw === "math" ? raw : "full";
  const loaded = await loadMock(attempt.mock_id, mode);
  if (!loaded) notFound();

  const { data: hw } = attempt.assignment_id
    ? await session.supabase
        .from("assignments")
        .select("id, title, due_at")
        .eq("id", attempt.assignment_id)
        .maybeSingle<{ id: string; title: string; due_at: string | null }>()
    : { data: null };
  const lockedNote = reviewLockedNote(hw);
  // Маршрут адаптивного раздела — тот, что достался ученику (порог мог измениться после попытки)
  const routes: Partial<Record<SectionId, Route>> = {};
  for (const s of attempt.details?.sections ?? []) {
    if ((s.section === "rw" || s.section === "math") && (s.route === "easy" || s.route === "hard")) routes[s.section] = s.route;
  }
  const graded = gradeSections(loaded.sections, attempt.answers, routes);
  const g = grade(mode, graded, attempt.answers);
  const minutes = (id: SectionId) => loaded.sections.find((s) => s.id === id)?.minutes ?? 0;

  return (
    <AttemptResult
      sections={publicAttemptSections(graded, minutes)}
      mock={{
        title: attempt.details?.title ?? loaded.mock.title,
        backHref: hw ? `/dashboard/homework/${hw.id}` : "/dashboard/tests",
        backLabel: hw ? "К заданию" : "Все пробники",
        assignmentId: hw?.id ?? null,
      }}
      finished={{
        attemptId: attempt.id,
        answers: attempt.answers,
        summary: { mode: g.mode, sections: g.sections, range: g.range, correct: g.correct, total: g.total },
        lockedNote,
        ...(lockedNote ? {} : { unlocked: { review: g.review, skills: g.skills } }),
      }}
    />
  );
}

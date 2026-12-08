import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { Container } from "@/components/ui";
import { AttemptResult } from "@/components/sat/AttemptResult";
import { getSession } from "@/lib/auth";
import { grade } from "@/lib/sat/grade";
import type { Answers } from "@/lib/sat/score";
import { modeOfTestId, publicSections, sectionsFor } from "@/lib/sat/tests";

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
    .select("id, test_id, answers")
    .eq("id", id)
    .eq("user_id", session.user.id)
    .maybeSingle<{ id: string; test_id: string; answers: Answers }>();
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

import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { Container } from "@/components/ui";
import { AttemptResult } from "@/components/sat/AttemptResult";
import { getAuth } from "@/lib/auth";
import { activeStudentIds, profileNames } from "@/lib/cabinet/admin-queries";
import { visibleStudentIds } from "@/lib/cabinet/groups";
import { loadMock, publicAttemptSections } from "@/lib/sat/bank";
import { grade } from "@/lib/sat/grade";
import { gradeAttempt, type MockAttemptRow } from "@/lib/sat/mock-stats";
import { modeOfTestId, publicSections, sectionsFor } from "@/lib/sat/tests";
import type { SectionId } from "@/lib/sat/types";
import { createAdminClient } from "@/lib/supabase/admin";

export const metadata: Metadata = {
  title: "Отчёт ученика — админка UniMax",
  robots: { index: false, follow: false },
};

export default function StaffAttemptPage({ params, searchParams }: PageProps<"/admin/school/tests/attempt/[id]">) {
  return (
    <Suspense fallback={<Container className="py-10" aria-busy="true" />}>
      <Report params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function Report({
  params,
  searchParams,
}: Pick<PageProps<"/admin/school/tests/attempt/[id]">, "params" | "searchParams">) {
  const { id } = await params;
  const from = (await searchParams).from;
  const auth = await getAuth("teacher");
  if (auth.status === "anonymous") redirect(`/login?next=${encodeURIComponent(`/admin/school/tests/attempt/${id}`)}`);
  if (auth.status !== "ok") redirect("/dashboard");
  // Пробники — направление SAT
  if (!auth.tracks.includes("sat")) redirect("/admin/school");
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();

  const { data } = await createAdminClient()
    .from("sat_attempts")
    .select("id, user_id, created_at, test_id, answers, mock_id, assignment_id, duration_sec, details")
    .eq("id", id)
    .maybeSingle<MockAttemptRow & { test_id: string; mock_id: string | null }>();
  if (!data) notFound();
  // Ученик чужой группы — не показываем (прохождения наставников открыты)
  const [visible, allStudents] = await Promise.all([visibleStudentIds(auth), activeStudentIds()]);
  if (allStudents.includes(data.user_id) && !visible.includes(data.user_id)) notFound();
  const names = await profileNames([data.user_id]);
  const who = names.get(data.user_id) ?? "Ученик";
  // Назад — туда, откуда пришли (сводка пробника или задание)
  const back =
    typeof from === "string" && /^\/admin\/school\/[\w\-/?=&]*$/.test(from)
      ? from
      : data.mock_id
        ? `/admin/school/tests/${data.mock_id}`
        : "/admin/school/tests";

  if (!data.mock_id) {
    const mode = modeOfTestId(data.test_id);
    if (!mode) notFound();
    const g = grade(mode, sectionsFor(mode), data.answers ?? {});
    return (
      <AttemptResult
        staff
        sections={publicSections()}
        mock={{ title: `${who} · мини-пробник`, backHref: back, backLabel: "Назад", assignmentId: null }}
        finished={{
          attemptId: data.id,
          answers: data.answers ?? {},
          summary: { mode: g.mode, sections: g.sections, range: g.range, correct: g.correct, total: g.total },
          unlocked: { review: g.review, skills: g.skills },
        }}
      />
    );
  }

  const loaded = await loadMock(data.mock_id, "full");
  if (!loaded) notFound();
  const { sections, graded: g } = gradeAttempt(loaded, data);
  const minutes = (sid: SectionId) => loaded.sections.find((s) => s.id === sid)?.minutes ?? 0;
  return (
    <AttemptResult
      staff
      sections={publicAttemptSections(sections, minutes)}
      mock={{
        title: `${who} · ${data.details?.title ?? loaded.mock.title}`,
        backHref: back,
        backLabel: "Назад",
        assignmentId: data.assignment_id,
      }}
      finished={{
        attemptId: data.id,
        answers: data.answers ?? {},
        summary: { mode: g.mode, sections: g.sections, range: g.range, correct: g.correct, total: g.total },
        unlocked: { review: g.review, skills: g.skills },
      }}
    />
  );
}

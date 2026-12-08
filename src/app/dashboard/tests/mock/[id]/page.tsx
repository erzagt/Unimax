import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { Container } from "@/components/ui";
import { SatTest } from "@/components/sat/SatTest";
import { getSession } from "@/lib/auth";
import { publicMockSections } from "@/lib/sat/bank";
import { formatDateTime } from "@/lib/cabinet/shared";
import { mockAccess } from "@/lib/sat/mock-access";

export const metadata: Metadata = {
  title: "Пробник SAT — кабинет UniMax",
  robots: { index: false, follow: false },
};

export default function MockTestPage({ params, searchParams }: PageProps<"/dashboard/tests/mock/[id]">) {
  return (
    <Suspense fallback={<Container className="py-10" aria-busy="true" />}>
      <MockTest params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function MockTest({
  params,
  searchParams,
}: {
  params: PageProps<"/dashboard/tests/mock/[id]">["params"];
  searchParams: PageProps<"/dashboard/tests/mock/[id]">["searchParams"];
}) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const uuid = /^[0-9a-f-]{36}$/i;
  const hw = typeof sp.hw === "string" && uuid.test(sp.hw) ? sp.hw : null;
  const here = `/dashboard/tests/mock/${id}${hw ? `?hw=${hw}` : ""}`;

  const session = await getSession();
  if (!session) redirect(`/login?next=${encodeURIComponent(here)}`);
  if (session.blocked) redirect("/dashboard");
  if (!uuid.test(id)) notFound();

  const access = await mockAccess(session, id, hw);
  if (!access.ok) {
    if (access.reason === "no-cabinet") redirect("/dashboard/tests");
    notFound();
  }
  // Домашка уже сдана — показываем результат в задании
  if (access.homework && access.doneAttemptId !== null) redirect(`/dashboard/homework/${access.homework.id}`);

  const { mock } = access.loaded;
  return (
    <SatTest
      sections={publicMockSections(access.loaded).filter((s) => s.questions.length > 0)}
      mock={{
        id: mock.id,
        title: access.homework?.title ?? mock.title,
        description: mock.description,
        modes: access.modes,
        assignmentId: access.homework?.id ?? null,
        dueLabel: access.homework?.due_at ? formatDateTime(access.homework.due_at) : null,
        backHref: access.homework ? `/dashboard/homework/${access.homework.id}` : "/dashboard/tests",
        backLabel: access.homework ? "К заданию" : "Все пробники",
      }}
    />
  );
}

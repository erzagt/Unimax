import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Badge, Card, Container } from "@/components/ui";
import { AdminFrame, type AdminAuth } from "@/components/admin/AdminFrame";
import { SchoolNav } from "@/components/admin/SchoolNav";
import { activeStudentIds, pendingCounts } from "@/lib/cabinet/admin-queries";
import { visibleStudentIds } from "@/lib/cabinet/groups";
import { formatDateTime } from "@/lib/cabinet/shared";
import { createAdminClient } from "@/lib/supabase/admin";
import { plural } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Пробники — админка UniMax",
  robots: { index: false, follow: false },
};

export default function SchoolTestsPage() {
  return <AdminFrame allowTeacher active="school" next="/admin/school/tests" render={(auth) => <Tests auth={auth} />} />;
}

type Row = { mock_id: string; user_id: string; created_at: string };

async function Tests({ auth }: { auth: AdminAuth }) {
  const admin = auth.role === "admin";
  const counts = await pendingCounts(auth.supabase);
  if (!auth.tracks.includes("sat")) {
    return (
      <Container className="py-8 sm:py-10">
        <SchoolNav active="tests" badges={counts} tracks={auth.tracks} teacher={!admin} />
        <Card padding="md" className="mt-8 text-sm text-muted">
          Пробники видят наставники направления SAT.
        </Card>
      </Container>
    );
  }

  const db = createAdminClient();
  const [{ data: attempts }, students, allStudents] = await Promise.all([
    db
      .from("sat_attempts")
      .select("mock_id, user_id, created_at")
      .eq("test_id", "mock")
      .not("mock_id", "is", null)
      .order("created_at", { ascending: false })
      .limit(5000),
    visibleStudentIds(auth),
    activeStudentIds(),
  ]);
  const studentSet = new Set(students);
  // Ученики чужих групп не показываются; прохождения наставников (не учеников) — да
  const others = new Set(allStudents.filter((id) => !studentSet.has(id)));
  const rows = ((attempts ?? []) as Row[]).filter((r) => !others.has(r.user_id));
  const byMock = new Map<string, { users: Set<string>; students: Set<string>; last: string }>();
  for (const r of rows) {
    const m = byMock.get(r.mock_id) ?? { users: new Set<string>(), students: new Set<string>(), last: r.created_at };
    m.users.add(r.user_id);
    if (studentSet.has(r.user_id)) m.students.add(r.user_id);
    byMock.set(r.mock_id, m);
  }
  const { data: mocks } = byMock.size
    ? await db.from("mocks").select("id, title, practice").in("id", [...byMock.keys()])
    : { data: [] };
  const list = ((mocks ?? []) as { id: string; title: string; practice: boolean }[]).sort((a, b) =>
    (byMock.get(b.id)?.last ?? "").localeCompare(byMock.get(a.id)?.last ?? ""),
  );

  return (
    <Container className="py-8 sm:py-10">
      <SchoolNav active="tests" badges={counts} tracks={auth.tracks} teacher={!admin} />
      <p className="mt-6 max-w-2xl text-sm text-muted">
        Пробники, которые уже сдавали. Внутри — разбор группы: слабые навыки, вопросы, на которых ошиблись чаще всего, и
        подробный отчёт по каждому ученику.
      </p>
      {list.length === 0 ? (
        <Card padding="md" className="mt-6 text-sm text-muted">
          Пока никто не сдавал пробники из банка.
        </Card>
      ) : (
        <ul className="mt-6 grid gap-2">
          {list.map((m) => {
            const s = byMock.get(m.id);
            const n = s?.students.size ?? 0;
            const tests = (s?.users.size ?? 0) - n;
            return (
              <li key={m.id}>
                <Link
                  href={`/admin/school/tests/${m.id}`}
                  className="group block rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                >
                  <Card padding="sm" className="flex items-center gap-4">
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-ink">{m.title}</p>
                      <p className="mt-0.5 text-sm text-muted">
                        {n} {plural(n, ["ученик", "ученика", "учеников"])}
                        {tests > 0 && ` · тестовых: ${tests}`}
                        {s?.last && ` · последняя попытка ${formatDateTime(s.last)}`}
                      </p>
                    </div>
                    {m.practice && <Badge tone="outline">Тренировка</Badge>}
                    <ChevronRight aria-hidden="true" className="size-5 shrink-0 text-muted" />
                  </Card>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </Container>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Plus } from "lucide-react";
import { Badge, Card, Container, Heading } from "@/components/ui";
import { AdminFrame } from "@/components/admin/AdminFrame";
import { GroupNameForm } from "@/components/admin/GroupForms";
import { loadGroups } from "@/lib/cabinet/groups";
import { groupPeople } from "@/lib/cabinet/group-people";
import { plural } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Группы — админка UniMax",
  robots: { index: false, follow: false },
};

export default function GroupsPage() {
  return <AdminFrame active="groups" next="/admin/groups" render={() => <Groups />} />;
}

async function Groups() {
  const [groups, people] = await Promise.all([loadGroups(), groupPeople()]);
  const intro = (
    <>
      <Heading as="h1" title="Группы" italic="учеников" className="text-4xl sm:text-5xl" />
      <p className="mt-3 max-w-2xl text-sm text-muted">
        Наставник видит только учеников своих групп: их работы, посещаемость, пробники и отчёты. Занятия и задания создаются
        для группы — ученик видит расписание и домашку только своей группы. Наставник без групп работает с учениками
        «Без группы».
      </p>
    </>
  );
  if (groups === null) {
    return (
      <Container className="py-8 sm:py-10">
        {intro}
        <Card padding="md" className="mt-8 text-sm text-muted">
          Группы ещё не включены: выполните миграцию <code>supabase/migrations/20261224000001_groups.sql</code> в Supabase →
          SQL Editor.
        </Card>
      </Container>
    );
  }

  const active = people.students.filter((s) => s.active);
  const ungrouped = active.filter((s) => !people.memberOf.has(s.id));
  const freeTeachers = people.teachers.filter((t) => !people.links.some((l) => l.teacher_id === t.id));
  const names = (list: { name: string }[]) => list.map((p) => p.name).join(", ");

  return (
    <Container className="py-8 sm:py-10">
      {intro}

      <details className="mt-8 rounded-card border border-line/70 bg-surface shadow-soft" open={groups.length === 0}>
        <summary className="flex cursor-pointer list-none items-center gap-2 p-5 font-medium text-ink [&::-webkit-details-marker]:hidden">
          <Plus aria-hidden="true" className="size-4" /> Новая группа
        </summary>
        <div className="border-t border-line p-5">
          <GroupNameForm />
        </div>
      </details>

      {groups.length > 0 && (
        <ul className="mt-8 grid gap-3">
          {groups.map((g) => {
            const students = active.filter((s) => people.memberOf.get(s.id) === g.id);
            const teachers = people.teachers.filter((t) => people.links.some((l) => l.group_id === g.id && l.teacher_id === t.id));
            return (
              <li key={g.id}>
                <Link
                  href={`/admin/groups/${g.id}`}
                  className="group block rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                >
                  <Card padding="sm" className="flex items-center gap-4 transition-colors group-hover:border-ink/30">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-medium text-ink">{g.name}</span>
                        <Badge>
                          {students.length} {plural(students.length, ["ученик", "ученика", "учеников"])}
                        </Badge>
                        {teachers.length === 0 && <Badge tone="outline">Нет наставника</Badge>}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted">
                        {teachers.length > 0 ? `Наставники: ${names(teachers)}` : "Наставник не назначен — группу видит только админ"}
                      </p>
                    </div>
                    <ChevronRight aria-hidden="true" className="size-5 shrink-0 text-muted" />
                  </Card>
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      <section aria-labelledby="ungrouped" className="mt-10 grid gap-3">
        <h2 id="ungrouped" className="text-sm font-medium text-muted">
          Без группы · {ungrouped.length}
        </h2>
        <Card padding="md" className="text-sm leading-relaxed text-muted">
          {ungrouped.length === 0
            ? "Все ученики с оплаченным доступом распределены по группам."
            : `${names(ungrouped)}. Их видят админ и наставники без групп${freeTeachers.length ? ` (${names(freeTeachers)})` : " (сейчас таких нет)"}.`}
        </Card>
      </section>
    </Container>
  );
}

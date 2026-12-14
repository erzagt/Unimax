import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Card, Container, Heading } from "@/components/ui";
import { ActionForm } from "@/components/admin/ActionForm";
import { AdminFrame } from "@/components/admin/AdminFrame";
import { GroupMembersForm, GroupNameForm, type MemberOption } from "@/components/admin/GroupForms";
import { loadGroups } from "@/lib/cabinet/groups";
import { groupPeople, tracksNote } from "@/lib/cabinet/group-people";
import { deleteGroup } from "../actions";

export const metadata: Metadata = {
  title: "Группа — админка UniMax",
  robots: { index: false, follow: false },
};

export default function GroupPage({ params }: PageProps<"/admin/groups/[id]">) {
  return <AdminFrame active="groups" next="/admin/groups" render={async () => <Group id={(await params).id} />} />;
}

async function Group({ id }: { id: string }) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const [groups, people] = await Promise.all([loadGroups(), groupPeople()]);
  const group = groups?.find((g) => g.id === id);
  if (!groups || !group) notFound();
  const nameOf = (gid: string | undefined) => groups.find((g) => g.id === gid)?.name;

  const teachers: MemberOption[] = people.teachers.map((t) => ({
    id: t.id,
    name: t.name,
    note: tracksNote(t.tracks),
    checked: people.links.some((l) => l.group_id === id && l.teacher_id === t.id),
  }));
  // Сначала ученики этой группы, потом без группы, потом из других групп
  const order = (gid: string | undefined) => (gid === id ? 0 : gid ? 2 : 1);
  const students: MemberOption[] = [...people.students]
    .sort((a, b) => order(people.memberOf.get(a.id)) - order(people.memberOf.get(b.id)))
    .map((s) => {
      const gid = people.memberOf.get(s.id);
      const notes = [gid && gid !== id ? `сейчас в «${nameOf(gid)}»` : null, s.active ? null : "без оплаченного доступа"].filter(Boolean);
      return { id: s.id, name: s.name, note: notes.join(" · ") || undefined, checked: gid === id };
    });

  return (
    <Container className="max-w-[920px] py-8 sm:py-10">
      <Link href="/admin/groups" className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
        <ArrowLeft aria-hidden="true" className="size-4" /> Все группы
      </Link>
      <Heading as="h1" title={group.name} className="mt-4 text-4xl sm:text-5xl" />

      <Card padding="md" className="mt-8">
        <GroupMembersForm groupId={id} teachers={teachers} students={students} />
      </Card>

      <Card padding="md" className="mt-6 grid gap-6">
        <GroupNameForm group={group} />
        <div className="border-t border-line pt-5">
          <p className="mb-3 text-xs text-muted">
            Удалить можно только группу без занятий и заданий. Ученики группы станут «Без группы».
          </p>
          <ActionForm
            action={deleteGroup}
            fields={{ id }}
            label="Удалить группу"
            variant="danger"
            confirmText={`Удалить группу «${group.name}»?`}
          />
        </div>
      </Card>
    </Container>
  );
}

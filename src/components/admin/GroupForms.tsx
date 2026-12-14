"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button, Checkbox, Input } from "@/components/ui";
import { ActionStatus } from "@/components/admin/ActionForm";
import { useFormAction } from "@/components/cabinet/useFormAction";
import { saveGroup, saveGroupMembers } from "@/app/admin/groups/actions";

const spinner = <Loader2 className="size-4 animate-spin" aria-hidden="true" />;

export function GroupNameForm({ group }: { group?: { id: string; name: string } }) {
  const { state, pending, errors, form } = useFormAction(saveGroup, { resetOnOk: !group });
  return (
    <form {...form} className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
      <input type="hidden" name="id" value={group?.id ?? ""} />
      <Input
        name="name"
        id={group ? `group-name-${group.id}` : "group-name-new"}
        label="Название группы"
        placeholder="Январь · группа A"
        defaultValue={group?.name ?? ""}
        maxLength={80}
        error={errors.name}
      />
      <div className="flex flex-wrap items-center gap-3 sm:pt-7">
        <Button type="submit" disabled={pending} iconLeft={pending ? spinner : undefined}>
          {group ? "Переименовать" : "Создать группу"}
        </Button>
        <ActionStatus state={state} pending={pending} />
      </div>
    </form>
  );
}

export type MemberOption = {
  id: string;
  name: string;
  /** Подпись под именем: направления наставника, «сейчас в группе …», «без оплаты». */
  note?: string;
  checked: boolean;
};

function Picker({ name, title, hint, people, empty }: { name: string; title: string; hint: string; people: MemberOption[]; empty: string }) {
  const [count, setCount] = useState(people.filter((p) => p.checked).length);
  return (
    <fieldset className="grid gap-3">
      <legend className="font-medium text-ink">
        {title} · <span className="tabular-nums">{count}</span>
      </legend>
      <p className="-mt-1 text-xs text-muted">{hint}</p>
      {people.length === 0 ? (
        <p className="text-sm text-muted">{empty}</p>
      ) : (
        <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {people.map((p) => (
            <li key={p.id}>
              <Checkbox
                name={name}
                value={p.id}
                id={`${name}-${p.id}`}
                defaultChecked={p.checked}
                onChange={(e) => setCount((c) => c + (e.target.checked ? 1 : -1))}
                label={
                  <>
                    <span className="text-ink">{p.name}</span>
                    {p.note && <span className="block text-xs">{p.note}</span>}
                  </>
                }
              />
            </li>
          ))}
        </ul>
      )}
    </fieldset>
  );
}

export function GroupMembersForm({ groupId, teachers, students }: { groupId: string; teachers: MemberOption[]; students: MemberOption[] }) {
  const { state, pending, form } = useFormAction(saveGroupMembers);
  return (
    <form {...form} className="grid gap-8">
      <input type="hidden" name="id" value={groupId} />
      <Picker
        name="teachers"
        title="Наставники"
        hint="Наставник группы видит её учеников, занятия и задания — по своим направлениям. Наставник может вести несколько групп."
        people={teachers}
        empty="Наставников пока нет — назначьте роль «Учитель» в «Пользователях»."
      />
      <Picker
        name="students"
        title="Ученики"
        hint="Ученик бывает только в одной группе: отметка ученика из другой группы переносит его сюда."
        people={students}
        empty="Учеников с оплаченным доступом пока нет."
      />
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={pending} iconLeft={pending ? spinner : undefined}>
          Сохранить состав
        </Button>
        <ActionStatus state={state} pending={pending} />
      </div>
    </form>
  );
}

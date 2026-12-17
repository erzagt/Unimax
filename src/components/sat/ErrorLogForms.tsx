"use client";

import { Loader2 } from "lucide-react";
import { Button, Input, Select, Textarea } from "@/components/ui";
import { ActionStatus } from "@/components/admin/ActionForm";
import { useFormAction } from "@/components/cabinet/useFormAction";
import { saveErrorNote, saveGoal, saveMyConclusion } from "@/app/dashboard/errors/actions";
import { saveConclusion, saveStudentGoal } from "@/app/admin/school/errors/actions";
import { ERROR_TYPE_LABELS, ERROR_TYPES, type ErrorNote } from "@/lib/sat/error-log-shared";

const spinner = <Loader2 className="size-4 animate-spin" aria-hidden="true" />;

/** Разбор одной ошибки учеником: тип, «своими словами», правило. */
export function ErrorNoteForm({ itemKey, note }: { itemKey: string; note: ErrorNote | null }) {
  const { state, pending, errors, form } = useFormAction(saveErrorNote);
  const id = `en-${itemKey.replace(/[^\w-]/g, "_")}`;
  return (
    <form {...form} className="grid gap-3 sm:grid-cols-2">
      <input type="hidden" name="key" value={itemKey} />
      <Select
        name="type"
        id={`${id}-type`}
        label="Тип ошибки"
        defaultValue={note?.error_type ?? ""}
        options={[{ value: "", label: "Выбери тип" }, ...ERROR_TYPES.map((t) => ({ value: t, label: ERROR_TYPE_LABELS[t] }))]}
        error={errors.type}
        wrapperClassName="sm:col-span-2"
      />
      <Textarea
        name="note"
        id={`${id}-note`}
        label="Ошибка своими словами"
        rows={2}
        maxLength={1000}
        placeholder="Что именно произошло: «нашёл x, а спрашивали 2x + 1»"
        defaultValue={note?.note ?? ""}
        error={errors.note}
      />
      <Textarea
        name="rule"
        id={`${id}-rule`}
        label="Правило на будущее"
        rows={2}
        maxLength={1000}
        placeholder="Одна фраза, которая спасёт в следующий раз"
        defaultValue={note?.rule ?? ""}
        error={errors.rule}
      />
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <Button type="submit" size="sm" disabled={pending} iconLeft={pending ? spinner : undefined}>
          Сохранить разбор
        </Button>
        <ActionStatus state={state} pending={pending} />
      </div>
    </form>
  );
}

/** Целевой балл: ученик — свой, наставник — ученика (studentId). */
export function GoalForm({ goal, studentId }: { goal: number | null; studentId?: string }) {
  const { state, pending, errors, form } = useFormAction(studentId ? saveStudentGoal : saveGoal);
  return (
    <form {...form} className="flex flex-wrap items-end gap-3">
      {studentId && <input type="hidden" name="studentId" value={studentId} />}
      <Input
        name="target"
        id={`goal-${studentId ?? "me"}`}
        label="Целевой балл"
        inputMode="numeric"
        placeholder="1450"
        defaultValue={goal ? String(goal) : ""}
        maxLength={4}
        error={errors.target}
        wrapperClassName="w-36"
      />
      <Button type="submit" size="sm" variant="secondary" disabled={pending} iconLeft={pending ? spinner : undefined}>
        Сохранить
      </Button>
      <ActionStatus state={state} pending={pending} />
    </form>
  );
}

/** «Главный вывод» после пробника: ученик — к своей попытке, наставник (staff) — к попытке ученика. */
export function ConclusionForm({ attemptId, conclusion, staff }: { attemptId: string; conclusion: string | null; staff?: boolean }) {
  const { state, pending, errors, form } = useFormAction(staff ? saveConclusion : saveMyConclusion);
  return (
    <form {...form} className="grid gap-2">
      <input type="hidden" name="attemptId" value={attemptId} />
      <Textarea
        name="conclusion"
        id={`concl-${attemptId}`}
        label="Главный вывод после пробника"
        rows={2}
        maxLength={2000}
        placeholder="Где потеряны баллы и что повторить: «Boundaries и текстовые задачи на линейные функции»"
        defaultValue={conclusion ?? ""}
        error={errors.conclusion}
      />
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" size="sm" variant="secondary" disabled={pending} iconLeft={pending ? spinner : undefined}>
          Сохранить вывод
        </Button>
        <ActionStatus state={state} pending={pending} />
      </div>
    </form>
  );
}

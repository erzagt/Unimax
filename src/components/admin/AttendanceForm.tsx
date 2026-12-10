"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui";
import { ActionStatus } from "@/components/admin/ActionForm";
import { useFormAction } from "@/components/cabinet/useFormAction";
import { saveAttendance } from "@/app/admin/school/actions";
import { ABSENCE_LIMIT, ATTENDANCE_LABELS, ATTENDANCE_STATUSES, type AttendanceStatus } from "@/lib/cabinet/shared";
import { cn } from "@/lib/utils";

export type AttendanceRow = {
  id: string;
  name: string;
  status: AttendanceStatus | "";
  /** Пропусков без уважительной причины на других уроках. */
  absencesElsewhere: number;
};

/** Отметка посещаемости урока: по ученику — один из статусов, пустой — без отметки. */
export function AttendanceForm({ lessonId, students }: { lessonId: string; students: AttendanceRow[] }) {
  const { state, pending, form } = useFormAction(saveAttendance);
  const [marks, setMarks] = useState<Record<string, AttendanceStatus | "">>(
    Object.fromEntries(students.map((s) => [s.id, s.status])),
  );
  const set = (id: string, v: AttendanceStatus | "") => setMarks((m) => ({ ...m, [id]: v }));

  return (
    <form {...form} className="grid gap-5">
      <input type="hidden" name="lessonId" value={lessonId} />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => setMarks(Object.fromEntries(students.map((s) => [s.id, marks[s.id] || "present"])))}
        >
          Остальные — «Был»
        </Button>
        <span className="text-xs text-muted">Отмечает «Был» всем, у кого ещё нет отметки</span>
      </div>

      <ul className="grid gap-2">
        {students.map((s) => {
          const value = marks[s.id] ?? "";
          const total = s.absencesElsewhere + (value === "absent" ? 1 : 0);
          return (
            <li key={s.id} className="rounded-tile border border-line p-3 sm:p-4">
              <input type="hidden" name={`s:${s.id}`} value={value} />
              <fieldset className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
                <legend className="sr-only">{s.name}</legend>
                <div className="min-w-0">
                  <p className="font-medium break-words text-ink">{s.name}</p>
                  {total > 0 && (
                    <p className={cn("mt-0.5 text-xs", total >= ABSENCE_LIMIT ? "font-medium text-danger" : "text-muted")}>
                      Пропусков без причины: {total}
                      {total >= ABSENCE_LIMIT && " — по правилу буткэмпа это исключение"}
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={`Отметка: ${s.name}`}>
                  {ATTENDANCE_STATUSES.map((st) => (
                    <button
                      key={st}
                      type="button"
                      role="radio"
                      aria-checked={value === st}
                      onClick={() => set(s.id, value === st ? "" : st)}
                      className={cn(
                        "rounded-full border px-3 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                        value === st
                          ? st === "absent"
                            ? "border-danger bg-danger text-canvas"
                            : "border-ink bg-ink text-canvas"
                          : "border-line-strong text-ink hover:border-ink",
                      )}
                    >
                      {ATTENDANCE_LABELS[st]}
                    </button>
                  ))}
                </div>
              </fieldset>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={pending} iconLeft={pending ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : undefined}>
          Сохранить отметки
        </Button>
        <ActionStatus state={state} pending={pending} />
      </div>
    </form>
  );
}

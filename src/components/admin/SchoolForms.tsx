"use client";

import { Loader2 } from "lucide-react";
import { Button, Input, Select, Textarea } from "@/components/ui";
import { ActionStatus } from "@/components/admin/ActionForm";
import { useFormAction } from "@/components/cabinet/useFormAction";
import { reviewEssay, reviewSubmission, saveAssignment, saveLesson } from "@/app/admin/school/actions";
import { toLocalInput, TRACK_LABELS, TRACKS, type Assignment, type Lesson, type Track } from "@/lib/cabinet/shared";

const trackOptions = (tracks: readonly Track[]) =>
  TRACKS.filter((t) => tracks.includes(t)).map((t) => ({ value: t, label: TRACK_LABELS[t] }));
const spinner = <Loader2 className="size-4 animate-spin" aria-hidden="true" />;

function Submit({ pending, label }: { pending: boolean; label: string }) {
  return (
    <Button type="submit" disabled={pending} iconLeft={pending ? spinner : undefined}>
      {label}
    </Button>
  );
}

export function LessonForm({ lesson, tracks }: { lesson?: Lesson; tracks: readonly Track[] }) {
  const { state, pending, errors, form } = useFormAction(saveLesson);
  const p = lesson ? `lesson-${lesson.id}` : "lesson-new";
  return (
    <form {...form} className="grid gap-4 sm:grid-cols-2">
      <input type="hidden" name="id" value={lesson?.id ?? ""} />
      <Input
        name="title"
        id={`${p}-title`}
        label="Тема занятия"
        placeholder="SAT Math: линейные уравнения"
        defaultValue={lesson?.title ?? ""}
        maxLength={200}
        error={errors.title}
        wrapperClassName="sm:col-span-2"
      />
      <Select name="track" id={`${p}-track`} label="Направление" options={trackOptions(tracks)} defaultValue={lesson?.track ?? tracks[0]} error={errors.track} />
      <Input
        name="startsAt"
        id={`${p}-starts`}
        label="Начало (время Казахстана)"
        type="datetime-local"
        defaultValue={toLocalInput(lesson?.starts_at)}
        error={errors.startsAt}
      />
      <Input
        name="durationMin"
        id={`${p}-duration`}
        label="Длительность, минут"
        type="number"
        min={15}
        max={600}
        step={5}
        defaultValue={lesson?.duration_min ?? 90}
        error={errors.durationMin}
      />
      <Input
        name="location"
        id={`${p}-location`}
        label="Где"
        optional
        placeholder="Ссылка на Zoom/Meet или адрес"
        defaultValue={lesson?.location ?? ""}
        maxLength={500}
        error={errors.location}
        hint="Ссылка (Zoom, Meet, сайт) станет у ученика кнопкой «Открыть урок»"
      />
      <Textarea
        name="materials"
        id={`${p}-materials`}
        label="Материалы и заметки"
        optional
        rows={3}
        maxLength={3000}
        defaultValue={lesson?.materials ?? ""}
        error={errors.materials}
        wrapperClassName="sm:col-span-2"
      />
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <Submit pending={pending} label={lesson ? "Сохранить" : "Добавить занятие"} />
        <ActionStatus state={state} pending={pending} />
      </div>
    </form>
  );
}

export function AssignmentForm({ assignment, tracks }: { assignment?: Assignment; tracks: readonly Track[] }) {
  const { state, pending, errors, form } = useFormAction(saveAssignment);
  const p = assignment ? `as-${assignment.id}` : "as-new";
  return (
    <form {...form} className="grid gap-4 sm:grid-cols-2">
      <input type="hidden" name="id" value={assignment?.id ?? ""} />
      <Input
        name="title"
        id={`${p}-title`}
        label="Название"
        placeholder="Практика: 20 вопросов по Craft & Structure"
        defaultValue={assignment?.title ?? ""}
        maxLength={200}
        error={errors.title}
        wrapperClassName="sm:col-span-2"
      />
      <Select name="track" id={`${p}-track`} label="Направление" options={trackOptions(tracks)} defaultValue={assignment?.track ?? tracks[0]} error={errors.track} />
      <Input
        name="dueAt"
        id={`${p}-due`}
        label="Срок сдачи"
        optional
        type="datetime-local"
        defaultValue={toLocalInput(assignment?.due_at)}
        error={errors.dueAt}
      />
      <Textarea
        name="body"
        id={`${p}-body`}
        label="Описание"
        optional
        rows={6}
        maxLength={5000}
        placeholder="Что сделать, в каком виде сдать, ссылки на материалы"
        defaultValue={assignment?.body ?? ""}
        error={errors.body}
        wrapperClassName="sm:col-span-2"
      />
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <Submit pending={pending} label={assignment ? "Сохранить" : "Создать задание"} />
        <ActionStatus state={state} pending={pending} />
      </div>
    </form>
  );
}

export function ReviewForm({ id, kind, feedback }: { id: string; kind: "submission" | "essay"; feedback: string | null }) {
  const { state, pending, errors, form } = useFormAction(kind === "essay" ? reviewEssay : reviewSubmission);
  return (
    <form {...form} className="grid gap-4">
      <input type="hidden" name="id" value={id} />
      <Textarea
        name="feedback"
        id={`review-${id}`}
        label={kind === "essay" ? "Разбор для ученика" : "Отзыв для ученика"}
        rows={kind === "essay" ? 12 : 5}
        maxLength={kind === "essay" ? 20000 : 10000}
        defaultValue={feedback ?? ""}
        error={errors.feedback}
        hint={
          kind === "essay"
            ? "Комментарии и вопросы к тексту: что сильное, что неясно, что убрать. Не переписывайте эссе за ученика."
            : undefined
        }
      />
      <div className="flex flex-wrap items-center gap-3">
        <Submit pending={pending} label={feedback ? "Обновить отзыв" : "Отправить отзыв"} />
        <ActionStatus state={state} pending={pending} />
      </div>
    </form>
  );
}

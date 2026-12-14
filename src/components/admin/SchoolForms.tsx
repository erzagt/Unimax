"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button, Checkbox, Input, Select, Textarea } from "@/components/ui";
import { ActionStatus } from "@/components/admin/ActionForm";
import { useFormAction } from "@/components/cabinet/useFormAction";
import {
  createScheduleFromTemplate,
  reviewCourseWork,
  reviewEssay,
  reviewSubmission,
  saveAssignment,
  saveLesson,
  setTrackLink,
} from "@/app/admin/school/actions";
import { toLocalInput, TRACK_LABELS, TRACKS, type Assignment, type GroupOption, type Lesson, type Track } from "@/lib/cabinet/shared";
import { MOCK_MODE_LABELS, type MockOption } from "@/lib/sat/bank-shared";

const trackOptions = (tracks: readonly Track[]) =>
  TRACKS.filter((t) => tracks.includes(t)).map((t) => ({ value: t, label: TRACK_LABELS[t] }));
const spinner = <Loader2 className="size-4 animate-spin" aria-hidden="true" />;

/**
 * Группа занятия / задания. Выбор показываем, только когда вариантов больше одного;
 * один вариант (наставник одной группы) или ни одного (группы ещё не включены) — скрытое поле.
 */
function GroupSelect({
  id,
  groups = [],
  value,
  error,
  hint,
  className,
}: {
  id: string;
  groups?: GroupOption[];
  value?: string | null;
  error?: string;
  hint?: string;
  className?: string;
}) {
  if (groups.length <= 1) return <input type="hidden" name="group" value={groups[0]?.id ?? ""} />;
  const known = groups.some((g) => g.id === (value ?? null));
  return (
    <Select
      name="group"
      id={id}
      label="Группа"
      options={groups.map((g) => ({ value: g.id ?? "", label: g.name }))}
      defaultValue={known ? (value ?? "") : (groups[0].id ?? "")}
      error={error}
      hint={hint}
      wrapperClassName={className}
    />
  );
}

function Submit({ pending, label }: { pending: boolean; label: string }) {
  return (
    <Button type="submit" disabled={pending} iconLeft={pending ? spinner : undefined}>
      {label}
    </Button>
  );
}

export function LessonForm({ lesson, tracks, groups }: { lesson?: Lesson; tracks: readonly Track[]; groups?: GroupOption[] }) {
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
      <GroupSelect id={`${p}-group`} groups={groups} value={lesson?.group_id} error={errors.group} hint="Занятие увидят только ученики этой группы" />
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

/** Месяц шаблона буткэмпа — считает сервер (src/lib/cabinet/bootcamp-schedule.ts). */
export type TemplateMonth = { track: "sat" | "essay" | "ec"; month: string; count: number; range: string };

const LINK_FIELDS = { sat: "linkSat", essay: "linkEssay", ec: "linkEc" } as const;

export function ScheduleTemplateForm({ months, hours, groups }: { months: TemplateMonth[]; hours: string; groups?: GroupOption[] }) {
  const { state, pending, errors, form } = useFormAction(createScheduleFromTemplate);
  return (
    <form {...form} className="grid gap-5">
      <p className="text-sm text-muted">
        Все уроки буткэмпа — {hours}. Темы SAT и эссе совпадают с шагами курсов в кабинете. Дни, где у направления
        уже есть занятие, пропускаются, поэтому повторное нажатие не создаёт дублей. Потом любое занятие можно
        поправить или удалить.
      </p>
      <GroupSelect
        id="tpl-group"
        groups={groups}
        error={errors.group}
        hint="Расписание создаётся для одной группы; для второй группы — нажмите ещё раз со своими ссылками"
        className="max-w-sm"
      />
      <ul className="grid gap-3">
        {months.map((m) => (
          <li key={m.track} className="grid gap-3 rounded-tile border border-line p-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] sm:items-start">
            <Checkbox
              name="tracks"
              value={m.track}
              id={`tpl-${m.track}`}
              defaultChecked
              label={
                <>
                  <span className="font-medium text-ink">
                    {m.month} — {TRACK_LABELS[m.track]}
                  </span>
                  <br />
                  {m.count} занятий · {m.range}
                </>
              }
            />
            <Input
              name={LINK_FIELDS[m.track]}
              id={`tpl-link-${m.track}`}
              label="Ссылка Google Meet"
              optional
              placeholder="meet.google.com/abc-defg-hij"
              maxLength={500}
              error={errors[LINK_FIELDS[m.track]]}
            />
          </li>
        ))}
      </ul>
      {errors.tracks && (
        <p role="alert" className="text-xs font-medium text-danger">
          {errors.tracks}
        </p>
      )}
      <p className="text-xs leading-relaxed text-muted">
        Как получить одну ссылку на весь месяц: в Google Calendar создайте встречу на первый урок, в «Повторять» выберите
        «Пн, ср, пт» до конца месяца и добавьте Google Meet — у всей серии будет одна и та же ссылка.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <Submit pending={pending} label="Создать расписание" />
        <ActionStatus state={state} pending={pending} />
      </div>
    </form>
  );
}

export function TrackLinkForm({ tracks, groups }: { tracks: readonly Track[]; groups?: GroupOption[] }) {
  const { state, pending, errors, form } = useFormAction(setTrackLink, { resetOnOk: true });
  return (
    <form {...form} className="grid gap-4 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] sm:items-start">
      <Select name="track" id="link-track" label="Направление" options={trackOptions(tracks)} defaultValue={tracks[0]} error={errors.track} />
      <GroupSelect id="link-group" groups={groups} error={errors.group} />
      <Input
        name="link"
        id="link-url"
        label="Новая ссылка"
        placeholder="meet.google.com/abc-defg-hij"
        maxLength={500}
        error={errors.link}
        hint="Заменит ссылку во всех занятиях направления (и группы), которые ещё не начались"
        wrapperClassName={groups && groups.length > 1 ? "sm:col-span-2" : undefined}
      />
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <Submit pending={pending} label="Обновить ссылку" />
        <ActionStatus state={state} pending={pending} />
      </div>
    </form>
  );
}

export function AssignmentForm({
  assignment,
  tracks,
  mocks = [],
  groups,
}: {
  assignment?: Assignment;
  tracks: readonly Track[];
  groups?: GroupOption[];
  /** Опубликованные пробники из банка — можно задать тестом (только SAT). */
  mocks?: MockOption[];
}) {
  const { state, pending, errors, form } = useFormAction(saveAssignment);
  const p = assignment ? `as-${assignment.id}` : "as-new";
  const [mockId, setMockId] = useState(assignment?.mock_id ?? "");
  const canMock = tracks.includes("sat") && (mocks.length > 0 || Boolean(assignment?.mock_id));
  const options = mocks.some((m) => m.id === assignment?.mock_id) || !assignment?.mock_id
    ? mocks
    : [{ id: assignment.mock_id, title: "Тест снят с публикации", modes: [] }, ...mocks];
  const chosen = options.find((m) => m.id === mockId);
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
      {canMock && (
        <Select
          name="mockId"
          id={`${p}-mock`}
          label="Тест из банка вопросов"
          value={mockId}
          onChange={(e) => setMockId(e.target.value)}
          options={[{ value: "", label: "Без теста — ответ текстом или ссылкой" }, ...options.map((m) => ({ value: m.id, label: m.title }))]}
          error={errors.mockId}
          hint={mockId ? "Ученик пройдёт тест в кабинете, результат сразу попадёт в сдачи." : undefined}
          wrapperClassName="sm:col-span-2"
        />
      )}
      {chosen && chosen.modes.length > 0 && (
        <Select
          name="mockMode"
          id={`${p}-mock-mode`}
          label="Что проходить"
          defaultValue={assignment?.mock_mode ?? chosen.modes[0]}
          key={chosen.id}
          options={chosen.modes.map((m) => ({ value: m, label: MOCK_MODE_LABELS[m] }))}
          wrapperClassName="sm:col-span-2"
        />
      )}
      {mockId ? (
        <input type="hidden" name="track" value="sat" />
      ) : (
        <Select name="track" id={`${p}-track`} label="Направление" options={trackOptions(tracks)} defaultValue={assignment?.track ?? tracks[0]} error={errors.track} />
      )}
      <GroupSelect id={`${p}-group`} groups={groups} value={assignment?.group_id} error={errors.group} hint="Задание увидят только ученики этой группы" />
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
        rows={mockId ? 3 : 6}
        maxLength={5000}
        placeholder={mockId ? "Например: сделай за один раз, с таймером, без подсказок" : "Что сделать, в каком виде сдать, ссылки на материалы"}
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

export function ReviewForm({ id, kind, feedback }: { id: string; kind: "submission" | "essay" | "course"; feedback: string | null }) {
  const { state, pending, errors, form } = useFormAction(
    kind === "essay" ? reviewEssay : kind === "course" ? reviewCourseWork : reviewSubmission,
  );
  return (
    <form {...form} className="grid gap-4">
      <input type="hidden" name="id" value={id} />
      <Textarea
        name="feedback"
        id={`review-${id}`}
        label={kind === "submission" ? "Отзыв для ученика" : "Отклик для ученика"}
        rows={kind === "submission" ? 5 : 12}
        maxLength={kind === "submission" ? 10000 : 20000}
        defaultValue={feedback ?? ""}
        error={errors.feedback}
        hint={
          kind !== "submission"
            ? "Пишите эффект, а не оценку: «здесь я потерял нить», «эту деталь я вижу до сих пор», «хочу узнать больше о…». Вопросы и что убрать — да, переписывать за ученика — нет."
            : undefined
        }
      />
      <div className="flex flex-wrap items-center gap-3">
        <Submit pending={pending} label={kind === "course" ? (feedback ? "Обновить отклик" : "Отправить отклик") : feedback ? "Обновить отзыв" : "Отправить отзыв"} />
        <ActionStatus state={state} pending={pending} />
      </div>
    </form>
  );
}

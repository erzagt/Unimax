"use client";

import { useState } from "react";
import { Check, Loader2, Plus, Send, Trash2 } from "lucide-react";
import { Button, Input, Select, Textarea } from "@/components/ui";
import { ActionStatus } from "@/components/admin/ActionForm";
import {
  addCalendarDeadline,
  addDeadline,
  deleteDeadline,
  deleteEssay,
  saveEssay,
  setDeadlineStatus,
  submitHomework,
} from "@/app/dashboard/actions";
import {
  DEADLINE_STATUS_LABELS,
  DEADLINE_STATUSES,
  ROUND_LABELS,
  ROUNDS,
  wordCount,
  type DeadlineStatus,
  type EssayStatus,
} from "@/lib/cabinet/shared";
import { plural } from "@/lib/utils";
import { useFormAction } from "./useFormAction";
import { FileAttach } from "@/components/files/FileAttach";
import type { SharedFile } from "@/lib/files";

const spinner = <Loader2 className="size-4 animate-spin" aria-hidden="true" />;

// ---------------------------------------------------------------------------
// Домашка
// ---------------------------------------------------------------------------

export function HomeworkForm({
  assignmentId,
  answer,
  link,
  label,
  userId,
  files: initialFiles,
}: {
  assignmentId: string;
  answer: string;
  link: string;
  label: string;
  userId: string;
  files: SharedFile[];
}) {
  const { state, pending, errors, form } = useFormAction(submitHomework);
  const [files, setFiles] = useState(initialFiles);
  return (
    <form {...form} className="grid gap-4">
      <input type="hidden" name="assignmentId" value={assignmentId} />
      <input
        type="hidden"
        name="files"
        value={JSON.stringify(files.map(({ path, name, size, type }) => ({ path, name, size, type })))}
      />
      <Textarea
        name="answer"
        id="hw-answer"
        label="Ответ"
        defaultValue={answer}
        rows={8}
        maxLength={20000}
        error={errors.answer}
        hint="Можно вставить текст, решение или ответы по пунктам."
      />
      <div className="grid gap-2">
        <p className="text-sm font-medium text-ink">
          Файлы <span className="font-normal text-muted">— необязательно</span>
        </p>
        <FileAttach userId={userId} files={files} onChange={setFiles} disabled={pending} />
      </div>
      <Input
        name="link"
        id="hw-link"
        label="Или ссылка"
        optional
        type="url"
        inputMode="url"
        placeholder="https://docs.google.com/…"
        defaultValue={link}
        error={errors.link}
        hint="Google Docs или Drive — открой доступ по ссылке."
      />
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={pending} iconLeft={pending ? spinner : <Send className="size-4" aria-hidden="true" />}>
          {label}
        </Button>
        <ActionStatus state={state} pending={pending} />
      </div>
    </form>
  );
}

// ---------------------------------------------------------------------------
// Эссе
// ---------------------------------------------------------------------------

type EssayDraft = { id?: string; title: string; prompt: string; body: string; status: EssayStatus };

export function EssayEditor({ essay }: { essay?: EssayDraft }) {
  const { state, pending, errors, form } = useFormAction(saveEssay);
  const [body, setBody] = useState(essay?.body ?? "");
  const locked = essay?.status === "submitted";
  const words = wordCount(body);

  return (
    <form {...form} className="grid gap-5">
      <input type="hidden" name="id" value={essay?.id ?? ""} />
      <Input
        name="title"
        id="essay-title"
        label="Название"
        placeholder="Например: Common App — личное эссе"
        defaultValue={essay?.title ?? ""}
        maxLength={200}
        readOnly={locked}
        error={errors.title}
      />
      <Textarea
        name="prompt"
        id="essay-prompt"
        label="Тема или вопрос вуза"
        optional
        rows={3}
        maxLength={1500}
        placeholder="Вставь формулировку промпта и лимит слов"
        defaultValue={essay?.prompt ?? ""}
        readOnly={locked}
        error={errors.prompt}
      />
      <div>
        <Textarea
          name="body"
          id="essay-body"
          label="Текст эссе"
          rows={18}
          maxLength={30000}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          readOnly={locked}
          error={errors.body}
          className="font-serif text-[17px] leading-relaxed"
        />
        <p className="mt-2 text-right text-xs text-muted tabular-nums" aria-live="polite">
          {words} {plural(words, ["слово", "слова", "слов"])}
        </p>
      </div>
      {locked ? (
        <p className="rounded-2xl bg-canvas p-4 text-sm leading-relaxed text-muted">
          Эссе у наставника. Пока идёт разбор, текст закрыт для правок — после ответа можно будет исправить и отправить
          снова.
        </p>
      ) : (
        <div className="flex flex-wrap items-center gap-3">
          <Button
            type="submit"
            name="intent"
            value="submit"
            disabled={pending}
            iconLeft={pending ? spinner : <Send className="size-4" aria-hidden="true" />}
          >
            {essay?.status === "reviewed" ? "Отправить новую версию" : "Отправить на разбор"}
          </Button>
          <Button type="submit" name="intent" value="save" variant="secondary" disabled={pending}>
            Сохранить черновик
          </Button>
          <ActionStatus state={state} pending={pending} />
        </div>
      )}
    </form>
  );
}

export function DeleteEssayButton({ id }: { id: string }) {
  const { state, pending, form } = useFormAction(deleteEssay);
  return (
    <form
      {...form}
      onSubmit={(e) => {
        if (!window.confirm("Удалить это эссе? Текст и разбор пропадут.")) return e.preventDefault();
        form.onSubmit(e);
      }}
      className="flex items-center gap-3"
    >
      <input type="hidden" name="id" value={id} />
      <Button type="submit" variant="ghost" size="sm" disabled={pending} iconLeft={<Trash2 className="size-4" aria-hidden="true" />}>
        Удалить
      </Button>
      <ActionStatus state={state} pending={pending} />
    </form>
  );
}

// ---------------------------------------------------------------------------
// Дедлайны
// ---------------------------------------------------------------------------

const roundOptions = ROUNDS.map((r) => ({ value: r, label: ROUND_LABELS[r] }));
const statusOptions = DEADLINE_STATUSES.map((s) => ({ value: s, label: DEADLINE_STATUS_LABELS[s] }));

export function DeadlineForm({ university = "" }: { university?: string }) {
  const { state, pending, errors, form } = useFormAction(addDeadline, { resetOnOk: true });
  return (
    <form {...form} className="grid gap-4">
      <Input
        name="university"
        id="dl-university"
        label="Вуз или стипендия"
        placeholder="Например: NYU Abu Dhabi"
        maxLength={150}
        defaultValue={university}
        error={errors.university}
      />
      <Input name="program" id="dl-program" label="Программа" optional placeholder="Computer Science" maxLength={150} error={errors.program} />
      <Select name="round" id="dl-round" label="Тип дедлайна" options={roundOptions} defaultValue="RD" error={errors.round} />
      <Input name="dueOn" id="dl-due" label="Дата" type="date" min="2024-01-01" max="2035-12-31" error={errors.dueOn} />
      <Input
        name="note"
        id="dl-note"
        label="Заметка"
        optional
        placeholder="Что нужно: эссе, рекомендации, CSS Profile…"
        maxLength={1000}
        error={errors.note}
      />
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={pending} iconLeft={pending ? spinner : undefined}>
          Добавить дедлайн
        </Button>
        <ActionStatus state={state} pending={pending} />
      </div>
    </form>
  );
}

/** Кнопка «В мои дедлайны» у события календаря. */
export function AddCalendarButton({ eventId, label }: { eventId: string; label: string }) {
  const { state, pending, form } = useFormAction(addCalendarDeadline);
  const done = state.status === "ok";
  return (
    <form {...form} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="eventId" value={eventId} />
      <Button
        type="submit"
        size="sm"
        variant="secondary"
        disabled={pending || done}
        aria-label={`Добавить в мои дедлайны: ${label}`}
        iconLeft={pending ? spinner : done ? <Check className="size-4" aria-hidden="true" /> : <Plus className="size-4" aria-hidden="true" />}
      >
        {done ? "Добавлено" : "В мои дедлайны"}
      </Button>
      {state.status === "error" && <ActionStatus state={state} />}
    </form>
  );
}

export function DeadlineStatusForm({ id, status, label }: { id: string; status: DeadlineStatus; label: string }) {
  const { state, pending, form } = useFormAction(setDeadlineStatus);
  return (
    <form {...form} className="flex items-center gap-2">
      <input type="hidden" name="id" value={id} />
      <label htmlFor={`dl-status-${id}`} className="sr-only">
        Статус: {label}
      </label>
      <select
        id={`dl-status-${id}`}
        name="status"
        defaultValue={status}
        disabled={pending}
        onChange={(e) => e.currentTarget.form?.requestSubmit()}
        className="h-9 rounded-full border border-line-strong bg-surface px-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        {statusOptions.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {state.status === "error" && <ActionStatus state={state} />}
    </form>
  );
}

export function DeleteDeadlineButton({ id, label }: { id: string; label: string }) {
  const { pending, form } = useFormAction(deleteDeadline);
  return (
    <form {...form}>
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        disabled={pending}
        aria-label={`Удалить: ${label}`}
        className="inline-flex size-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-ink/5 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:opacity-50"
      >
        {pending ? spinner : <Trash2 className="size-4" aria-hidden="true" />}
      </button>
    </form>
  );
}

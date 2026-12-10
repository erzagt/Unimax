"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, Loader2 } from "lucide-react";
import { Button, Select, Textarea } from "@/components/ui";
import { ActionStatus } from "@/components/admin/ActionForm";
import { useFormAction } from "@/components/cabinet/useFormAction";
import { createReport, revokeReport, saveReportComment } from "@/app/admin/school/reports/actions";

const spinner = <Loader2 className="size-4 animate-spin" aria-hidden="true" />;

const STAGE_OPTIONS = [
  { value: "start", label: "Начало курса" },
  { value: "middle", label: "Середина курса" },
  { value: "end", label: "Конец курса" },
  { value: "other", label: "Промежуточный отчёт" },
];

export function CreateReportForm({ studentId, defaultStage }: { studentId: string; defaultStage: string }) {
  const { state, pending, errors, form } = useFormAction(createReport, { resetOnOk: true });
  return (
    <form {...form} className="grid gap-4">
      <input type="hidden" name="studentId" value={studentId} />
      <Select name="stage" id="report-stage" label="Этап" options={STAGE_OPTIONS} defaultValue={defaultStage} error={errors.stage} />
      <Textarea
        name="comment"
        id="report-comment"
        label="Комментарий наставника"
        optional
        rows={5}
        maxLength={4000}
        placeholder="Что получается, над чем работаем дальше, чем родители могут помочь"
        hint="Родитель увидит его в начале отчёта. Цифры (пробники, курсы, посещаемость) отчёт соберёт сам."
        error={errors.comment}
      />
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={pending} iconLeft={pending ? spinner : undefined}>
          Создать отчёт
        </Button>
        <ActionStatus state={state} pending={pending} />
      </div>
    </form>
  );
}

export function CopyReportLink({ path }: { path: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${path}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Скопируйте ссылку", `${window.location.origin}${path}`);
    }
  }
  return (
    <div className="flex flex-wrap gap-2">
      <Button type="button" size="sm" onClick={copy} iconLeft={copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}>
        {copied ? "Скопировано" : "Скопировать ссылку"}
      </Button>
      <Button href={path} target="_blank" rel="noopener noreferrer" variant="secondary" size="sm" iconLeft={<ExternalLink className="size-4" aria-hidden="true" />}>
        Открыть
      </Button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Ссылка скопирована" : ""}
      </span>
    </div>
  );
}

export function ReportCommentForm({ id, comment }: { id: string; comment: string | null }) {
  const { state, pending, errors, form } = useFormAction(saveReportComment);
  return (
    <form {...form} className="grid gap-3">
      <input type="hidden" name="id" value={id} />
      <Textarea name="comment" id={`rc-${id}`} label="Комментарий наставника" optional rows={4} maxLength={4000} defaultValue={comment ?? ""} error={errors.comment} />
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" variant="secondary" size="sm" disabled={pending} iconLeft={pending ? spinner : undefined}>
          Сохранить комментарий
        </Button>
        <ActionStatus state={state} pending={pending} />
      </div>
    </form>
  );
}

export function RevokeReportForm({ id }: { id: string }) {
  const { state, pending, form } = useFormAction(revokeReport);
  return (
    <form
      {...form}
      onSubmit={(e) => {
        if (!window.confirm("Отозвать ссылку? Родитель больше не сможет открыть этот отчёт.")) {
          e.preventDefault();
          return;
        }
        form.onSubmit(e);
      }}
      className="flex flex-wrap items-center gap-3"
    >
      <input type="hidden" name="id" value={id} />
      <Button type="submit" variant="ghost" size="sm" disabled={pending} className="text-danger">
        Отозвать ссылку
      </Button>
      <ActionStatus state={state} pending={pending} />
    </form>
  );
}

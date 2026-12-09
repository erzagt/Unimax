"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Check, MessageSquareText, PenLine } from "lucide-react";
import { Badge, Button, Card, IconTile, Textarea } from "@/components/ui";
import { RichText } from "@/components/sat/RichText";
import { FileAttach } from "@/components/files/FileAttach";
import type { SharedFile } from "@/lib/files";
import { submitCourseWork } from "@/app/dashboard/course/actions";
import { formatDateTime, wordCount } from "@/lib/cabinet/shared";
import { CHECK_LABELS, type CheckMark, type CourseTask } from "@/lib/course/types";
import { cn, plural } from "@/lib/utils";

export type InitialWork = {
  body: string;
  checklist: Record<string, CheckMark>;
  status: "submitted" | "reviewed";
  feedback: string | null;
  submitted_at: string;
  reviewed_at: string | null;
  files: SharedFile[];
};

const MARKS: CheckMark[] = ["no", "partly", "yes"];
const draftKey = (stepId: string) => `unimax:course-draft:${stepId}`;
const filesKey = (files: SharedFile[]) => files.map((f) => f.path).join("|");

/** Письменное задание шага: текст, чеклист самопроверки, отправка наставнику и его отклик. */
export function CourseTaskForm({
  stepId,
  task,
  initial,
  userId,
}: {
  stepId: string;
  task: CourseTask;
  initial: InitialWork | null;
  userId: string;
}) {
  const [body, setBody] = useState(initial?.body ?? "");
  const [files, setFiles] = useState<SharedFile[]>(initial?.files ?? []);
  const [savedFiles, setSavedFiles] = useState(() => filesKey(initial?.files ?? []));
  const [checks, setChecks] = useState<Record<string, CheckMark>>(initial?.checklist ?? {});
  const [sentAt, setSentAt] = useState<string | null>(initial?.submitted_at ?? null);
  const [savedBody, setSavedBody] = useState(initial?.body ?? "");
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const router = useRouter();

  // Черновик, который ещё не отправлен, живёт в браузере ученика
  useEffect(() => {
    if (initial) return;
    try {
      const draft = localStorage.getItem(draftKey(stepId));
      // Черновик из localStorage есть только в браузере, поэтому читаем его после гидратации
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (draft) setBody(draft);
    } catch {
      /* хранилище недоступно — просто без черновика */
    }
  }, [initial, stepId]);

  useEffect(() => {
    try {
      if (body && body !== savedBody) localStorage.setItem(draftKey(stepId), body);
    } catch {
      /* хранилище недоступно */
    }
  }, [body, savedBody, stepId]);

  const words = wordCount(body);
  const changed =
    body.trim() !== savedBody.trim() ||
    filesKey(files) !== savedFiles ||
    JSON.stringify(checks) !== JSON.stringify(initial?.checklist ?? {});
  const target =
    task.minWords && task.maxWords
      ? `ориентир ${task.minWords}–${task.maxWords}`
      : task.maxWords
        ? `не больше ${task.maxWords}`
        : task.minWords
          ? `от ${task.minWords}`
          : null;

  function submit() {
    setError(null);
    start(async () => {
      const res = await submitCourseWork({
        stepId,
        body,
        checklist: checks,
        files: files.map(({ path, name, size, type }) => ({ path, name, size, type })),
      });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      setSentAt(res.submittedAt);
      setSavedBody(body);
      setSavedFiles(filesKey(files));
      // Шаг мог стать пройденным — обновим статусы и кнопку следующего шага
      router.refresh();
      try {
        localStorage.removeItem(draftKey(stepId));
      } catch {
        /* хранилище недоступно */
      }
    });
  }

  return (
    <Card padding="md">
      <div className="flex flex-wrap items-center gap-3">
        <IconTile tone="essay" size="sm">
          <PenLine />
        </IconTile>
        <p className="font-medium text-ink">{task.title}</p>
        {sentAt && (
          <Badge tone={initial?.status === "reviewed" && !changed ? "ielts" : "neutral"}>
            {initial?.status === "reviewed" && !changed ? "Есть отклик" : "Отправлено"}
          </Badge>
        )}
      </div>
      <ol className="mt-4 space-y-2">
        {task.items.map((item, i) => (
          <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-ink">
            <span aria-hidden="true" className="w-5 shrink-0 font-semibold text-muted tabular-nums">
              {i + 1}.
            </span>
            <span>
              <RichText text={item} />
            </span>
          </li>
        ))}
      </ol>

      {initial?.feedback && (
        <div className="mt-6 rounded-2xl border border-line-strong bg-canvas p-4">
          <p className="flex items-center gap-2 text-sm font-medium text-ink">
            <MessageSquareText className="size-4" aria-hidden="true" /> Отклик наставника
            {initial.reviewed_at && <span className="font-normal text-muted">· {formatDateTime(initial.reviewed_at)}</span>}
          </p>
          <p className="mt-2 text-[15px] leading-relaxed whitespace-pre-line text-ink">{initial.feedback}</p>
        </div>
      )}

      <div className="mt-6">
        <Textarea
          name={`work-${stepId}`}
          id={`work-${stepId}`}
          label="Твой текст"
          rows={12}
          maxLength={15000}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder={task.placeholder}
          hint={`${words} ${plural(words, ["слово", "слова", "слов"])}${target ? ` · ${target}` : ""}. Пиши сам: текст, написанный ИИ или другим человеком, сдавать нельзя.`}
          className="font-serif text-[17px] leading-relaxed"
        />
      </div>

      <div className="mt-5 grid gap-2">
        <p className="text-sm font-medium text-ink">
          Файлы <span className="font-normal text-muted">— если писал в Word или от руки</span>
        </p>
        <FileAttach userId={userId} files={files} onChange={setFiles} disabled={pending} />
      </div>

      {task.checklist && task.checklist.length > 0 && (
        <div className="mt-6">
          <p className="text-sm font-medium text-ink">Самопроверка перед отправкой</p>
          <ul className="mt-3 space-y-3">
            {task.checklist.map((q, i) => (
              <li key={i}>
                <fieldset className="rounded-2xl border border-line-strong p-3 sm:p-4">
                  <legend className="sr-only">{q}</legend>
                  <p aria-hidden="true" className="text-[15px] leading-relaxed text-ink">
                    <RichText text={q} />
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {MARKS.map((m) => {
                      const on = checks[String(i)] === m;
                      return (
                        <label
                          key={m}
                          className={cn(
                            "cursor-pointer rounded-full border px-3 py-1 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink",
                            on ? "border-ink bg-ink text-canvas" : "border-line-strong text-ink hover:border-ink",
                          )}
                        >
                          <input
                            type="radio"
                            name={`check-${stepId}-${i}`}
                            value={m}
                            checked={on}
                            onChange={() => setChecks((c) => ({ ...c, [String(i)]: m }))}
                            className="sr-only"
                          />
                          {CHECK_LABELS[m]}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
        <Button
          type="button"
          onClick={submit}
          disabled={pending || (!body.trim() && files.length === 0) || (Boolean(sentAt) && !changed)}
          iconLeft={sentAt && !changed ? <Check className="size-4" aria-hidden="true" /> : undefined}
        >
          {pending ? "Отправляем…" : sentAt ? (changed ? "Отправить новую версию" : "Отправлено") : "Отправить наставнику"}
        </Button>
        <p className="text-sm text-muted" aria-live="polite">
          {sentAt && !changed
            ? `Отправлено ${formatDateTime(sentAt)}. Отклик появится здесь.`
            : "Черновик сохраняется в этом браузере, пока ты не отправишь."}
        </p>
      </div>
      {error && (
        <p role="alert" className="mt-3 text-sm font-medium text-ink">
          {error}
        </p>
      )}
    </Card>
  );
}

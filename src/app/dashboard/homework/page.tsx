import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Badge, Card } from "@/components/ui";
import { CabinetFrame, Empty, PageTitle } from "@/components/cabinet/CabinetFrame";
import type { Session } from "@/lib/auth";
import {
  ASSIGNMENT_COLUMNS,
  formatDateTime,
  HOMEWORK_STATE_TONES,
  homeworkState,
  SUBMISSION_STATUS_LABELS,
  TRACK_LABELS,
  type Assignment,
  type Submission,
  nowMs,
} from "@/lib/cabinet/shared";

export const metadata: Metadata = {
  title: "Домашние задания — кабинет UniMax",
  robots: { index: false, follow: false },
};

export default function HomeworkPage() {
  return (
    <CabinetFrame
      active="homework"
      next="/dashboard/homework"
      needsCabinet
      lockedTitle="Домашние задания"
      render={(s) => <Homework session={s} />}
    />
  );
}

async function Homework({ session }: { session: Session }) {
  const [{ data: a }, { data: s }] = await Promise.all([
    session.supabase.from("assignments").select(ASSIGNMENT_COLUMNS).order("due_at", { ascending: true, nullsFirst: false }).limit(300),
    session.supabase.from("submissions").select("assignment_id, status").eq("student_id", session.user.id),
  ]);
  const assignments = (a ?? []) as Assignment[];
  const subs = new Map(((s ?? []) as Pick<Submission, "assignment_id" | "status">[]).map((x) => [x.assignment_id, x]));
  const now = nowMs();
  const rows = assignments.map((x) => ({ ...x, state: homeworkState(x, subs.get(x.id), now) }));
  const open = rows.filter((r) => r.state === "todo" || r.state === "overdue");
  const done = rows.filter((r) => r.state === "submitted" || r.state === "reviewed").reverse();

  return (
    <>
      <PageTitle
        title="Домашние"
        italic="задания."
        text="Сдавай ответ текстом или ссылкой на файл. Наставник проверит и оставит отзыв — он появится в задании."
      />
      <div className="mt-8 space-y-8">
        <section aria-labelledby="hw-open">
          <h2 id="hw-open" className="mb-3 text-sm font-medium text-muted">
            К сдаче · {open.length}
          </h2>
          {open.length === 0 ? (
            <Empty>{assignments.length === 0 ? "Заданий пока нет." : "Всё сдано. Отличная работа!"}</Empty>
          ) : (
            <List rows={open} />
          )}
        </section>
        {done.length > 0 && (
          <section aria-labelledby="hw-done">
            <h2 id="hw-done" className="mb-3 text-sm font-medium text-muted">
              Сданные · {done.length}
            </h2>
            <List rows={done} />
          </section>
        )}
      </div>
    </>
  );
}

function List({ rows }: { rows: (Assignment & { state: ReturnType<typeof homeworkState> })[] }) {
  return (
    <ul className="grid gap-3">
      {rows.map((r) => (
        <li key={r.id}>
          <Link
            href={`/dashboard/homework/${r.id}`}
            className="group block rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            <Card padding="sm" className="flex items-center gap-4 transition-colors group-hover:border-ink/30">
              <div className="min-w-0 flex-1">
                <p className="text-xs text-muted">
                  {TRACK_LABELS[r.track]}
                  {r.mock_id && " · тест"}
                  {r.due_at && <> · сдать до {formatDateTime(r.due_at)}</>}
                </p>
                <p className="mt-1 text-[16px] font-medium text-ink">{r.title}</p>
                <Badge tone={HOMEWORK_STATE_TONES[r.state]} className="mt-2">
                  {SUBMISSION_STATUS_LABELS[r.state]}
                </Badge>
              </div>
              <ChevronRight aria-hidden="true" className="size-5 shrink-0 text-muted" />
            </Card>
          </Link>
        </li>
      ))}
    </ul>
  );
}

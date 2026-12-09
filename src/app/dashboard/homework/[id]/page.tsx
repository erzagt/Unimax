import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, ClipboardCheck, MessageSquareText, Play } from "lucide-react";
import { Badge, Button, Card, Heading } from "@/components/ui";
import { CabinetFrame } from "@/components/cabinet/CabinetFrame";
import { Linkify } from "@/components/cabinet/Linkify";
import { HomeworkForm } from "@/components/cabinet/StudentForms";
import type { Session } from "@/lib/auth";
import {
  ASSIGNMENT_COLUMNS,
  formatDateTime,
  HOMEWORK_STATE_TONES,
  homeworkState,
  SUBMISSION_COLUMNS,
  SUBMISSION_STATUS_LABELS,
  TRACK_LABELS,
  TRACK_TONES,
  type Assignment,
  type Submission,
} from "@/lib/cabinet/shared";
import { signFiles } from "@/lib/files-server";
import { MOCK_MODE_LABELS } from "@/lib/sat/bank-shared";

export const metadata: Metadata = {
  title: "Задание — кабинет UniMax",
  robots: { index: false, follow: false },
};

export default function HomeworkItemPage({ params }: PageProps<"/dashboard/homework/[id]">) {
  return (
    <CabinetFrame
      active="homework"
      next="/dashboard/homework"
      needsCabinet
      lockedTitle="Домашние задания"
      render={async (s) => <Item session={s} id={(await params).id} />}
    />
  );
}

async function Item({ session, id }: { session: Session; id: string }) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const [{ data: a }, { data: s }] = await Promise.all([
    session.supabase.from("assignments").select(ASSIGNMENT_COLUMNS).eq("id", id).maybeSingle<Assignment>(),
    session.supabase
      .from("submissions")
      .select(SUBMISSION_COLUMNS)
      .eq("assignment_id", id)
      .eq("student_id", session.user.id)
      .maybeSingle<Submission>(),
  ]);
  if (!a) notFound();
  const state = homeworkState(a, s);
  const files = await signFiles(s?.files);

  return (
    <div className="max-w-[760px]">
      <Link href="/dashboard/homework" className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
        <ArrowLeft aria-hidden="true" className="size-4" /> Все задания
      </Link>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Badge tone={TRACK_TONES[a.track]}>{TRACK_LABELS[a.track]}</Badge>
        <Badge tone={HOMEWORK_STATE_TONES[state]}>{SUBMISSION_STATUS_LABELS[state]}</Badge>
      </div>
      <Heading as="h1" title={a.title} className="mt-4 text-4xl leading-tight sm:text-5xl" />
      {a.due_at && <p className="mt-2 text-sm text-muted">Сдать до {formatDateTime(a.due_at)} (время Казахстана)</p>}

      {a.body && (
        <Card padding="md" className="mt-6">
          <Linkify text={a.body} className="text-[15px] leading-relaxed whitespace-pre-line text-ink" />
        </Card>
      )}

      {s?.feedback && (
        <Card tone="dark" padding="md" className="mt-6">
          <p className="flex items-center gap-2 text-sm text-canvas/70">
            <MessageSquareText aria-hidden="true" className="size-4" />
            {s.status === "reviewed" ? "Отзыв наставника" : "Отзыв на прошлую версию"}
            {s.reviewed_at && <> · {formatDateTime(s.reviewed_at)}</>}
          </p>
          <Linkify text={s.feedback} className="mt-3 text-[15px] leading-relaxed whitespace-pre-line [&_a]:text-canvas" />
        </Card>
      )}

      {a.mock_id ? (
        <MockHomework session={session} assignment={a} submission={s} />
      ) : (
      <Card padding="md" className="mt-6">
        <h2 className="font-serif text-2xl font-medium text-ink">{s ? "Твой ответ" : "Сдать задание"}</h2>
        {s && (
          <p className="mt-1 text-sm text-muted">
            Отправлено {formatDateTime(s.submitted_at)}
            {s.link && (
              <>
                {" · "}
                <a href={s.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-ink underline underline-offset-4">
                  файл <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </a>
              </>
            )}
          </p>
        )}
        <div className="mt-5">
          <HomeworkForm
            assignmentId={a.id}
            answer={s?.answer ?? ""}
            link={s?.link ?? ""}
            userId={session.user.id}
            files={files}
            label={!s ? "Сдать задание" : s.status === "reviewed" ? "Отправить исправление" : "Обновить ответ"}
          />
        </div>
      </Card>
      )}
    </div>
  );
}

/** Задание-тест: кнопка «Начать тест» или результат попытки. */
async function MockHomework({ session, assignment: a, submission: s }: { session: Session; assignment: Assignment; submission: Submission | null }) {
  if (s) {
    return (
      <Card padding="md" className="mt-6">
        <p className="flex items-center gap-2 text-sm text-muted">
          <ClipboardCheck aria-hidden="true" className="size-4" />
          Тест сдан {formatDateTime(s.submitted_at)}
        </p>
        <p className="mt-3 text-[16px] leading-relaxed text-ink">{s.answer}</p>
        {s.attempt_id && (
          <Button href={`/dashboard/tests/${s.attempt_id}`} className="mt-5" icon={<ArrowRight aria-hidden="true" className="size-4" />}>
            Результат и разбор
          </Button>
        )}
      </Card>
    );
  }
  const { data: mock } = await session.supabase
    .from("mocks")
    .select("id, title")
    .eq("id", a.mock_id ?? "")
    .maybeSingle<{ id: string; title: string }>();
  return (
    <Card padding="md" className="mt-6">
      <h2 className="font-serif text-2xl font-medium text-ink">Тест</h2>
      {mock ? (
        <>
          <p className="mt-2 text-[15px] text-muted">
            {mock.title} · {MOCK_MODE_LABELS[a.mock_mode ?? "full"]}. Сдать можно один раз — результат сразу появится здесь и у
            наставника.
          </p>
          <Button
            href={`/dashboard/tests/mock/${mock.id}?hw=${a.id}`}
            size="lg"
            className="mt-5 w-full sm:w-auto"
            iconLeft={<Play aria-hidden="true" className="size-4" />}
          >
            Начать тест
          </Button>
        </>
      ) : (
        <p className="mt-2 text-[15px] text-muted">Тест сейчас недоступен — напиши наставнику.</p>
      )}
    </Card>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Badge, Button, Card, Container, Heading } from "@/components/ui";
import { ActionForm } from "@/components/admin/ActionForm";
import { AdminFrame, type AdminAuth } from "@/components/admin/AdminFrame";
import { AssignmentForm, ReviewForm } from "@/components/admin/SchoolForms";
import { Linkify } from "@/components/cabinet/Linkify";
import { profileNames } from "@/lib/cabinet/admin-queries";
import { groupContext, groupLabel, scopeHas, visibleStudentIds } from "@/lib/cabinet/groups";
import { StudentName } from "@/components/admin/SchoolNav";
import {
  ASSIGNMENT_COLUMNS,
  ASSIGNMENT_GROUP_COLUMNS,
  formatDateTime,
  SUBMISSION_COLUMNS,
  SUBMISSION_STATUS_LABELS,
  type Assignment,
  type Submission,
} from "@/lib/cabinet/shared";
import { signFiles } from "@/lib/files-server";
import { AttachedFiles } from "@/components/files/AttachedFiles";
import { publishedMocks } from "@/lib/sat/bank";
import { MOCK_MODE_LABELS } from "@/lib/sat/bank-shared";
import type { Summary } from "@/lib/sat/score";
import { SECTION_TITLES } from "@/lib/sat/types";
import { createAdminClient } from "@/lib/supabase/admin";
import { deleteAssignment } from "../../actions";

type AttemptRow = {
  id: string;
  score_low: number;
  score_high: number;
  duration_sec: number | null;
  details: { sections?: Summary["sections"] } | null;
};

/** Результаты теста по сдачам (service role: доступ к сдачам уже проверен RLS выше). */
async function attemptsOf(submissions: Submission[]) {
  const ids = submissions.map((s) => s.attempt_id).filter((x): x is string => Boolean(x));
  if (ids.length === 0) return new Map<string, AttemptRow>();
  const { data } = await createAdminClient()
    .from("sat_attempts")
    .select("id, score_low, score_high, duration_sec, details")
    .in("id", ids);
  return new Map(((data ?? []) as AttemptRow[]).map((a) => [a.id, a]));
}

export const metadata: Metadata = {
  title: "Задание — админка UniMax",
  robots: { index: false, follow: false },
};

export default function SchoolAssignmentPage({ params }: PageProps<"/admin/school/homework/[id]">) {
  return (
    <AdminFrame
      allowTeacher
      active="school"
      next="/admin/school/homework"
      render={async (auth) => <AssignmentView auth={auth} id={(await params).id} />}
    />
  );
}

async function AssignmentView({ auth, id }: { auth: AdminAuth; id: string }) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const ctx = await groupContext(auth);
  const [{ data: a }, { data: subs }] = await Promise.all([
    auth.supabase
      .from("assignments")
      .select(ctx.groups ? ASSIGNMENT_GROUP_COLUMNS : ASSIGNMENT_COLUMNS)
      .eq("id", id)
      .maybeSingle<Assignment>(),
    auth.supabase.from("submissions").select(SUBMISSION_COLUMNS).eq("assignment_id", id).order("submitted_at"),
  ]);
  if (!a || !auth.tracks.includes(a.track)) notFound();
  if (ctx.groups && !scopeHas(ctx.scope, a.group_id ?? null)) notFound();
  // Должны сдать — ученики группы задания (без миграции групп — все видимые)
  const studentIds = await visibleStudentIds(auth, ctx.groups ? (a.group_id ?? null) : undefined);
  const submissions = ((subs ?? []) as Submission[]).sort((x, y) => (x.status === y.status ? 0 : x.status === "submitted" ? -1 : 1));
  const names = await profileNames( [
    ...submissions.map((s) => s.student_id),
    ...studentIds,
  ]);
  const done = new Set(submissions.map((s) => s.student_id));
  // Доступ к сдачам уже проверен RLS-запросом выше
  const signed = new Map(await Promise.all(submissions.map(async (s) => [s.id, await signFiles(s.files)] as const)));
  const [attempts, mocks, mockTitle] = await Promise.all([
    a.mock_id ? attemptsOf(submissions) : Promise.resolve(new Map<string, AttemptRow>()),
    auth.tracks.includes("sat") ? publishedMocks() : Promise.resolve([]),
    a.mock_id
      ? auth.supabase
          .from("mocks")
          .select("title")
          .eq("id", a.mock_id)
          .maybeSingle<{ title: string }>()
          .then((r) => r.data?.title ?? null)
      : Promise.resolve(null),
  ]);
  const results = submissions
    .flatMap((s) => {
      const at = s.attempt_id ? attempts.get(s.attempt_id) : undefined;
      return at ? [{ s, at }] : [];
    })
    .sort((x, y) => y.at.score_low - x.at.score_low);
  const missing = studentIds.filter((sid) => !done.has(sid));

  return (
    <Container className="max-w-[920px] py-8 sm:py-10">
      <Link href="/admin/school/homework" className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
        <ArrowLeft aria-hidden="true" className="size-4" /> Все задания
      </Link>
      <Heading as="h1" title={a.title} className="mt-4 text-4xl sm:text-5xl" />
      {ctx.groups && ctx.groups.length > 0 && (
        <p className="mt-2 text-sm text-muted">
          Группа: {groupLabel(ctx.groups, a.group_id)} · учеников {studentIds.length}
        </p>
      )}
      {a.mock_id && (
        <p className="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted">
          <Badge tone="sat">Тест</Badge>
          {mockTitle ?? "Пробник удалён или снят с публикации"} · {MOCK_MODE_LABELS[a.mock_mode ?? "full"]}
          {a.due_at && <> · срок {formatDateTime(a.due_at)}</>}
        </p>
      )}

      {results.length > 0 && (
        <section aria-labelledby="results-title" className="mt-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <h2 id="results-title" className="text-sm font-medium text-muted">
              Результаты теста · {results.length}. Нажмите на имя — подробный отчёт
            </h2>
            {a.mock_id && (
              <Button
                href={`/admin/school/tests/${a.mock_id}?hw=${a.id}`}
                size="sm"
                icon={<ArrowRight aria-hidden="true" className="size-4" />}
              >
                Разбор группы
              </Button>
            )}
          </div>
          <Card padding="sm" className="overflow-x-auto p-0 sm:p-0">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="border-b border-line text-xs text-muted">
                <tr>
                  <th scope="col" className="px-4 py-3 font-medium">Ученик</th>
                  {(results[0].at.details?.sections ?? []).map((sec) => (
                    <th key={sec.section} scope="col" className="px-4 py-3 font-medium">
                      {SECTION_TITLES[sec.section]}
                    </th>
                  ))}
                  <th scope="col" className="px-4 py-3 font-medium">Балл</th>
                  <th scope="col" className="px-4 py-3 font-medium">Время</th>
                </tr>
              </thead>
              <tbody>
                {results.map(({ s, at }) => (
                  <tr key={s.id} className="border-b border-line last:border-0">
                    <th scope="row" className="px-4 py-3 font-medium text-ink">
                      <Link
                        href={`/admin/school/tests/attempt/${at.id}?from=${encodeURIComponent(`/admin/school/homework/${a.id}`)}`}
                        className="underline-offset-4 hover:underline"
                      >
                        {names.get(s.student_id) ?? "Ученик"}
                      </Link>
                    </th>
                    {(at.details?.sections ?? []).map((sec) => (
                      <td key={sec.section} className="px-4 py-3 text-ink tabular-nums">
                        {sec.correct}/{sec.total}
                        {sec.route && (
                          <span className="block text-xs text-muted">модуль 2: {sec.route === "hard" ? "сложный" : "лёгкий"}</span>
                        )}
                      </td>
                    ))}
                    <td className="px-4 py-3 font-semibold text-ink tabular-nums">
                      {at.score_low}–{at.score_high}
                    </td>
                    <td className="px-4 py-3 text-muted tabular-nums">
                      {at.duration_sec != null ? `${Math.max(1, Math.round(at.duration_sec / 60))} мин` : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </section>
      )}

      <h2 className="mt-10 mb-3 text-sm font-medium text-muted">Работы · {submissions.length}</h2>
      {submissions.length === 0 ? (
        <Card padding="md" className="text-sm text-muted">
          Пока никто не сдал.
        </Card>
      ) : (
        <ul className="grid gap-4">
          {submissions.map((s) => (
            <li key={s.id}>
              <Card padding="md">
                <div className="flex flex-wrap items-center gap-2">
                  <StudentName id={s.student_id} name={names.get(s.student_id)} admin={auth.role === "admin"} />
                  <Badge tone={s.status === "reviewed" ? "ielts" : "dark"}>{SUBMISSION_STATUS_LABELS[s.status]}</Badge>
                  <span className="text-xs text-muted">сдано {formatDateTime(s.submitted_at)}</span>
                </div>
                {s.answer && (
                  <Linkify text={s.answer} className="mt-4 rounded-2xl bg-canvas p-4 text-[15px] leading-relaxed whitespace-pre-line text-ink" />
                )}
                <AttachedFiles files={signed.get(s.id) ?? []} className="mt-4" />
                {s.link && (
                  <a
                    href={s.link}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="mt-3 inline-flex items-center gap-1 text-sm break-all text-ink underline underline-offset-4"
                  >
                    {s.link} <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />
                  </a>
                )}
                <div className="mt-5">
                  <ReviewForm id={s.id} kind="submission" feedback={s.feedback} />
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}

      {missing.length > 0 && (
        <p className="mt-4 text-sm text-muted">
          Не сдали: {missing.map((sid) => names.get(sid) ?? "ученик").join(", ")}
        </p>
      )}

      <details className="mt-10 rounded-card border border-line/70 bg-surface shadow-soft">
        <summary className="cursor-pointer list-none p-5 font-medium text-ink [&::-webkit-details-marker]:hidden">
          Изменить задание
        </summary>
        <div className="space-y-5 border-t border-line p-5">
          <AssignmentForm assignment={a} tracks={auth.tracks} mocks={mocks} groups={ctx.options} />
          <ActionForm
            action={deleteAssignment}
            fields={{ id: a.id }}
            label="Удалить задание"
            variant="danger"
            confirmText={`Удалить задание «${a.title}» вместе со всеми сданными работами?`}
          />
        </div>
      </details>
    </Container>
  );
}

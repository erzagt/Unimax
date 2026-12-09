import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Badge, Card, Container, Heading } from "@/components/ui";
import { AdminFrame, type AdminAuth } from "@/components/admin/AdminFrame";
import { ReviewForm } from "@/components/admin/SchoolForms";
import { StudentName } from "@/components/admin/SchoolNav";
import { RichText } from "@/components/sat/RichText";
import { profileNames } from "@/lib/cabinet/admin-queries";
import { AttachedFiles } from "@/components/files/AttachedFiles";
import { signFiles } from "@/lib/files-server";
import { formatDateTime, wordCount } from "@/lib/cabinet/shared";
import { getStep } from "@/lib/course";
import { CHECK_LABELS, WORK_COLUMNS, type CourseWork } from "@/lib/course/types";

export const metadata: Metadata = {
  title: "Задание курса — админка UniMax",
  robots: { index: false, follow: false },
};

export default function CourseWorkPage({ params }: PageProps<"/admin/school/course/work/[id]">) {
  return (
    <AdminFrame
      allowTeacher
      active="school"
      next="/admin/school/course"
      render={async (auth) => <WorkReview auth={auth} id={(await params).id} />}
    />
  );
}

async function WorkReview({ auth, id }: { auth: AdminAuth; id: string }) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  // RLS: наставник видит только работы своих направлений
  const { data: w } = await auth.supabase.from("course_work").select(WORK_COLUMNS).eq("id", id).maybeSingle<CourseWork>();
  if (!w || !auth.tracks.includes(w.track as never)) notFound();
  const step = getStep(w.step_id);
  const [names, files] = await Promise.all([profileNames([w.user_id]), signFiles(w.files)]);
  const back = step ? `/admin/school/course?course=${step.course}` : "/admin/school/course";

  return (
    <Container className="max-w-[860px] py-8 sm:py-10">
      <Link href={back} className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
        <ArrowLeft aria-hidden="true" className="size-4" /> Курс
      </Link>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Badge tone={w.status === "reviewed" ? "ielts" : "ec"}>{w.status === "reviewed" ? "Отклик дан" : "Ждёт отклика"}</Badge>
        <StudentName id={w.user_id} name={names.get(w.user_id)} admin={auth.role === "admin"} />
        <span className="text-xs text-muted">отправлено {formatDateTime(w.submitted_at)}</span>
      </div>
      <Heading as="h1" title={step?.task?.title ?? "Задание"} className="mt-3 text-3xl sm:text-4xl" />
      {step && (
        <p className="mt-2 text-sm text-muted">
          Шаг {step.n} · {step.title} · {step.lesson}
        </p>
      )}

      {step?.task && (
        <Card padding="md" className="mt-6">
          <p className="text-xs font-semibold tracking-wide text-muted uppercase">Что нужно было сделать</p>
          <ol className="mt-3 space-y-2">
            {step.task.items.map((item, i) => (
              <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-ink">
                <span className="w-5 shrink-0 font-semibold text-muted tabular-nums">{i + 1}.</span>
                <span>
                  <RichText text={item} />
                </span>
              </li>
            ))}
          </ol>
        </Card>
      )}

      {files.length > 0 && (
        <Card padding="md" className="mt-6">
          <p className="mb-3 text-xs font-semibold tracking-wide text-muted uppercase">Файлы ученика</p>
          <AttachedFiles files={files} />
        </Card>
      )}

      {w.body && (
        <Card padding="lg" className="mt-6">
          <p className="mb-4 text-xs text-muted">{wordCount(w.body)} слов</p>
          <div className="font-serif text-[18px] leading-relaxed whitespace-pre-line text-ink">{w.body}</div>
        </Card>
      )}

      {step?.task?.checklist && Object.keys(w.checklist ?? {}).length > 0 && (
        <Card padding="md" className="mt-6">
          <p className="text-xs font-semibold tracking-wide text-muted uppercase">Самопроверка ученика</p>
          <ul className="mt-3 space-y-2">
            {step.task.checklist.map((q, i) => {
              const mark = w.checklist[String(i)];
              return (
                <li key={i} className="flex items-start justify-between gap-4 text-[15px] leading-relaxed text-ink">
                  <span>
                    <RichText text={q} />
                  </span>
                  <span className="shrink-0 text-sm font-medium text-muted">{mark ? CHECK_LABELS[mark] : "—"}</span>
                </li>
              );
            })}
          </ul>
        </Card>
      )}

      <Card padding="md" className="mt-6">
        <ReviewForm id={w.id} kind="course" feedback={w.feedback} />
      </Card>
    </Container>
  );
}

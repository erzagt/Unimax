import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@content/site";
import { Badge, Card, Container, Heading } from "@/components/ui";
import { Logo } from "@/components/layout/Logo";
import { loadReportData, REPORT_STAGE_LABELS, TOKEN_RE, type ReportData, type ReportRow } from "@/lib/cabinet/parent-report";
import { ABSENCE_LIMIT, formatDateOnly, formatDateTime } from "@/lib/cabinet/shared";
import { createAdminClient } from "@/lib/supabase/admin";
import { cn, plural } from "@/lib/utils";

export const metadata: Metadata = {
  title: `Отчёт о прогрессе — ${site.name}`,
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function ReportPage({ params }: PageProps<"/report/[token]">) {
  return (
    <main className="min-h-dvh bg-canvas py-10 sm:py-14">
      <Container className="max-w-[820px]">
        <div className="flex items-center justify-between gap-4">
          <Logo />
          <span className="text-sm text-muted">Отчёт для родителей</span>
        </div>
        <Suspense fallback={<div className="mt-10 h-64 animate-pulse rounded-card bg-line/40 motion-reduce:animate-none" />}>
          <Report params={params} />
        </Suspense>
      </Container>
    </main>
  );
}

async function Report({ params }: { params: PageProps<"/report/[token]">["params"] }) {
  const { token } = await params;
  if (!TOKEN_RE.test(token)) notFound();
  const db = createAdminClient();
  const { data } = await db.from("parent_reports").select("*").eq("token", token).is("revoked_at", null).maybeSingle();
  const report = data as ReportRow | null;
  if (!report) notFound();

  const [d] = await Promise.all([
    loadReportData(report.student_id, report.created_at),
    db.from("parent_reports").update({ views: report.views + 1, last_viewed_at: new Date().toISOString() }).eq("id", report.id),
  ]);
  const firstName = d.name.split(/\s+/)[0];

  return (
    <article className="mt-10">
      <Badge tone="dark">{REPORT_STAGE_LABELS[report.stage]}</Badge>
      <Heading as="h1" title="Прогресс:" italic={d.name} className="mt-4 text-4xl break-words sm:text-5xl" />
      <p className="mt-3 text-sm text-muted">
        Данные на {formatDateOnly(report.created_at.slice(0, 10))} · онлайн-буткэмп {site.name}
      </p>

      {report.comment && (
        <Card padding="md" className="mt-8">
          <h2 className="text-sm font-medium text-muted">Комментарий наставника</h2>
          <p className="mt-3 leading-relaxed whitespace-pre-line text-ink">{report.comment}</p>
        </Card>
      )}

      <section aria-label="Коротко" className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2">
        <Attendance a={d.attendance} />
        <Stat
          label="Домашние задания"
          value={d.homework.assigned ? `${d.homework.submitted} из ${d.homework.assigned}` : "—"}
          note={d.homework.assigned ? `сдано; ${d.homework.reviewed} проверено наставником` : "заданий пока не было"}
        />
        <Stat
          label="Тренировка дня"
          value={d.practice.answered ? String(d.practice.answered) : "—"}
          note={
            d.practice.answered
              ? `${plural(d.practice.answered, ["задача решена", "задачи решено", "задач решено"])}, верно ${d.practice.accuracy}%`
              : "пока не решал задачи"
          }
        />
        <Stat
          label="Активность"
          value={String(d.activeDays30)}
          note={`${plural(d.activeDays30, ["день", "дня", "дней"])} с занятиями в кабинете за последние 30 дней`}
        />
      </section>

      {d.courses.length > 0 && (
        <section className="mt-10">
          <h2 className="font-serif text-2xl text-ink">Курсы в кабинете</h2>
          <p className="mt-1 text-sm text-muted">После каждого урока открывается шаг: конспект, практика и задание.</p>
          <ul className="mt-4 grid gap-3">
            {d.courses.map((c) => (
              <li key={c.title}>
                <Card padding="sm">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-medium text-ink">
                      {c.title} <span className="text-sm font-normal text-muted">· {c.month}</span>
                    </p>
                    <p className="text-sm text-muted tabular-nums">
                      пройдено {c.done} из {c.opened} открытых шагов
                      {c.accuracy !== null && ` · верных ответов ${c.accuracy}%`}
                    </p>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-line" aria-hidden="true">
                    <div className="h-full rounded-full bg-ink" style={{ width: `${c.opened ? Math.round((c.done / c.opened) * 100) : 0}%` }} />
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-10">
        <h2 className="font-serif text-2xl text-ink">Пробники SAT</h2>
        {d.tests.length === 0 ? (
          <p className="mt-2 text-sm text-muted">Пробников пока не было.</p>
        ) : (
          <>
            <p className="mt-1 text-sm text-muted">
              Балл — оценка UniMax по нашим пробникам, а не официальный балл College Board.
            </p>
            <ul className="mt-4 grid gap-2">
              {d.tests.map((t) => (
                <li key={t.date}>
                  <Card padding="sm" className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                    <div className="min-w-0">
                      <p className="font-medium break-words text-ink">{t.title}</p>
                      <p className="text-xs text-muted">{formatDateTime(t.date)}</p>
                    </div>
                    <p className="text-right tabular-nums">
                      <span className="font-serif text-2xl text-ink lining-nums">
                        {t.low === t.high ? t.low : `${t.low}–${t.high}`}
                      </span>
                      <span className="text-sm text-muted"> из {t.max}</span>
                      <span className="block text-xs text-muted">
                        верно {t.correct} из {t.total}
                      </span>
                    </p>
                  </Card>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      {(d.essays.submitted > 0) && (
        <section className="mt-10">
          <h2 className="font-serif text-2xl text-ink">Эссе</h2>
          <p className="mt-2 text-sm text-muted">
            Сдано на разбор: {d.essays.submitted}, разобрано наставником: {d.essays.reviewed}. Эссе {firstName} пишет сам — мы
            даём обратную связь.
          </p>
        </section>
      )}

      <footer className="mt-12 border-t border-line pt-6 text-sm leading-relaxed text-muted">
        <p>
          Вопросы по отчёту — наставнику или в {site.name}: Telegram{" "}
          <a href={site.contacts.telegramHref} className="text-ink underline underline-offset-4">
            {site.contacts.telegramHandle}
          </a>
          , WhatsApp{" "}
          <a href={site.contacts.whatsappHref} className="text-ink underline underline-offset-4">
            {site.contacts.phoneDisplay}
          </a>
          .
        </p>
        <p className="mt-2">Ссылка личная — не публикуйте её. Поступление и баллы мы не гарантируем: отчёт показывает, как идёт работа.</p>
      </footer>
    </article>
  );
}

function Stat({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <Card padding="sm">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-1 font-serif text-3xl text-ink tabular-nums lining-nums">{value}</p>
      <p className="mt-1 text-sm text-muted">{note}</p>
    </Card>
  );
}

function Attendance({ a }: { a: ReportData["attendance"] }) {
  const marked = a.present + a.late + a.absent + a.excused;
  const attended = a.present + a.late;
  return (
    <Card padding="sm" className={cn(a.absent >= ABSENCE_LIMIT && "border-danger/40")}>
      <p className="text-sm text-muted">Посещаемость</p>
      <p className="mt-1 font-serif text-3xl text-ink tabular-nums lining-nums">{marked ? `${attended} из ${marked}` : "—"}</p>
      <p className={cn("mt-1 text-sm", a.absent >= ABSENCE_LIMIT ? "text-danger" : "text-muted")}>
        {marked
          ? `уроков посещено${a.late ? `, опозданий: ${a.late}` : ""}. Пропусков без причины: ${a.absent} из ${ABSENCE_LIMIT} допустимых${a.excused ? `, по уважительной: ${a.excused}` : ""}`
          : "посещаемость ещё не отмечалась"}
      </p>
    </Card>
  );
}

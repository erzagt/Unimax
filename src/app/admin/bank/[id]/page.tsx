import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ClipboardPaste, Eye, EyeOff, Image as ImageIcon, Pencil, Plus, Trash2 } from "lucide-react";
import { Badge, Button, Card, Container, Heading } from "@/components/ui";
import { ActionForm } from "@/components/admin/ActionForm";
import { AdminFrame, type AdminAuth } from "@/components/admin/AdminFrame";
import { MockForm, QuestionMove } from "@/components/admin/BankForms";
import { deleteMock, setMockPractice, setMockPublished } from "@/app/admin/bank/actions";
import {
  BANK_QUESTION_COLUMNS,
  DIFFICULTY_LABELS,
  MOCK_COLUMNS,
  publishProblem,
  SECTION_LIMITS,
  type BankQuestion,
  type Mock,
} from "@/lib/sat/bank-shared";
import { DOMAIN_LABELS, SECTION_TITLES, SKILL_LABELS, type SectionId } from "@/lib/sat/types";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Пробник — банк вопросов UniMax",
  robots: { index: false, follow: false },
};

export default function MockPage({ params }: PageProps<"/admin/bank/[id]">) {
  return (
    <AdminFrame active="bank" next="/admin/bank" render={async (auth) => <MockView auth={auth} id={(await params).id} />} />
  );
}

/** Текст без разметки — для короткого превью в списке. */
function plain(text: string) {
  return text
    .replace(/<frac>(.*?)\|(.*?)<\/frac>/g, "$1/$2")
    .replace(/<\/?(u|i|sup)>/g, "")
    .replace(/_{4,}/g, "___")
    .replace(/\s+/g, " ")
    .trim();
}

async function MockView({ auth, id }: { auth: AdminAuth; id: string }) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const [{ data: mock }, { data: rows }, { count: assigned }] = await Promise.all([
    auth.supabase.from("mocks").select(MOCK_COLUMNS).eq("id", id).maybeSingle<Mock>(),
    auth.supabase.from("mock_questions").select(BANK_QUESTION_COLUMNS).eq("mock_id", id).order("position").order("created_at"),
    auth.supabase.from("assignments").select("id", { count: "exact", head: true }).eq("mock_id", id),
  ]);
  if (!mock) notFound();
  const questions = (rows ?? []) as BankQuestion[];
  const bySection = (s: SectionId) => questions.filter((q) => q.section === s);
  const counts = { rw: bySection("rw").length, math: bySection("math").length };
  const problem = publishProblem(counts);
  const published = mock.status === "published";

  return (
    <Container className="py-8 sm:py-10">
      <Link href="/admin/bank" className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
        <ArrowLeft aria-hidden="true" className="size-4" /> Все пробники
      </Link>

      <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Heading as="h1" title={mock.title} className="text-4xl sm:text-5xl" />
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Badge tone={published ? "dark" : "outline"}>{published ? "Опубликован" : "Черновик"}</Badge>
            {mock.practice && <Badge tone="sat">Тренировка открыта</Badge>}
            {(assigned ?? 0) > 0 && <Badge tone="neutral">Задан домашкой: {assigned}</Badge>}
          </div>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start">
          <ActionForm
            action={setMockPublished}
            fields={{ id: mock.id, value: published ? "0" : "1" }}
            label={published ? "Снять с публикации" : "Опубликовать"}
            variant={published ? "secondary" : "primary"}
            confirmText={
              published
                ? "Снять с публикации? Ученики не смогут начать этот пробник (в том числе как домашку), тренировка закроется."
                : undefined
            }
          />
          {published && (
            <ActionForm
              action={setMockPractice}
              fields={{ id: mock.id, value: mock.practice ? "0" : "1" }}
              label={mock.practice ? "Закрыть тренировку" : "Открыть как тренировку"}
              icon={mock.practice ? <EyeOff aria-hidden="true" className="size-4" /> : <Eye aria-hidden="true" className="size-4" />}
            />
          )}
        </div>
      </div>

      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">
        {published
          ? "Пробник опубликован. Вопросы можно исправлять (опечатки, разбор) — изменения сразу увидят ученики, а разбор прошлых попыток пересчитается. Чтобы добавить, удалить или переставить вопросы, снимите пробник с публикации."
          : problem
            ? `Чтобы опубликовать: ${problem}`
            : "Пробник готов к публикации."}{" "}
        {!published && "«Открыть как тренировку» — после публикации: пробник появится у оплативших учеников в разделе «Пробники»."}
      </p>

      <details className="mt-6 rounded-card border border-line/70 bg-surface shadow-soft">
        <summary className="cursor-pointer list-none p-5 font-medium text-ink [&::-webkit-details-marker]:hidden">
          Название, описание и время
        </summary>
        <div className="border-t border-line p-5">
          <MockForm mock={mock} />
        </div>
      </details>

      <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-2">
        {(["rw", "math"] as const).map((s) => {
          const list = bySection(s);
          const full = list.length >= SECTION_LIMITS[s];
          return (
            <section key={s} id={s} aria-labelledby={`h-${s}`} className="scroll-mt-6">
              <div className="flex items-end justify-between gap-3">
                <h2 id={`h-${s}`} className="font-serif text-2xl text-ink">
                  {SECTION_TITLES[s]}{" "}
                  <span className={cn("text-lg tabular-nums", full ? "text-ink" : "text-muted")}>
                    {list.length}/{SECTION_LIMITS[s]}
                  </span>
                </h2>
                {!published && !full && (
                  <div className="flex flex-wrap justify-end gap-2">
                    <Button
                      href={`/admin/bank/${mock.id}/import?section=${s}`}
                      size="sm"
                      variant="secondary"
                      iconLeft={<ClipboardPaste aria-hidden="true" className="size-4" />}
                    >
                      Вставить списком
                    </Button>
                    <Button href={`/admin/bank/${mock.id}/q/new?section=${s}`} size="sm" iconLeft={<Plus aria-hidden="true" className="size-4" />}>
                      Вопрос
                    </Button>
                  </div>
                )}
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line" aria-hidden="true">
                <div className="h-full rounded-full bg-ink" style={{ width: `${(list.length / SECTION_LIMITS[s]) * 100}%` }} />
              </div>

              {list.length === 0 ? (
                <Card padding="sm" className="mt-4 text-sm text-muted">
                  Вопросов пока нет. Добавляйте по одному или «Вставить списком» — сразу все из документа.{" "}
                  {s === "rw" ? "Можно сделать пробник только по Math." : "Можно сделать пробник только по Reading and Writing."}
                </Card>
              ) : (
                <ol className="mt-4 grid gap-2">
                  {list.map((q, i) => (
                    <li key={q.id}>
                      <Card padding="sm" className="flex items-start gap-3 p-3 sm:p-4">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-ink text-sm font-semibold text-white tabular-nums">
                          {i + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-2 text-sm text-ink">{plain(q.prompt)}</p>
                          <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
                            <span>{SKILL_LABELS[q.skill] ?? DOMAIN_LABELS[q.domain]}</span>·<span>{DIFFICULTY_LABELS[q.difficulty]}</span>·
                            <span className="font-medium text-ink">Ответ: {q.answer}</span>
                            {q.image_path && <ImageIcon aria-label="есть картинка" className="size-3.5" />}
                            {!q.explanation && <span className="text-danger">без разбора</span>}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center">
                          {!published && <QuestionMove id={q.id} first={i === 0} last={i === list.length - 1} />}
                          <Link
                            href={`/admin/bank/${mock.id}/q/${q.id}`}
                            aria-label={`Изменить вопрос ${i + 1}`}
                            className="flex size-8 items-center justify-center rounded-full text-muted transition-colors hover:bg-ink/5 hover:text-ink focus-visible:outline-2 focus-visible:outline-ink"
                          >
                            <Pencil aria-hidden="true" className="size-4" />
                          </Link>
                        </div>
                      </Card>
                    </li>
                  ))}
                </ol>
              )}
            </section>
          );
        })}
      </div>

      <div className="mt-12 border-t border-line pt-6">
        <ActionForm
          action={deleteMock}
          fields={{ id: mock.id }}
          label="Удалить пробник"
          variant="danger"
          icon={<Trash2 aria-hidden="true" className="size-4" />}
          confirmText={`Удалить «${mock.title}» со всеми вопросами? Попытки учеников по нему тоже удалятся, домашки останутся без теста. Это нельзя отменить.`}
        />
      </div>
    </Container>
  );
}

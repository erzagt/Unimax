import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, ChevronDown, ClipboardPaste, Eye, EyeOff, Image as ImageIcon, Pencil, Plus, Trash2 } from "lucide-react";
import { Badge, Button, Card, Container, Heading } from "@/components/ui";
import { ActionForm } from "@/components/admin/ActionForm";
import { AdminFrame, type AdminAuth } from "@/components/admin/AdminFrame";
import { MockForm, QuestionMove } from "@/components/admin/BankForms";
import { deleteMock, setMockPractice, setMockPublished } from "@/app/admin/bank/actions";
import {
  BANK_QUESTION_COLUMNS,
  DIFFICULTY_LABELS,
  emptyCounts,
  MOCK_COLUMNS,
  MODULE_LABELS,
  MODULES,
  publishProblem,
  SECTION_LIMITS,
  sectionShape,
  thresholdOf,
  type BankQuestion,
  type Mock,
  type ModuleId,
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
  const inModule = (s: SectionId, m: ModuleId) => questions.filter((q) => q.section === s && (q.module ?? "m1") === m);
  const counts = emptyCounts();
  for (const q of questions) counts[q.section][q.module ?? "m1"] += 1;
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

      {!published && (
        <Button
          href={`/admin/bank/${mock.id}/import?section=all`}
          className="mt-5"
          iconLeft={<ClipboardPaste aria-hidden="true" className="size-4" />}
        >
          Вставить весь пробник
        </Button>
      )}

      <details className="mt-6 rounded-card border border-line/70 bg-surface shadow-soft">
        <summary className="cursor-pointer list-none p-5 font-medium text-ink [&::-webkit-details-marker]:hidden">
          Название, описание и время
        </summary>
        <div className="border-t border-line p-5">
          <MockForm mock={mock} />
        </div>
      </details>

      <div className="mt-8 grid grid-cols-1 gap-10 xl:grid-cols-2 xl:gap-6">
        {(["rw", "math"] as const).map((s) => {
          const c = counts[s];
          const shape = sectionShape(s, c);
          const limit = SECTION_LIMITS[s];
          const total = c.m1 + c.easy + c.hard;
          return (
            <section key={s} id={s} aria-labelledby={`h-${s}`} className="scroll-mt-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 id={`h-${s}`} className="font-serif text-2xl text-ink">
                    {SECTION_TITLES[s]}
                  </h2>
                  <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted">
                    {shape === "adaptive" && <Badge tone="dark">Адаптивный</Badge>}
                    {shape === "single" && <Badge tone="outline">Один модуль</Badge>}
                    {shape === null && <Badge tone="outline">Не заполнен</Badge>}
                    {shape === "empty"
                      ? "Вопросов пока нет"
                      : shape === "adaptive"
                        ? `3 модуля по ${limit}`
                        : shape === "single"
                          ? `${limit} вопросов, без модулей 2`
                          : "Дозаполните модули"}
                  </p>
                </div>
                {!published && total < limit * 3 && (
                  <Button
                    href={`/admin/bank/${mock.id}/import?section=${s}`}
                    size="sm"
                    variant="secondary"
                    iconLeft={<ClipboardPaste aria-hidden="true" className="size-4" />}
                  >
                    Вставить списком
                  </Button>
                )}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                После модуля 1 ученик с {thresholdOf(mock, s)}+ верными из {limit} получает сложный модуль 2, остальные — лёгкий.
                Без модулей 2 раздел — обычный, из одного модуля.
              </p>

              <div className="mt-4 grid gap-5">
                {MODULES.map((m) => (
                  <ModuleBlock
                    key={m}
                    mockId={mock.id}
                    section={s}
                    module={m}
                    list={inModule(s, m)}
                    published={published}
                  />
                ))}
              </div>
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

function ModuleBlock({
  mockId,
  section,
  module,
  list,
  published,
}: {
  mockId: string;
  section: SectionId;
  module: ModuleId;
  list: BankQuestion[];
  published: boolean;
}) {
  const limit = SECTION_LIMITS[section];
  const full = list.length >= limit;
  return (
    <details
      id={`${section}-${module}`}
      open={!full}
      className="group scroll-mt-6 rounded-card border border-line/70 bg-surface/60 p-4"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
        <h3 className="text-sm font-semibold text-ink">
          {MODULE_LABELS[module]}{" "}
          <span className={cn("font-normal tabular-nums", full ? "text-ink" : "text-muted")}>
            {list.length}/{limit}
          </span>
        </h3>
        <span className="flex items-center gap-2 text-xs text-muted">
          {full && <Check aria-hidden="true" className="size-4 text-ink" />}
          <ChevronDown aria-hidden="true" className="size-4 transition-transform group-open:rotate-180" />
        </span>
      </summary>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-line" aria-hidden="true">
        <div className="h-full rounded-full bg-ink" style={{ width: `${(list.length / limit) * 100}%` }} />
      </div>
      {!published && !full && (
        <div className="mt-3 flex justify-end">
          <Button
            href={`/admin/bank/${mockId}/q/new?section=${section}&module=${module}`}
            size="sm"
            variant="ghost"
            iconLeft={<Plus aria-hidden="true" className="size-4" />}
          >
            Вопрос
          </Button>
        </div>
      )}

      {list.length === 0 ? (
        <p className="mt-3 text-xs text-muted">
          {module === "m1"
            ? "Пусто. Добавляйте по одному или «Вставить списком» — сразу все модули из документа."
            : "Пусто. Заполните оба модуля 2, чтобы раздел стал адаптивным, — или оставьте оба пустыми."}
        </p>
      ) : (
        <ol className="mt-3 grid gap-2">
          {list.map((q, i) => (
            <li key={q.id}>
              <Card padding="sm" className="flex items-start gap-3 p-3">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-ink text-xs font-semibold text-canvas tabular-nums">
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
                    href={`/admin/bank/${mockId}/q/${q.id}`}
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
    </details>
  );
}

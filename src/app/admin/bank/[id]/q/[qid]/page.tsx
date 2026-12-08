import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Trash2 } from "lucide-react";
import { Container, Heading } from "@/components/ui";
import { ActionForm } from "@/components/admin/ActionForm";
import { AdminFrame, type AdminAuth } from "@/components/admin/AdminFrame";
import { QuestionEditor } from "@/components/admin/BankForms";
import { deleteQuestion } from "@/app/admin/bank/actions";
import {
  BANK_QUESTION_COLUMNS,
  MOCK_COLUMNS,
  MODULE_LABELS,
  MODULES,
  SECTION_LIMITS,
  type BankQuestion,
  type Mock,
  type ModuleId,
} from "@/lib/sat/bank-shared";
import { SECTION_TITLES, type SectionId } from "@/lib/sat/types";

export const metadata: Metadata = {
  title: "Вопрос — банк вопросов UniMax",
  robots: { index: false, follow: false },
};

export default function QuestionPage({ params, searchParams }: PageProps<"/admin/bank/[id]/q/[qid]">) {
  return (
    <AdminFrame
      active="bank"
      next="/admin/bank"
      render={async (auth) => {
        const [{ id, qid }, sp] = await Promise.all([params, searchParams]);
        const mod = MODULES.find((m) => m === sp.module) ?? "m1";
        return <QuestionView auth={auth} id={id} qid={qid} section={sp.section === "math" ? "math" : "rw"} module={mod} />;
      }}
    />
  );
}

async function QuestionView({
  auth,
  id,
  qid,
  section,
  module,
}: {
  auth: AdminAuth;
  id: string;
  qid: string;
  section: SectionId;
  module: ModuleId;
}) {
  const uuid = /^[0-9a-f-]{36}$/i;
  if (!uuid.test(id) || (qid !== "new" && !uuid.test(qid))) notFound();

  const [{ data: mock }, { data: rows }] = await Promise.all([
    auth.supabase.from("mocks").select(MOCK_COLUMNS).eq("id", id).maybeSingle<Mock>(),
    auth.supabase.from("mock_questions").select(BANK_QUESTION_COLUMNS).eq("mock_id", id).order("position").order("created_at"),
  ]);
  if (!mock) notFound();
  const all = (rows ?? []) as BankQuestion[];
  const question = qid === "new" ? undefined : all.find((q) => q.id === qid);
  if (qid !== "new" && !question) notFound();

  const s = question?.section ?? section;
  const m = question?.module ?? module;
  const inSection = all.filter((q) => q.section === s && (q.module ?? "m1") === m);
  const number = question ? inSection.findIndex((q) => q.id === question.id) + 1 : inSection.length + 1;
  const published = mock.status === "published";

  if (!question && (published || inSection.length >= SECTION_LIMITS[s])) {
    return (
      <Container className="py-8 sm:py-10">
        <Link href={`/admin/bank/${mock.id}`} className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
          <ArrowLeft aria-hidden="true" className="size-4" /> {mock.title}
        </Link>
        <p className="mt-6 text-muted">
          {published
            ? "Пробник опубликован — новые вопросы добавляются после снятия с публикации."
            : `В модуле уже ${SECTION_LIMITS[s]} вопросов — это максимум.`}
        </p>
      </Container>
    );
  }

  return (
    <Container className="py-8 sm:py-10">
      <Link href={`/admin/bank/${mock.id}#${s}-${m}`} className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
        <ArrowLeft aria-hidden="true" className="size-4" /> {mock.title}
      </Link>
      <Heading
        as="h1"
        title={question ? `Вопрос ${number}` : "Новый вопрос"}
        italic={`· ${SECTION_TITLES[s]}`}
        className="mt-4 text-3xl sm:text-4xl"
      />
      <p className="mt-2 text-sm text-muted">
        {MODULE_LABELS[m]} · {number} из {SECTION_LIMITS[s]}. Вопросы и варианты — на английском, как на SAT; разбор — на
        русском.
      </p>

      <div className="mt-8">
        <QuestionEditor
          key={question?.id ?? `new-${number}`}
          mockId={mock.id}
          section={s}
          module={m}
          question={question}
          number={number}
          allowNext={!question && number < SECTION_LIMITS[s]}
        />
      </div>

      {question && !published && (
        <div className="mt-12 border-t border-line pt-6">
          <ActionForm
            action={deleteQuestion}
            fields={{ id: question.id }}
            label="Удалить вопрос"
            variant="danger"
            icon={<Trash2 aria-hidden="true" className="size-4" />}
            confirmText="Удалить вопрос? Это нельзя отменить."
          />
        </div>
      )}
    </Container>
  );
}

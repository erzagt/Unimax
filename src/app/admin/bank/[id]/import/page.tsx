import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container, Heading } from "@/components/ui";
import { AdminFrame, type AdminAuth } from "@/components/admin/AdminFrame";
import { QuestionImport } from "@/components/admin/BankImport";
import { MOCK_COLUMNS, SECTION_LIMITS, type Mock } from "@/lib/sat/bank-shared";
import { SECTION_TITLES, type SectionId } from "@/lib/sat/types";

export const metadata: Metadata = {
  title: "Импорт вопросов — банк вопросов UniMax",
  robots: { index: false, follow: false },
};

export default function ImportPage({ params, searchParams }: PageProps<"/admin/bank/[id]/import">) {
  return (
    <AdminFrame
      active="bank"
      next="/admin/bank"
      render={async (auth) => {
        const [{ id }, sp] = await Promise.all([params, searchParams]);
        return <ImportView auth={auth} id={id} section={sp.section === "math" ? "math" : "rw"} />;
      }}
    />
  );
}

async function ImportView({ auth, id, section }: { auth: AdminAuth; id: string; section: SectionId }) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const [{ data: mock }, { count }] = await Promise.all([
    auth.supabase.from("mocks").select(MOCK_COLUMNS).eq("id", id).maybeSingle<Mock>(),
    auth.supabase.from("mock_questions").select("id", { count: "exact", head: true }).eq("mock_id", id).eq("section", section),
  ]);
  if (!mock) notFound();
  const taken = count ?? 0;
  const blocked =
    mock.status === "published"
      ? "Пробник опубликован — новые вопросы добавляются после снятия с публикации."
      : taken >= SECTION_LIMITS[section]
        ? `В разделе уже ${SECTION_LIMITS[section]} вопросов — это максимум.`
        : null;

  return (
    <Container className="py-8 sm:py-10">
      <Link href={`/admin/bank/${mock.id}#${section}`} className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
        <ArrowLeft aria-hidden="true" className="size-4" /> {mock.title}
      </Link>
      <Heading as="h1" title="Вставить вопросы" italic={`· ${SECTION_TITLES[section]}`} className="mt-4 text-3xl sm:text-4xl" />
      <p className="mt-2 max-w-3xl text-sm text-muted">
        Вставьте сразу много вопросов — сайт сам разделит их на текст, вопрос, варианты и ответ. Проверьте предпросмотр и
        нажмите «Добавить». Только оригинальные вопросы: материалы College Board копировать нельзя.
      </p>
      <div className="mt-8">
        {blocked ? <p className="text-muted">{blocked}</p> : <QuestionImport mockId={mock.id} section={section} taken={taken} />}
      </div>
    </Container>
  );
}

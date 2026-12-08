import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Plus } from "lucide-react";
import { Badge, Card, Container, Heading } from "@/components/ui";
import { AdminFrame, type AdminAuth } from "@/components/admin/AdminFrame";
import { MockForm } from "@/components/admin/BankForms";
import { mockCounts } from "@/lib/sat/bank";
import { emptyCounts, MOCK_COLUMNS, SECTION_LIMITS, sectionShape, type Mock, type SectionCounts } from "@/lib/sat/bank-shared";
import type { SectionId } from "@/lib/sat/types";
import { formatDateTime } from "@/lib/cabinet/shared";

export const metadata: Metadata = {
  title: "Банк вопросов — админка UniMax",
  robots: { index: false, follow: false },
};

export default function BankPage() {
  return <AdminFrame active="bank" next="/admin/bank" render={(auth) => <Bank auth={auth} />} />;
}

async function Bank({ auth }: { auth: AdminAuth }) {
  const { data, error } = await auth.supabase.from("mocks").select(MOCK_COLUMNS).order("created_at", { ascending: false });
  const mocks = (data ?? []) as Mock[];
  const counts = await mockCounts(mocks.map((m) => m.id));

  return (
    <Container className="py-8 sm:py-10">
      <Heading as="h1" title="Банк" italic="вопросов" className="text-4xl sm:text-5xl" />
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
        Пробник = Reading and Writing и/или Math. Модуль 1 (baseline) — {SECTION_LIMITS.rw} вопросов в RW и{" "}
        {SECTION_LIMITS.math} в Math. Добавьте к нему лёгкий и сложный модуль 2 того же размера — и раздел станет адаптивным,
        как цифровой SAT. Готовый пробник публикуется, после этого его можно задать домашкой во вкладке «Обучение» или
        открыть оплатившим ученикам как тренировку. Вопросы только оригинальные — не копируйте материалы College Board.
      </p>

      {error && (
        <p role="alert" className="mt-6 text-sm text-danger">
          Не удалось загрузить пробники. Выполните в Supabase миграции 20261212000001_question_bank.sql и 20261213000001_adaptive_mocks.sql.
        </p>
      )}

      <details className="mt-8 rounded-card border border-line/70 bg-surface shadow-soft" open={!error && mocks.length === 0}>
        <summary className="flex cursor-pointer list-none items-center gap-2 p-5 font-medium text-ink [&::-webkit-details-marker]:hidden">
          <Plus aria-hidden="true" className="size-4" /> Новый пробник
        </summary>
        <div className="border-t border-line p-5">
          <MockForm />
        </div>
      </details>

      <ul className="mt-8 grid gap-3">
        {mocks.map((m) => {
          const c = counts.get(m.id) ?? emptyCounts();
          return (
            <li key={m.id}>
              <Link
                href={`/admin/bank/${m.id}`}
                className="group block rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                <Card padding="sm" className="flex items-center gap-4 transition-colors group-hover:border-ink/30">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={m.status === "published" ? "dark" : "outline"}>
                        {m.status === "published" ? "Опубликован" : "Черновик"}
                      </Badge>
                      {m.practice && <Badge tone="sat">Тренировка открыта</Badge>}
                    </div>
                    <p className="mt-2 font-medium text-ink">{m.title}</p>
                    <p className="text-xs text-muted">
                      RW {countLabel("rw", c.rw)} · Math {countLabel("math", c.math)} · изменён {formatDateTime(m.updated_at)}
                    </p>
                  </div>
                  <ChevronRight aria-hidden="true" className="size-5 shrink-0 text-muted" />
                </Card>
              </Link>
            </li>
          );
        })}
      </ul>
    </Container>
  );
}

/** «27/27 · адаптивный» или «12/27» по модулю 1 и модулям 2. */
function countLabel(s: SectionId, c: SectionCounts) {
  const n = SECTION_LIMITS[s];
  if (sectionShape(s, c) === "adaptive") return `${n}+${n}+${n} · адаптивный`;
  const extra = c.easy + c.hard > 0 ? ` (+ модуль 2: лёгкий ${c.easy}/${n}, сложный ${c.hard}/${n})` : "";
  return `${c.m1}/${n}${extra}`;
}

import Link from "next/link";
import { ArrowRight, Bookmark, Clock, FileText, ListChecks } from "lucide-react";
import { Badge, Button, Container, GlassCard, Heading } from "@/components/ui";
import { Logo } from "@/components/layout/Logo";

type Props = { minutes: number; total: number; onStart: () => void };

/** Экран перед началом теста: формат, правила, что будет в конце. */
export function SatIntro({ minutes, total, onStart }: Props) {
  const facts = [
    { icon: FileText, value: String(total), label: "вопросов" },
    { icon: Clock, value: String(minutes), label: "минуты" },
    { icon: ListChecks, value: "1", label: "модуль RW" },
  ];

  const rules = [
    "Формат — как модуль Reading and Writing цифрового SAT: короткие тексты, один вопрос к каждому, вопросы на английском.",
    "Таймер не останавливается. Когда время выйдет, тест завершится сам.",
    "Можно возвращаться к вопросам и отмечать их, чтобы проверить в конце.",
    "Если случайно обновишь страницу, прогресс в этой вкладке сохранится.",
  ];

  return (
    <div className="flex min-h-dvh flex-col">
      <header>
        <Container className="flex h-18 items-center justify-between">
          <Logo />
          <Link href="/" className="text-sm font-medium text-muted underline-offset-4 hover:text-ink hover:underline">
            На главную
          </Link>
        </Container>
      </header>

      <main className="flex flex-1 items-center py-10 sm:py-16">
        <Container className="max-w-[760px]">
          <GlassCard padding="lg">
            <Badge tone="sat">Бесплатно · без регистрации</Badge>
            <Heading as="h1" title="Мини-пробник SAT:" italic="Reading & Writing" className="mt-5 text-4xl sm:text-5xl" />
            <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-base">
              Проверь, где ты сейчас. Сразу после теста увидишь число верных ответов и ориентировочный балл, а разбор
              каждого вопроса на русском откроется, когда оставишь контакт.
            </p>

            <dl className="mt-8 grid grid-cols-3 gap-3">
              {facts.map(({ icon: Icon, value, label }) => (
                <div key={label} className="rounded-2xl border border-line bg-surface/70 p-4 text-center">
                  <Icon aria-hidden="true" className="mx-auto size-5 text-muted" />
                  <dt className="sr-only">{label}</dt>
                  <dd>
                    <span className="mt-2 block font-serif text-3xl font-medium text-ink">{value}</span>
                    <span className="block text-xs text-muted">{label}</span>
                  </dd>
                </div>
              ))}
            </dl>

            <ul className="mt-8 space-y-3">
              {rules.map((r) => (
                <li key={r} className="flex gap-3 text-[15px] leading-relaxed text-ink">
                  <Bookmark aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted" />
                  {r}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-sm text-xs leading-relaxed text-muted">
                Задания оригинальные, составлены UniMax в формате цифрового SAT. Это не официальный тест College Board,
                а балл — грубая оценка по одному модулю.
              </p>
              <Button size="lg" onClick={onStart} icon={<ArrowRight aria-hidden="true" className="size-4" />}>
                Начать тест
              </Button>
            </div>
          </GlassCard>
        </Container>
      </main>
    </div>
  );
}

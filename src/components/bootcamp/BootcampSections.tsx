import type { ReactNode } from "react";
import {
  ArrowRight,
  CalendarDays,
  Check,
  ClipboardList,
  ListChecks,
  ShieldAlert,
  Timer,
  Video,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { bootcamp } from "@content/bootcamp";
import { site } from "@content/site";
import { Accordion, Badge, Button, Card, Container, GlassCard, Heading, IconTile, Reveal, Section } from "@/components/ui";
import { TelegramIcon, WhatsAppIcon } from "@/components/icons";
import { ProgramPieces } from "./ProgramPieces";

const money = new Intl.NumberFormat("ru-RU");

/** Подсвечивает заглушки [ВСТАВИТЬ: …], чтобы их было видно до публикации. */
function WithPlaceholders({ text }: { text: string }) {
  const parts = text.split(/(\[ВСТАВИТЬ[^\]]*\])/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("[ВСТАВИТЬ") ? (
          <mark key={i} className="rounded bg-ec px-1 text-ec-ink">
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

// ---------------------------------------------------------------------------
// 1. Главный экран
// ---------------------------------------------------------------------------
export function BootcampHero() {
  const { hero } = bootcamp;
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <Container className="grid gap-10 pt-8 pb-14 sm:pt-12 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-14 lg:pt-16 lg:pb-20">
        <div>
          <Heading
            as="h1"
            id="hero-title"
            title={hero.title}
            italic={hero.italic}
            breakBeforeItalic
            className="text-[2.6rem] leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-[4.4rem]"
          />
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{hero.subtitle}</p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button href="#apply" size="lg" icon={<ArrowRight className="size-4" aria-hidden="true" />}>
              Подать заявку
            </Button>
            <Button
              href={site.contacts.telegramHref}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              variant="secondary"
              iconLeft={<TelegramIcon className="size-5" />}
            >
              Спросить в Telegram
            </Button>
          </div>
          <p className="mt-3 text-sm text-muted">{hero.note}</p>
        </div>

        <div className="flex flex-col gap-8">
          <div className="mx-auto w-full max-w-[460px] px-2">
            <ProgramPieces />
          </div>
          <dl className="grid grid-cols-2 gap-3">
            {hero.facts.map((f) => (
              <GlassCard key={f.value} padding="none" className="rounded-[1.25rem] px-4 py-3.5">
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="block font-serif text-2xl text-ink">{f.value}</span>
                  <span className="block text-sm text-muted">{f.label}</span>
                </dd>
              </GlassCard>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 2. Кому подойдёт
// ---------------------------------------------------------------------------
export function BootcampFit() {
  const { fit } = bootcamp;
  return (
    <Section id="fit" eyebrow="Для кого" title="Подойдёт," italic="если ты готов работать." className="pt-4 lg:pt-8">
      <div className="grid gap-4 md:grid-cols-2">
        <Card padding="lg">
          <h3 className="text-lg font-semibold text-ink">Подойдёт</h3>
          <ul className="mt-4 flex flex-col gap-3">
            {fit.yes.map((t) => (
              <li key={t} className="flex gap-3 text-[15px] leading-snug text-ink">
                <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-ielts-ink" />
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-5 border-t border-line pt-4 text-sm text-muted">{fit.elevenNote}</p>
        </Card>
        <Card padding="lg" className="bg-surface/60">
          <h3 className="text-lg font-semibold text-ink">Не подойдёт</h3>
          <ul className="mt-4 flex flex-col gap-3">
            {fit.no.map((t) => (
              <li key={t} className="flex gap-3 text-[15px] leading-snug text-muted">
                <X aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
                {t}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </Section>
  );
}

// ---------------------------------------------------------------------------
// 3. Программа по месяцам
// ---------------------------------------------------------------------------
export function BootcampProgram() {
  return (
    <Section
      id="program"
      eyebrow="Программа"
      title="3 месяца —"
      italic="3 части заявки."
      description="Каждый месяц — одна часть заявки в зарубежный вуз. Пробники в формате SAT — каждую субботу в январе, потом раз в месяц, чтобы не терять форму."
    >
      <ol className="grid gap-4 lg:grid-cols-3 lg:gap-5">
        {bootcamp.program.map((m, i) => (
          <li key={m.title}>
            <Reveal delay={i * 0.08} className="h-full">
              <Card padding="lg" className="flex h-full flex-col">
                <div className="flex items-center justify-between">
                  <Badge tone={m.tone}>{m.month}</Badge>
                  <span aria-hidden="true" className="font-serif text-4xl text-line-strong">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-3xl font-medium text-ink">{m.title}</h3>
                <ul className="mt-5 flex flex-1 flex-col gap-3">
                  {m.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[15px] leading-snug text-ink">
                      <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-muted" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 rounded-2xl bg-canvas p-4">
                  <p className="text-xs font-medium tracking-[0.14em] text-muted uppercase">На выходе</p>
                  <p className="mt-1.5 text-[15px] leading-snug text-ink">{m.result}</p>
                </div>
              </Card>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

// ---------------------------------------------------------------------------
// 4. Формат и правила
// ---------------------------------------------------------------------------
const formatIcons: Record<(typeof bootcamp.format)[number]["icon"], ReactNode> = {
  calendar: <CalendarDays />,
  video: <Video />,
  test: <Timer />,
  check: <ListChecks />,
  alert: <ShieldAlert />,
  report: <ClipboardList />,
};

export function BootcampFormat() {
  return (
    <Section id="format" eyebrow="Формат и правила" title="Онлайн, в группе," italic="всерьёз.">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {bootcamp.format.map((f) => (
          <li key={f.title}>
            <GlassCard padding="md" className="h-full">
              <IconTile tone="neutral" size="sm">
                {formatIcons[f.icon]}
              </IconTile>
              <h3 className="mt-4 text-lg font-semibold text-ink">{f.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                <WithPlaceholders text={f.text} />
              </p>
            </GlassCard>
          </li>
        ))}
      </ul>
    </Section>
  );
}

// ---------------------------------------------------------------------------
// 5. Кто ведёт
// ---------------------------------------------------------------------------
export function BootcampFounder() {
  const { team } = bootcamp;
  return (
    <Section id="founder" eyebrow={team.eyebrow} title={team.title} italic={team.italic}>
      <p className="mx-auto -mt-4 mb-10 max-w-2xl text-center text-[16px] leading-relaxed text-muted sm:text-[17px]">{team.intro}</p>
      <div className="grid gap-6">
        {team.mentors.map((m) => {
          const initials = m.name
            .split(" ")
            .map((w) => w[0])
            .join("");
          return (
            <Card key={m.name} padding="lg" className="grid gap-8 md:grid-cols-[260px_1fr] md:items-center">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[260px] overflow-hidden rounded-[1.5rem] bg-gradient-to-b from-line to-line-strong">
                {m.photo ? (
                  <Image src={m.photo} alt={m.photoAlt} fill sizes="260px" className="object-cover object-top" />
                ) : (
                  <div className="flex size-full items-center justify-center" role="img" aria-label={m.photoAlt}>
                    <span aria-hidden="true" className="font-serif text-6xl text-ink/70">
                      {initials}
                    </span>
                  </div>
                )}
              </div>
              <div>
                <h3 className="font-serif text-4xl font-medium text-ink">{m.name}</h3>
                <p className="mt-1 text-[15px] text-muted">{m.role}</p>
                <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {m.facts.map((f) => (
                    <div key={f.label} className="rounded-2xl border border-line p-3 sm:p-4">
                      <dt className="text-xs text-muted sm:text-sm">{f.label}</dt>
                      <dd className="mt-1 font-serif text-xl text-ink sm:text-2xl">{f.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-ink">{m.about}</p>
              </div>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}

// ---------------------------------------------------------------------------
// 6. Цена
// ---------------------------------------------------------------------------
export function BootcampPrice() {
  const { price } = bootcamp;
  return (
    <Section id="price" eyebrow="Цена" title="Одна цена —" italic="вся программа.">
      <Card tone="dark" padding="lg" className="mx-auto grid max-w-4xl gap-8 md:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col">
          <p className="text-xs font-medium tracking-[0.16em] text-canvas/70 uppercase">Буткэмп · 3 месяца</p>
          <p className="mt-4 font-serif text-5xl text-canvas sm:text-6xl">{money.format(price.amount)} ₸</p>
          <p className="mt-1 text-canvas/75">{price.period}</p>
          <p className="mt-5 text-[15px] text-canvas/90">{price.installments}</p>
          <p className="mt-2 text-sm text-canvas/70">
            Возврат: <WithPlaceholders text={price.refund} />.{" "}
            <Link href="/terms#refund" className="underline underline-offset-4 hover:text-canvas">
              Подробнее
            </Link>
          </p>
          <p className="mt-2 text-sm text-canvas/70">{price.note}</p>
          <div className="mt-auto pt-8">
            <Button href="#apply" variant="inverse" size="lg" className="w-full" icon={<ArrowRight className="size-4" aria-hidden="true" />}>
              Подать заявку
            </Button>
            <p className="mt-3 text-center text-sm text-canvas/70">
              Старт {bootcamp.startShort} · набор до {bootcamp.applyUntil} · {bootcamp.seats} мест
            </p>
          </div>
        </div>
        <div className="border-t border-canvas/15 pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-8">
          <p className="text-sm font-medium text-canvas/70">Что входит</p>
          <ul className="mt-4 flex flex-col gap-3">
            {price.includes.map((t) => (
              <li key={t} className="flex gap-3 text-[15px] leading-snug text-canvas/90">
                <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </Card>
    </Section>
  );
}

// ---------------------------------------------------------------------------
// 7. FAQ
// ---------------------------------------------------------------------------
export function BootcampFaq() {
  const items = bootcamp.faq.map((f) => ({ id: f.id, question: f.question, answer: <WithPlaceholders text={f.answer} /> }));
  return (
    <Section id="faq" eyebrow="FAQ" title="Частые" italic="вопросы." containerClassName="max-w-[880px]">
      <Accordion items={items} />
    </Section>
  );
}

// ---------------------------------------------------------------------------
// 8. Запись
// ---------------------------------------------------------------------------
export function BootcampApply({ form }: { form: ReactNode }) {
  const { apply } = bootcamp;
  return (
    <Section id="apply" eyebrow="Запись" title={apply.title} italic={apply.italic} description={apply.subtitle}>
      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr] lg:items-start">
        {form}
        <div className="grid gap-4">
          <Card padding="lg">
            <h3 className="text-lg font-semibold text-ink">Есть вопросы?</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              Напиши напрямую — ответим про программу, формат и оплату.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Button
                href={site.contacts.telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                iconLeft={<TelegramIcon className="size-5" />}
              >
                Telegram {site.contacts.telegramHandle}
              </Button>
              <Button
                href={site.contacts.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                iconLeft={<WhatsAppIcon className="size-5" />}
              >
                WhatsApp {site.contacts.phoneDisplay}
              </Button>
            </div>
            <p className="mt-6 border-t border-line pt-4 text-sm text-muted">Онлайн · {bootcamp.online}</p>
          </Card>
          <Card padding="lg">
            <Badge tone="sat">Бесплатно</Badge>
            <h3 className="mt-4 text-lg font-semibold text-ink">Проверь себя до заявки</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              Мини-пробник SAT: Reading &amp; Writing и Math, можно по одному разделу. Балл — сразу, разбор — на русском.
            </p>
            <Button
              href="/tools/sat-mini"
              variant="secondary"
              className="mt-6 w-full"
              icon={<ArrowRight className="size-4" aria-hidden="true" />}
            >
              Пройти пробник
            </Button>
          </Card>
        </div>
      </div>
    </Section>
  );
}

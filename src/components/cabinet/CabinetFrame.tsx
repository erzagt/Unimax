import type { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight, KeyRound, Lock, LogOut, ShieldAlert } from "lucide-react";
import { site } from "@content/site";
import { Badge, Button, Card, Container, Heading, IconTile } from "@/components/ui";
import { WhatsAppIcon } from "@/components/icons";
import { Logo } from "@/components/layout/Logo";
import { getSession, hasCabinet, type Session } from "@/lib/auth";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { ActiveTabIntoView } from "./ActiveTabIntoView";

export type CabinetTab = "home" | "course" | "schedule" | "homework" | "tests" | "essays" | "deadlines";

const tabs: { id: CabinetTab; label: string; href: string; locked?: boolean }[] = [
  { id: "home", label: "Главная", href: "/dashboard" },
  { id: "course", label: "Курсы", href: "/dashboard/course", locked: true },
  { id: "schedule", label: "Расписание", href: "/dashboard/schedule", locked: true },
  { id: "homework", label: "Домашка", href: "/dashboard/homework", locked: true },
  { id: "tests", label: "Пробники", href: "/dashboard/tests" },
  { id: "essays", label: "Эссе", href: "/dashboard/essays", locked: true },
  { id: "deadlines", label: "Поступление", href: "/dashboard/deadlines" },
];

function CabinetHeader({ session, active }: { session: Session; active: CabinetTab }) {
  const open = hasCabinet(session);
  return (
    <header className="border-b border-line">
      <Container className="flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Logo />
          {(session.role === "admin" || session.role === "teacher") && (
            <Link
              href={session.role === "admin" ? "/admin" : "/admin/school"}
              className="text-sm text-muted underline-offset-4 hover:text-ink hover:underline"
            >
              {session.role === "admin" ? "Админка" : "Обучение"}
            </Link>
          )}
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/account/password"
            className="inline-flex size-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-line/60 hover:text-ink focus-visible:outline-2 focus-visible:outline-ink"
            title="Пароль для входа"
          >
            <KeyRound aria-hidden="true" className="size-4" />
            <span className="sr-only">Пароль для входа</span>
          </Link>
          <form action="/auth/signout" method="post" className="flex items-center gap-3">
            <span className="hidden text-sm text-muted sm:inline">{session.user.email}</span>
            <Button type="submit" variant="ghost" size="sm" iconLeft={<LogOut className="size-4" aria-hidden="true" />}>
              Выйти
            </Button>
          </form>
        </div>
      </Container>
      {!session.blocked && (
        <Container className="pb-3">
          <nav id="cabinet-nav" aria-label="Разделы кабинета" className="relative -mx-1 overflow-x-auto px-1">
            <ul className="flex w-max gap-1 rounded-full border border-line bg-surface/70 p-1">
              {tabs.map((t) => (
                <li key={t.id}>
                  <Link
                    href={t.href}
                    aria-current={t.id === active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm whitespace-nowrap transition-colors",
                      t.id === active ? "bg-ink text-canvas" : "text-ink hover:bg-canvas",
                    )}
                  >
                    {t.label}
                    {t.locked && !open && <Lock aria-label="закрыто" className="size-3.5 opacity-60" />}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ActiveTabIntoView navId="cabinet-nav" />
        </Container>
      )}
    </header>
  );
}

function Skeleton() {
  return (
    <Container className="py-10" aria-busy="true">
      <div className="h-10 w-56 animate-pulse rounded-full bg-line" />
      <div className="mt-8 h-64 animate-pulse rounded-card bg-line/60" />
    </Container>
  );
}

/** Аккаунт заблокирован админом. */
function Blocked() {
  return (
    <Card padding="lg" className="max-w-xl">
      <IconTile tone="neutral">
        <ShieldAlert />
      </IconTile>
      <h1 className="mt-6 font-serif text-3xl text-ink">Доступ приостановлен</h1>
      <p className="mt-3 text-[15px] leading-relaxed text-muted">
        Ваш аккаунт временно заблокирован. Если это ошибка — напишите нам, разберёмся.
      </p>
      <Button
        href={site.contacts.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6"
        iconLeft={<WhatsAppIcon className="size-5" />}
      >
        Написать в WhatsApp
      </Button>
    </Card>
  );
}

/** Раздел только для учеников буткэмпа. */
export function LockedSection({ title }: { title: string }) {
  return (
    <Card padding="lg" className="max-w-xl">
      <IconTile tone="neutral">
        <Lock />
      </IconTile>
      <Badge tone="outline" className="mt-6">
        Для учеников UniMax
      </Badge>
      <h1 className="mt-4 font-serif text-3xl text-ink">{title}</h1>
      <p className="mt-3 text-[15px] leading-relaxed text-muted">
        Раздел откроется, когда ты станешь учеником буткэмпа: мы включим доступ в аккаунте после записи. Пробники SAT
        и список дедлайнов доступны уже сейчас.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button href="/#apply" icon={<ArrowRight className="size-4" aria-hidden="true" />}>
          Подать заявку
        </Button>
        <Button href="/dashboard/tests" variant="secondary">
          Пробники SAT
        </Button>
      </div>
    </Card>
  );
}

type Render = (session: Session) => Promise<ReactNode> | ReactNode;

async function Gate({ active, next, render, needsCabinet, lockedTitle }: FrameProps) {
  const session = await getSession();
  if (!session) redirect(`/login?next=${encodeURIComponent(next)}`);
  return (
    <>
      <CabinetHeader session={session} active={active} />
      <Container className="py-8 sm:py-10">
        {session.blocked ? (
          <Blocked />
        ) : needsCabinet && !hasCabinet(session) ? (
          <LockedSection title={lockedTitle ?? "Раздел для учеников"} />
        ) : (
          await render(session)
        )}
      </Container>
    </>
  );
}

type FrameProps = {
  active: CabinetTab;
  /** Куда вернуть после входа. */
  next: string;
  render: Render;
  /** Раздел только для учеников с оплаченным доступом. */
  needsCabinet?: boolean;
  lockedTitle?: string;
};

/** Рамка страниц кабинета: проверка входа, шапка с разделами, стриминг контента. */
export function CabinetFrame(props: FrameProps) {
  return (
    <main className="min-h-dvh pb-16">
      <Suspense fallback={<Skeleton />}>
        <Gate {...props} />
      </Suspense>
    </main>
  );
}

/** Заголовок страницы раздела. */
export function PageTitle({ title, italic, text, action }: { title: string; italic?: string; text?: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <Heading as="h1" title={title} italic={italic} className="text-4xl leading-[1.05] sm:text-5xl" />
        {text && <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">{text}</p>}
      </div>
      {action}
    </div>
  );
}

const admissionsTabs = [
  { id: "mine", label: "Мои дедлайны", href: "/dashboard/deadlines" },
  { id: "calendar", label: "Календарь сезона", href: "/dashboard/deadlines/calendar" },
  { id: "universities", label: "Вузы с финпомощью", href: "/dashboard/deadlines/universities" },
] as const;

/** Подразделы «Поступления». */
export function AdmissionsNav({ active }: { active: (typeof admissionsTabs)[number]["id"] }) {
  return (
    <nav aria-label="Подразделы поступления" className="mt-6">
      <ul className="flex flex-wrap gap-2">
        {admissionsTabs.map((t) => (
          <li key={t.id}>
            <Link
              href={t.href}
              aria-current={t.id === active ? "page" : undefined}
              className={cn(
                "inline-flex rounded-full border px-4 py-1.5 text-sm transition-colors",
                t.id === active ? "border-ink bg-ink text-canvas" : "border-line-strong text-ink hover:border-ink",
              )}
            >
              {t.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Пустое состояние списка. */
export function Empty({ children }: { children: ReactNode }) {
  return (
    <Card padding="lg" className="text-center text-[15px] leading-relaxed text-muted">
      {children}
    </Card>
  );
}

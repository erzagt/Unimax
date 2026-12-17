import type { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight, Lock, ShieldAlert } from "lucide-react";
import { site } from "@content/site";
import { Badge, Button, Card, Container, Heading, IconTile } from "@/components/ui";
import { WhatsAppIcon } from "@/components/icons";
import { AppSidebar, type SidebarItem } from "@/components/layout/AppSidebar";
import { getSession, hasCabinet, type Session } from "@/lib/auth";
import { cn } from "@/lib/utils";

export type CabinetTab = "home" | "course" | "practice" | "vocab" | "schedule" | "homework" | "tests" | "errors" | "essays" | "deadlines";

const tabs: { id: CabinetTab; label: string; href: string; locked?: boolean }[] = [
  { id: "home", label: "Главная", href: "/dashboard" },
  { id: "course", label: "Курсы", href: "/dashboard/course", locked: true },
  { id: "practice", label: "Тренировка", href: "/dashboard/practice", locked: true },
  { id: "vocab", label: "SAT Vocab", href: "/dashboard/vocab", locked: true },
  { id: "schedule", label: "Расписание", href: "/dashboard/schedule", locked: true },
  { id: "homework", label: "Домашка", href: "/dashboard/homework", locked: true },
  { id: "tests", label: "Пробники", href: "/dashboard/tests" },
  { id: "errors", label: "Журнал ошибок", href: "/dashboard/errors", locked: true },
  { id: "essays", label: "Эссе", href: "/dashboard/essays", locked: true },
  { id: "deadlines", label: "Поступление", href: "/dashboard/deadlines" },
];

function CabinetNav({ session, active }: { session: Session; active: CabinetTab }) {
  const open = hasCabinet(session);
  const items: SidebarItem[] = session.blocked
    ? []
    : tabs.map(({ id, label, href, locked }) => ({ id, label, href, locked: Boolean(locked && !open) }));
  if (session.role === "admin" || session.role === "teacher") {
    items.push({
      id: "admin",
      label: session.role === "admin" ? "Админка" : "Обучение (наставник)",
      href: session.role === "admin" ? "/admin" : "/admin/school",
      locked: false,
    });
  }
  return <AppSidebar items={items} active={active} email={session.user.email} label="Разделы кабинета" tour="cabinet" />;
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
      <CabinetNav session={session} active={active} />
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

/** Рамка страниц кабинета: проверка входа, сайдбар с разделами, стриминг контента. */
export function CabinetFrame(props: FrameProps) {
  return (
    <main className="min-h-dvh pb-16 transition-[padding] duration-300 ease-out motion-reduce:transition-none lg:pl-64 lg:sidebar-collapsed:pl-18">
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

import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarClock,
  ChevronRight,
  ClipboardList,
  FileText,
  GraduationCap,
  ListChecks,
  Lock,
  Trophy,
} from "lucide-react";
import { ADMISSIONS_CALENDAR, FULL_NEED_UNIVERSITIES } from "@content/admissions";
import { freeTools } from "@content/tools";
import { site, whatsappLink } from "@content/site";
import { Badge, Button, Card, GlassCard, Heading, IconTile, type Tone } from "@/components/ui";
import { ContentIcon, WhatsAppIcon } from "@/components/icons";
import { CabinetFrame } from "@/components/cabinet/CabinetFrame";
import { ActivityCard, TodayPlan, WeakSkills } from "@/components/cabinet/HomeWidgets";
import { loadActivity, todayPlan, weakSkills } from "@/lib/cabinet/home";
import { hasCabinet, type Session } from "@/lib/auth";
import { COURSES } from "@/lib/course";
import { dayKey, daysUntil, formatDateTime } from "@/lib/cabinet/shared";
import { cn, plural } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Личный кабинет — UniMax",
  robots: { index: false, follow: false },
};

type Tile = {
  href: string;
  icon: typeof BookOpen;
  title: string;
  tone: Exclude<Tone, "outline">;
  /** Только для учеников с оплаченным доступом. */
  locked?: boolean;
};

const tiles: Tile[] = [
  { href: "/dashboard/course", icon: ListChecks, title: "Курсы SAT и эссе: шаги после уроков", tone: "sat", locked: true },
  { href: "/dashboard/schedule", icon: BookOpen, title: "Расписание", tone: "sat", locked: true },
  { href: "/dashboard/homework", icon: ClipboardList, title: "Домашние задания", tone: "ielts", locked: true },
  { href: "/dashboard/tests", icon: Trophy, title: "Пробные тесты и прогресс", tone: "ec" },
  { href: "/dashboard/essays", icon: FileText, title: "Эссе с разбором наставника", tone: "essay", locked: true },
  { href: "/dashboard/deadlines", icon: CalendarClock, title: "Дедлайны поступления", tone: "neutral" },
  { href: "/dashboard/deadlines/universities", icon: GraduationCap, title: "Вузы с полной финпомощью", tone: "sat" },
];

export default function DashboardPage() {
  return <CabinetFrame active="home" next="/dashboard" render={(s) => <Home session={s} />} />;
}

async function Home({ session }: { session: Session }) {
  const name = session.fullName?.split(" ")[0];
  const hello = name ? `Привет, ${name}!` : "Привет!";
  const open = hasCabinet(session);
  const status = await tileStatus(session, open);

  if (session.role === "admin" || session.role === "teacher") {
    return (
      <>
        <Heading as="h1" title={hello} className="text-4xl sm:text-5xl" />
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
          {session.role === "admin"
            ? "Вы администратор. Расписание, задания и разбор эссе — в админке, во вкладке «Обучение». Ниже — кабинет глазами ученика."
            : "Вы наставник. Расписание, задания и проверка работ учеников — в разделе «Обучение». Ниже — кабинет глазами ученика."}
        </p>
        <Button href="/admin/school" className="mt-6" icon={<ArrowRight className="size-4" aria-hidden="true" />}>
          Открыть «Обучение»
        </Button>
        <Tiles status={status} open />
      </>
    );
  }

  if (!open) return <FreeView hello={hello} status={status} />;

  const [activity, plan, weak] = await Promise.all([
    loadActivity(session.user.id),
    todayPlan(session).catch((e) => {
      console.error("[home] план:", e instanceof Error ? e.message : e);
      return [];
    }),
    weakSkills(session.user.id).catch((e) => {
      console.error("[home] навыки:", e instanceof Error ? e.message : e);
      return [];
    }),
  ]);

  return (
    <>
      <Heading as="h1" title={hello} italic="Твой кабинет." className="text-4xl sm:text-5xl" breakBeforeItalic />
      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
        Что сделать сегодня, твоя серия занятий и темы, которые стоит подтянуть.
      </p>
      <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-start">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-4">
          <TodayPlan items={plan} />
          <WeakSkills skills={weak} />
        </div>
        <ActivityCard activity={activity} />
      </div>
      <h2 className="mt-12 text-xs font-medium tracking-[0.16em] text-muted uppercase">Все разделы</h2>
      <Tiles status={status} open only="all" />
    </>
  );
}

/** Короткая сводка для каждой плитки. Ошибка запроса — просто без сводки. */
async function tileStatus(session: Session, open: boolean): Promise<Record<string, string>> {
  const db = session.supabase;
  const uid = session.user.id;
  const now = new Date();
  const nowIso = now.toISOString();
  const out: Record<string, string> = {};

  const [tests, deadlines] = await Promise.all([
    db.from("sat_attempts").select("score_low, score_high, test_id").eq("user_id", uid).order("created_at", { ascending: false }).limit(1),
    db.from("deadlines").select("university, due_on").eq("student_id", uid).neq("status", "submitted").gte("due_on", dayKey(now)).order("due_on").limit(1),
  ]);
  const t = tests.data?.[0];
  out["/dashboard/tests"] = t ? `Последний: ${t.score_low}–${t.score_high}` : "Пройди первый пробник";
  const d = deadlines.data?.[0];
  const next = ADMISSIONS_CALENDAR.find((e) => daysUntil(e.date, now) >= 0);
  out["/dashboard/deadlines"] = d
    ? `${d.university}: ${daysLeft(daysUntil(d.due_on, now))}`
    : next
      ? `Скоро: ${next.org} — ${daysLeft(daysUntil(next.date, now))}`
      : "Добавь вузы и даты";
  out["/dashboard/deadlines/universities"] = `${FULL_NEED_UNIVERSITIES.length} ${plural(FULL_NEED_UNIVERSITIES.length, ["вуз", "вуза", "вузов"])} в списке`;

  if (!open) return out;

  const [lesson, assignments, subs, essays, course] = await Promise.all([
    db.from("lessons").select("starts_at, title").gte("starts_at", nowIso).order("starts_at").limit(1),
    db.from("assignments").select("id"),
    db.from("submissions").select("assignment_id").eq("student_id", uid),
    db.from("essays").select("status").eq("student_id", uid),
    db.from("course_progress").select("step_id").eq("user_id", uid),
  ]);
  const passed = new Set((course.data ?? []).map((r) => r.step_id as string));
  out["/dashboard/course"] = COURSES.map((c) => `${c.short}: ${c.steps.filter((s) => passed.has(s.id)).length}/${c.steps.length}`).join(" · ");
  const l = lesson.data?.[0];
  out["/dashboard/schedule"] = l ? `Ближайшее: ${formatDateTime(l.starts_at)}` : "Занятий пока нет";
  const done = new Set((subs.data ?? []).map((x) => x.assignment_id as string));
  const todo = (assignments.data ?? []).filter((a) => !done.has(a.id as string)).length;
  out["/dashboard/homework"] = todo ? `К сдаче: ${todo}` : "Всё сдано";
  const e = essays.data ?? [];
  const onReview = e.filter((x) => x.status === "submitted").length;
  const reviewed = e.filter((x) => x.status === "reviewed").length;
  out["/dashboard/essays"] = onReview
    ? `На разборе: ${onReview}`
    : reviewed
      ? `Разобрано: ${reviewed}`
      : e.length
        ? `Черновиков: ${e.length}`
        : "Начни первый черновик";
  return out;
}

function daysLeft(n: number) {
  if (n === 0) return "сегодня";
  if (n === 1) return "завтра";
  return `через ${n} ${plural(n, ["день", "дня", "дней"])}`;
}

function Tiles({ status, open, only }: { status: Record<string, string>; open: boolean; only?: "free" | "locked" | "all" }) {
  const list = tiles.filter((t) => (only === "free" ? !t.locked : only === "locked" ? t.locked : true));
  return (
    <ul className={cn("grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3", only ? "mt-4" : "mt-10")}>
      {list.map(({ href, icon: Icon, title, tone, locked }) => {
        const closed = locked && !open;
        return (
          <li key={href}>
            <Link
              href={href}
              className="group block h-full rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              <Card
                padding="md"
                className={cn(
                  "flex h-full items-center gap-4 transition-[transform,border-color] duration-300 group-hover:-translate-y-0.5 group-hover:border-ink/30 motion-reduce:transform-none",
                  closed && "bg-surface/60",
                )}
              >
                <IconTile tone={closed ? "neutral" : tone} className={cn(closed && "opacity-60")}>
                  <Icon />
                </IconTile>
                <div className="min-w-0 flex-1">
                  <p className={cn("font-medium", closed ? "text-muted" : "text-ink")}>{title}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                    {closed ? (
                      <>
                        <Lock aria-hidden="true" className="size-3.5" /> Откроется после записи
                      </>
                    ) : (
                      status[href]
                    )}
                  </p>
                </div>
                <ChevronRight aria-hidden="true" className="size-5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5" />
              </Card>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Бесплатный аккаунт: инструменты + закрытые разделы + запись на курс. */
function FreeView({ hello, status }: { hello: string; status: Record<string, string> }) {
  return (
    <>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Badge tone="outline">Бесплатный аккаунт</Badge>
          <Heading
            as="h1"
            title={hello}
            italic="Добро пожаловать."
            className="mt-4 text-4xl sm:text-5xl"
            breakBeforeItalic
          />
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
            Пройди бесплатный мини-пробник SAT, чтобы понять свой уровень. Полный кабинет с уроками и наставником
            откроется после записи на курс.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="/#apply" icon={<ArrowRight className="size-4" aria-hidden="true" />}>
            Записаться на пробный урок
          </Button>
          <Button
            href={whatsappLink(`Здравствуйте! Я зарегистрировался в ${site.name} и хочу узнать про курсы.`)}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            iconLeft={<WhatsAppIcon className="size-5" />}
          >
            Спросить в WhatsApp
          </Button>
        </div>
      </div>

      <h2 className="mt-12 text-xs font-medium tracking-[0.16em] text-muted uppercase">Доступно бесплатно</h2>
      <ul className="mt-4 grid gap-4 md:grid-cols-3">
        {freeTools.map((tool) => (
          <li key={tool.id}>
            <Link
              href={tool.href}
              className="group block h-full rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              <GlassCard padding="md" className="flex h-full flex-col transition-transform duration-300 group-hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <IconTile tone={tool.tone}>
                    <ContentIcon name={tool.icon} />
                  </IconTile>
                  <ArrowUpRight aria-hidden="true" className="size-5 text-muted" />
                </div>
                <p className="mt-6 font-serif text-xl text-ink">{tool.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{tool.meta}</p>
              </GlassCard>
            </Link>
          </li>
        ))}
      </ul>

      <h2 className="mt-12 text-xs font-medium tracking-[0.16em] text-muted uppercase">Твой прогресс</h2>
      <Tiles status={status} open={false} only="free" />

      <h2 className="mt-12 text-xs font-medium tracking-[0.16em] text-muted uppercase">Для учеников UniMax</h2>
      <Tiles status={status} open={false} only="locked" />
    </>
  );
}

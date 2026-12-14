import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Card, Container } from "@/components/ui";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { getAuth, type AuthState, type Role } from "@/lib/auth";

export type AdminTab = "leads" | "users" | "groups" | "payments" | "school" | "bank" | "log";
export type AdminAuth = Extract<AuthState, { status: "ok" }>;

const tabs: { id: AdminTab; label: string; href: string; teacher?: boolean }[] = [
  { id: "leads", label: "Заявки", href: "/admin" },
  { id: "users", label: "Пользователи", href: "/admin/users" },
  { id: "groups", label: "Группы", href: "/admin/groups" },
  { id: "payments", label: "Оплаты", href: "/admin/payments" },
  { id: "school", label: "Обучение", href: "/admin/school", teacher: true },
  { id: "bank", label: "Банк вопросов", href: "/admin/bank" },
  { id: "log", label: "Журнал", href: "/admin/log" },
];

function AdminHeader({ email, active, role = "admin" }: { email?: string; active: AdminTab; role?: Role }) {
  const visible = (role === "admin" ? tabs : tabs.filter((t) => t.teacher)).map(({ id, label, href }) => ({ id, label, href }));
  // Админу и наставнику — переход в свой кабинет ученика (там курсы, словарь и т.д.)
  const items = email ? [...visible, { id: "cabinet", label: "Кабинет ученика", href: "/dashboard" }] : visible;
  return (
    <AppSidebar
      items={items}
      active={active}
      email={email}
      roleLabel={role === "admin" ? "Админка" : "Наставник"}
      label="Меню админки"
      tour={email ? "admin" : undefined}
    />
  );
}

function AdminSkeleton() {
  return (
    <Container className="py-10" aria-busy="true">
      <div className="h-10 w-48 animate-pulse rounded-full bg-line" />
      <div className="mt-8 h-64 animate-pulse rounded-card bg-line/60" />
    </Container>
  );
}

function Message({ title, text }: { title: string; text: ReactNode }) {
  return (
    <Container className="py-10">
      <Card padding="lg" className="max-w-2xl">
        <h1 className="font-serif text-3xl text-ink">{title}</h1>
        <div className="mt-3 text-[15px] leading-relaxed text-muted">{text}</div>
      </Card>
    </Container>
  );
}

type Render = (auth: AdminAuth) => Promise<ReactNode> | ReactNode;

type GateProps = {
  active: AdminTab;
  render: Render;
  next: string;
  /** Пустить и учителя (раздел «Обучение»). */
  allowTeacher?: boolean;
};

async function Gate({ active, render, next, allowTeacher }: GateProps) {
  const auth = await getAuth(allowTeacher ? "teacher" : "admin");
  if (auth.status === "anonymous") redirect(`/login?next=${encodeURIComponent(next)}`);
  if (auth.status === "unconfigured") {
    return (
      <>
        <AdminHeader active={active} />
        <Message
          title="Supabase не подключён"
          text="Заполните переменные Supabase в .env.local или в настройках Vercel (см. supabase/README.md)."
        />
      </>
    );
  }
  if (auth.status === "forbidden" && auth.role === "teacher") redirect("/admin/school");
  if (auth.status === "forbidden") {
    return (
      <>
        <AdminHeader active={active} email={auth.user.email} />
        <Message
          title="Нет доступа"
          text={allowTeacher ? "Раздел для админа и наставников." : "У этого аккаунта нет роли администратора."}
        />
      </>
    );
  }
  return (
    <>
      <AdminHeader active={active} email={auth.user.email} role={auth.role} />
      {await render(auth)}
    </>
  );
}

/** Рамка страницы админки: проверка роли, сайдбар с разделами, стриминг контента. */
export function AdminFrame({ active, next, render, allowTeacher }: GateProps) {
  return (
    <main className="min-h-dvh pb-16 transition-[padding] duration-300 ease-out motion-reduce:transition-none lg:pl-64 lg:sidebar-collapsed:pl-18">
      <Suspense fallback={<AdminSkeleton />}>
        <Gate active={active} render={render} next={next} allowTeacher={allowTeacher} />
      </Suspense>
    </main>
  );
}

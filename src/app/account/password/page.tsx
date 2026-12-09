import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth/AuthCard";
import { SetPasswordForm } from "@/components/auth/SetPasswordForm";
import { getSession } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Пароль для входа — UniMax",
  robots: { index: false, follow: false },
};

export default function AccountPasswordPage({ searchParams }: PageProps<"/account/password">) {
  return (
    <AuthCard
      title="Пароль для"
      italic="входа."
      subtitle="С паролем можно входить без кода из письма. Вход по коду тоже остаётся."
    >
      <Suspense>
        <Body searchParams={searchParams} />
      </Suspense>
    </AuthCard>
  );
}

async function Body({ searchParams }: Pick<PageProps<"/account/password">, "searchParams">) {
  const session = await getSession();
  if (!session) redirect("/login?method=code&next=/account/password");
  const retry = (await searchParams).retry === "1";
  return <SetPasswordForm email={session.user.email ?? ""} retry={retry} />;
}

"use server";

import { refresh } from "next/cache";
import { getSession, hasCabinet } from "@/lib/auth";
import { rateLimit } from "@/lib/rate-limit";
import { createAdminClient } from "@/lib/supabase/admin";
import { botUsername, newLinkCode, telegramConfigured } from "@/lib/telegram";

export type TelegramResult = { ok: true; url?: string } | { ok: false; error: string };

/** Одноразовая ссылка на бота: код живёт 30 минут, бот по нему привязывает чат к аккаунту. */
export async function createTelegramLink(): Promise<TelegramResult> {
  if (!telegramConfigured()) return { ok: false, error: "Бот пока не подключён." };
  const session = await getSession();
  if (!session || !hasCabinet(session)) return { ok: false, error: "Напоминания доступны ученикам UniMax." };
  if (!(await rateLimit(`tg-link:${session.user.id}`, 10, 60 * 60))) return { ok: false, error: "Слишком часто. Попробуй через час." };

  const code = newLinkCode();
  const { error } = await createAdminClient()
    .from("telegram_links")
    .upsert(
      { user_id: session.user.id, link_code: code, code_expires_at: new Date(Date.now() + 30 * 60_000).toISOString(), updated_at: new Date().toISOString() },
      { onConflict: "user_id" },
    );
  if (error) {
    console.error("[telegram] код:", error.message);
    return { ok: false, error: "Не получилось. Попробуй ещё раз." };
  }
  return { ok: true, url: `https://t.me/${botUsername()}?start=${code}` };
}

export async function unlinkTelegram(): Promise<TelegramResult> {
  const session = await getSession();
  if (!session) return { ok: false, error: "Войдите в аккаунт." };
  await createAdminClient()
    .from("telegram_links")
    .update({ chat_id: null, link_code: null, code_expires_at: null, updated_at: new Date().toISOString() })
    .eq("user_id", session.user.id);
  refresh();
  return { ok: true };
}

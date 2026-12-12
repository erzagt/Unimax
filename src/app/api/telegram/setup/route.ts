import { NextResponse } from "next/server";
import { getAuth } from "@/lib/auth";
import { setWebhook, telegramConfigured } from "@/lib/telegram";

/**
 * Один раз после деплоя (и после смены домена) админ открывает /api/telegram/setup —
 * сайт регистрирует вебхук бота на свой адрес.
 */
export async function GET(request: Request) {
  const auth = await getAuth("admin");
  if (auth.status !== "ok") return NextResponse.json({ ok: false, error: "Только для админа" }, { status: 403 });
  if (!telegramConfigured()) {
    return NextResponse.json({ ok: false, error: "Не заданы TELEGRAM_BOT_TOKEN и TELEGRAM_BOT_USERNAME" }, { status: 503 });
  }
  const origin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || new URL(request.url).origin;
  const res = await setWebhook(`${origin}/api/telegram/webhook`);
  return NextResponse.json({ ok: res.ok, webhook: `${origin}/api/telegram/webhook`, telegram: res.description });
}

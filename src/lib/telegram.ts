import "server-only";
import { randomBytes, timingSafeEqual } from "node:crypto";

/**
 * Бот напоминаний UniMax. Токен — только на сервере (TELEGRAM_BOT_TOKEN).
 * Вебхук проверяется секретом TELEGRAM_WEBHOOK_SECRET (заголовок X-Telegram-Bot-Api-Secret-Token),
 * крон — CRON_SECRET (заголовок Authorization: Bearer …, его ставит Vercel Cron).
 */

export const botUsername = () => process.env.TELEGRAM_BOT_USERNAME?.replace(/^@/, "") || null;

export const telegramConfigured = () => Boolean(process.env.TELEGRAM_BOT_TOKEN && botUsername());

/** Одноразовый код для ссылки t.me/<бот>?start=<код>: Telegram пропускает только A–Z, a–z, 0–9, _ и -. */
export const newLinkCode = () => randomBytes(18).toString("base64url");

export const LINK_CODE_RE = /^[A-Za-z0-9_-]{16,64}$/;

/** Сравнение секретов за постоянное время. */
export function safeEqual(a: string | null | undefined, b: string | null | undefined) {
  if (!a || !b) return false;
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/** Экранирование для parse_mode HTML. */
export const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Отправить сообщение. Возвращает false при ошибке (бот заблокирован, сеть и т. п.) — вызывающий решает, что делать. */
export async function sendTelegram(chatId: number, text: string): Promise<{ ok: boolean; blocked?: boolean }> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) return { ok: false };
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML", disable_web_page_preview: true }),
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) return { ok: true };
    // 403 — пользователь остановил бота: привязку стоит снять
    return { ok: false, blocked: res.status === 403 };
  } catch (e) {
    console.error("[telegram] отправка:", e instanceof Error ? e.message : e);
    return { ok: false };
  }
}

/** Зарегистрировать вебхук бота на адрес сайта. */
export async function setWebhook(url: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
  if (!token || !secret) return { ok: false, description: "Не заданы TELEGRAM_BOT_TOKEN или TELEGRAM_WEBHOOK_SECRET" };
  const res = await fetch(`https://api.telegram.org/bot${token}/setWebhook`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ url, secret_token: secret, allowed_updates: ["message"], drop_pending_updates: true }),
    signal: AbortSignal.timeout(8000),
  });
  const data = (await res.json().catch(() => ({}))) as { ok?: boolean; description?: string };
  return { ok: Boolean(data.ok), description: data.description ?? "" };
}

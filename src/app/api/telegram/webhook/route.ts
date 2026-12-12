import { NextResponse } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { LINK_CODE_RE, safeEqual, sendTelegram } from "@/lib/telegram";

/**
 * Вебхук бота: Telegram присылает сюда сообщения пользователей.
 * Секрет — заголовок X-Telegram-Bot-Api-Secret-Token (задаётся в setWebhook).
 */
const updateSchema = z.object({
  message: z
    .object({
      chat: z.object({ id: z.number().int(), type: z.string() }),
      text: z.string().max(4096).optional(),
    })
    .optional(),
});

const HELP =
  "Это бот напоминаний UniMax. Чтобы подключить уведомления, открой кабинет → «Расписание» → «Подключить Telegram» и нажми ссылку оттуда.\n\n/stop — отключить напоминания.";

export async function POST(request: Request) {
  if (!safeEqual(request.headers.get("x-telegram-bot-api-secret-token"), process.env.TELEGRAM_WEBHOOK_SECRET)) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  const parsed = updateSchema.safeParse(await request.json().catch(() => null));
  const msg = parsed.success ? parsed.data.message : undefined;
  // Только личные сообщения боту; остальное молча принимаем, чтобы Telegram не повторял доставку
  if (!msg || msg.chat.type !== "private" || !msg.text) return NextResponse.json({ ok: true });

  const chatId = msg.chat.id;
  const text = msg.text.trim();
  const db = createAdminClient();

  if (text === "/stop") {
    await db.from("telegram_links").update({ chat_id: null, updated_at: new Date().toISOString() }).eq("chat_id", chatId);
    await sendTelegram(chatId, "Напоминания отключены. Подключить снова можно в кабинете → «Расписание».");
    return NextResponse.json({ ok: true });
  }

  const code = text.startsWith("/start ") ? text.slice(7).trim() : null;
  if (!code || !LINK_CODE_RE.test(code)) {
    await sendTelegram(chatId, HELP);
    return NextResponse.json({ ok: true });
  }

  const { data: link } = await db
    .from("telegram_links")
    .select("user_id, code_expires_at")
    .eq("link_code", code)
    .maybeSingle();
  if (!link || !link.code_expires_at || Date.parse(link.code_expires_at) < Date.now()) {
    await sendTelegram(chatId, "Ссылка устарела. Открой кабинет → «Расписание» и нажми «Подключить Telegram» ещё раз.");
    return NextResponse.json({ ok: true });
  }

  const now = new Date().toISOString();
  // Один чат — один аккаунт: снимаем этот чат с прошлой привязки
  await db.from("telegram_links").update({ chat_id: null, updated_at: now }).eq("chat_id", chatId).neq("user_id", link.user_id);
  const { error } = await db
    .from("telegram_links")
    .update({ chat_id: chatId, link_code: null, code_expires_at: null, linked_at: now, updated_at: now })
    .eq("user_id", link.user_id);
  if (error) {
    console.error("[telegram] привязка:", error.message);
    await sendTelegram(chatId, "Не получилось подключить. Попробуй ещё раз чуть позже.");
    return NextResponse.json({ ok: true });
  }
  await sendTelegram(
    chatId,
    "Готово! Буду напоминать об уроках и сроках домашки UniMax. Утром — план на день, а перед уроком — ссылка на звонок.\n\n/stop — отключить.",
  );
  return NextResponse.json({ ok: true });
}

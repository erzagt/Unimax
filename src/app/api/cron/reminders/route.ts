import { NextResponse } from "next/server";
import { activeStudentIds } from "@/lib/cabinet/admin-queries";
import { loadGroups, studentGroups } from "@/lib/cabinet/groups";
import { dayKey, formatTime, lessonLink, TRACK_LABELS, type Track } from "@/lib/cabinet/shared";
import { createAdminClient } from "@/lib/supabase/admin";
import { esc, safeEqual, sendTelegram, telegramConfigured } from "@/lib/telegram";

/**
 * Напоминания в Telegram. Вызывает Vercel Cron (vercel.json) с заголовком Authorization: Bearer CRON_SECRET.
 * — утром (7:00–12:00 по Казахстану): план на день — уроки сегодня и домашка со сроком в ближайшие 48 ч;
 * — если крон запускается чаще (Vercel Pro или внешний планировщик каждые 15 минут) — ещё и за час до урока.
 * Каждое напоминание сначала «занимается» строкой в telegram_sent, поэтому повторный запуск дублей не шлёт.
 */
type Lesson = { id: string; title: string; track: Track; starts_at: string; location: string | null; group_id?: string | null };
type Assignment = { id: string; title: string; due_at: string | null; group_id?: string | null };

const almatyHour = (d: Date) => Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Almaty", hour: "2-digit", hourCycle: "h23" }).format(d));

function lessonLine(l: Lesson) {
  const link = lessonLink(l.location);
  return `• ${formatTime(l.starts_at)} — ${esc(l.title)} (${TRACK_LABELS[l.track]})${link ? `\n  ${esc(link)}` : ""}`;
}

export async function GET(request: Request) {
  const bearer = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!safeEqual(bearer, process.env.CRON_SECRET)) return NextResponse.json({ ok: false }, { status: 401 });
  if (!telegramConfigured()) return NextResponse.json({ ok: true, skipped: "telegram not configured" });

  const db = createAdminClient();
  const now = new Date();
  const today = dayKey(now);
  const [students, { data: links }] = await Promise.all([
    activeStudentIds(),
    db.from("telegram_links").select("user_id, chat_id").not("chat_id", "is", null),
  ]);
  const allowed = new Set(students);
  const chats = ((links ?? []) as { user_id: string; chat_id: number }[]).filter((l) => allowed.has(l.user_id));
  if (chats.length === 0) return NextResponse.json({ ok: true, sent: 0 });

  const in48h = new Date(now.getTime() + 48 * 3600_000).toISOString();
  // Группы: ученику — только уроки и задания его группы (без миграции групп — все)
  const [groups, memberOf] = await Promise.all([loadGroups(), studentGroups()]);
  const g = groups ? ", group_id" : "";
  const [{ data: lessonRows }, { data: dueRows }] = await Promise.all([
    db
      .from("lessons")
      .select(`id, title, track, starts_at, location${g}`)
      .gte("starts_at", `${today}T00:00:00+05:00`)
      .lte("starts_at", `${today}T23:59:59+05:00`)
      .order("starts_at"),
    db.from("assignments").select(`id, title, due_at${g}`).gt("due_at", now.toISOString()).lte("due_at", in48h).order("due_at"),
  ]);
  const allLessons = (lessonRows ?? []) as unknown as Lesson[];
  const due = (dueRows ?? []) as unknown as Assignment[];
  const mine = (userId: string, row: { group_id?: string | null }) => !groups || (row.group_id ?? null) === (memberOf.get(userId) ?? null);
  const { data: subRows } = due.length
    ? await db.from("submissions").select("assignment_id, student_id").in("assignment_id", due.map((a) => a.id))
    : { data: [] };
  const submitted = new Set(((subRows ?? []) as { assignment_id: string; student_id: string }[]).map((s) => `${s.student_id}:${s.assignment_id}`));

  /** Занять напоминание: true — его ещё не отправляли, можно слать. */
  async function claim(userId: string, kind: "digest" | "lesson", ref: string) {
    const { data } = await db
      .from("telegram_sent")
      .upsert({ user_id: userId, kind, ref }, { onConflict: "user_id,kind,ref", ignoreDuplicates: true })
      .select("user_id");
    return (data ?? []).length > 0;
  }

  let sent = 0;
  const blocked: number[] = [];
  const morning = almatyHour(now) >= 7 && almatyHour(now) < 12;
  const soonAll = allLessons.filter((l) => {
    const t = Date.parse(l.starts_at) - now.getTime();
    return t > 0 && t <= 75 * 60_000;
  });

  for (const { user_id, chat_id } of chats) {
    const lessons = allLessons.filter((l) => mine(user_id, l));
    const soon = soonAll.filter((l) => mine(user_id, l));
    const myDue = due.filter((a) => mine(user_id, a) && !submitted.has(`${user_id}:${a.id}`));
    const messages: { text: string; kind: "digest" | "lesson"; ref: string }[] = [];

    if (morning && (lessons.length > 0 || myDue.length > 0) && (await claim(user_id, "digest", today))) {
      const parts = ["<b>План на сегодня</b>"];
      if (lessons.length) parts.push(`\nУроки:\n${lessons.map(lessonLine).join("\n")}`);
      if (myDue.length) {
        parts.push(
          `\nДомашка, срок скоро:\n${myDue.map((a) => `• ${esc(a.title)} — до ${new Intl.DateTimeFormat("ru-RU", { timeZone: "Asia/Almaty", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }).format(new Date(a.due_at!))}`).join("\n")}`,
        );
      }
      messages.push({ text: parts.join("\n"), kind: "digest", ref: today });
    }
    for (const l of soon) {
      if (await claim(user_id, "lesson", l.id)) messages.push({ text: `<b>Скоро урок</b>\n${lessonLine(l)}`, kind: "lesson", ref: l.id });
    }

    for (const m of messages) {
      const res = await sendTelegram(chat_id, m.text);
      if (res.ok) sent++;
      else if (res.blocked) {
        blocked.push(chat_id);
        break;
      } else {
        // Сбой сети или Telegram — снимаем отметку, следующий запуск попробует снова
        await db.from("telegram_sent").delete().eq("user_id", user_id).eq("kind", m.kind).eq("ref", m.ref);
      }
    }
  }

  // Ученик остановил бота — снимаем привязку, чтобы не слать в пустоту
  if (blocked.length) await db.from("telegram_links").update({ chat_id: null, updated_at: now.toISOString() }).in("chat_id", blocked);
  return NextResponse.json({ ok: true, sent, recipients: chats.length, unlinked: blocked.length });
}

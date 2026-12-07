import { NextResponse } from "next/server";
import { insertBootcampLead, insertLead } from "@/lib/leads";
import { clientIp, hashKey, rateLimit } from "@/lib/rate-limit";
import { isServiceRoleConfigured } from "@/lib/supabase/admin";
import { bootcampRequestSchema } from "@/lib/validation/bootcamp";
import { leadRequestSchema } from "@/lib/validation/lead";

type ApiResult =
  | { ok: true }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };

function fail(status: number, error: string, fieldErrors?: Record<string, string>) {
  return NextResponse.json<ApiResult>({ ok: false, error, fieldErrors }, { status });
}

function fieldErrorsOf(issues: { path: PropertyKey[]; message: string }[]) {
  const out: Record<string, string> = {};
  for (const i of issues) out[String(i.path[0] ?? "form")] ??= i.message;
  return out;
}

const TOO_MANY = "Слишком много заявок. Попробуйте позже или напишите нам в Telegram/WhatsApp.";
const SAVE_FAILED = "Не удалось отправить заявку. Попробуйте ещё раз или напишите нам в Telegram/WhatsApp.";

/** Лимиты: с одного IP — 5 заявок за 10 минут, на один контакт — 3 в сутки. */
async function limited(contact: string) {
  const ip = await clientIp();
  const [ipOk, contactOk] = await Promise.all([
    rateLimit(`lead:ip:${hashKey(ip)}`, 5, 10 * 60),
    rateLimit(`lead:phone:${hashKey(contact.toLowerCase())}`, 3, 24 * 60 * 60),
  ]);
  return !ipOk || !contactOk;
}

/** Приём заявки: буткэмп (главная) или онлайн-лендинг / бесплатные инструменты. */
export async function POST(request: Request) {
  if (!isServiceRoleConfigured()) {
    return fail(503, "Приём заявок временно недоступен. Напишите нам в Telegram или WhatsApp.");
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return fail(400, "Некорректный запрос.");
  }

  const isBootcamp =
    typeof body === "object" && body !== null && (body as { source?: unknown }).source === "bootcamp";

  if (isBootcamp) {
    const parsed = bootcampRequestSchema.safeParse(body);
    if (!parsed.success) return fail(400, "Проверь поля формы.", fieldErrorsOf(parsed.error.issues));
    const lead = parsed.data;
    // Ловушка для ботов: делаем вид, что всё хорошо, но ничего не сохраняем
    if (lead.website) return NextResponse.json<ApiResult>({ ok: true });
    if (await limited(lead.contact.phone ?? lead.contact.telegram ?? "")) return fail(429, TOO_MANY);
    try {
      await insertBootcampLead(lead);
    } catch (err) {
      console.error("[leads] bootcamp:", err);
      return fail(500, SAVE_FAILED);
    }
    return NextResponse.json<ApiResult>({ ok: true });
  }

  const parsed = leadRequestSchema.safeParse(body);
  if (!parsed.success) return fail(400, "Проверьте поля формы.", fieldErrorsOf(parsed.error.issues));
  const lead = parsed.data;
  if (lead.website) return NextResponse.json<ApiResult>({ ok: true });
  if (await limited(lead.phone)) return fail(429, TOO_MANY);
  try {
    await insertLead(lead);
  } catch (err) {
    console.error("[leads] не удалось сохранить заявку:", err);
    return fail(500, SAVE_FAILED);
  }
  return NextResponse.json<ApiResult>({ ok: true });
}

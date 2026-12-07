import "server-only";
import type { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import type { leadRequestSchema, LeadStatus } from "@/lib/validation/lead";
import type { BootcampLead } from "@/lib/validation/bootcamp";
import type { SatUnlock } from "@/lib/validation/sat";

/** Заявка как она хранится в таблице public.leads. */
export type LeadRow = {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  phone: string | null;
  telegram: string | null;
  country: string | null;
  grade: string;
  section: string;
  comment: string;
  source: string;
  status: LeadStatus;
  notes: string;
  consent_at: string;
};

export const LEAD_COLUMNS =
  "id, created_at, updated_at, name, phone, telegram, country, grade, section, comment, source, status, notes, consent_at";

type ValidLead = z.output<typeof leadRequestSchema>;

/**
 * Сохраняет уже провалидированную заявку. Используется лендингом
 * и бесплатными инструментами (этап 3). Вставка идёт через service role,
 * потому что у anon нет прав на insert в leads (см. миграцию).
 */
export async function insertLead(lead: ValidLead) {
  const { error } = await createAdminClient()
    .from("leads")
    .insert({
      name: lead.name,
      phone: lead.phone,
      grade: lead.grade,
      section: lead.section,
      comment: lead.comment,
      source: lead.source,
      consent_at: new Date().toISOString(),
    });
  if (error) throw error;
}

/** Заявка на буткэмп: контакт — телефон или Telegram, плюс страна и согласия. */
export async function insertBootcampLead(lead: BootcampLead) {
  const now = new Date().toISOString();
  const { error } = await createAdminClient()
    .from("leads")
    .insert({
      name: lead.name,
      phone: lead.contact.phone,
      telegram: lead.contact.telegram,
      grade: lead.grade,
      section: "bootcamp",
      country: lead.country,
      source: "bootcamp",
      consent_at: now,
      pd_consent_at: now,
    });
  if (error) throw error;
}

/** Заявка из мини-пробника SAT. Возвращает id, чтобы привязать попытку. */
export async function insertSatLead(lead: SatUnlock, comment: string) {
  const now = new Date().toISOString();
  const { data, error } = await createAdminClient()
    .from("leads")
    .insert({
      name: lead.name,
      phone: lead.contact.phone,
      telegram: lead.contact.telegram,
      grade: lead.grade,
      section: "sat",
      comment,
      source: "sat-mini",
      consent_at: now,
      pd_consent_at: now,
    })
    .select("id")
    .single();
  if (error) throw error;
  return data.id as string;
}

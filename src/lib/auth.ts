import "server-only";
import type { SupabaseClient, User } from "@supabase/supabase-js";
import { TEACHER_TRACKS, TRACKS, type Track } from "@/lib/cabinet/shared";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export type Role = "student" | "teacher" | "admin";
export type Access = "free" | "active";

export const ROLE_LABELS: Record<Role, string> = { student: "Ученик", teacher: "Учитель", admin: "Админ" };
export const ACCESS_LABELS: Record<Access, string> = { free: "Бесплатный", active: "Ученик (оплачен)" };

export type AuthState =
  | { status: "unconfigured" }
  | { status: "anonymous" }
  | { status: "forbidden"; user: User; role?: Role }
  | {
      status: "ok";
      user: User;
      role: Role;
      supabase: SupabaseClient;
      /** Направления, с которыми можно работать в «Обучении»: админ — все, учитель — свои + «Общее». */
      tracks: Track[];
    };

/**
 * Проверяет сессию и роль. Data Access Layer: все страницы и действия
 * админки получают пользователя только через эту функцию.
 * getUser() проверяет токен на сервере Supabase, а не только cookie.
 */
export async function getAuth(required: Role = "admin"): Promise<AuthState> {
  if (!isSupabaseConfigured()) return { status: "unconfigured" };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { status: "anonymous" };

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, blocked_at")
    .eq("id", user.id)
    .maybeSingle();
  const role = (profile?.role ?? "student") as Role;
  if (profile?.blocked_at) return { status: "forbidden", user };
  if (role !== required && role !== "admin") return { status: "forbidden", user, role };

  return { status: "ok", user, role, supabase, tracks: role === "admin" ? [...TRACKS] : await teacherTracks(supabase, user.id) };
}

/**
 * Направления учителя. Отдельный запрос: если миграция с teacher_tracks
 * ещё не применена, учитель работает только с «Общим», а вход не ломается.
 */
async function teacherTracks(supabase: SupabaseClient, id: string): Promise<Track[]> {
  const { data, error } = await supabase.from("profiles").select("teacher_tracks").eq("id", id).maybeSingle();
  if (error) return ["other"];
  const own = ((data?.teacher_tracks ?? []) as string[]).filter((t): t is Track => TEACHER_TRACKS.includes(t as Track));
  return [...own, "other"];
}

export type Session = {
  user: User;
  role: Role;
  access: Access;
  blocked: boolean;
  fullName: string | null;
  /** Клиент с сессией пользователя (RLS). Только для сервера. */
  supabase: SupabaseClient;
};

/** Текущий пользователь, роль и доступ (любая роль) или null. */
export async function getSession(): Promise<Session | null> {
  if (!isSupabaseConfigured()) return null;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data: profile } = await supabase
    .from("profiles")
    .select("role, full_name, access, blocked_at")
    .eq("id", user.id)
    .maybeSingle();
  return {
    user,
    role: (profile?.role ?? "student") as Role,
    access: (profile?.access ?? "free") as Access,
    blocked: Boolean(profile?.blocked_at),
    fullName: profile?.full_name ?? null,
    supabase,
  };
}

/** Есть ли доступ к учебным разделам (расписание, домашка, эссе). */
export function hasCabinet(s: Pick<Session, "role" | "access" | "blocked">) {
  return !s.blocked && (s.role !== "student" || s.access === "active");
}

/** Куда вести пользователя после входа, если не указано иное. */
export function homeFor(role: Role) {
  return role === "admin" ? "/admin" : role === "teacher" ? "/admin/school" : "/dashboard";
}

/** Безопасный внутренний путь для редиректа после входа (или null). */
export function safeNext(next: string | null | undefined): string | null {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) return null;
  return next;
}

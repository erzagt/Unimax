import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { TEACHER_TRACKS, TRACK_LABELS, type Track } from "@/lib/cabinet/shared";

/** Люди для раздела «Группы» (только админ): наставники и ученики с оплаченным доступом. */
export type Person = { id: string; name: string; tracks: Track[]; active: boolean };

export async function groupPeople() {
  const db = createAdminClient();
  const [{ data: profiles }, { data: members }, { data: teachersOf }] = await Promise.all([
    db
      .from("profiles")
      .select("id, full_name, email, role, access, teacher_tracks")
      .in("role", ["student", "teacher"])
      .is("blocked_at", null),
    db.from("group_members").select("student_id, group_id"),
    db.from("group_teachers").select("group_id, teacher_id"),
  ]);
  const rows = (profiles ?? []) as {
    id: string;
    full_name: string | null;
    email: string | null;
    role: string;
    access: string;
    teacher_tracks: string[] | null;
  }[];
  const person = (p: (typeof rows)[number]): Person => ({
    id: p.id,
    name: p.full_name || p.email || "Без имени",
    tracks: (p.teacher_tracks ?? []).filter((t): t is Track => TEACHER_TRACKS.includes(t as Track)),
    active: p.access === "active",
  });
  const byName = (a: Person, b: Person) => a.name.localeCompare(b.name, "ru");
  const memberOf = new Map(((members ?? []) as { student_id: string; group_id: string }[]).map((m) => [m.student_id, m.group_id]));
  const links = (teachersOf ?? []) as { group_id: string; teacher_id: string }[];
  const students = rows.filter((p) => p.role === "student" && (p.access === "active" || memberOf.has(p.id))).map(person).sort(byName);
  const teachers = rows.filter((p) => p.role === "teacher").map(person).sort(byName);
  return { students, teachers, memberOf, links };
}

export const tracksNote = (tracks: Track[]) => (tracks.length ? tracks.map((t) => TRACK_LABELS[t]).join(", ") : "Направления не назначены");

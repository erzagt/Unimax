import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Badge, Card, Container } from "@/components/ui";
import { AdminFrame, type AdminAuth } from "@/components/admin/AdminFrame";
import { SchoolNav } from "@/components/admin/SchoolNav";
import { pendingCounts, profileNames } from "@/lib/cabinet/admin-queries";
import { ESSAY_STATUS_LABELS, ESSAY_TONES, formatDateTime, wordCount, type Essay } from "@/lib/cabinet/shared";

export const metadata: Metadata = {
  title: "Эссе — админка UniMax",
  robots: { index: false, follow: false },
};

export default function SchoolEssaysPage() {
  return <AdminFrame allowTeacher active="school" next="/admin/school/essays" render={(auth) => <Essays auth={auth} />} />;
}

type Row = Pick<Essay, "id" | "student_id" | "title" | "body" | "status" | "submitted_at" | "updated_at">;

async function Essays({ auth }: { auth: AdminAuth }) {
  if (!auth.tracks.includes("essay")) {
    return (
      <Container className="py-8 sm:py-10">
        <SchoolNav active="essays" tracks={auth.tracks} teacher={auth.role !== "admin"} />
        <Card padding="md" className="mt-8 text-sm text-muted">
          Направление «Эссе» вам не назначено. Если нужно — попросите админа добавить его в вашем профиле.
        </Card>
      </Container>
    );
  }
  const [{ data }, counts] = await Promise.all([
    auth.supabase
      .from("essays")
      .select("id, student_id, title, body, status, submitted_at, updated_at")
      .neq("status", "draft")
      .order("submitted_at", { ascending: true })
      .limit(500),
    pendingCounts(auth.supabase),
  ]);
  const rows = (data ?? []) as Row[];
  const waiting = rows.filter((r) => r.status === "submitted");
  const reviewed = rows.filter((r) => r.status === "reviewed").reverse();
  const names = await profileNames( rows.map((r) => r.student_id));

  return (
    <Container className="py-8 sm:py-10">
      <SchoolNav active="essays" badges={counts} tracks={auth.tracks} teacher={auth.role !== "admin"} />
      <p className="mt-3 max-w-2xl text-sm text-muted">
        Здесь эссе, которые ученики отправили на разбор. Черновики видит только сам ученик.
      </p>

      <h2 className="mt-8 mb-3 text-sm font-medium text-muted">Ждут разбора · {waiting.length}</h2>
      {waiting.length === 0 ? (
        <Card padding="md" className="text-sm text-muted">
          Новых эссе нет.
        </Card>
      ) : (
        <List rows={waiting} names={names} />
      )}

      {reviewed.length > 0 && (
        <>
          <h2 className="mt-10 mb-3 text-sm font-medium text-muted">Разобранные · {reviewed.length}</h2>
          <List rows={reviewed} names={names} />
        </>
      )}
    </Container>
  );
}

function List({ rows, names }: { rows: Row[]; names: Map<string, string> }) {
  return (
    <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
      {rows.map((r) => (
        <li key={r.id}>
          <Link
            href={`/admin/school/essays/${r.id}`}
            className="group block h-full rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            <Card padding="sm" className="flex h-full items-center gap-4 transition-colors group-hover:border-ink/30">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone={ESSAY_TONES[r.status]}>{ESSAY_STATUS_LABELS[r.status]}</Badge>
                  <span className="text-xs text-muted">{names.get(r.student_id) ?? "Ученик"}</span>
                </div>
                <p className="mt-2 truncate font-serif text-xl text-ink">{r.title}</p>
                <p className="text-xs text-muted">
                  {wordCount(r.body)} слов · {r.submitted_at ? `отправлено ${formatDateTime(r.submitted_at)}` : formatDateTime(r.updated_at)}
                </p>
              </div>
              <ChevronRight aria-hidden="true" className="size-5 shrink-0 text-muted" />
            </Card>
          </Link>
        </li>
      ))}
    </ul>
  );
}

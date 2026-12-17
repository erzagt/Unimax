import Link from "next/link";
import { Badge, Heading } from "@/components/ui";
import { TRACK_LABELS, TRACK_TONES, type Track } from "@/lib/cabinet/shared";
import { cn } from "@/lib/utils";

const items = [
  { id: "schedule", label: "Расписание", href: "/admin/school" },
  { id: "attendance", label: "Посещаемость", href: "/admin/school/attendance" },
  { id: "homework", label: "Задания", href: "/admin/school/homework" },
  { id: "essays", label: "Эссе", href: "/admin/school/essays" },
  { id: "course", label: "Курсы", href: "/admin/school/course" },
  { id: "tests", label: "Пробники", href: "/admin/school/tests" },
  { id: "errors", label: "Журнал ошибок", href: "/admin/school/errors" },
  { id: "reports", label: "Отчёты родителям", href: "/admin/school/reports" },
] as const;

/** Заголовок и подразделы вкладки «Обучение». */
export function SchoolNav({
  active,
  badges = {},
  tracks,
  teacher,
}: {
  active: (typeof items)[number]["id"];
  badges?: Record<string, number>;
  tracks: readonly Track[];
  teacher: boolean;
}) {
  const own = tracks.filter((t) => t !== "other");
  const visible = items.filter(
    (i) => (i.id !== "essays" || tracks.includes("essay")) && (i.id !== "course" || tracks.includes("sat") || tracks.includes("essay") || tracks.includes("ec")) &&
      (i.id !== "tests" || tracks.includes("sat")) &&
      (i.id !== "errors" || tracks.includes("sat")),
  );
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <Heading as="h1" title="Обучение" className="text-4xl sm:text-5xl" />
        {teacher && (
          <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted">
            Ваши направления:
            {own.length ? (
              own.map((t) => (
                <Badge key={t} tone={TRACK_TONES[t]}>
                  {TRACK_LABELS[t]}
                </Badge>
              ))
            ) : (
              <span>пока не назначены — доступно только «Общее». Напишите админу.</span>
            )}
          </p>
        )}
      </div>
      <nav aria-label="Подразделы обучения">
        <ul className="flex flex-wrap gap-2">
          {visible.map((i) => (
            <li key={i.id}>
              <Link
                href={i.href}
                aria-current={i.id === active ? "page" : undefined}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm transition-colors",
                  i.id === active ? "border-ink bg-ink text-canvas" : "border-line-strong text-ink hover:border-ink",
                )}
              >
                {i.label}
                {badges[i.id] ? (
                  <span
                    className={cn(
                      "rounded-full px-1.5 text-xs font-semibold tabular-nums",
                      i.id === active ? "bg-canvas text-ink" : "bg-ink text-canvas",
                    )}
                    aria-label={`ждут проверки: ${badges[i.id]}`}
                  >
                    {badges[i.id]}
                  </span>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

/** Имя ученика: админу — ссылка на карточку пользователя, наставнику — просто текст. */
export function StudentName({ id, name, admin }: { id: string; name?: string; admin: boolean }) {
  const label = name ?? "Ученик";
  if (!admin) return <span className="font-medium text-ink">{label}</span>;
  return (
    <Link href={`/admin/users/${id}`} className="font-medium text-ink underline-offset-4 hover:underline">
      {label}
    </Link>
  );
}

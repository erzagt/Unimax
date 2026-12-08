import Link from "next/link";
import { Heading } from "@/components/ui";
import { cn } from "@/lib/utils";

const items = [
  { id: "schedule", label: "Расписание", href: "/admin/school" },
  { id: "homework", label: "Задания", href: "/admin/school/homework" },
  { id: "essays", label: "Эссе", href: "/admin/school/essays" },
] as const;

/** Заголовок и подразделы вкладки «Обучение». */
export function SchoolNav({ active, badges = {} }: { active: (typeof items)[number]["id"]; badges?: Record<string, number> }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <Heading as="h1" title="Обучение" className="text-4xl sm:text-5xl" />
      <nav aria-label="Подразделы обучения">
        <ul className="flex flex-wrap gap-2">
          {items.map((i) => (
            <li key={i.id}>
              <Link
                href={i.href}
                aria-current={i.id === active ? "page" : undefined}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm transition-colors",
                  i.id === active ? "border-ink bg-ink text-white" : "border-line-strong text-ink hover:border-ink",
                )}
              >
                {i.label}
                {badges[i.id] ? (
                  <span
                    className={cn(
                      "rounded-full px-1.5 text-xs font-semibold tabular-nums",
                      i.id === active ? "bg-white text-ink" : "bg-ink text-white",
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

import Link from "next/link";
import type { GroupOption } from "@/lib/cabinet/shared";
import { cn } from "@/lib/utils";

/** «?group=none» — «Без группы», «?group=<uuid>» — группа, без параметра — все. */
const NONE = "none";

/** Фильтр из адреса: undefined — все группы; null — «Без группы». Чужая группа — как «все». */
export function groupFilterOf(param: string | string[] | undefined, options: GroupOption[]): string | null | undefined {
  const value = Array.isArray(param) ? param[0] : param;
  if (!value) return undefined;
  const id = value === NONE ? null : value;
  return options.some((o) => o.id === id) ? id : undefined;
}

/** Ссылки-капсулы «Все · Без группы · Группа A …» для разделов «Обучения». */
export function GroupFilter({
  options,
  active,
  basePath,
  extra = {},
}: {
  options: GroupOption[];
  active: string | null | undefined;
  basePath: string;
  /** Другие параметры адреса, которые нужно сохранить (например, course). */
  extra?: Record<string, string>;
}) {
  const href = (group?: string) => {
    const q = new URLSearchParams(extra);
    if (group) q.set("group", group);
    const s = q.toString();
    return s ? `${basePath}?${s}` : basePath;
  };
  const items = [
    { key: "all", label: "Все группы", href: href(), on: active === undefined },
    ...options.map((o) => ({
      key: o.id ?? NONE,
      label: o.name,
      href: href(o.id ?? NONE),
      on: active !== undefined && active === o.id,
    })),
  ];
  return (
    <nav aria-label="Группы" className="mt-4 flex flex-wrap gap-2">
      {items.map((i) => (
        <Link
          key={i.key}
          href={i.href}
          aria-current={i.on ? "page" : undefined}
          className={cn(
            "rounded-full border px-3.5 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
            i.on ? "border-ink bg-ink text-canvas" : "border-line bg-surface text-muted hover:text-ink",
          )}
        >
          {i.label}
        </Link>
      ))}
    </nav>
  );
}

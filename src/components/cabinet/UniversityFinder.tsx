"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import type { FullNeedUniversity } from "@content/admissions";
import { Badge, Card, Input } from "@/components/ui";

/** Поиск по списку вузов с полной финпомощью. */
export function UniversityFinder({ universities }: { universities: FullNeedUniversity[] }) {
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();
  const list = query ? universities.filter((u) => u.name.toLowerCase().includes(query)) : universities;

  return (
    <>
      <div className="relative max-w-md">
        <Input
          name="q"
          id="uni-search"
          label="Поиск"
          placeholder="Например: Yale или college"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          autoComplete="off"
          className="pl-11"
        />
        <Search aria-hidden="true" className="pointer-events-none absolute bottom-4 left-4 size-4 text-muted" />
      </div>
      <p className="mt-4 text-sm text-muted" aria-live="polite">
        Показано: {list.length} из {universities.length}
      </p>
      <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((u) => (
          <li key={u.name}>
            <Card padding="sm" className="flex h-full flex-col gap-3">
              <div className="flex items-start justify-between gap-3">
                <p className="font-medium text-ink">{u.name}</p>
                <Badge tone="outline" className="shrink-0">
                  {u.country}
                </Badge>
              </div>
              {u.note && <p className="text-sm leading-relaxed text-muted">{u.note}</p>}
              <Link
                href={`/dashboard/deadlines?university=${encodeURIComponent(u.name)}#add`}
                className="mt-auto inline-flex items-center gap-1.5 self-start rounded-full text-sm font-medium text-ink underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <Plus aria-hidden="true" className="size-4" /> В мои дедлайны
              </Link>
            </Card>
          </li>
        ))}
      </ul>
    </>
  );
}

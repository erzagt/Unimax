import { Download, FileText, Image as ImageIcon } from "lucide-react";
import { formatBytes, type SharedFile } from "@/lib/files";
import { cn } from "@/lib/utils";

/** Приложенные файлы со ссылками на скачивание. */
export function AttachedFiles({ files, className }: { files: SharedFile[]; className?: string }) {
  if (files.length === 0) return null;
  return (
    <ul className={cn("grid gap-2", className)}>
      {files.map((f) => {
        const Icon = f.type.startsWith("image/") ? ImageIcon : FileText;
        const inner = (
          <>
            <Icon aria-hidden="true" className="size-5 shrink-0 text-muted" />
            <span className="min-w-0 flex-1 truncate text-ink">{f.name}</span>
            <span className="shrink-0 text-xs text-muted tabular-nums">{formatBytes(f.size)}</span>
            {f.url && <Download aria-hidden="true" className="size-4 shrink-0 text-muted group-hover:text-ink" />}
          </>
        );
        return (
          <li key={f.path} className="min-w-0">
            {f.url ? (
              <a
                href={f.url}
                className="group flex items-center gap-3 rounded-2xl border border-line-strong px-3.5 py-2.5 text-sm transition-colors hover:border-ink"
              >
                {inner}
                <span className="sr-only">— скачать</span>
              </a>
            ) : (
              <span className="flex items-center gap-3 rounded-2xl border border-line-strong px-3.5 py-2.5 text-sm">{inner}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

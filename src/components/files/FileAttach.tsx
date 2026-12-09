"use client";

import { useRef, useState } from "react";
import { Loader2, Paperclip, X } from "lucide-react";
import { Button } from "@/components/ui";
import { getBrowserClient } from "@/lib/supabase/client";
import {
  FILE_ACCEPT,
  FILE_TYPES,
  fileExt,
  formatBytes,
  HOMEWORK_BUCKET,
  MAX_FILE_BYTES,
  MAX_FILES,
  type SharedFile,
} from "@/lib/files";
import { AttachedFiles } from "./AttachedFiles";

/**
 * Прикрепить файлы к работе: загружаются сразу в Storage (папка ученика),
 * в работу уходит только список. Сохранится список, когда ученик нажмёт «Отправить».
 */
export function FileAttach({
  userId,
  files,
  onChange,
  disabled,
}: {
  userId: string;
  files: SharedFile[];
  onChange: (files: SharedFile[]) => void;
  disabled?: boolean;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const full = files.length >= MAX_FILES;

  async function upload(list: FileList | null) {
    setError(null);
    const picked = [...(list ?? [])].slice(0, MAX_FILES - files.length);
    if (picked.length === 0) return;
    const sb = getBrowserClient();
    if (!sb) {
      setError("Загрузка сейчас недоступна.");
      return;
    }
    setBusy(true);
    const added: SharedFile[] = [];
    for (const file of picked) {
      const ext = fileExt(file.name);
      if (!ext) {
        setError(`«${file.name}»: подходят PDF, Word (doc, docx) и фото (jpg, png, heic).`);
        continue;
      }
      if (file.size > MAX_FILE_BYTES) {
        setError(`«${file.name}» больше 10 МБ. Сожми файл или раздели на части.`);
        continue;
      }
      const path = `${userId}/${crypto.randomUUID()}.${ext}`;
      const type = file.type || FILE_TYPES[ext];
      const { error: err } = await sb.storage.from(HOMEWORK_BUCKET).upload(path, file, { contentType: type, upsert: false });
      if (err) {
        console.error("[files] загрузка:", err.message);
        setError(`Не удалось загрузить «${file.name}». Попробуй ещё раз.`);
        continue;
      }
      added.push({ path, name: file.name.slice(0, 200), size: file.size, type, url: null });
    }
    setBusy(false);
    if (added.length) onChange([...files, ...added]);
  }

  return (
    <div className="grid gap-3">
      {files.length > 0 && (
        <ul className="grid gap-2">
          {files.map((f) => (
            <li key={f.path} className="flex items-center gap-2">
              <AttachedFiles files={[f]} className="min-w-0 flex-1" />
              <button
                type="button"
                onClick={() => onChange(files.filter((x) => x.path !== f.path))}
                disabled={disabled || busy}
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-muted hover:bg-line/60 hover:text-ink focus-visible:outline-2 focus-visible:outline-ink disabled:opacity-50"
              >
                <X aria-hidden="true" className="size-4" />
                <span className="sr-only">Убрать файл {f.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <input
          ref={input}
          type="file"
          accept={FILE_ACCEPT}
          multiple
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
          onChange={(e) => {
            void upload(e.target.files);
            e.target.value = "";
          }}
        />
        <Button
          type="button"
          variant="secondary"
          size="sm"
          disabled={disabled || busy || full}
          onClick={() => input.current?.click()}
          iconLeft={
            busy ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Paperclip className="size-4" aria-hidden="true" />
          }
        >
          {busy ? "Загружаем…" : "Прикрепить файл"}
        </Button>
        <p className="text-xs text-muted">
          PDF, Word или фото · до {formatBytes(MAX_FILE_BYTES)} · не больше {MAX_FILES} файлов
        </p>
      </div>
      {error && (
        <p role="alert" className="text-sm font-medium text-ink">
          {error}
        </p>
      )}
    </div>
  );
}

import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { HOMEWORK_BUCKET, type SharedFile, type StoredFile } from "@/lib/files";

/** Файлы принадлежат ученику и действительно загружены. */
export async function verifyFiles(userId: string, files: StoredFile[]) {
  if (files.length === 0) return true;
  if (new Set(files.map((f) => f.path)).size !== files.length) return false;
  if (!files.every((f) => f.path.startsWith(`${userId}/`))) return false;
  const bucket = createAdminClient().storage.from(HOMEWORK_BUCKET);
  const found = await Promise.all(
    files.map(async (f) => {
      const name = f.path.slice(userId.length + 1);
      const { data, error } = await bucket.list(userId, { search: name, limit: 5 });
      if (error) console.error("[files] проверка файла:", error.message);
      return Boolean(data?.some((o) => o.name === name));
    }),
  );
  return found.every(Boolean);
}

/** Удалить файлы, которых больше нет в работе (после пересдачи). */
export async function removeReplacedFiles(before: StoredFile[], after: StoredFile[]) {
  const keep = new Set(after.map((f) => f.path));
  const gone = before.map((f) => f.path).filter((p) => !keep.has(p));
  if (gone.length === 0) return;
  const { error } = await createAdminClient().storage.from(HOMEWORK_BUCKET).remove(gone);
  if (error) console.error("[files] не удалось удалить старые файлы:", error.message);
}

/**
 * Ссылки на скачивание на 1 час. Вызывать только для работ, которые текущий
 * пользователь уже имеет право видеть (проверено RLS-запросом выше).
 */
export async function signFiles(files: StoredFile[] | null | undefined): Promise<SharedFile[]> {
  const list = Array.isArray(files) ? files : [];
  if (list.length === 0) return [];
  const bucket = createAdminClient().storage.from(HOMEWORK_BUCKET);
  return Promise.all(
    list.map(async (f) => {
      // download добавляем сами: supabase-js кодирует имя файла дважды (кириллица ломается)
      const { data } = await bucket.createSignedUrl(f.path, 60 * 60);
      const url = data?.signedUrl ? `${data.signedUrl}&download=${encodeURIComponent(f.name)}` : null;
      return { ...f, url };
    }),
  );
}

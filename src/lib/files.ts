import { z } from "zod";

/** Файлы к домашкам: общие константы для браузера и сервера. */
export const HOMEWORK_BUCKET = "homework-files";
export const MAX_FILE_BYTES = 10 * 1024 * 1024;
export const MAX_FILES = 3;

/** Разрешённые расширения → тип файла. */
export const FILE_TYPES = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  heic: "image/heic",
} as const;
export type FileExt = keyof typeof FILE_TYPES;

export const FILE_ACCEPT = ".pdf,.doc,.docx,.jpg,.jpeg,.png,.webp,.heic,.heif";

/** Расширение по имени файла (jpeg → jpg, heif → heic) или null, если формат не подходит. */
export function fileExt(name: string): FileExt | null {
  const raw = name.toLowerCase().split(".").pop() ?? "";
  const ext = raw === "jpeg" ? "jpg" : raw === "heif" ? "heic" : raw;
  return ext in FILE_TYPES ? (ext as FileExt) : null;
}

export type StoredFile = { path: string; name: string; size: number; type: string };
/** Файл со ссылкой на скачивание (подписанной сервером). */
export type SharedFile = StoredFile & { url: string | null };

const UUID = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}";
const PATH_RE = new RegExp(`^${UUID}/${UUID}\\.(${Object.keys(FILE_TYPES).join("|")})$`);

export const storedFileSchema = z.object({
  path: z.string().regex(PATH_RE),
  name: z.string().trim().min(1).max(200),
  size: z.number().int().positive().max(MAX_FILE_BYTES),
  type: z.string().max(120),
});
export const filesSchema = z.array(storedFileSchema).max(MAX_FILES, `Не больше ${MAX_FILES} файлов`);

/** Список файлов из поля формы (JSON). */
export function parseFilesField(v: FormDataEntryValue | null): unknown {
  if (typeof v !== "string" || !v) return [];
  try {
    return JSON.parse(v);
  } catch {
    return null;
  }
}

export function formatBytes(n: number) {
  if (n < 1024 * 1024) return `${Math.max(1, Math.round(n / 1024))} КБ`;
  return `${(n / 1024 / 1024).toFixed(1).replace(/\.0$/, "").replace(".", ",")} МБ`;
}

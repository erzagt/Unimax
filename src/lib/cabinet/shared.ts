/**
 * Кабинет ученика: общие типы, подписи и работа с датами.
 * Модуль без секретов — используется и на сервере, и в клиентских формах.
 */
import type { Tone } from "@/components/ui";
import type { StoredFile } from "@/lib/files";
import { plural } from "@/lib/utils";

/** Часовой пояс школы: Казахстан, UTC+5. */
export const TIME_ZONE = "Asia/Almaty";
const TZ_OFFSET = "+05:00";

export const TRACKS = ["sat", "ec", "essay", "other"] as const;
export type Track = (typeof TRACKS)[number];
export const TRACK_LABELS: Record<Track, string> = {
  sat: "SAT",
  ec: "Активности (EC)",
  essay: "Эссе",
  other: "Общее",
};
/** Направления, которые админ назначает наставнику. «Общее» доступно всем наставникам. */
export const TEACHER_TRACKS: readonly Track[] = ["sat", "ec", "essay"];

export const TRACK_TONES: Record<Track, Exclude<Tone, "outline">> = {
  sat: "sat",
  ec: "ec",
  essay: "essay",
  other: "neutral",
};

/** Посещаемость урока. Пропуском для правила буткэмпа считается только «absent». */
export const ATTENDANCE_STATUSES = ["present", "late", "absent", "excused"] as const;
export type AttendanceStatus = (typeof ATTENDANCE_STATUSES)[number];
export const ATTENDANCE_LABELS: Record<AttendanceStatus, string> = {
  present: "Был",
  late: "Опоздал",
  absent: "Пропуск",
  excused: "Уважительная",
};
export const ATTENDANCE_TONES: Record<AttendanceStatus, Tone> = {
  present: "neutral",
  late: "outline",
  absent: "dark",
  excused: "outline",
};
/** Правило буткэмпа: столько пропусков без уважительной причины — исключение. */
export const ABSENCE_LIMIT = 2;

export const ROUNDS = ["ED", "ED2", "EA", "REA", "RD", "rolling", "scholarship", "other"] as const;
export type Round = (typeof ROUNDS)[number];
export const ROUND_LABELS: Record<Round, string> = {
  ED: "Early Decision",
  ED2: "Early Decision II",
  EA: "Early Action",
  REA: "Restrictive Early Action",
  RD: "Regular Decision",
  rolling: "Rolling",
  scholarship: "Стипендия / грант",
  other: "Другое",
};

export const DEADLINE_STATUSES = ["planned", "in_progress", "submitted"] as const;
export type DeadlineStatus = (typeof DEADLINE_STATUSES)[number];
export const DEADLINE_STATUS_LABELS: Record<DeadlineStatus, string> = {
  planned: "В планах",
  in_progress: "Готовлю",
  submitted: "Подано",
};

export type EssayStatus = "draft" | "submitted" | "reviewed";
export const ESSAY_STATUS_LABELS: Record<EssayStatus, string> = {
  draft: "Черновик",
  submitted: "На разборе",
  reviewed: "Разобрано",
};

export const ESSAY_TONES: Record<EssayStatus, Tone> = {
  draft: "outline",
  submitted: "neutral",
  reviewed: "essay",
};

export type SubmissionStatus = "submitted" | "reviewed";
export const SUBMISSION_STATUS_LABELS: Record<SubmissionStatus | "todo" | "overdue", string> = {
  todo: "Не сдано",
  overdue: "Просрочено",
  submitted: "Сдано, ждёт проверки",
  reviewed: "Проверено",
};

// ---------------------------------------------------------------------------
// Строки из БД
// ---------------------------------------------------------------------------

export type Lesson = {
  id: string;
  starts_at: string;
  duration_min: number;
  track: Track;
  title: string;
  location: string | null;
  materials: string | null;
  /** Группа (null — «Без группы»). Есть, если выбрано с LESSON_GROUP_COLUMNS. */
  group_id?: string | null;
};
export const LESSON_COLUMNS = "id, starts_at, duration_min, track, title, location, materials";
/** С группой — только когда миграция групп применена (loadGroups() не null). */
export const LESSON_GROUP_COLUMNS = `${LESSON_COLUMNS}, group_id`;

export type Assignment = {
  id: string;
  track: Track;
  title: string;
  body: string;
  due_at: string | null;
  created_at: string;
  /** Тест из банка вопросов (вместо текстового ответа). */
  mock_id: string | null;
  mock_mode: "full" | "rw" | "math" | null;
  group_id?: string | null;
};
export const ASSIGNMENT_COLUMNS = "id, track, title, body, due_at, created_at, mock_id, mock_mode";
/** Группа в формах «Обучения»: id (null — «Без группы») и название. */
export type GroupOption = { id: string | null; name: string };

export const ASSIGNMENT_GROUP_COLUMNS = `${ASSIGNMENT_COLUMNS}, group_id`;

export type Submission = {
  id: string;
  assignment_id: string;
  student_id: string;
  answer: string;
  link: string | null;
  status: SubmissionStatus;
  feedback: string | null;
  submitted_at: string;
  reviewed_at: string | null;
  /** Попытка теста, если задание — пробник. */
  attempt_id: string | null;
  /** Приложенные файлы (Storage `homework-files`). */
  files: StoredFile[];
};
export const SUBMISSION_COLUMNS =
  "id, assignment_id, student_id, answer, link, status, feedback, submitted_at, reviewed_at, attempt_id, files";

export type Essay = {
  id: string;
  student_id: string;
  title: string;
  prompt: string;
  body: string;
  status: EssayStatus;
  feedback: string | null;
  created_at: string;
  updated_at: string;
  submitted_at: string | null;
  reviewed_at: string | null;
};
export const ESSAY_COLUMNS =
  "id, student_id, title, prompt, body, status, feedback, created_at, updated_at, submitted_at, reviewed_at";

export type Deadline = {
  id: string;
  university: string;
  program: string | null;
  round: Round;
  due_on: string;
  status: DeadlineStatus;
  note: string | null;
};
export const DEADLINE_COLUMNS = "id, university, program, round, due_on, status, note";

// ---------------------------------------------------------------------------
// Даты (всё показываем по времени Казахстана)
// ---------------------------------------------------------------------------

const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("ru-RU", { timeZone: TIME_ZONE, ...o });
const dayFmt = fmt({ weekday: "long", day: "numeric", month: "long" });
const shortFmt = fmt({ day: "numeric", month: "long" });
const timeFmt = fmt({ hour: "2-digit", minute: "2-digit" });
const dateTimeFmt = fmt({ day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });
const partsFmt = new Intl.DateTimeFormat("en-CA", {
  timeZone: TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/** «понедельник, 4 января» */
export const formatDay = (iso: string) => dayFmt.format(new Date(iso));
/** «4 января» */
export const formatShort = (iso: string) => shortFmt.format(new Date(iso));
/** «18:30» */
export const formatTime = (iso: string) => timeFmt.format(new Date(iso));
/** «4 января, 18:30» */
export const formatDateTime = (iso: string) => dateTimeFmt.format(new Date(iso));

/** Ключ дня по времени Казахстана: «2027-01-04». */
export function dayKey(iso: string | Date) {
  const p = Object.fromEntries(partsFmt.formatToParts(new Date(iso)).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}`;
}

/** Значение для <input type="datetime-local"> по времени Казахстана. */
export function toLocalInput(iso: string | null | undefined) {
  if (!iso) return "";
  const p = Object.fromEntries(partsFmt.formatToParts(new Date(iso)).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}

/** «2027-01-04T18:30» (время Казахстана) → ISO. null, если строка некорректна. */
export function fromLocalInput(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) return null;
  const d = new Date(`${value}:00${TZ_OFFSET}`);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}

/** «2027-01-04» → «4 января 2027». */
export function formatDateOnly(value: string) {
  const d = new Date(`${value}T12:00:00${TZ_OFFSET}`);
  return new Intl.DateTimeFormat("ru-RU", { timeZone: TIME_ZONE, day: "numeric", month: "long", year: "numeric" }).format(d);
}

/** Сколько дней осталось до даты (по календарю Казахстана). Отрицательное — прошло. */
export function daysUntil(dateOnly: string, now = new Date()) {
  const today = Date.parse(`${dayKey(now)}T00:00:00Z`);
  const target = Date.parse(`${dateOnly}T00:00:00Z`);
  return Math.round((target - today) / 86_400_000);
}

/** Ссылка или адрес: ссылку показываем кнопкой. */
export const isUrl = (v: string | null | undefined): v is string => !!v && /^https?:\/\//i.test(v);

const BARE_DOMAIN = /^(?:www\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}(?:[/?#]\S*)?$/i;

/** Ссылка на урок: https://… или «голый» домен (meet.google.com/abc → https://meet.google.com/abc). */
export function lessonLink(location: string | null | undefined): string | null {
  const v = location?.trim();
  if (!v) return null;
  if (isUrl(v)) return v;
  return BARE_DOMAIN.test(v) ? `https://${v}` : null;
}

/** Короткая подпись ссылки: домен без www и «…», если есть путь. */
export function shortUrl(url: string) {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, "");
    return u.pathname.length > 1 || u.search ? `${host}/…` : host;
  } catch {
    return url;
  }
}

/** «1 ч 30 мин», «45 мин», «2 ч». */
export function formatDuration(min: number) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return [h ? `${h} ч` : "", m ? `${m} мин` : ""].filter(Boolean).join(" ");
}

/** Когда занятие относительно «сейчас»: идёт, скоро, сегодня, завтра, через N дней. */
export function lessonWhen(startsAt: string, durationMin: number, now: number) {
  const start = Date.parse(startsAt);
  const end = start + durationMin * 60_000;
  if (now >= end) return { kind: "past" as const, label: "Прошло" };
  if (now >= start) return { kind: "live" as const, label: "Идёт сейчас" };
  const mins = Math.round((start - now) / 60_000);
  if (mins <= 60) return { kind: "soon" as const, label: `Через ${Math.max(mins, 1)} мин` };
  const days = daysUntil(dayKey(startsAt), new Date(now));
  if (days === 0) {
    const h = Math.round(mins / 60);
    return { kind: "today" as const, label: `Через ${h} ч` };
  }
  if (days === 1) return { kind: "later" as const, label: "Завтра" };
  return { kind: "later" as const, label: `Через ${days} ${plural(days, ["день", "дня", "дней"])}` };
}

/** Количество слов в тексте эссе. */
export function wordCount(text: string) {
  const m = text.trim().match(/\S+/g);
  return m ? m.length : 0;
}

/** Статус задания для ученика с учётом сдачи и срока. */
export function homeworkState(a: Pick<Assignment, "due_at">, sub: Pick<Submission, "status"> | null | undefined, now = Date.now()) {
  if (sub) return sub.status;
  if (a.due_at && Date.parse(a.due_at) < now) return "overdue" as const;
  return "todo" as const;
}

export const HOMEWORK_STATE_TONES: Record<ReturnType<typeof homeworkState>, Tone> = {
  todo: "outline",
  overdue: "ec",
  submitted: "neutral",
  reviewed: "ielts",
};

/** Текущее время запроса (серверные компоненты рендерятся один раз на запрос). */
export function nowMs() {
  return Date.now();
}

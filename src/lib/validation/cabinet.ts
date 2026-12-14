import { z } from "zod";
import { filesSchema } from "@/lib/files";
import { ATTENDANCE_STATUSES, DEADLINE_STATUSES, fromLocalInput, lessonLink, ROUNDS, TRACKS } from "@/lib/cabinet/shared";

const text = (min: number, max: number, empty = "Заполните поле") =>
  z
    .string()
    .trim()
    .min(min, empty)
    .max(max, `Не больше ${max} символов`);

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Не больше ${max} символов`)
    .transform((v) => v || null);

const optionalUrl = z
  .string()
  .trim()
  .max(500, "Слишком длинная ссылка")
  .refine((v) => v === "" || /^https?:\/\/\S+$/i.test(v), "Ссылка должна начинаться с https://")
  .transform((v) => v || null);

const localDateTime = (required: boolean) =>
  z
    .string()
    .trim()
    .transform((v, ctx) => {
      if (!v) {
        if (required) ctx.addIssue({ code: "custom", message: "Укажите дату и время" });
        return null;
      }
      const iso = fromLocalInput(v);
      if (!iso) ctx.addIssue({ code: "custom", message: "Некорректная дата" });
      return iso;
    });

const trackSchema = z.enum(TRACKS, { error: "Выберите направление" });
/** Группа: uuid или пусто («Без группы»). */
const groupField = z.union([z.uuid(), z.literal("")], { error: "Выберите группу" }).transform((v) => v || null);

// ---------------------------------------------------------------------------
// Админ
// ---------------------------------------------------------------------------

export const lessonSchema = z.object({
  id: z.union([z.uuid(), z.literal("")]).transform((v) => v || null),
  title: text(1, 200, "Укажите тему занятия"),
  track: trackSchema,
  startsAt: localDateTime(true),
  durationMin: z.coerce.number({ error: "Укажите длительность" }).int().min(15, "Минимум 15 минут").max(600, "Максимум 600 минут"),
  // «meet.google.com/abc» без https:// тоже станет кнопкой
  location: optionalText(500).transform((v) => (v ? (lessonLink(v) ?? v) : v)),
  materials: optionalText(3000),
  group: groupField,
});

// Ссылка на урок: «meet.google.com/abc» без https:// тоже подойдёт.
const meetLink = (required: boolean) =>
  z
    .string()
    .trim()
    .max(500, "Слишком длинная ссылка")
    .transform((v, ctx) => {
      if (!v) {
        if (required) ctx.addIssue({ code: "custom", message: "Вставьте ссылку на урок" });
        return null;
      }
      const url = lessonLink(v);
      if (!url) ctx.addIssue({ code: "custom", message: "Нужна ссылка, например meet.google.com/abc-defg-hij" });
      return url;
    });

/** Готовое расписание буткэмпа: какие месяцы создать и ссылка Meet для каждого. */
export const scheduleTemplateSchema = z.object({
  tracks: z.array(z.enum(["sat", "essay", "ec"])).min(1, "Отметьте хотя бы один месяц"),
  linkSat: meetLink(false),
  linkEssay: meetLink(false),
  linkEc: meetLink(false),
  group: groupField,
});

/** Новая ссылка для всех будущих занятий направления. */
export const trackLinkSchema = z.object({
  track: trackSchema,
  link: meetLink(true),
  group: groupField,
});

/** Отметки урока: id ученика → статус; пустой статус — снять отметку. */
export const attendanceSchema = z.object({
  lessonId: z.uuid(),
  marks: z
    .array(z.object({ studentId: z.uuid(), status: z.union([z.enum(ATTENDANCE_STATUSES), z.literal("")]) }))
    .max(200),
});

/** Отчёт для родителей: этап курса и комментарий наставника. */
export const reportCreateSchema = z.object({
  studentId: z.uuid(),
  stage: z.enum(["start", "middle", "end", "other"], { error: "Выберите этап" }),
  comment: optionalText(4000),
});

export const reportCommentSchema = z.object({
  id: z.uuid(),
  comment: optionalText(4000),
});

export const assignmentSchema = z.object({
  id: z.union([z.uuid(), z.literal("")]).transform((v) => v || null),
  title: text(1, 200, "Укажите название задания"),
  track: trackSchema,
  body: z.string().trim().max(5000, "Не больше 5000 символов"),
  dueAt: localDateTime(false),
  // Тест из банка вопросов: id пробника и что проходить
  mockId: z.union([z.uuid(), z.literal("")]).transform((v) => v || null),
  mockMode: z.union([z.enum(["full", "rw", "math"]), z.literal("")]).transform((v) => v || null),
  group: groupField,
});

export const reviewSchema = z.object({
  id: z.uuid(),
  feedback: text(1, 20000, "Напишите отзыв"),
});

export const idSchema = z.object({ id: z.uuid() });

// ---------------------------------------------------------------------------
// Группы (только админ)
// ---------------------------------------------------------------------------

export const groupSchema = z.object({
  id: z.union([z.uuid(), z.literal("")]).transform((v) => v || null),
  name: text(1, 80, "Назовите группу, например «Январь · группа A»"),
});

/** Состав группы: отмеченные ученики и наставники. */
export const groupMembersSchema = z.object({
  id: z.uuid(),
  students: z.array(z.uuid()).max(300),
  teachers: z.array(z.uuid()).max(50),
});

// ---------------------------------------------------------------------------
// Ученик
// ---------------------------------------------------------------------------

export const homeworkSchema = z
  .object({
    assignmentId: z.uuid(),
    answer: z.string().trim().max(20000, "Не больше 20 000 символов"),
    link: optionalUrl,
    files: filesSchema,
  })
  .refine((v) => v.answer.length > 0 || v.link || v.files.length > 0, {
    message: "Напиши ответ, прикрепи файл или добавь ссылку",
    path: ["answer"],
  });

export const essaySchema = z.object({
  id: z.union([z.uuid(), z.literal("")]).transform((v) => v || null),
  title: text(1, 200, "Назови эссе, например «Common App — личное эссе»"),
  prompt: z.string().trim().max(1500, "Не больше 1500 символов"),
  body: z.string().max(30000, "Текст слишком длинный (до 30 000 символов)"),
  intent: z.enum(["save", "submit"]),
});

export const deadlineSchema = z.object({
  university: text(1, 150, "Укажите вуз или программу"),
  program: optionalText(150),
  round: z.enum(ROUNDS, { error: "Выберите тип дедлайна" }),
  dueOn: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Укажите дату")
    .refine((v) => {
      const y = Number(v.slice(0, 4));
      return y >= 2024 && y <= 2035 && !Number.isNaN(Date.parse(v));
    }, "Некорректная дата"),
  note: optionalText(1000),
});

export const deadlineStatusSchema = z.object({
  id: z.uuid(),
  status: z.enum(DEADLINE_STATUSES),
});

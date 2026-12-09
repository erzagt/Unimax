import { z } from "zod";
import { filesSchema } from "@/lib/files";
import { satAnswersSchema } from "./sat";

const stepId = z.string().regex(/^[a-z0-9-]{1,20}$/);

/** Сдача теста шага курса. */
export const coursePracticeSchema = z.object({
  stepId,
  answers: satAnswersSchema,
});

/** Сдача письменного задания шага. Чеклист: номер пункта → «нет / частично / да». */
export const courseWorkSchema = z
  .object({
    stepId,
    body: z.string().trim().max(15000, "Слишком длинный текст: не больше 15 000 символов."),
    checklist: z
      .record(z.string().regex(/^\d{1,2}$/), z.enum(["no", "partly", "yes"]))
      .refine((v) => Object.keys(v).length <= 20, "Слишком много пунктов"),
    files: filesSchema.default([]),
  })
  .refine((v) => v.body.length > 0 || v.files.length > 0, {
    message: "Задание пустое — напиши текст или прикрепи файл.",
    path: ["body"],
  });

import { z } from "zod";
import { DOMAIN_SKILLS, IMAGE_PATH_RE, SECTION_DOMAINS } from "@/lib/sat/bank-shared";
import { parseNumeric, SPR_PATTERN } from "@/lib/sat/score";
import type { Domain, Skill } from "@/lib/sat/types";

const text = (min: number, max: number, empty = "Заполните поле") =>
  z.string().trim().min(min, empty).max(max, `Не больше ${max} символов`);

const minutes = z.coerce
  .number({ error: "Укажите минуты" })
  .int("Целое число минут")
  .min(1, "Минимум 1 минута")
  .max(180, "Максимум 180 минут");

export const mockSchema = z.object({
  id: z.union([z.uuid(), z.literal("")]).transform((v) => v || null),
  title: text(1, 200, "Назовите пробник"),
  description: z.string().trim().max(2000, "Не больше 2000 символов"),
  rwMinutes: minutes,
  mathMinutes: minutes,
});

export const mockFlagSchema = z.object({
  id: z.uuid(),
  value: z.enum(["0", "1"]).transform((v) => v === "1"),
});

const optionalInt = z
  .union([z.literal(""), z.coerce.number().int().min(1).max(10000)])
  .transform((v) => (v === "" ? null : v));

export const questionSchema = z
  .object({
    id: z.union([z.uuid(), z.literal("")]).transform((v) => v || null),
    mockId: z.uuid(),
    section: z.enum(["rw", "math"]),
    domain: z.string(),
    skill: z.string(),
    difficulty: z.enum(["easy", "medium", "hard"]),
    passage: z.string().trim().max(6000, "Не больше 6000 символов"),
    prompt: text(1, 2000, "Напишите вопрос"),
    kind: z.enum(["mcq", "spr"]),
    choiceA: z.string().trim().max(1000, "Не больше 1000 символов"),
    choiceB: z.string().trim().max(1000, "Не больше 1000 символов"),
    choiceC: z.string().trim().max(1000, "Не больше 1000 символов"),
    choiceD: z.string().trim().max(1000, "Не больше 1000 символов"),
    letter: z.string(),
    spr: z.string().trim(),
    explanation: z.string().trim().max(5000, "Не больше 5000 символов"),
    imagePath: z.union([z.literal(""), z.string().regex(IMAGE_PATH_RE, "Загрузите картинку заново")]),
    imageAlt: z.string().trim().max(500, "Не больше 500 символов"),
    imageWidth: optionalInt,
    imageHeight: optionalInt,
  })
  .superRefine((v, ctx) => {
    if (!SECTION_DOMAINS[v.section].includes(v.domain as Domain)) {
      ctx.addIssue({ code: "custom", path: ["domain"], message: "Выберите тему из этого раздела" });
    } else if (!DOMAIN_SKILLS[v.domain as Domain].includes(v.skill as Skill)) {
      ctx.addIssue({ code: "custom", path: ["skill"], message: "Выберите навык из этой темы" });
    }
    if (v.section === "rw" && v.kind === "spr") {
      ctx.addIssue({ code: "custom", path: ["kind"], message: "В Reading and Writing ответы только с вариантами" });
    }
    if (v.kind === "mcq") {
      for (const k of ["choiceA", "choiceB", "choiceC", "choiceD"] as const) {
        if (!v[k]) ctx.addIssue({ code: "custom", path: [k], message: "Заполните вариант" });
      }
      if (!["A", "B", "C", "D"].includes(v.letter)) {
        ctx.addIssue({ code: "custom", path: ["letter"], message: "Отметьте правильный вариант" });
      }
    } else if (!SPR_PATTERN.test(v.spr) || parseNumeric(v.spr) === null) {
      ctx.addIssue({
        code: "custom",
        path: ["spr"],
        message: "Число, десятичная через точку или дробь через / (до 5 символов, минус — шестой)",
      });
    }
    if (v.imagePath && (!v.imageWidth || !v.imageHeight)) {
      ctx.addIssue({ code: "custom", path: ["imagePath"], message: "Загрузите картинку заново" });
    }
  });

export const questionMoveSchema = z.object({
  id: z.uuid(),
  dir: z.enum(["up", "down"]),
});

import { z } from "zod";
import { satAnswersSchema } from "./sat";

/** Сдача практики шага курса. */
export const coursePracticeSchema = z.object({
  stepId: z.string().regex(/^[a-z0-9-]{1,20}$/),
  answers: satAnswersSchema,
});

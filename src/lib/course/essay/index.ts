import "server-only";
import type { CourseStep } from "../build";
import { essay01 } from "./e01";
import { essay02 } from "./e02";
import { essay03 } from "./e03";
import { essay04 } from "./e04";
import { essay05 } from "./e05";
import { essay06 } from "./e06";
import { essay07 } from "./e07";
import { essay08 } from "./e08";
import { essay09 } from "./e09";
import { essay10 } from "./e10";
import { essay11 } from "./e11";
import { essay12 } from "./e12";

/**
 * Курс эссе: шаги по урокам февраля (уроки 14–25 силлабуса). Методы — общие приёмы
 * преподавания письма, изложены своими словами; все примеры написаны для курса.
 * Эссе пишет только ученик: в шаге — теория, тест на понимание и задание с откликом наставника.
 */
export const ESSAY_STEPS: CourseStep[] = [
  essay01, essay02, essay03, essay04, essay05, essay06, essay07, essay08, essay09, essay10, essay11, essay12,
];

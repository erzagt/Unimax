import "server-only";
import type { CourseStep } from "../build";
import { ec01 } from "./ec01";
import { ec02 } from "./ec02";
import { ec03 } from "./ec03";
import { ec04 } from "./ec04";
import { ec05 } from "./ec05";
import { ec06 } from "./ec06";
import { ec07 } from "./ec07";
import { ec08 } from "./ec08";
import { ec09 } from "./ec09";
import { ec10 } from "./ec10";
import { ec11 } from "./ec11";
import { ec12 } from "./ec12";
import { ec13 } from "./ec13";
import { ec14 } from "./ec14";

/**
 * Курс активностей: шаги по урокам марта (уроки 26–39 силлабуса). Теория своими словами,
 * тест на понимание и задание с откликом наставника направления «Активности» (ec).
 * Лимиты Common App (10 активностей, описание 150 символов, 5 наград по 100) — проверять каждый сезон.
 */
export const EC_STEPS: CourseStep[] = [ec01, ec02, ec03, ec04, ec05, ec06, ec07, ec08, ec09, ec10, ec11, ec12, ec13, ec14];

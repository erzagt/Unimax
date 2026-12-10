import "server-only";
import type { Question } from "@/lib/sat/types";
import { RW_SET_1 } from "./set-01";
import { RW_SET_2 } from "./set-02";
import { RW_SET_3 } from "./set-03";
import { RW_SET_4 } from "./set-04";
import { RW_SET_5 } from "./set-05";
import { RW_SET_6 } from "./set-06";
import { RW_SET_7 } from "./set-07";
import { RW_SET_8 } from "./set-08";
import { RW_SET_9 } from "./set-09";
import { RW_SET_10 } from "./set-10";
import { RW_SET_11 } from "./set-11";
import { RW_SET_12 } from "./set-12";
import { RW_SET_13 } from "./set-13";
import { RW_SET_14 } from "./set-14";
import { RW_SET_15 } from "./set-15";
import { RW_SET_16 } from "./set-16";
import { RW_SET_17 } from "./set-17";
import { RW_SET_18 } from "./set-18";
import { RW_SET_19 } from "./set-19";

/**
 * Задачи Reading and Writing для тренировки дня — написаны вручную, оригинальные, в стиле SAT.
 * Не пересекаются с пробниками (supabase/mocks) и практикой курса. Новая партия — новый файл set-NN.ts.
 * id — `rw-<навык>-NNN`, не меняются после публикации (по ним хранятся ответы учеников).
 */
export const RW_ITEMS: Question[] = [...RW_SET_1, ...RW_SET_2, ...RW_SET_3, ...RW_SET_4, ...RW_SET_5, ...RW_SET_6, ...RW_SET_7, ...RW_SET_8, ...RW_SET_9, ...RW_SET_10, ...RW_SET_11, ...RW_SET_12, ...RW_SET_13, ...RW_SET_14, ...RW_SET_15, ...RW_SET_16, ...RW_SET_17, ...RW_SET_18, ...RW_SET_19];

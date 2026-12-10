import "server-only";
import { ADVANCED } from "./advanced";
import { ALGEBRA } from "./algebra";
import { DATA } from "./data";
import { GEOMETRY } from "./geometry";
import type { Generator } from "./helpers";

export type { Generator } from "./helpers";
export { MATH_WRITTEN } from "./written";

/** Все генераторы Math тренировки дня. id генераторов не менять — по ним хранятся ответы учеников. */
export const MATH_GENERATORS: Generator[] = [...ALGEBRA, ...ADVANCED, ...DATA, ...GEOMETRY];

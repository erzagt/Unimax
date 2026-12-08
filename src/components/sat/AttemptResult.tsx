"use client";

import type { PublicSection } from "@/lib/sat/types";
import { SatResult } from "./SatResult";
import type { Finished } from "./SatTest";

/** Прошлая попытка в кабинете: результат и разбор без формы контакта. */
export function AttemptResult({ sections, finished }: { sections: PublicSection[]; finished: Finished }) {
  return <SatResult sections={sections} finished={finished} onUnlocked={() => {}} onRestart={() => {}} cabinet />;
}

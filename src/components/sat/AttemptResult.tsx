"use client";

import type { PublicSection } from "@/lib/sat/types";
import type { MockConfig } from "./MockIntro";
import { SatResult } from "./SatResult";
import type { Finished } from "./SatTest";

/** Прошлая попытка в кабинете: результат и разбор без формы контакта. */
export function AttemptResult({
  sections,
  finished,
  mock,
  staff,
}: {
  sections: PublicSection[];
  finished: Finished;
  mock?: Pick<MockConfig, "title" | "backHref" | "backLabel" | "assignmentId">;
  staff?: boolean;
}) {
  return (
    <SatResult sections={sections} finished={finished} onUnlocked={() => {}} onRestart={() => {}} cabinet mock={mock} staff={staff} />
  );
}

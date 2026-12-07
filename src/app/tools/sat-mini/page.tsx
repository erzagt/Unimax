import type { Metadata } from "next";
import { site } from "@content/site";
import { SatTest } from "@/components/sat/SatTest";
import { RW_DIAGNOSTIC_ID, RW_DIAGNOSTIC_MINUTES, rwDiagnostic, toPublic } from "@/lib/sat/rw-diagnostic";

export const metadata: Metadata = {
  title: `Мини-пробник SAT Reading & Writing — ${site.name}`,
  description:
    "Бесплатный мини-пробник SAT: 27 оригинальных вопросов Reading & Writing за 32 минуты. Число верных ответов и ориентировочный балл — сразу, разбор каждого вопроса на русском.",
};

/** Страница статическая: в браузер уходят только вопросы без ответов. */
export default function SatMiniPage() {
  return <SatTest testId={RW_DIAGNOSTIC_ID} minutes={RW_DIAGNOSTIC_MINUTES} questions={toPublic(rwDiagnostic)} />;
}

import type { Metadata } from "next";
import { site } from "@content/site";
import { SatTest } from "@/components/sat/SatTest";
import { publicSections } from "@/lib/sat/tests";

export const metadata: Metadata = {
  title: `Мини-пробник SAT — ${site.name}`,
  description:
    "Бесплатный мини-пробник SAT: оригинальные вопросы Reading & Writing и Math в формате цифрового экзамена. Ориентировочный балл сразу, разбор каждого вопроса на русском.",
};

/** Страница статическая: в браузер уходят только вопросы без ответов. */
export default function SatMiniPage() {
  return <SatTest sections={publicSections()} />;
}

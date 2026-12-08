import type { FreeTool } from "./types";

/** Бесплатные инструменты (лид-магниты). Готовые — без `soon`. */
export const allFreeTools: FreeTool[] = [
  {
    id: "essay-check",
    href: "/tools/essay-check",
    title: "ИИ-проверка эссе",
    description:
      "Оценки по структуре, истории, языку и теме, сильные стороны и конкретные улучшения. Без переписывания — только обратная связь.",
    icon: "pen",
    tone: "essay",
    meta: "До 650 слов",
    soon: true,
  },
  {
    id: "sat-mini",
    href: "/tools/sat-mini",
    title: "Мини-пробник SAT",
    description:
      "Оригинальные вопросы Reading & Writing и Math в формате цифрового SAT. В конце — ориентировочный балл из 1600 и разбор каждого вопроса.",
    icon: "timer",
    tone: "sat",
    meta: "до 67 минут",
  },
  {
    id: "chances",
    href: "/tools/chances",
    title: "Калькулятор шансов",
    description: "Введи баллы, GPA и активности — получи список вузов «мечта / реально / надёжно». Это оценка, а не гарантия.",
    icon: "target",
    tone: "ec",
    meta: "5 минут",
    soon: true,
  },
];

/** Только готовые инструменты — для списков на сайте и в кабинете. */
export const freeTools = allFreeTools.filter((t) => !t.soon);

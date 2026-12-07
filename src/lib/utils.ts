import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Склеивает классы Tailwind и убирает конфликтующие. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Строка — заглушка вида «[...]», которую нужно заменить реальными данными. */
export function isPlaceholder(value: string | null | undefined) {
  return !value || /^\[.*\]$/.test(value.trim());
}

/** Русское склонение по числу: plural(22, ["вопрос", "вопроса", "вопросов"]) → "вопроса". */
export function plural(n: number, [one, few, many]: [string, string, string]) {
  const d = n % 10;
  const h = n % 100;
  if (d === 1 && h !== 11) return one;
  if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return few;
  return many;
}

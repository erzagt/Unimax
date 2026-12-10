import type { PracticeReview } from "@/lib/course/types";
import type { PublicQuestion, SectionId, Skill } from "@/lib/sat/types";

/** Задач в наборе дня. */
export const PRACTICE_DAILY = 15;
/** Из них — по слабым навыкам (остальные вперемешку). */
export const PRACTICE_WEAK = 10;
/** Ошибок с прошлых дней, которые возвращаются на повтор. */
export const PRACTICE_REVIEW = 3;
/** Через сколько дней ошибка возвращается. */
export const PRACTICE_REVIEW_AFTER = 3;

/** Режим тренировки: «Микс дня» или один навык. */
export type PracticeMode = "mix" | Skill;

export type PracticeCard = {
  q: PublicQuestion;
  /** Сегодняшний ответ с разбором — если уже решена. */
  review: PracticeReview | null;
  /** Задача вернулась на повтор после ошибки. */
  repeat: boolean;
};

export type PracticeSkillOption = { skill: Skill; label: string; section: SectionId };

export type PracticeAnswerResult = ({ ok: true } & PracticeReview) | { ok: false; error: string };

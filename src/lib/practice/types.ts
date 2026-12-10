import type { PracticeReview } from "@/lib/course/types";
import type { PublicQuestion, Skill } from "@/lib/sat/types";
import type { TopicGroup, TopicId } from "./topics";

/** Задач в наборе дня. */
export const PRACTICE_DAILY = 15;
/** Из них — по слабым навыкам (остальные вперемешку). */
export const PRACTICE_WEAK = 10;
/** Ошибок с прошлых дней, которые возвращаются на повтор. */
export const PRACTICE_REVIEW = 3;
/** Через сколько дней ошибка возвращается. */
export const PRACTICE_REVIEW_AFTER = 3;

/** Режим тренировки: «Микс дня», одна тема (подтип College Board) или все темы крупного навыка (`s:<навык>`). */
export type PracticeMode = "mix" | TopicId | `s:${Skill}`;

export type PracticeCard = {
  q: PublicQuestion;
  /** Сегодняшний ответ с разбором — если уже решена. */
  review: PracticeReview | null;
  /** Задача вернулась на повтор после ошибки. */
  repeat: boolean;
  topic: TopicId | null;
};

export type PracticeTopicOption = { id: TopicId; label: string; group: TopicGroup };

export type PracticeAnswerResult = ({ ok: true } & PracticeReview) | { ok: false; error: string };

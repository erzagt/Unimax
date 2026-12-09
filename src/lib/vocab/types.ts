/** Слово SAT Vocab. Модуль без секретов — используется и в браузере. */
export type VocabWord = {
  /** Ключ — слово в нижнем регистре. */
  key: string;
  word: string;
  /** Часть речи: v., n., adj., adv. */
  pos: string;
  /** Определение на английском (простыми словами). */
  def: string;
  /** Перевод на русский. */
  ru: string;
  /** Пример предложения. */
  ex: string;
};

export type VocabStatus = "learning" | "known";

/** Карточка дня: слово и откуда оно в колоде. */
export type DeckCard = VocabWord & { kind: "new" | "review" };

export const DAILY_NEW = 10;
export const DAILY_REVIEW = 5;

export const POS_LABELS: Record<string, string> = {
  "v.": "глагол",
  "n.": "существительное",
  "adj.": "прилагательное",
  "adv.": "наречие",
};

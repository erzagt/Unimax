/**
 * Словарь SAT Vocab: 384 слова. Определения, переводы и примеры написаны для UniMax.
 * Части по буквам — в words-*.ts. Модуль без секретов (используется и в браузере).
 */
import type { VocabWord } from "./types";
import { WORDS_A_C } from "./words-a-c";
import { WORDS_D_I } from "./words-d-i";
import { WORDS_L_P } from "./words-l-p";
import { WORDS_Q_W } from "./words-q-w";

/** [слово, часть речи, определение, перевод, пример] */
export type WordRow = readonly [string, string, string, string, string];

export const VOCAB: VocabWord[] = [...WORDS_A_C, ...WORDS_D_I, ...WORDS_L_P, ...WORDS_Q_W].map(([word, pos, def, ru, ex]) => ({
  key: word.toLowerCase(),
  word,
  pos,
  def,
  ru,
  ex,
}));

export const VOCAB_BY_KEY = new Map(VOCAB.map((w) => [w.key, w]));

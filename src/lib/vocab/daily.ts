import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { dayKey } from "@/lib/cabinet/shared";
import { DAILY_NEW, DAILY_REVIEW, type DeckCard, type VocabStatus } from "./types";
import { VOCAB, VOCAB_BY_KEY } from "./words";

export type ProgressRow = {
  word: string;
  status: VocabStatus;
  first_seen: string;
  last_seen: string | null;
  seen_count: number;
  known_at: string | null;
};
const COLUMNS = "word, status, first_seen, last_seen, seen_count, known_at";

/** Хэш строки → 32-битное число (FNV-1a). */
function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Личный порядок слов ученика: перемешивание с зерном из его id. У каждого свой, но постоянный. */
export function personalOrder(userId: string): string[] {
  let a = hash(userId) || 1;
  const rand = () => {
    // mulberry32
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const keys = VOCAB.map((w) => w.key);
  for (let i = keys.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [keys[i], keys[j]] = [keys[j], keys[i]];
  }
  return keys;
}

export async function loadProgress(userId: string): Promise<ProgressRow[]> {
  const { data, error } = await createAdminClient().from("vocab_progress").select(COLUMNS).eq("user_id", userId);
  if (error) throw new Error(error.message);
  return (data ?? []) as ProgressRow[];
}

export type Deck = {
  day: string;
  /** Карточки, которые сегодня ещё не пройдены. */
  cards: DeckCard[];
  /** Сколько карточек дня уже пройдено (новые с ответом + повторы, отвеченные сегодня). */
  done: number;
  total: number;
  known: number;
  /** Слов, которые ученик ещё ни разу не видел. */
  unseen: number;
};

/**
 * Колода дня: новые слова этого дня (до DAILY_NEW, по личному порядку, без уже открытых)
 * и до DAILY_REVIEW слов «ещё учу» с прошлых дней, давно не повторявшихся.
 * Новые слова дня закрепляются в таблице при первом открытии — колода не меняется в течение дня.
 */
export async function loadDeck(userId: string, now = new Date()): Promise<Deck> {
  const day = dayKey(now);
  const dayStart = Date.parse(`${day}T00:00:00+05:00`);
  let rows = await loadProgress(userId);
  const seen = new Set(rows.map((r) => r.word));

  const todayNew = rows.filter((r) => r.first_seen === day);
  if (todayNew.length < DAILY_NEW) {
    const fresh = personalOrder(userId)
      .filter((k) => !seen.has(k))
      .slice(0, DAILY_NEW - todayNew.length);
    if (fresh.length) {
      const { error } = await createAdminClient()
        .from("vocab_progress")
        .upsert(
          fresh.map((word) => ({ user_id: userId, word, status: "learning", first_seen: day })),
          { onConflict: "user_id,word", ignoreDuplicates: true },
        );
      if (error) throw new Error(error.message);
      // Не перечитываем таблицу: Next.js в рамках одной отрисовки отдаёт тот же (старый) ответ
      // на одинаковый запрос. Добавляем только что открытые слова сами.
      rows = [
        ...rows,
        ...fresh.map((word) => ({ word, status: "learning" as const, first_seen: day, last_seen: null, seen_count: 0, known_at: null })),
      ];
    }
  }

  const answeredToday = (r: ProgressRow) => r.last_seen != null && Date.parse(r.last_seen) >= dayStart;
  const newRows = rows.filter((r) => r.first_seen === day);
  // Повторы: «ещё учу» с прошлых дней, сначала самые давние
  const reviewPool = rows
    .filter((r) => r.status === "learning" && r.first_seen < day)
    .sort((x, y) => (x.last_seen ?? "").localeCompare(y.last_seen ?? ""));
  const reviewedToday = reviewPool.filter(answeredToday);
  const reviewDue = reviewPool.filter((r) => !answeredToday(r)).slice(0, Math.max(0, DAILY_REVIEW - reviewedToday.length));

  const card = (r: ProgressRow, kind: DeckCard["kind"]): DeckCard[] => {
    const w = VOCAB_BY_KEY.get(r.word);
    return w ? [{ ...w, kind }] : [];
  };
  const pendingNew = newRows.filter((r) => r.seen_count === 0 && r.status === "learning");
  const cards = [...pendingNew.flatMap((r) => card(r, "new")), ...reviewDue.flatMap((r) => card(r, "review"))];
  const done = newRows.length - pendingNew.length + reviewedToday.length;

  return {
    day,
    cards,
    done,
    total: done + cards.length,
    known: rows.filter((r) => r.status === "known").length,
    unseen: VOCAB.length - rows.length,
  };
}

/**
 * Текст вопроса из банка → блоки теста. В банке текст хранится одной строкой,
 * а в нём можно разметить:
 *   • заметки ученика (Rhetorical Synthesis) — строки, начинающиеся с «• »;
 *   • таблицу — строки «| a | b |», первая — заголовки; над ней «Table: название»,
 *     под ней (необязательно) «Note: …».
 * Остальное остаётся обычным текстом. Модуль без секретов: работает и в браузере.
 */
import type { DataTable, PublicQuestion } from "./types";

const BULLET_RE = /^\s*[•·▪◦]\s+(.*)$/;
const ROW_RE = /^\s*\|(.*)\|\s*$/;
const RULE_RE = /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/;
const TITLE_RE = /^\s*(?:table|таблица)\s*:\s*(.*)$/i;
const NOTE_RE = /^\s*(?:note|примечание)\s*:\s*(.*)$/i;
const NOTES_INTRO_RE = /taken the following notes|сделал(?:а)? такие заметки/i;

const cells = (line: string) => (ROW_RE.exec(line)?.[1] ?? "").split("|").map((c) => c.trim());

export function passageParts(passage: string): Pick<PublicQuestion, "passages" | "notes" | "table"> {
  const lines = passage.replace(/\r\n?/g, "\n").split("\n");
  const rest: string[] = [];
  let table: DataTable | undefined;
  const notes: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!table && ROW_RE.test(line)) {
      const block: string[] = [];
      while (i < lines.length && (ROW_RE.test(lines[i]) || RULE_RE.test(lines[i]))) {
        if (!RULE_RE.test(lines[i])) block.push(lines[i]);
        i++;
      }
      // Название — последняя непустая строка «Table: …» перед таблицей
      let title = "";
      for (let k = rest.length - 1; k >= 0; k--) {
        if (!rest[k].trim()) continue;
        const t = TITLE_RE.exec(rest[k]);
        if (t) {
          title = t[1].trim();
          rest.splice(k, 1);
        }
        break;
      }
      let note: string | undefined;
      while (i < lines.length && !lines[i].trim()) i++;
      const n = i < lines.length ? NOTE_RE.exec(lines[i]) : null;
      if (n) note = n[1].trim();
      else i--;
      const [headers = [], ...rows] = block.map(cells);
      if (headers.length > 0) table = { title, headers, rows, ...(note ? { note } : {}) };
      continue;
    }
    const b = BULLET_RE.exec(line);
    if (b) notes.push(b[1].trim());
    rest.push(line);
  }

  // Заметки — только если текст целиком из них (вступление «While researching…» рисует сам тест)
  const plain = rest.filter((l) => l.trim() && !BULLET_RE.test(l) && !NOTES_INTRO_RE.test(l));
  const useNotes = notes.length >= 2 && plain.length === 0;
  const text = (useNotes ? [] : rest).join("\n").replace(/\n{3,}/g, "\n\n").trim();

  return {
    passages: text ? [{ text }] : [],
    ...(useNotes ? { notes } : {}),
    ...(table ? { table } : {}),
  };
}

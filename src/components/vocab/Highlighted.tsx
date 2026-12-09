import { Fragment } from "react";

/** Основа слова для подсветки в примере: abate → abat (abated, abating), study → stud. */
function stem(word: string) {
  const w = word.toLowerCase();
  if (w.length > 5 && /(e|y)$/.test(w)) return w.slice(0, -1);
  return w;
}

/** Пример с выделенным словом (учитывает формы: -s, -ed, -ing, -ly…). */
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function Highlighted({ text, word }: { text: string; word: string }) {
  let re = new RegExp(`(\\b${escape(stem(word))}[a-z]*)`, "gi");
  // Неправильные формы (overcome → overcame, withdraw → withdrew): ищем по началу слова
  if (!re.test(text)) re = new RegExp(`(\\b${escape(word.toLowerCase().slice(0, Math.max(4, word.length - 3)))}[a-z]*)`, "gi");
  re.lastIndex = 0;
  const parts = text.split(re);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <b key={i} className="font-semibold text-ink not-italic">
            {p}
          </b>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}

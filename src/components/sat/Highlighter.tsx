"use client";

import { Eraser, Highlighter as HighlighterIcon } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

/**
 * Маркер для текстов Reading and Writing, как в Bluebook: выдели фрагмент — появится панель с цветами.
 * Нажатие на уже выделенное место — поменять цвет или убрать.
 *
 * Выделения рисуются через CSS Custom Highlight API (`::highlight(...)` в globals.css), поэтому разметку
 * React не трогаем. Хранятся как смещения в тексте блока — в sessionStorage по ключу вопроса.
 * Браузер без поддержки API просто показывает текст без маркера.
 */

export const HL_COLORS = [
  { id: "yellow", label: "Жёлтый" },
  { id: "green", label: "Зелёный" },
  { id: "blue", label: "Голубой" },
  { id: "pink", label: "Розовый" },
] as const;
type Color = (typeof HL_COLORS)[number]["id"];
type Mark = { s: number; e: number; c: Color };

const STORAGE = "unimax:hl:";

// ── общий реестр: имена ::highlight() глобальные, а блоков с маркером на странице может быть несколько
const registry = new Map<string, Map<Color, Range[]>>();
function publish() {
  if (!supported()) return;
  for (const { id } of HL_COLORS) {
    const all: Range[] = [];
    for (const byColor of registry.values()) all.push(...(byColor.get(id) ?? []));
    if (all.length) CSS.highlights.set(`hl-${id}`, new Highlight(...all));
    else CSS.highlights.delete(`hl-${id}`);
  }
}

function supported() {
  return typeof CSS !== "undefined" && "highlights" in CSS && typeof Highlight !== "undefined";
}

// ── смещения ⇄ DOM
function textNodes(root: Node) {
  const out: Text[] = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) out.push(n as Text);
  return out;
}

function offsetOf(root: Node, node: Node, offset: number): number | null {
  if (!root.contains(node)) return null;
  const r = document.createRange();
  r.setStart(root, 0);
  r.setEnd(node, offset);
  return r.toString().length;
}

function rangeOf(root: Node, s: number, e: number): Range | null {
  const range = document.createRange();
  let pos = 0;
  let started = false;
  for (const t of textNodes(root)) {
    const len = t.data.length;
    if (!started && s <= pos + len) {
      range.setStart(t, Math.max(0, s - pos));
      started = true;
    }
    if (started && e <= pos + len) {
      range.setEnd(t, Math.max(0, e - pos));
      return range;
    }
    pos += len;
  }
  return null;
}

// ── операции над списком выделений (непересекающиеся, по порядку)
function cut(marks: Mark[], s: number, e: number): Mark[] {
  const out: Mark[] = [];
  for (const m of marks) {
    if (m.e <= s || m.s >= e) out.push(m);
    else {
      if (m.s < s) out.push({ ...m, e: s });
      if (m.e > e) out.push({ ...m, s: e });
    }
  }
  return out;
}

function paint(marks: Mark[], s: number, e: number, c: Color): Mark[] {
  const next = [...cut(marks, s, e), { s, e, c }].sort((a, b) => a.s - b.s);
  // Склеиваем соседние куски одного цвета
  const merged: Mark[] = [];
  for (const m of next) {
    const last = merged[merged.length - 1];
    if (last && last.c === m.c && last.e >= m.s) last.e = Math.max(last.e, m.e);
    else merged.push({ ...m });
  }
  return merged;
}

function load(key: string): Mark[] {
  try {
    const raw = sessionStorage.getItem(STORAGE + key);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (m): m is Mark =>
        typeof m?.s === "number" && typeof m?.e === "number" && m.e > m.s && HL_COLORS.some((c) => c.id === m.c),
    );
  } catch {
    return [];
  }
}

function save(key: string, marks: Mark[]) {
  try {
    if (marks.length) sessionStorage.setItem(STORAGE + key, JSON.stringify(marks));
    else sessionStorage.removeItem(STORAGE + key);
  } catch {
    // приватный режим — маркер работает до перезагрузки
  }
}

type Toolbar = { s: number; e: number; x: number; y: number; existing: Mark | null };

/** Обёртка над текстом задания: маркер нескольких цветов. `storageKey` — уникальный ключ вопроса. */
export function Highlightable({ storageKey, children, className }: { storageKey: string; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [marks, setMarks] = useState<Mark[]>([]);
  const [bar, setBar] = useState<Toolbar | null>(null);
  const loadedKey = useRef<string | null>(null);

  // Поддержка API и сохранённые выделения — только в браузере после гидрации
  useEffect(() => {
    if (!supported()) return;
    const id = requestAnimationFrame(() => {
      setEnabled(true);
      setMarks(load(storageKey));
      loadedKey.current = storageKey;
      setBar(null);
    });
    return () => cancelAnimationFrame(id);
  }, [storageKey]);

  useEffect(() => {
    if (enabled && loadedKey.current === storageKey) save(storageKey, marks);
  }, [enabled, marks, storageKey]);

  // Перерисовываем выделения после каждого рендера: React мог заменить текстовые узлы
  useLayoutEffect(() => {
    const root = ref.current;
    if (!enabled || !root) return;
    const byColor = new Map<Color, Range[]>();
    for (const m of marks) {
      const r = rangeOf(root, m.s, m.e);
      if (r) byColor.set(m.c, [...(byColor.get(m.c) ?? []), r]);
    }
    registry.set(storageKey, byColor);
    publish();
  });

  useEffect(
    () => () => {
      registry.delete(storageKey);
      publish();
    },
    [storageKey],
  );

  // Следим за выделением: панель появляется, когда выделен текст внутри блока
  const check = useCallback(() => {
    const root = ref.current;
    const sel = window.getSelection();
    if (!root || !sel || sel.rangeCount === 0) return;
    const range = sel.getRangeAt(0);
    if (sel.isCollapsed || !root.contains(range.commonAncestorContainer)) {
      setBar((b) => (b && !b.existing ? null : b));
      return;
    }
    const s = offsetOf(root, range.startContainer, range.startOffset);
    const e = offsetOf(root, range.endContainer, range.endOffset);
    if (s === null || e === null || e <= s) return;
    const rect = range.getBoundingClientRect();
    setBar({ s, e, x: rect.left + rect.width / 2, y: rect.bottom, existing: null });
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let t: ReturnType<typeof setTimeout> | undefined;
    const onChange = () => {
      clearTimeout(t);
      t = setTimeout(check, 120);
    };
    const hide = () => setBar(null);
    document.addEventListener("selectionchange", onChange);
    window.addEventListener("scroll", hide, { passive: true, capture: true });
    window.addEventListener("resize", hide);
    return () => {
      clearTimeout(t);
      document.removeEventListener("selectionchange", onChange);
      window.removeEventListener("scroll", hide, { capture: true });
      window.removeEventListener("resize", hide);
    };
  }, [enabled, check]);

  // Нажатие по уже выделенному месту без выделения текста — поменять цвет или убрать
  const onClick = (ev: MouseEvent) => {
    const root = ref.current;
    const sel = window.getSelection();
    if (!root || !enabled || (sel && !sel.isCollapsed)) return;
    const pos = caretAt(ev.clientX, ev.clientY);
    if (!pos) return;
    const off = offsetOf(root, pos.node, pos.offset);
    if (off === null) return;
    const hit = marks.find((m) => off >= m.s && off <= m.e);
    if (!hit) return setBar(null);
    const r = rangeOf(root, hit.s, hit.e);
    const rect = r?.getBoundingClientRect();
    setBar({ s: hit.s, e: hit.e, x: rect ? rect.left + rect.width / 2 : ev.clientX, y: rect ? rect.bottom : ev.clientY, existing: hit });
  };

  const apply = (c: Color) => {
    if (!bar) return;
    setMarks((m) => paint(m, bar.s, bar.e, c));
    window.getSelection()?.removeAllRanges();
    setBar(null);
  };
  const erase = () => {
    if (!bar) return;
    setMarks((m) => cut(m, bar.s, bar.e));
    window.getSelection()?.removeAllRanges();
    setBar(null);
  };

  return (
    <div className={className}>
      {enabled && (
        <div className="mb-3 flex items-center justify-between gap-3 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <HighlighterIcon aria-hidden="true" className="size-3.5" />
            Выдели текст, чтобы отметить маркером
          </span>
          {marks.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setMarks([]);
                setBar(null);
              }}
              className="rounded-full px-2 py-0.5 text-muted underline-offset-4 hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-ink"
            >
              Стереть всё
            </button>
          )}
        </div>
      )}
      <div ref={ref} onClick={onClick}>
        {children}
      </div>
      {bar && enabled && <ToolbarPopup bar={bar} onColor={apply} onErase={erase} onClose={() => setBar(null)} />}
    </div>
  );
}

function caretAt(x: number, y: number): { node: Node; offset: number } | null {
  const doc = document as Document & {
    caretPositionFromPoint?: (x: number, y: number) => { offsetNode: Node; offset: number } | null;
    caretRangeFromPoint?: (x: number, y: number) => Range | null;
  };
  if (doc.caretPositionFromPoint) {
    const p = doc.caretPositionFromPoint(x, y);
    return p ? { node: p.offsetNode, offset: p.offset } : null;
  }
  const r = doc.caretRangeFromPoint?.(x, y);
  return r ? { node: r.startContainer, offset: r.startOffset } : null;
}

function ToolbarPopup({
  bar,
  onColor,
  onErase,
  onClose,
}: {
  bar: Toolbar;
  onColor: (c: Color) => void;
  onErase: () => void;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Панель под выделением (сверху на телефоне — системное меню), не вылезает за края экрана
  const width = 236;
  const left = Math.min(Math.max(8, bar.x - width / 2), window.innerWidth - width - 8);
  const top = Math.min(bar.y + 10, window.innerHeight - 64);

  return createPortal(
    <div
      role="toolbar"
      aria-label="Маркер"
      style={{ left, top, width }}
      className="fixed z-50 flex items-center gap-1.5 rounded-full border border-line-strong bg-surface p-1.5 shadow-float"
      // Не сбрасываем выделение текста при нажатии на кнопки панели
      onPointerDown={(e) => e.preventDefault()}
    >
      {HL_COLORS.map((c) => (
        <button
          key={c.id}
          type="button"
          onClick={() => onColor(c.id)}
          aria-label={`${c.label} маркер`}
          aria-pressed={bar.existing?.c === c.id}
          className={cn(
            "size-9 shrink-0 rounded-full border border-ink/10 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
            `hl-swatch-${c.id}`,
            bar.existing?.c === c.id && "ring-2 ring-ink ring-offset-2 ring-offset-surface",
          )}
        />
      ))}
      <span aria-hidden="true" className="mx-0.5 h-6 w-px bg-line-strong" />
      <button
        type="button"
        onClick={onErase}
        aria-label={bar.existing ? "Убрать маркер" : "Стереть маркер в выделенном"}
        className="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-ink"
      >
        <Eraser aria-hidden="true" className="size-4" />
      </button>
    </div>,
    document.body,
  );
}

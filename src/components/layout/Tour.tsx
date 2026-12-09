"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui";
import type { TourStep } from "./tours";

type Rect = { top: number; left: number; width: number; height: number };

const PAD = 6;
const GAP = 16;
const CARD_W = 320;

/** Видимый элемент с data-tour (в сайдбаре или в мобильной панели). */
function findTarget(id: string): HTMLElement | null {
  const all = document.querySelectorAll<HTMLElement>(`[data-tour="${id}"]`);
  for (const el of all) {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0 && r.left >= 0 && r.right <= window.innerWidth + 1) return el;
  }
  return null;
}

/**
 * Ознакомительный тур: затемнение с «окном» вокруг пункта меню и карточка-подсказка рядом.
 * Клавиши: → / Enter — дальше, ← — назад, Esc — закрыть. При prefers-reduced-motion — без анимации.
 */
export function Tour({ steps, onClose }: { steps: TourStep[]; onClose: () => void }) {
  const [i, setI] = useState(0);
  const [rect, setRect] = useState<Rect | null>(null);
  const [narrow, setNarrow] = useState(false);
  const reduce = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const step = steps[i];
  const last = i === steps.length - 1;

  const measure = useCallback(() => {
    setNarrow(window.innerWidth < 1024);
    const el = step?.target ? findTarget(step.target) : null;
    if (!el) {
      setRect(null);
      return;
    }
    el.scrollIntoView({ block: "nearest" });
    const r = el.getBoundingClientRect();
    setRect({ top: r.top - PAD, left: r.left - PAD, width: r.width + PAD * 2, height: r.height + PAD * 2 });
  }, [step]);

  // Мобильная панель выезжает ~300 мс — меряем после анимации и при изменении размеров окна
  useLayoutEffect(() => {
    const raf = window.requestAnimationFrame(measure);
    const t = window.setTimeout(measure, 340);
    window.addEventListener("resize", measure);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(t);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  useEffect(() => {
    cardRef.current?.focus();
  }, [i]);

  const next = useCallback(() => (last ? onClose() : setI((n) => n + 1)), [last, onClose]);
  const prev = useCallback(() => setI((n) => Math.max(0, n - 1)), []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, onClose]);

  if (!step) return null;

  // Карточка: на широком экране — справа от пункта, на узком и без цели — снизу / по центру
  const cardStyle: React.CSSProperties =
    rect && !narrow
      ? {
          left: Math.min(rect.left + rect.width + GAP, window.innerWidth - CARD_W - GAP),
          top: Math.max(GAP, Math.min(rect.top - 8, window.innerHeight - 260)),
          width: CARD_W,
        }
      : {};
  const transition = reduce ? { duration: 0 } : { type: "spring" as const, stiffness: 320, damping: 32 };

  return (
    <LazyMotion features={domAnimation}>
      <div className="fixed inset-0 z-[60]" role="presentation">
        {/* Затемнение: либо целиком, либо «окно» вокруг пункта меню через огромную тень */}
        {rect ? (
          <m.div
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full shadow-[0_0_0_200vmax_var(--color-scrim)] ring-2 ring-canvas/80"
            initial={false}
            animate={{ top: rect.top, left: rect.left, width: rect.width, height: rect.height }}
            transition={transition}
          />
        ) : (
          <m.div
            aria-hidden="true"
            className="absolute inset-0 bg-scrim"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
          />
        )}
        {/* Клик мимо карточки не закрывает тур — чтобы не потерять его случайно */}
        <div className="absolute inset-0" aria-hidden="true" />

        <div
          className={
            rect && !narrow
              ? "absolute"
              : "absolute inset-x-4 bottom-4 flex justify-center sm:inset-x-0 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2"
          }
          style={cardStyle}
        >
          <AnimatePresence mode="wait" initial={!reduce}>
            <m.div
              key={i}
              ref={cardRef}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-labelledby="tour-title"
              aria-describedby="tour-text"
              initial={reduce ? false : { opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
              transition={reduce ? { duration: 0 } : { duration: 0.22, ease: "easeOut" }}
              className="w-full max-w-sm rounded-card border border-line/70 bg-surface p-5 shadow-soft outline-none"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-xs font-medium text-muted tabular-nums">
                  {i + 1} из {steps.length}
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="-m-1.5 inline-flex size-8 items-center justify-center rounded-full text-muted hover:bg-line/60 hover:text-ink focus-visible:outline-2 focus-visible:outline-ink"
                >
                  <X aria-hidden="true" className="size-4" />
                  <span className="sr-only">Закрыть тур</span>
                </button>
              </div>
              <h2 id="tour-title" className="mt-2 flex items-center gap-2 font-serif text-2xl font-medium text-ink">
                {!step.target && <Sparkles aria-hidden="true" className="size-5 shrink-0" />}
                {step.title}
              </h2>
              <p id="tour-text" className="mt-2 text-[15px] leading-relaxed text-muted">
                {step.text}
              </p>
              {/* Прогресс точками */}
              <div className="mt-4 flex gap-1.5" aria-hidden="true">
                {steps.map((_, k) => (
                  <span key={k} className={`h-1.5 rounded-full transition-all motion-reduce:transition-none ${k === i ? "w-5 bg-ink" : "w-1.5 bg-line-strong"}`} />
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between gap-2">
                {i === 0 ? (
                  <Button type="button" variant="ghost" size="sm" onClick={onClose}>
                    Пропустить
                  </Button>
                ) : (
                  <Button type="button" variant="ghost" size="sm" onClick={prev} iconLeft={<ArrowLeft aria-hidden="true" className="size-4" />}>
                    Назад
                  </Button>
                )}
                <Button
                  type="button"
                  size="sm"
                  onClick={next}
                  icon={last ? <Check aria-hidden="true" className="size-4" /> : <ArrowRight aria-hidden="true" className="size-4" />}
                >
                  {last ? "Готово" : i === 0 ? "Начать" : "Дальше"}
                </Button>
              </div>
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </LazyMotion>
  );
}

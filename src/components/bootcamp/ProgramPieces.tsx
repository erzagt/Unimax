"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  type AnimationPlaybackControls,
  type MotionValue,
} from "motion/react";
import { CELL, createGrid, piecePath } from "@/lib/puzzle";
import { cn } from "@/lib/utils";

/**
 * Визуал главного экрана: три детали пазла = три месяца буткэмпа.
 *
 * Анимация (при prefers-reduced-motion её нет — детали сразу стоят на местах):
 * 1. Сборка: детали по очереди въезжают и сцепляются, третья встаёт чуть приподнятой.
 * 2. Третья деталь («Эссе») тихо парит — последний кусок ещё не на месте.
 * 3. Наведение курсора (на телефоне — нажатие и один раз после сборки) — она защёлкивается.
 * 4. По деталям слева направо по очереди проходит блик: месяц 1 → 2 → 3.
 *
 * Анимируются только сдвиг, поворот и прозрачность: значения пишутся прямо в SVG-атрибуты
 * transform/opacity, центр поворота задан явно — деталь не «гуляет».
 */

const grid = createGrid(1, 3, 21);
// Форма рёбер задана вручную: каждая деталь «вставляется» ушком в следующую,
// поэтому выемки только слева у 2-й и 3-й детали — тексту есть место.
grid.v[0] = [-1, 1, 1, 1];

/** Глубина выемки соседней детали и боковой отступ текста. */
const BLANK = 27;
const MARGIN = 7;
const PAD = 34;
const W = CELL * 3;
const H = CELL;

const pieces = [
  { c: 0, month: "Месяц 1", title: "SAT" },
  { c: 1, month: "Месяц 2", title: "EC" },
  { c: 2, month: "Месяц 3", title: "Эссе" },
];

type Pose = { x: number; y: number; rot: number };

/** Третья деталь чуть приподнята и повёрнута. */
const FLOAT: Pose = { x: 14, y: -12, rot: 7 };
const REST: Pose = { x: 0, y: 0, rot: 0 };
/** Откуда детали въезжают при сборке. */
const FROM: Pose[] = [
  { x: -46, y: 16, rot: -10 },
  { x: 0, y: 48, rot: 6 },
  { x: 56, y: -46, rot: 24 },
];
const FINAL: Pose[] = [REST, REST, FLOAT];

/** Блик: ширина полосы и цикл «месяц 1 → 2 → 3 → пауза». */
const SHINE_W = 84;
const SHINE_STEP = 0.55;
const SHINE_DUR = 1.1;
const SHINE_CYCLE = 6;

const spring = { type: "spring", stiffness: 170, damping: 19, mass: 0.9 } as const;
const snapSpring = { type: "spring", stiffness: 420, damping: 17 } as const;

type PieceMV = {
  x: MotionValue<number>;
  y: MotionValue<number>;
  rot: MotionValue<number>;
  o: MotionValue<number>;
  shine: MotionValue<number>;
};

export function ProgramPieces({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  const mv: PieceMV[] = [usePieceMV(0), usePieceMV(1), usePieceMV(2)];
  const essay = mv[2];
  const loops = useRef<AnimationPlaybackControls[]>([]);
  const state = useRef<{ assembled: boolean; snapped: boolean; timer?: ReturnType<typeof setTimeout> }>({
    assembled: false,
    snapped: false,
  });

  function stopFloat() {
    for (const c of loops.current) c.stop();
    loops.current = [];
  }

  function startFloat() {
    stopFloat();
    const opts = { duration: 4.2, repeat: Infinity, ease: "easeInOut" } as const;
    loops.current = [
      animate(essay.y, [FLOAT.y, FLOAT.y - 6, FLOAT.y], opts),
      animate(essay.rot, [FLOAT.rot, FLOAT.rot - 2.5, FLOAT.rot], opts),
    ];
  }

  function snap(on: boolean) {
    const s = state.current;
    if (!s.assembled || s.snapped === on) return;
    s.snapped = on;
    stopFloat();
    const to = on ? REST : FLOAT;
    const t = on ? snapSpring : spring;
    animate(essay.x, to.x, t);
    animate(essay.rot, to.rot, t);
    const last = animate(essay.y, to.y, t);
    if (!on) last.then(() => !state.current.snapped && startFloat());
  }

  useEffect(() => {
    if (reduce) {
      mv.forEach((p, i) => {
        p.x.set(FINAL[i].x);
        p.y.set(FINAL[i].y);
        p.rot.set(FINAL[i].rot);
        p.o.set(1);
      });
      return;
    }
    if (!inView) return;
    const s = state.current;
    let cancelled = false;
    const shines: AnimationPlaybackControls[] = [];

    // 1. Сборка
    const parts = mv.map((p, i) => {
      const delay = 0.12 + i * 0.28;
      animate(p.o, 1, { duration: 0.35, delay });
      animate(p.x, FINAL[i].x, { ...spring, delay });
      animate(p.rot, FINAL[i].rot, { ...spring, delay });
      return animate(p.y, FINAL[i].y, { ...spring, delay });
    });

    Promise.all(parts).then(() => {
      if (cancelled) return;
      s.assembled = true;
      // 2. Парение третьей детали
      startFloat();
      // 4. Блики по месяцам
      mv.forEach((p, i) => {
        shines.push(
          animate(p.shine, [-SHINE_W, CELL + SHINE_W], {
            duration: SHINE_DUR,
            delay: 0.4 + i * SHINE_STEP,
            repeat: Infinity,
            repeatDelay: SHINE_CYCLE - SHINE_DUR,
            ease: "easeInOut",
          }),
        );
      });
      // 3. На тач-экранах один раз показываем, что деталь защёлкивается
      if (window.matchMedia("(hover: none)").matches) {
        s.timer = setTimeout(() => {
          snap(true);
          s.timer = setTimeout(() => snap(false), 1300);
        }, 900);
      }
    });

    return () => {
      cancelled = true;
      clearTimeout(s.timer);
      stopFloat();
      for (const c of shines) c.stop();
    };
    // Motion values стабильны между рендерами; snap/startFloat работают только с ними и ref.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce]);

  return (
    <svg
      ref={ref}
      viewBox={`${-PAD} ${-PAD} ${W + PAD * 2} ${H + PAD * 2}`}
      overflow="visible"
      className={cn("h-auto w-full touch-manipulation overflow-visible font-sans select-none", className)}
      role="img"
      aria-label="Программа буткэмпа: месяц 1 — SAT, месяц 2 — внеклассные активности, месяц 3 — эссе"
      onPointerEnter={(e) => e.pointerType === "mouse" && snap(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && snap(false)}
      onClick={() => snap(!state.current.snapped)}
    >
      <defs>
        <filter id="bp-wash" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="4" seed="8" />
          <feColorMatrix values="0 0 0 0 0.96  0 0 0 0 0.96  0 0 0 0 0.94  0 0 0 2.1 -1.05" />
        </filter>
        <filter id="bp-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" />
          <feColorMatrix values="0 0 0 0 0.07  0 0 0 0 0.07  0 0 0 0 0.07  0 0 0 1.6 -0.62" />
        </filter>
        <filter id="bp-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="10" stdDeviation="9" style={{ floodColor: "var(--color-ink)", floodOpacity: 0.25 }} />
        </filter>
        <linearGradient id="bp-shine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="var(--color-canvas)" stopOpacity="0" />
          <stop offset="0.5" stopColor="var(--color-canvas)" stopOpacity="0.34" />
          <stop offset="1" stopColor="var(--color-canvas)" stopOpacity="0" />
        </linearGradient>
        {pieces.map((p) => (
          <clipPath key={p.c} id={`bp-clip-${p.c}`}>
            <path d={piecePath(grid, 0, p.c)} />
          </clipPath>
        ))}
      </defs>

      {pieces.map((p) => (
        <Piece key={p.c} c={p.c} month={p.month} title={p.title} mv={mv[p.c]} floating={p.c === 2} />
      ))}
    </svg>
  );
}

/** Начальные значения — поза «до сборки»; при reduced motion эффект сразу ставит финальную. */
function usePieceMV(i: number): PieceMV {
  return {
    x: useMotionValue(FROM[i].x),
    y: useMotionValue(FROM[i].y),
    rot: useMotionValue(FROM[i].rot),
    o: useMotionValue(0),
    shine: useMotionValue(-SHINE_W),
  };
}

/** Подписка на motion value с записью в SVG-атрибут — без перерисовок React. */
function useAttr<T extends SVGElement, V extends string | number>(value: MotionValue<V>, attr: string) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const set = () => ref.current?.setAttribute(attr, String(value.get()));
    set();
    return value.on("change", set);
  }, [value, attr]);
  return ref;
}

function Piece({ c, month, title, mv, floating }: { c: number; month: string; title: string; mv: PieceMV; floating: boolean }) {
  const cx = c * CELL + CELL / 2;
  const cy = CELL / 2;
  // Центр текста смещаем от выемки слева
  const leftBlank = grid.v[0][c] === 1;
  const tx = (c * CELL + (leftBlank ? BLANK : MARGIN) + (c + 1) * CELL - MARGIN) / 2;

  const transform = useMotionTemplate`translate(${mv.x} ${mv.y}) rotate(${mv.rot} ${cx} ${cy})`;
  const shine = useMotionTemplate`translate(${mv.shine} 0) skewX(-18)`;
  const poseRef = useAttr<SVGGElement, string>(transform, "transform");
  const fadeRef = useAttr<SVGGElement, number>(mv.o, "opacity");
  const shineRef = useAttr<SVGRectElement, string>(shine, "transform");
  const from = FROM[c];

  return (
    <g ref={fadeRef} opacity={0}>
      <g
        ref={poseRef}
        transform={`translate(${from.x} ${from.y}) rotate(${from.rot} ${cx} ${cy})`}
        filter={floating ? "url(#bp-shadow)" : undefined}
      >
        <g clipPath={`url(#bp-clip-${c})`}>
          <rect x={c * CELL - PAD} y={-PAD} width={CELL + PAD * 2} height={CELL + PAD * 2} fill="var(--color-ink-soft)" />
          <rect x={c * CELL - PAD} y={-PAD} width={CELL + PAD * 2} height={CELL + PAD * 2} filter="url(#bp-wash)" opacity={0.5} />
          <rect x={c * CELL - PAD} y={-PAD} width={CELL + PAD * 2} height={CELL + PAD * 2} filter="url(#bp-grain)" />
          <g transform={`translate(${c * CELL} 0)`}>
            <rect
              ref={shineRef}
              x={-SHINE_W / 2}
              y={-PAD * 2}
              width={SHINE_W}
              height={CELL + PAD * 4}
              fill="url(#bp-shine)"
              transform={`translate(${-SHINE_W} 0) skewX(-18)`}
            />
          </g>
        </g>
        <path d={piecePath(grid, 0, c)} fill="none" stroke="var(--color-canvas)" strokeWidth={2.2} />
        <g textAnchor="middle" fill="var(--color-canvas)">
          <text x={tx} y={cy - 6} fontSize={11} fontWeight={600} opacity={0.75} letterSpacing="0.06em">
            {month.toUpperCase()}
          </text>
          <text x={tx} y={cy + 18} fontSize={24} fontWeight={700} letterSpacing="-0.01em">
            {title}
          </text>
        </g>
      </g>
    </g>
  );
}

import { CELL, createGrid, piecePath } from "@/lib/puzzle";
import { cn } from "@/lib/utils";

/**
 * Визуал главного экрана: три детали пазла = три месяца буткэмпа.
 * Первые две сцеплены, третья «встаёт на место» — заявка собирается.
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

/** Третья деталь чуть приподнята и повёрнута. */
const FLOAT = { x: 14, y: -12, rot: 7 };

export function ProgramPieces({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`${-PAD} ${-PAD} ${W + PAD * 2} ${H + PAD * 2}`}
      overflow="visible"
      className={cn("h-auto w-full overflow-visible font-sans", className)}
      role="img"
      aria-label="Программа буткэмпа: месяц 1 — SAT, месяц 2 — внеклассные активности, месяц 3 — эссе"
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
        {pieces.map((p) => (
          <clipPath key={p.c} id={`bp-clip-${p.c}`}>
            <path d={piecePath(grid, 0, p.c)} />
          </clipPath>
        ))}
      </defs>

      {pieces.map((p) => {
        const cx = p.c * CELL + CELL / 2;
        const cy = CELL / 2;
        // Центр текста смещаем от выемки слева
        const leftBlank = grid.v[0][p.c] === 1;
        const tx = (p.c * CELL + (leftBlank ? BLANK : MARGIN) + (p.c + 1) * CELL - MARGIN) / 2;
        const floating = p.c === 2;
        const transform = floating
          ? `translate(${FLOAT.x} ${FLOAT.y}) rotate(${FLOAT.rot} ${cx} ${cy})`
          : undefined;
        return (
          <g key={p.c} transform={transform} filter={floating ? "url(#bp-shadow)" : undefined}>
            <g clipPath={`url(#bp-clip-${p.c})`}>
              <rect x={p.c * CELL - PAD} y={-PAD} width={CELL + PAD * 2} height={CELL + PAD * 2} fill="var(--color-ink-soft)" />
              <rect x={p.c * CELL - PAD} y={-PAD} width={CELL + PAD * 2} height={CELL + PAD * 2} filter="url(#bp-wash)" opacity={0.5} />
              <rect x={p.c * CELL - PAD} y={-PAD} width={CELL + PAD * 2} height={CELL + PAD * 2} filter="url(#bp-grain)" />
            </g>
            <path d={piecePath(grid, 0, p.c)} fill="none" stroke="var(--color-canvas)" strokeWidth={2.2} />
            <g textAnchor="middle" fill="var(--color-canvas)">
              <text x={tx} y={cy - 6} fontSize={11} fontWeight={600} opacity={0.75} letterSpacing="0.06em">
                {p.month.toUpperCase()}
              </text>
              <text x={tx} y={cy + 18} fontSize={24} fontWeight={700} letterSpacing="-0.01em">
                {p.title}
              </text>
            </g>
          </g>
        );
      })}
    </svg>
  );
}

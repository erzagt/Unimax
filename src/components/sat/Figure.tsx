import Image from "next/image";
import type { Figure as FigureData, ImageFigure, PlaneFigure, ShapeFigure } from "@/lib/sat/types";

/** Рисунок к заданию: график на плоскости, фигура или картинка из банка вопросов. */
export function Figure({ figure }: { figure: FigureData }) {
  if (figure.kind === "image") return <Picture f={figure} />;
  return figure.kind === "plane" ? <Plane f={figure} /> : <Shape f={figure} />;
}

function Picture({ f }: { f: ImageFigure }) {
  return (
    <figure className="mx-auto w-full" style={{ maxWidth: Math.min(f.width, 560) }}>
      <Image
        src={f.src}
        alt={f.alt}
        width={f.width}
        height={f.height}
        unoptimized
        className="h-auto w-full rounded-lg"
      />
    </figure>
  );
}

const SIZE = 320;
const PAD = 26;

function Plane({ f }: { f: PlaneFigure }) {
  const [x0, x1] = f.x;
  const [y0, y1] = f.y;
  const inner = SIZE - PAD * 2;
  const px = (x: number) => PAD + ((x - x0) / (x1 - x0)) * inner;
  const py = (y: number) => PAD + ((y1 - y) / (y1 - y0)) * inner;
  const xs = range(x0, x1);
  const ys = range(y0, y1);

  return (
    <figure className="mx-auto w-full max-w-[320px]">
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label={f.alt} className="w-full text-ink">
        <defs>
          <clipPath id="plane-clip">
            <rect x={PAD} y={PAD} width={inner} height={inner} />
          </clipPath>
        </defs>
        {xs.map((x) => (
          <line key={`gx${x}`} x1={px(x)} x2={px(x)} y1={PAD} y2={SIZE - PAD} className="stroke-line" strokeWidth={1} />
        ))}
        {ys.map((y) => (
          <line key={`gy${y}`} y1={py(y)} y2={py(y)} x1={PAD} x2={SIZE - PAD} className="stroke-line" strokeWidth={1} />
        ))}
        {/* Оси */}
        <line x1={PAD} x2={SIZE - PAD} y1={py(0)} y2={py(0)} stroke="currentColor" strokeWidth={1.5} />
        <line y1={PAD} y2={SIZE - PAD} x1={px(0)} x2={px(0)} stroke="currentColor" strokeWidth={1.5} />
        <text x={SIZE - PAD + 8} y={py(0) + 4} className="fill-current text-[13px] italic">
          x
        </text>
        <text x={px(0) + 6} y={PAD - 10} className="fill-current text-[13px] italic">
          y
        </text>
        {xs
          .filter((x) => x !== 0 && x % 2 === 0)
          .map((x) => (
            <text key={`lx${x}`} x={px(x)} y={py(0) + 15} textAnchor="middle" className="fill-muted text-[11px]">
              {x}
            </text>
          ))}
        {ys
          .filter((y) => y !== 0 && y % 2 === 0)
          .map((y) => (
            <text key={`ly${y}`} x={px(0) - 6} y={py(y) + 4} textAnchor="end" className="fill-muted text-[11px]">
              {y}
            </text>
          ))}
        <text x={px(0) - 6} y={py(0) + 15} textAnchor="end" className="fill-muted text-[11px]">
          0
        </text>
        <g clipPath="url(#plane-clip)">
          {f.lines?.map((pts, i) => (
            <polyline
              key={i}
              points={pts.map(([x, y]) => `${px(x)},${py(y)}`).join(" ")}
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinejoin="round"
            />
          ))}
        </g>
        {f.dots?.map(([x, y]) => (
          <circle key={`${x},${y}`} cx={px(x)} cy={py(y)} r={4.5} fill="currentColor" />
        ))}
      </svg>
    </figure>
  );
}

function Shape({ f }: { f: ShapeFigure }) {
  const mark = f.rightAngle != null ? rightAngleMark(f.points, f.rightAngle) : null;
  return (
    <figure className="mx-auto w-full max-w-[340px]">
      <svg viewBox={`0 0 ${f.width} ${f.height}`} role="img" aria-label={f.alt} className="w-full text-ink">
        {f.points.length > 0 && (
          <polygon
            points={f.points.map(([x, y]) => `${x},${y}`).join(" ")}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinejoin="round"
          />
        )}
        {f.circles?.map((c, i) => (
          <circle key={`c${i}`} cx={c.c[0]} cy={c.c[1]} r={c.r} fill="none" stroke="currentColor" strokeWidth={2} />
        ))}
        {f.segments?.map((pts, i) => (
          <polyline
            key={`s${i}`}
            points={pts.map(([x, y]) => `${x},${y}`).join(" ")}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            strokeLinejoin="round"
          />
        ))}
        {f.dots?.map(([x, y]) => (
          <circle key={`d${x},${y}`} cx={x} cy={y} r={3.5} fill="currentColor" />
        ))}
        {mark && <polyline points={mark} fill="none" stroke="currentColor" strokeWidth={1.5} />}
        {f.labels.map((l) => (
          <text
            key={l.text + l.at.join()}
            x={l.at[0]}
            y={l.at[1]}
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-current text-[15px]"
          >
            {l.text}
          </text>
        ))}
      </svg>
      {f.note && <figcaption className="mt-1 text-center text-xs text-muted">{f.note}</figcaption>}
    </figure>
  );
}

function range(a: number, b: number) {
  const out: number[] = [];
  for (let i = Math.ceil(a); i <= Math.floor(b); i++) out.push(i);
  return out;
}

/** Квадратик прямого угла в вершине i. */
function rightAngleMark(points: [number, number][], i: number) {
  const n = points.length;
  const [vx, vy] = points[i];
  const unit = ([x, y]: [number, number]) => {
    const dx = x - vx;
    const dy = y - vy;
    const len = Math.hypot(dx, dy) || 1;
    return [dx / len, dy / len] as const;
  };
  const a = unit(points[(i - 1 + n) % n]);
  const b = unit(points[(i + 1) % n]);
  const s = 14;
  const p1 = [vx + a[0] * s, vy + a[1] * s];
  const p2 = [vx + (a[0] + b[0]) * s, vy + (a[1] + b[1]) * s];
  const p3 = [vx + b[0] * s, vy + b[1] * s];
  return [p1, p2, p3].map((p) => p.join(",")).join(" ");
}

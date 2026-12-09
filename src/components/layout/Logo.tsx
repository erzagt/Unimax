import Link from "next/link";
import { site } from "@content/site";
import { cn } from "@/lib/utils";
import {
  LOGO_PIECE_TRANSFORM,
  LOGO_TEXT_PATHS,
  LOGO_TEXT_TRANSFORM,
  LOGO_VIEWBOX,
  PIECE_PATH,
} from "./logo-paths";

/** Знак UniMax без ссылки: надпись цветом текста + синяя деталь пазла (в тёмной теме и на тёмных плашках — одним цветом). */
export function LogoMark({ className, inverse }: { className?: string; inverse?: boolean }) {
  return (
    <svg viewBox={LOGO_VIEWBOX} aria-hidden="true" className={cn("h-5.5 w-auto", className)}>
      <g fill="currentColor" transform={LOGO_TEXT_TRANSFORM}>
        {LOGO_TEXT_PATHS.map((d) => (
          <path key={d.slice(0, 24)} d={d} />
        ))}
      </g>
      <path d={PIECE_PATH} transform={LOGO_PIECE_TRANSFORM} className={inverse ? "fill-current" : "fill-logo-piece"} />
    </svg>
  );
}

export function Logo({
  className,
  markClassName,
  inverse,
}: {
  className?: string;
  /** Размер знака, например `h-4.5 sm:h-5.5` в шапке, где на телефоне тесно. */
  markClassName?: string;
  inverse?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} — на главную`}
      className={cn("inline-flex items-center", inverse ? "text-canvas" : "text-ink", className)}
    >
      <LogoMark inverse={inverse} className={markClassName} />
    </Link>
  );
}

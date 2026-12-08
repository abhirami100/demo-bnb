import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { CUTOUTS as P, type Cutout } from "@/data/products";
import { ProductCutout } from "./ProductCutout";

type Piece = {
  /** Position and width as % of the composition box. */
  x: number;
  y: number;
  w: number;
  /** Resting rotation (deg). */
  r: number;
  /** Pointer-parallax strength; higher reads as closer to the viewer. */
  depth: number;
  /** Entrance delay (s). */
  d: number;
  desktopOnly?: boolean;
  shadow?: boolean;
  item: Cutout;
  /** The one piece the browser should fetch first (largest, centre front). */
  priority?: boolean;
};

const r1 = (n: number) => Math.round(n * 10) / 10;
/** Rendered width of a piece that is `w`% of the composition box (box widths mirror the classes below). */
const sizesFor = (w: number) =>
  `(min-width: 1024px) min(${r1(w * 0.5)}vw, ${r1(w * 0.62)}rem), (min-width: 640px) min(${r1(w * 0.84)}vw, ${r1(w * 0.42)}rem), min(${r1(w * 0.84)}vw, ${r1(w * 0.28)}rem)`;

/*
 * Banner layout, scattered loosely: Colokit crayons in the centre partly under the Cello pen pack, the BnB red-car notebook (left) and
 * Pelikan pencils (right) beside them, and the pens, red FlexMARKER and Pelikan Textmarker lower down.
 * Angles keep every brand name reading upright. Ordered back → front.
 */
const PIECES: Piece[] = [
  { x: 0, y: 4, w: 27, r: -14, depth: 0.15, d: 0.42, desktopOnly: true, shadow: true, item: P.notebookRedCar },
  // Pelikan pencils box (top-right)
  { x: 80, y: -4, w: 15, r: 12, depth: 0.2, d: 0.3, shadow: true, item: P.pencilsPelikan },
  // Colokit crayon fan (centre, its lower end tucked under the Cello pack)
  { x: 21, y: 10, w: 60, r: -4, depth: 0.45, d: 0.15, shadow: true, item: P.crayonsColokit, priority: true },
  // glue stick (right)
  { x: 78, y: 42, w: 19, r: -8, depth: 1.1, d: 0.96, shadow: true, item: P.glueStickFlexoffice },
  // Cello Tri-Mate pack (centre)
  { x: 42, y: 40, w: 22, r: -2, depth: 0.6, d: 0.75, shadow: true, item: P.pensCelloTrimatePack },
  // Cello Tri-Gold pen (left)
  { x: 0, y: 60, w: 30, r: -20, depth: 0.9, d: 0.55, shadow: true, item: P.penCelloTrigold },
  // blue retractable pen (bottom-right)
  { x: 58, y: 80, w: 28, r: -12, depth: 0.8, d: 0.68, shadow: true, item: P.penBlueTransparent },
  // red FlexMARKER (bottom)
  { x: 14, y: 80, w: 40, r: -10, depth: 1, d: 0.62, shadow: true, item: P.markerRed },
  // Pelikan Textmarker (bottom edge)
  { x: 36, y: 88, w: 26, r: 8, depth: 1.2, d: 0.9, shadow: true, item: P.textmarkerPelikan },
];

/**
 * Floating stationery composition for the hero. Entrance and idle float are pure CSS
 * (they start before hydration); pointer parallax and scroll motion are added by the Hero via GSAP
 * on `.hp-par` (reads `data-depth`) and `.hero-art-inner`.
 */
export function HeroArt({ paused }: { paused: boolean }) {
  return (
    <div
      aria-hidden
      dir="ltr"
      data-paused={paused || undefined}
      className="absolute top-1/2 left-1/2 -translate-y-1/2 aspect-[5/4] w-[min(84vw,28rem)] -translate-x-1/2 sm:w-[min(84vw,42rem)] lg:top-1/2 lg:right-[3%] lg:left-auto lg:w-[min(50vw,62rem)] lg:translate-x-0 lg:-translate-y-[46%] rtl:lg:right-auto rtl:lg:left-[3%]"
    >
      <div className="hero-art-inner relative size-full">
        {PIECES.map((p, i) => (
          <div
            key={i}
            className={cn("absolute", p.desktopOnly && "hidden lg:block")}
            style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.w}%` }}
          >
            <div className="hp-par will-change-transform" data-depth={p.depth}>
              <div className="piece-in" style={{ "--d": `${p.d}s`, "--spin": `${p.r > 0 ? -28 : 28}deg` } as CSSProperties}>
                <div
                  className="piece-float"
                  style={
                    {
                      "--fd": `${5 + (i % 4) * 0.9}s`,
                      "--fdl": `${-i * 0.73}s`,
                      "--fy": `${-6 - p.depth * 8}px`,
                      "--fr": `${i % 2 ? 2.5 : -2.5}deg`,
                    } as CSSProperties
                  }
                >
                  <div
                    className={cn(p.shadow && "drop-shadow-[0_16px_14px_rgb(18_21_77/0.22)]")}
                    style={{ transform: `rotate(${p.r}deg)` }}
                  >
                    {/* desktop-only pieces stay lazy so phones (where they are display:none) never fetch them */}
                    <ProductCutout item={p.item} eager={!p.desktopOnly} priority={p.priority} sizes={sizesFor(p.w)} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

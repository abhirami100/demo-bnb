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
 * Original layout: three BnB notebooks layered at the back, real products scattered across them in the
 * slots the illustrated pens/pencils used. Angles keep every brand name reading upright. Ordered back → front.
 */
const PIECES: Piece[] = [
  { x: 4, y: 4, w: 22, r: -16, depth: 0.15, d: 0.42, desktopOnly: true, shadow: true, item: P.notebookRedCar },
  { x: 62, y: 0, w: 27, r: 10, depth: 0.2, d: 0.3, shadow: true, item: P.notebookGuitar },
  { x: 30, y: 12, w: 35, r: -8, depth: 0.45, d: 0.15, shadow: true, item: P.notebookFlowers, priority: true },
  // blue pen (top-left, across the white notebook)
  { x: 0, y: 32, w: 38, r: 30, depth: 0.7, d: 0.82, shadow: true, item: P.penHiMaster },
  // blue pencil
  { x: 0, y: 60, w: 48, r: -26, depth: 0.9, d: 0.55, shadow: true, item: P.pencilCamlin },
  // orange pencil slot (bottom)
  { x: 14, y: 80, w: 40, r: -10, depth: 1, d: 0.62, shadow: true, item: P.markerRed },
  // yellow pencil slot (bottom-right)
  { x: 56, y: 76, w: 40, r: 22, depth: 0.8, d: 0.68, shadow: true, item: P.flexlinerYellow },
  // black pen (across the notebooks, tip down-left)
  { x: 48, y: 46, w: 44, r: -36, depth: 1.1, d: 0.75, shadow: true, item: P.markerBlack },
  // highlighter (bottom edge)
  { x: 36, y: 88, w: 26, r: 8, depth: 1.2, d: 0.9, shadow: true, item: P.textmarkerPelikan },
  // eraser (right)
  { x: 84, y: 52, w: 15, r: 24, depth: 1.3, d: 0.96, shadow: true, item: P.eraserPelikan },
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

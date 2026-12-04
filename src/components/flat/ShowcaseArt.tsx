import type { CSSProperties, ReactNode } from "react";
import { CUTOUTS as P, type Cutout } from "@/data/products";
import { Notebook, type SpiralPhoto } from "./Stationery2D";
import { ProductCutout } from "./ProductCutout";

/** Chapter 03 fan: genuine markers, highlighters and a pencil, left → right. */
export const FAN: Cutout[] = [
  P.markerRed,
  P.flexlinerPink,
  P.flexlinerYellow,
  P.flexlinerGreen,
  P.flexlinerTeal,
  P.highlighterBlue,
  P.markerBlue,
  P.flexlinerLavender,
  P.markerBlack,
  P.pencilCamlin,
];

/** Chapter 02: three real writing instruments, stacked. */
const PENS: { item: Cutout; w: number; x: number }[] = [
  { item: P.penPelikan, w: 100, x: 0 },
  { item: P.penHiMaster, w: 94, x: 4 },
  { item: P.markerBlack, w: 78, x: 12 },
];

type FlatItem = { x: number; y: number; w: number; r: number; node: ReactNode };

/** Final "desk flat-lay" chapter, ordered back → front. */
const FLAT: FlatItem[] = [
  { x: 8, y: 89, w: 72, r: -2, node: <ProductCutout item={P.pencilCamlin} /> },
  { x: 4, y: 6, w: 40, r: -7, node: <ProductCutout item={P.notebookFlowers} /> },
  { x: 42, y: 12, w: 56, r: -24, node: <ProductCutout item={P.penPelikan} /> },
  ...[P.markerRed, P.flexlinerYellow, P.flexlinerGreen, P.markerBlue, P.flexlinerLavender].map((item, i) => ({
    x: 46,
    y: 40 + i * 5.5,
    w: 50,
    r: -4 + i * 1.2,
    node: <ProductCutout item={item} />,
  })),
  { x: 4, y: 66, w: 34, r: 14, node: <ProductCutout item={P.textmarkerPelikan} /> },
  { x: 74, y: 70, w: 20, r: -16, node: <ProductCutout item={P.eraserPelikan} /> },
];

/** Where the red-car notebook photo's punched holes and cover board sit (see scripts/extract-rings.mjs). */
export const RED_CAR_SPIRAL: SpiralPhoto = { rings: "/products/notebook-red-car-rings.webp", hinge: 10.5, body: [2.2, 2.2, 1.9] };

const shadow = "drop-shadow-[0_14px_14px_rgb(18_21_77/0.2)]";

/**
 * Static markup for the showcase stage. All motion is driven by one scrubbed GSAP timeline in
 * `Showcase` targeting the `sc-*` class names, so scrolling costs only transforms on a few nodes.
 */
export function ShowcaseArt({ note, rtl }: { note: readonly string[]; rtl?: boolean }) {
  return (
    <div
      aria-hidden
      dir="ltr"
      className="absolute top-1/2 left-1/2 aspect-square h-full max-h-[84vw] -translate-x-1/2 -translate-y-1/2 lg:h-auto lg:max-h-none lg:top-1/2 lg:right-[5%] lg:left-auto lg:w-[min(46vw,78svh)] lg:translate-x-0 lg:-translate-y-1/2 rtl:lg:right-auto rtl:lg:left-[5%]"
    >
      {/* 01 notebook: the real cover opens and closes */}
      <div className="sc-nb absolute top-[11%] left-[28%] w-[44%]">
        <Notebook
          cover={P.notebookRedCar.src}
          photo={RED_CAR_SPIRAL}
          coverClassName="sc-nb-cover"
          page={
            <span dir={rtl ? "rtl" : undefined} className="block">
              {note.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </span>
          }
        />
      </div>

      {/* 02 writing instruments: slide in one by one, tilt to a writing angle */}
      <div className={`sc-pens absolute top-[36%] left-[10%] w-[80%] opacity-0 ${shadow}`}>
        {PENS.map((p, i) => (
          <div key={i} className="sc-pen-i mb-[6%]" style={{ width: `${p.w}%`, marginLeft: `${p.x}%` }}>
            <ProductCutout item={p.item} />
          </div>
        ))}
      </div>

      {/* 03 colour: markers and highlighters fan out into an arc */}
      <div className={`sc-pencils absolute inset-0 opacity-0 ${shadow}`}>
        {FAN.map((item) => (
          <div key={item.src} className="absolute bottom-[10%] left-1/2 flex h-[64%] w-0 justify-center">
            <div className="sc-pencil relative h-full" style={{ aspectRatio: `${item.h} / ${item.w}` }}>
              {/* horizontal cut-out turned upright, writing end up */}
              <div
                className="absolute top-1/2 left-1/2"
                style={{ width: `${(item.w / item.h) * 100}%`, transform: "translate(-50%, -50%) rotate(90deg)" }}
              >
                <ProductCutout item={item} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 04 desk flat-lay */}
      {FLAT.map((f, i) => (
        <div key={i} className="sc-flat absolute opacity-0" style={{ left: `${f.x}%`, top: `${f.y}%`, width: `${f.w}%` } as CSSProperties}>
          <div className={shadow} style={{ transform: `rotate(${f.r}deg)` }}>
            {f.node}
          </div>
        </div>
      ))}
    </div>
  );
}

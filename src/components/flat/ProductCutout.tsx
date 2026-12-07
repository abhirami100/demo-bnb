import type { Cutout } from "@/data/products";
import { cn } from "@/lib/cn";

/** Responsive copies written by scripts/build-cutouts.mjs (only for files wider than the step). */
const STEPS = [320, 480, 800];

const srcSetOf = (item: Cutout) =>
  [...STEPS.filter((w) => item.w > w).map((w) => `${item.src.replace("/products/", `/products/w${w}/`)} ${w}w`), `${item.src} ${item.w}w`].join(", ");

type Props = {
  item: Cutout;
  /** Above-the-fold pieces: load right away. `priority` also asks for it first (use on one piece only). */
  eager?: boolean;
  priority?: boolean;
  /** Rendered width, for srcset (e.g. "(min-width:1024px) 17vw, 29vw"). */
  sizes?: string;
  className?: string;
};

/** A real product cut-out, sized by its parent's width. Decorative: the art containers are aria-hidden. */
export function ProductCutout({ item, eager = false, priority = false, sizes = "(min-width: 1024px) 30vw, 60vw", className }: Props) {
  return (
    <img
      src={item.src}
      srcSet={srcSetOf(item)}
      sizes={sizes}
      width={item.w}
      height={item.h}
      alt=""
      draggable={false}
      loading={eager || priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : eager ? undefined : "low"}
      decoding="async"
      className={cn("block h-auto w-full select-none", className)}
    />
  );
}

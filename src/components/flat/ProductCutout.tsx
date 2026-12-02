import type { Cutout } from "@/data/products";
import { cn } from "@/lib/cn";

/** A real product cut-out, sized by its parent's width. Decorative: the art containers are aria-hidden. */
export function ProductCutout({ item, eager = false, className }: { item: Cutout; eager?: boolean; className?: string }) {
  return (
    <img
      src={item.src}
      width={item.w}
      height={item.h}
      alt=""
      draggable={false}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={cn("block h-auto w-full select-none", className)}
    />
  );
}

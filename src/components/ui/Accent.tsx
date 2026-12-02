import { cn } from "@/lib/cn";

/** Renders a [before, accent, after] headline with the serif accent word. */
export function Accent({ parts, className }: { parts: readonly [string, string, string]; className?: string }) {
  const [a, b, c] = parts;
  return (
    <>
      {a}
      {b && <span className={cn("serif-accent font-normal", className)}>{b}</span>}
      {c}
    </>
  );
}

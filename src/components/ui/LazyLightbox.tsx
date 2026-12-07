"use client";

import dynamic from "next/dynamic";
import { useState, type ComponentProps } from "react";
import type { Lightbox as LightboxType } from "./Lightbox";

const Lightbox = dynamic(() => import("./Lightbox").then((m) => m.Lightbox), { ssr: false });

/**
 * The full-screen viewer's code is only downloaded the first time someone opens a product,
 * keeping it out of the initial page bundle. Once opened it stays mounted so its close animation runs.
 */
export function LazyLightbox(props: ComponentProps<typeof LightboxType>) {
  const [used, setUsed] = useState(false);
  if (props.index !== null && !used) setUsed(true);
  return used ? <Lightbox {...props} /> : null;
}

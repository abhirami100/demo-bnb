"use client";

import { motion } from "framer-motion";
import { useEffect, type ReactNode } from "react";

/**
 * Set after the first client mount. The server never runs effects, so the server HTML and the
 * hydrating first render both see `true`: the first page load paints its content straight away
 * (no sheet, no fade), which keeps FCP/LCP independent of the JavaScript download.
 */
let firstLoad = true;

/**
 * Page transition: an indigo sheet slides away as each route mounts, like turning a page.
 * Re-mounts on every client-side navigation (App Router template); skipped on the initial load.
 * Reduced-motion users get an instant transition via the global <MotionConfig reducedMotion="user">
 * plus a CSS override.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const animate = !firstLoad;
  useEffect(() => {
    firstLoad = false;
  }, []);

  return (
    <>
      {animate && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[70] origin-top bg-indigo"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.05 }}
        />
      )}
      {/* Opacity only: a transform here would break fixed/sticky descendants (lightbox, pinned scenes). */}
      <motion.div
        initial={animate ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
      >
        {children}
      </motion.div>
    </>
  );
}

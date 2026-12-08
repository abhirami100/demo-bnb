"use client";

import { useEffect, useState } from "react";

/** Mount children only once the element is near the viewport and the browser is idle. */
export function useNearViewport(ref: React.RefObject<Element | null>, rootMargin = "200px") {
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        if (e.isIntersecting) setNear(true);
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return { near, visible };
}

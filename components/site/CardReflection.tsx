"use client";

import { useEffect } from "react";

// One delegated listener also covers cards rendered after filtering or navigation.
export function CardReflection() {
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    function track(event: PointerEvent) {
      if (motion.matches || event.pointerType === "touch" || !(event.target instanceof Element)) return;
      const card = event.target.closest<HTMLElement>(".glass-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    }
    document.addEventListener("pointermove", track, { passive: true });
    return () => document.removeEventListener("pointermove", track);
  }, []);
  return null;
}

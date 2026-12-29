"use client";

import { useEffect, useRef } from "react";

export function LiquidMetal({ children }: { children: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const word = ref.current;
    const hero = word?.closest("section");
    if (!word || !hero) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const move = (e: PointerEvent) => {
      if (motion.matches) return;
      const bounds = hero.getBoundingClientRect();
      const x = (e.clientX - bounds.left) / bounds.width - 0.5;
      const y = (e.clientY - bounds.top) / bounds.height - 0.5;
      word.style.setProperty("--reflection", `${50 + x * 96}%`);
      word.style.setProperty("--rise", `${50 + y * 76}%`);
      word.style.setProperty("--angle", `${115 + x * 60 - y * 16}deg`);
    };
    const reset = () => {
      for (const property of ["--reflection", "--rise", "--angle"]) {
        word.style.removeProperty(property);
      }
    };
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", reset);
    motion.addEventListener("change", reset);
    return () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
      motion.removeEventListener("change", reset);
    };
  }, []);
  return <span className="liquid-metal" ref={ref}>{children}</span>;
}

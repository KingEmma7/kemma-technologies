"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

interface Props {
  src: string;
  alt: string;
  sizes: string;
}

export function MosaicRevealImage({ src, alt, sizes }: Props) {
  const wrapper = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const host = wrapper.current;
    if (!host) return;
    const target = host.closest("a") ?? host;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const cols = 24;
    const rows = 14;
    const tiles = Array.from({ length: cols * rows }, (_, i) => ({
      x: i % cols,
      y: Math.floor(i / cols),
      noise: (Math.sin(i * 77.5) + 1) / 2,
    }));
    let overlay: HTMLCanvasElement | undefined;
    let frame = 0;
    let revealed = false;

    function clear() {
      cancelAnimationFrame(frame);
      overlay?.remove();
      overlay = undefined;
    }

    const reveal = (shimmer: boolean) => {
      if (reduced.matches || overlay) return;
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");
      if (!context) return;
      canvas.setAttribute("aria-hidden", "true");
      const image = host.querySelector("img");
      let pixels: Uint8ClampedArray | undefined;
      // Sample each local thumbnail once, before resetting the canvas for the reveal.
      if (!shimmer && image?.complete && image.naturalWidth) {
        canvas.width = cols;
        canvas.height = rows;
        context.imageSmoothingQuality = "high";
        context.drawImage(image, 0, 0, cols, rows);
        pixels = context.getImageData(0, 0, cols, rows).data;
      }
      const colors = tiles.map(({ noise }, i) => {
        if (shimmer) return "#e3e8ff";
        if (!pixels) return `hsl(235, 8%, ${6 + noise ** 6 * 18}%)`;
        const gain = 0.08 + noise ** 3 * 0.26;
        const channel = (index: number) => 14 + pixels![i * 4 + index] * gain;
        return `rgb(${channel(0)} ${channel(1)} ${channel(2)})`;
      });
      canvas.width = cols * 24;
      canvas.height = rows * 24;
      overlay = canvas;
      host.appendChild(canvas);
      const start = performance.now();
      const duration = shimmer ? 450 : 800;
      const draw = (time: number) => {
        const t = Math.max(0, (time - start) / duration);
        context.clearRect(0, 0, canvas.width, canvas.height);
        for (const { x, y, noise } of tiles) {
          const delay = (x / cols * 0.4 + y / rows * 0.2 + noise * 0.4) * 0.68;
          const p = Math.min(1, Math.max(0, (t - delay) / 0.32));
          if (p >= 1) continue;
          const width = Math.ceil(Math.cos(p * Math.PI * 0.5) * 24);
          context.globalAlpha = shimmer ? Math.sin(p * Math.PI) * noise * 0.34 : (1 - p * p);
          context.fillStyle = colors[y * cols + x];
          context.fillRect(x * 24 + (24 - width) / 2, y * 24, width, 24);
        }
        if (t >= 1) clear();
        else frame = requestAnimationFrame(draw);
      };
      draw(start);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      revealed = true;
      observer.disconnect();
      reveal(false);
    });
    const shimmer = () => { if (revealed) reveal(true); };
    observer.observe(host);
    reduced.addEventListener("change", clear);
    target.addEventListener("pointerenter", shimmer);
    return () => {
      clear();
      observer.disconnect();
      reduced.removeEventListener("change", clear);
      target.removeEventListener("pointerenter", shimmer);
    };
  }, [src]);

  return (
    <span className="mosaic" ref={wrapper}>
      <Image src={src} alt={alt} width={1274} height={716} sizes={sizes} style={{ opacity: 1 }} />
    </span>
  );
}

"use client";

import { Hand, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { DistortionWaveButton } from "./DistortionWaveButton";
import styles from "./ThinkingOrb.module.css";

const center = 320;
const radius = 206;
const steps = 16;
const palette = ["#ffffff", "#99e9ff", "#c6acff", "#ffbee2", "#ffe7a9"];
const noise = (i: number) => (Math.sin(i * 43.318 + 127.43) + 1) / 2;

// Latitude rings with circumference-proportional counts give 328 evenly spaced dots.
const points = Array.from({ length: steps + 1 }, (_, row) => {
  const latitude = Math.PI * (row / steps - 0.5);
  const ring = Math.cos(latitude);
  const count = Math.max(1, Math.round(steps * 2 * ring));
  return Array.from({ length: count }, (_, col) => {
    const id = row * 32 + col;
    return {
      ring, height: Math.sin(latitude), angle: (col + row * 0.28) * 2 * Math.PI / count,
      reach: 0.08 + noise(id) * 0.33, drift: noise(id + 76) - 0.5,
      color: id % 7 === 0 ? 1 + (id % 4) : 0,
    };
  });
}).flat();

function project(turn: number, tilt: number, expansion: number) {
  const sin = Math.sin(tilt);
  const cos = Math.cos(tilt);
  const roll = -0.32;
  return points.map(({ ring, height, angle, reach, drift, color }) => {
    const longitude = angle + turn + drift * expansion * 0.45;
    const x = Math.sin(longitude) * ring;
    const y = height * cos - Math.cos(longitude) * ring * sin;
    const z = height * sin + Math.cos(longitude) * ring * cos;
    const scale = radius * (1 + reach * expansion) / (1 - z * 0.18);
    return {
      x: center + (x * Math.cos(roll) - y * Math.sin(roll)) * scale,
      y: center + (y * Math.cos(roll) + x * Math.sin(roll)) * scale,
      depth: Math.round((z + 1) * 8),
      color,
    };
  }).sort((a, b) => a.depth - b.depth);
}

// Use the same projection before hydration and when canvas is unavailable.
const still = project(0.5, 0.22, 0);
const fallback = Array.from({ length: 9 }, (_, band) =>
  still.filter(({ depth }) => Math.round(depth / 2) === band)
    .map(({ x, y }) => `M${x.toFixed(1)} ${y.toFixed(1)}h.01`).join(""),
);

// Cache the circles' luminous halos and out-of-focus edges, avoiding per-dot filters.
function sprite(color: string, depth: number) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 72;
  const ctx = canvas.getContext("2d")!;
  const t = depth / 16;
  const r = 0.08 + 0.22 * t ** 2;
  const ink = ctx.createRadialGradient(36, 36, 0, 36, 36, 36);
  ink.addColorStop(0, color);
  ink.addColorStop(Math.max(0.01, r * t - 0.025), color);
  ink.addColorStop(r + 0.025 + 0.14 * (1 - t), color + "20");
  ink.addColorStop(1, color + "00");
  ctx.globalAlpha = 0.13 + 0.87 * t ** 1.7;
  ctx.fillStyle = ink;
  ctx.fillRect(0, 0, 72, 72);
  return canvas;
}

function startOrb(element: HTMLCanvasElement, context: CanvasRenderingContext2D) {
  const sprites = palette.map((color) => Array.from({ length: 17 }, (_, i) => sprite(color, i)));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let turn = 0.5;
  let tilt = 0.22;
  let expansion = 0;
  let drag: { x: number; y: number } | null = null;
  let hovered = false;
  let visible = false;
  let frame = 0;
  let last = 0;
  let scroll = 0;
  let paused = false;

  function draw(time: number) {
    frame = 0;
    const dt = Math.min((time - last) / 1000, 0.05);
    last = time;
    if (!paused && !reduced.matches) {
      const target = Math.max(scroll, drag ? 1 : hovered ? 0.72 : 0);
      expansion += (target - expansion) * (1 - Math.exp(-dt * 9));
      if (!drag) turn += dt * 0.14;
    } else {
      expansion = 0;
    }
    const dots = project(turn + scroll * 0.45, tilt, expansion);
    context.clearRect(0, 0, 640, 640);
    context.globalCompositeOperation = "lighter";
    if (expansion > 0.05) {
      context.strokeStyle = `rgba(167, 187, 255, ${expansion * .22})`;
      context.beginPath();
      // Connect near neighbours in the front half of the expanded shell.
      for (let i = dots.length / 2; i < dots.length; i++) {
        const from = dots[i];
        for (let j = i + 1; j < dots.length; j++) {
          const to = dots[j];
          if (to.depth - from.depth > 2) break;
          if ((from.x - to.x) ** 2 + (from.y - to.y) ** 2 < 54 ** 2) {
            context.moveTo(from.x, from.y);
            context.lineTo(to.x, to.y);
          }
        }
      }
      context.stroke();
    }
    const size = 36 + expansion * 7;
    for (const dot of dots) {
      const hue = dot.color || (dot.depth < 12 ? (dot.x < center ? 1 : 2) : 0);
      context.drawImage(sprites[hue][dot.depth], dot.x - size / 2, dot.y - size / 2, size, size);
    }
    if (!element.dataset.ready) element.dataset.ready = "true";
    if (!paused && !reduced.matches && visible) frame = requestAnimationFrame(draw);
  }

  function refresh() {
    cancelAnimationFrame(frame);
    if (visible) frame = requestAnimationFrame(draw);
  }
  function resize() {
    const size = Math.round(element.clientWidth * Math.min(devicePixelRatio, 2));
    element.width = element.height = size;
    context.setTransform(size / 640, 0, 0, size / 640, 0, 0);
    refresh();
  }
  function onScroll() {
    if (paused || reduced.matches || !visible) return;
    const rect = element.getBoundingClientRect();
    scroll = Math.max(0, Math.min(1, -rect.top / rect.height * 1.6));
  }
  function onDown(e: PointerEvent) {
    if (reduced.matches || paused || !e.isPrimary) return;
    element.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, y: e.clientY };
  }
  function onMove(e: PointerEvent) {
    if (!e.isPrimary || reduced.matches || paused) return;
    hovered = e.pointerType === "mouse";
    if (!drag) return;
    turn += (e.clientX - drag.x) * 0.009;
    tilt = Math.max(-1.4, Math.min(1.4, tilt - (e.clientY - drag.y) * 0.009));
    drag = { x: e.clientX, y: e.clientY };
  }
  function onEnd() { drag = null; }
  function onLeave() { hovered = false; }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    onScroll();
    refresh();
  });
  observer.observe(element);
  const sizeObserver = new ResizeObserver(resize);
  sizeObserver.observe(element);
  resize();
  const events = new AbortController();
  const options = { signal: events.signal, passive: true };
  element.addEventListener("pointerdown", onDown, options);
  element.addEventListener("pointermove", onMove, options);
  element.addEventListener("lostpointercapture", onEnd, options);
  element.addEventListener("pointerleave", onLeave, options);
  window.addEventListener("scroll", onScroll, options);
  reduced.addEventListener("change", refresh, options);
  return {
    setPaused(value: boolean) { paused = value; onScroll(); refresh(); },
    dispose() {
      events.abort();
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      observer.disconnect();
    },
  };
}

export function ThinkingOrb() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const animation = useRef<ReturnType<typeof startOrb> | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = canvas.current;
    const ctx = element?.getContext("2d");
    if (!element || !ctx) return;
    const orb = startOrb(element, ctx);
    animation.current = orb;
    return () => orb.dispose();
  }, []);

  return (
    <div className={styles.stage} data-paused={paused}>
      <div className={styles.orb}>
        <div className={styles.light} aria-hidden="true" />
        <canvas ref={canvas} className={styles.canvas} aria-hidden="true" />
        <svg className={styles.still} viewBox="0 0 640 640" aria-hidden="true">
          {fallback.map((d, band) => (
            <path key={band} d={d} stroke={band < 6 ? "#b6ccff" : "white"} strokeLinecap="round"
              strokeWidth={2 + 8 * (band / 8) ** 2} strokeOpacity={0.11 + 0.89 * (band / 8) ** 1.7} />
          ))}
        </svg>
      </div>
      <div className={styles.tools}>
        <Hand size={15} strokeWidth={1.6} aria-hidden="true" />
        {paused ? "Rotation paused" : "Drag to rotate"}
        <DistortionWaveButton
          className={styles.pause}
          aria-label={paused ? "Play orb animation" : "Pause orb animation"}
          onClick={() => {
            animation.current?.setPaused(!paused);
            setPaused(!paused);
          }}
        >
          {paused ? <Play size={13} fill="currentColor" /> : <Pause size={13} fill="currentColor" />}
        </DistortionWaveButton>
      </div>
    </div>
  );
}

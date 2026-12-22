"use client";

import Link from "next/link";
import type { ComponentPropsWithoutRef, MouseEvent, PointerEvent } from "react";
import styles from "./DistortionWaveButton.module.css";

type WaveProps =
  | (ComponentPropsWithoutRef<"a"> & { href: string })
  | (ComponentPropsWithoutRef<"button"> & { href?: never });

function wave(event: PointerEvent<HTMLElement> | MouseEvent<HTMLElement>) {
  if (event.button !== 0 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const button = event.currentTarget;
  const lens = button.querySelector<HTMLElement>("[data-lens]");
  if (!lens) return;
  const rect = button.getBoundingClientRect();
  const x = event.type === "click" ? rect.width / 2 : event.clientX - rect.left;
  const y = event.type === "click" ? rect.height / 2 : event.clientY - rect.top;
  const diameter = 2.2 * Math.hypot(Math.max(x, rect.width - x), rect.height);
  // Bend the contents away from the impact point, then settle the whole pill.
  const face = button.querySelector<HTMLElement>("[data-wave-face]");
  if (face) {
    face.style.transformOrigin = `${x - face.offsetLeft}px ${y - face.offsetTop}px`;
    face.animate([
      { transform: "scale(1)" },
      { transform: "scale(1.065, 1.14)", offset: 0.22 },
      { transform: "scale(.985, .975)", offset: 0.58 },
      { transform: "scale(1)" },
    ], { duration: 340, easing: "ease-out" });
  }
  lens.style.left = x + "px";
  lens.style.top = y + "px";
  lens.style.width = diameter + "px";
  lens.getAnimations().forEach((animation) => animation.cancel());
  lens.animate([
    { transform: "scale(.03)", opacity: 1 },
    { transform: "scale(.52)", opacity: 0.9, offset: 0.38 },
    { transform: "scale(1)", opacity: 0 },
  ], { duration: 580, easing: "cubic-bezier(.19,.72,.36,1)" });
  button.animate([
    { scale: "1" }, { scale: ".95", offset: 0.23 },
    { scale: "1.018", offset: 0.62 }, { scale: "1" },
  ], { duration: 320, easing: "ease-out" });
}

export function DistortionWaveButton(props: WaveProps) {
  const className = `${styles.trigger} ${props.className ?? ""}`;
  const children = (
    <>
      <span className={styles.face} data-wave-face>{props.children}</span>
      <span aria-hidden="true" data-lens className={styles.lens} />
    </>
  );
  // Keyboard and assistive-technology clicks do not have a pointer origin.
  const keyboard = (event: MouseEvent<HTMLElement>) => {
    if (event.detail === 0) wave(event);
  };
  if (props.href !== undefined) {
    const attributes = {
      ...props, className, children,
      onPointerDown: (event: PointerEvent<HTMLAnchorElement>) => {
        wave(event);
        props.onPointerDown?.(event);
      },
      onClick: (event: MouseEvent<HTMLAnchorElement>) => {
        keyboard(event);
        props.onClick?.(event);
      },
    };
    if (!props.href.startsWith("/") || props.href.startsWith("/demo-sites/")) {
      return <a {...attributes} />;
    }
    return <Link {...attributes} />;
  }
  return (
    <button
      type="button"
      {...props}
      className={className}
      onPointerDown={(event) => { wave(event); props.onPointerDown?.(event); }}
      onClick={(event) => { keyboard(event); props.onClick?.(event); }}
    >
      {children}
    </button>
  );
}

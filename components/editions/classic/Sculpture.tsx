"use client";

import { useEffect, useRef, useState } from "react";
import { observeSculpture } from "./observe-sculpture";
import styles from "./classic.module.css";
export function Sculpture() {
  const host = useRef<HTMLDivElement>(null);
  const focusSculpture = useRef(false);
  const [available, setAvailable] = useState(false);
  const [requested, setRequested] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let cancelled = false;
    let started = false;
    let dispose: (() => void) | undefined;
    const autoLoad = matchMedia(
      "(min-width: 761px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const load = async () => {
      if (started) return;
      started = true;
      try {
        const { createSculpture } = await import("./sculpture-scene");
        if (cancelled) return;
        if (!requested && !autoLoad.matches) {
          started = false;
          return;
        }
        dispose = createSculpture(element, () => {
          setAvailable(false);
          setUnavailable(true);
        });
        setAvailable(Boolean(dispose));
        setUnavailable(!dispose);
      } catch {
        if (!cancelled) setUnavailable(true);
      }
    };

    const stop = requested ? undefined : observeSculpture(element, autoLoad, load);
    if (requested) void load();

    return () => {
      cancelled = true;
      stop?.();
      dispose?.();
    };
  }, [requested]);

  useEffect(() => {
    if (!available || !focusSculpture.current) return;
    focusSculpture.current = false;
    host.current?.focus({ preventScroll: true });
  }, [available]);

  return (
    <div className={styles.sculptureArea}>
      <div
        id="sculpture"
        className={styles.sculpture}
        ref={host}
        role={available ? "group" : "img"}
        aria-label={
          available
            ? "Interactive layered color sculpture"
            : "Three layered color lenses"
        }
        aria-describedby={available ? "sculpture-help" : undefined}
        tabIndex={available ? 0 : undefined}
      >
        <svg
          className={styles.sculptureFallback}
          viewBox="0 0 600 600"
          aria-hidden="true"
        >
          <g transform="translate(300 300)" strokeWidth="5">
            <ellipse className={styles.lensOne} cx="-104" rx="104" ry="162" opacity=".72" transform="rotate(-13 -104 0)" />
            <ellipse className={styles.lensTwo} cx="0" rx="104" ry="162" opacity=".8" />
            <ellipse className={styles.lensThree} cx="104" rx="104" ry="162" opacity=".78" transform="rotate(13 104 0)" />
            <ellipse className={styles.lensGlint} cx="104" rx="93" ry="151" opacity=".35" transform="rotate(13 104 0)" />
          </g>
        </svg>
      </div>
      {!available && (!unavailable || requested) && (
        <button
          type="button"
          className={styles.sculptureActivate}
          aria-controls="sculpture"
          aria-disabled={requested}
          onClick={() => {
            if (requested) return;
            focusSculpture.current = true;
            setRequested(true);
          }}
        >
          {unavailable ? "3D view unavailable" : requested ? "Loading 3D view…" : "Explore in 3D"}
        </button>
      )}
      <p className="sr-only" role="status">
        {unavailable && requested ? "The 3D view is unavailable on this device." : ""}
      </p>
      <p id="sculpture-help" className="sr-only">
        Drag sideways or use arrow keys to turn the sculpture. Press Home to
        reset the view. Motion follows your device setting.
      </p>
    </div>
  );
}

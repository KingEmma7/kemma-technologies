"use client";

import { FilePenLine, Layers, MessageCircle, PanelsTopLeft, Plus } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import styles from "./GooeyFab.module.css";

const actions = [
  { href: "/pricing", label: "Quote", Icon: FilePenLine },
  { href: "/work", label: "Work", Icon: Layers },
  { href: "/demos", label: "Demos", Icon: PanelsTopLeft },
  { href: "/contact", label: "Contact", Icon: MessageCircle },
];

export function GooeyFab() {
  const id = useId();
  const dock = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);
  const [open, setOpen] = useState(false);
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    const element = dock.current;
    if (!element) return;

    // Reserve the entire open footprint so the dock never covers a submit button.
    const submits = Array.from(document.querySelectorAll('form [type="submit"]'));
    const measure = () => {
      const box = element.getBoundingClientRect();
      const overlaps = submits.some((button) => {
        const rect = button.getBoundingClientRect();
        return rect.right > box.left && rect.left < box.right &&
          rect.bottom > box.top && rect.top < box.bottom;
      });
      setAvailable(!overlaps);
      if (overlaps) setOpen(false);
    };

    const observer = new ResizeObserver(measure);
    observer.observe(element);
    if (submits.length) {
      observer.observe(document.body);
      window.addEventListener("resize", measure);
      window.addEventListener("scroll", measure, { passive: true });
    }
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    firstLink.current?.focus({ preventScroll: true });
    const dismiss = (event: Event) => {
      if (event.target instanceof Node && !dock.current?.contains(event.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus({ preventScroll: true });
      }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={dock} className={styles.dock} data-open={open} data-available={available}>
      {/* Filter only the backing shapes so the text, icons and focus rings stay sharp. */}
      <svg width="0" height="0" aria-hidden="true">
        <defs>
          <filter id={`${id}-goo`} colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="7" />
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10" />
          </filter>
        </defs>
      </svg>
      <div className={styles.liquid} aria-hidden="true" style={{ filter: `url(#${id}-goo)` }}>
        {actions.map(({ href }) => <span key={href} className={styles.drop} />)}
      </div>
      <button
        ref={trigger}
        className={styles.trigger}
        type="button"
        aria-label="Quick actions"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        <Plus aria-hidden="true" size={26} strokeWidth={1.8} />
      </button>
      <nav id={id} aria-label="Quick links" inert={!open}>
        {actions.map(({ href, label, Icon }, index) => (
          <Link
            key={href}
            href={href}
            ref={index === 0 ? firstLink : undefined}
            className={styles.action}
            onClick={() => setOpen(false)}
          >
            <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}

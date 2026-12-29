"use client";

import { useEffect, useId, useRef } from "react";
import { ChevronDown } from "lucide-react";
import styles from "./SoftBodyAvatars.module.css";

const characters = [
  {
    name: "Platforms",
    example: "Customer portals and admin dashboards",
    shape: "M42 39C52 5 91 7 102 38Q103 42 108 44C136 54 131 94 106 101Q102 102 101 106C90 137 51 136 42 104Q41 101 37 100C10 92 9 51 37 44Q41 43 42 39Z",
    colors: ["#adebff", "#6bccf6", "#328ec6", "#18679f"],
    face: "translate(64 77) rotate(-4)",
  },
  {
    name: "Websites & Commerce",
    example: "Storefronts and online ordering",
    shape: "M51 31C60 9 83 8 95 32Q97 36 102 37C125 39 132 64 119 80Q116 84 117 89C121 112 101 131 80 121Q72 117 66 121C45 130 24 117 27 92Q28 86 24 81C9 62 19 39 40 37Q48 36 51 31Z",
    colors: ["#66ffc3", "#0fe396", "#00af64", "#00734b"],
    face: "translate(62 78) rotate(-3)",
  },
  {
    name: "Product Engineering",
    example: "API integrations and accessibility reviews",
    shape: "M26 94C28 72 24 51 41 35C55 20 83 20 99 36C115 52 111 76 116 98C119 114 112 124 101 118C93 114 92 111 86 114C72 122 64 120 55 113C46 106 43 114 34 112Q22 111 26 94Z",
    colors: ["#ffffff", "#e4e3ef", "#a6a5bb", "#5c5c74"],
    face: "translate(78 62) rotate(6) scale(.9 1)",
  },
  {
    name: "AI Craft",
    example: "AI tools integrated into everyday workflows",
    shape: "M23 70C21 33 32 27 65 20C100 12 117 22 120 50C125 95 125 113 96 122C50 135 28 132 25 101Z",
    colors: ["#ffb9ed", "#f880d3", "#d642ac", "#9d277b"],
    face: "translate(62 69) rotate(-3)",
  },
];

function Character({ shape, colors, face, name }: (typeof characters)[number]) {
  const id = useId();
  const paint = (part: string) => `url(#${id}-${part})`;
  const inverse = `M-24 -24H168V168H-24Z${shape}`;

  return (
    <svg className={styles.body} viewBox="0 0 144 144" aria-hidden="true">
      <defs>
        <clipPath id={`${id}-clip`}>
          <path d={shape} />
        </clipPath>
        <radialGradient id={`${id}-color`} cx="23%" cy="20%" r="90%">
          <stop stopColor={colors[0]} />
          <stop offset=".42" stopColor={colors[1]} />
          <stop offset=".85" stopColor={colors[2]} />
          <stop offset="1" stopColor={colors[3]} />
        </radialGradient>
        <filter id={`${id}-soft`}>
          <feGaussianBlur stdDeviation="4.4" />
        </filter>
        <filter id={`${id}-grain`}>
          <feTurbulence type="fractalNoise" baseFrequency=".66" numOctaves="2" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>
      <g clipPath={paint("clip")}>
        <path d={shape} fill={paint("color")} />
        {/* The inverted silhouette casts soft shadows inside each lobe. */}
        <g filter={paint("soft")} fillRule="evenodd">
          <path d={inverse} fill={colors[3]} fillOpacity=".68" transform="translate(-5 -7)" />
          <path d={inverse} fill="white" fillOpacity=".5" transform="translate(2 3)" />
          {name === "Product Engineering" && (
            <>
              <path d="M37 117Q38 110 48 78Q45 104 56 115ZM77 122Q84 108 88 88Q88 107 103 122Z" fill="#323246" fillOpacity=".65" />
              <path d="M53 115Q60 105 64 84Q62 105 73 120Z" fill="white" fillOpacity=".7" />
            </>
          )}
        </g>
        <path d={shape} fill="none" stroke="white" strokeOpacity=".18" strokeWidth="2" />
        <path d={shape} filter={paint("grain")} opacity=".1" />
      </g>
      <g transform={face}>
        <g className={styles.eyes} fill="#191831">
          <ellipse cx="-13" rx="6.5" ry="8.8" />
          <ellipse cx="13" rx="6.5" ry="8.8" />
        </g>
      </g>
    </svg>
  );
}

function bounce(target: HTMLElement, strength: number) {
  const body = target.querySelector("svg");
  if (!body || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Sample a damped spring once per gesture. Preserve volume as the body squashes.
  const frames = Array.from({ length: 28 }, (_, frame) => {
    const t = frame / 27;
    const offset = strength * Math.exp(-5 * t) * Math.sin(4 * Math.PI * t);
    const height = 1 - offset;
    const rise = Math.min(0, offset * 80);
    return { transform: `translateY(${rise}%) scale(${1 / height}, ${height})` };
  });
  body.animate(frames, { duration: 440 });
}

export function SoftBodyAvatars() {
  const row = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = row.current;
    if (!container) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const eyes = Array.from(container.querySelectorAll<SVGGElement>(`.${styles.eyes}`));
    let frame = 0;
    let visible = false;
    let pointerX = 0;
    let pointerY = 0;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(container);

    function look({ clientX, clientY }: PointerEvent) {
      if (!visible || reduced.matches) return;
      pointerX = clientX;
      pointerY = clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const bounds = eyes.map((pair) => pair.ownerSVGElement!.getBoundingClientRect());
        eyes.forEach((pair, i) => {
          const { x, y, width, height } = bounds[i];
          const dx = pointerX - (x + width / 2);
          const dy = pointerY - (y + height / 2);
          const distance = Math.max(1, width / 2, Math.hypot(dx, dy));
          pair.style.transform = `translate(${(dx / distance) * 14}px, ${(dy / distance) * 10}px)`;
        });
      });
    }

    window.addEventListener("pointermove", look, { passive: true });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", look);
    };
  }, []);

  return (
    <div ref={row} className={styles.row}>
      {characters.map((character) => (
        <details key={character.name} className={styles.avatar}>
          <summary
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") bounce(event.currentTarget, 0.18);
            }}
            onClick={(event) => bounce(event.currentTarget, 0.32)}
          >
            <Character {...character} />
            <span className={styles.caption}>
              {character.name}
              <ChevronDown size={14} aria-hidden="true" />
            </span>
          </summary>
          <p>{character.example}</p>
        </details>
      ))}
    </div>
  );
}

"use client";

import { useClassicPalette, PALETTES } from "./theme";
import styles from "./classic.module.css";

export function PaletteSwitcher() {
  const [choice, setPalette] = useClassicPalette();

  return (
    <div className={styles.paletteSwitcher} role="group" aria-label="Color theme" data-choice={choice}>
      {PALETTES.map((item, index) => (
        <button
          type="button"
          key={item.id}
          className={styles.palettePosition}
          aria-label={`Color theme ${index + 1}: ${item.name}`}
          aria-pressed={choice === item.id}
          onClick={() => setPalette(item.id)}
        >
          <span
            className={styles.paletteSwatch}
            aria-hidden="true"
            style={{
              background: `conic-gradient(${item.colors[1]} 0 40%, ${item.colors[2]} 40% 59%, ${item.colors[0]} 59% 100%)`,
            }}
          />
        </button>
      ))}
    </div>
  );
}

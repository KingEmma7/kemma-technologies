"use client";

import type { ReactNode } from "react";
import { useClassicPalette, useClassicTheme } from "./theme";
import styles from "./classic.module.css";

export function ClassicEdition({ children }: { children: ReactNode }) {
  const [palette] = useClassicPalette();
  const [theme] = useClassicTheme();

  return (
    <div
      className={`classic-edition ${styles.edition}`}
      data-classic-palette={palette}
      data-classic-theme={theme}
    >
      {children}
    </div>
  );
}

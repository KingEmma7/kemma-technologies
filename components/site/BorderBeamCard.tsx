import type { ReactNode } from "react";
import styles from "./BorderBeamCard.module.css";

export function BorderBeamCard({ children }: { children: ReactNode }) {
  return (
    <div className={`glass-card ${styles.panel}`}>
      <span aria-hidden="true" className={styles.aurora} />
      {children}
    </div>
  );
}

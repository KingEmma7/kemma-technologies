import { useSyncExternalStore } from "react";

export const PALETTES = [
  { id: "powder", name: "Powder + Poppy", colors: ["#dce7f1", "#f06b50", "#1f283d"] },
  { id: "golden", name: "Golden Paper", colors: ["#f7f3e9", "#e6aa24", "#492e50"] },
  { id: "electric", name: "Electric Editorial", colors: ["#fffaf1", "#1f3fd2", "#f1b821"] },
] as const;

const paletteIds = PALETTES.map(({ id }) => id);
const listeners = new Set<() => void>();
const fallback = new Map<string, string>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

function usePreference<T extends string>(key: string, choices: readonly T[]) {
  const value = useSyncExternalStore(
    subscribe,
    () => {
      try {
        return fallback.get(key) ?? localStorage.getItem(key);
      } catch {
        return null;
      }
    },
    () => null,
  );
  const choice = choices.find((item) => item === value) ?? choices[0];

  function save(item: T) {
    try {
      localStorage.setItem(key, item);
      fallback.delete(key);
    } catch {
      // Keep the controls usable when the browser blocks storage.
      fallback.set(key, item);
    }
    // Storage events only fire in other tabs.
    listeners.forEach((onChange) => onChange());
  }

  return [choice, save] as const;
}

export function useClassicTheme() {
  return usePreference("kemma-classic-theme", ["light", "dark"]);
}

export function useClassicPalette() {
  return usePreference("kemma-classic-palette", paletteIds);
}

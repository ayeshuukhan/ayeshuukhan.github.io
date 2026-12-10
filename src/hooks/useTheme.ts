import { useCallback, useEffect, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";

export type Theme = "light" | "dark";

const THEME_KEY = "theme";
// The toggle appears in more than one place in the navbar, so instances tell each other about changes.
const SYNC_EVENT = "theme-sync";

const readTheme = (): Theme | null => {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
};

const initialTheme = (): Theme =>
  readTheme() ?? (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");

export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(initialTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("light", theme === "light");
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
  }, [theme]);

  useEffect(() => {
    const sync = (e: Event) => setTheme((e as CustomEvent<Theme>).detail);
    window.addEventListener(SYNC_EVENT, sync);
    return () => window.removeEventListener(SYNC_EVENT, sync);
  }, []);

  const chooseTheme = useCallback((next: Theme, event?: MouseEvent) => {
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Storage can be blocked (private window). The choice then lasts for this visit only.
    }
    const root = document.documentElement;
    const apply = () => {
      root.classList.toggle("light", next === "light");
      root.classList.toggle("dark", next === "dark");
      setTheme(next);
      window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: next }));
    };

    const doc = document as Document & {
      startViewTransition?: (update: () => void) => { ready: Promise<void> };
    };
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Older browsers, or no click to grow from: ease the colours instead.
    if (!doc.startViewTransition || still || !event) {
      root.classList.add("theme-transition");
      window.setTimeout(() => root.classList.remove("theme-transition"), 500);
      apply();
      return;
    }

    const box = event.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    doc
      .startViewTransition(() => flushSync(apply))
      .ready.then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 600, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" },
        );
      })
      .catch(() => {
        // The browser skipped the effect. The theme has still changed.
      });
  }, []);

  return { theme, chooseTheme };
};
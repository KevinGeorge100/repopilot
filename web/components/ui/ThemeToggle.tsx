"use client";
import { useSyncExternalStore } from "react";
import { Moon, Sun } from "./Icons";

type Theme = "light" | "dark";

// The theme lives on <html data-theme> (set by the inline script in layout.tsx before first paint).
// Subscribing to it keeps this button correct without copying it into state from an effect.
function subscribe(onChange: () => void) {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}
const read = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

/** Switches the theme. Storage is optional. */
export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, read, () => "light" as Theme);
  const next: Theme = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={() => {
        document.documentElement.dataset.theme = next;
        try {
          localStorage.setItem("repopilot.theme", next);
        } catch {
          /* private mode: the choice just lasts for this visit */
        }
      }}
      className="press inline-flex h-11 w-11 items-center justify-center rounded-md text-ink hover:bg-surface-2"
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
    >
      <span key={theme} className="pop inline-flex">
        {theme === "dark" ? <Sun /> : <Moon />}
      </span>
    </button>
  );
}

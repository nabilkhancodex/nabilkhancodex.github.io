import { useEffect, useRef, useState } from "react";
import { FaPalette, FaTimes, FaCheck } from "react-icons/fa";

/* Color theme picker: the palette button in the bottom-left corner.
   Visitors can switch themes, and their choice is remembered in this browser.
   First-time visitors get the default set by data-theme="..." on <html> in index.html.
   A small script in index.html applies a saved theme before the page paints,
   so its STORAGE_KEY and theme list must match the ones here. */

const STORAGE_KEY = "portfolio-theme";

const THEMES = [
  { id: "aurora", name: "Aurora", colors: ["#060a12", "#2dd4bf", "#818cf8"] },
  { id: "emerald", name: "Emerald", colors: ["#09090b", "#34d399", "#22d3ee"] },
  { id: "ember", name: "Ember", colors: ["#0c0a09", "#fbbf24", "#fb7185"] },
  { id: "violet", name: "Violet", colors: ["#0a0915", "#a78bfa", "#f472b6"] },
  { id: "neon", name: "Neon", colors: ["#0a0a0a", "#a3e635", "#34d399"] },
  { id: "sunset", name: "Sunset", colors: ["#120a12", "#ff8a65", "#f472b6"] },
  { id: "royal", name: "Royal", colors: ["#070d1f", "#e9c46a", "#f4a261"] },
  { id: "cyber", name: "Cyber", colors: ["#0b0716", "#ff4fa3", "#4cc9f0"] },
  { id: "paper", name: "Paper (light)", colors: ["#f8fafc", "#4f46e5", "#0891b2"] },
];

export default function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "royal");
  const rootRef = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    // Match the mobile browser's address bar to the theme background
    const bg = THEMES.find((t) => t.id === theme)?.colors[0];
    if (bg) document.querySelector('meta[name="theme-color"]')?.setAttribute("content", bg);
  }, [theme]);

  // Close the panel on Escape or a click outside it
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onPointer = (e) => !rootRef.current?.contains(e.target) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  function choose(id) {
    setTheme(id);
    try {
      localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // Storage can be blocked (e.g. some private modes); the theme still applies for this visit
    }
  }

  return (
    <div ref={rootRef} className="fixed bottom-8 left-8 z-50">
      {open && (
        <div
          id="theme-picker"
          className="mb-3 w-64 rounded-2xl border border-ink-700 bg-ink-900/95 backdrop-blur-lg p-4 shadow-2xl"
        >
          <p className="font-semibold">Color theme</p>
          <div className="mt-3 space-y-1">
            {THEMES.map((t) => (
              <button
                key={t.id}
                onClick={() => choose(t.id)}
                aria-pressed={theme === t.id}
                className={`w-full flex items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                  theme === t.id ? "bg-ink-800" : "hover:bg-ink-800/60"
                }`}
              >
                <span className="flex -space-x-1.5" aria-hidden="true">
                  {t.colors.map((c) => (
                    <span
                      key={c}
                      className="w-5 h-5 rounded-full border-2 border-ink-900"
                      style={{ background: c }}
                    />
                  ))}
                </span>
                <span className="flex-1">{t.name}</span>
                {theme === t.id && <FaCheck className="text-accent-400" aria-hidden="true" />}
              </button>
            ))}
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close color theme picker" : "Change color theme"}
        aria-expanded={open}
        aria-controls="theme-picker"
        title="Change color theme"
        className="w-14 h-14 rounded-full bg-ink-900 border border-ink-700 hover:border-accent-400 text-accent-400 text-xl flex items-center justify-center shadow-lg transition-colors"
      >
        {open ? <FaTimes /> : <FaPalette />}
      </button>
    </div>
  );
}

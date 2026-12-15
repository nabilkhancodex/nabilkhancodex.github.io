import { useEffect, useState } from "react";
import { FaPalette, FaTimes, FaCheck } from "react-icons/fa";

/* DEV-ONLY color picker.
   Shows a palette button (bottom-left) while you run `npm run dev`, so you
   can try every theme live. It is NOT included in the production build.
   To keep a theme, set data-theme="..." on <html> in index.html. */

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

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <div className="fixed bottom-8 left-8 z-50">
      {open && (
        <div className="mb-3 w-64 rounded-2xl border border-ink-700 bg-ink-900/95 backdrop-blur-lg p-4 shadow-2xl">
          <div className="flex items-center justify-between">
            <p className="font-semibold">Color theme</p>
            <span className="text-xs text-ink-500">dev preview</span>
          </div>
          <div className="mt-3 space-y-1">
            {THEMES.map((t) => (
              <button
                key={t.id}
                onClick={() => setTheme(t.id)}
                className={`w-full flex items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                  theme === t.id ? "bg-ink-800" : "hover:bg-ink-800/60"
                }`}
              >
                <span className="flex -space-x-1.5">
                  {t.colors.map((c) => (
                    <span
                      key={c}
                      className="w-5 h-5 rounded-full border-2 border-ink-900"
                      style={{ background: c }}
                    />
                  ))}
                </span>
                <span className="flex-1">{t.name}</span>
                {theme === t.id && <FaCheck className="text-accent-400" />}
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs leading-5 text-ink-500">
            To keep it, set this in index.html:
            <code className="mt-1 block rounded-lg bg-ink-800 px-2 py-1 text-accent-400">
              data-theme="{theme}"
            </code>
          </p>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close color picker" : "Open color picker"}
        className="w-14 h-14 rounded-full bg-ink-900 border border-ink-700 hover:border-accent-400 text-accent-400 text-xl flex items-center justify-center shadow-lg transition-colors"
      >
        {open ? <FaTimes /> : <FaPalette />}
      </button>
    </div>
  );
}

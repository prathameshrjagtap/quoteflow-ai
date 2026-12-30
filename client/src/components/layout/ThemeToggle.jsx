import { useEffect, useState } from "react";

/* Light/dark toggle. Default light; choice persists in localStorage.
   Dark styling stays in the components; light is applied via html.light
   overrides in index.css. Quotation preview is always white. */
export function getTheme() {
  try {
    return localStorage.getItem("quotarc-theme") === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}
export function applyTheme(theme) {
  document.documentElement.classList.toggle("light", theme === "light");
  document.documentElement.classList.toggle("dark", theme === "dark");
}
export default function ThemeToggle({ className = "" }) {
  const [theme, setTheme] = useState(getTheme);
  useEffect(() => { applyTheme(theme); }, [theme]);
  const toggle = () => {
    const next = theme === "light" ? "dark" : "light";
    try { localStorage.setItem("quotarc-theme", next); } catch {}
    setTheme(next);
  };
  return (
    <button type="button" onClick={toggle} aria-label="Theme badliye"
      className={`px-3 py-2 rounded-lg text-sm font-medium bg-slate-800 text-slate-300 hover:text-emerald-400 transition-colors ${className}`}>
      {theme === "light" ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}

"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // localStorage unavailable — ignore
    }
  };

  if (!mounted) {
    return <div className="w-9 h-9" aria-hidden="true" />;
  }

  return (
    <button
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      className="relative w-9 h-9 rounded-full flex items-center justify-center border border-sky-mid/50 dark:border-sky-deep/40 bg-white/60 dark:bg-white/5 backdrop-blur hover:border-sky-deep transition-colors"
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-dawn" strokeWidth={1.75} />
      ) : (
        <Moon className="w-4 h-4 text-sky-deep" strokeWidth={1.75} />
      )}
    </button>
  );
}

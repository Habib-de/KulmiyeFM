import React, { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";

const KEY = "kfm-theme";
const read = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

// Sun / moon button. The choice is saved in the browser; on a first visit the
// site follows the device setting (light or dark).
const ThemeToggle = ({ className = "w-10 h-10 rounded-full hover:bg-primary/10" }) => {
  const [theme, setTheme] = useState(read);

  useEffect(() => {
    // First visit without a saved choice: follow the device
    if (!document.documentElement.dataset.theme) {
      let saved = null;
      try {
        saved = localStorage.getItem(KEY);
      } catch {
        /* ignore */
      }
      const start = saved || (window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      document.documentElement.dataset.theme = start;
      setTheme(start);
    }
    // Keep several buttons (desktop bar and phone menu) in step
    const sync = () => setTheme(read());
    window.addEventListener("kfm-theme", sync);
    return () => window.removeEventListener("kfm-theme", sync);
  }, []);

  const toggle = () => {
    const next = read() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* ignore */
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "dark" ? "#0d1a28" : "#eef5fa");
    window.dispatchEvent(new Event("kfm-theme"));
  };

  const dark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={dark}
      className={`relative grid place-items-center text-primary text-lg transition-colors ${className}`}
    >
      <span className="relative w-5 h-5">
        <FaSun
          className={`absolute inset-0 m-auto transition-all duration-500 ${
            dark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"
          }`}
        />
        <FaMoon
          className={`absolute inset-0 m-auto transition-all duration-500 ${
            dark ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100"
          }`}
        />
      </span>
    </button>
  );
};

export default ThemeToggle;
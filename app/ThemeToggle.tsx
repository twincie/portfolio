"use client";

export default function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = root.dataset.theme === "dark" || (!root.dataset.theme && prefersDark);
    const nextTheme = isDark ? "light" : "dark";
    root.dataset.theme = nextTheme;

    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch {
      // The current page can still change themes when storage is restricted.
    }
  }

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={toggleTheme}
    >
      <span className="light-theme-action">
        <span className="visually-hidden">Switch to light mode</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" /></svg>
      </span>
      <span className="dark-theme-action">
        <span className="visually-hidden">Switch to dark mode</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 15.1A8.5 8.5 0 0 1 8.9 4a8.5 8.5 0 1 0 11.1 11.1Z" /></svg>
      </span>
    </button>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { navigation } from "./navigation";

export default function MobileMenu() {
  const menuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape" || !menu?.open) return;
      event.preventDefault();
      menu.open = false;
      menu.querySelector("summary")?.focus();
    }

    menu.addEventListener("keydown", closeOnEscape);
    return () => menu.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <details
      className="mobile-menu"
      ref={menuRef}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          event.currentTarget.open = false;
        }
      }}
    >
      <summary className="menu-toggle">
        <span className="visually-hidden">Navigation menu</span>
        <span className="menu-icon" aria-hidden="true" />
      </summary>
      <nav className="mobile-navigation" aria-label="Mobile navigation">
        {navigation.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            onClick={() => {
              const menu = menuRef.current;
              if (menu) menu.open = false;
            }}
          >
            {label}
          </a>
        ))}
      </nav>
    </details>
  );
}

"use client";

import { useState, type ReactNode } from "react";

type Skill = { name: string; icon: ReactNode };

export default function SkillIcons({ skills }: { skills: Skill[] }) {
  const [pinned, setPinned] = useState<string | null>(null);
  const [dismissed, setDismissed] = useState<string | null>(null);

  return (
    <ul className="skill-icons">
      {skills.map(({ name, icon }) => (
        <li key={name}>
          <button
            className="skill-icon"
            type="button"
            aria-label={name}
            aria-pressed={pinned === name}
            data-dismissed={dismissed === name || undefined}
            onClick={() => {
              setPinned(pinned === name ? null : name);
              setDismissed(null);
            }}
            onBlur={() => {
              setPinned(null);
              setDismissed(null);
            }}
            onPointerLeave={() => setDismissed(null)}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setPinned(null);
                setDismissed(name);
              }
            }}
          >
            {icon}
            <span className="skill-name" aria-hidden="true">{name}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

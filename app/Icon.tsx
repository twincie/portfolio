const icons = {
  bank: "M3 21h18M4 10h16M6 10v8m6-8v8m6-8v8M3 7l9-4 9 4v3H3z",
  calculator: "M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm2 5h8m-8 5h.01M12 12h.01M16 12h.01M8 17h.01M12 17h.01M16 17h.01",
  terminal: "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm2 5 3 3-3 3m6 0h4",
  scan: "M4 7V5a1 1 0 0 1 1-1h2m10 0h2a1 1 0 0 1 1 1v2m0 10v2a1 1 0 0 1-1 1h-2m-10 0H5a1 1 0 0 1-1-1v-2m4-8h8m-8 4h8m-8 4h4",
  headphones: "M3 13v-1a9 9 0 0 1 18 0v1M3 13h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm18 0h-3a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2z",
  browser: "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM3 9h18M7 6.5h.01m3 0h.01M7 13h10m-10 3h6",
  book: "M12 7c-2.5-2-6-2.5-9-1v13c3-1.5 6.5-1 9 1 2.5-2 6-2.5 9-1V6c-3-1.5-6.5-1-9 1zm0 0v13",
  research: "M9 15h4m-8 6h14m-3-9a5 5 0 0 1 0 9m-4-8-3-2 5-8 3 2zm-1.5-.9-1 1.7",
  film: "M3 8h18v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm0 0 17-5m-12 3 3 2m3-4 3 2M3 12h18m-10 3 4 2-4 2z",
  braces: "M8 4H7a2 2 0 0 0-2 2v3a3 3 0 0 1-3 3 3 3 0 0 1 3 3v3a2 2 0 0 0 2 2h1m8-16h1a2 2 0 0 1 2 2v3a3 3 0 0 0 3 3 3 3 0 0 0-3 3v3a2 2 0 0 1-2 2h-1",
  network: "M9 3h6v6H9zM3 15h6v6H3zm12 0h6v6h-6zM12 9v3m-6 3v-3h12v3",
  cycle: "M20 7a7.5 7.5 0 0 0-13-1L4 9m0-4v4h4m-4 8a7.5 7.5 0 0 0 13 1l3-3m0 4v-4h-4",
  test: "M8 3h8m-6 0v6l-5 8a2 2 0 0 0 2 4h10a2 2 0 0 0 2-4l-5-8V3M8 14h8m-6 3 1 1 3-3",
  pin: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
  mail: "M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm-2 2 10 6 10-6",
  send: "m22 2-7 20-4-9-9-4 20-7zM22 2 11 13",
  download: "M12 3v12m-5-5 5 5 5-5M4 16v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4",
};

export type IconName = keyof typeof icons | "github" | "linkedin";

export default function Icon({ name }: { name: IconName }) {
  if (name === "github" || name === "linkedin") {
    return <span className={`icon social-icon social-icon--${name}`} aria-hidden="true" />;
  }

  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={icons[name]} />
    </svg>
  );
}

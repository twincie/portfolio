const icons = {
  bank: "M3 21h18M4 10h16M6 10v8m6-8v8m6-8v8M3 7l9-4 9 4v3H3z",
  calculator: "M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm2 5h8m-8 5h.01M12 12h.01M16 12h.01M8 17h.01M12 17h.01M16 17h.01",
  scan: "M4 7V5a1 1 0 0 1 1-1h2m10 0h2a1 1 0 0 1 1 1v2m0 10v2a1 1 0 0 1-1 1h-2m-10 0H5a1 1 0 0 1-1-1v-2m4-8h8m-8 4h8m-8 4h4",
  headphones: "M3 13v-1a9 9 0 0 1 18 0v1M3 13h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm18 0h-3a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2z",
  book: "M12 7c-2.5-2-6-2.5-9-1v13c3-1.5 6.5-1 9 1 2.5-2 6-2.5 9-1V6c-3-1.5-6.5-1-9 1zm0 0v13",
  research: "M9 15h4m-8 6h14m-3-9a5 5 0 0 1 0 9m-4-8-3-2 5-8 3 2zm-1.5-.9-1 1.7",
  pin: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
  mail: "M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm-2 2 10 6 10-6",
  send: "m22 2-7 20-4-9-9-4 20-7zM22 2 11 13",
  download: "M12 3v12m-5-5 5 5 5-5M4 16v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4",
  github: "M9 19c-4.3 1.5-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.8a5.2 5.2 0 0 0-1.4-3.6 4.9 4.9 0 0 0-.1-3.6s-1.1-.3-3.6 1.4a12.4 12.4 0 0 0-6.4 0C6.3 1.2 5.2 1.5 5.2 1.5a4.9 4.9 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.3 3.2 6.5 6.2 6.8a3.4 3.4 0 0 0-.9 2.6V22",
  linkedin: "M4 9v11m0-16v.01M9 20V9m0 5a4 4 0 0 1 8 0v6",
};

export type IconName = keyof typeof icons;

export default function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={icons[name]} />
    </svg>
  );
}

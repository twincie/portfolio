import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function PageHeader() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="site-header">
        <div className="nav shell">
          <Link className="wordmark" href="/" aria-label="Johnson Oyebode, home">JO<span>.</span></Link>
          <ThemeToggle />
        </div>
      </header>
    </>
  );
}

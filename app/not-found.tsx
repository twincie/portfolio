import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "./PageHeader";

export const metadata: Metadata = { title: "Page not found | Johnson Oyebode" };

export default function NotFound() {
  return (
    <>
      <PageHeader />
      <main className="missing-page shell" id="main-content" tabIndex={-1}>
        <div className="missing-card">
          <p className="missing-code">404</p>
          <h1 className="detail-title">Page not found</h1>
          <p className="detail-intro">The address may have changed. You can return home or jump to my projects.</p>
          <div className="missing-actions">
            <Link className="primary-link" href="/">Back to home</Link>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Native navigation avoids duplicate fragments in the static export. */}
            <a className="text-link" href="/#work">Browse projects</a>
          </div>
        </div>
      </main>
    </>
  );
}

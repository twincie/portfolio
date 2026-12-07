import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const output = new URL("../out/", import.meta.url);

function readOutput(path, encoding) {
  return readFile(new URL(path, output), encoding);
}

test("exports the portfolio with working section links and landmarks", async () => {
  const html = await readOutput("index.html", "utf8");
  const page = html.split("</footer>")[0];

  assert.match(html, /<html[^>]* lang="en-NG"/);
  assert.match(html, /<title>Johnson Oyebode \| Backend Engineer in Lagos, Nigeria<\/title>/);
  assert.match(page, /<main\b[^>]* id="main-content"/);
  assert.match(page, /<h1 id="hero-title">Backend systems <em>for payments\.<\/em><\/h1>/);
  assert.match(page, /<h2[^>]*>Selected projects<\/h2>/);
  assert.match(page, /<h3>Banking Platform Backend<\/h3>/);
  assert.match(page, /<h3>Remita Payment Services Ltd<\/h3>/);
  assert.doesNotMatch(page, /Your site is taking shape/);

  const ids = [...page.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length);

  for (const [, target] of page.matchAll(/\bhref="#([^"]+)"/g)) {
    assert.ok(ids.includes(target), `Missing fragment target: #${target}`);
  }
  assert.match(page, /<details[^>]*>\s*<summary[^>]*>/);
  assert.match(page, /<section[^>]*id="contact"/);
  assert.match(page, /<form[^>]*action="\/api\/contact"[^>]*method="post"/);
  assert.match(page, /<h3>Outside of work<\/h3>/);
  assert.match(page, /href="mailto:oyebodej2@gmail\.com"/);
});

test("exports the CV and the on-page and social images", async () => {
  const [html, resume, portrait, socialImage] = await Promise.all([
    readOutput("index.html", "utf8"),
    readOutput("Johnson-Oyebode-CV.pdf"),
    readOutput("johnson-oyebode-portrait.webp"),
    readOutput("og.png"),
  ]);

  assert.match(html, /<a\b[^>]*href="\/Johnson-Oyebode-CV\.pdf"[^>]* download/);
  assert.match(html, /<img\b[^>]*alt="Portrait of Johnson Oyebode"[^>]*src="\/johnson-oyebode-portrait\.webp"/);
  assert.equal(resume.subarray(0, 5).toString(), "%PDF-");
  assert.equal(portrait.subarray(8, 12).toString(), "WEBP");
  assert.equal(socialImage.subarray(1, 4).toString(), "PNG");
});

test("exports a case study for every project card and lists each URL in the sitemap", async () => {
  const [home, sitemap] = await Promise.all([
    readOutput("index.html", "utf8"),
    readOutput("sitemap.xml", "utf8"),
  ]);
  const origin = new URL(home.match(/<link rel="canonical" href="([^"]+)"/)?.[1]).origin;
  const cards = [...home.matchAll(/<article class="project">([\s\S]*?)<\/article>/g)].map((match) => match[1]);
  const visited = new Set();
  assert.ok(cards.length > 0, "The homepage must include project cards");

  for (const card of cards) {
    const title = card.match(/<h3>([^<]+)<\/h3>/)?.[1];
    const path = card.match(/href="(\/projects\/[a-z0-9-]+\/)"/)?.[1];
    assert.ok(path, `Missing case study link for ${title}`);
    assert.equal(visited.has(path), false, `Duplicate case study URL: ${path}`);
    visited.add(path);

    const study = await readOutput(`${path.slice(1)}index.html`, "utf8");
    assert.ok(study.includes(`<h1 class="detail-title" id="case-title">${title}</h1>`));
    assert.match(study, /<h2>The problem<\/h2>/);
    assert.match(study, /<h2>What I built<\/h2>/);
    assert.match(study, /<h2 id="case-stack-title">Technologies<\/h2>/);
    assert.match(study, /href="\/#work"/);
    assert.ok(study.includes(`<link rel="canonical" href="${origin}${path}"`));
    assert.ok(sitemap.includes(`<loc>${origin}${path}</loc>`));

    const repository = card.match(/href="(https:\/\/github\.com\/[^" ]+)"/)?.[1];
    if (repository) assert.ok(study.includes(`href="${repository}"`));
  }
});

test("exports a custom 404 page with working recovery links", async () => {
  const html = await readOutput("404.html", "utf8");
  assert.match(html, /<title>Page not found \| Johnson Oyebode<\/title>/);
  assert.match(html, /<meta name="robots" content="noindex"/);
  assert.match(html, /<h1 class="detail-title">Page not found<\/h1>/);
  assert.match(html, /<a[^>]*href="\/"[^>]*>Back to home<\/a>/);
  assert.match(html, /<a[^>]*href="\/#work"[^>]*>Browse projects<\/a>/);
});

test("publishes consistent canonical and search discovery URLs", async () => {
  const [html, sitemap, robots] = await Promise.all([
    readOutput("index.html", "utf8"),
    readOutput("sitemap.xml", "utf8"),
    readOutput("robots.txt", "utf8"),
  ]);

  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.ok(canonical, "The exported page needs a canonical URL");
  const origin = new URL(canonical).origin;
  assert.equal(canonical, `${origin}/`);
  assert.ok(html.includes(`<meta property="og:url" content="${canonical}"`));
  assert.ok(html.includes(`<meta property="og:image" content="${origin}/og.png"`));

  const structuredData = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1];
  assert.ok(structuredData, "The exported page needs structured data");
  const profile = JSON.parse(structuredData)["@graph"].find((item) => item["@type"] === "ProfilePage");
  assert.equal(profile.url, canonical);

  assert.ok(sitemap.includes(`<loc>${canonical}</loc>`));
  assert.ok(sitemap.includes(`<image:loc>${origin}/johnson-oyebode-hd.jpg</image:loc>`));
  assert.doesNotMatch(sitemap, /<lastmod>/);
  assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
});

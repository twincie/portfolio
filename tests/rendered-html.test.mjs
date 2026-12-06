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

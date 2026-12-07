export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://johnson-oyebode-portfolio.oyebodej2.chatgpt.site")
).replace(/\/$/, "");

export const homeUrl = `${siteUrl}/`;

export const socialImage = { url: "/og.png", width: 1200, height: 630, alt: "Johnson Oyebode — Backend Engineer" };

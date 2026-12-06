# Johnson Oyebode — Portfolio

A portable, fully static portfolio built with Next.js. The production build is
written to `out/` as plain HTML, CSS, JavaScript, and assets, so no Node.js
server is required after the build completes.

## Local development

Requires Node.js 22 or newer.

```bash
npm install
npm run dev
```

Create the production files with:

```bash
npm run build
```

Run `npm run lint` and `npm test` before publishing. The test script builds the
site and checks the files in `out/`.

The static export serves the portfolio, CV, and images directly. Contact links
open the visitor's email client. The Cloudflare Worker configuration supports
Sites hosting. The D1 schema, notes example, and ChatGPT sign-in helper are
starter code without any callers on the portfolio page.

## Universal deployment settings

These settings work on platforms that support builds from Git repositories:

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Install command | `npm install` |
| Build command | `npm run build` |
| Publish/output directory | `out` |
| Node.js version | `22` |
| Environment variables | Optional `NEXT_PUBLIC_SITE_URL` for the canonical origin |

Set `NEXT_PUBLIC_SITE_URL` to the public production origin when deploying to a
different domain. The same origin drives the canonical URL, social previews,
robots file, and sitemap.

## Platform notes

- **Vercel:** Import the repository with the Next.js preset. Leave Output Directory blank so Vercel's Next.js adapter can read `.next`; `vercel.json` supplies the build command.
- **Netlify:** Import the repository. `netlify.toml` supplies the build and publish settings.
- **Cloudflare Pages:** Use `npm run build` and `out` as the build output directory.
- **Render / Railway / DigitalOcean:** Choose a static-site deployment and publish `out`.
- **AWS S3, Firebase Hosting, shared hosting, or Nginx:** Run `npm run build`, then upload the contents of `out/` to the web root.
- **GitHub Pages:** Deploy the `out/` directory. A custom domain or root-level Pages site is recommended; project sites hosted below `/repository-name/` need a matching Next.js `basePath`.

Every push to `main` can trigger an automatic deployment after a platform is
connected to this GitHub repository.

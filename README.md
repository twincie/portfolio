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

The static export serves the portfolio, CV, and images directly. The D1 schema,
notes example, and ChatGPT sign-in helper are starter code without any callers
on the portfolio page.

## Contact form and SMTP

The form posts to `/api/contact`. The direct email link opens the visitor's mail
client on every hosting platform. The form waits until the SMTP server accepts
the message and preserves the visitor's draft if delivery fails.

On **Vercel** and **Netlify**, the repository includes a Node.js function that
handles `/api/contact` alongside the static export. Add these variables under
**Settings → Environment Variables** on Vercel or **Project configuration →
Environment variables** on Netlify. In Vercel, choose the Production environment
and set `SMTP_PASS` to the Secret type. In Netlify, include the Functions scope.
Deploy the updated project after saving the variables.

| Variable | Value |
| --- | --- |
| `SMTP_HOST` | SMTP host, defaults to `smtp.gmail.com` |
| `SMTP_PORT` | `587` for STARTTLS (default) or `465` for implicit TLS |
| `SMTP_USER` | SMTP username, defaults to `oyebodej2@gmail.com` when using Gmail |
| `SMTP_PASS` | Required provider SMTP password or app password |
| `SMTP_FROM` | Verified sender address, defaults to `SMTP_USER` |
| `CONTACT_TO` | Destination inbox, defaults to the portfolio's public Gmail address |

For Johnson's Gmail account, the only required environment variable is
`SMTP_PASS`. Set it in the host's secret settings to a
[Google app password](https://support.google.com/accounts/answer/185833).
The account needs 2-Step Verification to generate an app password.

On **ChatGPT Sites**, deploy the existing Worker build. The Worker forwards
form submissions over HTTPS to the Vercel or Netlify function, which sends the
email over SMTP. Set `CONTACT_RELAY_URL` to the full HTTPS URL of the function's
`/api/contact` endpoint, and set the same `CONTACT_RELAY_SECRET` value on the
function host and in the Sites runtime secrets. A portfolio hosted directly on
Vercel or Netlify needs only the SMTP variables.

For an SMTP-enabled local preview, run `npx netlify-cli dev` with the SMTP variables
in your local environment. `npm run dev` and a static-only host can display the
page, but form delivery needs a runtime at `/api/contact`.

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

- **Vercel:** Import the repository. `vercel.json` selects the Other preset and publishes `out/` alongside the Node.js function in `api/`.
- **Netlify:** Import the repository. `netlify.toml` supplies the build and publish settings.
- **Cloudflare Pages:** Use `npm run build` and `out` as the build output directory.
- **Render / Railway / DigitalOcean:** Choose a static-site deployment and publish `out`.
- **AWS S3, Firebase Hosting, shared hosting, or Nginx:** Run `npm run build`, then upload the contents of `out/` to the web root.
- **GitHub Pages:** Deploy the `out/` directory. A custom domain or root-level Pages site is recommended; project sites hosted below `/repository-name/` need a matching Next.js `basePath`.

Every push to `main` can trigger an automatic deployment after a platform is
connected to this GitHub repository.

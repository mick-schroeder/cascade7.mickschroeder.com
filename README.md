# [Cascade7](https://cascade7.mickschroeder.com)

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Content: CC BY-NC 4.0](https://img.shields.io/badge/Content-CC%20BY--NC%204.0-blue.svg)](CONTENT_LICENSE.md)

Website for the iPhone, iPad and Mac game Cascade7. Static Astro 7 site with Tailwind CSS 4 and shadcn-styled components, hosted on Cloudflare Workers.

## Development

Requires Node.js 24 (`.nvmrc`) and pnpm (`corepack enable`):

```sh
nvm install
nvm use
pnpm install
pnpm dev
```

Open `http://localhost:4321`. To build and preview production output:

```sh
pnpm build
pnpm preview
```

## Content

- Site identity and App Store links: `src/config/site.ts`. The links are `null` until the game is on the App Store, and the home page says "coming soon" instead of showing the badges.
- Interface strings (English and Irish): `src/i18n/strings.ts`. English is unprefixed; `/ga/...` serves Irish.
- Privacy policy and terms: the shared ones on mickschroeder.com. `public/_redirects` sends `/privacy-policy/` there, for the App Store listing.
- App icon and store badges: `src/assets/`. The icon is exported from the app's `AppIcon.icon` with Icon Composer's `ictool`. `public/og-card.png` uses the same art as the app's Apple TV Top Shelf image.
- Styles: `src/styles/global.css`, the same as mickschroeder.com.
- `src/components/site/` holds the top bar and footer shared with the other Mick Schroeder sites; keep the copies in step.

## Verification

```sh
pnpm verify
```

This runs formatting, lint and type checks, and a production build.

## Deployment

Every push to `main` builds the site and deploys `dist/` to the `cascade7-mickschroeder-com` Worker (`wrangler.jsonc`) through `.github/workflows/publish.yml`. The workflow needs the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repository secrets.

## License

- Code: MIT — see `LICENSE`.
- Content (copy, screenshots, and other media): CC BY-NC 4.0 — see `CONTENT_LICENSE.md`.

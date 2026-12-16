# medialux.ca

Website for Medialux Inc., sign designer and maker in Greater Montreal. Bilingual: French at `/`, English at `/en/`.

Built with Astro (static output) and Tailwind CSS. No UI kit, no React.

- Design tokens and every component state: `/styleguide` (internal, not indexed).
- Changes to the original plan, and why: [docs/decisions.md](docs/decisions.md).
- Content still needed from Medialux: [CONTENT-GAPS.md](CONTENT-GAPS.md). Never replace a gap with invented content: leave the visible `TODO(content)` placeholder.

## Run it

Needs Node 24 (see `.nvmrc`).

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # type-check, then build to dist/
npm run preview    # serve the built site on http://localhost:4321
```

## Checks

All of these run in GitHub Actions on every push to `main` and `wzy` and on pull requests (`.github/workflows/ci.yml`).

```sh
npm run check:ui-kit  # fails if a UI kit or banned library is in package.json
npm run lint          # ESLint
npm run format:check  # Prettier
npm run build         # includes astro check (TypeScript)
npm test              # Playwright smoke + axe accessibility tests (needs a build)
npm run lighthouse    # Lighthouse CI budgets from Section 11 (needs a build)
```

Running the tests locally without downloading Playwright's browser: use an installed one.

```sh
PW_CHANNEL=msedge npm test                                  # or PW_CHANNEL=chrome
CHROME_PATH="/path/to/chrome-or-edge" npm run lighthouse
```

Lighthouse budgets (mobile): Performance ≥ 95, Accessibility, Best Practices and SEO 100; LCP < 2 s, CLS < 0.05, TBT < 200 ms; JS ≤ 15 KB per page (home goes to 70 KB with the hero animation); fonts ≤ 120 KB.

## Fonts

Self-hosted from `public/fonts/`, subset to French/English characters by `scripts/subset-fonts.py` (needs `pip install fonttools brotli`). Run `npm run fonts` only if the fonts or the character ranges change.

## Deploying on Cloudflare Pages

One-time setup, done by the account owner in the Cloudflare dashboard:

1. Workers & Pages → Create → Pages → Connect to Git → choose `wizzy102/medialux`.
2. Production branch: `main`. Preview deployments: all other branches (so `wzy` gets its own preview URL).
3. Build command: `npm run build`. Build output directory: `dist`.
4. Environment variable: `NODE_VERSION` = `24`.

Every push then gets a preview URL with valid HTTPS. The `medialux.ca` domain is moved over in Phase 6.

## Presentation build

By default the site builds as a presentation version: a banner says photos and some text are still to come, draft projects are listed, and the quote form shows its thank-you state without sending. For the live build set `PUBLIC_DEMO=false` (only published projects with client permission are listed).

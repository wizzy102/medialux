# medialux.ca

Website for Medialux Inc., sign designer and maker in Greater Montreal. Bilingual: French at `/`, English at `/en/`.

Built with Astro (static output) and Tailwind CSS. No UI kit.

## Run it

Needs Node 24 (see `.nvmrc`).

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # type-check, then build to dist/
npm run preview    # serve the built site
```

## Checks

```sh
npm run check         # astro check (TypeScript)
npm run lint          # ESLint
npm run format:check  # Prettier
```

## Content

Missing content from Medialux is tracked in [CONTENT-GAPS.md](CONTENT-GAPS.md). Never replace a gap with invented content: leave the visible `TODO(content)` placeholder.

# sakethpabolu.com

Personal site for Saketh Pabolu — a Next.js port of the
[al-folio](https://github.com/alshedivat/al-folio) Jekyll theme, statically
exported and hosted on GitHub Pages.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export to out/
npm run lint    # biome check
npm run format  # biome format --write
```

## Editing content

Almost everything you'd want to change lives in two files:

| What                                           | Where             |
| ---------------------------------------------- | ----------------- |
| Name, tagline, email, social URLs, resume link | `lib/site.ts`     |
| Bio paragraphs                                 | `app/page.tsx`    |
| Colors, fonts, spacing                         | `app/globals.css` |

To swap the profile photo, replace `public/assets/img/prof_pic.jpg`.

## Design tokens

The palette is ported verbatim from al-folio and driven by CSS custom
properties on `:root` / `html[data-theme="dark"]` in `app/globals.css`:

| Token             | Light             | Dark      |
| ----------------- | ----------------- | --------- |
| background        | `#ffffff`         | `#1c1c1d` |
| text              | `#000000`         | `#e8e8e8` |
| muted text        | `#828282`         | `#828282` |
| accent            | `#b509ac`         | `#2698ba` |
| footer background | `#1c1c1d`         | `#e8e8e8` |
| divider           | `rgba(0,0,0,.1)`  | `#424246` |

Typography is Roboto (body, weight 300) and Roboto Slab, loaded via
`next/font`. The content column is capped at 930px to match al-folio.

Theme preference cycles system → dark → light, persists in `localStorage`, and
is applied by a small inline script in `<head>` so there's no flash of the
wrong theme on load.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which runs
`npm run build` and publishes `out/` to GitHub Pages.

Two files in `public/` matter for hosting:

- `CNAME` — keeps the `sakethpabolu.com` custom domain bound to the site.
- `.nojekyll` — stops GitHub Pages from running Jekyll, which would otherwise
  strip the `_next/` directory and break every asset.

For this to work, set **Settings → Pages → Source** to **GitHub Actions** in the
repository.

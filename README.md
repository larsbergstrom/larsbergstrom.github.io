# lars.com

Personal site for **Lars Bergstrom**, built with [Astro](https://astro.build/) and deployed automatically to GitHub Pages.

## Local Development

Prerequisites: Node.js 20+ (22 LTS recommended).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # Typecheck + production build into dist/
npm run preview  # Serve the production build locally
```

## Editing Content

- **Role, bio, featured talks, career arc, links:** `src/data/profile.ts`
- **Blog posts:** `src/content/posts/` (all legacy Jekyll URLs are preserved via `legacySlug` and `build.format: 'file'`)
- **Static archives & assets:** `public/` (`CNAME`, `images/`, `pics/`, `presentations/`, `writings/`, `demos/`)

## Deployment

Pushes to `main` (or `master`) trigger `.github/workflows/deploy.yml`, which builds the Astro site and deploys it to GitHub Pages. Pull requests run `.github/workflows/ci.yml` to verify `astro check && astro build` before merging.

> **One-time GitHub setting:** In repository **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.

# Sonu Gopinath Rajbhar — Portfolio

Light-themed, single-page portfolio with a procedural Three.js hero. Static site — no backend, no analytics, no API keys.

**Stack:** React 19 + TypeScript + Vite 8 · Three.js via React Three Fiber / Drei · GSAP ScrollTrigger (scroll reveals) · plain CSS.

## Run locally

Requires Node 20.19+ (CI uses Node 24).

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck  # TypeScript only
npm run build      # typecheck + production build into dist/
npm run preview    # serve dist/ locally
```

## Editing content

All text lives in [`src/content.ts`](src/content.ts) — profile, metrics, experience, projects, skills, education. Components only render it.

Assets (portrait, logos, screenshots, resume) — see [`public/assets/README.md`](public/assets/README.md).

## How the 3D hero behaves

- Loaded lazily, after the page is idle, and only on screens ≥ 960 px wide with WebGL, ≥ 4 CPU cores and no `prefers-reduced-motion`.
- Everyone else (phones, reduced motion, no WebGL, render errors) sees an equivalent static SVG illustration.
- Rendering pauses while the hero is off-screen. No models, textures or HDRs are downloaded.
- GSAP reveals run only when `prefers-reduced-motion: no-preference`; content is visible without them.

## Deploying to GitHub Pages

The workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds on every push to `main` and deploys `dist/` with the official Pages actions. Pull requests build but never deploy. The base path and canonical URL come from `actions/configure-pages`, so the repository name is not hard-coded.

One-time setup:

1. Create a repository on GitHub (e.g. `portfolio`, or `<username>.github.io` to serve from the domain root).
2. Push this project:
   ```bash
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Open **Actions**, wait for "Deploy to GitHub Pages" to finish. The URL is shown on the deploy job.

To build locally for a sub-path: `BASE_PATH=/portfolio/ npm run build`.

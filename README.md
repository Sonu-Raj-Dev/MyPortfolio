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

## How the 3D experience works

One procedural Three.js scene ("Enterprise Systems Orbit", [`src/three/World.tsx`](src/three/World.tsx)) sits fixed behind the page. Scroll position drives it through six layouts: hero orbit → workflow pipeline → experience timeline → project focus → skills constellation → closing orbit. All text stays real HTML.

- [`src/story.ts`](src/story.ts): shared scroll state + render-mode detection.
- [`src/scroll.ts`](src/scroll.ts): GSAP ScrollTrigger maps scroll to story progress (both directions), drives the two pinned sequences, project tilt and `#hash` handling on load.
- Pinning uses CSS `position: sticky`, so native scrolling, keyboard, nav anchors and back/forward keep working. Lenis is intentionally not used.

Render modes (set as `data-mode` on `<html>`):

| Mode | When | What |
| --- | --- | --- |
| `full` | ≥ 960 px, fine pointer, WebGL, motion allowed | Fixed 3D world, pinned Workflow + Experience sequences |
| `lite` | Phones/tablets with WebGL | Small hero-only 3D scene, no pinning |
| `static` | `prefers-reduced-motion`, no WebGL, low-memory device, or WebGL context lost | SVG illustration, every step listed, no motion |

No models, textures or HDR files are downloaded; reflections use a locally rendered environment.

## Colour themes

All colours live in [`src/themes.ts`](src/themes.ts): Original plus four preview themes (Cyprus & Sand Dune, Forest & Electric Lime, Crimson & Porcelain, Royal Navy & Gold). Each theme sets the CSS custom properties on `<html>` and a `three` palette for the 3D scene. The 3D materials share one `THREE.Color` per palette key, which eases toward the new theme, so nothing is rebuilt.

The site uses **Royal Navy & Gold** (`DEFAULT_THEME` in `themes.ts`). The default values in `:root` in `styles.css` match it, so there's no colour flash on load. To compare themes again, set `SHOW_SWITCHER = true`. That brings back the floating **Theme** button ([`ThemeSwitcher.tsx`](src/components/ThemeSwitcher.tsx)), which switches live and remembers the choice in `localStorage`.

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

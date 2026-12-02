import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Set by the GitHub Pages workflow from actions/configure-pages, so the
// repository name is never hard-coded. Locally the site is served from "/".
const base = process.env.BASE_PATH || '/'
const siteUrl = process.env.SITE_URL ? process.env.SITE_URL.replace(/\/?$/, '/') : base

export default defineConfig({
  base,
  // The Three.js chunk (~250 kB gzip) is lazy-loaded on capable desktops only.
  build: { chunkSizeWarningLimit: 1000 },
  plugins: [
    react(),
    {
      name: 'site-url',
      transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl),
    },
  ],
})

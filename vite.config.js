import { defineConfig } from 'vite'

// `base` is set for a GitHub Pages project site served from
// https://<user>.github.io/AgenticPortfolio/. Change or remove if you
// deploy to a custom domain or the repo root.
export default defineConfig({
  base: '/AgenticPortfolio/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets'
  }
})

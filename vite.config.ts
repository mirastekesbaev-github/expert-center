import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// Stage must never be indexed: the build for it gets a closed robots.txt
// and a noindex meta tag, production gets an open one.
function robots(mode: string): Plugin {
  const isStage = mode === 'stage'
  return {
    name: 'expert-center-robots',
    transformIndexHtml: () =>
      isStage ? [{ tag: 'meta', attrs: { name: 'robots', content: 'noindex, nofollow' }, injectTo: 'head' }] : [],
    generateBundle() {
      if (!isStage)
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source:
            '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://expert-center.kz/</loc></url>\n</urlset>\n',
        })
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: isStage
          ? 'User-agent: *\nDisallow: /\n'
          : 'User-agent: *\nAllow: /\n\nSitemap: https://expert-center.kz/sitemap.xml\n',
      })
    },
  }
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), robots(mode)],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: { target: 'es2022', assetsInlineLimit: 2048 },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['src/app/test-setup.ts'],
    css: false,
  },
}))

import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { localizeHtml, sitemap } from './src/shared/i18n/html.ts'
import { localeFromPath } from './src/shared/i18n/locales.ts'

// The landing page; the error pages carry their own noindex and language.
const isLanding = (path: string) => path.endsWith('/index.html')

const origins = { production: 'https://expert-center.kz', stage: 'https://stage.expert-center.kz' }

// Two language versions from one page: / (Russian) and /kz/ (Kazakh), each
// with its own title, description and hreflang links, so both get indexed.
function languageVersions(mode: string): Plugin {
  const origin = mode === 'stage' ? origins.stage : origins.production
  return {
    name: 'expert-center-language-versions',
    enforce: 'post',
    // Dev server: /kz/ falls back to index.html, served here in Kazakh.
    // Only the landing page: the error pages (404.html, 500.html) are not indexed.
    transformIndexHtml: (html, ctx) =>
      isLanding(ctx.path) ? localizeHtml(html, localeFromPath(ctx.originalUrl ?? ctx.path), origin) : html,
    // Build: the Kazakh page is a copy of the built index.html.
    generateBundle(_, bundle) {
      const index = bundle['index.html']
      if (index?.type !== 'asset') this.error('index.html is missing from the bundle')
      this.emitFile({ type: 'asset', fileName: 'kz/index.html', source: localizeHtml(String(index.source), 'kk', origin) })
    },
  }
}

// Stage must never be indexed: the build for it gets a closed robots.txt
// and a noindex meta tag, production gets an open one and a sitemap.
function robots(mode: string): Plugin {
  const isStage = mode === 'stage'
  return {
    name: 'expert-center-robots',
    transformIndexHtml: (_, ctx) =>
      isStage && isLanding(ctx.path) ? [{ tag: 'meta', attrs: { name: 'robots', content: 'noindex, nofollow' }, injectTo: 'head' }] : [],
    generateBundle() {
      if (!isStage) this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap(origins.production) })
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: isStage ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n\nSitemap: ${origins.production}/sitemap.xml\n`,
      })
    },
  }
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), robots(mode), languageVersions(mode)],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: {
    target: 'es2022',
    assetsInlineLimit: 2048,
    // Error pages for Apache (ErrorDocument in public/.htaccess).
    rollupOptions: { input: ['index.html', '404.html', '500.html', 'soon.html'] },
  },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}', 'scripts/**/*.test.ts'],
    setupFiles: ['src/app/test-setup.ts'],
    css: false,
  },
}))

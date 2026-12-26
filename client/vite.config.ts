import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { previews, previewKey, previewTags } from './src/data/flipbookPreview.ts'

function previewHtml(html: string, key: keyof typeof previews) {
  const escape = (text: string) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
  const tags = Object.entries(previewTags(key)).map(([name, value]) =>
    `<meta ${name.startsWith('og:') ? 'property' : 'name'}="${name}" content="${escape(value)}" />`
  )
  return html.replace(/<title>.*?<\/title>/, `<title>${escape(previews[key].title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, tags.join('\n    '))
}

// Chat crawlers need the metadata before React starts. Reuse the finished Vite
// entry so every variant loads the same hashed JS and CSS as the main app.
const flipbookPreviews: Plugin = {
  name: 'flipbook-previews',
  enforce: 'post',
  transformIndexHtml(html, ctx) {
    if (!ctx.server || !ctx.originalUrl) return
    const url = new URL(ctx.originalUrl, 'http://localhost')
    const key = previewKey(url.pathname, url.search)
    if (key) return previewHtml(html, key)
  },
  generateBundle: {
    order: 'post',
    handler(_, bundle) {
      const entry = bundle['index.html']
      if (entry?.type !== 'asset') this.error('Missing index.html for flipbook previews')
      for (const key of Object.keys(previews) as Array<keyof typeof previews>) {
        this.emitFile({ type: 'asset', fileName: `flipbook-${key}.html`, source: previewHtml(String(entry.source), key) })
      }
    },
  },
  configurePreviewServer(server) {
    server.middlewares.use((req, _, next) => {
      const url = new URL(req.url || '/', 'http://localhost')
      const key = previewKey(url.pathname, url.search)
      if (key) req.url = `/flipbook-${key}.html`
      next()
    })
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), flipbookPreviews],
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: true,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      }
    }
  }
})

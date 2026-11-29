import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import compression from 'compression'

// Vite's dev server sends files uncompressed; production hosts gzip them. Compress here too,
// so the Network tab shows real sizes (TopoJSON/CSV shrink ~5–8×).
// .pmtiles must NOT be compressed: they're read with HTTP range requests and their tiles are already compressed.
// They get a binary Content-Type (as Cloudflare serves them), which also keeps Vite preview's own gzip off them.
const isPmtiles = req => /\.pmtiles(\?|$)/.test(req.url)
const pmtilesType = (req, res, next) => {
  if (isPmtiles(req)) res.setHeader('Content-Type', 'application/octet-stream')
  next()
}
const gzipMiddleware = compression({ filter: (req, res) => !isPmtiles(req) && compression.filter(req, res) })
const serve = {
  name: 'serve-data',
  configureServer: server => {
    server.middlewares.use(pmtilesType)
    server.middlewares.use(gzipMiddleware)
  },
  configurePreviewServer: server => {
    server.middlewares.use(pmtilesType)
  }, // preview already gzips text itself
}

const SITE_URL = 'https://riverwatchth.org'

const seo = siteUrl => ({
  name: 'seo',
  transformIndexHtml: html =>
    siteUrl
      ? html.replace(
          '</head>',
          [
            `<link rel="canonical" href="${siteUrl}/" />`,
            `<meta property="og:url" content="${siteUrl}/" />`,
            `<meta property="og:image" content="${siteUrl}/og-image.png" />`,
            `<meta name="twitter:image" content="${siteUrl}/og-image.png" />`,
          ].join('\n    ') + '\n  </head>',
        )
      : html,
  generateBundle() {
    const sitemap = siteUrl ? `Sitemap: ${siteUrl}/sitemap.xml\n` : ''
    this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n${sitemap}` })
    if (!siteUrl) return
    const today = new Date().toISOString().slice(0, 10)
    this.emitFile({
      type: 'asset',
      fileName: 'sitemap.xml',
      source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}/</loc><lastmod>${today}</lastmod></url>\n</urlset>\n`,
    })
  },
})

export default defineConfig(({ mode }) => {
  // SITE_URL from the environment or .env overrides the production address (prefix '' so the plain name is read).
  const siteUrl = (loadEnv(mode, process.cwd(), '').SITE_URL || SITE_URL).replace(/\/+$/, '')
  return { plugins: [react(), tailwindcss(), serve, seo(siteUrl)] }
})

import { copyFileSync, cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { defineConfig } from 'vite'
import { rewriteFriendlyRequest } from './tools/friendly-routes.ts'

export default defineConfig({
  worker: { format: 'es' },
  // The worker is discovered on first OCR use, after Vite's initial dependency scan.
  optimizeDeps: { include: ['tesseract.js'] },
  build: {
    rollupOptions: {
      input: ["index.html", "quick.html", "desktop.html", "windows.html", "editor.html", "desktop-editor.html", "pro.html"],
      output: {
        // Static hosts (nginx default mime.types) serve .mjs as application/octet-stream,
        // which browsers refuse for module workers. Emit .mjs assets (pdf.js worker) as .js.
        assetFileNames: asset => (asset.names?.[0] ?? asset.name ?? '').endsWith('.mjs') ? 'assets/[name]-[hash].js' : 'assets/[name]-[hash][extname]',
      },
    },
  },
  plugins: [{
    name: 'friendly-public-routes',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url) req.url = rewriteFriendlyRequest(req.url)
        next()
      })
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url) req.url = rewriteFriendlyRequest(req.url)
        next()
      })
    },
  }, {
    name: 'versa-brand',
    enforce: 'pre',
    transform(code, id) {
      if (id.endsWith('/codec/enc/avif_enc.js')) {
        return code.replace('new URL("avif_enc.wasm",import.meta.url).href', '"avif_enc.wasm"')
      }
    },
    closeBundle() {
      mkdirSync('dist/avif', { recursive: true })
      writeFileSync('dist/avif/encoder.wasm.gzip', gzipSync(readFileSync('node_modules/@jsquash/avif/codec/enc/avif_enc.wasm'), { level: 9 }))
      copyFileSync('node_modules/@jsquash/avif/LICENSE', 'dist/avif/LICENSE')
      mkdirSync('dist/pdfjs', { recursive: true })
      copyFileSync('node_modules/pdfjs-dist/LICENSE', 'dist/pdfjs/LICENSE')
      copyFileSync('LICENSE', 'dist/LICENSE')
      mkdirSync('dist/licenses/tesseract', { recursive: true })
      copyFileSync('node_modules/tesseract.js/LICENSE.md', 'dist/licenses/tesseract/LICENSE.md')
      for (const name of ['tesseract.min.js.LICENSE.txt', 'worker.min.js.LICENSE.txt']) {
        copyFileSync(`node_modules/tesseract.js/dist/${name}`, `dist/licenses/tesseract/${name}`)
      }
      mkdirSync('dist/brand', { recursive: true })
      for (const name of ['favicon.svg', 'favicon.ico', 'og-image.png', 'logo-light.svg', 'logo-dark.svg']) {
        copyFileSync(`brand/${name}`, `dist/brand/${name}`)
      }
      for (const directory of ['cmaps', 'iccs', 'standard_fonts', 'wasm']) {
        cpSync(`node_modules/pdfjs-dist/${directory}`, `dist/pdfjs/${directory}`, {
          recursive: true,
          filter: source => !source.includes('quickjs-eval.'),
        })
      }
    },
  }],
})

// Post-build prerender: renders each route in headless Chrome and saves the
// resulting HTML into dist/, so crawlers get real content and per-page
// <title>/meta without running JavaScript.
// Fail-safe: if Chrome can't launch (e.g. on a restricted build machine),
// it logs a warning and leaves the normal SPA build untouched.
import http from 'node:http'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const DIST = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const ROUTES = ['/', '/about', '/projects', '/project/1', '/project/2', '/project/3', '/project/4']
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.gif': 'image/gif', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.xml': 'application/xml',
  '.txt': 'text/plain', '.woff2': 'font/woff2', '.docx': 'application/octet-stream'
}

function serve(shell) {
  return http.createServer(async (req, res) => {
    const urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname)
    const file = path.join(DIST, urlPath)
    try {
      if (!file.startsWith(DIST)) throw new Error('outside dist')
      const stat = await fs.stat(file)
      if (stat.isFile()) {
        res.writeHead(200, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream' })
        return res.end(await fs.readFile(file))
      }
    } catch { /* fall through to SPA shell */ }
    res.writeHead(200, { 'Content-Type': TYPES['.html'] })
    res.end(shell)
  })
}

async function main() {
  let puppeteer
  try {
    puppeteer = (await import('puppeteer')).default
  } catch {
    console.warn('[prerender] puppeteer not installed, skipping (SPA build kept).')
    return
  }

  // Always render from the original, untouched SPA shell.
  const shell = await fs.readFile(path.join(DIST, 'index.html'), 'utf8')
  const server = serve(shell)
  await new Promise(r => server.listen(0, '127.0.0.1', r))
  const origin = `http://127.0.0.1:${server.address().port}`

  // Puppeteer's own Chrome first; then a locally installed Chrome/Edge
  // (useful when the Chrome download is blocked, e.g. on a corporate network).
  const LOCAL = [
    process.env.PUPPETEER_EXECUTABLE_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome', '/usr/bin/chromium-browser', '/usr/bin/chromium'
  ].filter(Boolean)
  const opts = { headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'] }
  let browser, lastErr
  for (const executablePath of [undefined, ...LOCAL]) {
    try {
      if (executablePath) await fs.access(executablePath)
      browser = await puppeteer.launch(executablePath ? { ...opts, executablePath } : opts)
      break
    } catch (e) { lastErr = e }
  }
  if (!browser) {
    console.warn('[prerender] could not launch Chrome, skipping (SPA build kept):', String(lastErr && lastErr.message).split('\n')[0])
    server.close()
    return
  }

  const results = []
  try {
    for (const route of ROUTES) {
      const page = await browser.newPage()
      await page.setViewport({ width: 1440, height: 900 })
      await page.evaluateOnNewDocument(() => { window.__PRERENDER__ = true })
      await page.goto(origin + route, { waitUntil: 'networkidle0', timeout: 45000 })
      await page.waitForFunction(() => document.querySelector('#app')?.children.length > 0, { timeout: 15000 })
      await new Promise(r => setTimeout(r, 1500)) // let count-ups / typing settle

      let html = await page.content()
      // Drop the dev-only origin from any absolute URLs the page wrote.
      html = html.split(origin).join('')
      const out = route === '/' ? path.join(DIST, 'index.html') : path.join(DIST, route, 'index.html')
      await fs.mkdir(path.dirname(out), { recursive: true })
      await fs.writeFile(out, html)
      const title = await page.title()
      results.push(`${route}  →  ${title}`)
      await page.close()
    }
    console.log('[prerender] done:\n  ' + results.join('\n  '))
  } catch (e) {
    console.warn('[prerender] failed part-way, restoring SPA shell:', e.message)
    await fs.writeFile(path.join(DIST, 'index.html'), shell)
  } finally {
    await browser.close()
    server.close()
  }
}

main().catch(e => { console.warn('[prerender] skipped:', e.message) })

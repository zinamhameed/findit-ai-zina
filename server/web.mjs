/* Frontend service (Railway or local): serves app/. With AUTH_URL and API_URL set, js/config.js
   points to that environment; without them the file in the repository is served as it is. */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('../app', import.meta.url));
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.svg': 'image/svg+xml' };
const base = { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Content-Security-Policy': "frame-ancestors 'none'; base-uri 'none'; object-src 'none'", 'Cache-Control': 'no-cache' };

export function createWebServer({ authUrl, apiUrl } = {}) {
  if (!authUrl !== !apiUrl) throw new Error('Set both AUTH_URL and API_URL, or neither.');
  const config = authUrl
    ? 'window.FindIt = window.FindIt || {};\nwindow.FindIt.config = ' + JSON.stringify({ authUrl, apiUrl }) + ';\n'
    : null;
  return createServer(async (req, res) => {
    let path;
    try { path = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400, base).end(); return; }
    if (path === '/health') { res.writeHead(200, { ...base, 'Content-Type': 'application/json' }).end('{"ok":true}'); return; }
    if (path === '/js/config.js' && config) { res.writeHead(200, { ...base, 'Content-Type': types['.js'] }).end(config); return; }
    const file = normalize(join(root, path === '/' ? 'index.html' : path));
    if (!file.startsWith(root + sep)) { res.writeHead(403, base).end(); return; }
    try {
      const body = await readFile(file);
      res.writeHead(200, { ...base, 'Content-Type': types[extname(file)] || 'application/octet-stream' }).end(body);
    } catch {
      res.writeHead(404, { ...base, 'Content-Type': 'text/plain; charset=utf-8' }).end('הדף לא נמצא');
    }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = process.env.PORT || 3000;
  createWebServer({ authUrl: process.env.AUTH_URL, apiUrl: process.env.API_URL })
    .listen(port, () => console.log('frontend is up on ' + port));
}

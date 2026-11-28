// Dev server for DealScope (scratch tooling, not part of the hand-in site).
// Serves app/ on http://localhost:8123 so the site can be checked in a
// browser exactly as the static files will be served.
//
// Usage: node serve.ts [port]

import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('./app/', import.meta.url));
const port = Number(process.argv[2] || 8123);
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json' };

const server = createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url || '/', `http://localhost:${port}`).pathname);
  const file = join(root, path === '/' ? 'index.html' : path.replace(/^\//, ''));
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    // A missing file is a plain 404 with a one-line log, so a typo in a
    // <script> or <link> shows up in the terminal instead of failing silently.
    console.log(`404 ${path}`);
    res.writeHead(404, { 'content-type': 'text/plain' });
    res.end('not found');
  }
});

server.listen(port, () => console.log(`DealScope dev server: http://localhost:${port}/`));

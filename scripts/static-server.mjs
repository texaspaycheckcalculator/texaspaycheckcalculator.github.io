import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import path from 'node:path';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

/** Minimal static server that mirrors GitHub Pages behaviour for local tests. */
export async function startStaticServer({ root = path.resolve('dist'), port = 4321 } = {}) {
  const server = http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? '/', 'http://localhost');
      let pathname = decodeURIComponent(url.pathname);
      let filePath = path.join(root, pathname);

      let info = await stat(filePath).catch(() => null);
      if (info?.isDirectory()) {
        filePath = path.join(filePath, 'index.html');
        info = await stat(filePath).catch(() => null);
      }
      if (!info) {
        if (!path.extname(pathname)) {
          const withSlash = path.join(root, pathname, 'index.html');
          info = await stat(withSlash).catch(() => null);
          if (info) {
            res.writeHead(301, { Location: `${pathname.replace(/\/?$/, '/')}` });
            res.end();
            return;
          }
        }
        const notFound = path.join(root, '404.html');
        const body = await readFile(notFound).catch(() => 'Not found');
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(body);
        return;
      }

      const body = await readFile(filePath);
      const ext = path.extname(filePath).toLowerCase();
      const type = MIME[ext] || 'application/octet-stream';
      const compressible =
        type.startsWith('text/') || /javascript|json|xml|svg/.test(type);
      if (compressible && String(req.headers['accept-encoding'] || '').includes('gzip')) {
        res.writeHead(200, {
          'Content-Type': type,
          'Content-Encoding': 'gzip',
          'Cache-Control': 'no-cache',
        });
        res.end(gzipSync(body));
        return;
      }
      res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-cache' });
      res.end(body);
    } catch (error) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end(String(error));
    }
  });

  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, '127.0.0.1', resolve);
  });

  return server;
}

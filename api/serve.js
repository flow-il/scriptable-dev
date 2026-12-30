// Serves widget .js files for cross-origin <script> loads.
// Root-cause of ORB blocking: Chromium's ORB blocks cross-origin scripts served
// with `content-encoding: br` (Brotli) OR the non-standard `identity`. The working
// encoding for cross-origin <script> is `gzip` — so we gzip-compress and set
// `Content-Encoding: gzip` explicitly (which also stops Vercel's edge from re-compressing).
// Portable Node.js req/res handler — no Vercel-specific runtime dependency.
const zlib = require('zlib');
const data = require('./serve-data.json');

// Pre-gzip each file once at load (avoid re-compressing per request).
const gzipped = {};
for (const [name, source] of Object.entries(data)) {
  gzipped[name] = zlib.gzipSync(Buffer.from(source, 'utf8'));
}

// Maps `@latest` aliases to their pinned versions.
// NOTE: keep in sync on every new release.
const LATEST = {
  'accessibility@latest.js': 'accessibility@1.1.0.js',
  'bidex@latest.js': 'bidex@1.2.0.js',
  'coordinator@latest.js': 'coordinator@1.1.0.js',
  'navigate@latest.js': 'navigate@1.0.0.js',
  'share@latest.js': 'share@1.0.0.js',
  'whatsapp@latest.js': 'whatsapp@1.0.0.js',
};

module.exports = (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    const requested = url.searchParams.get('file');

    if (!requested) {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Missing file parameter');
      return;
    }

    const isLatest = requested.endsWith('@latest.js');
    const file = isLatest ? LATEST[requested] : requested;
    const source = file ? data[file] : undefined;

    if (source === undefined) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }

    const accept = String(req.headers['accept-encoding'] || '');
    const useGzip = accept.includes('gzip');
    const body = useGzip ? gzipped[file] : Buffer.from(source, 'utf8');

    const headers = {
      'Content-Type': 'application/javascript; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': isLatest
        ? 'public, max-age=0, must-revalidate'
        : 'public, max-age=31536000, immutable',
    };
    if (useGzip) headers['Content-Encoding'] = 'gzip';

    res.writeHead(200, headers);
    res.end(body);
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Internal server error');
  }
};

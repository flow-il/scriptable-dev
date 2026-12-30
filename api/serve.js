// Serves widget .js files for cross-origin <script> loads.
// Root-cause of ORB blocking = Brotli compression (`content-encoding: br`) on
// cross-origin scripts in recent Chromium — so we force `Content-Encoding:
// identity` (uncompressed) to stop Vercel's edge from Brotli-compressing.
// Portable Node.js req/res handler — no Vercel-specific runtime dependency.
const data = require('./serve-data.json');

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
    const content = file ? data[file] : undefined;

    if (content === undefined) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }

    res.writeHead(200, {
      'Content-Type': 'application/javascript; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'X-Content-Type-Options': 'nosniff',
      // no-transform: מונע מ-Vercel/פרוקסי לדחוס (Brotli) — אחרת ORB חוסם סקריפטים cross-origin.
      'Cache-Control': isLatest
        ? 'public, max-age=0, must-revalidate, no-transform'
        : 'public, max-age=31536000, immutable, no-transform',
    });
    res.end(content);
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Internal server error');
  }
};

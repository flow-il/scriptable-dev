const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();

const LATEST = {
  'accessibility@latest.js': 'accessibility@1.1.0.js',
  'bidex@latest.js': 'bidex@1.2.0.js',
  'coordinator@latest.js': 'coordinator@1.1.0.js',
  'navigate@latest.js': 'navigate@1.0.0.js',
  'share@latest.js': 'share@1.0.0.js',
  'whatsapp@latest.js': 'whatsapp@1.0.0.js',
};

// Healthcheck של Railway.
app.get('/health', (req, res) => res.status(200).send('ok'));

// מגיש קבצי .js (pinned + @latest) עם headers נקיים ל-cross-origin.
// בלי Content-Encoding — ה-edge של Railway ידחוס gzip (לא Brotli) ⇒ אין ORB.
app.get('/*.js', (req, res) => {
  const requested = req.path.replace(/^\//, '');
  const file = LATEST[requested] || requested;
  const p = path.join(__dirname, file);
  if (!fs.existsSync(p)) return res.status(404).send('Not found');
  const isLatest = requested.endsWith('@latest.js');
  res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', isLatest
    ? 'public, max-age=0, must-revalidate'
    : 'public, max-age=31536000, immutable');
  res.sendFile(p);
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log('scriptable-dev railway up on ' + port));

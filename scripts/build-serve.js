// Generates api/serve-data.json from the root widget .js files.
// Run: node scripts/build-serve.js
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'api');
const OUT = path.join(OUT_DIR, 'serve-data.json');

const files = fs
  .readdirSync(ROOT)
  .filter((f) => f.endsWith('.js'))
  .filter((f) => fs.statSync(path.join(ROOT, f)).isFile())
  .sort();

const data = {};
for (const f of files) {
  data[f] = fs.readFileSync(path.join(ROOT, f), 'utf8');
}

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(data) + '\n');

console.log(`Generated ${path.relative(ROOT, OUT)} with ${Object.keys(data).length} files:`);
for (const f of files) {
  console.log(`  - ${f} (${data[f].length} chars)`);
}

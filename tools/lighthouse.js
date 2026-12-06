/* Kalyos · mesura de rendiment i qualitat amb Lighthouse (com un mòbil amb 4G lent).
   Com s'executa:  npm run lighthouse
   Serveix l'app comprimida (gzip), com fa GitHub Pages, la passa per Lighthouse i
   comprova el pressupost mínim de cada categoria. Falla si alguna queda per sota.
   Navegador: el de Playwright, o el que indiqui la variable CHROME_PATH. */
const http = require('http'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const ROOT = path.join(__dirname, '..');
const BUDGET = { performance: 90, accessibility: 100, 'best-practices': 100, seo: 100 };
const TYPES = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.woff2': 'font/woff2', '.map': 'application/json' };

function serve() {
  return http.createServer((req, res) => {
    let f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
    if (!f.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
    const ext = path.extname(f), body = fs.readFileSync(f), zip = /gzip/.test(req.headers['accept-encoding'] || '') && !/\.(png|woff2)$/.test(f);
    res.writeHead(200, { 'Content-Type': (TYPES[ext] || 'application/octet-stream') + (/html|javascript|css|json/.test(TYPES[ext] || '') ? '; charset=utf-8' : ''), 'Cache-Control': 'max-age=600', ...(zip ? { 'Content-Encoding': 'gzip' } : {}) });
    res.end(zip ? zlib.gzipSync(body) : body);
  });
}
function chromePath() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  try { return require('playwright').chromium.executablePath(); } catch { return undefined; }
}

(async () => {
  const { default: lighthouse } = await import('lighthouse');
  const chromeLauncher = await import('chrome-launcher');
  const srv = serve(); await new Promise(r => srv.listen(0, r));
  const url = 'http://localhost:' + srv.address().port + '/index.html';
  const chrome = await chromeLauncher.launch({ chromePath: chromePath(), chromeFlags: ['--headless=new', '--no-sandbox'] });
  let fails = 0;
  try {
    const r = await lighthouse(url, { port: chrome.port, output: 'json', logLevel: 'error', onlyCategories: Object.keys(BUDGET) });
    const lhr = r.lhr;
    for (const [k, min] of Object.entries(BUDGET)) {
      const score = Math.round(lhr.categories[k].score * 100), ok = score >= min; if (!ok) fails++;
      console.log((ok ? '✓ ' : '✗ ') + lhr.categories[k].title + ': ' + score + ' (mínim ' + min + ')');
    }
    for (const a of ['first-contentful-paint', 'largest-contentful-paint', 'total-blocking-time', 'cumulative-layout-shift']) console.log('  ' + lhr.audits[a].title + ': ' + lhr.audits[a].displayValue);
    if (process.env.LH_OUT) fs.writeFileSync(process.env.LH_OUT, JSON.stringify(lhr));
  } finally { await chrome.kill(); srv.close(); }
  process.exit(fails ? 1 : 0);
})();

/* Kalyos · proves automàtiques
   Com s'executen:  node tests/run-tests.js
   Necessita Node.js i Playwright (npm i -D playwright && npx playwright install chromium).
   Obre l'app en un navegador invisible i comprova que:
   1) totes les pantalles es carreguen sense errors, en català i en castellà;
   2) el generador del pla compleix les regles de seguretat per a totes les combinacions. */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');

const ROOT = path.join(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.woff2': 'font/woff2' };
const ROUTES = 'avui entrenar menjar progres perfil ia checkin cicle directe cursa puntuacio resum suplements compra diari lesions privacitat quisom faq mites informe aviat'.split(' ');

let fails = 0, passes = 0;
function check(ok, name, detail) {
  if (ok) { passes++; } else { fails++; console.log('  ✗ ' + name + (detail ? ' → ' + detail : '')); }
}

function serve() {
  return new Promise(res => {
    const srv = http.createServer((req, rsp) => {
      let f = decodeURIComponent(req.url.split('?')[0]); if (f.endsWith('/')) f += 'index.html';
      const file = path.join(ROOT, f);
      if (!file.startsWith(ROOT) || !fs.existsSync(file)) { rsp.writeHead(404); return rsp.end(); }
      rsp.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
      fs.createReadStream(file).pipe(rsp);
    }).listen(0, () => res(srv));
  });
}

(async () => {
  const srv = await serve(); const base = 'http://localhost:' + srv.address().port;
  const browser = await chromium.launch();

  console.log('1) Pantalles');
  for (const lang of ['ca', 'es']) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    const page = await ctx.newPage(); const errors = [], missing = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('response', r => { if (r.status() >= 400 && r.url().startsWith(base)) missing.push(r.url()); });
    await page.addInitScript(l => localStorage.setItem('kalyos-ui', JSON.stringify({ lang: l, hidden: [] })), lang);
    await page.goto(base + '/index.html'); await page.waitForTimeout(800);
    check(await page.locator('#view').innerText() !== '', lang + ': pantalla de benvinguda');
    await page.locator('text=/demostraci/i').first().click(); await page.waitForTimeout(1200);
    for (const r of ROUTES) {
      await page.evaluate(x => { location.hash = x; }, r); await page.waitForTimeout(250);
      const txt = await page.locator('#view').innerText();
      check(txt.trim().length > 20, lang + ': pantalla «' + r + '» té contingut');
      check(!/undefined|NaN|\[object Object\]/.test(txt), lang + ': pantalla «' + r + '» sense valors trencats', (txt.match(/.{0,30}(undefined|NaN|\[object Object\]).{0,30}/) || [''])[0]);
    }
    if (lang === 'es') {
      await page.evaluate(() => { location.hash = 'avui'; }); await page.waitForTimeout(300);
      check(/Hoy/.test(await page.locator('#view').innerText()), 'es: la pantalla Avui surt en castellà');
    }
    check(errors.length === 0, lang + ': cap error de JavaScript', errors.join(' | '));
    check(missing.length === 0, lang + ': cap fitxer que falti', missing.join(' | '));
    await ctx.close();
  }

  console.log('2) Generador del pla');
  const page = await browser.newPage(); await page.goto(base + '/index.html'); await page.waitForTimeout(500);
  const results = await page.evaluate(() => {
    const K = window.__kalyos, out = [];
    const iso = d => d.toISOString().slice(0, 10);
    const from = '2026-12-07';
    const sum = w => w.days.reduce((a, d) => a + (d && d.km ? d.km : 0), 0);
    for (const race of ['5K', '10K', '21K', '42K']) for (const level of K.LEVELS) for (const days of [3, 4, 5, 6, 7]) for (const weeks of [6, 10, 16, 24]) {
      // Combinacions que el formulari no permet: competició amb menys de 5 dies, o 7 dies sense ser competició
      // …ni menys setmanes del mínim per a la distància i el nivell
      if ((level === 'elit' && days < 5) || (days === 7 && level !== 'elit') || weeks < K.MINW[race][K.LEVELS.indexOf(level)]) continue;
      const rd = new Date(2026, 11, 7 + weeks * 7 - 1);
      const p = { race, level, days, longDay: 6, raceDate: iso(new Date(rd.getTime() - rd.getTimezoneOffset() * 6e4)), baseKm: { nou: 10, intermedi: 25, avancat: 40, elit: 60 }[level], weight: 65 };
      const id = race + '/' + level + '/' + days + 'd/' + weeks + 'set';
      let plan; try { plan = K.buildPlan(p, from); } catch (e) { out.push([id, 'el pla es genera', false, e.message]); continue; }
      const all = plan.weeks.flatMap(w => w.days.filter(Boolean));
      out.push([id, 'cap sessió amb km o minuts negatius o no numèrics', all.every(d => Number.isFinite(d.km) && d.km >= 0 && Number.isFinite(d.min) && d.min >= 0)]);
      const raceDay = all.filter(d => d.type === 'race');
      out.push([id, 'hi ha exactament una cursa', raceDay.length === 1, raceDay.length]);
      const last = plan.weeks[plan.weeks.length - 1];
      out.push([id, 'la cursa cau el dia triat', last.days[(new Date(p.raceDate).getDay() + 6) % 7]?.type === 'race']);
      // Progressió: cap setmana (no de cursa) supera un 10 % la més alta anterior (+1 km d'arrodoniment)
      let maxPrev = null, bad = null;
      plan.weeks.forEach(w => { const km = sum(w); if (!w.race && maxPrev != null && km > Math.round(maxPrev * 1.1) + 1) bad = w.i + 1 + ': ' + km + ' km vs ' + maxPrev; maxPrev = maxPrev == null ? km : Math.max(maxPrev, km); });
      out.push([id, 'progressió setmanal ≤ 10 %', !bad, bad]);
      const longs = all.filter(d => d.type === 'long').map(d => d.km);
      const cap = K.LONGCAP[race][K.LEVELS.indexOf(level)];
      out.push([id, 'tirada llarga ≤ límit de la distància', longs.every(k => k <= cap + 1), Math.max(...longs) + ' > ' + cap]);
      // La setmana de cursa i la prèvia tenen menys volum que el pic (posada a punt)
      const peak = Math.max(...plan.weeks.map(sum));
      out.push([id, 'posada a punt: la setmana de cursa té menys volum que el pic', weeks < 3 || sum(last) - (raceDay[0] ? raceDay[0].km : 0) < peak]);
      // Dies de carrera per setmana normal = dies triats
      const normal = plan.weeks.filter(w => !w.race && w.i > 0 && w.i < plan.weeks.length - 2);
      out.push([id, 'cada setmana normal té els dies triats', normal.every(w => w.days.filter(Boolean).length === days), normal.map(w => w.days.filter(Boolean).length).join(',')]);
      // Mai dues sessions de qualitat seguides
      let consec = false; plan.weeks.forEach(w => w.days.forEach((d, i) => { if (d && d.type === 'quality' && w.days[i + 1] && w.days[i + 1].type === 'quality') consec = true; }));
      out.push([id, 'mai dues sessions intenses en dies seguits', !consec]);
    }
    // Ritmes: interval < llindar < marató < suau
    for (const race of ['5K', '10K', '21K', '42K']) {
      const P = K.paces({ race, level: 'intermedi' });
      out.push([race, 'ritmes ordenats (sèries < llindar < marató < suau)', P.int < P.thr && P.thr < P.mp && P.mp < P.easyLo && P.easyLo < P.easyHi]);
    }
    // Nutrició: hidrats dins les recomanacions (3–12 g/kg/dia; Thomas 2016, Burke 2011)
    Object.entries(K.DAY_INFO).forEach(([k, v]) => out.push(['nutrició ' + k, 'hidrats entre 3 i 12 g/kg', v.cho >= 3 && v.cho <= 12]));
    // Puntuacions entre 0 i 100
    const c = { fatigue: 5, soreness: 5, mood: 1, sleepQ: 1, sleepH: 3, pain: 3, stress: 5 }, g = { fatigue: 1, soreness: 1, mood: 5, sleepQ: 5, sleepH: 9, pain: 0, stress: 1 };
    out.push(['puntuació', 'recuperació entre 0 i 100', [c, g].every(x => K.recScore(x) >= 0 && K.recScore(x) <= 100)]);
    out.push(['puntuació', 'el dia bo puntua més que el dolent', K.readiness(g) > K.readiness(c)]);
    // Totes les fonts tenen enllaç https
    Object.entries(K.SRC).forEach(([k, s]) => out.push(['font ' + k, 'té títol, cita i enllaç https', !!(s.t && s.c && /^https:\/\//.test(s.u))]));
    return out;
  });
  const groups = {};
  results.forEach(([id, name, ok, detail]) => { groups[name] = groups[name] || { ok: 0, ko: [] }; if (ok) groups[name].ok++; else groups[name].ko.push(id + (detail != null ? ' (' + detail + ')' : '')); });
  Object.entries(groups).forEach(([name, g]) => { check(!g.ko.length, name + ' [' + g.ok + '/' + (g.ok + g.ko.length) + ']', (process.env.ALL ? g.ko.join('; ') : g.ko.slice(0, 5).join('; ') + (g.ko.length > 5 ? ' …i ' + (g.ko.length - 5) + ' més' : ''))); });

  await browser.close(); srv.close();
  console.log('\n' + passes + ' proves correctes, ' + fails + ' fallides');
  process.exit(fails ? 1 : 0);
})();

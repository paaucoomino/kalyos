/* global axe */
/* Kalyos · proves automàtiques
   Com s'executen:  node tests/run-tests.js
   Necessita Node.js i Playwright (npm i -D playwright && npx playwright install chromium).
   Obre l'app en un navegador invisible i comprova que:
   0) js/kalyos.js està generat a partir de l'últim codi de src/;
   1) totes les pantalles es carreguen sense errors, en català i en castellà;
   2) en castellà no queda cap text en català;
   3) no hi ha errors d'accessibilitat (normes WCAG 2.2 AA, amb axe-core);
   4) es pot fer el registre, el check-in, la còpia de seguretat i obrir l'app sense connexió;
   5) el generador del pla compleix les regles de seguretat per a totes les combinacions;
   6) les funcions de temps i ritme calculen bé. */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.woff2': 'font/woff2' };
const ROUTES = 'avui entrenar menjar progres perfil ia checkin cicle directe cursa puntuacio resum suplements compra diari lesions privacitat quisom faq mites informe aviat sessio/2026-12-06 sessio/2026-12-10'.split(' ');
// Paraules i signes que només surten en català (per detectar textos sense traduir)
const CATALAN = /(^|[^\wÀ-ú])(amb|els|setmanes?|dies|perquè|què|això|avui|demà|molt|també|sessió|sessions|cursa|curses|menjar|teu|teva|teus|vols|pots|esforç|entrenament|recuperació|rodatge|àpats?|hidrats|només|encara|abans|després|quan|fins|mitjà|últims|objectiu|setmana|ritme|suau|cames)(?=$|[^\wÀ-ú])|[a-z]’[a-zàèéíòóú]|l·l/i;
const NOW = new Date('2026-12-06T10:00:00');
let AXE = null; try { AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8'); } catch { /* sense axe-core: es salta la prova d'accessibilitat */ }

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
  console.log('0) Codi generat');
  try { execFileSync(process.execPath, [path.join(ROOT, 'tools', 'build.js'), '--check'], { stdio: 'pipe' }); check(true); }
  catch { check(false, 'js/kalyos.js està al dia amb src/', 'executa «npm run build»'); }

  const srv = await serve(); const base = 'http://localhost:' + srv.address().port;
  const browser = await chromium.launch();
  const newPage = async (lang, opts) => {
    const ctx = await browser.newContext(Object.assign({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' }, opts || {}));
    const page = await ctx.newPage(); page.errors = [];
    page.on('pageerror', e => page.errors.push(e.message));
    await page.clock.install({ time: NOW });
    if (lang) await page.addInitScript(l => { if (!localStorage.getItem('kalyos-ui')) localStorage.setItem('kalyos-ui', JSON.stringify({ lang: l, hidden: [] })); }, lang);
    return { ctx, page };
  };
  const wait = (page, ms) => page.clock.runFor(ms);

  console.log('1) Pantalles · 2) Traducció · 3) Accessibilitat');
  if (!AXE) console.log('  (axe-core no està instal·lat: s\'ometen les proves d\'accessibilitat. Executa «npm install».)');
  for (const lang of ['ca', 'es']) {
    const { ctx, page } = await newPage(lang); const missing = [], untranslated = new Map(), a11y = new Map();
    page.on('response', r => { if (r.status() >= 400 && r.url().startsWith(base)) missing.push(r.url()); });
    const inspect = async (where) => {
      if (lang === 'es') {
        const texts = await page.evaluate(() => { const o = [], w = document.createTreeWalker(document.querySelector('#app'), NodeFilter.SHOW_TEXT); let n;
          while ((n = w.nextNode())) { const v = n.nodeValue.trim(); if (v && !n.parentElement.closest('.hidden,[hidden]')) o.push(v); }
          document.querySelectorAll('#app [aria-label],#app [placeholder]').forEach(e => ['aria-label', 'placeholder'].forEach(a => e.getAttribute(a) && o.push(e.getAttribute(a)))); return o; });
        texts.filter(t => CATALAN.test(t)).forEach(t => untranslated.has(t) || untranslated.set(t, where));
      }
      if (AXE) {
        if (!(await page.evaluate(() => !!window.axe))) await page.addScriptTag({ content: AXE });
        const v = await page.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] })).violations.map(x => x.id + ' (' + x.nodes[0].target.join(' ') + ')'));
        v.forEach(x => a11y.has(x) || a11y.set(x, where));
      }
    };
    await page.goto(base + '/index.html'); await wait(page, 1200);
    check(await page.locator('#view').innerText() !== '', lang + ': pantalla de benvinguda');
    await inspect('benvinguda');
    await page.evaluate(() => { location.hash = 'registre'; }); await wait(page, 600); await inspect('registre');
    await page.evaluate(() => { location.hash = 'benvinguda'; }); await wait(page, 600);
    await page.locator('text=/demostraci/i').first().click(); await wait(page, 2000);
    for (const r of ROUTES) {
      await page.evaluate(x => { location.hash = x; }, r); await wait(page, 700);
      const txt = await page.locator('#view').innerText();
      check(txt.trim().length > 20, lang + ': pantalla «' + r + '» té contingut');
      check(!/undefined|NaN|\[object Object\]/.test(txt), lang + ': pantalla «' + r + '» sense valors trencats', (txt.match(/.{0,30}(undefined|NaN|\[object Object\]).{0,30}/) || [''])[0]);
      await inspect(r);
    }
    if (lang === 'es') {
      await page.evaluate(() => { location.hash = 'avui'; }); await wait(page, 500);
      check(/Hoy/.test(await page.locator('#view').innerText()), 'es: la pantalla Avui surt en castellà');
      check(untranslated.size === 0, 'es: cap text en català sense traduir', [...untranslated].map(([t, w]) => w + ': «' + t.slice(0, 80) + '»').join(' | '));
    }
    if (AXE) check(a11y.size === 0, lang + ': cap error d\'accessibilitat', [...a11y].map(([t, w]) => w + ': ' + t).join(' | '));
    check(page.errors.length === 0, lang + ': cap error de JavaScript', page.errors.join(' | '));
    check(missing.length === 0, lang + ': cap fitxer que falti', missing.join(' | '));
    await ctx.close();
  }

  console.log('4) Fluxos complets');
  {
    // Registre pas a pas, com ho faria una persona
    const { ctx, page } = await newPage('ca');
    await page.goto(base + '/index.html#registre'); await wait(page, 800);
    for (let i = 0; i < 8 && /registre/.test(await page.evaluate(() => location.hash)); i++) {
      await page.evaluate(() => {
        const vis = e => !!e.offsetParent, set = (el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); };
        [...document.querySelectorAll('#view [data-group]')].filter(vis).forEach(g => { if (g.querySelector('.chip[aria-pressed=true]')) return; const pref = { race: '10K', level: 'intermedi', goalType: 'cursa', days: '4' }[g.getAttribute('data-group')]; const c = (pref && g.querySelector('.chip[data-val="' + pref + '"]')) || g.querySelector('.chip'); if (c) c.click(); });
        [...document.querySelectorAll('#view input')].filter(vis).forEach(e => { if (!e.value && e.type === 'number') set(e, { 'f-w': 65, 'f-age': 32, 'f-h': 170, 'f-km': 20 }[e.id] || 20); });
      });
      await wait(page, 300);
      await page.locator('#view [data-act=regNext]').last().click(); await wait(page, 1200);
    }
    const st = await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('kalyos-v3') || 'null'); return { hash: location.hash, race: s && s.profile && s.profile.race, weeks: s && s.plan && s.plan.weeks.length }; });
    check(st.hash === '#avui' && st.race === '10K' && st.weeks > 4, 'registre: crea el perfil i el pla i porta a Avui', JSON.stringify(st));

    // Check-in ràpid: 3 preguntes
    await page.evaluate(() => { location.hash = 'checkin'; }); await wait(page, 800);
    for (let i = 0; i < 6 && /checkin/.test(await page.evaluate(() => location.hash)); i++) {
      await page.evaluate(() => { const vis = e => !!e.offsetParent; const o = [...document.querySelectorAll('#view [data-act]')].filter(vis).filter(e => !/^(ckNext|ckFull|ckBack|back)$/.test(e.dataset.act) && !e.closest('.top')); if (o.length) o[Math.floor(o.length / 2)].click(); });
      await wait(page, 400);
      const n = page.locator('#view [data-act=ckNext]'); if (await n.count() && await n.first().isVisible()) { await n.first().click(); await wait(page, 800); }
    }
    const ck = await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('kalyos-v3')); const c = s.logs && s.logs['2026-12-06'] && s.logs['2026-12-06'].checkin; return { hash: location.hash, c: c, score: c ? window.__kalyos.readiness(c) : null }; });
    check(ck.hash === '#avui' && ck.c && ck.score >= 0 && ck.score <= 100, 'check-in: es desa i dona una puntuació entre 0 i 100', JSON.stringify(ck));

    // Còpia de seguretat: codi → mòbil nou → dades recuperades
    const act = async (pg, name) => pg.evaluate(n => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('data-act', n); document.querySelector('#view').appendChild(b); b.click(); b.remove(); }, name);
    await act(page, 'backup'); await wait(page, 500);
    const code = await page.locator('#bk-code').inputValue();
    check(code.length > 100, 'còpia: genera un codi');
    check(page.errors.length === 0, 'fluxos: cap error de JavaScript', page.errors.join(' | '));
    await ctx.close();
    const fresh = await newPage('ca');
    await fresh.page.goto(base + '/index.html'); await wait(fresh.page, 800);
    await act(fresh.page, 'backup'); await wait(fresh.page, 500);
    await fresh.page.locator('#bk-in').fill(code); await act(fresh.page, 'bkImport'); await wait(fresh.page, 800);
    const imp = await fresh.page.evaluate(() => { const s = JSON.parse(localStorage.getItem('kalyos-v3') || 'null'); return { hash: location.hash, race: s && s.profile && s.profile.race, ck: !!(s && s.logs && s.logs['2026-12-06']) }; });
    check(imp.hash === '#avui' && imp.race === '10K' && imp.ck, 'còpia: el codi recupera el perfil i el check-in en un altre mòbil', JSON.stringify(imp));
    await fresh.ctx.close();
  }
  {
    // Sense connexió: el service worker guarda tots els fitxers i l'app s'obre sense xarxa
    const ctx = await browser.newContext(); const page = await ctx.newPage();
    await page.goto(base + '/index.html');
    await page.evaluate(async () => { await navigator.serviceWorker.register('sw.js'); await navigator.serviceWorker.ready; });
    await page.waitForTimeout(1500);
    const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
    const core = (sw.match(/'\.\/[^']*'/g) || []).map(x => x.slice(3, -1));
    core.forEach(f => check(f === '' || fs.existsSync(path.join(ROOT, f)), 'sense connexió: el fitxer «' + f + '» de sw.js existeix'));
    const cached = await page.evaluate(async () => { const k = await caches.keys(); const c = await caches.open(k[k.length - 1]); return (await c.keys()).length; });
    check(cached >= core.length, 'sense connexió: es guarden tots els fitxers', cached + ' de ' + core.length);
    await ctx.setOffline(true); await page.reload(); await page.waitForTimeout(1000);
    check((await page.locator('#view').innerText()).length > 20, 'sense connexió: l\'app s\'obre sense xarxa');
    await ctx.close();
  }

  console.log('5) Generador del pla');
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
    // 6) Funcions de temps i ritme
    const eq = (name, a, b) => out.push(['temps i ritme', name, a === b, a + ' ≠ ' + b]);
    eq('«1:49:00» són 6.540 s', K.parseTime('1:49:00'), 6540); eq('«25:30» són 1.530 s', K.parseTime('25:30'), 1530);
    eq('«1h49» vol dir 1 h 49 min', K.parseTime('1h49'), 6540);
    eq('un text no vàlid dona 0', K.parseTime('hola'), 0); eq('minuts de més de 59 donen 0', K.parseTime('1:75'), 0);
    eq('ritme de 300 s/km es mostra «5:00»', K.fmtPace(300), '5:00'); eq('ritme de 329,6 s/km es mostra «5:30»', K.fmtPace(329.6), '5:30');
    eq('6.540 s es mostra «1:49:00»', K.fmtTime(6540), '1:49:00'); eq('1.530 s es mostra «25:30»', K.fmtTime(1530), '25:30');
    eq('el dilluns de la setmana del 6/12/2026 és el 30/11', K.monday('2026-12-06'), '2026-11-30'); eq('sumar dies travessa el canvi d\'any', K.addDays('2026-12-30', 3), '2027-01-02');
    eq('dies entre dues dates amb canvi d\'hora', K.daysBetween('2027-03-20', '2027-04-05'), 16);
    // Totes les fonts tenen enllaç https
    Object.entries(K.SRC).forEach(([k, s]) => out.push(['font ' + k, 'té títol, cita i enllaç https', !!(s.t && s.c && /^https:\/\//.test(s.u))]));
    return out;
  });
  const groups = {};
  results.forEach(([id, name, ok, detail]) => { groups[name] = groups[name] || { ok: 0, ko: [] }; if (ok) groups[name].ok++; else groups[name].ko.push(id + (detail != null ? ' (' + detail + ')' : '')); });
  Object.entries(groups).forEach(([name, g]) => { check(!g.ko.length, name + ' [' + g.ok + '/' + (g.ok + g.ko.length) + ']', (process.env.ALL ? g.ko.join('; ') : g.ko.slice(0, 5).join('; ') + (g.ko.length > 5 ? ' …i ' + (g.ko.length - 5) + ' més' : ''))); });


  console.log('7) Motor de ritmes i càrrega segura');
  {
    const { ctx, page } = await newPage('ca');
    await page.goto(base + '/index.html'); await wait(page, 600);
    // Sense dades: funcions pures
    const u = await page.evaluate(() => {
      const K = window.__kalyos, T = '2026-12-06', d = n => K.addDays(T, n);
      const base = { race: '21K', level: 'intermedi', goalType: 'cursa', raceDate: d(90), baseKm: 30, days: 4, goal: '' };
      const r10 = Object.assign({}, base, { recent: { dist: 10, time: 3000, date: d(-20) } });
      const fRecent = K.fitness(r10), fOld = K.fitness(Object.assign({}, base, { recent: { dist: 10, time: 3000, date: d(-200) } }));
      const pSlowGoal = K.paces(Object.assign({}, r10, { goal: '2:05:00' })), pFastGoal = K.paces(Object.assign({}, r10, { goal: '1:30:00' }));
      const hm = 6300, m106 = K.riegel(hm, 21.0975, 42.195, 1.06);
      return {
        riegel: Math.round(K.riegel(1500, 5, 10)),
        recent: fRecent, old: fOld.src,
        easySame: Math.round(pSlowGoal.easy) === Math.round(pFastGoal.easy),
        amb: pFastGoal.ambitious, rpCap: pFastGoal.rp >= pFastGoal.pred / 21.0975 * 0.97 - 0.01, rpSlow: Math.round(pSlowGoal.rp) === Math.round(7500 / 21.0975),
        order: pFastGoal.int < pFastGoal.thr && pFastGoal.thr < pFastGoal.mp && pFastGoal.mp < pFastGoal.easyLo && pFastGoal.easyLo < pFastGoal.easyHi,
        kLow: K.marathonK(30), kHigh: K.marathonK(90),
        mLow: K.predictTime(K.riegel(hm, 21.0975, 10), 42.195, 30), mHigh: K.predictTime(K.riegel(hm, 21.0975, 10), 42.195, 90), m106
      };
    });
    check(u.riegel === Math.round(1500 * Math.pow(2, 1.06)), 'ritmes: fórmula de Riegel (5K de 25:00 → 10K de 52:07)', String(u.riegel));
    check(u.recent.src === 'cursa' && u.recent.conf === 'alta' && Math.round(u.recent.t10) === 3000, 'ritmes: una cursa recent marca la forma actual', JSON.stringify(u.recent));
    check(u.old !== 'cursa', 'ritmes: una cursa de fa més de 6 mesos ja no compta', u.old);
    check(u.easySame, 'ritmes: els ritmes d\'entrenament surten de la forma actual, no de l\'objectiu');
    check(u.amb && u.rpCap, 'ritmes: amb un objectiu massa ambiciós, el ritme de cursa no passa d\'un 3 % per sobre de la forma');
    check(u.rpSlow, 'ritmes: amb un objectiu prudent, el ritme de cursa és el de l\'objectiu');
    check(u.order, 'ritmes: sèries < llindar < marató < suau (de més ràpid a més lent)');
    check(u.kLow > u.kHigh && u.mLow > u.mHigh && u.mHigh >= u.m106 - 1, 'ritmes: la predicció de marató és més prudent amb poc volum (Vickers 2016)', JSON.stringify([u.kLow, u.kHigh, Math.round(u.mLow), Math.round(u.mHigh), Math.round(u.m106)]));

    // Amb dades: registres i límit del 10 % per sessió (Frandsen 2025)
    const make = (logs, extra) => page.evaluate(([logs, extra]) => {
      const K = window.__kalyos, T = '2026-12-06', d = n => K.addDays(T, n);
      const p = Object.assign({ name: 'Prova', race: '21K', level: 'intermedi', goalType: 'cursa', raceDate: d(70), baseKm: 30, days: 4, longDay: 6, age: 35, goal: '', allergies: [], periods: [], health: { flags: [], inj: 0, repro: 'na' } }, extra || {});
      const from = K.monday(d(-42)), plan = K.buildPlan(p, from); plan.created = d(-42);
      const L = {}; Object.entries(logs).forEach(([n, x]) => { L[d(Number(n))] = { done: x }; });
      localStorage.clear(); localStorage.setItem('kalyos-ui', JSON.stringify({ lang: 'ca', hidden: [] }));
      localStorage.setItem('kalyos-v3', JSON.stringify({ v: K.DATA_V, profile: p, plan: plan, logs: L }));
    }, [logs, extra || {}]);
    const read = () => page.evaluate(() => {
      const K = window.__kalyos, T = '2026-12-06', s = JSON.parse(localStorage.getItem('kalyos-v3'));
      const next = []; for (let i = 0; i < 7; i++){ const x = K.sessionFor(K.addDays(T, i)); if (x) next.push({ type: x.type, km: x.km, capped: x.capped || null }); }
      return { P: s.plan.paces, fitLog: s.fitLog || [], next };
    });
    // 10 km en 47 min fa 5 dies (més ràpid que el nivell): millora la forma, però amb límit del 5 %
    await make({ '-5': { km: 10, min: 47, rpe: 8 }, '-3': { km: 8, min: 44, rpe: 4, quick: true } }); await page.reload(); await wait(page, 1200);
    const a = await read();
    const lvl = 3000; /* nivell intermedi: 10K en 50:00 */
    check(a.P.src === 'registre' && a.P.t10 >= lvl * 0.95 - 1 && a.P.t10 < lvl, 'ritmes: una sessió registrada més ràpida millora la forma, amb un límit del 5 %', JSON.stringify({ t10: a.P.t10, lvl }));
    check(a.fitLog.length === 1 && a.fitLog[0].to < a.fitLog[0].from, 'ritmes: el canvi queda apuntat als «Ajustos recents»', JSON.stringify(a.fitLog));
    // «Feta» amb un gest (copia el previst) no compta com a mesura
    await make({ '-3': { km: 12, min: 40, rpe: 4, quick: true } }); await page.reload(); await wait(page, 1200);
    const b = await read();
    check(b.P.src !== 'registre', 'ritmes: les sessions marcades com a fetes amb un gest no canvien la forma', b.P.src);
    // Tirada més llarga del mes: 8 km → cap sessió dels pròxims 7 dies passa de 8,5 km (8 × 1,1 = 8,8, arrodonit a 0,5)
    await make({ '-12': { km: 8, min: 50, rpe: 5 }, '-9': { km: 6, min: 38, rpe: 4 }, '-5': { km: 6, min: 38, rpe: 4 } }); await page.reload(); await wait(page, 1200);
    const c = await read();
    const runs = c.next.filter(x => x.type === 'easy' || x.type === 'long');
    check(runs.length > 0 && runs.every(x => x.km <= 8.5), 'càrrega: cap rodatge ni tirada dels pròxims 7 dies supera la tirada més llarga del mes en més d\'un 10 %', JSON.stringify(c.next));
    check(c.next.some(x => x.capped), 'càrrega: la sessió escurçada ho explica', JSON.stringify(c.next));
    // Amb una tirada llarga recent de 18 km no s'escurça res
    await make({ '-6': { km: 18, min: 110, rpe: 6 } }); await page.reload(); await wait(page, 1200);
    const e = await read();
    check(!e.next.some(x => x.capped), 'càrrega: si ja has fet tirades llargues, el pla no s\'escurça', JSON.stringify(e.next));
    // Migració v4 → v5: el test de nivell antic passa a ser la cursa o test recent
    const mg = await page.evaluate(() => window.__kalyos.migrateData({ v: 4, profile: { race: '10K', testTime: 1500, testDist: 5 }, plan: { created: '2026-11-20' }, logs: {} }).data.profile);
    check(mg.recent && mg.recent.time === 1500 && mg.recent.dist === 5 && mg.recent.date === '2026-11-20' && !('testTime' in mg), 'dades: el test de nivell antic es converteix en «cursa o test recent»', JSON.stringify(mg));
    check(page.errors.length === 0, 'motor: cap error de JavaScript', page.errors.join(' | '));
    await ctx.close();
  }

  console.log('6) Dades guardades i informe d\'errors');
  {
    const { ctx, page } = await newPage('ca');
    // Dades d'una versió antiga (v3) amb números com a text i camps que falten
    const old = { v: 3, profile: { name: 'Prova', race: '10K', raceDate: '2027-03-14', level: 'intermedi', days: '4', weight: '65,5', age: '32', baseKm: '20', goal: '' },
      logs: { '2026-12-01': { done: { km: '8.2', min: '45', rpe: '5' }, checkin: { sleepH: '7.5', rhr: '' } }, 'brossa': 1 } };
    await page.goto(base + '/index.html'); await wait(page, 500);
    await page.evaluate(o => { localStorage.clear(); localStorage.setItem('kalyos-v3', JSON.stringify(o)); }, old);
    await page.reload(); await wait(page, 1200);
    const m = await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('kalyos-v3')); return { s, before: localStorage.getItem('kalyos-v3-abans-v' + window.__kalyos.DATA_V), V: window.__kalyos.DATA_V, hash: location.hash, view: document.querySelector('#view').innerText }; });
    const p = m.s.profile, d = m.s.logs['2026-12-01'];
    check(m.s.v === m.V, 'dades: les dades antigues passen a la versió actual (v' + m.V + ')', 'v=' + m.s.v);
    check(p.weight === 65.5 && p.age === 32 && p.days === 4 && p.baseKm === 20, 'dades: els números del perfil es guarden com a números', JSON.stringify(p));
    check(d.done.km === 8.2 && d.done.min === 45 && d.checkin.sleepH === 7.5 && d.checkin.rhr === null, 'dades: els registres es guarden com a números', JSON.stringify(d));
    check(!('brossa' in m.s.logs) && Array.isArray(p.allergies) && p.health && Array.isArray(p.health.flags), 'dades: es creen els camps que falten i es treu el que no és vàlid');
    check(m.before && JSON.parse(m.before).v === 3, 'dades: es guarda una còpia de les dades originals abans de migrar');
    check((m.hash === '#avui' || m.hash === '') && m.view.indexOf('Prova') >= 0 && m.s.plan && m.s.plan.weeks.length > 0, 'dades: l\'app s\'obre amb les dades migrades', m.hash);
    const again = await page.evaluate(() => { const K = window.__kalyos, s = JSON.parse(localStorage.getItem('kalyos-v3')); return JSON.stringify(K.migrateData(s).data) === JSON.stringify(s); });
    check(again, 'dades: migrar dues vegades no canvia res');
    // Dades que no es poden llegir: es guarden apart i no es perden
    await page.evaluate(() => { localStorage.clear(); localStorage.setItem('kalyos-v3', '{"profile": trencat'); });
    await page.reload(); await wait(page, 1000);
    const bad = await page.evaluate(() => ({ rescue: localStorage.getItem('kalyos-v3-rescat'), demo: /demostraci/i.test(document.querySelector('#view').innerText), log: window.__kalyos.errorLog() }));
    check(bad.rescue === '{"profile": trencat' && bad.demo, 'dades: si estan malmeses, es guarden apart i l\'app torna a començar', JSON.stringify(bad));
    check(bad.log.some(x => x.k === 'dades-json'), 'errors: s\'apunta que les dades estaven malmeses');
    // Dades d'una versió més nova: no s'han de sobreescriure
    await page.evaluate(o => { localStorage.clear(); o.v = 99; localStorage.setItem('kalyos-v3', JSON.stringify(o)); }, old);
    await page.reload(); await wait(page, 1200);
    await page.evaluate(() => { location.hash = 'checkin'; }); await wait(page, 600);
    await page.evaluate(() => { location.hash = 'avui'; }); await wait(page, 600);
    const newer = await page.evaluate(() => JSON.parse(localStorage.getItem('kalyos-v3')));
    check(newer.v === 99 && newer.profile.weight === '65,5', 'dades: les dades d\'una versió més nova no es toquen', 'v=' + newer.v);
    // Informe d'errors: sense dades personals
    const rep = await page.evaluate(() => {
      const K = window.__kalyos; localStorage.removeItem('kalyos-errors');
      try { K.buildPlan(null); } catch (e) { K.reportIssue('js', e); }
      K.reportIssue('js', new Error('No trobo «Laia Puig» laia@exemple.cat 2026-12-06 pes 65,5 kg https://exemple.cat/x'));
      K.reportIssue('js', new Error('No trobo «Laia Puig» laia@exemple.cat 2026-12-06 pes 65,5 kg https://exemple.cat/x'));
      return { log: K.errorLog(), txt: K.errorReport() };
    });
    check(rep.log.length === 2 && rep.log[1].n === 2, 'errors: s\'apunten i els repetits es compten una sola vegada', JSON.stringify(rep.log));
    check(!/Laia|laia@|exemple|65|2026-12-06 pes/.test(rep.log.map(x => x.m).join(' ')), 'errors: l\'informe no conté noms, correus, números ni adreces', rep.log.map(x => x.m).join(' | '));
    check(/kalyos(\.min)?\.js:\d+/.test(rep.log[0].s), 'errors: l\'informe diu a quina línia del codi ha fallat', rep.log[0].s);
    {
      const pos = (/kalyos(?:\.min)?\.js:(\d+:\d+)/.exec(rep.log[0].s) || [])[1] || '';
      let where = ''; try { where = execFileSync(process.execPath, [path.join(ROOT, 'tools', 'error-line.js'), pos], { encoding: 'utf8' }).trim(); } catch { /* sense posició */ }
      check(/^src\/2-pla\/3-generador\.js:\d+/.test(where), 'errors: tools/error-line.js porta la línia de l\'informe al fitxer de src/', pos + ' → ' + where);
    }
    // Una pantalla que falla mostra un missatge en lloc de deixar l'app en blanc
    await page.evaluate(o => { localStorage.clear(); localStorage.setItem('kalyos-v3', JSON.stringify(o)); }, old);
    await page.reload(); await wait(page, 1200);
    await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('kalyos-v3')); s.plan.paces = null; localStorage.setItem('kalyos-v3', JSON.stringify(s)); });
    await page.reload(); await wait(page, 1000);
    await page.evaluate(() => { location.hash = 'entrenar'; }); await wait(page, 800);
    const safe = await page.evaluate(() => ({ txt: document.querySelector('#view').innerText, log: window.__kalyos.errorLog() }));
    check(/no s’ha pogut obrir/.test(safe.txt) && safe.log.some(x => x.k === 'pantalla'), 'errors: una pantalla que falla mostra un missatge i s\'apunta', safe.txt.slice(0, 80));
    await ctx.close();
  }
  {
    // El castellà només es baixa si cal, i es carrega en canviar d'idioma
    const { ctx, page } = await newPage('ca');
    const loaded = [];
    page.on('request', r => { if (/idiomes\//.test(r.url())) loaded.push(r.url()); });
    await page.goto(base + '/index.html'); await wait(page, 800);
    await page.locator('text=/demostraci/i').first().click(); await wait(page, 2000);
    const before = loaded.length;
    await page.evaluate(() => { location.hash = 'perfil'; }); await wait(page, 800);
    await page.locator('[data-act=lang][data-v=es]').click();
    await page.waitForFunction(() => window.KALYOS_LANG && window.KALYOS_LANG.es, null, { timeout: 10000 }).catch(() => {}); await wait(page, 800);
    const tabs = await page.locator('#tabs').innerText();
    check(before === 0, 'idioma: en català no es baixa el paquet de castellà', String(before));
    check(loaded.length === 1 && /Hoy/.test(tabs) && page.errors.length === 0, 'idioma: en canviar al castellà es baixa i es tradueix l\'app', tabs.replace(/\s+/g, ' ') + ' ' + page.errors.join(' | '));
    await ctx.close();
  }

  await browser.close(); srv.close();
  console.log('\n' + passes + ' proves correctes, ' + fails + ' fallides');
  process.exit(fails ? 1 : 0);
})();

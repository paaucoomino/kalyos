/* Kalyos · Versió 4.0 · navegació, efectes, components i formulari de registre. */
/* ───────────── Navegació ───────────── */
var MAIN = ['avui', 'entrenar', 'menjar', 'progres', 'perfil'];
var NOPROFILE = ['benvinguda', 'registre', 'entrevista', 'enquesta', 'gracies'];
var prev = 'avui';
var weekView = null;
var chat = [];
var lastName = null;
window.addEventListener('hashchange', route);
function go(h){ if (location.hash === '#' + h) route(); else location.hash = h; }
function topbar(title, back){ return '<div class="top"><a href="#' + (back || prev) + '" class="link" style="font-size:15px;padding:0 8px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>Tornar</a><div class="t">' + title + '</div></div>'; }

/* ───────────── Efectes: animacions, vibració i celebració ───────────── */
function reduced(){ try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
function buzz(ms){ try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} }
function countUps(animate){
  $$('[data-count]').forEach(function(el){
    var to = Number(el.getAttribute('data-count'));
    if (!animate){ el.textContent = to; return; }
    var t0 = performance.now();
    (function f(now){ var k = Math.min(1, (now - t0) / 800), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(to * e); if (k < 1) requestAnimationFrame(f); })(t0);
  });
}

/* ───────────── Components ───────────── */
function ring(label, val, color, trend, href){
  var C = 213.6, d = val == null ? '0 ' + C : (C * val / 100).toFixed(1) + ' ' + C;
  var tr = trend == null || val == null ? '' : (trend >= 0 ? '<span style="color:var(--up)">↑ ' + trend + '</span>' : '<span style="color:var(--down)">↓ ' + Math.abs(trend) + '</span>');
  return '<a class="ring" href="#' + href + '"><div class="r"><svg viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="34" fill="none" stroke="#23262C" stroke-width="4"/>' + (val == null ? '' : '<circle class="v" cx="36" cy="36" r="34" fill="none" stroke="' + color + '" stroke-width="4" stroke-linecap="round" stroke-dasharray="0 ' + C + '" data-d="' + d + '"/>') + '</svg><div class="val">' + (val == null ? '–' : val) + '</div></div><div class="label">' + label + '</div><div class="tr">' + tr + '</div></a>';
}
function blocksHtml(s){
  if (!s.blocks || !s.blocks.length) return '';
  return '<div class="rows">' + s.blocks.map(function(b){
    return '<div><div style="flex:1;min-width:0"><div style="font-size:15px;font-weight:600">' + esc(b.n) + '</div><div class="muted xs">' + esc(b.d) + (b.pace ? ' · ' + esc(b.pace) : '') + '</div></div>' + zoneTag(b.z) + '</div>';
  }).join('') + '</div>';
}
function chipGroup(name, opts, sel, multi, extraStyle){
  return '<div class="chips" data-group="' + name + '"' + (multi ? ' data-multi="1"' : '') + '>' + opts.map(function(o){
    var v = Array.isArray(o) ? o[0] : o, l = Array.isArray(o) ? o[1] : o;
    var on = multi ? (sel || []).indexOf(v) >= 0 : String(sel) === String(v);
    return '<button type="button" class="chip" data-val="' + esc(v) + '" aria-pressed="' + on + '"' + (extraStyle ? ' style="' + extraStyle + '"' : '') + '>' + esc(l) + '</button>';
  }).join('') + '</div>';
}
function groupVal(name, root){ var g = $('[data-group="' + name + '"]', root); if (!g) return null; var on = $$('[aria-pressed="true"]', g).map(function(b){ return b.getAttribute('data-val'); }); return g.getAttribute('data-multi') ? on : (on[0] == null ? null : on[0]); }

/* ───────────── Pantalla: Registre i perfil (formulari comú) ───────────── */
var REG_TITLES = ['Quina cursa prepares?', 'Com corres ara?', 'Quan pots entrenar?', 'Uns últims detalls'];
var regStep = 1;
function showErr(list){ var el = $('#f-err'); if (!el) return; list = list.map(function(x){ return typeof x === 'string' ? x : x.m; }); el.innerHTML = list.map(esc).join('<br>'); el.classList.toggle('hidden', !list.length); if (list.length){ buzz([20, 40, 20]); el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'center' }); } }

function vRegistre(){
  var t = today();
  var rd0 = addDays(t, 70); rd0 = addDays(rd0, 6 - dow(rd0));
  var p = { race: '10K', raceDate: rd0, goal: '', level: 'intermedi', baseKm: null, weight: null, days: 4, longDay: 6, cycle: false, cycleLen: 28, allergies: [] };
  regStep = 1;
  return '<div class="scroll stepped" style="gap:20px">' +
    '<div class="row" style="justify-content:space-between"><button type="button" class="link" data-act="regBack" style="padding:0">‹ Enrere</button><span class="muted xs" id="regCount">Pas 1 de 4</span></div>' +
    '<div class="progress" aria-hidden="true"><i id="regBar" style="width:25%"></i></div>' +
    '<h1 id="regTitle">' + REG_TITLES[0] + '</h1>' +
    profileForm(p, true, true) +
    '<div style="display:flex;flex-direction:column;gap:10px;margin-top:auto"><button type="button" class="btn" data-act="regNext" id="regNext">Següent</button>' +
    '<p class="muted" style="text-align:center;font-size:12px;line-height:16px">Kalyos és una app de benestar, no un producte sanitari.</p></div></div>';
}
function logo(s){ return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" role="img" aria-label="Kalyos"><rect width="64" height="64" rx="14" fill="#0B0D10" stroke="#23262C"/><rect x="12" y="12" width="9" height="40" fill="#F2F4F7"/><polygon points="27,32 35,32 53,52 41,52" fill="#F2F4F7"/><polygon points="27,32 41,12 53,12 35,32" fill="#5A7DF0"/></svg>'; }

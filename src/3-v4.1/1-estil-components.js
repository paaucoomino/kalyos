/* Kalyos · Versió 4.1 (disseny) · preferències visuals, avisos, full inferior, gràfics, plat i widgets. */
/* ════════════ Versió 4.1 · disseny segons les 100 respostes ════════════ */
/* Les funcions d'aquí substitueixen les anteriors amb el mateix nom */

/* ── Preferències visuals (globals, no depenen del perfil) ── */
var UI = (function(){ try { return JSON.parse(storeGet('kalyos-ui')) || {}; } catch (e) { return {}; } })();
UI.hidden = UI.hidden || [];
function uiSave(){ storeSet('kalyos-ui', JSON.stringify(UI)); applyUI(); }
function applyUI(){ var app = $('#app'); if (!app) return; app.classList.toggle('lg', UI.text === 'gran'); app.classList.toggle('cb', !!UI.cb); }
function scoreColor(v){ return v >= 70 ? 'var(--recovery)' : (v >= 45 ? 'var(--brand)' : 'var(--strain)'); }
function raceInline(r){ return r === '21K' ? 'mitja marató' : (r === '42K' ? 'marató' : RACE_LABEL[r]); }
function greeting(){ var h = new Date().getHours(); return h < 6 ? 'Bona nit' : (h < 13 ? 'Bon dia' : (h < 20 ? 'Bona tarda' : 'Bona nit')); }
var ZO = null;   // origen de l'animació de zoom des d'una targeta
var ckState = null, calOffset = 0, entView = 'setmana', prange = '7', tipText = '';

/* ── Avisos a dalt amb icona ── */
function toast(m, kind){
  var t = $('#toast'); kind = kind || (/^(Escriu|No |Indica|Tria)/.test(m) ? 'warn' : 'ok');
  var ic = kind === 'warn' ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 8v5M12 17h.01"/><circle cx="12" cy="12" r="9"/></svg>'
    : (kind === 'info' ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 11v6M12 7h.01"/><circle cx="12" cy="12" r="9"/></svg>'
    : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>');
  t.className = 'toast ' + kind; t.innerHTML = '<span class="tic">' + ic + '</span><span>' + esc(m) + '</span>';
  requestAnimationFrame(function(){ t.classList.add('on'); });
  clearTimeout(toastT); toastT = setTimeout(function(){ t.classList.remove('on'); }, 3200);
}

/* ── Celebració pròpia: un anell que s'omple i esclata ── */
function confetti(){
  if (reduced()) return;
  var d = document.createElement('div'); d.className = 'burst'; d.setAttribute('aria-hidden', 'true');
  var rays = ''; for (var i = 0; i < 12; i++){ var a = i * 30; rays += '<line x1="100" y1="34" x2="100" y2="18" transform="rotate(' + a + ' 100 100)" style="stroke:' + (i % 3 === 0 ? 'var(--recovery)' : (i % 3 === 1 ? 'var(--brand)' : 'var(--sleep)')) + '"/>'; }
  d.innerHTML = '<svg viewBox="0 0 200 200" width="220" height="220"><circle class="b-ring" cx="100" cy="100" r="52" fill="none" stroke-width="10" stroke-linecap="round" style="stroke:var(--brand)"/><path class="b-check" d="M80 101l14 14 27-30" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><g class="b-rays" stroke-width="5" stroke-linecap="round">' + rays + '</g></svg>';
  $('#app').appendChild(d); setTimeout(function(){ d.remove(); }, 1500);
}

/* ── Full inferior (bottom sheet) ── */
function openSheet(title, html){
  closeSheet(true);
  var w = document.createElement('div'); w.className = 'sheet-wrap';
  w.innerHTML = '<div class="sheet-bg" data-act="closeSheet"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><div class="grab" aria-hidden="true"></div>' +
    '<div class="row" style="justify-content:space-between;align-items:center"><h2>' + esc(title) + '</h2><button type="button" class="icon-btn" data-act="closeSheet" aria-label="Tancar"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
    '<div class="sheet-body">' + html + '</div></div>';
  $('#app').appendChild(w);
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ w.classList.add('on'); }); });
  var sh = $('.sheet', w), y0 = null, dy = 0;
  sh.addEventListener('touchstart', function(e){ if ($('.sheet-body', w).scrollTop > 0) return; y0 = e.touches[0].clientY; dy = 0; sh.style.transition = 'none'; }, { passive: true });
  sh.addEventListener('touchmove', function(e){ if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); sh.style.transform = 'translateY(' + dy + 'px)'; }, { passive: true });
  sh.addEventListener('touchend', function(){ if (y0 == null) return; sh.style.transition = ''; sh.style.transform = ''; if (dy > 110) closeSheet(); y0 = null; });
}
function closeSheet(now){ var w = $('.sheet-wrap'); if (!w) return; if (now){ w.remove(); return; } w.classList.remove('on'); setTimeout(function(){ w.remove(); }, 280); }

/* ── Insígnia d'evidència amb tres barres ── */
function evBadge(ev){
  var n = { alta: 3, moderada: 2, baixa: 1 }[ev] || 1;
  var lab = { alta: 'Evidència alta', moderada: 'Evidència moderada', baixa: 'Evidència baixa' }[ev] || ev;
  var col = n === 3 ? 'var(--ev-high)' : (n === 2 ? 'var(--ev-mod)' : 'var(--ev-low)');
  return '<span class="badge"><span class="evbars" aria-hidden="true">' + [1, 2, 3].map(function(i){ return '<i style="height:' + (3 + i * 3) + 'px;background:' + (i <= n ? col : 'var(--border-strong)') + '"></i>'; }).join('') + '</span>' + lab + '</span>';
}
function whyBox(text, keys, ev){
  return '<div class="card"><span class="label">Per què</span><p class="small">' + text + '</p>' +
    '<div class="row" style="justify-content:space-between;flex-wrap:wrap">' + evBadge(ev || 'alta') +
    '<button type="button" class="link" style="align-self:center" data-act="sources" data-keys="' + keys.join(',') + '" data-ev="' + (ev || 'alta') + '">Veure fonts (' + keys.length + ') ›</button></div></div>';
}

/* ── Il·lustracions petites (estats buits) ── */
function emptyArt(kind){
  var inner = kind === 'chart'
    ? '<rect x="24" y="58" width="14" height="26" rx="4" style="fill:var(--z2)"/><rect x="46" y="42" width="14" height="42" rx="4" style="fill:var(--z3)"/><rect x="68" y="28" width="14" height="56" rx="4" style="fill:var(--brand)"/><path d="M20 90h72" stroke="#3A3F47" stroke-width="3" stroke-linecap="round"/>'
    : '<circle cx="56" cy="52" r="30" fill="none" stroke="#23262C" stroke-width="8"/><circle cx="56" cy="52" r="30" fill="none" stroke-width="8" stroke-linecap="round" stroke-dasharray="90 200" transform="rotate(-90 56 52)" style="stroke:var(--brand)"/><circle cx="56" cy="52" r="4" style="fill:var(--brand)"/>';
  return '<svg width="112" height="100" viewBox="0 0 112 100" aria-hidden="true">' + inner + '</svg>';
}

/* ── Gràfic d'intensitat d'una sessió ── */
var ZH = { Z1: 26, Z2: 46, Z3: 64, Z4: 82, Z5: 100 };
function segmentsOf(s){
  if (!s || !s.blocks || !s.blocks.length) return [];
  var segs = [], known = 0, P = S.plan.paces;
  var mins = function(b){ var m = /(\d+)\s*min/.exec(b.d || ''); return m ? Number(m[1]) : null; };
  var main = null;
  s.blocks.forEach(function(b){
    if (/^Escalfament|^Tornada|^Trot/.test(b.n)){ var m = mins(b) || 12; known += m; }
  });
  var rest = Math.max(4, (s.min || 30) - known);
  s.blocks.forEach(function(b){
    var reps = /^(\d+)\s*[×x]/.exec(b.n);
    if (/^Escalfament|^Tornada|^Trot/.test(b.n)){ segs.push({ m: mins(b) || 12, z: b.z || 'Z1' }); }
    else if (reps && (b.z === 'Z4' || b.z === 'Z5' || b.z === 'Z3') && !/rectes/.test(b.n)){
      var n = Number(reps[1]), work = rest * 0.55 / n, rec = rest * 0.45 / Math.max(1, n - 1);
      for (var i = 0; i < n; i++){ segs.push({ m: work, z: b.z }); if (i < n - 1) segs.push({ m: rec, z: 'Z1' }); }
    } else if (/rectes/.test(b.n)){ for (var j = 0; j < 6; j++){ segs.push({ m: 0.6, z: 'Z4' }); segs.push({ m: 0.8, z: 'Z1' }); } }
    else {
      var km = parseFloat(b.d) || 0;
      var tot = s.blocks.filter(function(x){ return !/^Escalfament|^Tornada|^Trot|rectes/.test(x.n) && !/^(\d+)\s*[×x]/.test(x.n); }).reduce(function(a, x){ return a + (parseFloat(x.d) || 0); }, 0) || 1;
      segs.push({ m: km ? rest * km / tot : rest, z: b.z || 'Z2' });
    }
  });
  return segs;
}
function intensityChart(s, h){
  var segs = segmentsOf(s); if (!segs.length) return '';
  var tot = segs.reduce(function(a, x){ return a + x.m; }, 0);
  h = h || 56;
  return '<div class="ichart" style="height:' + h + 'px" role="img" aria-label="Perfil d’intensitat de la sessió">' + segs.map(function(x){
    return '<i style="flex:' + (x.m / tot * 100).toFixed(2) + ' 0 0;height:' + ZH[x.z] + '%;background:' + (x.z === 'Z1' ? '#34437F' : (ZONE_BG[x.z] || 'var(--z2)')) + '"></i>';
  }).join('') + '</div><div class="row xs muted" style="justify-content:space-between"><span>Inici</span><span>' + fmtMin(s.min) + '</span></div>';
}

/* ── Plat proporcional segons el dia ── */
var PLATE = { descans: [0.33, 0.25], suau: [0.4, 0.25], intens: [0.5, 0.22], llarg: [0.55, 0.2], carrega: [0.65, 0.17], cursa: [0.5, 0.22] };
function plateSvg(dt, size){
  var pr = PLATE[dt] || PLATE.suau, c = pr[0], p = pr[1];
  var R = 40, cx = 50, cy = 50;
  var arc = function(a0, a1, col){
    var x0 = cx + R * Math.sin(a0 * 2 * Math.PI), y0 = cy - R * Math.cos(a0 * 2 * Math.PI), x1 = cx + R * Math.sin(a1 * 2 * Math.PI), y1 = cy - R * Math.cos(a1 * 2 * Math.PI);
    return '<path d="M' + cx + ' ' + cy + ' L' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A' + R + ' ' + R + ' 0 ' + (a1 - a0 > 0.5 ? 1 : 0) + ' 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' Z" style="fill:' + col + '"/>';
  };
  return '<svg class="plate" width="' + size + '" height="' + size + '" viewBox="0 0 100 100" role="img" aria-label="Plat: ' + Math.round(c * 100) + ' % hidrats, ' + Math.round(p * 100) + ' % proteïna, ' + Math.round((1 - c - p) * 100) + ' % verdura i fruita"><circle cx="50" cy="50" r="48" style="fill:var(--raised)"/>' +
    arc(0, c, 'var(--carbs)') + arc(c, c + p, 'var(--protein)') + arc(c + p, 1, 'var(--veg)') + '<circle cx="50" cy="50" r="40" fill="none" stroke="var(--bg)" stroke-width="1.5"/></svg>';
}
function plateLegend(dt){
  var pr = PLATE[dt] || PLATE.suau;
  return [['var(--carbs)', 'Hidrats', pr[0]], ['var(--protein)', 'Proteïna', pr[1]], ['var(--veg)', 'Verdura i fruita', 1 - pr[0] - pr[1]]].map(function(x){
    return '<div class="row xs" style="gap:8px"><i class="sw" style="background:' + x[0] + '"></i><span style="flex:1">' + x[1] + '</span><span class="muted num" style="font-size:15px">' + Math.round(x[2] * 20) * 5 + ' %</span></div>';
  }).join('');
}

/* ── Consell científic del dia ── */
var TIPS = [
  { t: 'La força dues vegades per setmana redueix les lesions esportives molt més que estirar.', src: ['strength'], ev: 'alta' },
  { t: 'Prop del 80 % del temps d’entrenament a ritme suau dona més millores que córrer sempre a ritme mitjà.', src: ['polar'], ev: 'moderada' },
  { t: 'Abans d’una sessió intensa, un àpat ric en hidrats 1–4 hores abans t’ajuda a aguantar les últimes sèries.', src: ['nutri', 'carbs'], ev: 'alta' },
  { t: 'La cafeïna funciona a 3–6 mg per kg de pes, uns 60 minuts abans. Prova-la sempre en un entrenament.', src: ['caffeine'], ev: 'alta' },
  { t: 'Dormir poc s’associa a pitjor rendiment i a una recuperació més lenta. Apunta a 7–9 hores.', src: ['sleep'], ev: 'moderada' },
  { t: 'Abans de la cursa, baixa el volum un 41–60 % durant unes dues setmanes i mantén la intensitat.', src: ['taper'], ev: 'alta' },
  { t: 'Una sessió més d’un 10 % més llarga que la més llarga del mes s’associa a més lesions per sobrecàrrega.', src: ['session'], ev: 'moderada' },
  { t: 'Després d’entrenar, hidrats i uns 20–40 g de proteïna en les 1–2 hores següents.', src: ['protein'], ev: 'moderada' }
];
function tipToday(){ var d = parseD(today()); var n = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5); return TIPS[n % TIPS.length]; }

/* ── Dades per als widgets ── */
function weekStats(w){
  var planned = 0, done = 0, kmDone = 0;
  w.days.forEach(function(_, d){ var date = addDays(w.mon, d), s = sessionFor(date), l = Lget(date); if (s && s.type !== 'rest') planned++; if (l.done){ done++; kmDone += Number(l.done.km) || 0; } });
  return { planned: planned, done: done, km: kmDone };
}
function widget(id, size, html){ return '<div class="wgt ' + size + '" data-wid="' + id + '">' + html + '</div>'; }
function wWeekStrip(t){
  var m = monday(t);
  return widget('setmana', 'wide', '<div class="row" style="justify-content:space-between"><span class="label">Aquesta setmana</span><a class="link xs" href="#entrenar" style="min-height:24px">Veure-la ›</a></div><div class="strip">' + [0, 1, 2, 3, 4, 5, 6].map(function(d){
    var date = addDays(m, d), s = sessionFor(date), l = Lget(date), isT = date === t;
    var st = !s || s.type === 'rest' ? 'rest' : (l.done ? 'done' : (l.skipped ? 'skip' : (date < t ? 'miss' : 'plan')));
    var inner = '<span class="sd">' + DIES[d].charAt(0) + DIES[d].charAt(1).toLowerCase() + '</span><span class="sn">' + parseD(date).getDate() + '</span><span class="sdot ' + st + '" aria-hidden="true"></span>';
    var lab = fmtLong(date) + ': ' + (st === 'rest' ? 'descans' : (st === 'done' ? 'feta' : (st === 'skip' ? 'saltada' : (st === 'miss' ? 'pendent' : 'prevista'))));
    return st === 'rest' ? '<span class="sday' + (isT ? ' on' : '') + '" aria-label="' + lab + '">' + inner + '</span>' : '<a class="sday' + (isT ? ' on' : '') + '" href="#sessio/' + date + '" aria-label="' + lab + '">' + inner + '</a>';
  }).join('') + '</div>');
}
function wKm(t){
  var w = weekOf(t); if (!w) return '';
  var st = weekStats(w), pct = w.km ? clamp(st.km / w.km, 0, 1) : 0, C = 188.5;
  return widget('km', 'small', '<span class="label">Km setmana</span><div class="row" style="gap:12px"><div style="position:relative;width:68px;height:68px"><svg width="68" height="68" viewBox="0 0 68 68" style="transform:rotate(-90deg)" aria-hidden="true"><circle cx="34" cy="34" r="30" fill="none" stroke="#23262C" stroke-width="7"/>' +
    (pct > 0 ? '<circle class="v" cx="34" cy="34" r="30" fill="none" stroke-width="7" stroke-linecap="round" style="stroke:var(--brand)" stroke-dasharray="0 ' + C + '" data-d="' + (C * pct).toFixed(1) + ' ' + C + '"/>' : '') +
    '</svg><span class="num" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:20px">' + Math.round(pct * 100) + '%</span></div><div><div class="num" style="font-size:26px;line-height:1">' + fmtNum(r1(st.km)) + '</div><div class="muted xs">de ' + w.km + ' km</div></div></div>');
}
function wSleep7(t){
  var vals = []; for (var i = 6; i >= 0; i--){ var c = Lget(addDays(t, -i)).checkin; vals.push(c ? c.sleepH : null); }
  var av = avg(vals);
  return widget('son7', 'small', '<span class="label">Son · 7 dies</span><div class="row" style="align-items:flex-end;gap:10px"><div class="minibars" aria-hidden="true">' + vals.map(function(v){ return '<i style="height:' + (v ? clamp(v / 10, 0.08, 1) * 100 : 6) + '%;background:' + (v ? (v >= 7 ? 'var(--sleep)' : 'var(--z2)') : 'var(--border)') + '"></i>'; }).join('') + '<b class="eight"></b></div>' +
    '<div><div class="num" style="font-size:26px;line-height:1">' + (av ? fmtNum(r1(av)) : '–') + '<span class="muted" style="font-size:15px"> h</span></div><div class="muted xs">de mitjana</div></div></div>');
}
function wStreak(){
  var n = streakWeeks(), cur = weekOf(today()), st = cur ? weekStats(cur) : { planned: 0, done: 0 };
  return widget('ratxa', 'small', '<span class="label">Constància</span><div class="row" style="gap:10px"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="stroke:var(--strain)"><path d="M12 3c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg>' +
    '<div><div class="num" style="font-size:26px;line-height:1">' + n + '<span class="muted" style="font-size:15px"> ' + (n === 1 ? 'setmana' : 'setmanes') + '</span></div><div class="muted xs">' + (n ? 'seguides complint el pla' : 'Aquesta setmana: ' + st.done + ' de ' + st.planned) + '</div></div></div>');
}
function wTip(){
  var tp = tipToday();
  return widget('consell', 'small', '<span class="label">Consell del dia</span><p class="xs" style="line-height:18px">' + esc(tp.t) + '</p><button type="button" class="link xs" style="min-height:28px" data-act="sources" data-keys="' + tp.src.join(',') + '" data-ev="' + tp.ev + '">Fonts ›</button>');
}
var WIDGETS = [['setmana', 'Tira de la setmana'], ['km', 'Km de la setmana'], ['son7', 'Son dels últims 7 dies'], ['ratxa', 'Constància'], ['consell', 'Consell del dia'], ['menjar', 'Menjar'], ['cicle', 'Cicle'], ['aviat', 'Pròximament']];
function shown(id){ return UI.hidden.indexOf(id) < 0; }

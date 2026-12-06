/* Kalyos · Components: capçal, anells, gràfics, xips, insígnies. */
function topbar(title, back){ return '<div class="top"><a href="#' + (back || prev) + '" class="link" style="font-size:15px;padding:0 8px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>Tornar</a><div class="t">' + title + '</div></div>'; }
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
function showErr(list){ var el = $('#f-err'); if (!el) return; list = list.map(function(x){ return typeof x === 'string' ? x : x.m; }); el.innerHTML = list.map(esc).join('<br>'); el.classList.toggle('hidden', !list.length); if (list.length){ buzz([20, 40, 20]); el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'center' }); } }
function logo(s){ return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" role="img" aria-label="Kalyos"><rect width="64" height="64" rx="14" fill="#0B0D10" stroke="#23262C"/><rect x="12" y="12" width="9" height="40" fill="#F2F4F7"/><polygon points="27,32 35,32 53,52 41,52" fill="#F2F4F7"/><polygon points="27,32 41,12 53,12 35,32" fill="#5A7DF0"/></svg>'; }
function zoneTag(z){ return z ? '<span class="zone ' + (z === 'Z5' ? 'z5' : (z === 'Z4' ? 'z4' : '')) + '" style="background:' + (ZONE_BG[z] || 'var(--z2)') + '">' + z + '</span>' : ''; }
function sIcon(type, size, col){ return '<svg class="sicon" width="' + (size || 20) + '" height="' + (size || 20) + '" viewBox="0 0 24 24" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="stroke:' + (col || 'var(--brand)') + '">' + (ICON[type] || ICON.easy) + '</svg>'; }
function sType(s){ return !s ? 'rest' : (s.cross ? 'cross' : s.type); }
function scale(name, val, left, right){
  return '<div style="display:flex;flex-direction:column;gap:6px"><div class="grid7" style="grid-template-columns:repeat(5,minmax(0,1fr))" data-group="' + name + '">' +
    [1, 2, 3, 4, 5].map(function(v){ return '<button type="button" class="chip big" data-val="' + v + '" aria-pressed="' + (Number(val) === v) + '">' + v + '</button>'; }).join('') +
    '</div><div class="row hint" style="justify-content:space-between"><span>' + left + '</span><span>' + right + '</span></div></div>';
}
function macro(v, l, c){ return '<div style="display:flex;flex-direction:column;gap:6px"><span class="num" style="font-size:30px;line-height:1">' + v + '</span><span class="muted" style="font-size:12px;line-height:16px">' + l + '</span><div style="height:4px;border-radius:2px;background:' + c + '"></div></div>'; }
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
function emptyArt(kind){
  var inner = kind === 'chart'
    ? '<rect x="24" y="58" width="14" height="26" rx="4" style="fill:var(--z2)"/><rect x="46" y="42" width="14" height="42" rx="4" style="fill:var(--z3)"/><rect x="68" y="28" width="14" height="56" rx="4" style="fill:var(--brand)"/><path d="M20 90h72" stroke="#3A3F47" stroke-width="3" stroke-linecap="round"/>'
    : '<circle cx="56" cy="52" r="30" fill="none" stroke="#23262C" stroke-width="8"/><circle cx="56" cy="52" r="30" fill="none" stroke-width="8" stroke-linecap="round" stroke-dasharray="90 200" transform="rotate(-90 56 52)" style="stroke:var(--brand)"/><circle cx="56" cy="52" r="4" style="fill:var(--brand)"/>';
  return '<svg width="112" height="100" viewBox="0 0 112 100" aria-hidden="true">' + inner + '</svg>';
}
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
function faceSvg(i, size){
  var mouth = ['M8 17c2-3 6-3 8 0', 'M8 16.5c2-1.5 6-1.5 8 0', 'M8 16h8', 'M8 15c2 1.5 6 1.5 8 0', 'M7.5 14c2 3.5 7 3.5 9 0'][i - 1];
  var col = ['#D9925A', '#D4A95E', '#9AA0A9', '#6FBFA9', '#4DB6A6'][i - 1];
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" style="stroke:' + col + '"><circle cx="12" cy="12" r="10"/><circle cx="9" cy="10" r=".6" style="fill:' + col + '"/><circle cx="15" cy="10" r=".6" style="fill:' + col + '"/><path d="' + mouth + '"/></svg>';
}
function medalSvg(ok){ return '<svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true"><path d="M14 4l6 12M30 4l-6 12" stroke-width="4" stroke-linecap="round" style="stroke:' + (ok ? 'var(--brand)' : 'var(--border-strong)') + '"/><circle cx="22" cy="27" r="12" style="fill:' + (ok ? 'var(--carbs)' : 'var(--raised)') + ';stroke:' + (ok ? '#C9A85E' : 'var(--border-strong)') + '" stroke-width="2"/>' + (ok ? '<path d="M17 27.5l3.5 3.5 6.5-7" fill="none" stroke="#5A4A2A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' : '<path d="M19 26v-2a3 3 0 0 1 6 0v2M18 26h8v6h-8z" fill="none" stroke="#5A5F67" stroke-width="1.8" stroke-linejoin="round"/>') + '</svg>'; }
function heatColor(v){ if (v == null) return 'var(--raised)'; return v >= 75 ? 'var(--recovery)' : (v >= 60 ? 'color-mix(in srgb, var(--recovery) 65%, #15171B)' : (v >= 45 ? 'var(--brand)' : 'var(--strain)')); }
function statBars(c, y, t){
  var rows = [['Recuperació', recScore(c), 'var(--recovery)', y ? recScore(y) : null], ['Son', sleepScore(c), 'var(--sleep)', y ? sleepScore(y) : null], ['Esforç', effortScore(t), 'var(--strain)', null]];
  return '<div class="card sbars">' + rows.map(function(r){
    var tr = r[1] != null && r[3] != null ? r[1] - r[3] : null;
    return '<div class="sbar"><span class="sl">' + r[0] + '</span><span class="track"><i style="width:' + (r[1] || 0) + '%;background:' + r[2] + '"></i></span><span class="num sv">' + (r[1] == null ? '–' : r[1]) + '</span><span class="st2">' + (tr == null || tr === 0 ? '' : (tr > 0 ? '<span style="color:var(--up)">↑' + tr + '</span>' : '<span style="color:var(--down)">↓' + Math.abs(tr) + '</span>')) + '</span></div>';
  }).join('') + '</div>';
}
function volumeChart(plan, sel, ci){
  var mx = Math.max.apply(null, plan.weeks.map(function(w){ return w.km; }).concat([10]));
  return '<div class="vchart" role="group" aria-label="Quilòmetres previstos per setmana">' + plan.weeks.map(function(w){
    return '<button type="button" class="vb' + (w.i === sel ? ' sel' : '') + (w.i === ci ? ' now' : '') + '" data-act="selWeek" data-v="' + w.i + '" aria-label="Setmana ' + (w.i + 1) + ', ' + w.phase + ', ' + w.km + ' km"><i style="height:' + Math.max(6, w.km / mx * 100) + '%;background:' + PHASE_COLOR[w.phase] + '"></i></button>';
  }).join('') + '</div><div class="row xs muted" style="gap:12px;flex-wrap:wrap">' + ['Base', 'Construcció', 'Específic', 'Posada a punt'].map(function(ph){ return '<span class="row" style="gap:6px"><i class="sw" style="background:' + PHASE_COLOR[ph] + '"></i>' + ph + '</span>'; }).join('') + '</div>';
}
function monthCal(off){
  var t = today(), base = parseD(t); base.setDate(1); base.setMonth(base.getMonth() + off);
  var first = isoOf(base), mStart = monday(first), y = base.getFullYear(), mo = base.getMonth();
  var cells = '';
  for (var i = 0; i < 42; i++){
    var d = addDays(mStart, i), dd = parseD(d); if (i >= 35 && dd.getMonth() !== mo) break;
    var s = sessionFor(d), l = Lget(d), inM = dd.getMonth() === mo;
    var col = !s || s.type === 'rest' ? '' : (s.type === 'quality' ? 'var(--brand)' : (s.type === 'long' ? 'var(--z3)' : (s.type === 'race' ? 'var(--cycle)' : 'var(--z2)')));
    var inner = '<span>' + dd.getDate() + '</span>' + (col ? '<i style="background:' + (l.done ? 'var(--up)' : col) + '"></i>' : '');
    cells += col ? '<a class="mc' + (inM ? '' : ' out') + (d === t ? ' on' : '') + '" href="#sessio/' + d + '" aria-label="' + fmtLong(d) + ': ' + esc(s.title) + (l.done ? ', feta' : '') + '">' + inner + '</a>' : '<span class="mc' + (inM ? '' : ' out') + (d === t ? ' on' : '') + '">' + inner + '</span>';
  }
  var MN = ['Gener', 'Febrer', 'Març', 'Abril', 'Maig', 'Juny', 'Juliol', 'Agost', 'Setembre', 'Octubre', 'Novembre', 'Desembre'];
  return '<div class="card"><div class="row" style="justify-content:space-between"><button type="button" class="link" data-act="calMove" data-v="-1" aria-label="Mes anterior">‹</button><h3>' + MN[mo] + ' de ' + y + '</h3><button type="button" class="link" data-act="calMove" data-v="1" aria-label="Mes següent">›</button></div>' +
    '<div class="mgrid">' + DIES.map(function(x){ return '<span class="mh">' + x.charAt(0) + x.charAt(1).toLowerCase() + '</span>'; }).join('') + cells + '</div>' +
    '<div class="row xs muted" style="gap:12px;flex-wrap:wrap"><span class="row" style="gap:6px"><i class="sw" style="background:var(--z2)"></i>Suau</span><span class="row" style="gap:6px"><i class="sw" style="background:var(--brand)"></i>Qualitat</span><span class="row" style="gap:6px"><i class="sw" style="background:var(--z3)"></i>Tirada llarga</span><span class="row" style="gap:6px"><i class="sw" style="background:var(--up)"></i>Feta</span></div></div>';
}
function bodyMap(sel){
  return '<svg viewBox="0 0 100 200" width="160" height="300" class="bodymap" role="group" aria-label="Toca on et fa mal">' +
    '<g style="fill:var(--raised)"><circle cx="50" cy="18" r="11"/><rect x="34" y="32" width="32" height="52" rx="12"/><rect x="22" y="36" width="10" height="44" rx="5"/><rect x="68" y="36" width="10" height="44" rx="5"/><rect x="35" y="80" width="13" height="104" rx="6"/><rect x="52" y="80" width="13" height="104" rx="6"/><rect x="30" y="182" width="18" height="9" rx="4"/><rect x="52" y="182" width="18" height="9" rx="4"/></g>' +
    ZONES.map(function(z){ var on = sel === z[0]; return z[1].map(function(pt){ return '<circle class="bz' + (on ? ' on' : '') + '" cx="' + pt[0] + '" cy="' + pt[1] + '" r="8" data-act="bzone" data-v="' + z[0] + '" role="button" tabindex="0" aria-label="' + z[0] + '"/>'; }).join(''); }).join('') + '</svg>';
}
function z2Series(){ var out = []; for (var i = 41; i >= 0; i--){ var d = addDays(today(), -i), l = Lget(d).done, s = sessionFor(d); if (l && s && s.type === 'easy' && !s.cross && l.km && l.min) out.push([d, l.min * 60 / l.km]); } return out; }
function z2Chart(){
  var v = z2Series(); if (v.length < 2) return '<p class="small muted">Registra uns quants rodatges suaus amb km i minuts per veure com baixa el ritme.</p>';
  var W = 320, H = 110, mn = Math.min.apply(null, v.map(function(x){ return x[1]; })) - 10, mx = Math.max.apply(null, v.map(function(x){ return x[1]; })) + 10;
  var pts = v.map(function(x, i){ return [(i / (v.length - 1)) * (W - 20) + 10, 10 + (x[1] - mn) / (mx - mn) * (H - 20)]; });
  var first = v[0][1], last = v[v.length - 1][1], diff = Math.round(first - last);
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" height="' + H + '" aria-label="Ritme dels rodatges suaus"><polyline fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="stroke:var(--recovery)" points="' + pts.map(function(p){ return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '"/>' + pts.map(function(p){ return '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3.5" style="fill:var(--recovery)"/>'; }).join('') + '</svg>' +
    '<p class="small">' + (diff > 0 ? 'Corres els rodatges suaus ' + diff + ' s/km més ràpid que fa 6 setmanes amb el mateix esforç.' : 'El ritme suau es manté estable: és normal, la millora sol arribar al cap d’unes setmanes.') + '</p>';
}
function compareBlock(){
  var t = today(), agg = function(a, b){ var km = 0, n = 0, r = []; for (var d = a; d <= b; d = addDays(d, 1)){ var l = Lget(d); if (l.done){ n++; km += Number(l.done.km) || 0; } var x = recScore(l.checkin); if (x != null) r.push(x); } return { km: km, n: n, r: avg(r) }; };
  var now = agg(addDays(t, -27), t), mo = agg(addDays(t, -55), addDays(t, -28)), st = S.plan.from ? agg(S.plan.from, addDays(S.plan.from, 27)) : null;
  var cell = function(lab, x){ return '<div style="display:flex;flex-direction:column;gap:2px"><span class="xs muted">' + lab + '</span><span class="num" style="font-size:24px">' + Math.round(x.km) + ' km</span><span class="xs muted">' + x.n + ' sessions · rec. ' + (x.r == null ? '–' : Math.round(x.r)) + '</span></div>'; };
  return '<div class="card"><span class="label">Comparació (períodes de 4 setmanes)</span><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px">' + cell('Ara', now) + cell('Fa un mes', mo) + (st ? cell('Inici del pla', st) : '') + '</div></div>';
}
function scoreColor(v){ return v >= 70 ? 'var(--recovery)' : (v >= 45 ? 'var(--brand)' : 'var(--strain)'); }
function raceInline(r){ return r === '21K' ? 'mitja marató' : (r === '42K' ? 'marató' : RACE_LABEL[r]); }
function greeting(){ var h = new Date().getHours(); return h < 6 ? 'Bona nit' : (h < 13 ? 'Bon dia' : (h < 20 ? 'Bona tarda' : 'Bona nit')); }
function medalBig(){ return '<svg width="120" height="140" viewBox="0 0 44 52" aria-hidden="true" class="medal-big"><path d="M14 2l6 14M30 2l-6 14" stroke-width="4" stroke-linecap="round" style="stroke:var(--brand)"/><circle cx="22" cy="32" r="16" style="fill:var(--carbs);stroke:#C9A85E" stroke-width="2"/><path d="M15 32.5l5 5 9-10" fill="none" stroke="#5A4A2A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }

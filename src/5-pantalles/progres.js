/* Kalyos · Pantalla: progres. */
function vProgres(){
  var t = today(), N = prange === '7' ? 7 : (prange === '30' ? 30 : Math.max(7, daysBetween(S.plan.from, t) + 1));
  var sumN = function(fn, from, n){ var a = []; for (var i = 0; i < n; i++) a.push(fn(addDays(from, -i))); return a; };
  var kmF = function(d){ var l = Lget(d).done; return l ? Number(l.km) || 0 : 0; };
  var recF = function(d){ return recScore(Lget(d).checkin); };
  var slF = function(d){ var c = Lget(d).checkin; return c ? c.sleepH : null; };
  var kmNow = sumN(kmF, t, N).reduce(function(a, b){ return a + b; }, 0), kmPrev = prange === 'pla' ? null : sumN(kmF, addDays(t, -N), N).reduce(function(a, b){ return a + b; }, 0);
  var recNow = avg(sumN(recF, t, N)), recPrev = prange === 'pla' ? null : avg(sumN(recF, addDays(t, -N), N));
  var slNow = avg(sumN(slF, t, N)), slPrev = prange === 'pla' ? null : avg(sumN(slF, addDays(t, -N), N));
  var weeks = [], m0 = monday(t), nW = prange === 'pla' ? Math.min(30, Math.max(1, (weekOf(t) ? weekOf(t).i + 1 : 1))) : 8;
  for (var i = nW - 1; i >= 0; i--){ var mon = addDays(m0, -7 * i), k = 0, rr = []; for (var d = 0; d < 7; d++){ k += kmF(addDays(mon, d)); rr.push(recF(addDays(mon, d))); } weeks.push({ mon: mon, km: k, rec: avg(rr) }); }
  var mx = Math.max.apply(null, weeks.map(function(x){ return x.km; }).concat([10]));
  var hasData = weeks.some(function(x){ return x.km > 0; }) || recNow != null;
  function delta(a, b, unit, dec){ if (a == null || b == null) return '<span class="muted">–</span>'; var x = dec ? r1(a - b) : Math.round(a - b); return '<span style="color:' + (x === 0 ? 'var(--muted)' : (x > 0 ? 'var(--up)' : 'var(--down)')) + '">' + (x >= 0 ? '↑ ' : '↓ ') + fmtNum(Math.abs(x)) + unit + '</span>'; }
  var W = 340, H = 150, bw = W / weeks.length;
  var bars = weeks.map(function(x, i){ var bh = x.km / mx * (H - 20); return '<rect class="cbar" x="' + (i * bw + bw * 0.18).toFixed(1) + '" y="' + (H - bh).toFixed(1) + '" width="' + (bw * 0.64).toFixed(1) + '" height="' + Math.max(1.5, bh).toFixed(1) + '" rx="3" style="fill:' + (i === weeks.length - 1 ? 'var(--brand)' : 'var(--z2)') + '"/>'; }).join('');
  var pts = weeks.map(function(x, i){ return x.rec == null ? null : [(i * bw + bw / 2).toFixed(1), (H - x.rec / 100 * (H - 20)).toFixed(1)]; }).filter(Boolean);
  var line = pts.length > 1 ? '<polyline points="' + pts.map(function(q){ return q.join(','); }).join(' ') + '" fill="none" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" style="stroke:var(--recovery)"/>' + pts.map(function(q){ return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="3.5" style="fill:var(--recovery)"/>'; }).join('') : '';
  var hits = weeks.map(function(x, i){ return '<button type="button" class="hit" style="left:' + (i / weeks.length * 100) + '%;width:' + (100 / weeks.length) + '%" data-act="tip" data-v="Setmana del ' + fmtDay(x.mon) + ': ' + fmtNum(r1(x.km)) + ' km' + (x.rec != null ? ' · recuperació ' + Math.round(x.rec) : '') + '" aria-label="Setmana del ' + fmtDay(x.mon) + ': ' + fmtNum(r1(x.km)) + ' km"></button>'; }).join('');
  var heat = '', hm = addDays(m0, -49);
  for (var hw = 0; hw < 8; hw++) for (var hd = 0; hd < 7; hd++){ var dd = addDays(hm, hw * 7 + hd), rv = dd > t ? null : recF(dd); heat += '<button type="button" class="hc" style="background:' + (dd > t ? 'transparent' : heatColor(rv)) + '" data-act="tip" data-v="' + fmtLong(dd) + (rv != null ? ': recuperació ' + rv : ': sense check-in') + '" aria-label="' + fmtLong(dd) + '"' + (dd > t ? ' disabled' : '') + '></button>'; }
  var year = '', ys = addDays(m0, -51 * 7);
  for (var yw = 0; yw < 52; yw++) for (var yd = 0; yd < 7; yd++){ var dy = addDays(ys, yw * 7 + yd), kv = dy > t ? -1 : kmF(dy); year += '<i style="background:' + (kv < 0 ? 'transparent' : (kv === 0 ? 'var(--raised)' : (kv < 6 ? 'var(--z2)' : (kv < 12 ? 'var(--z3)' : 'var(--brand)')))) + '"></i>'; }
  var ld = weeklyLoad(t);
  var med = medalsList();
  var h = '<div class="scroll">' +
    '<div style="display:flex;flex-direction:column;gap:4px"><span class="muted small">' + (S.profile.race === '21K' || S.profile.race === '42K' ? (noRace(S.profile) ? 'Objectiu: ' + esc(goalName(S.profile)) : 'Cap a la ' + raceInline(S.profile.race) + ' del ' + fmtDay(S.profile.raceDate)) : 'Cap al ' + raceInline(S.profile.race) + ' del ' + fmtDay(S.profile.raceDate)) + '</span><h1>Progrés</h1></div>' + progresExtra();
  if (!hasData) h += '<div class="card" style="align-items:center;text-align:center">' + emptyArt('chart') + '<h3>Encara no hi ha dades</h3><p class="small muted">Fes el check-in del matí i registra les sessions: aquí veuràs com evolucionen els quilòmetres, la recuperació i el son.</p><a class="btn sm" href="#checkin" style="max-width:260px">Fer el check-in</a></div>';
  h += '<div class="seg" role="group" aria-label="Període"><button type="button" data-act="prange" data-v="7" aria-pressed="' + (prange === '7') + '">7 dies</button><button type="button" data-act="prange" data-v="30" aria-pressed="' + (prange === '30') + '">30 dies</button><button type="button" data-act="prange" data-v="pla" aria-pressed="' + (prange === 'pla') + '">Tot el pla</button></div>' +
    '<div class="grid2" style="grid-template-columns:repeat(3,minmax(0,1fr))">' +
      '<div class="card" style="gap:4px;padding:14px"><span class="label">Km</span><span class="num" style="font-size:28px;line-height:1">' + Math.round(kmNow) + '</span><span class="num xs">' + delta(kmNow, kmPrev, '', false) + '</span></div>' +
      '<div class="card" style="gap:4px;padding:14px"><span class="label">Recuperació</span><span class="num" style="font-size:28px;line-height:1;color:var(--recovery)">' + (recNow == null ? '–' : Math.round(recNow)) + '</span><span class="num xs">' + delta(recNow, recPrev, '', false) + '</span></div>' +
      '<div class="card" style="gap:4px;padding:14px"><span class="label">Son</span><span class="num" style="font-size:28px;line-height:1;color:var(--sleep)">' + (slNow == null ? '–' : fmtNum(r1(slNow))) + '</span><span class="num xs">' + delta(slNow, slPrev, ' h', true) + '</span></div>' +
    '</div>' +
    '<div class="card"><div class="row" style="justify-content:space-between"><span class="label">Km i recuperació per setmana</span></div>' +
      '<div class="row xs muted" style="gap:14px"><span class="row" style="gap:6px"><i class="sw" style="background:var(--z2)"></i>Km</span><span class="row" style="gap:6px"><i class="sw" style="background:var(--recovery);height:3px"></i>Recuperació</span></div>' +
      '<div class="cchart"><svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true">' + bars + line + '</svg>' + hits + '</div>' +
      '<p class="xs tipline" id="tipline">' + (tipText || 'Toca una setmana per veure’n el detall.') + '</p></div>' +
    '<div class="card"><span class="label">Recuperació de cada dia · 8 setmanes</span><div class="heat">' + heat + '</div>' +
      '<div class="row xs muted" style="gap:12px;flex-wrap:wrap"><span class="row" style="gap:6px"><i class="sw" style="background:var(--recovery)"></i>Alta</span><span class="row" style="gap:6px"><i class="sw" style="background:var(--brand)"></i>Mitjana</span><span class="row" style="gap:6px"><i class="sw" style="background:var(--strain)"></i>Baixa</span></div></div>' +
    '<div class="card"><span class="label">El teu any corrent</span><div class="year" role="img" aria-label="Dies amb entrenament de les últimes 52 setmanes">' + year + '</div><div class="row xs muted" style="justify-content:space-between"><span>Fa un any</span><span>Avui</span></div></div>' +
    loadCard(ld) +
    '<div class="card"><div class="row" style="justify-content:space-between"><span class="label">Fites</span><span class="muted xs">' + med.filter(function(x){ return x.ok; }).length + ' de ' + med.length + '</span></div><div class="medals">' + med.map(function(x){ return '<div class="medal' + (x.ok ? ' ok' : '') + '">' + medalSvg(x.ok) + '<span class="xs" style="font-weight:600">' + x.t + '</span><span class="xs muted">' + (x.ok ? 'Aconseguida' : x.d) + '</span></div>'; }).join('') + '</div></div>' +
    '<button type="button" class="btn secondary" data-act="share">Compartir el progrés</button></div>';
  return h;
}
/* Càrrega de cada setmana amb el mètode sRPE (Foster et al., 2001): minuts × esforç percebut (0–10)
   de cada sessió. Es compara la setmana actual (últims 7 dies) amb els 7 dies anteriors i es mostren
   les últimes 8 setmanes. No es fa servir el quocient agut:crònic (ACWR) ni cap llindar de «risc»:
   no hi ha un valor validat que separi una càrrega segura d'una de perillosa. */
function weeklyLoad(t){
  var w = [];
  for (var i = 7; i >= 0; i--){ var s = 0, n = 0; for (var d = 0; d < 7; d++){ var x = srpe(addDays(t, -(i * 7 + d))); if (x){ s += x; n++; } } w.push({ end: addDays(t, -i * 7), load: s, n: n }); }
  var now = w[7].load, prev = w[6].load;
  return { weeks: w, now: now, prev: prev, change: prev ? (now - prev) / prev : null, any: w.some(function(x){ return x.n > 0; }) };
}
function loadCard(ld){
  if (!ld.any) return '<div class="card"><span class="label">Càrrega setmanal</span><p class="muted small">Registra les sessions amb els minuts i l’esforç percebut (0–10) per veure-la.</p></div>';
  var mx = Math.max.apply(null, ld.weeks.map(function(x){ return x.load; }).concat([1]));
  var ch = ld.change, big = ch != null && ch > 0.3;
  return '<div class="card"><span class="label">Càrrega setmanal · minuts × esforç</span>' +
    '<div class="row" style="align-items:baseline;gap:8px"><span class="num" style="font-size:34px;line-height:1;white-space:nowrap">' + Math.round(ld.now) + '</span><span class="muted small">últims 7 dies' + (ch == null ? '' : ' · ' + (ch >= 0 ? '+' : '−') + Math.abs(Math.round(ch * 100)) + ' % respecte als 7 anteriors') + '</span></div>' +
    '<div class="bars" style="height:70px" role="img" aria-label="Càrrega de les últimes 8 setmanes">' + ld.weeks.map(function(x, i){ return '<div><div class="b' + (i === 7 ? ' now' : '') + '" style="height:' + Math.max(2, x.load / mx * 100) + '%;background:' + (i === 7 ? 'var(--strain)' : 'var(--z2)') + '"></div></div>'; }).join('') + '</div>' +
    '<p class="muted xs">' + (big ? 'Aquesta setmana has pujat força la càrrega. Vigila les molèsties i dorm bé.' : (ch != null && ch < -0.4 ? 'Setmana més suau. Si és una descàrrega, perfecte.' : 'Una càrrega regular, sense salts grans, és el que convé.')) + ' És una guia: no hi ha cap llindar de risc demostrat.</p>' +
    '<button type="button" class="link" data-act="sources" data-keys="srpe,session" data-ev="moderada">Com es calcula ›</button></div>';
}
/* Predicció, repte del mes, comparativa i eines (van just després de la capçalera). */
function progresExtra(){
  var pred = prediction(), ch = challenge();
  return '<div class="card"><div class="row" style="justify-content:space-between"><span class="label">Predicció · ' + RACE_LABEL[S.profile.race] + '</span></div>' +
    (pred ? '<span class="num" style="font-size:44px;line-height:1">' + fmtTime(pred.sec) + '</span><span class="xs muted">Confiança ' + pred.conf + ' · ' + (pred.src === 'cursa' ? 'amb la teva cursa o test del ' : (pred.src === 'vc' ? 'amb el teu test de velocitat crítica del ' : 'amb la teva millor sessió del ')) + fmtDay(pred.date).toLowerCase() + '</span>' : '<p class="small muted">Afegeix una cursa recent o fes un test, o registra sessions amb el temps, i calcularem el temps probable.</p>') +
    '<button type="button" class="link" data-act="testSheet">' + (S.profile.testTime ? 'Actualitzar el test' : 'Fer un test de nivell') + ' ›</button></div>' +
    '<div class="card"><span class="label">Repte del mes</span><span style="font-weight:600">' + esc(ch.t) + '</span><div class="progress"><i style="width:' + (ch.done / ch.goal * 100) + '%"></i></div><span class="xs muted">' + ch.done + ' de ' + ch.goal + '</span></div>' +
    compareBlock() + '<div class="card"><span class="label">Ritme dels rodatges suaus</span>' + z2Chart() + '</div>' +
    '<div class="grid2"><a class="card tap tool" href="#informe">' + sIcon('long', 22, 'var(--brand)') + '<span style="font-weight:600">Informe</span><span class="xs muted">Per a l’entrenador o dietista</span></a><a class="card tap tool" href="#diari">' + sIcon('rest', 22, 'var(--sleep)') + '<span style="font-weight:600">Diari</span><span class="xs muted">Les teves notes</span></a></div>';
}
function medalsList(){
  var tot = 0, n = 0, ck = 0, lng = 0, full = 0, early = 0;
  Object.keys(S.logs || {}).forEach(function(d){ var l = S.logs[d]; if (l.done){ n++; tot += Number(l.done.km) || 0; lng = Math.max(lng, Number(l.done.km) || 0); } if (l.checkin){ ck++; if (l.checkin.wake && hmin(l.checkin.wake) <= 390) early++; } if (l.meals) MEALS.forEach(function(m){ var e = mealEval(l.meals[m[0]]); if (e && e[0] === 'Plat complet!') full++; }); });
  var stk = streakWeeks(), ch = challenge(), p = S.profile;
  return [
    { t: 'Primera sessió', ok: n >= 1, d: 'Registra la primera sessió' },
    { t: '10 check-ins', ok: ck >= 10, d: Math.min(ck, 10) + ' de 10' },
    { t: '30 check-ins', ok: ck >= 30, d: Math.min(ck, 30) + ' de 30' },
    { t: '4 setmanes seguides', ok: stk >= 4, d: stk + ' de 4' },
    { t: '8 setmanes seguides', ok: stk >= 8, d: stk + ' de 8' },
    { t: '100 km', ok: tot >= 100, d: Math.round(tot) + ' de 100 km' },
    { t: '250 km', ok: tot >= 250, d: Math.round(tot) + ' de 250 km' },
    { t: 'Tirada de 15 km', ok: lng >= 15, d: 'La més llarga: ' + fmtNum(r1(lng)) + ' km' },
    { t: '21 km en un dia', ok: lng >= 21, d: 'La distància de la mitja' },
    { t: '20 plats complets', ok: full >= 20, d: Math.min(full, 20) + ' de 20' },
    { t: 'Matiner', ok: early >= 5, d: 'Llevar-se abans de les 6:30 cinc dies' },
    { t: 'Repte del mes', ok: ch.done >= ch.goal, d: ch.done + ' de ' + ch.goal },
    { t: 'Cursa acabada', ok: !!p.raceResult, d: 'Registra el resultat de la cursa' }
  ];
}

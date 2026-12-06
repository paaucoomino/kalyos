/* Kalyos · Versió 4.2 · ritmes ajustats, sessió del dia, força, propostes, avisos i widgets. */
/* ════════════ Versió 4.2 · les 150 respostes ════════════ */

SRC.ioc = { t: 'IOC consensus statement: dietary supplements and the high-performance athlete.', c: 'Maughan RJ, Burke LM, Dvorak J, et al. Br J Sports Med. 2018;52(7):439-55.', u: 'https://pubmed.ncbi.nlm.nih.gov/29540367/' };
SRC.wloss = { t: 'Effect of two different weight-loss rates on body composition and strength and power-related performance in elite athletes.', c: 'Garthe I, Raastad T, Refsnes PE, Koivisto A, Sundgot-Borgen J. Int J Sport Nutr Exerc Metab. 2011;21(2):97-104.', u: 'https://journals.humankinetics.com/view/journals/ijsnem/21/2/article-p97.xml' };
var REVIEWED = '20 de novembre de 2026';

/* ── Icones per tipus de sessió ── */
var ICON = {
  quality: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
  long: '<path d="M4 19c4 0 4-6 8-6s4 6 8 6"/><circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/>',
  easy: '<path d="M3 15c3-3 6-3 9 0s6 3 9 0"/><path d="M3 9c3-3 6-3 9 0s6 3 9 0"/>',
  race: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  rest: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  strength: '<path d="M6 7v10M18 7v10M3 9v6M21 9v6M6 12h12"/>',
  cross: '<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9l2 8"/>'
};
function sIcon(type, size, col){ return '<svg class="sicon" width="' + (size || 20) + '" height="' + (size || 20) + '" viewBox="0 0 24 24" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="stroke:' + (col || 'var(--brand)') + '">' + (ICON[type] || ICON.easy) + '</svg>'; }
function sType(s){ return !s ? 'rest' : (s.cross ? 'cross' : s.type); }
var REASON = { quality: 'Millora la velocitat', long: 'Construeix resistència', easy: 'Base aeròbica amb poc desgast', race: 'El dia que has preparat', cross: 'Treball aeròbic sense impacte' };

/* ── Vibració segons l'acció ── */
function buzzOk(){ buzz([15, 40, 25]); } function buzzWarn(){ buzz([40, 60, 40]); }

/* ── Ritmes amb l'ajust acceptat de l'usuari ── */
function paces(p){
  var lvl = Math.max(0, LEVELS.indexOf(p.level));
  var D = DIST[p.race], g = parseTime(p.goal) || DEFAULT_GOAL[p.race][lvl];
  if (p.testTime && p.testDist){ g = p.testTime * Math.pow(D / p.testDist, 1.06); }
  var pace = function(d){ return g * Math.pow(d / D, 1.06) / d; };
  var adj = Number(p.paceAdj) || 0;
  var p5 = pace(5) - adj, p10 = pace(10) - adj, pH = pace(21.0975) - adj, pM = pace(42.195) - adj;
  return { goal: g - adj * D, rp: g / D - adj, int: p5, thr: (p10 + pH) / 2, mp: pM, easyLo: pM + 40, easyHi: pM + 80, easy: pM + 60, estimated: !parseTime(p.goal) && !p.testTime };
}

/* ── Sessió del dia amb vacances, malaltia, creuat, recuperació post-cursa ── */
function sessionFor(date){
  var p = S.profile, P = S.plan.paces;
  if (p.vacation && date >= p.vacation.from && date <= p.vacation.to) return { type: 'rest', title: 'Vacances', km: 0, min: 0, blocks: [], why: 'Pla en pausa. Moure’t una mica és bo, però sense pla ni culpa.', src: ['polar'], ev: 'moderada', paused: true };
  if (p.illness){
    var di = daysBetween(p.illness, date);
    if (di >= 0 && di < 3) return { type: 'rest', title: 'Recuperació de la malaltia', km: 0, min: 0, blocks: [], why: 'Després d’estar malalt, primer descans. Torna a córrer quan no tinguis febre ni malestar general.', src: ['sleep'], ev: 'baixa', ill: true };
  }
  if (date > p.raceDate && daysBetween(p.raceDate, date) <= 7){
    var k = daysBetween(p.raceDate, date);
    if (k === 2 || k === 4 || k === 7){ var e = easyRun(Math.max(3, Math.round(DIST[p.race] > 20 ? 6 : 5)), P, false); e.title = 'Rodatge de recuperació'; e.why = 'La setmana després de la cursa és per recuperar: poc volum i molt suau.'; e.src = ['taper']; return e; }
    return { type: 'rest', title: 'Recuperació post-cursa', km: 0, min: 0, blocks: [], why: 'Descans actiu: caminar i dormir bé.', src: ['taper'], ev: 'moderada' };
  }
  var w = weekOf(date); if (!w) return null;
  var s = w.days[dow(date)], lg = Lget(date), adj = lg.adjust;
  if (!s) return { type: 'rest', title: 'Descans', km: 0, min: 0, blocks: [], why: 'El descans és quan el cos s’adapta a l’entrenament. Pots caminar o fer mobilitat suau.', src: ['polar'], ev: 'moderada' };
  s = JSON.parse(JSON.stringify(s));
  if (p.illness){ var dj = daysBetween(p.illness, date); if (dj >= 3 && dj < 7 && s.type !== 'easy'){ var es = easyRun(Math.max(3, Math.round(s.km * 0.6)), P, false); es.title = 'Rodatge suau (tornada progressiva)'; es.adjusted = true; es.why = 'Tornes després d’estar malalt: uns dies només suau abans de recuperar la intensitat.'; return es; } }
  if (adj === 'rest') return { type: 'rest', title: 'Descans (ajustat)', km: 0, min: 0, blocks: [], adjusted: true, why: 'Avui toca descansar. Si el dolor dura més de 3 dies o empitjora, consulta un fisioterapeuta o un metge.', src: ['strength'], ev: 'moderada' };
  if (adj === 'easy' && s.type !== 'easy'){ var e2 = easyRun(Math.max(3, Math.round(s.km * 0.6)), P, false); e2.title = 'Rodatge suau (ajustat)'; e2.adjusted = true; e2.why = 'Avui no estaves en plena forma, així que hem canviat la sessió per un rodatge suau.'; return e2; }
  if (adj === 'cross'){ var mm = Math.round((s.min || 40) * 1.2); return { type: 'easy', cross: true, title: 'Bici o natació suau', km: 0, min: mm, zone: 'Z2', blocks: [{ n: 'Bici o natació', d: mm + ' min', z: 'Z2', pace: 'Has de poder parlar' }], why: 'Substituir un rodatge suau per un esport sense impacte manté el treball aeròbic i descansa les cames.', src: ['polar'], ev: 'baixa', adjusted: true }; }
  if (adj === 'reduce'){ s.adjusted = true; s.note = 'Fes una sèrie o un bloc menys del previst.'; s.km = Math.max(3, Math.round(s.km * 0.85)); }
  return s;
}

/* ── Força en 3 nivells ── */
var STRENGTH_LV = [
  [['Esquat', '3 × 10'], ['Pont de glutis', '3 × 12'], ['Elevacions de bessons', '3 × 15'], ['Estocades enrere', '2 × 8 per cama'], ['Planxa frontal', '3 × 30 s']],
  [['Esquat búlgar', '3 × 8 per cama'], ['Pont de glutis amb una cama', '3 × 10 per cama'], ['Bessons amb una cama', '3 × 12 per cama'], ['Pujades a banc', '3 × 8 per cama'], ['Planxa lateral', '3 × 30 s per costat']],
  [['Esquat amb pes', '4 × 6'], ['Pes mort romanès', '3 × 8'], ['Bessons amb pes', '3 × 10 per cama'], ['Salts a la caixa', '3 × 5'], ['Planxa amb elevació de cama', '3 × 40 s']]
];
function strengthLevel(date){ var w = weekOf(date); return !w ? 0 : (w.i < 4 ? 0 : (w.i < 8 ? 1 : 2)); }

/* ── Recuperació amb estrès ── */
function recScore(c){
  if (!c || c.fatigue == null) return null;
  var parts = [(5 - c.fatigue) / 4, (5 - c.soreness) / 4, (c.mood - 1) / 4, (c.sleepQ - 1) / 4];
  if (c.stress) parts.push((5 - c.stress) / 4);
  var v = parts.reduce(function(a, b){ return a + b; }, 0) / parts.length * 100 - (c.pain || 0) * 12;
  return Math.round(clamp(v, 0, 100));
}

/* ── Constància amb un comodí ── */
function streakWeeks(){
  var cur = weekOf(today()); if (!cur) return 0;
  var n = 0, joker = 1;
  for (var i = cur.i - 1; i >= 0; i--){ var st = weekStats(S.plan.weeks[i]); if (st.planned && st.done >= Math.ceil(st.planned * 0.75)) n++; else if (joker){ joker--; } else break; }
  return n;
}

/* ── Propostes del pla segons l'esforç registrat ── */
var EXP_RPE = { easy: 3, long: 5, quality: 7 };
function proposal(){
  var t = today(), p = S.profile, wk = monday(t), rs = [];
  for (var i = 1; i <= 14 && rs.length < 3; i++){ var d = addDays(t, -i), l = Lget(d).done, s = sessionFor(d); if (l && s && EXP_RPE[s.type]) rs.push(l.rpe - EXP_RPE[s.type]); }
  if (rs.length < 3 || (p.propDone || {})[wk]) return null;
  var m = avg(rs);
  if (m <= -2) return { kind: 'faster', t: 'Les últimes sessions t’han costat poc', d: 'Et proposem accelerar els ritmes 3 s/km. Si no et convenç, ho deixem com està.' };
  if (m >= 2) return { kind: 'lighter', t: 'Les últimes sessions t’han costat molt', d: 'Et proposem rebaixar un 15 % el volum de la setmana que ve perquè el cos assimili el treball.' };
  return null;
}

/* ── Notificacions dins l'app ── */
function notifications(){
  var t = today(), p = S.profile, n = [], c = Lget(t).checkin, h = new Date().getHours();
  var rt = hmin(p.reminderTime || '08:00');
  if (!c && (h * 60 + new Date().getMinutes()) >= rt) n.push({ ic: 'rest', t: 'Fes el check-in del matí', d: 'Tens 20 segons? Així ajustem la sessió d’avui.', href: '#checkin' });
  if (summaryReady()) n.push({ ic: 'long', t: 'El teu resum setmanal ja és aquí', d: 'Mira com ha anat la setmana.', href: '#resum' });
  var pr = proposal(); if (pr) n.push({ ic: 'quality', t: 'Proposta del pla', d: pr.t, href: '#avui' });
  var dl = daysBetween(t, p.raceDate); if (dl >= 0 && dl <= 14) n.push({ ic: 'race', t: 'El teu pla de cursa està llest', d: 'Falten ' + dl + ' dies.', href: '#cursa' });
  var ch = challenge(); if (ch.done >= ch.goal) n.push({ ic: 'strength', t: 'Repte del mes aconseguit!', d: ch.t, href: '#progres' });
  return n;
}
function summaryReady(){ var d = new Date(), wd = (d.getDay() + 6) % 7; return (wd === 6 && d.getHours() >= 18) || wd === 0; }

/* ── Repte del mes ── */
function challenge(){
  var t = today(), d = parseD(t), mo = d.getMonth(), start = isoOf(new Date(d.getFullYear(), mo, 1));
  var list = [{ t: 'Fes 12 sessions aquest mes', k: 'ses', goal: 12 }, { t: 'Fes el check-in 20 dies aquest mes', k: 'ck', goal: 20 }, { t: 'Registra 30 àpats equilibrats aquest mes', k: 'meal', goal: 30 }];
  var c = list[mo % 3], v = 0;
  for (var x = start; x <= t; x = addDays(x, 1)){ var l = Lget(x); if (c.k === 'ses' && l.done) v++; if (c.k === 'ck' && l.checkin) v++; if (c.k === 'meal' && l.meals) v += MEALS.filter(function(m){ var e = mealEval(l.meals[m[0]]); return e && e[0] === 'Plat complet!'; }).length; }
  return { t: c.t, goal: c.goal, done: Math.min(v, c.goal) };
}

/* ── Missatge proactiu (màxim un al dia) ── */
function proactive(){
  var t = today(), p = S.profile, sl = [];
  for (var i = 0; i < 3; i++){ var c = Lget(addDays(t, -i)).checkin; if (c && c.sleepH != null) sl.push(c.sleepH); }
  if (sl.length === 3 && sl.every(function(x){ return x < 6.5; })) return { t: 'Fa tres nits que dorms menys de 6 h i mitja.', q: 'sleep', a: 'Què diu la ciència del son?' };
  var s = sessionFor(t);
  if (s && s.type === 'long' && s.min >= 75) return { t: 'Avui tens una tirada de ' + fmtMin(s.min) + '.', q: 'dur', a: 'Què menjo durant la tirada?' };
  if (s && s.type === 'quality') return { t: 'Avui hi ha sèries: el que menges abans hi compta.', q: 'pre', a: 'Cal menjar hidrats abans?' };
  var dl = daysBetween(t, p.raceDate); if (dl > 0 && dl <= 10) return { t: 'Falten ' + dl + ' dies per a la cursa.', q: 'taper', a: 'Com descanso abans de la cursa?' };
  return null;
}

/* ── Missatge segons l'estat ── */
function stateLine(c){
  var t = today(), rs = []; for (var i = 1; i <= 7; i++){ var r = recScore(Lget(addDays(t, -i)).checkin); if (r != null) rs.push(r); }
  var r0 = recScore(c), m = avg(rs); if (r0 == null || m == null) return '';
  if (r0 >= m + 10) return 'Millor que la teva mitjana de la setmana. Bona feina.';
  if (r0 <= m - 15) return 'Avui toca escoltar el cos. Demà serà un altre dia.';
  return '';
}

/* ── Widgets nous ── */
function wTrend(t){
  var vals = []; for (var i = 13; i >= 0; i--) vals.push(recScore(Lget(addDays(t, -i)).checkin));
  var a = avg(vals.slice(0, 7)), b = avg(vals.slice(7)), pts = vals.map(function(v, i){ return v == null ? null : [i / 13 * 100, 40 - v / 100 * 36]; }).filter(Boolean);
  var diff = a != null && b != null ? Math.round(b - a) : null;
  return '<a class="wgt small" data-wid="tendencia" href="#puntuacio"><span class="label">Tendència</span><svg viewBox="0 0 100 44" preserveAspectRatio="none" style="width:100%;height:44px" aria-hidden="true">' + (pts.length > 1 ? '<polyline points="' + pts.map(function(q){ return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' ') + '" fill="none" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke" style="stroke:var(--recovery)"/>' : '') + '</svg>' +
    '<span class="xs">' + (diff == null ? '<span class="muted">Falten dades</span>' : (diff >= 0 ? '<span style="color:var(--up)">↑ ' + diff + '</span> respecte a la setmana anterior' : '<span style="color:var(--down)">↓ ' + Math.abs(diff) + '</span> respecte a la setmana anterior')) + '</span></a>';
}
function wNext(t){
  for (var i = 1; i <= 10; i++){ var d = addDays(t, i), s = sessionFor(d); if (s && s.type !== 'rest') return '<a class="wgt small" data-wid="proper" href="#sessio/' + d + '"><span class="label">Pròxim entrenament</span><div class="row" style="gap:8px">' + sIcon(sType(s), 22) + '<span class="xs muted">' + (i === 1 ? 'Demà' : fmtShort(d)) + '</span></div><span style="font-weight:600;font-size:15px;line-height:20px">' + esc(s.title) + '</span><span class="muted xs">' + (s.km ? s.km + ' km · ' : '') + fmtMin(s.min) + '</span></a>'; }
  return '';
}
WIDGETS = [['setmana', 'Tira de la setmana'], ['km', 'Km de la setmana'], ['son7', 'Son dels últims 7 dies'], ['ratxa', 'Constància'], ['tendencia', 'Tendència de la recuperació'], ['proper', 'Pròxim entrenament'], ['consell', 'Consell del dia'], ['menjar', 'Menjar'], ['cicle', 'Cicle'], ['aviat', 'Pròximament']];

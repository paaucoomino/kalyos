/* Kalyos · Pantalla: sessio. */
function vSessio(date){
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) date = today();
  var s = sessionFor(date);
  if (!s) return topbar('Sessió', 'entrenar') + '<div class="scroll"><p class="muted">No hi ha cap sessió prevista per a aquest dia.</p></div>';
  var lg = Lget(date), d = lg.done, t = today(), future = date > t;
  var h = topbar(fmtShort(date), prev) + '<div class="scroll">' +
    '<div style="display:flex;flex-direction:column;gap:4px"><span class="muted small">' + fmtLong(date) + (s.min ? ' · ' + fmtMin(s.min) : '') + '</span><div class="row" style="gap:10px;align-items:center">' + sIcon(sType(s), 28) + '<span class="muted xs">' + ({ quality: 'Qualitat', long: 'Tirada llarga', easy: s.cross ? 'Entrenament creuat' : 'Suau', race: 'Cursa', rest: 'Descans' }[s.type] || '') + '</span></div><h1 class="stitle">' + esc(s.title) + '</h1>' + (s.km ? '<span class="muted">' + s.km + ' km en total</span>' : '') + '</div>';
  if (d){
    var diff = r1((Number(d.km) || 0) - (s.km || 0)), wk = weekOf(date), ws = wk ? weekStats(wk) : null, lng = longestRun(date, 30);
    h += '<div class="card done-card"><div class="row" style="gap:14px"><span class="okring" aria-hidden="true"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><div><h2>Sessió feta</h2><span class="muted small">' + (diff === 0 ? 'Exactament el que tocava' : (diff > 0 ? fmtNum(diff) + ' km més del previst' : fmtNum(Math.abs(diff)) + ' km menys del previst')) + '</span></div></div>' +
      '<div class="grid2" style="grid-template-columns:repeat(3,minmax(0,1fr))">' +
        '<div><div class="num" style="font-size:30px">' + fmtNum(d.km) + '</div><div class="muted xs">km</div></div><div><div class="num" style="font-size:30px">' + d.min + '</div><div class="muted xs">minuts</div></div><div><div class="num" style="font-size:30px;color:' + RPE_COL[d.rpe] + '">' + d.rpe + '</div><div class="muted xs">esforç</div></div></div>' +
      (Number(d.km) >= lng && Number(d.km) >= 8 ? '<span class="badge" style="background:#1A2340">Tirada més llarga dels últims 30 dies</span>' : '') +
      (ws ? '<div style="display:flex;flex-direction:column;gap:6px"><div class="row xs muted" style="justify-content:space-between"><span>Aquesta setmana</span><span>' + ws.done + ' de ' + ws.planned + ' sessions</span></div><div class="progress"><i style="width:' + (ws.planned ? ws.done / ws.planned * 100 : 0) + '%;background:var(--up)"></i></div></div>' : '') +
      (d.note ? '<p class="small muted">«' + esc(d.note) + '»</p>' : '') +
      '<p class="muted xs">Càrrega de la sessió: ' + (d.min * d.rpe) + ' unitats (minuts × esforç).</p>' +
      '<button type="button" class="link" data-act="undoDone" data-date="' + date + '">Editar el registre</button></div>';
  }
  var pre = sessionActions(s, date, lg) + sessionHealthNotes(s);
  if (s.blocks.length) h += pre + '<div class="card"><span class="label">Intensitat</span>' + intensityChart(s, 72) + blocksHtml(s) + '</div>';
  if (s.note) h += '<div class="card warn"><p class="small">' + esc(s.note) + '</p></div>';
  if (s.strength) h += '<div class="card"><span class="label">+ Força · nivell ' + (strengthLevel(date) + 1) + ' de 3 · 20 min</span><div class="rows">' + strengthExercises(date).map(function(x){ return '<div><span style="flex:1;font-size:15px">' + x[0] + '</span><span class="num muted" style="font-size:17px">' + x[1] + '</span></div>'; }).join('') + '</div><button type="button" class="link" data-act="sources" data-keys="strength" data-ev="alta">Per què força i no estiraments ›</button><button type="button" class="btn sm secondary" data-act="strengthLive" data-date="' + date + '">Fer la força guiada</button></div>';
  if (!s.blocks.length) h += pre;
  h += whyBox(esc(s.why), s.src, s.ev);
  if (s.type !== 'rest' && !d){
    if (future) h += '<p class="muted small" style="text-align:center">Podràs registrar aquesta sessió el ' + fmtDay(date) + '.</p>';
    else {
      var rpe = { easy: 3, long: 4, quality: 7, race: 8 }[s.type] || 5;
      h += '<div class="card" id="logForm"><span class="label">Registrar la sessió</span>' +
        '<div class="row"><label class="field">Km fets<input type="number" id="l-km" class="num-in" inputmode="decimal" step="0.1" min="0" max="60" value="' + (s.km || '') + '"></label><label class="field">Minuts<input type="number" id="l-min" class="num-in" inputmode="numeric" min="1" max="400" value="' + (S.liveResult && S.liveResult.date === date ? S.liveResult.min : Math.round(s.min)) + '"></label></div>' +
        '<div style="display:flex;flex-direction:column;gap:8px"><span class="small muted">Esforç percebut: <b id="rpeOut" style="color:var(--text)">' + rpe + ' · ' + RPE_LABEL[rpe] + '</b></span><input type="hidden" id="l-rpe" value="' + rpe + '">' +
        '<div class="rpe" role="radiogroup" aria-label="Esforç percebut de 1 a 10">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function(v){ return '<button type="button" role="radio" aria-checked="' + (v === rpe) + '" data-act="rpe" data-v="' + v + '" style="background:' + RPE_COL[v] + '">' + v + '</button>'; }).join('') + '</div>' +
        '<div class="row xs muted" style="justify-content:space-between"><span>Molt suau</span><span>Màxim</span></div></div>' +
        '<label class="field">Notes (opcional)<textarea id="l-note" placeholder="Com t’has trobat?"></textarea></label>' +
        '<button type="button" class="btn" data-act="saveDone" data-date="' + date + '">Desar com a feta</button>' +
        '<div class="grid2"><button type="button" class="btn sm secondary" data-act="skip" data-date="' + date + '">No l’he pogut fer</button>' +
        (date === t ? '<button type="button" class="btn sm secondary" data-act="adjustSheet">Ajustar la sessió</button>' : '<span></span>') + '</div></div>';
    }
  }
  return h + '</div>';
}
/* Botons d'acció de la sessió: directe, canviar de dia, bici o natació. */
function sessionActions(s, date, lg){
  var t = today(), acts = '', extra = [];
  if (s.type !== 'rest' && !lg.done && date === t && s.blocks.length) acts += '<button type="button" class="btn live-btn" data-act="liveStart" data-date="' + date + '"><svg width="18" height="18" viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>Començar la sessió en directe</button>';
  if (s.type !== 'rest' && !lg.done && date >= t) extra.push('<button type="button" class="btn sm secondary" data-act="swapSheet" data-date="' + date + '">Canviar de dia</button>');
  if (s.type === 'easy' && !s.cross && !lg.done && date >= t) extra.push('<button type="button" class="btn sm secondary" data-act="crossDo" data-date="' + date + '">Fer bici o natació</button>');
  if (s.cross && !lg.done) extra.push('<button type="button" class="btn sm secondary" data-act="crossUndo" data-date="' + date + '">Tornar a córrer</button>');
  if (extra.length) acts += '<div class="grid2">' + extra.join('') + (extra.length === 1 ? '<span></span>' : '') + '</div>';
  return acts;
}
/* Avisos de salut per a la sessió (asma, diabetis, cor, embaràs, vistiplau mèdic). */
function sessionHealthNotes(s){
  var p = S.profile, notes = [];
  if (s.type !== 'rest'){
    if (hf('asma')) notes.push('Asma: porta l’inhalador, escalfa bé i, amb fred, pol·len o mala qualitat de l’aire, fes la sessió més suau o a cobert.');
    if (hf('dm1')) notes.push('Diabetis tipus 1: mesura la glucosa abans de sortir, porta hidrats ràpids i segueix la pauta del teu equip mèdic per ajustar la insulina.');
    if (hf('dm2')) notes.push('Diabetis tipus 2: si prens insulina o sulfonilurees, porta hidrats ràpids per si de cas.');
    if (hf('cor') || hf('pit')) notes.push('Para immediatament i demana ajuda si notes dolor al pit, falta d’aire desproporcionada, palpitacions o mareig.');
    if (s.preg) notes.push('Embaràs: para si notes mareig, dolor, contraccions, pèrdues de líquid o sang.');
    if (s.restricted && restricted(p)) notes.push('Quan el metge et doni el vistiplau, marca-ho a Avui o al Perfil i recuperarem les sessions d’intensitat.');
  }
  return notes.length ? '<div class="card warn">' + notes.map(function(n){ return '<p class="small">' + esc(n) + '</p>'; }).join('') + '</div>' : '';
}
/* Exercicis de força del dia: nivell segons la setmana del pla, més equilibri
   a partir de 65 anys, amb artrosi o a la perimenopausa i la menopausa. */
function strengthExercises(date){
  var p = S.profile, h = H(p), list = STRENGTH_LV[strengthLevel(date)];
  return Number(p.age) >= 65 || hf('artic') || h.repro === 'peri' || h.repro === 'meno' ? list.concat(BALANCE) : list;
}
function strengthSteps(date){
  var steps = [];
  strengthExercises(date).forEach(function(x){ var sets = Number((/^(\d+)/.exec(x[1]) || [0, 3])[1]); for (var i = 0; i < sets; i++){ steps.push({ n: x[0], sec: 40, z: 'Z4', pace: x[1] + ' · sèrie ' + (i + 1) + ' de ' + sets, work: true }); steps.push({ n: 'Descans', sec: 20, z: 'Z1', pace: '', rest: true }); } });
  steps.pop(); return steps;
}

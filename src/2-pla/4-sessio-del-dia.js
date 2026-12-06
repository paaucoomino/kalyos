/* Kalyos · Sessió de cada dia amb els ajustos (dolor, malaltia, vacances, restriccions). */
/* Etapa 1: la sessió prevista pel pla, amb vacances, malaltia, post-cursa i els ajustos del dia. */
function plannedSession(date){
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
/* Etapa 2: aplica els canvis de dia (moure o intercanviar) i la setmana més lleugera acceptada. */
function scheduledSession(date){
  var mv = S && S.moves && S.moves[date], s;
  if (mv){ s = plannedSession(mv.from); if (s){ s = JSON.parse(JSON.stringify(s)); s.moved = mv.from; if (mv.kind === 'swap' && s.type === 'rest') s.title = 'Descans (intercanviat)'; } }
  else s = plannedSession(date);
  if (!s) return s;
  if (S.moves && !mv){ var out = Object.keys(S.moves).filter(function(k){ return S.moves[k].from === date && S.moves[k].kind === 'move'; })[0]; if (out) return { type: 'rest', title: 'Sessió moguda al ' + fmtDay(out), km: 0, min: 0, blocks: [], why: 'Has mogut aquesta sessió a un altre dia.', src: ['polar'], ev: 'moderada', movedTo: out }; }
  var p = S.profile;
  if (p.lighterWeek && monday(date) === p.lighterWeek && s.km && s.type !== 'race'){ s = JSON.parse(JSON.stringify(s)); s.km = Math.max(3, Math.round(s.km * 0.85)); s.min = Math.round(s.min * 0.85); s.note = (s.note ? s.note + ' ' : '') + 'Setmana un 15 % més lleugera, tal com vas acceptar.'; }
  return s;
}
/* Etapa 3 (la que fa servir tota l'app): adapta la sessió a la salut (embaràs, lesió, vistiplau mèdic, baix impacte). */
function sessionFor(date){
  var s = scheduledSession(date); if (!s || !S || !S.profile) return s;
  var p = S.profile, h = H(p);
  if (s.type === 'rest') return s;
  if (h.repro === 'embaras'){
    if (s.type === 'quality' || s.type === 'race') s = gentle(s, 35, 'Activitat suau · test de la parla', 'Durant l’embaràs es recomana activitat moderada (uns 150 minuts per setmana) i evitar la intensitat alta sense el vistiplau de l’equip obstètric. Para si notes mareig, dolor o pèrdues.');
    else if (s.min > 50) s = gentle(s, 45, 'Rodatge o caminada suau', 'Durant l’embaràs, sessions moderades de fins a uns 45–60 minuts. Escolta el cos i hidrata’t bé.');
    s.preg = true; s.src = ['preg']; s.ev = 'alta'; return s;
  }
  if (h.inj && h.injDate){
    var wks = h.inj === 1 ? 2 : (h.inj === 2 ? 3 : 4), end = addDays(h.injDate, 7 * wks);
    if (date < end){
      if (h.inj === 3 && date < addDays(h.injDate, 14)) return crossObj(s, 'Lesió forta: les dues primeres setmanes, només activitat sense dolor i visita un fisioterapeuta abans de tornar a córrer.');
      if (s.type === 'quality' || s.type === 'long' || s.type === 'race') return gentle(s, Math.round(s.min * 0.6), 'Tornada progressiva · suau', 'Tornes d’una lesió: fins al ' + fmtDay(end).toLowerCase() + ' no hi ha intensitat i el volum és més baix. Si el dolor torna o empitjora, para.');
      if (s.km){ s = JSON.parse(JSON.stringify(s)); scaleSession(s, 0.7); s.note = 'Tornada progressiva després de la lesió.'; }
    }
  }
  if (restricted(p) && (s.type === 'quality' || s.type === 'race')) return gentle(s, Math.min(45, Math.round(s.min * 0.8)), 'Rodatge suau (sense intensitat)', 'Has indicat una situació de salut que requereix el vistiplau d’un metge abans de fer intensitat alta. Fins llavors, només sessions suaus.');
  if (p.lowImpact && s.type === 'easy' && !s.cross && !s.rw){
    var mon = monday(date), first = null;
    for (var i = 0; i < 7; i++){ var d = addDays(mon, i), x = scheduledSession(d); if (x && x.type === 'easy' && !x.cross && !x.rw){ first = d; break; } }
    if (first === date) return crossObj(s, 'Baix impacte: un dels rodatges de la setmana el fas en bici, el·líptica, aigua o caminant ràpid. Protegeix les articulacions i manté la forma.');
  }
  return s;
}
function gentle(s, min, title, why){
  var P = S.plan.paces, o = easyRun(Math.max(2, Math.round(min * 60 / P.easy)), P, false);
  o.title = title; o.min = min; o.why = why; o.adjusted = true; o.restricted = true; o.strength = s.strength; o.src = ['parq']; o.ev = 'moderada';
  o.blocks[0].pace = 'Has de poder parlar sense esforç';
  return o;
}
function crossObj(s, why){ var mm = Math.max(25, Math.round((s.min || 35) * 1.1)); return { type: 'easy', cross: true, title: 'Bici, el·líptica, aigua o caminar ràpid', km: 0, min: mm, zone: 'Z2', blocks: [{ n: 'Activitat sense impacte', d: mm + ' min', z: 'Z2', pace: 'Has de poder parlar' }], why: why, src: ['strength'], ev: 'moderada', strength: s.strength }; }
function missedSession(){
  var t = today(), y = addDays(t, -1), s = sessionFor(y), l = Lget(y);
  if (!s || s.type === 'rest' || s.type === 'race' || l.done || l.skipped || l.missHandled || !weekOf(y)) return null;
  return { date: y, s: s };
}
function nextFree(from){
  var end = addDays(monday(from), 6);
  for (var d = addDays(from, 1); d <= end && d < S.profile.raceDate; d = addDays(d, 1)){ var s = sessionFor(d); if ((!s || s.type === 'rest') && !(S.moves || {})[d] && addDays(d, 1) !== S.profile.raceDate){ var nx = sessionFor(addDays(d, 1)); if (!nx || nx.type !== 'quality' && nx.type !== 'long' || true) return d; } }
  return null;
}
function adaptLog(fromDate, toDate){
  var p = S.profile, h = H(p), out = [];
  for (var d = fromDate; d <= toDate; d = addDays(d, 1)){
    var l = Lget(d), c = l.checkin;
    if (l.adjust && ADJ_TXT[l.adjust]){
      var why = c ? (c.pain >= 2 ? 'tenies dolor' : (recScore(c) != null && recScore(c) < 45 ? 'la recuperació era baixa' : (c.sleepH != null && c.sleepH < 6 ? 'havies dormit poc' : 'no estaves en plena forma'))) : 'ho vas demanar';
      out.push({ d: d, t: cap1(fmtDay(d)) + ': ' + ADJ_TXT[l.adjust] + ', perquè ' + why + '.' });
    }
    if (l.skipped) out.push({ d: d, t: cap1(fmtDay(d)) + ': la sessió es va deixar estar i el pla continua sense recuperar-la.' });
  }
  Object.keys(S.moves || {}).forEach(function(k){ var m = S.moves[k]; if (k >= fromDate && k <= addDays(toDate, 7) && m.kind === 'move') out.push({ d: k, t: 'La sessió del ' + fmtDay(m.from).toLowerCase() + ' s’ha mogut al ' + fmtDay(k).toLowerCase() + '.' }); });
  var pd = p.propDone && p.propDone[monday(fromDate)];
  if (pd === 'faster') out.push({ t: 'Els ritmes són 3 s/km més ràpids: les sessions de qualitat et costaven menys del previst.' });
  if (pd === 'lighter') out.push({ t: 'La setmana és un 15 % més lleugera: les sessions et costaven més del previst.' });
  if (p.lighterWeek && p.lighterWeek === monday(toDate)) out.push({ t: 'Aquesta setmana és un 15 % més lleugera, tal com vas acceptar.' });
  if (restricted(p)) out.push({ t: 'Sense intensitat alta fins que tinguis el vistiplau mèdic.' });
  if (h.inj && h.injDate){ var wks = h.inj === 1 ? 2 : (h.inj === 2 ? 3 : 4), end = addDays(h.injDate, 7 * wks); if (toDate < end || fromDate < end) out.push({ t: 'Tornada progressiva per la lesió fins al ' + fmtDay(end).toLowerCase() + '.' }); }
  if (p.illness && daysBetween(p.illness, toDate) < 7) out.push({ t: 'Mode malaltia: descans i sessions suaus.' });
  if (p.lowImpact) out.push({ t: 'Un rodatge a la setmana sense impacte, per protegir les articulacions.' });
  return out;
}

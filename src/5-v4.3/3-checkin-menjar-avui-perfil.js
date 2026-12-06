/* Kalyos · Versió 4.3 (seguretat) · check-in, menjar, cicle, avisos de seguretat i perfil. */
/* ── Check-in ràpid per defecte (amb dolor) ── */
CK_QUICK = [CK[0], { k: 'mood', q: 'Com et trobes?', l: ['Molt malament', 'Malament', 'Normal', 'Bé', 'Molt bé'], inv: false }, CK[CK.length - 1]];
var vCheckin42 = vCheckin;
vCheckin = function(){
  var fresh = !ckState; var h = vCheckin42();
  if (fresh && !UI.ckFull){ ckState.quick = true; h = vCheckin42(); }
  if (ckState.quick) h = h.replace('Tinc pressa: check-in de 2 preguntes', 'Fer el check-in complet (8 preguntes)').replace('data-act="ckQuick"', 'data-act="ckFull"');
  return h;
};

/* ── Menjar: pes ajustat, patologies, sense números ── */
function calcWeight(p){
  var w = Number(p.weight); if (!w) return null; var b = bmiOf(p);
  if (b != null && b >= 30){ var ref = 25 * Math.pow(p.height / 100, 2); return { w: Math.round(ref + 0.4 * (w - ref)), adj: true }; }
  if (b == null && w > 110) return { w: 100, adj: true, noH: true };
  return { w: w, adj: false };
}
var macrosForBase = macrosFor;
macrosFor = function(dt){
  var p = S.profile, w0 = p.weight, bg = p.bodyGoal, cw = calcWeight(p);
  p.weight = cw ? cw.w : 65; if (bodyGoalBlocked(p)) p.bodyGoal = null;
  var r; try { r = macrosForBase(dt); } finally { p.weight = w0; p.bodyGoal = bg; }
  if (cw && cw.adj) r.note = (r.note ? r.note + ' ' : '') + (cw.noH ? 'Afegeix l’alçada al perfil per afinar les quantitats.' : 'Calculem amb un pes ajustat de ' + cw.w + ' kg perquè les quantitats siguin realistes.');
  return r;
};
function lockNumbers(p){ return !p.weight || hf('tca', p) || hf('renal', p); }
var vMenjarBase = vMenjar;
vMenjar = function(){
  var p = S.profile, nn0 = p.noNumbers, lock = lockNumbers(p);
  if (lock) p.noNumbers = true;
  var h; try { h = vMenjarBase(); } finally { p.noNumbers = nn0; }
  if (lock) h = h.replace(/<button type="button" class="chip" data-act="numbers"[^>]*>[^<]*<\/button>/, '');
  if (hf('dm1')) h = h.replace('Entrenes d’hora: per a sessions suaus pots anar en dejú; per a sèries o tirades llargues, pren abans una mica d’hidrats ràpids (un plàtan o un suc).', 'Amb diabetis tipus 1, no entrenis en dejú sense la pauta del teu equip mèdic.');
  var notes = [];
  if (!p.weight && !hf('tca')) notes.push('Sense pes no calculem grams: et mostrem com hauria de ser el plat. Si vols números, afegeix el pes al perfil.');
  if (hf('renal')) notes.push('Amb malaltia renal, la quantitat de proteïna l’ha de pautar el teu nefròleg o dietista-nutricionista. Aquí no te la mostrem.');
  if (hf('dm1')) notes.push('Diabetis tipus 1: les quantitats d’hidrats s’han d’ajustar amb la insulina. Revisa-les amb el teu equip mèdic.');
  if (hf('dm2')) notes.push('Diabetis tipus 2: reparteix els hidrats al llarg del dia, prioritza els integrals i llegums, i consulta les quantitats amb el teu equip.');
  if (H().repro === 'embaras') notes.push('Embaràs: menja segons la gana, evita la càrrega d’hidrats i limita la cafeïna a 200 mg al dia. Segueix les indicacions de la llevadora.');
  if (H().repro === 'peri' || H().repro === 'meno') notes.push('Menopausa: reparteix la proteïna en tots els àpats i assegura’t calci i vitamina D per protegir els ossos.');
  if (notes.length){ var card = '<div class="card warn">' + notes.map(function(n){ return '<p class="small">' + esc(n) + '</p>'; }).join('') + '</div>'; var k = h.indexOf('<div class="card" style="align-items:center;gap:14px">'); if (k > 0) h = h.slice(0, k) + card + h.slice(k); }
  return h;
};

/* ── Cicle i situacions de la dona ── */
var vCicleBase = vCicle;
vCicle = function(){
  var h = vCicleBase(), r = H().repro, msg = '';
  if (r === 'hormonal') msg = 'Amb anticonceptius hormonals no hi ha fases naturals: les dates de fase són orientatives. Registra el sagnat i com et trobes.';
  if (r === 'peri') msg = 'A la perimenopausa els cicles poden ser irregulars. Registra la regla i els símptomes (sufocacions, son) per veure com afecten l’entrenament.';
  if (r === 'meno') msg = 'Has indicat menopausa: el seguiment del cicle no s’aplica. Pots desactivar-lo al perfil.';
  if (amenorrhea()) msg = 'Fa més de 3 mesos sense regla. En esportistes pot ser un senyal de poca energia (REDs). Consulta un metge o dietista-nutricionista.';
  if (!msg) return h;
  var k = h.indexOf('<div class="scroll'); if (k < 0) return h; k = h.indexOf('>', k) + 1;
  return h.slice(0, k) + '<div class="card warn"><p class="small">' + esc(msg) + '</p></div>' + h.slice(k);
};
function amenorrhea(){ var p = S.profile, r = H().repro; if (r === 'amenorrea') return true; if (p.cycle && (r === 'natural' || r === 'na' || !r)){ var ci = cycleInfo(today()); return !!(ci && ci.day > 90); } return false; }

/* ── Avui: avisos de seguretat, mode senzill, objectius sense cursa ── */
function safetyCards(){
  var p = S.profile, h = H(p), t = today(), out = '';
  if (restricted(p)) out += '<div class="card warn"><span class="label" style="color:var(--ev-mod)">Vistiplau mèdic</span><p class="small">Pel que has indicat a la teva salut, et recomanem parlar amb un metge abans de fer intensitat alta. Mentrestant, el pla només té sessions suaus.</p><button type="button" class="btn sm secondary" data-act="clearSheet">Ja tinc el vistiplau</button><button type="button" class="link" data-act="sources" data-keys="parq" data-ev="alta">Per què ›</button></div>';
  if (h.repro === 'embaras') out += '<div class="card accent"><span class="label" style="color:var(--brand)">Mode embaràs</span><p class="small">Activitat moderada, uns 150 minuts per setmana, sense sèries ni curses. Has de poder parlar mentre et mous. Segueix sempre les indicacions de la llevadora.</p><button type="button" class="link" data-act="sources" data-keys="preg" data-ev="alta">Font ›</button></div>';
  if (h.repro === 'postpart' && S.plan.ppWeeks && weekOf(t) && weekOf(t).i < S.plan.ppWeeks) out += '<div class="card accent"><span class="label" style="color:var(--brand)">Postpart</span><p class="small">Ara toca caminar i recuperar el sòl pèlvic. Les guies recomanen tornar a córrer a partir de les 12 setmanes i, si pots, després d’una valoració amb un fisioterapeuta de sòl pèlvic.</p><button type="button" class="link" data-act="sources" data-keys="postpart" data-ev="moderada">Font ›</button></div>';
  if (h.inj && h.injDate){ var wks = h.inj === 1 ? 2 : (h.inj === 2 ? 3 : 4), end = addDays(h.injDate, 7 * wks); if (t < end) out += '<div class="card warn"><span class="label" style="color:var(--ev-mod)">Tornada després de la lesió</span><p class="small">Fins al ' + fmtDay(end).toLowerCase() + ', sessions suaus i més curtes' + (h.inj >= 2 ? ', i et recomanem una visita al fisioterapeuta' : '') + '. Si el dolor torna, indica-ho al check-in.</p><button type="button" class="link" data-act="injDone">Ja estic recuperat ›</button></div>'; }
  if (amenorrhea()) out += '<div class="card warn"><span class="label" style="color:var(--ev-mod)">Atenció</span><p class="small">Fa més de 3 mesos sense regla. Pot ser un senyal de poca energia disponible (REDs), que afecta els ossos i el rendiment. Consulta un metge o un dietista-nutricionista.</p><button type="button" class="link" data-act="sources" data-keys="reds" data-ev="alta">Font ›</button></div>';
  var w = weekOf(t); if (w && S.plan.rwWeeks && w.i < S.plan.rwWeeks && w.i >= (S.plan.ppWeeks || 0) && !UI.rwSeen) out += '<div class="card accent"><span class="label" style="color:var(--brand)">Córrer-caminar</span><p class="small">Les primeres setmanes alternes córrer i caminar. Cada setmana corres una mica més. És la manera més segura de començar.</p><button type="button" class="link" data-act="rwSeen">Entesos ›</button></div>';
  if (Number(p.age) >= 70 && !UI.simple && !UI.simpleAsk) out += '<div class="card"><span class="label">Mode senzill</span><p class="small">Vols una versió amb menys pantalles i la lletra més gran?</p><div class="grid2"><button type="button" class="btn sm" data-act="simpleOn">Sí</button><button type="button" class="btn sm secondary" data-act="simpleNo">No, gràcies</button></div></div>';
  if ((h.repro === 'peri' || h.repro === 'meno') && !UI.menoSeen) out += '<div class="card"><span class="label">Menopausa</span><p class="small">En aquesta etapa la força és clau per als ossos i els músculs: el pla hi afegeix exercicis d’equilibri. Si les sufocacions o el son t’afecten, indica-ho al check-in i ajustarem.</p><button type="button" class="link" data-act="menoSeen">Entesos ›</button></div>';
  return out;
}
function vAvuiSimple(){
  var t = today(), p = S.profile, s = sessionFor(t), c = Lget(t).checkin, rd = readiness(c), done = Lget(t).done;
  return '<div class="scroll simplev"><div class="row" style="justify-content:space-between;align-items:center"><span class="muted">' + greeting() + (p.name ? ', ' + esc(p.name) : '') + '</span><button type="button" class="link" data-act="simpleOff">Mode complet</button></div>' +
    safetyCards() +
    (c ? '<div class="card" style="align-items:center;text-align:center"><span class="label">Com estàs avui</span><span class="num" style="font-size:64px;line-height:1">' + rd + '</span><span class="muted">de 100</span></div>' : '<a class="btn big-cta" href="#checkin">Com t’has llevat? (3 preguntes)</a>') +
    '<a class="card tap" href="#sessio/' + t + '"><span class="label">Avui</span><h2 style="font-size:26px">' + esc(s ? s.title : 'Descans') + '</h2>' + (s && s.min ? '<span class="muted">' + Math.round(s.min) + ' minuts</span>' : '') + (done ? '<span style="color:var(--up);font-weight:600">Feta ✓</span>' : '') + '</a>' +
    '<a class="card tap" href="#menjar"><span class="label">Menjar</span><h2 style="font-size:22px">Com ha de ser el plat avui</h2></a>' +
    '<a class="card tap" href="#ia"><span class="label">Dubtes</span><h2 style="font-size:22px">Pregunta a Kalyos</h2></a></div>';
}
var vAvui42 = vAvui;
vAvui = function(){
  if (UI.simple) return vAvuiSimple();
  var h = vAvui42(), p = S.profile, cards = avuiOff === 0 ? safetyCards() : '';
  if (noRace(p)){
    h = h.replace(/<a class="card tap racecard"[\s\S]*?<\/a>/, '').replace(/<span class="cd">Falten -?\d+ dies<\/span>/, '<span class="cd">' + esc(goalName(p)) + '</span>');
  }
  if (cards){ var k = h.indexOf('<a class="card tap plan"'); if (k < 0) k = h.indexOf('<div class="wgrid">'); h = k > 0 ? h.slice(0, k) + cards + h.slice(k) : h + cards; }
  return h;
};
var notificationsBase = notifications;
notifications = function(){
  var n = notificationsBase(), p = S.profile;
  if (noRace(p)) n = n.filter(function(x){ return x.ic !== 'race'; });
  if (restricted(p)) n.unshift({ ic: 'rest', t: 'Pendent: vistiplau mèdic', d: 'Fins llavors, el pla no té intensitat alta.', href: '#avui' });
  if (!UI.lastBackup || daysBetween(UI.lastBackup, today()) >= 7) n.push({ ic: 'long', t: 'Fes una còpia de seguretat', d: 'Les dades només són en aquest mòbil. Copia el codi i guarda’l.', href: '#perfil' });
  return n;
};
var proactiveBase = proactive;
proactive = function(){ var r = proactiveBase(); if (r && r.q === 'taper' && noRace(S.profile)) return null; return r; };
function stripRace(h){
  var p = S.profile; if (!noRace(p)) return h;
  return h.replace(/>Acabar-la bé</g, '>' + esc(goalName(p)) + '<').replace(/Pla de [^<·]+ · cursa el [^<]*/g, 'Pla · ' + esc(goalName(p))).replace(/Cap a la? [^<]*/g, 'Objectiu: ' + esc(goalName(p))).replace(/(Mitja marató|Marató|5K|10K) · \d+ de [a-zç]+/g, esc(goalName(p)));
}
var vEntrenar42 = vEntrenar;
vEntrenar = function(){ return stripRace(vEntrenar42()); };
var vProgres43 = vProgres;
vProgres = function(){ return stripRace(vProgres43()); };
var vCursaBase = vCursa;
vCursa = function(){
  var p = S.profile;
  if (noRace(p)) return topbar('Pla de cursa', 'avui') + '<div class="scroll"><div class="card" style="align-items:center;text-align:center">' + emptyArt('ring') + '<p class="small muted">Ara entrenes sense cursa. Si en vols preparar una, canvia l’objectiu al perfil.</p><a class="btn sm" href="#perfil" style="max-width:240px">Canviar l’objectiu</a></div></div>';
  var rc0 = RACE_CHECK; if (p.trail) RACE_CHECK = RACE_CHECK.concat(['Material obligatori de la cursa', 'Frontal i bateries', 'Bastons provats, si en portes']);
  var h; try { h = vCursaBase(); } finally { RACE_CHECK = rc0; }
  if (p.trail) h = h.replace(/<div class="card"><div class="row" style="justify-content:space-between"><span class="label">Ritme per km[\s\S]*?<div class="ptable">[\s\S]*?<\/div><\/div>/, '<div class="card"><span class="label">Ritme a la muntanya</span><p class="small">A la muntanya el ritme per km no serveix: guia’t per l’esforç. Camina les pujades fortes des del principi, menja i beu cada 30–40 minuts i guarda forces per a les baixades del final.</p></div>');
  return h;
};

/* ── Perfil: salut, mode senzill, objectiu corporal segur ── */
var vPerfil43 = vPerfil;
vPerfil = function(){
  var p = S.profile, h = H(p), html = vPerfil43().replace(/data-act="editSec" data-v="4"/g, 'data-act="editSec" data-v="5"');
  var flags = (h.flags || []).map(function(k){ var f = HFLAGS.filter(function(x){ return x[0] === k; })[0]; return f ? f[1] : k; });
  var rep = REPRO.filter(function(x){ return x[0] === (h.repro || 'na'); })[0];
  var health = '<div class="card"><div class="row" style="justify-content:space-between"><span class="label">La teva salut</span><button type="button" class="link" data-act="editSec" data-v="4">Editar ›</button></div>' +
    '<span class="small">' + (flags.length ? esc(flags.join(' · ')) : 'Cap condició indicada') + '</span>' +
    '<span class="small muted">' + (h.inj ? 'Lesió ' + ['', 'lleu', 'moderada', 'forta'][h.inj] + (h.injz ? ' · ' + esc(h.injz) : '') + ' · ' : '') + (rep && rep[0] !== 'na' ? esc(rep[1]) : '') + '</span>' +
    (needClear(p) ? (h.cleared ? '<span class="xs" style="color:var(--up)">Vistiplau mèdic indicat</span><button type="button" class="link xs" data-act="clearUndo">Treure el vistiplau</button>' : '<button type="button" class="btn sm secondary" data-act="clearSheet">Ja tinc el vistiplau mèdic</button>') : '') +
    '<label class="row" style="min-height:44px"><span style="flex:1;font-weight:600">Pla de baix impacte<span class="muted" style="display:block;font-size:13px;font-weight:400">Un rodatge per setmana en bici, aigua o caminant</span></span><span class="switch"><input type="checkbox" id="p-low"' + (p.lowImpact ? ' checked' : '') + '><span></span></span></label>' +
    '<label class="row" style="min-height:44px"><span style="flex:1;font-weight:600">Mode senzill<span class="muted" style="display:block;font-size:13px;font-weight:400">Menys pantalles i lletra més gran</span></span><span class="switch"><input type="checkbox" id="p-simple"' + (UI.simple ? ' checked' : '') + '><span></span></span></label></div>';
  var k = html.indexOf('<div class="card"><span class="label">Pausar el pla</span>'); html = k > 0 ? html.slice(0, k) + health + html.slice(k) : html + health;
  var blk = bodyGoalBlocked(p);
  if (blk) html = html.replace(/<div class="chips"[^>]*data-group="pbody"[\s\S]*?<\/div>/, '<p class="small" style="color:var(--ev-mod)">' + esc(blk) + '</p>');
  html = html.replace('<label class="field" style="max-width:140px">Edat', '<label class="field" style="max-width:140px">Alçada (cm)<input type="number" id="p-height" class="num-in" min="120" max="230" value="' + esc(p.height || '') + '"></label><label class="field" style="max-width:140px">Edat');
  return stripRace(html).replace('Versió web de prova 4.2', 'Versió web de prova 4.5');
};

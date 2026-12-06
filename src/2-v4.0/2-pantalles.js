/* Kalyos · Versió 4.0 · primeres pantalles: Avui, Check-in, Entrenar, Menjar, Progrés, Perfil, Cicle i assistent. */
/* ───────────── Pantalla: Avui ───────────── */
function cycleInfo(date){
  var p = S.profile; if (!p.cycle || !p.cycleStart) return null;
  var len = cycleLength();
  var periods = (p.periods || [p.cycleStart]).filter(function(x){ return x <= date; }).sort();
  var start = periods.length ? periods[periods.length - 1] : p.cycleStart;
  var day = daysBetween(start, date) + 1;
  if (day < 1) return null;
  var late = day > len;
  var ov = len - 14;
  var phase = day <= 5 ? 'Menstruació' : (day < ov - 1 ? 'Fase fol·licular' : (day <= ov + 1 ? 'Ovulació (aprox.)' : (late ? 'Fora de la durada habitual' : 'Fase lútia')));
  return { day: day, phase: phase, len: len, start: start, late: late };
}
function cycleLength(){
  var p = S.profile, ps = (p.periods || []).slice().sort();
  if (ps.length >= 2){ var diffs = []; for (var i = 1; i < ps.length; i++){ var d = daysBetween(ps[i - 1], ps[i]); if (d >= 18 && d <= 45) diffs.push(d); } if (diffs.length) return Math.round(avg(diffs)); }
  return p.cycleLen || 28;
}
function readiness(c){ var r = recScore(c), s = sleepScore(c); if (r == null) return null; return Math.round(0.6 * r + 0.4 * (s == null ? r : s)); }
function readyText(c){
  var a = ['Has dormit ' + fmtNum(c.sleepH) + ' h'];
  a.push(c.soreness <= 2 ? 'tens les cames fresques' : (c.soreness >= 4 ? 'tens les cames carregades' : 'tens les cames normals'));
  if (c.fatigue >= 4) a.push('notes cansament');
  if (c.pain >= 1) a.push('tens dolor ' + ['', 'lleu', 'moderat', 'fort'][c.pain]);
  return a.length > 1 ? a.slice(0, -1).join(', ') + ' i ' + a[a.length - 1] + '.' : a[0] + '.';
}
function advice(t, s, c, lg){
  if (!s || s.type === 'rest' || s.type === 'race' || lg.done) return '';
  if (lg.adjust) return '<div class="card"><span class="label">Sessió ajustada</span><p class="small">Has canviat la sessió d’avui. </p><button type="button" class="link" data-act="adjust" data-v="">Tornar a la sessió original</button></div>';
  var rc = recScore(c), pain = c ? c.pain || 0 : 0;
  var sy = lg.symptoms || [];
  if (pain >= 2){
    return '<div class="card warn"><span class="label" style="color:var(--ev-mod)">Tens dolor ' + (pain === 3 ? 'fort' : 'moderat') + (c.painZone ? ' · ' + esc(c.painZone.toLowerCase()) : '') + '</span>' +
      '<p class="small">Et proposem descansar o fer un rodatge molt suau només si no et fa mal. Si el dolor dura més de 3 dies, empitjora o et fa coixejar, consulta un fisioterapeuta o un metge.</p>' +
      '<div class="grid2"><button type="button" class="btn sm" data-act="adjust" data-v="rest">Descansar</button><button type="button" class="btn sm secondary" data-act="adjust" data-v="easy">Rodatge suau</button></div></div>';
  }
  if (s.type === 'quality' || s.type === 'long'){
    if (rc != null && rc < 45){
      return '<div class="card warn"><span class="label" style="color:var(--ev-mod)">Recuperació baixa · ' + rc + '</span><p class="small">Avui el cos no està a punt per a una sessió exigent. Et proposem canviar-la per un rodatge suau. Tu decideixes.</p>' +
        '<div class="grid2"><button type="button" class="btn sm" data-act="adjust" data-v="easy">Canviar a suau</button><button type="button" class="btn sm secondary" data-act="adjust" data-v="keep">Mantenir-la</button></div></div>';
    }
    if (sy.indexOf('Cansament') >= 0 || sy.indexOf('Dolor') >= 0 || sy.indexOf('Mal son') >= 0 || (rc != null && rc < 60)){
      return '<div class="card"><span class="label">Una proposta</span><p class="small">Avui no estàs al 100 %. Pots fer la sessió amb una sèrie o un bloc menys. Tu decideixes.</p>' +
        '<div class="grid2"><button type="button" class="btn sm" data-act="adjust" data-v="reduce">Fer-ne una menys</button><button type="button" class="btn sm secondary" data-act="adjust" data-v="keep">Fer-la sencera</button></div></div>';
    }
  }
  return '';
}

/* ───────────── Pantalla: Check-in ───────────── */
function scale(name, val, left, right){
  return '<div style="display:flex;flex-direction:column;gap:6px"><div class="grid7" style="grid-template-columns:repeat(5,minmax(0,1fr))" data-group="' + name + '">' +
    [1, 2, 3, 4, 5].map(function(v){ return '<button type="button" class="chip big" data-val="' + v + '" aria-pressed="' + (Number(val) === v) + '">' + v + '</button>'; }).join('') +
    '</div><div class="row hint" style="justify-content:space-between"><span>' + left + '</span><span>' + right + '</span></div></div>';
}

/* ───────────── Pantalla: Entrenar ───────────── */
var PHASE_COLOR = { 'Base': 'var(--z2)', 'Construcció': 'var(--z3)', 'Específic': 'var(--z4)', 'Posada a punt': 'var(--z5)' };
function longestRun(t, days){ var m = 0; for (var i = 0; i <= days; i++){ var l = Lget(addDays(t, -i)).done; if (l && Number(l.km) > m) m = Number(l.km); } return m; }

/* ───────────── Pantalla: Detall de la sessió ───────────── */
var STRENGTH = [['Esquat', '3 × 10'], ['Pont de glutis amb una cama', '3 × 10 per cama'], ['Elevacions de bessons', '3 × 15'], ['Estocades enrere', '3 × 8 per cama'], ['Planxa frontal', '3 × 30 s']];
var RPE_LABEL = ['', 'Molt, molt suau', 'Suau', 'Moderat', 'Una mica dur', 'Dur', 'Dur', 'Molt dur', 'Molt dur', 'Molt, molt dur', 'Màxim'];

/* ───────────── Pantalla: Menjar ───────────── */
var MEALS = [['esmorzar', 'Esmorzar'], ['dinar', 'Dinar'], ['berenar', 'Berenar'], ['sopar', 'Sopar']];
var TAGS = [['h', 'Hidrats'], ['p', 'Proteïna'], ['v', 'Verdura o fruita'], ['g', 'Greix saludable']];
var openMeal = null;
function macro(v, l, c){ return '<div style="display:flex;flex-direction:column;gap:6px"><span class="num" style="font-size:30px;line-height:1">' + v + '</span><span class="muted" style="font-size:12px;line-height:16px">' + l + '</span><div style="height:4px;border-radius:2px;background:' + c + '"></div></div>'; }

/* ───────────── Pantalla: Progrés ───────────── */
var range = 'week';

/* ───────────── Pantalla: Perfil ───────────── */
var confirmDel = false, confirmIv = false;

/* ───────────── Pantalla: Cicle ───────────── */

/* ───────────── Pantalla: IA amb fonts ───────────── */
var KB = [
  { id: 'pre', k: ['hidrat', 'abans', 'glucogen', 'series', 'pasta', 'carbo'], q: 'Cal menjar hidrats abans de les sèries?', ev: 'alta', src: ['nutri', 'carbs'],
    a: 'No és un mite. En sessions intenses, arribar amb els dipòsits de glucogen plens ajuda a mantenir el ritme a les últimes sèries. Un àpat ric en hidrats 1–4 hores abans és la pauta més estudiada.',
    you: function(){ var s = sessionFor(today()); return s && s.type !== 'rest' ? 'Avui tens «' + s.title + '». ' + cap(food('pre')) + ' 2–3 h abans et deixa marge per digerir-ho.' : 'Avui descanses, així que no cal fer res especial.'; } },
  { id: 'caf', k: ['cafe', 'cafeina', 'cafeïna'], q: 'I la cafeïna?', ev: 'alta', src: ['caffeine'],
    a: 'Millora el rendiment en esforços de resistència en la majoria d’estudis. Les dosis eficaces són de 3 a 6 mg per kg de pes, uns 60 minuts abans. Dosis més altes (9 mg/kg) donen més efectes secundaris i no més benefici.',
    you: function(){ var w = S.profile.weight || 65; return 'Amb el teu pes, seria entre ' + Math.round(3 * w) + ' i ' + Math.round(6 * w) + ' mg. Un cafè sol en pot tenir uns 80 mg, però varia molt. Prova-la primer en un entrenament, mai el dia de la cursa, i evita-la a la tarda si et costa dormir.'; } },
  { id: 'post', k: ['despres', 'recuperar', 'recuperacio', 'post'], q: 'Què menjo després d’entrenar?', ev: 'moderada', src: ['protein', 'nutri'],
    a: 'En les 1–2 hores següents, combina hidrats per reomplir el glucogen i una ració de proteïna (uns 0,25 g per kg de pes, o 20–40 g) per a la reparació muscular.',
    you: function(){ var w = S.profile.weight || 65; return 'Per a tu, uns ' + Math.max(20, Math.round(0.25 * w)) + '–' + Math.max(30, Math.round(0.4 * w)) + ' g de proteïna: per exemple, ' + food('post') + '.'; } },
  { id: 'prot', k: ['proteina', 'proteines', 'batut', 'musculs'], q: 'Quanta proteïna necessito?', ev: 'alta', src: ['protein'],
    a: 'Per a la majoria de persones que entrenen, 1,4–2,0 g de proteïna per kg de pes al dia és suficient, repartida en diversos àpats. Amb una dieta variada no solen caldre suplements.',
    you: function(){ var w = S.profile.weight || 65; return 'Per a tu, entre ' + Math.round(1.4 * w) + ' i ' + Math.round(2 * w) + ' g al dia, repartits en 3–5 àpats.'; } },
  { id: 'dur', k: ['durant', 'gel', 'gels', 'beguda', 'avituallament', 'cursa llarga'], q: 'He de menjar durant la cursa?', ev: 'alta', src: ['carbs', 'nutri'],
    a: 'En esforços de menys d’una hora n’hi ha prou amb aigua. Entre 1 i 2,5 hores, 30–60 g d’hidrats per hora. En esforços més llargs, fins a 90 g per hora combinant glucosa i fructosa, sempre provat abans en entrenaments.',
    you: function(){ var p = S.profile, P = S.plan.paces; return 'El teu objectiu és ' + fmtTime(P.goal) + (P.goal > 3600 ? ': et convé practicar la ingesta a les tirades llargues.' : ': amb aigua en tens prou.'); } },
  { id: 'inj', k: ['estirar', 'estiraments', 'lesio', 'lesions', 'forca', 'prevenir'], q: 'Estirar prevé lesions?', ev: 'alta', src: ['strength'],
    a: 'Segons una metaanàlisi d’assajos controlats, els estiraments no redueixen les lesions, mentre que l’entrenament de força les redueix fins a una tercera part. Per això el teu pla inclou força dues vegades per setmana.',
    you: function(){ return 'Els dies marcats amb «+ força» tens una rutina de 20 minuts. Estirar pot ser agradable, però no és la clau per evitar lesions.'; } },
  { id: 'prog', k: ['augmentar', 'quilometres', 'km', '10 %', '10%', 'volum', 'massa'], q: 'Quant puc augmentar els quilòmetres?', ev: 'moderada', src: ['progress', 'session'],
    a: 'Augmentar més d’un 30 % la distància setmanal s’associa a més lesions que pujar menys d’un 10 %. Un estudi recent amb dades de rellotges indica que el més important és no fer cap sessió més d’un 10 % més llarga que la més llarga de l’últim mes.',
    you: function(){ var l = longestRun(today(), 30); return l ? 'La teva tirada més llarga del mes és de ' + fmtNum(r1(l)) + ' km: la pròxima, fins a ' + fmtNum(r1(l * 1.1)) + ' km.' : 'Quan registris sessions, et direm fins on pots allargar la pròxima tirada.'; } },
  { id: 'taper', k: ['posada a punt', 'taper', 'setmana abans', 'abans de la cursa', 'descansar abans'], q: 'Com he de descansar abans de la cursa?', ev: 'alta', src: ['taper'],
    a: 'La pauta amb més evidència és reduir el volum d’entrenament un 41–60 % durant unes dues setmanes, mantenint la intensitat i la freqüència.',
    you: function(){ var p = S.profile; return 'El teu pla ja ho fa: ' + (p.race === '21K' || p.race === '42K' ? 'les dues últimes setmanes' : 'l’última setmana') + ' baixen de volum però mantenen sèries curtes a ritme de cursa.'; } },
  { id: 'cyc', k: ['regla', 'cicle', 'menstru', 'fase'], q: 'El cicle menstrual afecta el rendiment?', ev: 'moderada', src: ['cycle'],
    a: 'De mitjana, molt poc: una metaanàlisi va trobar un efecte trivial a l’inici de la fase fol·licular i una gran variació entre dones. Per això es recomana adaptar-se a com et trobes, no a la fase.',
    you: function(){ return S.profile.cycle ? 'Marca els símptomes a la pantalla Avui i ajustarem la sessió si cal.' : 'Si vols, pots activar el seguiment del cicle al perfil.'; } },
  { id: 'sleep', k: ['son', 'dormir', 'dorm', 'insomni', 'nit'], q: 'Quant afecta dormir poc?', ev: 'moderada', src: ['sleep'],
    a: 'La falta de son s’associa a pitjor rendiment i a una recuperació més lenta, tot i que els resultats dels estudis no són del tot coincidents. Prioritzar 7–9 hores és una de les mesures més senzilles.',
    you: function(){ var c = Lget(today()).checkin; return c ? 'Avui has dormit ' + fmtNum(c.sleepH) + ' h.' + (c.sleepH < 7 ? ' Si pots, avança l’hora d’anar a dormir aquesta nit.' : '') : 'Fes el check-in del matí per seguir el teu son.'; } },
  { id: 'z2', k: ['zona 2', 'z2', 'suau', 'lent', '80/20', 'polaritzat'], q: 'Per què he de córrer tan a poc a poc?', ev: 'moderada', src: ['polar'],
    a: 'En corredors entrenats, fer la major part del volum a intensitat baixa i una petita part molt intensa (entrenament polaritzat) ha donat més millores que entrenar sempre a ritme mitjà.',
    you: function(){ var P = S.plan.paces; return 'Els teus rodatges suaus haurien d’anar a ' + fmtPace(P.easyLo) + '–' + fmtPace(P.easyHi) + ' min/km. Si pots parlar, vas bé.'; } }
];
function cap(s){ return s.charAt(0).toUpperCase() + s.slice(1); }

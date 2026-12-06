/* Kalyos · Nutrició: tipus de dia, macronutrients, plats i menú setmanal. */
function dayType(date){
  var s = sessionFor(date); if (!s) return 'suau';
  var p = S.profile;
  if ((p.race === '21K' || p.race === '42K') && addDays(date, 1) === p.raceDate) return 'carrega';
  if (s.type === 'race') return 'cursa';
  if (s.type === 'rest') return 'descans';
  if (s.type === 'long') return s.min >= 90 ? 'llarg' : 'intens';
  if (s.type === 'quality') return 'intens';
  return 'suau';
}
function food(kind){ var al = S.profile.allergies || []; var f = FOODS[kind].filter(function(x){ return !x.a.some(function(a){ return al.indexOf(a) >= 0; }); })[0] || FOODS[kind][FOODS[kind].length - 1]; return f.t; }
/* Macronutrients del dia segons el tipus de dia (g/kg; Thomas et al. 2016, ACSM/AND/DC).
   Fa servir el pes ajustat si l'IMC és alt, i no aplica objectius de pes si no són segurs. */
function macrosFor(dt){
  var p = S.profile, cw = calcWeight(p), w = cw ? cw.w : 65;
  var bg = bodyGoalBlocked(Object.assign({}, p, { weight: w })) ? null : p.bodyGoal;
  var di = DAY_INFO[dt], cho = di.cho, pro = 1.6, note = '';
  if (bg === 'perdre'){ pro = 2.0; if (dt === 'descans' || dt === 'suau'){ cho = Math.max(3, cho - 1); note = 'Objectiu de pes: avui una mica menys d’hidrats perquè és un dia suau. Els dies intensos no es retalla res.'; } else note = 'Objectiu de pes: avui no es retalla res, perquè entrenar amb poca energia perjudica la salut i el rendiment.'; }
  if (bg === 'guanyar'){ pro = 1.8; cho += 0.5; note = 'Objectiu de guanyar massa muscular: una mica més d’hidrats i proteïna, i força dues vegades per setmana.'; }
  var r = { cho: Math.round(cho * w / 5) * 5, chokg: cho, pro: Math.round(pro * w / 5) * 5, prokg: pro, fat: Math.round(w / 5) * 5, note: note };
  if (cw && cw.adj) r.note = (r.note ? r.note + ' ' : '') + (cw.noH ? 'Afegeix l’alçada al perfil per afinar les quantitats.' : 'Calculem amb un pes ajustat de ' + cw.w + ' kg perquè les quantitats siguin realistes.');
  return r;
}
function mealEval(m){
  if (!m || !m.tags) return null;
  var t = m.tags;
  if (t.indexOf('h') >= 0 && t.indexOf('p') >= 0 && t.indexOf('v') >= 0) return ['Plat complet!', 'var(--up)'];
  var miss = []; if (t.indexOf('h') < 0) miss.push('hidrats'); if (t.indexOf('p') < 0) miss.push('proteïna'); if (t.indexOf('v') < 0) miss.push('verdura o fruita');
  return ['Bona base. La pròxima vegada hi pots afegir ' + miss.join(' i '), 'var(--muted)'];
}
function mealTimes(){ var p = S.profile; return p.mealTimes || { esmorzar: '08:00', dinar: '14:00', berenar: '17:00', sopar: '21:00' }; }
function recipesFor(dt){
  var p = S.profile, al = p.allergies || [], ok = DIET_OK[p.diet || 'omnivora'];
  return RECIPES.filter(function(r){ return r.d.indexOf(dt) >= 0 && ok.indexOf(r.diet) >= 0 && !r.a.some(function(a){ return al.indexOf(a) >= 0; }); });
}
function calcWeight(p){
  var w = Number(p.weight); if (!w) return null; var b = bmiOf(p);
  if (b != null && b >= 30){ var ref = 25 * Math.pow(p.height / 100, 2); return { w: Math.round(ref + 0.4 * (w - ref)), adj: true }; }
  if (b == null && w > 110) return { w: 100, adj: true, noH: true };
  return { w: w, adj: false };
}
function swapDiet(x){ var m = DIET_SWAP[S.profile.diet]; return m && m[x] ? m[x] : x; }
function weekMenu(mon){
  var used = {}, out = [];
  for (var i = 0; i < 7; i++){
    var d = addDays(mon, i), dt = dayType(d), list = recipesFor(dt === 'cursa' ? 'llarg' : dt);
    if (!list.length) list = recipesFor('suau');
    var pickOne = function(off){ if (!list.length) return null; var fresh = list.filter(function(r){ return !used[r.n]; }); var pool = fresh.length ? fresh : list; var r = pool[(i * 3 + off) % pool.length]; used[r.n] = 1; return r; };
    out.push({ d: d, dt: dt, s: sessionFor(d), esmorzar: swapDiet(BREAKFAST[dt] || BREAKFAST.suau), dinar: pickOne(0), berenar: swapDiet(SNACK[dt] || SNACK.suau), sopar: pickOne(1) });
  }
  return out;
}

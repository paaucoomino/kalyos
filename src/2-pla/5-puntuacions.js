/* Kalyos · Puntuacions: son, recuperació, esforç, constància i propostes. */
function sleepScore(c){ if (!c || c.sleepH == null) return null; return Math.round(clamp(c.sleepH / 8, 0, 1) * 60 + (c.sleepQ - 1) / 4 * 40); }
function recScore(c){
  if (!c || c.fatigue == null) return null;
  var parts = [(5 - c.fatigue) / 4, (5 - c.soreness) / 4, (c.mood - 1) / 4, (c.sleepQ - 1) / 4];
  if (c.stress) parts.push((5 - c.stress) / 4);
  var v = parts.reduce(function(a, b){ return a + b; }, 0) / parts.length * 100 - (c.pain || 0) * 12;
  return Math.round(clamp(v, 0, 100));
}
function readiness(c){ var r = recScore(c), s = sleepScore(c); if (r == null) return null; return Math.round(0.6 * r + 0.4 * (s == null ? r : s)); }
function readyText(c){
  var a = ['Has dormit ' + fmtNum(c.sleepH) + ' h'];
  a.push(c.soreness <= 2 ? 'tens les cames fresques' : (c.soreness >= 4 ? 'tens les cames carregades' : 'tens les cames normals'));
  if (c.fatigue >= 4) a.push('notes cansament');
  if (c.pain >= 1) a.push('tens dolor ' + ['', 'lleu', 'moderat', 'fort'][c.pain]);
  return a.length > 1 ? a.slice(0, -1).join(', ') + ' i ' + a[a.length - 1] + '.' : a[0] + '.';
}
function srpe(d){ var l = Lget(d).done; return l && l.min && l.rpe ? l.min * l.rpe : 0; }
function effortScore(d){ var x = srpe(d); return x ? Math.round(clamp(x / 8, 0, 100)) : null; }
function streakWeeks(){
  var cur = weekOf(today()); if (!cur) return 0;
  var n = 0, joker = 1;
  for (var i = cur.i - 1; i >= 0; i--){ var st = weekStats(S.plan.weeks[i]); if (st.planned && st.done >= Math.ceil(st.planned * 0.75)) n++; else if (joker){ joker--; } else break; }
  return n;
}
function weekStats(w){
  var planned = 0, done = 0, kmDone = 0;
  w.days.forEach(function(_, d){ var date = addDays(w.mon, d), s = sessionFor(date), l = Lget(date); if (s && s.type !== 'rest') planned++; if (l.done){ done++; kmDone += Number(l.done.km) || 0; } });
  return { planned: planned, done: done, km: kmDone };
}
function longestRun(t, days){ var m = 0; for (var i = 0; i <= days; i++){ var l = Lget(addDays(t, -i)).done; if (l && Number(l.km) > m) m = Number(l.km); } return m; }
function proposal(){
  var t = today(), p = S.profile, wk = monday(t), rs = [];
  for (var i = 1; i <= 14 && rs.length < 3; i++){ var d = addDays(t, -i), l = Lget(d).done, s = sessionFor(d); if (l && s && EXP_RPE[s.type]) rs.push(l.rpe - EXP_RPE[s.type]); }
  if (rs.length < 3 || (p.propDone || {})[wk]) return null;
  var m = avg(rs);
  if (m <= -2) return { kind: 'faster', t: 'Les últimes sessions t’han costat poc', d: 'Et proposem accelerar els ritmes 3 s/km. Si no et convenç, ho deixem com està.' };
  if (m >= 2) return { kind: 'lighter', t: 'Les últimes sessions t’han costat molt', d: 'Et proposem rebaixar un 15 % el volum de la setmana que ve perquè el cos assimili el treball.' };
  return null;
}
function lowEnergy(){
  var t = today(), low = 0, any = 0, trained = 0;
  for (var i = 1; i <= 5; i++){ var l = Lget(addDays(t, -i)), n = l.meals ? Object.keys(l.meals).length : 0; if (n) any++; if (l.done) trained++; if (n && n <= 2 && l.done) low++; }
  return any >= 3 && trained >= 3 && low >= 3;
}
function summaryReady(){ var d = new Date(), wd = (d.getDay() + 6) % 7; return (wd === 6 && d.getHours() >= 18) || wd === 0; }
function challenge(){
  var t = today(), d = parseD(t), mo = d.getMonth(), start = isoOf(new Date(d.getFullYear(), mo, 1));
  var list = [{ t: 'Fes 12 sessions aquest mes', k: 'ses', goal: 12 }, { t: 'Fes el check-in 20 dies aquest mes', k: 'ck', goal: 20 }, { t: 'Registra 30 àpats equilibrats aquest mes', k: 'meal', goal: 30 }];
  var c = list[mo % 3], v = 0;
  for (var x = start; x <= t; x = addDays(x, 1)){ var l = Lget(x); if (c.k === 'ses' && l.done) v++; if (c.k === 'ck' && l.checkin) v++; if (c.k === 'meal' && l.meals) v += MEALS.filter(function(m){ var e = mealEval(l.meals[m[0]]); return e && e[0] === 'Plat complet!'; }).length; }
  return { t: c.t, goal: c.goal, done: Math.min(v, c.goal) };
}

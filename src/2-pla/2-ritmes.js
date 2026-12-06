/* Kalyos · Ritmes d’entrenament (fórmula de Riegel) i predicció. */
function paces(p){
  var lvl = Math.max(0, LEVELS.indexOf(p.level));
  var D = DIST[p.race], g = parseTime(p.goal) || DEFAULT_GOAL[p.race][lvl];
  if (p.testTime && p.testDist){ g = p.testTime * Math.pow(D / p.testDist, 1.06); }
  var pace = function(d){ return g * Math.pow(d / D, 1.06) / d; };
  var adj = Number(p.paceAdj) || 0;
  var p5 = pace(5) - adj, p10 = pace(10) - adj, pH = pace(21.0975) - adj, pM = pace(42.195) - adj;
  return { goal: g - adj * D, rp: g / D - adj, int: p5, thr: (p10 + pH) / 2, mp: pM, easyLo: pM + 40, easyHi: pM + 80, easy: pM + 60, estimated: !parseTime(p.goal) && !p.testTime };
}
function phaseOf(i, B){ if (i >= B) return 'Posada a punt'; var f = i / B; return f < 0.35 ? 'Base' : (f < 0.75 ? 'Construcció' : 'Específic'); }
function prediction(){
  var p = S.profile, P = S.plan.paces, D = DIST[p.race], t = today(), rs = [];
  for (var i = 1; i <= 28; i++){ var d = addDays(t, -i), l = Lget(d).done, s = sessionFor(d); if (l && s && s.type === 'quality') rs.push(l.rpe); }
  var base = p.testTime ? p.testTime * Math.pow(D / p.testDist, 1.06) : P.goal;
  if (!rs.length && !p.testTime) return null;
  var adj = rs.length ? clamp((7 - avg(rs)) * 0.01, -0.03, 0.03) : 0;
  var sec = base * (1 - adj);
  return { sec: sec, conf: p.testTime && rs.length >= 3 ? 'mitjana' : 'baixa', n: rs.length };
}

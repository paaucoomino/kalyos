/* Kalyos · Salut: preguntes de salut, restriccions, cicle menstrual. */
function H(p){ p = p || (S && S.profile) || {}; return p.health || {}; }
function hf(k, p){ return (H(p).flags || []).indexOf(k) >= 0; }
function isRaceGoal(p){ var g = (p || S.profile).goalType || 'cursa'; return g === 'cursa' || g === 'muntanya'; }
function noRace(p){ return !isRaceGoal(p); }
function goalName(p){ p = p || S.profile; return p.trail ? trailName(p) : (isRaceGoal(p) ? RACE_LABEL0[p.race] : GOAL_NAME[p.goalType]); }
function trailName(p){ return 'Trail de ' + fmtNum(p.trail.km) + ' km (+' + p.trail.dp + ' m)'; }
function bmiOf(p){ return p.weight && p.height ? p.weight / Math.pow(p.height / 100, 2) : null; }
function needClear(p){ p = p || S.profile; var h = H(p); return hf('cor', p) || hf('pit', p) || hf('dm1', p) || hf('altres', p) || h.repro === 'embaras' || (Number(p.age) >= 65 && !(Number(p.baseKm) >= 5)); }
function restricted(p){ p = p || S.profile; return needClear(p) && !H(p).cleared; }
function bodyGoalBlocked(p){ p = p || S.profile; var b = bmiOf(p), h = H(p); if (hf('tca', p)) return 'Per seguretat, Kalyos no ofereix objectius de pes si has tingut un trastorn de la conducta alimentària.'; if (h.repro === 'embaras' || h.repro === 'postpart') return 'Durant l’embaràs i el postpart no hi ha objectius de pes.'; if (Number(p.age) && Number(p.age) < 18) return 'No disponible.'; if (b == null) return 'Per activar-lo cal el pes i l’alçada, per comprovar que és segur.'; if (b < 20) return 'Amb el teu IMC, perdre pes no és recomanable. Si et preocupa el pes, parla amb un dietista-nutricionista.'; return null; }
function amenorrhea(){ var p = S.profile, r = H().repro; if (r === 'amenorrea') return true; if (p.cycle && (r === 'natural' || r === 'na' || !r)){ var ci = cycleInfo(today()); return !!(ci && ci.day > 90); } return false; }
function cycleInfo(date){
  var p = S.profile; if (!p.cycle || !p.cycleStart) return null;
  var len = cycleLength();
  var periods = (p.periods || [p.cycleStart]).filter(function(x){ return x <= date; }).sort();
  var start = periods.length ? periods[periods.length - 1] : p.cycleStart;
  var day = daysBetween(start, date) + 1;
  if (day < 1) return null;
  var late = day > len;
  var ov = len - 14;
  if (H(p).repro === 'hormonal') return { day: day, phase: day <= 5 ? 'Sagnat' : 'Sense fases naturals', len: len, start: start, late: late };
  var phase = day <= 5 ? 'Menstruació' : (day < ov - 1 ? 'Fase fol·licular' : (day <= ov + 1 ? 'Ovulació (aprox.)' : (late ? 'Fora de la durada habitual' : 'Fase lútia')));
  return { day: day, phase: phase, len: len, start: start, late: late };
}
function cycleLength(){
  var p = S.profile, ps = (p.periods || []).slice().sort();
  if (ps.length >= 2){ var diffs = []; for (var i = 1; i < ps.length; i++){ var d = daysBetween(ps[i - 1], ps[i]); if (d >= 18 && d <= 45) diffs.push(d); } if (diffs.length) return Math.round(avg(diffs)); }
  return p.cycleLen || 28;
}

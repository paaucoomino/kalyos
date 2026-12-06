/* Kalyos · Pantalla: cursa. */
function racePlan(){
  var p = S.profile, P = S.plan.paces, D = DIST[p.race], pred = prediction();
  var goal = pred ? pred.sec : P.goal, rp = goal / D, km = Math.floor(D), half = D / 2, rows = [], cum = 0;
  for (var k = 1; k <= km; k++){ var pc = k <= half ? rp + 3 : rp - 3 * (half / (D - half)); cum += pc; rows.push([k, pc, cum]); }
  if (D > km){ var rest = D - km; cum += rest * (rp - 3); rows.push([fmtNum(r1(D)), rp - 3, cum]); }
  var gels = []; if (goal > 3600){ var every = 40 * 60, tt = every; while (tt < goal - 600){ gels.push(Math.round(tt / rp)); tt += every; } }
  return { goal: goal, rows: rows, gels: gels };
}
function vCursa(){
  var p = S.profile;
  if (noRace(p)) return topbar('Pla de cursa', 'avui') + '<div class="scroll"><div class="card" style="align-items:center;text-align:center">' + emptyArt('ring') + '<p class="small muted">Ara entrenes sense cursa. Si en vols preparar una, canvia l’objectiu al perfil.</p><a class="btn sm" href="#perfil" style="max-width:240px">Canviar l’objectiu</a></div></div>';
  var list = p.trail ? RACE_CHECK.concat(RACE_CHECK_TRAIL) : RACE_CHECK, t = today(), dl = daysBetween(t, p.raceDate), rp = racePlan(), start = p.raceTime || '09:00';
  var bfast = hmin(start) - 180, bf = pad(Math.floor((bfast + 1440) % 1440 / 60)) + ':' + pad((bfast + 1440) % 60);
  var checks = p.raceChecks || {};
  var after = t >= p.raceDate;
  var h = topbar('Pla de cursa', prev) + '<div class="scroll">' +
    '<div class="card hero race-hero" style="align-items:center;text-align:center;gap:6px">' + sIcon('race', 34, 'var(--cycle)') + '<span class="muted small">' + RACE_LABEL[p.race] + ' · ' + fmtLong(p.raceDate) + '</span><span class="num" style="font-size:64px;line-height:1">' + (after ? '✓' : Math.max(0, dl)) + '</span><span class="muted small">' + (after ? 'Cursa feta' : (dl === 1 ? 'dia' : 'dies')) + '</span></div>';
  if (after){
    var pred = prediction();
    h += '<div class="card"><span class="label">El teu resultat</span><div class="row" style="gap:10px"><label class="field">Temps final<input type="text" id="rc-time" class="num-in" placeholder="1:48:30" value="' + esc(p.raceResult || '') + '"></label><button type="button" class="btn sm" style="width:auto;margin-top:22px" data-act="raceResult">Desar</button></div>' +
      (p.raceResult && pred ? '<p class="small">' + (parseTime(p.raceResult) <= pred.sec ? 'Has millorat la predicció en ' + fmtTime(pred.sec - parseTime(p.raceResult)) + '. Enhorabona!' : 'La predicció era ' + fmtTime(pred.sec) + '. Cada cursa és un aprenentatge.') + '</p>' : '') +
      (p.raceResult ? '<button type="button" class="btn sm secondary" data-act="shareCard" data-v="cursa">Compartir el resultat</button>' : '') + '</div>' +
      '<div class="card"><span class="label">Pròxim objectiu</span><p class="small">' + (p.race === '5K' ? 'Et proposem un 10K d’aquí a 10–12 setmanes.' : (p.race === '10K' ? 'Et proposem una mitja marató d’aquí a 12–14 setmanes, o millorar el 10K.' : 'Després d’una mitja o una marató, deixa 3–4 setmanes de rodatges suaus abans d’un pla nou.')) + '</p><a class="btn sm" href="#perfil">Triar el pròxim objectiu</a></div>';
    return h + '</div>';
  }
  h += '<div class="card"><span class="label">Llista de comprovació</span><div class="rows">' + list.map(function(x, i){ return '<label style="min-height:44px;cursor:pointer"><input type="checkbox" class="rchk" data-i="' + i + '"' + (checks[i] ? ' checked' : '') + '><span style="flex:1">' + x + '</span></label>'; }).join('') + '</div></div>' +
    '<div class="card"><span class="label">Hora de sortida i esmorzar</span><div class="row" style="gap:12px"><label class="field">Sortida<input type="time" id="rc-start" value="' + start + '"></label><div class="field">Esmorzar<span class="num" style="font-size:28px;color:var(--text);padding-top:8px">' + bf + '</span></div></div><p class="small">Esmorzar conegut, ric en hidrats i amb poca fibra, unes 3 hores abans: ' + esc(food('pre')) + '. Prova’l abans en una tirada llarga.</p></div>';
  if (p.race === '21K' || p.race === '42K') h += '<div class="card"><span class="label">Càrrega d’hidrats · 1–2 dies abans</span><p class="small">Unes 10 g d’hidrats per kg al dia: amb el teu pes, ' + (p.noNumbers ? 'hidrats a tots els àpats i berenars' : 'uns ' + Math.round(10 * (p.weight || 65) / 10) * 10 + ' g') + '. Exemples: arròs amb pollastre, pasta amb tomàquet, pa amb melmelada, plàtans, sucs. Poca fibra i poc greix.</p>' + evBadge('alta') + '<button type="button" class="link" data-act="sources" data-keys="nutri,carbs" data-ev="alta">Fonts ›</button></div>';
  h += '<div class="card"><span class="label">La nit d’abans</span><p class="small">Prepara-ho tot (dorsal, roba, gels) i sopa el que ja coneixes. Si dorms malament per nervis, tranquil: és normal i la nit important és la de dos dies abans.</p></div>' +
    (p.trail ? '<div class="card"><span class="label">Ritme a la muntanya</span><p class="small">A la muntanya el ritme per km no serveix: guia’t per l’esforç. Camina les pujades fortes des del principi, menja i beu cada 30–40 minuts i guarda forces per a les baixades del final.</p></div>' :
    '<div class="card"><div class="row" style="justify-content:space-between"><span class="label">Ritme per km · objectiu ' + fmtTime(rp.goal) + '</span><button type="button" class="link xs" style="min-height:28px" data-act="copyPace">Copiar</button></div><p class="muted xs">Primera meitat 3 s/km més lenta i segona una mica més ràpida.</p>' +
    '<div class="ptable" tabindex="0" role="region" aria-label="Ritme per quilòmetre">' + rp.rows.map(function(r){ return '<span class="num">' + r[0] + '</span><span class="num">' + fmtPace(r[1]) + '</span><span class="num">' + fmtTime(r[2]) + '</span>'; }).join('') + '</div></div>') +
    (rp.gels.length ? '<div class="card"><span class="label">Pla de gels</span><p class="small">Un gel (uns 25 g d’hidrats) amb aigua als km: <b>' + rp.gels.join(', ') + '</b>. Practica-ho a les tirades llargues.</p></div>' : '') +
  '</div>';
  return h;
}

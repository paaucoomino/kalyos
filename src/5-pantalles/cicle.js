/* Kalyos · Pantalla: cicle. */
function vCicle(){
  var warn = cicleWarning();
  var p = S.profile, t = today();
  if (!p.cycle) return topbar('Cicle', 'avui') + '<div class="scroll">' + warn + '<p class="muted">Activa l’opció del cicle al perfil per fer-ne el seguiment.</p><a class="btn" href="#perfil">Anar al perfil</a></div>';
  var ci = cycleInfo(t), len = cycleLength(), cx = 110, cy = 110, R = 90, segs = '';
  for (var d = 1; d <= len; d++){
    var a0 = (d - 1) / len * 2 * Math.PI, a1 = d / len * 2 * Math.PI - 0.035;
    var x0 = cx + R * Math.sin(a0), y0 = cy - R * Math.cos(a0), x1 = cx + R * Math.sin(a1), y1 = cy - R * Math.cos(a1);
    var ov = len - 14, col = d <= 5 ? 'var(--cycle)' : (Math.abs(d - ov) <= 1 ? '#6E5A8A' : '#23262C');
    segs += '<path d="M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A' + R + ' ' + R + ' 0 0 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + '" fill="none" stroke-width="' + (ci && d === ci.day ? 22 : 14) + '" style="stroke:' + col + (ci && d === ci.day ? ';filter:brightness(1.3)' : '') + '"/>';
  }
  var mk = '';
  if (ci && ci.day <= len){ var am = (ci.day - 0.5) / len * 2 * Math.PI; mk = '<circle cx="' + (cx + (R + 22) * Math.sin(am)).toFixed(1) + '" cy="' + (cy - (R + 22) * Math.cos(am)).toFixed(1) + '" r="5" style="fill:var(--text)"/>'; }
  var hist = (p.periods || []).slice().sort().reverse().slice(0, 6);
  return topbar('Cicle', 'avui') + '<div class="scroll">' + warn +
    '<div class="card" style="align-items:center"><svg width="240" height="240" viewBox="-10 -10 240 240" role="img" aria-label="' + (ci ? 'Dia ' + ci.day + ' de ' + len + ', ' + ci.phase : 'Cicle') + '">' + segs + mk +
      '<text x="110" y="104" text-anchor="middle" style="fill:var(--cycle);font:600 15px Inter,sans-serif">' + (ci ? 'Dia' : '') + '</text><text x="110" y="140" text-anchor="middle" style="fill:var(--text);font:600 44px \'Barlow Condensed\',Inter,sans-serif">' + (ci ? ci.day : '–') + '</text></svg>' +
      '<h2>' + (ci ? esc(ci.phase) : 'Sense dades') + '</h2><div class="row xs muted" style="gap:12px"><span class="row" style="gap:6px"><i class="sw" style="background:var(--cycle)"></i>Regla prevista</span><span class="row" style="gap:6px"><i class="sw" style="background:#6E5A8A"></i>Ovulació aprox.</span></div></div>' +
    '<button type="button" class="btn" data-act="period">Avui m’ha vingut la regla</button>' +
    '<div class="card"><span class="label">Com et trobes avui?</span>' + chipGroup('sym', ['Bé', 'Cansament', 'Dolor', 'Mal son', 'Rampes'], Lget(t).symptoms || [], true) + '<p class="muted xs">Si marques cansament o dolor, et proposarem rebaixar la sessió d’avui.</p></div>' +
    whyBox('De mitjana, el rendiment només baixa una mica (un efecte trivial) a l’inici de la fase fol·licular, i la variació entre dones és molt gran. Per això Kalyos no canvia el pla segons la fase, sinó segons com et trobes cada dia.', ['cycle'], 'moderada') +
    (hist.length ? '<div class="card"><span class="label">Últimes regles registrades</span><div class="rows">' + hist.map(function(x){ return '<div><span style="flex:1">' + fmtLong(x) + '</span></div>'; }).join('') + '</div></div>' : '') +
    '<p class="hint">Si el cicle s’allarga molt o desapareix, pot ser un senyal de poca energia disponible (RED-S). En aquest cas, parla amb un professional sanitari.</p></div>';
}
/* Avís segons la situació hormonal (anticonceptius, perimenopausa, menopausa, amenorrea). */
function cicleWarning(){
  var r = H().repro, msg = '';
  if (r === 'hormonal') msg = 'Amb anticonceptius hormonals no hi ha fases naturals: les dates de fase són orientatives. Registra el sagnat i com et trobes.';
  if (r === 'peri') msg = 'A la perimenopausa els cicles poden ser irregulars. Registra la regla i els símptomes (sufocacions, son) per veure com afecten l’entrenament.';
  if (r === 'meno') msg = 'Has indicat menopausa: el seguiment del cicle no s’aplica. Pots desactivar-lo al perfil.';
  if (amenorrhea()) msg = 'Fa més de 3 mesos sense regla. En esportistes pot ser un senyal de poca energia (REDs). Consulta un metge o dietista-nutricionista.';
  return msg ? '<div class="card warn"><p class="small">' + esc(msg) + '</p></div>' : '';
}

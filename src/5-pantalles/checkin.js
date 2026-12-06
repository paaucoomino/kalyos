/* Kalyos · Pantalla: checkin. */
function vCheckin(){
  var t = today(), c = Lget(t).checkin || {};
  if (!ckState) ckState = { step: 0, quick: !UI.ckFull, d: { bed: c.bed || '23:30', wake: c.wake || '07:00', sleepQ: c.sleepQ, fatigue: c.fatigue, soreness: c.soreness, stress: c.stress, mood: c.mood, rhr: c.rhr || '', hrv: Lget(t).hrv && Lget(t).hrv.src === 'manual' ? Lget(t).hrv.ms : '', pain: c.pain || 0, painZone: c.painZone || null } };
  var st = ckState, list = st.quick ? CK_QUICK : CK, q = list[st.step], body;
  if (q.k === 'sleep'){
    var hh = hoursBetween(st.d.bed, st.d.wake);
    body = '<div class="row" style="gap:12px"><label class="field">Me’n vaig anar a dormir<input type="time" id="ck-bed" value="' + st.d.bed + '"></label><label class="field">Em vaig llevar<input type="time" id="ck-wake" value="' + st.d.wake + '"></label></div>' +
      '<div class="card" style="align-items:center;gap:4px"><span class="num" id="ck-h" style="font-size:52px;line-height:1;color:var(--sleep)">' + (hh == null ? '–' : fmtNum(hh)) + '</span><span class="muted small">hores de son</span></div>' +
      '<button type="button" class="btn" data-act="ckNext">Següent</button>' + (st.step === 0 ? '<button type="button" class="link" style="align-self:center" data-act="' + (st.quick ? 'ckFull">Fer el check-in complet (8 preguntes)' : 'ckQuick">Tinc pressa: check-in de 2 preguntes') + '</button>' : '');
  } else if (q.k === 'rhr'){
    body = '<div style="display:flex;flex-direction:column;gap:14px"><p class="muted small">Pren-te el pols en estirat abans de llevar-te, durant 30 segons, i multiplica per 2. Si no ho has fet, salta aquest pas.</p><label class="field">Pulsacions per minut<input type="number" id="ck-rhr" class="num-in" inputmode="numeric" min="30" max="120" value="' + esc(st.d.rhr) + '" placeholder="52"></label>' +
      '<label class="field">Variabilitat cardíaca (VFC), RMSSD en ms<input type="number" id="ck-hrv" class="num-in" inputmode="decimal" min="5" max="250" value="' + esc(st.d.hrv) + '" placeholder="60"></label><p class="hint">Només si el rellotge o una app te la dona en mesurar-la al matí. Compara’t només amb tu: cada persona té uns valors diferents.</p></div><div class="grid2"><button type="button" class="btn" data-act="ckNext">Següent</button><button type="button" class="btn secondary" data-act="ckSkipRhr">Saltar</button></div>';
  } else if (q.k === 'pain'){
    body = chipGroup('ckpain', [['0', 'Cap'], ['1', 'Lleu'], ['2', 'Moderat'], ['3', 'Fort']], String(st.d.pain || 0)) +
      '<div id="ckZone" class="' + (st.d.pain ? '' : 'hidden') + '" style="display:flex;flex-direction:column;gap:8px;align-items:center"><span class="small muted" style="align-self:flex-start">Toca on et fa mal' + (st.d.painZone ? ': <b style="color:var(--text)">' + esc(st.d.painZone) + '</b>' : '') + '</span>' + bodyMap(st.d.painZone) + '</div>' +
      '<button type="button" class="btn" data-act="ckSave">Desar el check-in</button>';
  } else {
    body = '<div class="faces" role="radiogroup" aria-label="' + esc(q.q) + '">' + [1, 2, 3, 4, 5].map(function(v){
      var face = q.inv ? 6 - v : v, on = Number(st.d[q.k]) === v;
      return '<button type="button" class="face" role="radio" aria-checked="' + on + '" data-act="ckFace" data-v="' + v + '">' + faceSvg(face, 46) + '<span>' + q.l[v - 1] + '</span></button>';
    }).join('') + '</div>';
  }
  return topbar(st.quick ? 'Check-in ràpid' : 'Check-in del matí', 'avui') + '<div class="scroll" style="gap:22px">' +
    '<div style="display:flex;flex-direction:column;gap:10px"><div class="row xs muted" style="justify-content:space-between"><span>Pregunta ' + (st.step + 1) + ' de ' + list.length + '</span>' + (st.step > 0 ? '<button type="button" class="link xs" style="min-height:24px;padding:0" data-act="ckBack">‹ Enrere</button>' : '') + '</div><div class="progress"><i style="width:' + ((st.step + 1) / list.length * 100) + '%"></i></div></div>' +
    '<h1 class="ckq">' + esc(q.q) + '</h1>' + body +
    '<p class="hint">La recuperació es calcula amb les teves respostes, com fan els qüestionaris de benestar en esport. Si apuntes la variabilitat cardíaca (VFC), també la tindrem en compte; quan l’app es connecti al rellotge, s’hi afegirà sola.</p></div>';
}

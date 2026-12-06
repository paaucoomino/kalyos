/* Kalyos · Pantalla: assistent. */
function askKB(q, id){ chat.push({ q: q, id: id, pending: true }); route(); var c = chat[chat.length - 1]; setTimeout(function(){ c.pending = false; if (lastName === 'ia') route(); }, reduced() ? 0 : 700); }
function findAnswer(text){
  var n = norm(text), toks = n.split(/[^a-z0-9]+/).filter(function(x){ return x.length > 2; }), best = null, sc = 0;
  KB.forEach(function(e){
    var x = 0;
    e.k.forEach(function(k){ var nk = norm(k); if (n.indexOf(nk) >= 0) x += 3; else if (toks.some(function(t){ return t.length > 3 && (nk.indexOf(t.slice(0, 4)) === 0 || t.indexOf(nk.slice(0, 4)) === 0); })) x += 1; });
    norm(e.q).split(/[^a-z0-9]+/).forEach(function(w){ if (w.length > 4 && toks.indexOf(w) >= 0) x += 1; });
    if (x > sc){ sc = x; best = e; }
  });
  return sc >= 1 ? best : null;
}
function shortA(a){ var m = /^(.+?[.!?])\s(.+)$/.exec(a); return m ? [m[1], m[2]] : [a, '']; }
function weekQuiz(){ var wk = Math.floor(daysBetween('2026-01-05', today()) / 7); var o = []; for (var i = 0; i < 3; i++) o.push(QUIZ[(wk * 3 + i) % QUIZ.length]); return o; }
function quizHtml(){
  var q = quizState.qs[quizState.i];
  if (!q){ UI.quizWeek = monday(today()); uiSave(); return '<div style="display:flex;flex-direction:column;gap:14px;align-items:center;text-align:center"><span class="num" style="font-size:56px;line-height:1;color:var(--brand)">' + quizState.ok + '/3</span><p class="small">' + (quizState.ok === 3 ? 'Perfecte!' : 'Cada setmana n’hi ha de noves.') + '</p><button type="button" class="btn" data-act="closeSheet">Tancar</button></div>'; }
  return '<div style="display:flex;flex-direction:column;gap:12px"><span class="xs muted">Pregunta ' + (quizState.i + 1) + ' de 3</span><h3>' + esc(q[0]) + '</h3>' + q[1].map(function(o, k){ var cls = quizState.ans == null ? 'secondary' : (k === q[2] ? 'ok' : (k === quizState.ans ? 'danger' : 'secondary')); return '<button type="button" class="btn ' + cls + '" data-act="quizAns" data-v="' + k + '"' + (quizState.ans != null ? ' disabled' : '') + '>' + esc(o) + '</button>'; }).join('') +
    (quizState.ans != null ? '<button type="button" class="link" data-act="ask" data-id="' + q[3] + '">Per què? ›</button><button type="button" class="btn" data-act="quizNext">Següent</button>' : '') + '</div>';
}
function vIA(){
  var kb = function(id){ return KB.filter(function(x){ return x.id === id; })[0]; };
  UI.favs = UI.favs || [];
  var msgs = chat.map(function(c){
    var u = '<div class="bubble">' + esc(c.q) + '</div>', av = '<div class="row" style="gap:8px;align-items:center">' + logo(24) + '<span class="xs muted">Kalyos</span></div>';
    if (c.pending) return u + av + '<div class="card skel"><i style="width:92%"></i><i style="width:80%"></i><i style="width:64%"></i></div>';
    if (!c.id) return u + av + '<div class="card"><p style="font-size:16px;line-height:24px">Encara no tinc una resposta verificada per a aquesta pregunta. A l’app final buscaré a la biblioteca de fonts aprovades i, si no hi ha prou evidència, t’ho diré clarament.</p>' + evBadge('baixa') + '<span class="xs muted">Prova amb paraules com: hidrats, son, cafeïna, ferro, calor.</span></div>';
    var e = kb(c.id), sa = shortA(e.a), fav = UI.favs.indexOf(e.id) >= 0;
    return u + av + '<div class="card" style="gap:12px"><p style="font-size:17px;line-height:25px;font-weight:600">' + esc(sa[0]) + '</p>' + (sa[1] ? '<details><summary class="link" style="min-height:32px">Més detall</summary><p style="font-size:15px;line-height:22px;margin-top:6px">' + esc(sa[1]) + '</p></details>' : '') +
      '<div style="display:flex;flex-direction:column;gap:6px;padding:12px;border-radius:14px;background:var(--raised)"><span class="label">Què vol dir per a tu</span><span style="font-size:15px;line-height:22px">' + esc(e.you()) + '</span></div>' +
      '<div class="row" style="justify-content:space-between;flex-wrap:wrap">' + evBadge(e.ev) + '<button type="button" class="link" data-act="sources" data-keys="' + e.src.join(',') + '" data-ev="' + e.ev + '">Veure fonts (' + e.src.length + ') ›</button></div>' +
      '<div class="row" style="justify-content:space-between"><span class="xs muted">Revisat el ' + REVIEWED + '</span><button type="button" class="link xs" style="min-height:32px" data-act="fav" data-id="' + e.id + '" aria-pressed="' + fav + '">' + (fav ? '★ Desada' : '☆ Desar') + '</button></div>' +
      '<button type="button" class="link" style="color:var(--muted);font-weight:500;font-size:13px;text-decoration:underline" data-act="report">Aquesta resposta no és correcta</button></div>';
  }).join('');
  var dayQ = KB[daysBetween('2026-01-01', today()) % KB.length];
  var start = chat.length ? '' : '<div class="row" style="gap:12px;align-items:center">' + logo(40) + '<div><h2>Pregunta a Kalyos</h2><p class="muted xs">Només respostes amb fonts aprovades · ' + KB.length + ' temes</p></div></div>' +
    '<button type="button" class="card tap accent" data-act="ask" data-id="' + dayQ.id + '" style="text-align:left"><span class="label" style="color:var(--brand)">Pregunta del dia</span><span style="font-weight:600;font-size:16px">' + esc(dayQ.q) + '</span></button>' +
    (UI.favs.length ? '<div class="card"><span class="label">Les teves desades</span><div class="chips">' + UI.favs.map(function(id){ var e = kb(id); return e ? '<button type="button" class="chip" data-act="ask" data-id="' + id + '" style="font-size:13px">★ ' + esc(e.q) + '</button>' : ''; }).join('') + '</div></div>' : '') +
    '<div class="grid2"><button type="button" class="card tap tool" data-act="quiz">' + sIcon('quality', 22, 'var(--brand)') + '<span style="font-weight:600">Qüestionari de la setmana</span><span class="xs muted">3 preguntes' + (UI.quizWeek === monday(today()) ? ' · fet' : '') + '</span></button><a class="card tap tool" href="#mites">' + sIcon('rest', 22, 'var(--cycle)') + '<span style="font-weight:600">Mites</span><span class="xs muted">Gira les targetes</span></a></div>' +
    TOPICS.map(function(tp){ return '<div class="card"><span class="label">' + tp[0] + '</span><div class="chips">' + tp[1].map(function(id){ var e = kb(id); return e ? '<button type="button" class="chip" data-act="ask" data-id="' + id + '" style="font-size:13px;text-align:left;height:auto;min-height:40px;padding:8px 14px;line-height:18px">' + esc(e.q) + '</button>' : ''; }).join('') + '</div></div>'; }).join('') +
    '<a class="link" href="#privacitat" style="align-self:center">Com funciona l’assistent ›</a>';
  var sugg = chat.length ? '<div class="chips">' + KB.filter(function(e){ return !chat.some(function(c){ return c.id === e.id; }); }).slice(0, 3).map(function(e){ return '<button type="button" class="chip" data-act="ask" data-id="' + e.id + '" style="font-size:13px">' + esc(e.q) + '</button>'; }).join('') + '</div>' : '';
  return '<div class="top"><a href="#' + prev + '" class="link" style="font-size:15px;padding:0 8px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>Tornar</a><div class="t">Pregunta a Kalyos</div></div>' +
    '<div class="scroll" id="chat" style="padding-top:16px;gap:14px;padding-bottom:16px">' + start + msgs + sugg + '</div>' +
    '<form id="askForm" class="askbar"><label><input type="text" id="askInput" placeholder="Escriu una pregunta" aria-label="Escriu una pregunta" autocomplete="off"></label>' +
    '<button type="submit" aria-label="Enviar"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button></form>';
}
function vMites(){
  return topbar('Mites', 'ia') + '<div class="scroll"><h1>Mite o realitat?</h1><p class="muted small">Toca cada targeta per girar-la.</p>' +
    MYTHS.map(function(m, i){ return '<button type="button" class="flip" data-act="flip" aria-pressed="false"><span class="flip-in"><span class="flip-f card"><span class="label">Mite ' + (i + 1) + '</span><span style="font-weight:600;font-size:17px;line-height:24px">«' + esc(m[0]) + '»</span><span class="xs muted">Toca per veure la resposta</span></span><span class="flip-b card accent" aria-hidden="true"><span class="label" style="color:var(--brand)">Resposta</span><span style="font-size:15px;line-height:22px">' + esc(m[1]) + '</span></span></span></button>'; }).join('') + '</div>';
}

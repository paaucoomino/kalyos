/* Kalyos · Pantalla: benvinguda. */
function vBenvinguda(){
  var slides = [
    { h: 'Un sol pla per entrenar, menjar i recuperar-te.', p: 'Kalyos uneix el pla de cursa, el que menges i com descanses, i ho ajusta cada dia segons com et trobes.', art: artScore() },
    { h: 'Ciència que pots comprovar.', p: 'Cada consell porta el nivell d’evidència i les fonts, revisades per dietistes-nutricionistes i científics de l’esport.', art: artEvidence() },
    { h: 'Menjar per rendir, sense comptar calories.', p: 'Et diem cap on anar segons l’entrenament del dia. I si ho prefereixes, sense cap número.', art: artPlate() }
  ];
  return '<div class="onb">' +
    '<div class="onb-top">' + logo(32) + '<span style="font-weight:700;font-size:18px">Kalyos</span>' + (IV.active ? '<span class="pill" style="margin-left:auto">Prova</span>' : '') + '</div>' +
    '<div class="slides" id="slides" tabindex="0" role="region" aria-label="Presentació de Kalyos">' + slides.map(function(s, i){ return '<section class="slide" aria-label="' + (i + 1) + ' de 3"><div class="art">' + s.art + '</div><h1>' + s.h + '</h1><p class="muted" style="font-size:17px;line-height:26px">' + s.p + '</p></section>'; }).join('') + '</div>' +
    '<div class="dots" id="dots">' + [0, 1, 2].map(function(i){ return '<button type="button" data-act="slide" data-v="' + i + '" aria-label="Pantalla ' + (i + 1) + ' de 3"' + (i === 0 ? ' class="on"' : '') + '></button>'; }).join('') + '</div>' +
    '<div class="onb-actions"><button type="button" class="btn" data-act="onbNext" id="onbNext">Següent</button>' +
    '<button type="button" class="btn secondary" data-act="demoStart">Veure una demostració</button></div></div>';
}
function onbInit(){
  var sl = $('#slides'); if (!sl) return;
  sl.addEventListener('scroll', function(){
    var i = Math.round(sl.scrollLeft / sl.clientWidth);
    $$('#dots button').forEach(function(b, k){ b.classList.toggle('on', k === i); });
    var nb = $('#onbNext'); if (nb) nb.textContent = i === 2 ? 'Començar' : 'Següent';
  }, { passive: true });
}
function artScore(){
  return '<svg viewBox="0 0 280 210" width="100%" height="100%" aria-hidden="true"><g class="spin-slow">' +
    '<circle cx="140" cy="105" r="80" fill="none" stroke="#1C1F25" stroke-width="12"/><circle cx="140" cy="105" r="62" fill="none" stroke="#1C1F25" stroke-width="12"/><circle cx="140" cy="105" r="44" fill="none" stroke="#1C1F25" stroke-width="12"/>' +
    '<circle class="draw d1" cx="140" cy="105" r="80" fill="none" stroke-width="12" stroke-linecap="round" stroke-dasharray="390 503" transform="rotate(-90 140 105)" style="stroke:var(--recovery)"/>' +
    '<circle class="draw d2" cx="140" cy="105" r="62" fill="none" stroke-width="12" stroke-linecap="round" stroke-dasharray="300 390" transform="rotate(-90 140 105)" style="stroke:var(--sleep)"/>' +
    '<circle class="draw d3" cx="140" cy="105" r="44" fill="none" stroke-width="12" stroke-linecap="round" stroke-dasharray="150 277" transform="rotate(-90 140 105)" style="stroke:var(--strain)"/></g>' +
    '<text x="140" y="119" text-anchor="middle" font-family="Barlow Condensed,Inter,sans-serif" font-weight="600" font-size="42" style="fill:var(--recovery)">78</text></svg>';
}
function artEvidence(){
  var row = function(y, col, txt, w){ return '<rect x="' + (140 - w / 2) + '" y="' + y + '" width="' + w + '" height="40" rx="12" fill="#15181D" stroke="#23262C"/><circle cx="' + (140 - w / 2 + 22) + '" cy="' + (y + 20) + '" r="6" fill="' + col + '"/><text x="' + (140 - w / 2 + 38) + '" y="' + (y + 25) + '" font-family="Inter,sans-serif" font-size="14" font-weight="600" fill="#F2F4F7">' + txt + '</text>'; };
  return '<svg viewBox="0 0 280 210" width="100%" height="100%" aria-hidden="true">' + row(22, '#5CC98A', 'Evidència alta', 200) + row(84, '#E5C15A', 'Evidència moderada', 230) + row(146, '#8A8F98', 'Evidència baixa', 205) + '</svg>';
}
function artPlate(){
  return '<svg viewBox="0 0 280 210" width="100%" height="100%" aria-hidden="true">' +
    '<circle cx="140" cy="105" r="88" fill="#0B0D10" stroke="#23262C" stroke-width="2"/>' +
    '<path d="M140 105 L140 35 A70 70 0 0 0 140 175 Z" fill="#F2D38A"/>' +
    '<path d="M140 105 L140 35 A70 70 0 0 1 210 105 Z" fill="#E0A060"/>' +
    '<path d="M140 105 L210 105 A70 70 0 0 1 140 175 Z" fill="#7FD1A8"/>' +
    '<g stroke="#3A3F47" stroke-width="5" stroke-linecap="round"><path d="M28 50v110"/><path d="M20 50v26a8 8 0 0 0 16 0V50"/><path d="M252 50c-10 10-10 34 0 44v66"/></g></svg>';
}
function seedDemo(){
  var t = today(), rnd = (function(x){ return function(){ x = (x * 9301 + 49297) % 233280; return x / 233280; }; })(42);
  for (var i = 1; i <= 56; i++){
    var d = addDays(t, -i), wd = dow(d), wk = Math.floor(i / 7);
    var l = L(d);
    l.checkin = { sleepH: 6 + Math.round(rnd() * 6) / 2, sleepQ: 2 + Math.round(rnd() * 3), fatigue: 1 + Math.round(rnd() * 3), soreness: 1 + Math.round(rnd() * 2), mood: 3 + Math.round(rnd() * 2), pain: 0 };
    var f = 1 - wk * 0.05;
    var plan = { 1: [7, 45, 7], 2: [6, 38, 4], 3: [8, 46, 6], 6: [12, 72, 5] }[wd];
    if (plan && rnd() > 0.1) l.done = { km: r1(plan[0] * f), min: Math.round(plan[1] * f), rpe: plan[2] };
  }
  save();
}
function buildDemo(){
  var t = today(), start = addDays(monday(t), -35);
  var rd = addDays(start, 7 * 11 + 6);
  var p = { name: 'Laia', race: '21K', raceDate: rd, goal: '1:49:00', level: 'intermedi', baseKm: 26, weight: 58, days: 4, longDay: (dow(t) + 5) % 7,
    cycle: true, cycleLen: 29, cycleStart: addDays(t, -11), periods: [addDays(t, -69), addDays(t, -40), addDays(t, -11)], allergies: ['Fruits secs'], noNumbers: false,
    recent: { dist: 10, time: 3105, date: addDays(t, -38) } };
  var st = newData(p, { demo: true });
  S = st; st.plan = buildPlan(p, start);
  var x = 7, rnd = function(){ x = (x * 9301 + 49297) % 233280; return x / 233280; };
  for (var i = 56; i >= 1; i--){
    var d = addDays(t, -i), l = L(d), wd = dow(d);
    var tired = wd === 0 ? 1 : 0;
    l.checkin = { sleepH: clamp(6.5 + Math.round(rnd() * 4) / 2 - (rnd() > 0.85 ? 1.5 : 0), 5, 9), sleepQ: clamp(3 + Math.round(rnd() * 2) - (rnd() > 0.85 ? 1 : 0), 1, 5),
      fatigue: clamp(2 + tired + Math.round(rnd() * 1.4) - 1, 1, 5), soreness: clamp(1 + tired + Math.round(rnd() * 1.6), 1, 5), mood: clamp(3 + Math.round(rnd() * 2), 1, 5), pain: 0 };
    if (d >= start){
      var s = sessionFor(d);
      if (s && s.type !== 'rest' && rnd() > 0.07){
        var rpe = { easy: 3, long: 5, quality: 7, race: 9 }[s.type] + (rnd() > 0.7 ? 1 : 0);
        l.done = { km: r1(s.km * (0.96 + rnd() * 0.08)), min: Math.round(s.min * (0.95 + rnd() * 0.08)), rpe: rpe };
      } else if (s && s.type !== 'rest') l.skipped = true;
    } else {
      var pl = { 1: [6, 36, 4], 3: [7, 40, 3], 5: [6, 35, 3], 6: [11, 66, 5] }[wd];
      if (pl && rnd() > 0.12) l.done = { km: r1(pl[0] * (0.9 + rnd() * 0.2)), min: Math.round(pl[1] * (0.9 + rnd() * 0.2)), rpe: pl[2] };
    }
  }
  var yd = addDays(t, -1);
  L(yd).meals = { esmorzar: { text: 'Torrades amb tomàquet i un iogurt', tags: ['h', 'p'] }, dinar: { text: 'Arròs amb pollastre i amanida', tags: ['h', 'p', 'v'] }, berenar: { text: 'Plàtan i pa amb formatge', tags: ['h', 'p', 'v'] }, sopar: { text: 'Truita de patates i verdura', tags: ['h', 'p', 'v'] } };
  var tl = L(t);
  tl.checkin = { sleepH: 7.5, sleepQ: 4, fatigue: 2, soreness: 2, mood: 4, pain: 0 };
  tl.meals = { esmorzar: { text: 'Flocs de civada amb fruita', tags: ['h', 'v'] } };
  return st;
}
function startDemo(){ setMode('demo'); S = buildDemo(); save(); chat = []; go('avui'); toast('Demostració: la Laia prepara una mitja marató.'); }

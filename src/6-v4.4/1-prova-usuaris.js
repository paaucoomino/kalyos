/* Kalyos · Versió 4.4 (prova amb usuaris) · registre curt, el pla s’adapta i ho diu, menú setmanal. */
/* ═════════════ v4.4 · Prioritats per a la prova amb usuaris ═════════════ */

/* ── 5. Registre més curt: 4 passos, detalls després ── */
REG_TITLES = ['Quin és el teu objectiu?', 'Com corres ara?', 'Quan pots entrenar?', 'La teva salut'];
var setStep43 = setStep;
setStep = function(n){
  setStep43(n);
  $('#regCount').textContent = 'Pas ' + n + ' de 4';
  $('#regBar').style.width = (n * 25) + '%';
  $('#regNext').textContent = n === 4 ? 'Crear el meu pla' : 'Següent';
};
vRegistre = function(){ return vRegistreBase().replace('Pas 1 de 4', 'Pas 1 de 4').replace('width:20%', 'width:25%'); };

/* ── 7. Fora el que és simulat ── */
AVIAT = [
  { id: 'watch', t: 'Connexió amb el rellotge', d: 'Garmin, Apple Salut, Strava i Coros: sessions automàtiques i recuperació amb la variabilitat cardíaca.' },
  { id: 'club', t: 'Comunitat i clubs', d: 'Grups del teu club i reptes de constància, mai de pes ni de calories.' },
  { id: 'coach', t: 'Mode entrenador', d: 'Comparteix el pla amb el teu entrenador o dietista i rep els seus comentaris.' },
  { id: 'dn', t: 'Dietista-nutricionista a l’app', d: 'Consultes amb professionals col·legiats que veuen el teu pla.' },
  { id: 'str', t: 'Força guiada amb vídeos', d: 'Rutines curtes per prevenir lesions, amb la tècnica explicada pas a pas.' },
  { id: 'live', t: 'Cursa en directe al rellotge', d: 'El ritme objectiu i els avisos per als gels, al canell.' }
];
['premium', 'entrenador', 'club', 'rellotge'].forEach(function(k){ R42[k] = vAviat; });

/* ── 8. El pla s'adapta i ho diu ── */
var ADJ_TXT = { rest: 'descans en lloc de la sessió', easy: 'sessió suau en lloc d’intensa', reduce: 'una sèrie menys', cross: 'bici o natació en lloc de córrer' };
function adaptLog(fromDate, toDate){
  var p = S.profile, h = H(p), out = [];
  for (var d = fromDate; d <= toDate; d = addDays(d, 1)){
    var l = Lget(d), c = l.checkin;
    if (l.adjust && ADJ_TXT[l.adjust]){
      var why = c ? (c.pain >= 2 ? 'tenies dolor' : (recScore(c) != null && recScore(c) < 45 ? 'la recuperació era baixa' : (c.sleepH != null && c.sleepH < 6 ? 'havies dormit poc' : 'no estaves en plena forma'))) : 'ho vas demanar';
      out.push({ d: d, t: cap1(fmtDay(d)) + ': ' + ADJ_TXT[l.adjust] + ', perquè ' + why + '.' });
    }
    if (l.skipped) out.push({ d: d, t: cap1(fmtDay(d)) + ': la sessió es va deixar estar i el pla continua sense recuperar-la.' });
  }
  Object.keys(S.moves || {}).forEach(function(k){ var m = S.moves[k]; if (k >= fromDate && k <= addDays(toDate, 7) && m.kind === 'move') out.push({ d: k, t: 'La sessió del ' + fmtDay(m.from).toLowerCase() + ' s’ha mogut al ' + fmtDay(k).toLowerCase() + '.' }); });
  var pd = p.propDone && p.propDone[monday(fromDate)];
  if (pd === 'faster') out.push({ t: 'Els ritmes són 3 s/km més ràpids: les sessions de qualitat et costaven menys del previst.' });
  if (pd === 'lighter') out.push({ t: 'La setmana és un 15 % més lleugera: les sessions et costaven més del previst.' });
  if (p.lighterWeek && p.lighterWeek === monday(toDate)) out.push({ t: 'Aquesta setmana és un 15 % més lleugera, tal com vas acceptar.' });
  if (restricted(p)) out.push({ t: 'Sense intensitat alta fins que tinguis el vistiplau mèdic.' });
  if (h.inj && h.injDate){ var wks = h.inj === 1 ? 2 : (h.inj === 2 ? 3 : 4), end = addDays(h.injDate, 7 * wks); if (toDate < end || fromDate < end) out.push({ t: 'Tornada progressiva per la lesió fins al ' + fmtDay(end).toLowerCase() + '.' }); }
  if (p.illness && daysBetween(p.illness, toDate) < 7) out.push({ t: 'Mode malaltia: descans i sessions suaus.' });
  if (p.lowImpact) out.push({ t: 'Un rodatge a la setmana sense impacte, per protegir les articulacions.' });
  return out;
}
function adaptCard(){
  var t = today(), mon = monday(t);
  if (UI.adaptSeen === mon) return '';
  var last = adaptLog(addDays(mon, -7), addDays(mon, -1)), now = adaptLog(mon, t).filter(function(x){ return !x.d || x.d >= mon; });
  var items = now.concat(last).filter(function(x, i, a){ return a.findIndex(function(y){ return y.t === x.t; }) === i; }).slice(0, 4);
  var w = weekOf(t); if (!w) return '';
  var head = 'Aquesta setmana: ' + w.km + ' km, fase ' + w.phase.toLowerCase() + (w.rec ? ', setmana de descàrrega per assimilar el treball' : '') + '.';
  return '<div class="card adapt"><div class="row" style="justify-content:space-between"><span class="label" style="color:var(--brand)">El teu pla s’ha adaptat</span><button type="button" class="icon-btn sm" data-act="adaptSeen" aria-label="Tancar"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><p class="small">' + esc(head) + '</p>' +
    (items.length ? '<ul class="adlist">' + items.map(function(x){ return '<li class="small">' + esc(x.t) + '</li>'; }).join('') + '</ul>' : '<p class="small muted">La setmana passada va anar segons el previst, així que continuem amb el pla.</p>') + '</div>';
}

/* ── 9. Menú setmanal segons l'entrenament ── */
RECIPES = RECIPES.concat([
  { n: 'Fideuà de verdures amb allioli lleuger', t: 20, d: ['intens', 'llarg', 'carrega'], diet: 'veg', a: ['Gluten', 'Ou'], ing: ['Fideus', 'Brou de verdures', 'Carbassó i pebrot', 'Allioli lleuger'], s: 'Torra els fideus, afegeix el brou i les verdures i cou 10 min.' },
  { n: 'Cigrons amb bacallà i espinacs', t: 15, d: ['suau', 'descans', 'intens'], diet: 'omni', a: ['Peix'], ing: ['Cigrons cuits', 'Bacallà dessalat', 'Espinacs', 'All'], s: 'Salta l’all i els espinacs, afegeix el bacallà a trossos i els cigrons.' },
  { n: 'Arròs integral amb tonyina i tomàquet', t: 15, d: ['suau', 'intens'], diet: 'omni', a: ['Peix'], ing: ['Arròs integral', 'Tonyina en conserva', 'Tomàquet', 'Olives'], s: 'Amanida tèbia: arròs bullit, tonyina, tomàquet a daus i olives.' },
  { n: 'Truita d’espinacs amb pa amb tomàquet', t: 10, d: ['descans', 'suau'], diet: 'veg', a: ['Ou', 'Gluten'], ing: ['Ous', 'Espinacs', 'Pa', 'Tomàquet'], s: 'Salta els espinacs, qualla els ous i acompanya-ho de pa amb tomàquet.' },
  { n: 'Lluç al forn amb patata i verdures', t: 25, d: ['suau', 'descans', 'intens'], diet: 'omni', a: ['Peix'], ing: ['Lluç', 'Patata', 'Ceba i pebrot', 'Oli d’oliva'], s: 'Patata a rodanxes i verdures al forn 15 min; afegeix el lluç i 10 min més.' },
  { n: 'Macarrons amb tomàquet i gall dindi', t: 15, d: ['intens', 'llarg', 'carrega'], diet: 'omni', a: ['Gluten'], ing: ['Macarrons', 'Gall dindi picat', 'Tomàquet triturat', 'Ceba'], s: 'Sofregeix la ceba, daura el gall dindi, afegeix el tomàquet i barreja-ho amb la pasta.' },
  { n: 'Bol de quinoa, mongetes i alvocat', t: 10, d: ['suau', 'descans'], diet: 'vegan', a: [], ing: ['Quinoa', 'Mongetes cuites', 'Alvocat', 'Tomàquet'], s: 'Bull la quinoa i barreja-ho tot amb oli i llimona.' },
  { n: 'Patates amb ou i pebrot (patates a la riojana sense xoriço)', t: 25, d: ['llarg', 'intens', 'carrega'], diet: 'veg', a: ['Ou'], ing: ['Patates', 'Pebrot vermell', 'Ous', 'Pebre vermell'], s: 'Cou les patates amb el pebrot i el pebre vermell; afegeix-hi ous durs.' },
  { n: 'Escudella lleugera amb pasta', t: 20, d: ['suau', 'intens', 'llarg'], diet: 'omni', a: ['Gluten'], ing: ['Brou de carn', 'Galets', 'Pollastre desfilat', 'Verdures del brou'], s: 'Escalfa el brou, cou-hi els galets i afegeix el pollastre.' },
  { n: 'Seitons o sardines amb amanida i pa', t: 15, d: ['descans', 'suau'], diet: 'omni', a: ['Peix', 'Gluten'], ing: ['Sardines', 'Enciam i tomàquet', 'Pa', 'Llimona'], s: 'Sardines a la planxa amb amanida i pa.' },
  { n: 'Tofu al curri amb arròs', t: 20, d: ['intens', 'llarg'], diet: 'vegan', a: ['Soja'], ing: ['Tofu', 'Arròs', 'Llet de coco lleugera', 'Curri'], s: 'Salta el tofu, afegeix la llet de coco i el curri, i serveix-ho amb arròs.' },
  { n: 'Llenties estofades amb verdures', t: 20, d: ['suau', 'descans', 'intens'], diet: 'vegan', a: [], ing: ['Llenties cuites', 'Pastanaga', 'Patata', 'Ceba'], s: 'Sofregeix la ceba, afegeix les verdures, les llenties i aigua, i cou 15 min.' }
]);
var BREAKFAST = { intens: 'Torrades amb melmelada i iogurt', llarg: 'Flocs de civada amb llet, plàtan i mel', carrega: 'Pa amb melmelada, suc i plàtan', suau: 'Pa amb tomàquet i formatge fresc, i fruita', descans: 'Iogurt amb fruita i fruits secs', cursa: 'L’esmorzar que ja has provat, 3 h abans' };
var SNACK = { intens: 'Entrepà petit i fruita', llarg: 'Batut de plàtan i llet', carrega: 'Arròs amb llet o pa amb mel', suau: 'Fruita i un grapat de fruits secs', descans: 'Iogurt o fruita', cursa: 'Fruita i un entrepà de recuperació' };
var DIET_SWAP = { vegana: { 'Torrades amb melmelada i iogurt': 'Torrades amb melmelada i iogurt de soja', 'Flocs de civada amb llet, plàtan i mel': 'Flocs de civada amb beguda de soja i plàtan', 'Pa amb tomàquet i formatge fresc, i fruita': 'Pa amb tomàquet i hummus, i fruita', 'Iogurt amb fruita i fruits secs': 'Iogurt de soja amb fruita', 'Batut de plàtan i llet': 'Batut de plàtan i beguda de soja', 'Arròs amb llet o pa amb mel': 'Pa amb melmelada', 'Iogurt o fruita': 'Fruita' } };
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
var menuWeek = 0;
function vMenu(){
  var mon = addDays(monday(today()), 7 * menuWeek), m = weekMenu(mon), t = today();
  return topbar('Menú de la setmana', 'menjar') + '<div class="scroll">' +
    '<div style="display:flex;flex-direction:column;gap:6px"><span class="muted small">Segons els teus entrenaments</span><h1>Menú de la setmana</h1></div>' +
    '<div class="row" style="justify-content:space-between"><button type="button" class="link" data-act="menuWeek" data-v="-1"' + (menuWeek <= 0 ? ' disabled' : '') + '>‹ Anterior</button><span class="small muted">' + fmtDay(mon) + ' – ' + fmtDay(addDays(mon, 6)) + '</span><button type="button" class="link" data-act="menuWeek" data-v="1"' + (menuWeek >= 1 ? ' disabled' : '') + '>Següent ›</button></div>' +
    m.map(function(x){
      var di = DAY_INFO[x.dt] || DAY_INFO.suau;
      return '<div class="card menuday' + (x.d === t ? ' accent' : '') + '"><div class="row" style="justify-content:space-between;align-items:center"><span style="font-weight:700">' + cap1(fmtDay(x.d)) + '</span><span class="row xs muted" style="gap:6px">' + sIcon(sType(x.s), 16) + esc(x.s ? x.s.title.replace(/ ·.*/, '') : 'Descans') + '</span></div><span class="xs" style="color:var(--carbs)">' + esc(di.label) + '</span>' +
        '<div class="mrow"><span class="xs muted">Esmorzar</span><span class="small">' + esc(x.esmorzar) + '</span></div>' +
        (x.dinar ? '<button type="button" class="mrow tapr" data-act="recipe" data-v="' + RECIPES.indexOf(x.dinar) + '"><span class="xs muted">Dinar</span><span class="small">' + esc(x.dinar.n) + ' ›</span></button>' : '') +
        '<div class="mrow"><span class="xs muted">Berenar</span><span class="small">' + esc(x.berenar) + '</span></div>' +
        (x.sopar ? '<button type="button" class="mrow tapr" data-act="recipe" data-v="' + RECIPES.indexOf(x.sopar) + '"><span class="xs muted">Sopar</span><span class="small">' + esc(x.sopar.n) + ' ›</span></button>' : '') + '</div>';
    }).join('') +
    '<button type="button" class="btn" data-act="menuShop">Afegir la setmana a la llista de la compra</button>' +
    '<p class="muted xs">Menú orientatiu per a esportistes sans, adaptat a la teva dieta i al·lèrgies. No substitueix un dietista-nutricionista.' + (hf('dm1') || hf('dm2') || hf('renal') ? ' Amb la teva situació de salut, revisa’l amb el teu equip.' : '') + '</p></div>';
}
R42.menu = vMenu;
var vMenjar43 = vMenjar;
vMenjar = function(){
  var h = vMenjar43(), card = '<a class="card tap menucta" href="#menu"><span class="label" style="color:var(--carbs)">Nou</span><span style="font-weight:700;font-size:17px">Menú de la setmana</span><span class="small muted">Dinars i sopars segons cada entrenament, amb la llista de la compra.</span></a>';
  var k = h.indexOf('<div class="row" style="justify-content:space-between"><span class="label">El teu dia</span>');
  return k > 0 ? h.slice(0, k) + card + h.slice(k) : h + card;
};

/* ── Avui, Perfil i Progrés ── */
var vAvui43 = vAvui;
vAvui = function(){
  var h = vAvui43(); if (UI.simple || avuiOff !== 0) return h;
  var p = S.profile, extra = adaptCard();
  if (!UI.detailsAsk && !p.detailsDone) extra += '<div class="card"><span class="label">Completa el teu perfil</span><p class="small">Afegeix el cicle menstrual, les al·lèrgies i el nom quan vulguis. Ajuda a afinar el pla i el menjar.</p><div class="grid2"><button type="button" class="btn sm" data-act="editSec" data-v="5">Completar</button><button type="button" class="btn sm secondary" data-act="detailsNo">Ara no</button></div></div>';
  if (!extra) return h;
  var k = h.indexOf('<a class="card tap plan"'); if (k < 0) k = h.indexOf('<div class="wgrid">');
  return k > 0 ? h.slice(0, k) + extra + h.slice(k) : h + extra;
};
var vPerfil43b = vPerfil;
vPerfil = function(){
  var h = vPerfil43b();
  ['premium', 'entrenador', 'club', 'rellotge'].forEach(function(k){ h = h.replace(new RegExp('<a href="#' + k + '">[\\s\\S]*?<\\/a>'), ''); });
  h = h.replace('<a href="#privacitat">', '<a href="#aviat">' + sIcon('race', 18, 'var(--muted)') + '<span style="flex:1">Pròximament</span><span class="chev">›</span></a><a href="#privacitat">');
  h = h.replace('<span class="label">Objectiu corporal (opcional)</span>', '<span class="label">Edat, sexe i alçada</span>')
       .replace(/<p class="small muted">Desactivat per defecte\.[\s\S]*?<\/p>/, '')
       .replace(/<p class="small" style="color:var\(--ev-mod\)">[^<]*<\/p>/, '')
       .replace(/<div class="chips"[^>]*data-group="pbody"[\s\S]*?<\/div>/, '')
       .replace('<div class="small muted">Edat i sexe (opcional, per afinar els càlculs)</div>', '');
  return h;
};
var vProgres44 = vProgres;
vProgres = function(){ return vProgres44().replace('<span class="ptag">Premium</span>', ''); };
var vEntrenar44 = vEntrenar;
vEntrenar = function(){
  var h = vEntrenar44(), mon = monday(today()), items = adaptLog(addDays(mon, -7), today()).slice(0, 3);
  if (!items.length) return h;
  var card = '<div class="card adapt"><span class="label" style="color:var(--brand)">Ajustos recents</span><ul class="adlist">' + items.map(function(x){ return '<li class="small">' + esc(x.t) + '</li>'; }).join('') + '</ul></div>';
  var k = h.indexOf('<div class="card"'); return k > 0 ? h.slice(0, k) + card + h.slice(k) : h;
};

/* ── Accions ── */
function handleV44(act, a){
  switch (act){
    case 'adaptSeen': UI.adaptSeen = monday(today()); uiSave(); route(); return true;
    case 'detailsNo': UI.detailsAsk = true; uiSave(); route(); return true;
    case 'menuWeek': menuWeek = clamp(menuWeek + Number(a.getAttribute('data-v')), 0, 1); route(); return true;
    case 'menuShop': {
      var m = weekMenu(addDays(monday(today()), 7 * menuWeek)), n = 0; S.shopping = S.shopping || [];
      m.forEach(function(x){ [x.dinar, x.sopar].forEach(function(r){ if (r) r.ing.forEach(function(i){ if (!S.shopping.some(function(y){ return y.n === i; })){ S.shopping.push({ n: i, ok: false }); n++; } }); }); });
      save(); buzzOk(); toast(n + ' ingredients afegits a la llista.'); go('compra'); return true;
    }
    case 'saveSec': if (Number(a.getAttribute('data-v')) === 5) S.profile.detailsDone = true; return false;
    case 'regNext': {
      var r = readProfile({}); var errs = r.errors.filter(function(x){ return x.s === regStep; });
      if (errs.length) return showErr(errs), true;
      if (regStep < 4){ buzz(8); setStep(regStep + 1); return true; }
      var rest = r.errors.filter(function(x){ return x.s <= 4; });
      if (rest.length){ setStep(rest[0].s); showErr(rest.filter(function(x){ return x.s === regStep; })); return true; }
      doCreate(r.p); return true;
    }
  }
  return false;
}
if (S && S.profile && S.profile.bodyGoal){ S.profile.bodyGoal = null; try { save(); } catch (e) {} }

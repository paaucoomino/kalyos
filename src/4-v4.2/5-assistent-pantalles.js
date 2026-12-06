/* Kalyos · Versió 4.2 · assistent, mites, compartir, privadesa, medalles, progrés i perfil. */
/* ── Resultats dels assistents: més preguntes, mites, qüestionari ── */
SRC.ioc = SRC.ioc || { t: 'IOC consensus statement: dietary supplements and the high-performance athlete.', c: 'Maughan RJ, Burke LM, Dvorak J, et al. Br J Sports Med. 2018;52(7):439-455. PMID: 29540367', u: 'https://pubmed.ncbi.nlm.nih.gov/29540367/' };
SRC.reds = { t: 'IOC consensus statement on Relative Energy Deficiency in Sport (REDs) 2023.', c: 'Mountjoy M, Ackerman KE, Bailey DM, et al. Br J Sports Med. 2023;57(17):1073-1097. PMID: 37752011', u: 'https://pubmed.ncbi.nlm.nih.gov/37752011/' };
SRC.hydr = { t: 'American College of Sports Medicine position stand. Exercise and fluid replacement.', c: 'Sawka MN, Burke LM, Eichner ER, et al. Med Sci Sports Exerc. 2007;39(2):377-390. PMID: 17277604', u: 'https://pubmed.ncbi.nlm.nih.gov/17277604/' };
SRC.stretch = { t: 'Stretching to prevent or reduce muscle soreness after exercise.', c: 'Herbert RD, de Noronha M, Kamper SJ. Cochrane Database Syst Rev. 2011;(7):CD004577. PMID: 21735398', u: 'https://pubmed.ncbi.nlm.nih.gov/21735398/' };
var cap1 = function(s){ return s.charAt(0).toUpperCase() + s.slice(1); };
var KB_EXTRA = [
  { id: 'hydr', k: ['aigua', 'hidrat', 'beure', 'set', 'sals', 'sodi'], q: 'Quanta aigua he de beure quan corro?', ev: 'alta', src: ['hydr'], a: 'Beure segons la set funciona bé en la majoria de sessions. L’objectiu és no perdre més d’un 2 % del pes corporal en suor. En sessions de més d’una hora amb calor, les begudes amb sal ajuden.', you: function(){ var w = S.profile.weight || 65; return 'Per a tu, un 2 % del pes són uns ' + fmtNum(r1(w * 0.02)) + ' kg. Pesa’t abans i després d’una tirada llarga per saber quant suaes.'; } },
  { id: 'stretch', k: ['estirament', 'estirar', 'agulletes', 'flexibilitat'], q: 'Els estiraments eviten les agulletes?', ev: 'alta', src: ['stretch', 'strength'], a: 'No. Els estiraments abans o després de córrer gairebé no redueixen les agulletes. Per prevenir lesions, el que té més evidència és la força.', you: function(){ return 'Si t’agrada estirar, fes-ho, però no et saltis la força de 20 minuts del pla.'; } },
  { id: 'iron', k: ['ferro', 'anemia', 'cansament', 'ferritina'], q: 'He de prendre ferro?', ev: 'alta', src: ['ioc'], a: 'Només si una analítica mostra un dèficit. Les corredores hi tenen més risc per la menstruació. Un excés de ferro és perjudicial, així que no en prenguis pel teu compte.', you: function(){ return S.profile.cycle ? 'Com que tens la regla, si et notes cansada sense motiu, demana una analítica amb ferritina.' : 'Si et notes cansat sense motiu durant setmanes, demana una analítica.'; } },
  { id: 'reds', k: ['energia', 'menjar poc', 'deficit', 'reds', 'regla', 'amenorrea'], q: 'Què passa si menjo poc i entreno molt?', ev: 'alta', src: ['reds'], a: 'Si menges menys del que gastes durant molt de temps, el cos estalvia energia: pots perdre la regla, debilitar els ossos, lesionar-te més i rendir pitjor. Se’n diu deficiència relativa d’energia en l’esport.', you: function(){ return 'Si et passa alguna d’aquestes coses, consulta un dietista-nutricionista o un metge de l’esport.'; } },
  { id: 'night', k: ['nit', 'sopar', 'tard', 'dormir', 'abans de dormir'], q: 'Què sopo si entreno al vespre?', ev: 'moderada', src: ['protein', 'nutri'], a: 'Un sopar amb hidrats, proteïna i verdura ajuda a recuperar i no perjudica el son. Evita els àpats molt grassos just abans d’anar a dormir.', you: function(){ return 'Per exemple: ' + food('post') + '.'; } },
  { id: 'fasted', k: ['deju', 'dejú', 'sense esmorzar', 'mati', 'matí'], q: 'Puc córrer en dejú?', ev: 'moderada', src: ['carbs'], a: 'Per a rodatges suaus i curts, sí, si et trobes bé. Per a sèries o tirades llargues, millor menjar abans: rendiràs més i et recuperaràs millor.', you: function(){ var s = sessionFor(today()); return s && (s.type === 'quality' || s.type === 'long') ? 'Avui tens una sessió exigent: menja una mica abans.' : 'Avui pots fer-ho si et ve de gust.'; } },
  { id: 'alc', k: ['alcohol', 'cervesa', 'vi', 'festa'], q: 'L’alcohol afecta la recuperació?', ev: 'moderada', src: ['sleep'], a: 'Sí. Empitjora la qualitat del son i pot alentir la recuperació muscular, sobretot si en beus molt després d’entrenar.', you: function(){ return 'Si beus, fes-ho lluny de les sessions clau i beu aigua.'; } },
  { id: 'shoes', k: ['sabatilles', 'calçat', 'placa', 'carboni'], q: 'Les sabatilles amb placa de carboni ajuden?', ev: 'moderada', src: ['polar'], a: 'Les sabatilles amb placa i escuma nova milloren l’economia de cursa uns pocs punts percentuals en molts corredors. Per entrenar cada dia no calen.', you: function(){ return 'Si en vols, prova-les en una tirada llarga abans de la cursa.'; } },
  { id: 'cold', k: ['fred', 'gel', 'bany', 'crioterapia'], q: 'Els banys de gel ajuden a recuperar?', ev: 'moderada', src: ['sleep'], a: 'Poden reduir les molèsties a curt termini, però si en fas sovint després de la força poden frenar una part de l’adaptació. Dormir bé és el que més ajuda.', you: function(){ return 'No són necessaris. Si en vols fer, reserva’ls per a després de la cursa.'; } },
  { id: 'pain', k: ['dolor', 'genoll', 'tibia', 'molestia', 'molèstia'], q: 'Puc córrer amb una molèstia?', ev: 'moderada', src: ['strength', 'progress'], a: 'Si el dolor és lleu, no canvia la manera de córrer i no empitjora durant la sessió, normalment es pot córrer suau. Si és fort, empitjora o dura més de 3 dies, para i consulta un fisioterapeuta.', you: function(){ var c = Lget(today()).checkin; return c && c.pain ? 'Avui has indicat dolor: el pla ja t’ha proposat ajustar la sessió.' : 'Avui no has indicat dolor.'; } },
  { id: 'warm', k: ['escalfar', 'escalfament', 'abans de correr'], q: 'Per què he d’escalfar abans de les sèries?', ev: 'moderada', src: ['polar'], a: 'L’escalfament puja la temperatura dels músculs i prepara el cor i els pulmons. A les sèries, ajuda a arribar al ritme sense que la primera repetició et costi el doble.', you: function(){ return 'Al mode en directe de les sessions de qualitat tens un escalfament guiat.'; } },
  { id: 'heat', k: ['calor', 'estiu', 'temperatura'], q: 'Com corro quan fa calor?', ev: 'alta', src: ['hydr'], a: 'Amb calor el cor treballa més al mateix ritme. Corre a primera hora, baixa el ritme i guia’t per les sensacions. Beu i afegeix sal a les sessions llargues.', you: function(){ return 'Si fa calor, és normal que els ritmes suaus et surtin uns segons més lents.'; } },
  { id: 'veg', k: ['vegetaria', 'vega', 'vegetarià', 'vegà', 'proteina vegetal'], q: 'Puc rendir bé sent vegetarià o vegà?', ev: 'moderada', src: ['nutri', 'protein'], a: 'Sí, si l’alimentació està ben planificada. Cal vigilar la proteïna, el ferro, el calci i la vitamina B12, que en una dieta vegana s’ha de suplementar.', you: function(){ return S.profile.diet === 'vegana' ? 'Com que menges vegà, assegura’t que prens vitamina B12.' : 'Si ho fas, combina llegums i cereals i parla amb un dietista-nutricionista.'; } },
  { id: 'carbload', k: ['carrega', 'càrrega', 'carbo loading', 'abans de la cursa'], q: 'Què és la càrrega d’hidrats?', ev: 'alta', src: ['carbs'], a: 'Menjar unes 10–12 g d’hidrats per kg durant 36–48 hores abans d’una cursa de més de 90 minuts. Omple els dipòsits de glucogen i ajuda a mantenir el ritme al final.', you: function(){ return S.profile.race === '21K' || S.profile.race === '42K' ? 'Per a la teva cursa té sentit. Al pla de cursa en tens exemples.' : 'Per a un ' + RACE_LABEL[S.profile.race] + ' no cal: n’hi ha prou amb menjar normal i ric en hidrats el dia abans.'; } },
  { id: 'gi', k: ['estomac', 'estómac', 'panxa', 'diarrea', 'gels'], q: 'Els gels em fan mal de panxa. Què faig?', ev: 'moderada', src: ['carbs'], a: 'L’intestí s’entrena. Pren hidrats a les tirades llargues de manera regular, començant per poca quantitat, i ves pujant. Evita la fibra i el greix abans de córrer.', you: function(){ return 'Prova a la teva pròxima tirada llarga amb mig gel cada 30 minuts.'; } },
  { id: 'rest', k: ['descans', 'dia lliure', 'no correr'], q: 'Per què hi ha dies de descans?', ev: 'moderada', src: ['polar', 'progress'], a: 'És quan el cos s’adapta a l’entrenament. Sense descans, l’esforç s’acumula i augmenta el risc de lesió.', you: function(){ return 'Pots caminar o fer mobilitat suau els dies de descans.'; } },
  { id: 'hr', k: ['pulsacions', 'pols', 'freqüència', 'frequencia', 'cardio'], q: 'Què em diu el pols en repòs?', ev: 'baixa', src: ['srpe'], a: 'Si el pols en repòs del matí està clarament per sobre del teu habitual diversos dies, pot indicar cansament, estrès o que estàs a punt de posar-te malalt. Un sol dia no vol dir res.', you: function(){ var v = []; for (var i = 0; i < 14; i++){ var c = Lget(addDays(today(), -i)).checkin; if (c && c.rhr) v.push(Number(c.rhr)); } return v.length ? 'El teu pols mitjà dels últims dies és de ' + Math.round(avg(v)) + ' pulsacions.' : 'Pots apuntar el pols al check-in per veure la teva tendència.'; } },
  { id: 'weight', k: ['pes', 'aprimar', 'perdre pes', 'greix', 'composicio'], q: 'Puc perdre pes mentre preparo una cursa?', ev: 'moderada', src: ['wloss', 'reds'], a: 'Es pot, però a poc a poc: com a molt mig quilo per setmana, amb prou proteïna i sense retallar mai els dies intensos. Si baixes massa ràpid, perds múscul i rendiment.', you: function(){ return S.profile.bodyGoal ? 'Tens activat un objectiu de pes: la pantalla Menjar ja ho té en compte.' : 'Si ho vols, pots activar-ho al perfil. Et recomanem fer-ho amb un dietista-nutricionista.'; } },
  { id: 'women', k: ['dona', 'corredora', 'menstrual', 'anticonceptius'], q: 'Les dones han d’entrenar diferent?', ev: 'moderada', src: ['cycle', 'reds'], a: 'Els principis d’entrenament són els mateixos. La fase del cicle té un efecte petit i molt variable en el rendiment, per això Kalyos s’adapta als símptomes i no a la fase.', you: function(){ return S.profile.cycle ? 'Al registre del cicle pots apuntar com et trobes cada dia.' : 'Si tens la regla, pots activar el seguiment del cicle al perfil.'; } }
];
KB_EXTRA.forEach(function(e){ if (!KB.some(function(x){ return x.id === e.id; })) KB.push(e); });
TOPICS = [['Entrenament', ['z2', 'prog', 'taper', 'inj', 'warm', 'rest', 'pain']], ['Menjar', ['pre', 'post', 'prot', 'dur', 'caf', 'hydr', 'carbload', 'gi', 'fasted', 'night', 'veg', 'weight']], ['Descans', ['sleep', 'cold', 'alc', 'hr']], ['Salut', ['iron', 'reds', 'women', 'cyc']], ['Material', ['shoes', 'heat']]];
var MYTHS = [
  ['Els estiraments eviten les lesions.', 'Fals. La força és el que té més evidència per prevenir lesions.', 'stretch'],
  ['Si no sues, no t’has esforçat.', 'Fals. La suor depèn sobretot de la calor i de cada persona.', 'hydr'],
  ['Els hidrats engreixen.', 'Fals. Són el combustible principal de les sessions intenses. El que compta és el total del dia.', 'carbs'],
  ['Cal córrer cada dia per millorar.', 'Fals. El descans és quan el cos s’adapta.', 'polar'],
  ['La proteïna només cal si fas peses.', 'Fals. Els corredors en necessiten 1,4–2,0 g/kg per recuperar-se.', 'protein'],
  ['Perdre la regla és normal si entrenes molt.', 'Fals. Pot ser un senyal de poca energia. Consulta un professional.', 'reds']
];
var QUIZ = [
  ['Quanta cafeïna millora el rendiment?', ['1 mg/kg', '3–6 mg/kg', '12 mg/kg'], 1, 'caf'],
  ['Quants hidrats per hora en una tirada de 2 hores?', ['Cap', '30–60 g', '150 g'], 1, 'dur'],
  ['Què prevé més les lesions?', ['Estirar', 'La força', 'Les sabatilles'], 1, 'inj'],
  ['Quant pot pujar el volum d’una setmana a l’altra?', ['Al voltant d’un 10 %', 'Un 50 %', 'El doble'], 0, 'prog'],
  ['Quina proteïna necessita un corredor?', ['0,5 g/kg', '1,4–2,0 g/kg', '4 g/kg'], 1, 'prot'],
  ['Com s’ha de fer la majoria del volum?', ['A ritme suau', 'A ritme de cursa', 'Molt ràpid'], 0, 'z2'],
  ['Quan cal beure?', ['Segons la set', 'Mai durant la sessió', '2 litres cada hora'], 0, 'hydr'],
  ['Què passa si menges poc durant mesos?', ['Res', 'Rendeixes més', 'Risc per a la salut i el rendiment'], 2, 'reds'],
  ['Quan es fa la càrrega d’hidrats?', ['El mateix matí', '1–2 dies abans', 'Una setmana abans'], 1, 'carbload']
];
function weekQuiz(){ var wk = Math.floor(daysBetween('2026-01-05', today()) / 7); var o = []; for (var i = 0; i < 3; i++) o.push(QUIZ[(wk * 3 + i) % QUIZ.length]); return o; }
var quizState = null;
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
function quizHtml(){
  var q = quizState.qs[quizState.i];
  if (!q){ UI.quizWeek = monday(today()); uiSave(); return '<div style="display:flex;flex-direction:column;gap:14px;align-items:center;text-align:center"><span class="num" style="font-size:56px;line-height:1;color:var(--brand)">' + quizState.ok + '/3</span><p class="small">' + (quizState.ok === 3 ? 'Perfecte!' : 'Cada setmana n’hi ha de noves.') + '</p><button type="button" class="btn" data-act="closeSheet">Tancar</button></div>'; }
  return '<div style="display:flex;flex-direction:column;gap:12px"><span class="xs muted">Pregunta ' + (quizState.i + 1) + ' de 3</span><h3>' + esc(q[0]) + '</h3>' + q[1].map(function(o, k){ var cls = quizState.ans == null ? 'secondary' : (k === q[2] ? 'ok' : (k === quizState.ans ? 'danger' : 'secondary')); return '<button type="button" class="btn ' + cls + '" data-act="quizAns" data-v="' + k + '"' + (quizState.ans != null ? ' disabled' : '') + '>' + esc(o) + '</button>'; }).join('') +
    (quizState.ans != null ? '<button type="button" class="link" data-act="ask" data-id="' + q[3] + '">Per què? ›</button><button type="button" class="btn" data-act="quizNext">Següent</button>' : '') + '</div>';
}

/* ── Targetes per compartir (9:16) ── */
function shareCanvas(kind){
  var c = document.createElement('canvas'); c.width = 1080; c.height = 1920; var x = c.getContext('2d');
  var g = x.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#16203F'); g.addColorStop(1, '#0A0B0D'); x.fillStyle = g; x.fillRect(0, 0, 1080, 1920);
  var p = S.profile, big = '', unit = '', l1 = '', l2 = '';
  if (kind === 'sessio'){ var d = Lget(today()).done || {}; var s = sessionFor(today()); big = fmtNum(d.km || 0); unit = 'km'; l1 = s ? s.title : 'Sessió'; l2 = (d.min || 0) + ' min · esforç ' + (d.rpe || '–') + '/10'; }
  else if (kind === 'setmana'){ var w = weekOf(today()), st = w ? weekStats(w) : { km: 0, done: 0, planned: 0 }; big = fmtNum(r1(st.km)); unit = 'km'; l1 = 'La meva setmana'; l2 = st.done + ' de ' + st.planned + ' sessions'; }
  else if (kind === 'cursa'){ big = p.raceResult || '–'; unit = ''; l1 = RACE_LABEL[p.race]; l2 = fmtLong(p.raceDate); }
  else { var md = medalsList().filter(function(m){ return m.ok; }).pop(); big = '★'; unit = ''; l1 = md ? md.t : 'Medalla'; l2 = 'Nova medalla a Kalyos'; }
  x.fillStyle = '#5A7DF0'; x.beginPath(); x.arc(540, 820, 330, 0, Math.PI * 2); x.lineWidth = 34; x.strokeStyle = '#5A7DF0'; x.stroke();
  x.textAlign = 'center'; x.fillStyle = '#F2F4F7';
  x.font = '600 ' + (String(big).length > 5 ? 150 : 230) + 'px "Barlow Condensed", Inter, sans-serif'; x.fillText(big, 540, 880);
  if (unit){ x.font = '500 64px Inter, sans-serif'; x.fillStyle = '#A7ADB6'; x.fillText(unit, 540, 980); }
  x.fillStyle = '#F2F4F7'; x.font = '700 76px Inter, sans-serif'; x.fillText(l1.length > 26 ? l1.slice(0, 25) + '…' : l1, 540, 1340);
  x.fillStyle = '#A7ADB6'; x.font = '500 52px Inter, sans-serif'; x.fillText(l2, 540, 1430);
  x.fillStyle = '#F2F4F7'; x.font = '700 60px Inter, sans-serif'; x.fillText('Kalyos', 540, 1780);
  return c;
}
function shareSheet(kind){
  var c = shareCanvas(kind), url = c.toDataURL('image/png');
  openSheet('Compartir', '<div style="display:flex;flex-direction:column;gap:12px;align-items:center"><img src="' + url + '" alt="Targeta per compartir" style="width:58%;border-radius:16px;box-shadow:0 8px 30px rgba(0,0,0,.4)"><div class="chips" style="justify-content:center">' + [['sessio', 'Sessió'], ['setmana', 'Setmana'], ['medalla', 'Medalla'], ['cursa', 'Cursa']].map(function(k){ return '<button type="button" class="chip" data-act="shareCard" data-v="' + k[0] + '" aria-pressed="' + (k[0] === kind) + '">' + k[1] + '</button>'; }).join('') + '</div><button type="button" class="btn" data-act="shareGo" data-v="' + kind + '">Compartir a les stories</button><p class="muted xs">Format 9:16. Si el mòbil no permet compartir des d’aquí, mantén premuda la imatge per desar-la.</p></div>');
}

/* ── Pantalles: privadesa, informe, qui som, FAQ, resultats ── */
function vPrivacitat(){
  return topbar('Privadesa i IA', 'perfil') + '<div class="scroll"><h1>Les teves dades</h1>' +
    '<div class="card"><span class="label">Què guardem</span><p class="small">En aquest prototip, tot es guarda només al teu mòbil. A l’app final, les dades de salut (son, dolor, cicle) es xifraran i mai es vendran ni es faran servir per a publicitat.</p></div>' +
    '<div class="card"><span class="label">Què pots fer</span><p class="small">Descarregar-les, copiar-ne una còpia de seguretat, importar-les en un altre mòbil o esborrar-les quan vulguis, des del perfil.</p><button type="button" class="btn sm secondary" data-act="backup">Còpia de seguretat</button></div>' +
    '<div class="card"><span class="label">Com funciona l’assistent</span><p class="small">Les respostes surten d’una biblioteca de textos basats en estudis científics (sobretot de PubMed). L’assistent no s’inventa res: si no té resposta verificada, t’ho diu. Cada resposta mostra el nivell d’evidència i les fonts.</p><p class="small muted">Última revisió: ' + REVIEWED + '.</p></div>' +
    '<div class="card"><span class="label">No és un producte sanitari</span><p class="small">Kalyos no diagnostica ni tracta malalties. Davant de dolor persistent o qualsevol dubte de salut, consulta un professional.</p></div></div>';
}
function reportText(){
  var p = S.profile, t = today(), w = weekOf(t), lines = [], km = 0, n = 0, rpe = [], rec = [], pains = [];
  for (var i = 0; i < 14; i++){ var d = addDays(t, -i), l = Lget(d); if (l.done){ n++; km += Number(l.done.km) || 0; rpe.push(l.done.rpe); } var r = recScore(l.checkin); if (r != null) rec.push(r); if (l.checkin && l.checkin.pain) pains.push(fmtDay(d) + ' (' + (l.checkin.painZone || 'sense zona') + ')'); }
  lines.push('Informe Kalyos · ' + (p.name || 'Corredor/a') + ' · ' + fmtLong(t));
  lines.push('Objectiu: ' + RACE_LABEL[p.race] + ' el ' + fmtLong(p.raceDate) + (w ? ' · setmana ' + (w.i + 1) + ' de ' + S.plan.n + ' (' + w.phase + ')' : ''));
  lines.push('Últims 14 dies: ' + n + ' sessions, ' + fmtNum(r1(km)) + ' km, esforç mitjà ' + (rpe.length ? fmtNum(r1(avg(rpe))) : '–') + '/10.');
  lines.push('Recuperació mitjana: ' + (rec.length ? Math.round(avg(rec)) : '–') + '/100.');
  lines.push('Molèsties: ' + (pains.length ? pains.join(', ') : 'cap') + '.');
  var meals = 0, full = 0; for (var j = 0; j < 7; j++){ var lm = Lget(addDays(t, -j)).meals; if (lm) MEALS.forEach(function(m){ var e = mealEval(lm[m[0]]); if (e){ meals++; if (e[0] === 'Plat complet!') full++; } }); }
  lines.push('Menjar (7 dies): ' + meals + ' àpats registrats, ' + full + ' complets.');
  return lines.join('\n');
}
function vInforme(){ return topbar('Informe', 'progres') + '<div class="scroll"><h1>Informe per al teu entrenador o dietista</h1><div class="card"><pre class="report">' + esc(reportText()) + '</pre></div><button type="button" class="btn" data-act="copyReport">Copiar l’informe</button><p class="muted xs">Envia’l per missatge o correu. No conté dades del cicle.</p></div>'; }
function vQuiSom(){
  return topbar('Qui som', 'perfil') + '<div class="scroll"><h1>Qui hi ha darrere de Kalyos</h1>' +
    [['P', 'Pau Comino', 'Fundador · Nutrició Humana i Dietètica'], ['?', 'Cofundador/a tècnic/a', 'Busquem CTO'], ['?', 'Científic/a de l’esport', 'Busquem soci/a'], ['?', 'Comitè científic', 'Dietistes, fisioterapeutes i metges de l’esport']].map(function(x){ return '<div class="card row" style="flex-direction:row;gap:14px;align-items:center"><span class="avatar" style="--ring:var(--brand)"><span>' + x[0] + '</span></span><div><b>' + esc(x[1]) + '</b><p class="xs muted">' + esc(x[2]) + '</p></div></div>'; }).join('') +
    '<div class="card"><span class="label">La nostra idea</span><p class="small">Una app que uneix entrenament, menjar i descans, amb ciència de veritat i sense obsessions amb el pes ni les calories.</p></div></div>';
}
var FAQ = [['Com es calcula la puntuació del dia?', 'Amb el check-in: son, cansament, cames, estrès i ànim. Si indiques dolor, baixa. Toca la puntuació a Avui per veure-ho en detall.'], ['Què passa si em salto una sessió?', 'L’endemà Kalyos et pregunta què vols fer: moure-la a un dia lliure o deixar-la estar.'], ['Puc canviar els dies d’entrenament?', 'Sí. A cada sessió tens «Canviar de dia», i al perfil pots canviar els dies de la setmana.'], ['Les dades són segures?', 'En aquest prototip només es guarden al teu mòbil. Pots esborrar-les quan vulguis.'], ['Necessito un rellotge?', 'No. Kalyos funciona amb el que li expliques. El rellotge serà un extra.'], ['Kalyos substitueix un dietista o un entrenador?', 'No. T’ajuda el dia a dia i et pot preparar un informe per compartir-lo amb ells.']];
function vFAQ(){ return topbar('Preguntes freqüents', 'perfil') + '<div class="scroll"><h1>Preguntes freqüents</h1>' + FAQ.map(function(f){ return '<details class="card"><summary style="font-weight:600;cursor:pointer;min-height:28px">' + esc(f[0]) + '</summary><p class="small" style="margin-top:8px">' + esc(f[1]) + '</p></details>'; }).join('') + '</div>'; }
function npsOf(list){ var v = list.map(function(x){ return x.answers && x.answers.nps; }).filter(function(x){ return x != null; }); if (!v.length) return null; var pro = v.filter(function(x){ return x >= 9; }).length, det = v.filter(function(x){ return x <= 6; }).length; return Math.round((pro - det) / v.length * 100); }
function vResultats(){
  var L0 = IV.list, n = L0.length, likes = {}, pay = {}, wu = [], tt = {};
  L0.forEach(function(x){ var a = x.answers || {}; (a.likes || []).forEach(function(k){ likes[k] = (likes[k] || 0) + 1; }); if (a.pay) pay[a.pay] = (pay[a.pay] || 0) + 1; if (a.wouldUse) wu.push(a.wouldUse); (x.tasks || []).forEach(function(tk){ if (tk.ms != null){ (tt[tk.i] = tt[tk.i] || []).push(tk.ms / 1000); } }); });
  var bar = function(obj, lab){ var mx = Math.max.apply(null, Object.keys(obj).map(function(k){ return obj[k]; }).concat([1])); return Object.keys(obj).sort(function(a, b){ return obj[b] - obj[a]; }).map(function(k){ return '<div class="hbar"><span class="small">' + esc(lab ? lab(k) : k) + '</span><i style="width:' + (obj[k] / mx * 100) + '%"></i><b class="num">' + obj[k] + '</b></div>'; }).join(''); };
  var nps = npsOf(L0);
  return topbar('Resultats', 'perfil') + '<div class="scroll"><h1>Resultats de les entrevistes</h1>' +
    (n ? '<div class="grid2"><div class="card" style="gap:4px"><span class="label">Entrevistes</span><span class="num" style="font-size:40px;line-height:1">' + n + '</span></div><div class="card" style="gap:4px"><span class="label">NPS</span><span class="num" style="font-size:40px;line-height:1;color:' + (nps == null ? 'var(--muted)' : (nps >= 30 ? 'var(--up)' : 'var(--ev-mod)')) + '">' + (nps == null ? '–' : nps) + '</span></div></div>' +
      '<div class="card"><span class="label">La farien servir (1–5)</span><span class="num" style="font-size:34px">' + (wu.length ? fmtNum(r1(avg(wu))) : '–') + '</span></div>' +
      '<div class="card"><span class="label">El que més agrada</span>' + (bar(likes) || '<p class="small muted">Sense dades</p>') + '</div>' +
      '<div class="card"><span class="label">Quant pagarien</span>' + (bar(pay, function(k){ var f = PAY.filter(function(p){ return p[0] === k; })[0]; return f ? f[1] : k; }) || '<p class="small muted">Sense dades</p>') + '</div>' +
      '<div class="card"><span class="label">Temps per tasca</span><div class="rows">' + IV_TASKS.map(function(tk, i){ var a = tt[i]; return '<div><span style="flex:1" class="small">' + esc(tk) + '</span><span class="num">' + (a ? Math.round(avg(a)) + ' s' : '–') + '</span></div>'; }).join('') + '</div></div>' +
      '<button type="button" class="btn sm secondary" data-act="ivCopy">Copiar totes les dades</button>'
      : '<div class="card" style="align-items:center;text-align:center">' + emptyArt('ring') + '<p class="small muted">Encara no hi ha entrevistes guardades.</p><a class="btn sm" href="#entrevista" style="max-width:240px">Començar-ne una</a></div>') + '</div>';
}

/* ── Entrevistes: tasques guiades i NPS ── */
var IV_TASKS = ['Troba quina sessió toca demà', 'Fes el check-in del matí', 'Mira què has de menjar abans d’entrenar', 'Pregunta a Kalyos sobre la cafeïna'];
function ivTaskBar(){
  var a = IV.active; if (!a || !S || !S.profile) return '';
  a.tasks = a.tasks || []; var i = a.tasks.length; if (i >= IV_TASKS.length) return '';
  if (!a.taskStart) a.taskStart = Date.now();
  return '<div class="ivtask" role="status"><span class="xs muted">Tasca ' + (i + 1) + ' de ' + IV_TASKS.length + '</span><b class="small">' + esc(IV_TASKS[i]) + '</b><div class="row" style="gap:8px"><button type="button" class="btn sm" data-act="taskDone">Fet</button><button type="button" class="btn sm secondary" data-act="taskSkip">No ho trobo</button></div></div>';
}
var vEnquestaBase = vEnquesta;
vEnquesta = function(){
  var h = vEnquestaBase();
  var nps = '<div class="card"><span class="label">Recomanaries Kalyos a un amic que corre? (0–10)</span><div class="nps" data-group="nps">' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function(v){ return '<button type="button" class="chip" data-val="' + v + '" aria-pressed="false">' + v + '</button>'; }).join('') + '</div><div class="row xs muted" style="justify-content:space-between"><span>Gens probable</span><span>Molt probable</span></div></div>';
  return h.replace('<div class="card"><span class="label">Sobre tu (opcional)</span>', nps + '<div class="card"><span class="label">Sobre tu (opcional)</span>');
};
var ivFinishBase = ivFinish;
ivFinish = function(ans){ var a = IV.active; if (a){ var v = groupVal('nps'); ans.nps = v == null ? null : Number(v); a.tasks = a.tasks || []; } ivFinishBase(ans); var last = IV.list[IV.list.length - 1]; if (last && a){ last.tasks = a.tasks; last.answers = last.answers || ans; ivSave(); } };

/* ── Medalles ── */
function medalsList(){
  var tot = 0, n = 0, ck = 0, lng = 0, full = 0, early = 0;
  Object.keys(S.logs || {}).forEach(function(d){ var l = S.logs[d]; if (l.done){ n++; tot += Number(l.done.km) || 0; lng = Math.max(lng, Number(l.done.km) || 0); } if (l.checkin){ ck++; if (l.checkin.wake && hmin(l.checkin.wake) <= 390) early++; } if (l.meals) MEALS.forEach(function(m){ var e = mealEval(l.meals[m[0]]); if (e && e[0] === 'Plat complet!') full++; }); });
  var stk = streakWeeks(), ch = challenge(), p = S.profile;
  return [
    { t: 'Primera sessió', ok: n >= 1, d: 'Registra la primera sessió' },
    { t: '10 check-ins', ok: ck >= 10, d: Math.min(ck, 10) + ' de 10' },
    { t: '30 check-ins', ok: ck >= 30, d: Math.min(ck, 30) + ' de 30' },
    { t: '4 setmanes seguides', ok: stk >= 4, d: stk + ' de 4' },
    { t: '8 setmanes seguides', ok: stk >= 8, d: stk + ' de 8' },
    { t: '100 km', ok: tot >= 100, d: Math.round(tot) + ' de 100 km' },
    { t: '250 km', ok: tot >= 250, d: Math.round(tot) + ' de 250 km' },
    { t: 'Tirada de 15 km', ok: lng >= 15, d: 'La més llarga: ' + fmtNum(r1(lng)) + ' km' },
    { t: '21 km en un dia', ok: lng >= 21, d: 'La distància de la mitja' },
    { t: '20 plats complets', ok: full >= 20, d: Math.min(full, 20) + ' de 20' },
    { t: 'Matiner', ok: early >= 5, d: 'Llevar-se abans de les 6:30 cinc dies' },
    { t: 'Repte del mes', ok: ch.done >= ch.goal, d: ch.done + ' de ' + ch.goal },
    { t: 'Cursa acabada', ok: !!p.raceResult, d: 'Registra el resultat de la cursa' }
  ];
}

/* ── Progrés: predicció, comparació, ritme suau, informe ── */
function z2Series(){ var out = []; for (var i = 41; i >= 0; i--){ var d = addDays(today(), -i), l = Lget(d).done, s = sessionFor(d); if (l && s && s.type === 'easy' && !s.cross && l.km && l.min) out.push([d, l.min * 60 / l.km]); } return out; }
function z2Chart(){
  var v = z2Series(); if (v.length < 2) return '<p class="small muted">Registra uns quants rodatges suaus amb km i minuts per veure com baixa el ritme.</p>';
  var W = 320, H = 110, mn = Math.min.apply(null, v.map(function(x){ return x[1]; })) - 10, mx = Math.max.apply(null, v.map(function(x){ return x[1]; })) + 10;
  var pts = v.map(function(x, i){ return [(i / (v.length - 1)) * (W - 20) + 10, 10 + (x[1] - mn) / (mx - mn) * (H - 20)]; });
  var first = v[0][1], last = v[v.length - 1][1], diff = Math.round(first - last);
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" height="' + H + '" aria-label="Ritme dels rodatges suaus"><polyline fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="stroke:var(--recovery)" points="' + pts.map(function(p){ return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '"/>' + pts.map(function(p){ return '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3.5" style="fill:var(--recovery)"/>'; }).join('') + '</svg>' +
    '<p class="small">' + (diff > 0 ? 'Corres els rodatges suaus ' + diff + ' s/km més ràpid que fa 6 setmanes amb el mateix esforç.' : 'El ritme suau es manté estable: és normal, la millora sol arribar al cap d’unes setmanes.') + '</p>';
}
function compareBlock(){
  var t = today(), agg = function(a, b){ var km = 0, n = 0, r = []; for (var d = a; d <= b; d = addDays(d, 1)){ var l = Lget(d); if (l.done){ n++; km += Number(l.done.km) || 0; } var x = recScore(l.checkin); if (x != null) r.push(x); } return { km: km, n: n, r: avg(r) }; };
  var now = agg(addDays(t, -27), t), mo = agg(addDays(t, -55), addDays(t, -28)), st = S.plan.from ? agg(S.plan.from, addDays(S.plan.from, 27)) : null;
  var cell = function(lab, x){ return '<div style="display:flex;flex-direction:column;gap:2px"><span class="xs muted">' + lab + '</span><span class="num" style="font-size:24px">' + Math.round(x.km) + ' km</span><span class="xs muted">' + x.n + ' sessions · rec. ' + (x.r == null ? '–' : Math.round(x.r)) + '</span></div>'; };
  return '<div class="card"><span class="label">Comparació (períodes de 4 setmanes)</span><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px">' + cell('Ara', now) + cell('Fa un mes', mo) + (st ? cell('Inici del pla', st) : '') + '</div></div>';
}
var vProgresBase = vProgres;
vProgres = function(){
  var h = vProgresBase(), pred = prediction(), ch = challenge();
  var add = '<div class="card"><div class="row" style="justify-content:space-between"><span class="label">Predicció · ' + RACE_LABEL[S.profile.race] + '</span><span class="ptag">Premium</span></div>' +
    (pred ? '<span class="num" style="font-size:44px;line-height:1">' + fmtTime(pred.sec) + '</span><span class="xs muted">Confiança ' + pred.conf + ' · basada en ' + pred.n + ' sessions de qualitat' + (S.profile.testTime ? ' i el test' : '') + '</span>' : '<p class="small muted">Registra sessions de qualitat amb l’esforç, o fes un test, i calcularem el temps probable.</p>') +
    '<button type="button" class="link" data-act="testSheet">' + (S.profile.testTime ? 'Actualitzar el test' : 'Fer un test de nivell') + ' ›</button></div>' +
    '<div class="card"><span class="label">Repte del mes</span><span style="font-weight:600">' + esc(ch.t) + '</span><div class="progress"><i style="width:' + (ch.done / ch.goal * 100) + '%"></i></div><span class="xs muted">' + ch.done + ' de ' + ch.goal + '</span></div>' +
    compareBlock() + '<div class="card"><span class="label">Ritme dels rodatges suaus</span>' + z2Chart() + '</div>' +
    '<div class="grid2"><a class="card tap tool" href="#informe">' + sIcon('long', 22, 'var(--brand)') + '<span style="font-weight:600">Informe</span><span class="xs muted">Per a l’entrenador o dietista</span></a><a class="card tap tool" href="#diari">' + sIcon('rest', 22, 'var(--sleep)') + '<span style="font-weight:600">Diari</span><span class="xs muted">Les teves notes</span></a></div>';
  var k = h.indexOf('</h1>'); if (k < 0) return h; var k2 = h.indexOf('</div>', k) + 6;
  return h.slice(0, k2) + add + h.slice(k2);
};

/* ── Perfil: noves opcions ── */
var vPerfilBase = vPerfil;
vPerfil = function(){
  var p = S.profile, h = vPerfilBase().replace('Versió web de prova 4.1', 'Versió web de prova 4.2');
  var sw = function(id, on){ return '<span class="switch"><input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + '><span></span></span>'; };
  var mt = mealTimes();
  var add = '<div class="card"><span class="label">Pausar el pla</span><div class="grid2"><button type="button" class="btn sm secondary" data-act="illStart">Estic malalt</button><button type="button" class="btn sm secondary" data-act="vacSheet">Vacances</button></div></div>' +
    '<div class="card"><span class="label">Menjar i horaris</span>' +
      '<div class="small muted">Tipus d’alimentació</div>' + chipGroup('pdiet', [['omnivora', 'Omnívora'], ['vegetariana', 'Vegetariana'], ['vegana', 'Vegana']], p.diet || 'omnivora') +
      '<div class="row" style="gap:10px"><label class="field">Entreno a les<input type="time" id="p-train" value="' + (p.trainTime || '19:00') + '"></label><label class="field">Recordatori del check-in<input type="time" id="p-rem" value="' + (p.reminderTime || '08:00') + '"></label></div>' +
      '<div class="grid2" style="gap:10px">' + MEALS.map(function(m){ return '<label class="field" style="min-width:0">' + m[1] + '<input type="time" data-mt="' + m[0] + '" value="' + mt[m[0]] + '"></label>'; }).join('') + '</div>' +
      '<label class="row" style="min-height:44px"><span style="flex:1;font-weight:600">Entreno a primera hora<span class="muted" style="display:block;font-size:13px;font-weight:400">Opció de sortir en dejú als dies suaus</span></span>' + sw('p-early', p.early) + '</label>' +
      '<button type="button" class="btn sm" data-act="savePrefs">Desar</button></div>' +
    '<div class="card"><span class="label">Objectiu corporal (opcional)</span><p class="small muted">Desactivat per defecte. Si l’actives, el ritme màxim és de mig quilo per setmana, amb més proteïna i sense retallar mai els dies intensos. Et recomanem fer-ho amb un dietista-nutricionista.</p>' + chipGroup('pbody', [['', 'Cap'], ['perdre', 'Perdre pes'], ['guanyar', 'Guanyar múscul']], p.bodyGoal || '') +
      '<div class="small muted">Edat i sexe (opcional, per afinar els càlculs)</div><label class="field" style="max-width:140px">Edat<input type="number" id="p-age" class="num-in" min="14" max="90" value="' + esc(p.age || '') + '"></label>' + chipGroup('psex', [['', 'Prefereixo no dir-ho'], ['d', 'Dona'], ['h', 'Home']], p.sex || '') +
      '<button type="button" class="btn sm" data-act="saveBody">Desar</button></div>' +
    '<div class="card"><span class="label">Idioma i veu</span><div class="seg"><button type="button" data-act="lang" data-v="ca" aria-pressed="' + (UI.lang !== 'es') + '">Català</button><button type="button" data-act="lang" data-v="es" aria-pressed="' + (UI.lang === 'es') + '">Castellano</button></div><p class="xs muted">El castellà encara és parcial en aquest prototip.</p>' +
      '<label class="row" style="min-height:44px"><span style="flex:1;font-weight:600">Veu a la sessió en directe</span>' + sw('ui-voice', UI.voice !== false) + '</label></div>' +
    '<div class="card" style="padding:0;gap:0;overflow:hidden"><div class="menu">' + [['premium', 'Kalyos Premium', 'quality'], ['diari', 'Diari', 'rest'], ['lesions', 'Historial de molèsties', 'easy'], ['entrenador', 'Mode entrenador', 'long'], ['club', 'Club', 'strength'], ['rellotge', 'Connectar el rellotge', 'cross'], ['privacitat', 'Privadesa i IA', 'rest'], ['faq', 'Preguntes freqüents', 'easy'], ['quisom', 'Qui som', 'race'], ['resultats', 'Resultats de les entrevistes', 'quality']].map(function(x){ return '<a href="#' + x[0] + '">' + sIcon(x[2], 18, 'var(--muted)') + '<span style="flex:1">' + x[1] + '</span><span class="chev">›</span></a>'; }).join('') + '<button type="button" data-act="backup">' + sIcon('long', 18, 'var(--muted)') + '<span style="flex:1;text-align:left">Còpia de seguretat amb codi</span><span class="chev">›</span></button></div></div>';
  var k = h.indexOf('<div class="card"><span class="label">Aparença i accessibilitat</span>');
  return k > 0 ? h.slice(0, k) + add + h.slice(k) : h + add;
};

/* Kalyos · Motor d’idioma. */
/* Baixa el paquet d'un idioma (si encara no hi és) i després crida done. */
function loadLang(l, done){
  if (l === 'ca' || (window.KALYOS_LANG || {})[l]) return done();
  var s = document.createElement('script'); s.src = 'js/idiomes/' + l + '.min.js';
  s.onload = done; s.onerror = function(){ UI.lang = 'ca'; uiSave(); done(); toast('No s’ha pogut carregar l’idioma. Torna-ho a provar amb connexió.', 'warn'); };
  document.head.appendChild(s);
}
function langPack(){ var l = UI.lang || 'ca'; return l === 'ca' ? null : ((window.KALYOS_LANG || {})[l] || null); }
function i18nOn(){ return !!langPack(); }
/* Dates, dies i salutacions */
function trDates(s){ var P = langPack(); if (!P) return s; P.dateRules.forEach(function(r){ s = s.replace(r[0], r[1]); }); return s; }
/* Una frase exacta, o amb números («Falten # dies») */
function trOne(v){
  var P = langPack(); if (!P) return null;
  if (P.phrases[v] != null) return P.phrases[v];
  var nums = v.match(NUMRE);
  if (nums){ var key = v.replace(NUMRE, '#'), tpl = P.phrases[key]; if (tpl != null){ var i = 0; return tpl.replace(/#/g, function(){ return nums[i] != null ? nums[i++] : '#'; }); } }
  return null;
}
/* Començaments de frase amb una part variable */
function trPhr(v){ var P = langPack(), o = v; if (P) P.patterns.forEach(function(p){ o = o.replace(p[0], p[1]); }); return o; }
/* Una frase sencera: prova la frase, després les parts (separades per «·», comes, punts o «:») */
function trText(v){
  var r = trOne(v); if (r != null) return trDates(r);
  var m = /^(‹ |☆ |★ |· |«)?([\s\S]*?)( ›|»)?$/.exec(v);
  if (m && (m[1] || m[3])){ var inner = trOne(m[2]); if (inner != null) return trDates((m[1] || '') + inner + (m[3] || '')); }
  var parts, changed = false, out;
  if (v.indexOf(' · ') > 0){ parts = v.split(' · '); out = parts.map(function(p){ var t = tr(p); if (t !== p) changed = true; return t; }); if (changed) return out.join(' · '); }
  if (v.indexOf(', ') > 0 && v.length < 120){ parts = v.split(', '); var all = parts.every(function(p){ return trOne(p) != null; }); if (all) return parts.map(trOne).join(', '); }
  parts = v.split(/(?<=[.!?:])\s+(?=[A-ZÀ-ÚÈÉÍÒÓÚ«])/);
  if (parts.length > 1){ out = parts.map(function(p){ var t = trOne(p); if (t != null){ changed = true; return t; } return p; }); if (changed) return trDates(out.join(' ')); }
  return trDates(v);
}
function tr(v){
  if (!v || !i18nOn()) return v;
  if (v.indexOf('\n') >= 0) return v.split('\n').map(tr).join('\n'); /* text de diverses línies: línia a línia */
  var r = trText(v);
  if (r === trDates(v) && v.indexOf(': ') > 0){ var k = v.indexOf(': '), a = v.slice(0, k), b = v.slice(k + 2), ta = trText(a), tb = trText(b); if (ta !== a || tb !== b) r = ta + ': ' + tb; }
  return trDates(trPhr(r));
}
/* Tradueix una part de la pantalla: textos, etiquetes per a lectors de pantalla i exemples dels camps */
function applyES(root){
  if (!i18nOn() || !root) return;
  var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
  while ((n = w.nextNode())) list.push(n);
  list.forEach(function(t){ var raw = t.nodeValue, v = raw.trim(); if (!v || !/[A-Za-zÀ-ú]/.test(v)) return; var x = tr(v); if (x !== v) t.nodeValue = raw.replace(v, x); });
  $$('[aria-label],[placeholder],[title],[alt]', root).forEach(function(e){ ['aria-label', 'placeholder', 'title', 'alt'].forEach(function(a){ var v = e.getAttribute(a); if (v){ var x = tr(v); if (x !== v) e.setAttribute(a, x); } }); });
}

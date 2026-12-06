/* Kalyos · Informe d'errors sense dades personals.

   Quan alguna cosa falla, l'app ho apunta en aquest mòbil (clau «kalyos-errors»):
   només el tipus d'error, la funció i la línia del codi, la pantalla i la versió.
   Mai s'hi guarden noms, dates, números, correus ni cap text de la persona,
   i res no s'envia sol: la persona pot copiar l'informe des del Perfil i compartir-lo
   si vol (principi de minimització de dades del RGPD, art. 5.1.c). */
var ERR_KEY = 'kalyos-errors', ERR_MAX = 20, APP_V = '4.6';

/* Treu qualsevol dada que pugui ser personal d'un text d'error. */
function scrub(s){
  return String(s == null ? '' : s)
    .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, '[correu]')
    .replace(/https?:\/\/\S+/g, '[adreça]')
    .replace(/(["'«“‘`]).*?(["'»”’`])/g, '$1…$2')
    .replace(/\d+([.,:\-/]\d+)*/g, '#')
    .slice(0, 160);
}
/* De la pila d'errors, només els noms de funció i la línia dins del codi de l'app. */
function stackOf(e){
  return String((e && e.stack) || '').split('\n').slice(1, 5).map(function(l){
    var m = /(?:at\s+)?([\w$.<>]*)[\s@(]*(?:\S*\/)?([\w.-]+\.js):(\d+):(\d+)/.exec(l);
    return m ? (m[1] || '?') + ' ' + m[2] + ':' + m[3] + ':' + m[4] : '';
  }).filter(Boolean).join(' < ');
}
function errorLog(){ try { var l = JSON.parse(storeGet(ERR_KEY)); return Array.isArray(l) ? l : []; } catch (e) { return []; } }
/* Apunta un problema. kind: tipus curt («js», «promesa», «pantalla», «desar»…). */
function reportIssue(kind, err){
  try {
    var list = errorLog(), msg = scrub(err && err.message ? err.message : (err || '')), st = stackOf(err);
    var scr = typeof lastName === 'string' ? lastName : '';
    var same = list.filter(function(x){ return x.k === kind && x.m === msg && x.s === st; })[0];
    if (same){ same.n = (same.n || 1) + 1; same.d = today(); }
    else list.push({ d: today(), k: kind, m: msg, s: st, p: scr, v: APP_V, n: 1 });
    storeSet(ERR_KEY, JSON.stringify(list.slice(-ERR_MAX)));
  } catch (e) {}
}
/* Text de l'informe per copiar-lo i enviar-lo, si la persona vol. */
function errorReport(){
  var nav = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  var sys = /iPhone|iPad/.test(nav) ? 'iOS' : (/Android/.test(nav) ? 'Android' : (/Windows/.test(nav) ? 'Windows' : (/Mac/.test(nav) ? 'Mac' : 'altre')));
  return 'Kalyos ' + APP_V + ' · ' + sys + '\n' + errorLog().map(function(x){ return x.d + ' · ' + x.k + (x.n > 1 ? ' ×' + x.n : '') + ' · ' + (x.p || '-') + '\n  ' + x.m + (x.s ? '\n  ' + x.s : ''); }).join('\n');
}
if (typeof window !== 'undefined'){
  window.addEventListener('error', function(e){ reportIssue('js', e.error || e.message); });
  window.addEventListener('unhandledrejection', function(e){ reportIssue('promesa', e.reason); });
}

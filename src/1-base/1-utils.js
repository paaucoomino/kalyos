/* Kalyos · Utilitats: dates, formats, desar i llegir dades. */
/* Modes: les dades reals, la demostració i les entrevistes es guarden per separat */
var MODE_KEY = 'kalyos-mode', REAL_KEY = 'kalyos-v3', DEMO_KEY = 'kalyos-demo', IVUSER_KEY = 'kalyos-ivuser', IV_KEY = 'kalyos-interviews';
var KEY = keyFor(mode());
var IV = (function(){ try { return JSON.parse(storeGet(IV_KEY)) || { list: [] }; } catch (e) { return { list: [] }; } })();
if (!IV.list) IV.list = [];
var $ = function(s, r){ return (r || document).querySelector(s); };
var $$ = function(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
var pad = function(n){ return String(n).padStart(2, '0'); };
var DIES = ['DL','DT','DC','DJ','DV','DS','DG'];
var DIES_LL = ['dilluns','dimarts','dimecres','dijous','divendres','dissabte','diumenge'];
var MESOS = ['gen.','febr.','març','abr.','maig','juny','jul.','ag.','set.','oct.','nov.','des.'];
var MESOS_LL = ['de gener','de febrer','de març','d’abril','de maig','de juny','de juliol','d’agost','de setembre','d’octubre','de novembre','de desembre'];
var S = null;
function storeGet(k){ try { return localStorage.getItem(k); } catch (e) { return null; } }
function storeSet(k, v){ try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
function mode(){ return storeGet(MODE_KEY) || 'real'; }
function keyFor(m){ return m === 'demo' ? DEMO_KEY : (m === 'iv' ? IVUSER_KEY : REAL_KEY); }
function setMode(m){ storeSet(MODE_KEY, m); KEY = keyFor(m); S = load(); weekView = null; }
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function clamp(x, a, b){ return Math.max(a, Math.min(b, x)); }
function r1(x){ return Math.round(x * 10) / 10; }
function fmtNum(x){ return String(x).replace('.', ','); }
function isoOf(d){ return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function parseD(s){ var p = s.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
function today(){ return isoOf(new Date()); }
function addDays(s, n){ var d = parseD(s); d.setDate(d.getDate() + n); return isoOf(d); }
function dow(s){ return (parseD(s).getDay() + 6) % 7; }
function monday(s){ return addDays(s, -dow(s)); }
function daysBetween(a, b){ return Math.round((parseD(b).getTime() - parseD(a).getTime()) / 864e5); }
function fmtShort(s){ var d = parseD(s); return DIES[dow(s)] + ' ' + d.getDate() + ' ' + MESOS[d.getMonth()]; }
function fmtLong(s){ var d = parseD(s); return DIES_LL[dow(s)] + ' ' + d.getDate() + ' ' + MESOS_LL[d.getMonth()]; }
function fmtDay(s){ var d = parseD(s); return d.getDate() + ' ' + MESOS_LL[d.getMonth()]; }
function parseTime(t){
  if (!t) return 0; t = String(t).trim();
  var hm = /^\d{1,2}\s*h\s*\d{1,2}\s*(min|m|')?$/i.test(t); /* «1h49» o «1 h 49 min» vol dir hores i minuts */
  t = t.replace(/\s*(min|m)$/i, '').replace(/\s+/g, '').replace(/[.,hH']/g, ':').replace(/:+/g, ':');
  if (hm) t += ':00';
  if (!/^\d{1,2}(:\d{1,2}){1,2}$/.test(t)) return 0;
  var p = t.split(':').map(Number); if (p.some(function(x, i){ return i > 0 && x > 59; })) return 0;
  return p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p[0] * 60 + p[1];
}
function fmtPace(s){ s = Math.round(s); return Math.floor(s / 60) + ':' + pad(s % 60); }
function fmtTime(s){ s = Math.round(s); var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return h ? h + ':' + pad(m) + ':' + pad(x) : m + ':' + pad(x); }
function fmtMin(m){ m = Math.round(m); return m >= 60 ? Math.floor(m / 60) + ' h ' + (m % 60 ? pad(m % 60) + ' min' : '') : m + ' min'; }
function norm(s){ return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
function load(){ try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; } }
function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function L(date){ S.logs = S.logs || {}; return S.logs[date] || (S.logs[date] = {}); }
function Lget(date){ return (S && S.logs && S.logs[date]) || {}; }
function avg(arr){ var a = arr.filter(function(x){ return x != null; }); return a.length ? a.reduce(function(s, x){ return s + x; }, 0) / a.length : null; }
function cap(s){ return s.charAt(0).toUpperCase() + s.slice(1); }
function hmin(x){ var m = /^(\d{1,2}):(\d{2})/.exec(x || ''); return m ? Number(m[1]) * 60 + Number(m[2]) : null; }
function hoursBetween(bed, wake){ var b = hmin(bed), w = hmin(wake); if (b == null || w == null) return null; var m = w - b; if (m <= 0) m += 24 * 60; return Math.round(m / 30) / 2; }

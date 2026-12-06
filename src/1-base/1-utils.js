/* Kalyos · Utilitats: dates, formats, desar dades i fonts científiques.
   Ordre: cada fitxer pot substituir funcions dels anteriors (vegeu index.html).
*/
/* ───────────── Utilitats ───────────── */
/* Modes: les dades reals, la demostració i les entrevistes es guarden per separat */
var MODE_KEY = 'kalyos-mode', REAL_KEY = 'kalyos-v3', DEMO_KEY = 'kalyos-demo', IVUSER_KEY = 'kalyos-ivuser', IV_KEY = 'kalyos-interviews';
function storeGet(k){ try { return localStorage.getItem(k); } catch (e) { return null; } }
function storeSet(k, v){ try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
function mode(){ return storeGet(MODE_KEY) || 'real'; }
function keyFor(m){ return m === 'demo' ? DEMO_KEY : (m === 'iv' ? IVUSER_KEY : REAL_KEY); }
var KEY = keyFor(mode());
function setMode(m){ storeSet(MODE_KEY, m); KEY = keyFor(m); S = load(); weekView = null; }
var IV = (function(){ try { return JSON.parse(storeGet(IV_KEY)) || { list: [] }; } catch (e) { return { list: [] }; } })();
if (!IV.list) IV.list = [];
function ivSave(){ storeSet(IV_KEY, JSON.stringify(IV)); }
function ivLog(ev){ if (!IV.active) return; ev.t = Date.now() - IV.active.start; IV.active.events.push(ev); if (IV.active.events.length > 3000) IV.active.events.shift(); ivSave(); }
var $ = function(s, r){ return (r || document).querySelector(s); };
var $$ = function(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function clamp(x, a, b){ return Math.max(a, Math.min(b, x)); }
function r1(x){ return Math.round(x * 10) / 10; }
function fmtNum(x){ return String(x).replace('.', ','); }
var pad = function(n){ return String(n).padStart(2, '0'); };
function isoOf(d){ return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function parseD(s){ var p = s.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
function today(){ return isoOf(new Date()); }
function addDays(s, n){ var d = parseD(s); d.setDate(d.getDate() + n); return isoOf(d); }
function dow(s){ return (parseD(s).getDay() + 6) % 7; }
function monday(s){ return addDays(s, -dow(s)); }
function daysBetween(a, b){ return Math.round((parseD(b) - parseD(a)) / 864e5); }
var DIES = ['DL','DT','DC','DJ','DV','DS','DG'];
var DIES_LL = ['dilluns','dimarts','dimecres','dijous','divendres','dissabte','diumenge'];
var MESOS = ['gen.','febr.','març','abr.','maig','juny','jul.','ag.','set.','oct.','nov.','des.'];
var MESOS_LL = ['de gener','de febrer','de març','d’abril','de maig','de juny','de juliol','d’agost','de setembre','d’octubre','de novembre','de desembre'];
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

var S = null;
function load(){ try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; } }
function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function L(date){ S.logs = S.logs || {}; return S.logs[date] || (S.logs[date] = {}); }
function Lget(date){ return (S && S.logs && S.logs[date]) || {}; }

var toastT;

/* ───────────── Fonts científiques ───────────── */
var SRC = {
  polar: { t: 'Polarized training has greater impact on key endurance variables than threshold, high intensity, or high volume training.', c: 'Stöggl T, Sperlich B. Front Physiol. 2014;5:33.', u: 'https://pubmed.ncbi.nlm.nih.gov/24550842/' },
  taper: { t: 'Effects of tapering on performance: a meta-analysis.', c: 'Bosquet L, Montpetit J, Arvisais D, Mujika I. Med Sci Sports Exerc. 2007;39(8):1358-65.', u: 'https://pubmed.ncbi.nlm.nih.gov/17762369/' },
  strength: { t: 'The effectiveness of exercise interventions to prevent sports injuries: a systematic review and meta-analysis of randomised controlled trials.', c: 'Lauersen JB, Bertelsen DM, Andersen LB. Br J Sports Med. 2014;48(11):871-7.', u: 'https://pubmed.ncbi.nlm.nih.gov/24100287/' },
  progress: { t: 'Excessive progression in weekly running distance and risk of running-related injuries: an association which varies according to type of injury.', c: 'Nielsen RO, et al. J Orthop Sports Phys Ther. 2014;44(10):739-47.', u: 'https://vbn.aau.dk/da/publications/excessive-progression-in-weekly-running-distance-and-risk-of-runn' },
  session: { t: 'Spikes in running distance in a single session and the risk of running-related overuse injury (dades de rellotges Garmin).', c: 'Br J Sports Med. 2025.', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12421110' },
  nutri: { t: 'Position of the Academy of Nutrition and Dietetics, Dietitians of Canada, and the American College of Sports Medicine: Nutrition and Athletic Performance.', c: 'Thomas DT, Erdman KA, Burke LM. J Acad Nutr Diet. 2016;116(3):501-28.', u: 'https://doi.org/10.1016/j.jand.2015.12.006' },
  carbs: { t: 'Carbohydrates for training and competition.', c: 'Burke LM, Hawley JA, Wong SH, Jeukendrup AE. J Sports Sci. 2011;29 Suppl 1:S17-27.', u: 'https://pubmed.ncbi.nlm.nih.gov/21660838/' },
  protein: { t: 'International Society of Sports Nutrition Position Stand: protein and exercise.', c: 'Jäger R, Kerksick CM, Campbell BI, et al. J Int Soc Sports Nutr. 2017;14:20.', u: 'https://pubmed.ncbi.nlm.nih.gov/28642676/' },
  caffeine: { t: 'International society of sports nutrition position stand: caffeine and exercise performance.', c: 'Guest NS, VanDusseldorp TA, Nelson MT, et al. J Int Soc Sports Nutr. 2021;18(1):1.', u: 'https://pubmed.ncbi.nlm.nih.gov/33388079/' },
  cycle: { t: 'The Effects of Menstrual Cycle Phase on Exercise Performance in Eumenorrheic Women: A Systematic Review and Meta-Analysis.', c: 'McNulty KL, Elliott-Sale KJ, Dolan E, et al. Sports Med. 2020;50(10):1813-27.', u: 'https://pubmed.ncbi.nlm.nih.gov/32661839/' },
  sleep: { t: 'Sleep and athletic performance: the effects of sleep loss on exercise performance, and physiological and cognitive responses to exercise.', c: 'Fullagar HH, et al. Sports Med. 2015;45(2):161-86.', u: 'https://pubmed.ncbi.nlm.nih.gov/25315456/' },
  srpe: { t: 'A new approach to monitoring exercise training.', c: 'Foster C, Florhaug JA, Franklin J, et al. J Strength Cond Res. 2001;15(1):109-15.', u: 'https://pubmed.ncbi.nlm.nih.gov/11708692/' }
};

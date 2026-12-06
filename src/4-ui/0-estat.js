/* Kalyos · Estat de la interfície (què es mostra ara). */
var toastT;
var MAIN = ['avui', 'entrenar', 'menjar', 'progres', 'perfil'];
var NOPROFILE = ['benvinguda', 'registre', 'entrevista', 'enquesta', 'gracies'];
var prev = 'avui';
var weekView = null;
var chat = [];
var lastName = null;
var regStep = 1;
var openMeal = null;
var range = 'week';
var confirmDel = false, confirmIv = false;
var UI = (function(){ try { return JSON.parse(storeGet('kalyos-ui')) || {}; } catch (e) { return {}; } })();
UI.hidden = UI.hidden || [];
var ZO = null;
// origen de l'animació de zoom des d'una targeta
var ckState = null, calOffset = 0, entView = 'setmana', prange = '7', tipText = '';
var avuiOff = 0;
var LIVE = null, liveTimer = null, wakeLock = null;
var storyI = 0, storyTimer = null;
var quizState = null;
var undoT = null;
var importData = null;
var menuWeek = 0;
var CLOUD = { db: null, user: null, uid: null, owner: false, ready: false, list: null, loading: false, err: null, tried: false };
var ivSyncing = false;
var NUMRE = /\d+(?:[.,:]\d+)*/g;

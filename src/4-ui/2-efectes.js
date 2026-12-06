/* Kalyos · Efectes: vibració, animacions, avisos, full inferior, compartir. */
function reduced(){ try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
function buzz(ms){ try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} }
function buzzOk(){ buzz([15, 40, 25]); }
function buzzWarn(){ buzz([40, 60, 40]); }
function countUps(animate){
  $$('[data-count]').forEach(function(el){
    var to = Number(el.getAttribute('data-count'));
    if (!animate){ el.textContent = to; return; }
    var t0 = performance.now();
    (function f(now){ var k = Math.min(1, (now - t0) / 800), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(to * e); if (k < 1) requestAnimationFrame(f); })(t0);
  });
}
function confetti(){
  if (reduced()) return;
  var d = document.createElement('div'); d.className = 'burst'; d.setAttribute('aria-hidden', 'true');
  var rays = ''; for (var i = 0; i < 12; i++){ var a = i * 30; rays += '<line x1="100" y1="34" x2="100" y2="18" transform="rotate(' + a + ' 100 100)" style="stroke:' + (i % 3 === 0 ? 'var(--recovery)' : (i % 3 === 1 ? 'var(--brand)' : 'var(--sleep)')) + '"/>'; }
  d.innerHTML = '<svg viewBox="0 0 200 200" width="220" height="220"><circle class="b-ring" cx="100" cy="100" r="52" fill="none" stroke-width="10" stroke-linecap="round" style="stroke:var(--brand)"/><path class="b-check" d="M80 101l14 14 27-30" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><g class="b-rays" stroke-width="5" stroke-linecap="round">' + rays + '</g></svg>';
  $('#app').appendChild(d); setTimeout(function(){ d.remove(); }, 1500);
}
function toast(m, kind){
  if (i18nOn()) m = tr(String(m));
  var t = $('#toast'); kind = kind || (/^(Escriu|No |Indica|Tria)/.test(m) ? 'warn' : 'ok');
  var ic = kind === 'warn' ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 8v5M12 17h.01"/><circle cx="12" cy="12" r="9"/></svg>'
    : (kind === 'info' ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 11v6M12 7h.01"/><circle cx="12" cy="12" r="9"/></svg>'
    : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>');
  t.className = 'toast ' + kind; t.innerHTML = '<span class="tic">' + ic + '</span><span>' + esc(m) + '</span>';
  requestAnimationFrame(function(){ t.classList.add('on'); });
  clearTimeout(toastT); toastT = setTimeout(function(){ t.classList.remove('on'); }, 3200);
}
function toastUndo(msg, fn){
  var u = $('#undo'); if (!u){ u = document.createElement('div'); u.id = 'undo'; u.className = 'undo'; u.setAttribute('role', 'status'); $('#app').appendChild(u); }
  u.innerHTML = '<span>' + esc(msg) + '</span><button type="button" class="link" id="undoBtn">Desfer</button>'; u.classList.add('on');
  $('#undoBtn').onclick = function(){ u.classList.remove('on'); fn(); route(); toast('Desfet.', 'info'); };
  clearTimeout(undoT); undoT = setTimeout(function(){ u.classList.remove('on'); }, 5000);
}
function openSheet(title, html){
  closeSheet(true);
  if (i18nOn()) title = tr(title);
  var w = document.createElement('div'); w.className = 'sheet-wrap';
  w.innerHTML = '<div class="sheet-bg" data-act="closeSheet"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><div class="grab" aria-hidden="true"></div>' +
    '<div class="row" style="justify-content:space-between;align-items:center"><h2>' + esc(title) + '</h2><button type="button" class="icon-btn" data-act="closeSheet" aria-label="Tancar"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
    '<div class="sheet-body">' + html + '</div></div>';
  $('#app').appendChild(w);
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ w.classList.add('on'); }); });
  var sh = $('.sheet', w), y0 = null, dy = 0;
  sh.addEventListener('touchstart', function(e){ if ($('.sheet-body', w).scrollTop > 0) return; y0 = e.touches[0].clientY; dy = 0; sh.style.transition = 'none'; }, { passive: true });
  sh.addEventListener('touchmove', function(e){ if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); sh.style.transform = 'translateY(' + dy + 'px)'; }, { passive: true });
  sh.addEventListener('touchend', function(){ if (y0 == null) return; sh.style.transition = ''; sh.style.transform = ''; if (dy > 110) closeSheet(); y0 = null; });
  if (i18nOn()) applyES(sh);
}
function closeSheet(now){ var w = $('.sheet-wrap'); if (!w) return; if (now){ w.remove(); return; } w.classList.remove('on'); setTimeout(function(){ w.remove(); }, 280); }
function copyText(txt){
  var ok = function(){ toast('Copiat.'); };
  try { if (navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(ok, function(){ fallbackCopy(txt); }); return; } } catch (e) {}
  fallbackCopy(txt);
}
function fallbackCopy(txt){ var ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); toast('Copiat.'); } catch (e) { toast('No s’ha pogut copiar.', 'warn'); } ta.remove(); }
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
function shareGo(kind){
  var c = shareCanvas(kind);
  c.toBlob(function(b){
    try { var f = new File([b], 'kalyos-' + kind + '.png', { type: 'image/png' }); if (navigator.canShare && navigator.canShare({ files: [f] })){ navigator.share({ files: [f], title: 'Kalyos' }).catch(function(){}); return; } } catch (e) {}
    toast('Mantén premuda la imatge per desar-la.', 'info');
  });
}

/* Kalyos · Pantalla: rellotge. */
function parseActivity(txt){
  var doc = new DOMParser().parseFromString(txt, 'application/xml'), pts = doc.getElementsByTagName('trkpt');
  var hav = function(a, b){ var R = 6371, r = Math.PI / 180, dl = (b[0] - a[0]) * r, dn = (b[1] - a[1]) * r, x = Math.sin(dl / 2) * Math.sin(dl / 2) + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dn / 2) * Math.sin(dn / 2); return 2 * R * Math.asin(Math.sqrt(x)); };
  if (pts.length){
    var km = 0, prev = null, t0 = null, t1 = null;
    for (var i = 0; i < pts.length; i++){ var pt = [Number(pts[i].getAttribute('lat')), Number(pts[i].getAttribute('lon'))], tm = pts[i].getElementsByTagName('time')[0]; if (prev) km += hav(prev, pt); prev = pt; if (tm){ var d = new Date(tm.textContent); if (!t0) t0 = d; t1 = d; } }
    return { km: r1(km), min: t0 && t1 ? Math.round((t1 - t0) / 60000) : null, date: t0 ? t0.toISOString().slice(0, 10) : today() };
  }
  var laps = doc.getElementsByTagName('Lap');
  if (laps.length){
    var sec = 0, m = 0, st = laps[0].getAttribute('StartTime');
    for (var j = 0; j < laps.length; j++){ var tt = laps[j].getElementsByTagName('TotalTimeSeconds')[0], dm = laps[j].getElementsByTagName('DistanceMeters')[0]; sec += tt ? Number(tt.textContent) : 0; m += dm ? Number(dm.textContent) : 0; }
    return { km: r1(m / 1000), min: Math.round(sec / 60), date: st ? st.slice(0, 10) : today() };
  }
  return null;
}
function importPick(){
  var inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.gpx,.tcx,application/gpx+xml,application/xml,text/xml';
  inp.onchange = function(){ var f = inp.files && inp.files[0]; if (!f) return; var rd = new FileReader(); rd.onload = function(){ var a = null; try { a = parseActivity(String(rd.result)); } catch (e) {} if (!a || !a.km){ toast('No hem pogut llegir el fitxer. Prova amb un GPX o TCX.', 'warn'); return; } importData = a; openSheet('Activitat importada', '<div style="display:flex;flex-direction:column;gap:12px"><div class="grid2"><div class="card" style="gap:2px"><span class="label">Distància</span><span class="num" style="font-size:30px">' + fmtNum(a.km) + ' km</span></div><div class="card" style="gap:2px"><span class="label">Temps</span><span class="num" style="font-size:30px">' + (a.min || '–') + ' min</span></div></div><span class="small muted">' + fmtLong(a.date) + '</span><div class="small muted">Quin esforç t’ha costat? (1–10)</div>' + chipGroup('imprpe', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function(v){ return [String(v), String(v)]; }), '5') + '<button type="button" class="btn" data-act="importSave">Desar la sessió</button></div>'); }; rd.readAsText(f); };
  inp.click();
}

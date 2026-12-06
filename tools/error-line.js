/* Kalyos · tradueix una posició de l'informe d'errors al fitxer de src/.
   Com s'executa:  node tools/error-line.js kalyos.min.js:6:6797
   L'informe d'errors diu la línia del fitxer comprimit; aquesta eina fa servir
   js/kalyos.min.js.map per trobar la línia de js/kalyos.js i, d'aquí, el mòdul de src/. */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');

const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
function decodeVLQ(str) {
  const out = []; let val = 0, shift = 0;
  for (const ch of str) {
    const d = B64.indexOf(ch), cont = d & 32; val += (d & 31) << shift;
    if (cont) shift += 5; else { out.push(val & 1 ? -(val >> 1) : val >> 1); val = 0; shift = 0; }
  }
  return out;
}
/* Retorna la línia i columna originals (base 1) d'una posició del fitxer comprimit. */
function original(map, line, col) {
  const lines = map.mappings.split(';'); let sl = 0, sc = 0, best = null;
  for (let i = 0; i < lines.length; i++) {
    let gc = 0;
    for (const seg of lines[i].split(',')) {
      if (!seg) continue;
      const v = decodeVLQ(seg); gc += v[0];
      if (v.length >= 4) { sl += v[2]; sc += v[3]; }
      if (i === line - 1 && gc <= col - 1) best = { line: sl + 1, col: sc + 1 };
    }
    if (i === line - 1) break;
  }
  return best;
}
function srcOf(bundleLine) {
  const lines = fs.readFileSync(path.join(ROOT, 'js', 'kalyos.js'), 'utf8').split('\n'); let cur = null;
  for (let i = 0; i < bundleLine && i < lines.length; i++) { const m = /^\/\* ═══ (.+) ═══ \*\/$/.exec(lines[i]); if (m) cur = { file: m[1], line: i + 1 }; }
  return cur ? cur.file + ':' + (bundleLine - cur.line) : 'js/kalyos.js:' + bundleLine;
}

const arg = process.argv[2] || '';
const m = /(\d+):(\d+)\s*$/.exec(arg);
if (!m) { console.error('Ús: node tools/error-line.js kalyos.min.js:LÍNIA:COLUMNA'); process.exit(1); }
const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'js', 'kalyos.min.js.map'), 'utf8'));
const o = original(map, Number(m[1]), Number(m[2]));
if (!o) { console.error('No he trobat aquesta posició al mapa.'); process.exit(1); }
console.log(srcOf(o.line) + ':' + o.col);
module.exports = { original, srcOf };

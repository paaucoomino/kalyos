/* Kalyos · comprovació de tipus (TypeScript sobre JavaScript, sense canviar el codi).
   Com s'executa:  npm run typecheck
   Revisa js/kalyos.js (on tots els mòduls comparteixen funcions) i tradueix cada
   error a la línia del fitxer de src/ on s'ha d'arreglar. */
const { spawnSync } = require('child_process'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const bundle = fs.readFileSync(path.join(ROOT, 'js', 'kalyos.js'), 'utf8').split('\n');
const marks = []; bundle.forEach((l, i) => { const m = /^\/\* ═══ (.+) ═══ \*\/$/.exec(l); if (m) marks.push({ line: i + 1, file: m[1] }); });
function where(n) { let cur = null; for (const m of marks) { if (m.line < n) cur = m; else break; } return cur ? cur.file + ':' + (n - cur.line) : 'js/kalyos.js:' + n; }
const tsc = path.join(ROOT, 'node_modules', 'typescript', 'bin', 'tsc');
const r = spawnSync(process.execPath, [tsc, '-p', ROOT, '--pretty', 'false'], { encoding: 'utf8' });
const out = (r.stdout + r.stderr).replace(/js\/kalyos\.js\((\d+),(\d+)\)/g, (_, l, c) => where(Number(l)) + ':' + c);
if (r.status === 0) { console.log('Tipus correctes.'); process.exit(0); }
console.error(out.trim()); console.error('\n' + (out.match(/error TS/g) || []).length + ' errors de tipus.'); process.exit(1);

/* Kalyos · construeix js/kalyos.js a partir dels mòduls de src/.
   Com s'executa:  node tools/build.js          (crea el fitxer)
                   node tools/build.js --check  (només comprova que està al dia)
   Per què: el codi es llegeix i s'edita en mòduls petits (src/), però el navegador
   en carrega un de sol (més ràpid i amb totes les funcions compartides).
   L'ordre és el dels noms: les carpetes i els fitxers comencen amb un número. */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), SRC = path.join(ROOT, 'src'), OUT = path.join(ROOT, 'js', 'kalyos.js');

function list(dir) {
  return fs.readdirSync(dir, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name, 'ca', { numeric: true }))
    .flatMap(e => e.isDirectory() ? list(path.join(dir, e.name)) : (e.name.endsWith('.js') ? [path.join(dir, e.name)] : []));
}

const files = list(SRC);
const packs = files.filter(f => path.basename(path.dirname(f)) === '0-idiomes');
const code = files.filter(f => !packs.includes(f));
const rel = f => path.relative(ROOT, f).split(path.sep).join('/');
const part = f => '\n/* ═══ ' + rel(f) + ' ═══ */\n' + fs.readFileSync(f, 'utf8').replace(/\s+$/, '') + '\n';

const out = '/* Kalyos · FITXER GENERAT per tools/build.js a partir de src/. No l’editis: edita src/ i torna a executar «npm run build». */\n' +
  packs.map(part).join('') +
  '\n(function(){\n\'use strict\';\n' + code.map(part).join('') + '})();\n';

if (process.argv.includes('--check')) {
  const cur = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
  if (cur !== out) { console.error('js/kalyos.js no està al dia: executa «npm run build».'); process.exit(1); }
  console.log('js/kalyos.js està al dia (' + files.length + ' mòduls).');
} else {
  fs.writeFileSync(OUT, out);
  console.log('Creat js/kalyos.js a partir de ' + files.length + ' mòduls (' + Math.round(out.length / 1024) + ' kB).');
}

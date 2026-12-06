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

/* Els paquets d'idioma van a part (js/idiomes/xx.min.js) i només es baixen si cal. */
const out = '/* Kalyos · FITXER GENERAT per tools/build.js a partir de src/. No l’editis: edita src/ i torna a executar «npm run build». */\n' +
  '\n(function(){\n\'use strict\';\n' + code.map(part).join('') + '})();\n';

/* Versions comprimides (les que carrega el navegador): menys pes, més ràpid al mòbil.
   js/kalyos.min.js.map permet veure a quina línia de src/ correspon un error. */
const esbuild = require('esbuild');
const jsMin = esbuild.transformSync(out, { minify: true, target: 'es2020', sourcemap: 'external', sourcefile: 'kalyos.js', legalComments: 'none', charset: 'utf8' });
const css = fs.readFileSync(path.join(ROOT, 'css', 'kalyos.css'), 'utf8');
const cssMin = esbuild.transformSync(css, { loader: 'css', minify: true, charset: 'utf8', target: ['safari15', 'chrome100', 'firefox100'] });
const outputs = [
  [OUT, out],
  [path.join(ROOT, 'js', 'kalyos.min.js'), jsMin.code.replace(/\s*$/, '') + '\n//# sourceMappingURL=kalyos.min.js.map\n'],
  [path.join(ROOT, 'js', 'kalyos.min.js.map'), jsMin.map],
  [path.join(ROOT, 'css', 'kalyos.min.css'), cssMin.code]
].concat(packs.map(f => [path.join(ROOT, 'js', 'idiomes', path.basename(f, '.js') + '.min.js'),
  esbuild.transformSync(fs.readFileSync(f, 'utf8'), { minify: true, target: 'es2020', legalComments: 'none', charset: 'utf8' }).code]));
fs.mkdirSync(path.join(ROOT, 'js', 'idiomes'), { recursive: true });

if (process.argv.includes('--check')) {
  const stale = outputs.filter(([f, c]) => !fs.existsSync(f) || fs.readFileSync(f, 'utf8') !== c).map(([f]) => rel(f));
  if (stale.length) { console.error('No està al dia: ' + stale.join(', ') + '. Executa «npm run build».'); process.exit(1); }
  console.log('js/kalyos.js i les versions comprimides estan al dia (' + files.length + ' mòduls).');
} else {
  outputs.forEach(([f, c]) => fs.writeFileSync(f, c));
  const kb = s => Math.round(Buffer.byteLength(s) / 1024) + ' kB';
  console.log('Creat js/kalyos.js a partir de ' + files.length + ' mòduls (' + kb(out) + '); comprimit: JS ' + kb(outputs[1][1]) + ', CSS ' + kb(cssMin.code) + ' (abans ' + kb(css) + ').');
}

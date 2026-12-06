/* Kalyos · revisor de codi (ESLint). S'executa amb «npm run lint».
   Els mòduls de src/ s'uneixen en una sola funció (tools/build.js), així que
   cada fitxer pot fer servir les funcions i variables de primer nivell dels altres:
   aquí les declarem com a globals perquè ESLint no les marqui com a desconegudes. */
const js = require('@eslint/js');
const globals = require('globals');
const fs = require('fs'), path = require('path');

const espree = require('espree');
function topLevelNames(dir) {
  const out = {};
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) Object.assign(out, topLevelNames(f));
    else if (f.endsWith('.js')) {
      const ast = espree.parse(fs.readFileSync(f, 'utf8'), { ecmaVersion: 2020 });
      for (const n of ast.body) {
        if (n.type === 'FunctionDeclaration') out[n.id.name] = 'writable';
        if (n.type === 'VariableDeclaration') n.declarations.forEach(d => { if (d.id.type === 'Identifier') out[d.id.name] = 'writable'; });
      }
    }
  }
  return out;
}
const shared = topLevelNames(path.join(__dirname, 'src'));

module.exports = [
  { ignores: ['js/**', 'node_modules/**', 'fonts/**', 'icons/**'] },
  js.configs.recommended,
  {
    files: ['src/**/*.js'],
    languageOptions: {
      ecmaVersion: 2020, sourceType: 'script',
      globals: { ...globals.browser, ...shared, claude: 'readonly' }
    },
    rules: {
      'no-redeclare': 'off',            // els noms compartits ja es declaren com a globals
      'no-unused-vars': ['error', { vars: 'local', args: 'none', caughtErrors: 'none' }],
      'no-empty': ['error', { allowEmptyCatch: true }],
      'eqeqeq': ['error', 'smart'],
      'no-implicit-globals': 'off',
      'no-shadow-restricted-names': 'error',
      'no-use-before-define': 'off',
      'no-var': 'off',
      'prefer-const': 'off'
    }
  },
  {
    files: ['tools/**/*.js', 'tests/**/*.js', 'eslint.config.js', 'sw.js'],
    languageOptions: { ecmaVersion: 2022, sourceType: 'commonjs', globals: { ...globals.node, ...globals.serviceworker, ...globals.browser } }
  }
];

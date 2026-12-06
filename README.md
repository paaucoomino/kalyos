# Kalyos

Un sol pla per entrenar, menjar i recuperar-te, ajustat cada dia al teu cos i explicat amb ciència.

App web instal·lable (PWA): https://paaucoomino.github.io/kalyos/

## Com està organitzat

| On | Què hi ha |
| --- | --- |
| `index.html` | L'estructura de la pàgina (és curt: només carrega la resta). |
| `css/kalyos.css` | Els estils: colors, mides i animacions (el navegador en carrega la versió comprimida, `kalyos.min.css`). |
| `src/` | **El codi, en 42 mòduls ordenats per temes.** És on es fan els canvis. |
| `js/` | **Generat, no s'edita a mà** (`npm run build`): `kalyos.js` (llegible), `kalyos.min.js` (comprimit, el que carrega el navegador), `kalyos.min.js.map` (per trobar errors) i `idiomes/es.min.js` (castellà, només es baixa si cal). |
| `fonts/` | Les lletres Inter i Barlow Condensed (llicència SIL OFL), servides des de l'app perquè no calgui Google. |
| `sw.js` | El *service worker*: guarda l'app al mòbil perquè funcioni sense connexió. |
| `manifest.webmanifest`, `icons/` | El nom i les icones per instal·lar-la a la pantalla d'inici. |
| `tools/build.js` | Uneix els mòduls de `src/` i en fa les versions comprimides. |
| `tools/typecheck.js`, `eslint.config.js`, `tsconfig.json`, `types/` | Revisor de codi i comprovació de tipus. |
| `tools/lighthouse.js` | Mesura el rendiment i la qualitat com un mòbil amb 4G lent. |
| `tools/error-line.js` | Tradueix una línia de l'informe d'errors al fitxer de `src/`. |
| `.github/workflows/proves.yml` | Les proves automàtiques que GitHub fa a cada canvi. |
| `tests/run-tests.js` | Les proves automàtiques. |

### Els mòduls de `src/`

S'uneixen per ordre de nom (per això comencen amb un número) dins d'una sola funció, així que l'ordre de les funcions no importa. **Cada funció existeix una sola vegada**: per canviar una pantalla, només cal editar el seu fitxer.

- `0-idiomes/` — un fitxer per llengua (ara `es.js`, castellà). Per afegir-ne una, copia'l (p. ex. `en.js`) i tradueix-ne els valors.
- `1-base/` — utilitats (dates, formats, desar i llegir dades).
- `2-pla/` — el **motor del pla**: constants, ritmes, generador (en dues etapes: estructura i adaptació a la persona), sessió de cada dia (pla → canvis de dia → salut), puntuacions, nutrició i salut.
- `3-continguts/` — textos i dades: fonts científiques, assistent, receptes, formularis, pantalles informatives i entrevistes.
- `4-ui/` — estat de la interfície, components, efectes, navegació, ginys i avisos.
- `5-pantalles/` — un fitxer per pantalla (`avui.js`, `entrenar.js`, `menjar.js`…).
- `6-entrevistes/` — proves amb usuaris i sincronització.
- `7-accions/accions.js` — què fa cada botó (`data-act`), una acció per cas.
- `8-idioma/motor.js` — el motor de traducció.
- `9-inici.js` — esdeveniments (tocs, formularis, gestos) i arrencada.

Les dades de cada persona es guarden només al seu mòbil (`localStorage`).

### Com funciona la traducció

L'app s'escriu en català i el text català fa de clau, com el sistema *gettext*: el paquet `src/0-idiomes/es.js` diu, per a cada frase, com és en castellà. Les frases amb números fan servir `#` (per exemple, `"Falten # dies": "Faltan # días"`). Si falta una traducció, la frase es queda en català, i les proves ho detecten.

## Dades guardades

Les dades de cada persona són un sol objecte JSON al seu mòbil, amb un número de versió (`v`). Quan el format canvia, `src/1-base/2-dades.js` les migra soles en obrir l'app, i abans en guarda una còpia (`kalyos-v3-abans-vN`). Si alguna vegada no es poden llegir, es guarden apart (`kalyos-v3-rescat`) en lloc d'esborrar-les. Per canviar el format, segueix les regles escrites al principi d'aquell fitxer.

Camps opcionals que el motor fa servir (no calen migracions perquè, si no hi són, s'ignoren):
- `profile.recent` — una cursa o test recent `{ dist, time, date }`.
- `profile.cs` — test de velocitat crítica `{ d1, t1, d2, t2, date }` (metres i segons).
- `logs[data].hrv` — VFC del matí `{ ms, src }`, amb `src` = `'manual'` o `'rellotge'`. Per importar-la del rellotge, crida `setHrv(data, ms, 'rellotge')`.

## Base científica del motor

- **Ritmes**: de la forma actual (cursa, test o registres), amb Riegel i un exponent més prudent cap a la marató (Vickers 2016). Amb un test de **velocitat crítica** (dues proves de ~3 i ~10–12 min), el llindar és el 98 % de la VC i les sèries surten de VC + D′ (Jones i Vanhatalo 2017; Jones et al. 2019).
- **Càrrega**: sRPE setmanal, minuts × esforç (Foster 2001). No es fa servir el quocient agut:crònic. Cap sessió supera en més d'un 10 % la tirada més llarga del mes (Frandsen 2025).
- **VFC**: ln(RMSSD), mitjana de 7 dies respecte al rang personal (mitjana ± 0,5 DE de les 4 setmanes anteriors; Plews 2013, Vesterinen 2016). Només proposa, no imposa.
- **Cicle**: el pla s'adapta als símptomes, no a la fase (McNulty 2020), i es mostra el patró personal.

## Informe d'errors

Si alguna cosa falla, l'app ho apunta al mòbil sense cap dada personal (ni noms, ni números, ni textos) i ho mostra a **Perfil › Informe d'errors**, des d'on la persona el pot copiar i enviar si vol. Res no s'envia sol. Per saber a quin fitxer correspon una línia de l'informe:

```
node tools/error-line.js kalyos.min.js:6:6797
```

## Proves automàtiques

```
npm install
npx playwright install chromium
npm run check        # revisor de codi + tipus + totes les proves
npm run lighthouse   # rendiment i qualitat
```

GitHub ho executa tot sol a cada canvi (pestanya *Actions* del repositori).

Les proves obren l'app en un navegador invisible i comproven:

1. que `js/kalyos.js` està al dia amb `src/`;
2. que totes les pantalles es carreguen sense errors, en català i en castellà;
3. que en castellà no queda cap text en català;
4. que no hi ha errors d'accessibilitat (WCAG 2.2 AA, amb axe-core);
5. que funcionen el registre, el check-in, la còpia de seguretat i l'app sense connexió;
6. que el generador del pla compleix les regles de seguretat amb totes les combinacions que permet el formulari;
7. que les funcions de temps i ritme calculen bé;
8. que les dades antigues es migren bé, que les malmeses no es perden i que l'informe d'errors no conté dades personals;
9. que el castellà només es baixa quan cal.

## Publicar una versió nova

1. Fes els canvis a `src/` (o `css/`).
2. `npm run build` i `npm run check`.
3. Canvia el número de `CACHE` a `sw.js` (per exemple, `kalyos-v49-1` → `kalyos-v49-2`) perquè els mòbils baixin la versió nova.
4. Puja els canvis a la branca `main`: GitHub Pages la publica sola en un o dos minuts.

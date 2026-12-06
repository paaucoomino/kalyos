# Kalyos

Un sol pla per entrenar, menjar i recuperar-te, ajustat cada dia al teu cos i explicat amb ciència.

App web instal·lable (PWA): https://paaucoomino.github.io/kalyos/

## Com està organitzat

| On | Què hi ha |
| --- | --- |
| `index.html` | L'estructura de la pàgina (és curt: només carrega la resta). |
| `css/kalyos.css` | Els estils: colors, mides i animacions. |
| `src/` | **El codi, en 42 mòduls ordenats per temes.** És on es fan els canvis. |
| `js/kalyos.js` | El codi que carrega el navegador. **No s'edita a mà**: es genera a partir de `src/` amb `npm run build`. |
| `fonts/` | Les lletres Inter i Barlow Condensed (llicència SIL OFL), servides des de l'app perquè no calgui Google. |
| `sw.js` | El *service worker*: guarda l'app al mòbil perquè funcioni sense connexió. |
| `manifest.webmanifest`, `icons/` | El nom i les icones per instal·lar-la a la pantalla d'inici. |
| `tools/build.js` | Uneix els mòduls de `src/` en `js/kalyos.js`. |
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

## Proves automàtiques

```
npm install
npx playwright install chromium
npm test
```

Les proves obren l'app en un navegador invisible i comproven:

1. que `js/kalyos.js` està al dia amb `src/`;
2. que totes les pantalles es carreguen sense errors, en català i en castellà;
3. que en castellà no queda cap text en català;
4. que no hi ha errors d'accessibilitat (WCAG 2.2 AA, amb axe-core);
5. que funcionen el registre, el check-in, la còpia de seguretat i l'app sense connexió;
6. que el generador del pla compleix les regles de seguretat amb totes les combinacions que permet el formulari;
7. que les funcions de temps i ritme calculen bé.

## Publicar una versió nova

1. Fes els canvis a `src/` (o `css/`).
2. `npm run build` i `npm test`.
3. Canvia el número de `CACHE` a `sw.js` (per exemple, `kalyos-v48-1` → `kalyos-v48-2`) perquè els mòbils baixin la versió nova.
4. Puja els canvis a la branca `main`: GitHub Pages la publica sola en un o dos minuts.

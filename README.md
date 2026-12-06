# Kalyos

Un sol pla per entrenar, menjar i recuperar-te, ajustat cada dia al teu cos i explicat amb ciència.

App web instal·lable (PWA): https://paaucoomino.github.io/kalyos/

## Com està organitzat

| Fitxer | Què hi ha |
| --- | --- |
| `index.html` | L'estructura de la pàgina (és curt: només carrega la resta). |
| `css/kalyos.css` | Els estils: colors, mides i animacions. |
| `js/app.js` | La lògica: el generador del pla, les puntuacions, la nutrició i totes les pantalles. |
| `js/i18n-es.js` | Les traduccions al castellà (frase en català → frase en castellà). |
| `fonts/` | Les lletres Inter i Barlow Condensed (llicència SIL OFL), servides des de l'app perquè no calgui Google. |
| `sw.js` | El *service worker*: guarda l'app al mòbil perquè funcioni sense connexió. |
| `manifest.webmanifest`, `icons/` | El nom i les icones per instal·lar-la a la pantalla d'inici. |
| `tests/run-tests.js` | Les proves automàtiques. |

Les dades de cada persona es guarden només al seu mòbil (`localStorage`).

## Proves automàtiques

```
npm install
npx playwright install chromium
npm test
```

Les proves obren l'app en un navegador invisible i comproven que totes les pantalles es carreguen sense errors (en català i en castellà) i que el generador del pla compleix les regles de seguretat amb totes les combinacions de distància, nivell, dies i setmanes que permet el formulari.

## Publicar una versió nova

1. Passa les proves (`npm test`).
2. Canvia el número de `CACHE` a `sw.js` (per exemple, `kalyos-v46-1` → `kalyos-v46-2`) perquè els mòbils baixin la versió nova.
3. Puja els canvis a la branca `main`: GitHub Pages la publica sola en un o dos minuts.

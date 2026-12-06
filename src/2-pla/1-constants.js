/* Kalyos · Constants del pla: distàncies, nivells, volums, plantilles i força. */
var RACES = ['5K', '10K', '21K', '42K'];
var RACE_LABEL = { '5K': '5K', '10K': '10K', '21K': 'Mitja marató', '42K': 'Marató' };
var RACE_CHIP = { '5K': '5K', '10K': '10K', '21K': 'MITJA', '42K': 'MARATÓ' };
var DIST = { '5K': 5, '10K': 10, '21K': 21.0975, '42K': 42.195 };
var LEVELS = ['nou', 'intermedi', 'avancat', 'elit'];
var LEVEL_LABEL = { nou: 'Començo', intermedi: 'Intermedi', avancat: 'Avançat', elit: 'Competició' };
var LEVEL_HINT = { nou: 'Menys de 15 km per setmana o menys d’un any corrent', intermedi: '15–35 km per setmana', avancat: 'Més de 35 km per setmana', elit: 'Més de 90 km per setmana o competeixes' };
var PEAK = { '5K': [25, 35, 45, 90], '10K': [30, 42, 55, 110], '21K': [38, 50, 65, 130], '42K': [50, 65, 80, 160] };
var LONGCAP = { '5K': [10, 12, 15, 18], '10K': [12, 16, 20, 22], '21K': [16, 20, 24, 28], '42K': [26, 30, 34, 36] };
var BASEKM = [12, 25, 40, 90];
var DEFAULT_GOAL = { '5K': [1800, 1500, 1200, 900], '10K': [3720, 3000, 2580, 1860], '21K': [8100, 6600, 5700, 4080], '42K': [17100, 13800, 11700, 8700] };
var TEMPLATE = {
  3: [[1, 'q1'], [3, 'easy'], [6, 'long']],
  4: [[1, 'q1'], [2, 'easy'], [3, 'q2'], [6, 'long']],
  5: [[0, 'easy'], [1, 'q1'], [3, 'q2'], [4, 'easy'], [6, 'long']],
  6: [[0, 'easy'], [1, 'q1'], [2, 'easy'], [3, 'q2'], [4, 'easy'], [6, 'long']]
};
var ZONE_BG = { Z1: 'var(--z1)', Z2: 'var(--z2)', Z3: 'var(--z3)', Z4: 'var(--z4)', Z5: 'var(--z5)' };
var RP_ZONE = { '5K': 'Z5', '10K': 'Z4', '21K': 'Z4', '42K': 'Z3' };
var RACE_LABEL0 = JSON.parse(JSON.stringify(RACE_LABEL));
var MINW = { '5K': [6, 4, 3, 3], '10K': [8, 6, 4, 3], '21K': [12, 8, 6, 5], '42K': [18, 14, 10, 8] };
var RW = [[8, 1, 2], [8, 2, 2], [6, 3, 2], [5, 4, 1.5], [4, 6, 1.5], [3, 8, 1]];
var EXP_RPE = { easy: 3, long: 5, quality: 7 };
var DAY_INFO = {
  descans: { cho: 4, label: 'Dia de descans', tip: 'Avui, raccions d’hidrats com les d’un dia normal. No cal compensar res.' },
  suau: { cho: 5, label: 'Dia suau', tip: 'Avui, una ració d’hidrats a cada àpat principal.' },
  intens: { cho: 6, label: 'Dia de qualitat · més hidrats', tip: 'Avui, una mica més de pa, arròs, pasta o fruita que un dia suau, sobretot abans i després de la sessió.' },
  llarg: { cho: 7, label: 'Dia de tirada llarga · més hidrats', tip: 'Avui, més hidrats que un dia normal i porta’n durant la tirada si passa d’una hora i mitja.' },
  carrega: { cho: 10, label: 'Càrrega d’hidrats', tip: 'Demà cursa llarga: avui, hidrats a tots els àpats i berenars. Tria aliments que ja coneixes i amb poca fibra.' },
  cursa: { cho: 7, label: 'Dia de cursa', tip: 'Esmorzar conegut 2–4 h abans. Després de la cursa, hidrats i proteïna.' }
};
var STRENGTH_LV = [
  [['Esquat', '3 × 10'], ['Pont de glutis', '3 × 12'], ['Elevacions de bessons', '3 × 15'], ['Estocades enrere', '2 × 8 per cama'], ['Planxa frontal', '3 × 30 s']],
  [['Esquat búlgar', '3 × 8 per cama'], ['Pont de glutis amb una cama', '3 × 10 per cama'], ['Bessons amb una cama', '3 × 12 per cama'], ['Pujades a banc', '3 × 8 per cama'], ['Planxa lateral', '3 × 30 s per costat']],
  [['Esquat amb pes', '4 × 6'], ['Pes mort romanès', '3 × 8'], ['Bessons amb pes', '3 × 10 per cama'], ['Salts a la caixa', '3 × 5'], ['Planxa amb elevació de cama', '3 × 40 s']]
];
var BALANCE = [['Equilibri sobre un peu', '3 × 30 s per cama'], ['Pujar i baixar un esglaó', '2 × 10 per cama']];
var ADJ_TXT = { rest: 'descans en lloc de la sessió', easy: 'sessió suau en lloc d’intensa', reduce: 'una sèrie menys', cross: 'bici o natació en lloc de córrer' };

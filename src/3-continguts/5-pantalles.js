/* Kalyos · Dades de les pantalles: widgets, icones, colors i pròximament. */
var WIDGETS = [['setmana', 'Tira de la setmana'], ['km', 'Km de la setmana'], ['son7', 'Son dels últims 7 dies'], ['ratxa', 'Constància'], ['tendencia', 'Tendència de la recuperació'], ['proper', 'Pròxim entrenament'], ['consell', 'Consell del dia'], ['menjar', 'Menjar'], ['cicle', 'Cicle'], ['aviat', 'Pròximament']];
var AVIAT = [
  { id: 'watch', t: 'Connexió amb el rellotge', d: 'Garmin, Apple Salut, Strava i Coros: sessions automàtiques i recuperació amb la variabilitat cardíaca.' },
  { id: 'club', t: 'Comunitat i clubs', d: 'Grups del teu club i reptes de constància, mai de pes ni de calories.' },
  { id: 'coach', t: 'Mode entrenador', d: 'Comparteix el pla amb el teu entrenador o dietista i rep els seus comentaris.' },
  { id: 'dn', t: 'Dietista-nutricionista a l’app', d: 'Consultes amb professionals col·legiats que veuen el teu pla.' },
  { id: 'str', t: 'Força guiada amb vídeos', d: 'Rutines curtes per prevenir lesions, amb la tècnica explicada pas a pas.' },
  { id: 'live', t: 'Cursa en directe al rellotge', d: 'El ritme objectiu i els avisos per als gels, al canell.' }
];
var ZH = { Z1: 26, Z2: 46, Z3: 64, Z4: 82, Z5: 100 };
var PLATE = { descans: [0.33, 0.25], suau: [0.4, 0.25], intens: [0.5, 0.22], llarg: [0.55, 0.2], carrega: [0.65, 0.17], cursa: [0.5, 0.22] };
var ICON = {
  quality: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
  long: '<path d="M4 19c4 0 4-6 8-6s4 6 8 6"/><circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/>',
  easy: '<path d="M3 15c3-3 6-3 9 0s6 3 9 0"/><path d="M3 9c3-3 6-3 9 0s6 3 9 0"/>',
  race: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  rest: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  strength: '<path d="M6 7v10M18 7v10M3 9v6M21 9v6M6 12h12"/>',
  cross: '<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9l2 8"/>'
};
var REASON = { quality: 'Millora la velocitat', long: 'Construeix resistència', easy: 'Base aeròbica amb poc desgast', race: 'El dia que has preparat', cross: 'Treball aeròbic sense impacte' };
var PHASE_COLOR = { 'Base': 'var(--z2)', 'Construcció': 'var(--z3)', 'Específic': 'var(--z4)', 'Posada a punt': 'var(--z5)' };
var RPE_LABEL = ['', 'Molt, molt suau', 'Suau', 'Moderat', 'Una mica dur', 'Dur', 'Dur', 'Molt dur', 'Molt dur', 'Molt, molt dur', 'Màxim'];
var RPE_COL = ['', '#2C3F82', '#34509E', '#3F63D9', '#5A7DF0', '#8F9FE0', '#E5C15A', '#E3A85A', '#D9925A', '#DE7656', '#E05A5A'];
var LIVE_BG = { Z1: '#16203F', Z2: '#1E2E66', Z3: '#2B47A8', Z4: '#3F63D9', Z5: '#6E86E8' };

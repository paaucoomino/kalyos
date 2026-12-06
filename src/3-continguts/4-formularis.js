/* Kalyos · Textos dels formularis: registre, salut i check-in. */
var REG_TITLES = ['Quin és el teu objectiu?', 'Com corres ara?', 'Quan pots entrenar?', 'La teva salut'];
var ALLERGENS = ['Gluten', 'Lactis', 'Ou', 'Fruits secs', 'Peix', 'Soja'];
var GOALS = [['cursa', 'Cursa en carretera'], ['muntanya', 'Cursa de muntanya'], ['comencar', 'Començar a córrer'], ['forma', 'Estar en forma'], ['salut', 'Salut i benestar']];
var GOAL_NAME = { comencar: 'Començar a córrer', forma: 'Estar en forma', salut: 'Salut i benestar' };
var HFLAGS = [['cor', 'Problema de cor o de pressió arterial diagnosticat'], ['pit', 'Dolor al pit, marejos o desmais fent esport'], ['dm1', 'Diabetis tipus 1'], ['dm2', 'Diabetis tipus 2'], ['renal', 'Malaltia renal'], ['asma', 'Asma'], ['artic', 'Artrosi, osteoporosi o problemes d’ossos o articulacions'], ['tca', 'Trastorn de la conducta alimentària (ara o abans)'], ['altres', 'Una altra malaltia o medicació que pugui afectar l’exercici']];
var REPRO = [['na', 'No aplica'], ['natural', 'Regla natural'], ['hormonal', 'Anticonceptius hormonals'], ['embaras', 'Embarassada'], ['postpart', 'Part recent'], ['peri', 'Perimenopausa'], ['meno', 'Menopausa'], ['amenorrea', 'Fa més de 3 mesos que no tinc la regla']];
var INJ_Z = ['Peu o turmell', 'Bessó o tíbia', 'Genoll', 'Cuixa', 'Maluc', 'Esquena', 'Altres'];
var CK = [
  { k: 'sleep', q: 'Com has dormit?' },
  { k: 'sleepQ', q: 'Quina qualitat ha tingut el son?', l: ['Molt dolenta', 'Dolenta', 'Normal', 'Bona', 'Molt bona'], inv: false },
  { k: 'fatigue', q: 'Com de cansat et notes?', l: ['Gens', 'Poc', 'Una mica', 'Bastant', 'Molt'], inv: true },
  { k: 'soreness', q: 'Com tens les cames?', l: ['Fresques', 'Bé', 'Una mica carregades', 'Carregades', 'Molt carregades'], inv: true },
  { k: 'stress', q: 'Quin nivell d’estrès tens?', l: ['Gens', 'Poc', 'Normal', 'Força', 'Molt'], inv: true },
  { k: 'mood', q: 'Com està el teu ànim?', l: ['Malament', 'Baix', 'Normal', 'Bé', 'Molt bé'], inv: false },
  { k: 'rhr', q: 'Pols i VFC en repòs (opcional)' },
  { k: 'pain', q: 'Tens dolor o molèsties?' }
];
var CK_QUICK = [CK[0], { k: 'mood', q: 'Com et trobes?', l: ['Molt malament', 'Malament', 'Normal', 'Bé', 'Molt bé'], inv: false }, CK[CK.length - 1]];
/** Zones del cos per marcar el dolor: [nom, punts del dibuix]. @type {Array<[string, number[][]]>} */
var ZONES = [['Peu o turmell', [[38, 186], [62, 186]]], ['Bessó', [[40, 158], [60, 158]]], ['Genoll', [[40, 132], [60, 132]]], ['Cuixa', [[40, 108], [60, 108]]], ['Maluc', [[50, 86]]], ['Esquena', [[50, 62]]], ['Altres', [[50, 22]]]];
var WARMUP_EX = ['Skipping suau', 'Talons al cul', 'Passes laterals', 'Rectes progressives'];
var RACE_CHECK_TRAIL = ['Material obligatori de la cursa', 'Frontal i bateries', 'Bastons provats, si en portes'];
var RACE_CHECK = ['Dorsal i imperdibles', 'Sabatilles provades en tirades llargues', 'Roba provada, segons la previsió del temps', 'Gels o menjar per a la cursa, provats abans', 'Rellotge carregat', 'Recorregut i avituallaments revisats', 'Com arribaràs a la sortida i a quina hora', 'Esmorzar decidit i provat'];

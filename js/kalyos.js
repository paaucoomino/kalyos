/* Kalyos · FITXER GENERAT per tools/build.js a partir de src/. No l’editis: edita src/ i torna a executar «npm run build». */

/* ═══ src/0-idiomes/es.js ═══ */
/* Kalyos · paquet d'idioma: castellà.
   Cada entrada és «text en català»: «text en castellà». El text català fa de clau
   (com el sistema gettext): si una frase no hi és, es queda en català.
   «#» dins d'una clau vol dir «qualsevol número» (per exemple, "Falten # dies").
   Per afegir una llengua nova, copia aquest fitxer (p. ex. js/i18n/en.js), canvia «es»
   pel codi de la llengua i tradueix els valors. */
(function(){
var days = { dilluns: 'lunes', dimarts: 'martes', dimecres: 'miércoles', dijous: 'jueves', divendres: 'viernes', dissabte: 'sábado', diumenge: 'domingo' };
var months = { gener: 'enero', febrer: 'febrero', 'març': 'marzo', abril: 'abril', maig: 'mayo', juny: 'junio', juliol: 'julio', agost: 'agosto', setembre: 'septiembre', octubre: 'octubre', novembre: 'noviembre', desembre: 'diciembre' };
var monthsShort = { 'gen.': 'ene.', 'febr.': 'feb.', 'març': 'mar.', 'abr.': 'abr.', 'maig': 'may.', 'juny': 'jun.', 'jul.': 'jul.', 'ag.': 'ago.', 'set.': 'sept.', 'oct.': 'oct.', 'nov.': 'nov.', 'des.': 'dic.' };
var dayAbbr = { DL: 'LU', DT: 'MA', DC: 'MI', DJ: 'JU', DV: 'VI', DS: 'SÁ', DG: 'DO', Dl: 'Lu', Dt: 'Ma', Dc: 'Mi', Dj: 'Ju', Dv: 'Vi', Ds: 'Sá', Dg: 'Do' };
function cap(x){ return x.charAt(0).toUpperCase() + x.slice(1); }
window.KALYOS_LANG = window.KALYOS_LANG || {};
window.KALYOS_LANG.es = {
  code: 'es',
  name: 'Castellano',
  /* Frases senceres */
  phrases: Object.assign({},
    /* Bàsiques */
    { 'Avui': 'Hoy', 'Entrenar': 'Entrenar', 'Menjar': 'Comer', 'Progrés': 'Progreso', 'Perfil': 'Perfil', 'El pla d’avui': 'El plan de hoy', 'Descans': 'Descanso', 'Rodatge suau': 'Rodaje suave', 'Tirada llarga': 'Tirada larga', 'Check-in del matí': 'Check-in de la mañana', 'Següent': 'Siguiente', 'Desar': 'Guardar', 'Tornar': 'Volver', 'Cancel·lar': 'Cancelar', 'Ahir': 'Ayer', 'Demà': 'Mañana', 'Esmorzar': 'Desayuno', 'Dinar': 'Comida', 'Berenar': 'Merienda', 'Sopar': 'Cena', 'Hidrats': 'Hidratos', 'Proteïnes': 'Proteínas', 'Greixos': 'Grasas', 'Recuperació': 'Recuperación', 'Son': 'Sueño', 'Esforç': 'Esfuerzo', 'Pregunta a Kalyos': 'Pregunta a Kalyos', 'Fonts ›': 'Fuentes ›', 'El teu dia': 'Tu día', 'Medalles': 'Medallas', 'Setmana': 'Semana', 'Mes': 'Mes', 'Quilòmetres': 'Kilómetros', 'Sessions': 'Sesiones', 'Els teus ritmes': 'Tus ritmos', 'Pla de cursa': 'Plan de carrera', 'Idioma i veu': 'Idioma y voz', 'Personalitzar aquesta pantalla': 'Personalizar esta pantalla', 'Pròximament': 'Próximamente', 'Començar': 'Empezar', 'Registrar': 'Registrar', 'Feta': 'Hecha', 'Com has dormit?': '¿Cómo has dormido?', 'Com de cansat et notes?': '¿Cómo de cansado te notas?', 'Com tens les cames?': '¿Cómo tienes las piernas?', 'Quin nivell d’estrès tens?': '¿Qué nivel de estrés tienes?', 'Com està el teu ànim?': '¿Cómo está tu ánimo?', 'Tens dolor o molèsties?': '¿Tienes dolor o molestias?', 'Desar el check-in': 'Guardar el check-in', 'Saltar': 'Saltar', 'Mode malaltia': 'Modo enfermedad', 'Ja estic bé': 'Ya estoy bien', 'Proposta del pla': 'Propuesta del plan', 'D’acord': 'De acuerdo', 'Ara no': 'Ahora no' },
    /* Registre i perfil */
    { 'Quin és el teu objectiu?': '¿Cuál es tu objetivo?', 'Com corres ara?': '¿Cómo corres ahora?', 'Quan pots entrenar?': '¿Cuándo puedes entrenar?', 'La teva salut': 'Tu salud', 'Uns últims detalls': 'Unos últimos detalles', 'Cursa en carretera': 'Carrera en asfalto', 'Cursa de muntanya': 'Carrera de montaña', 'Començar a córrer': 'Empezar a correr', 'Estar en forma': 'Estar en forma', 'Salut i benestar': 'Salud y bienestar', 'Crear el meu pla': 'Crear mi plan', 'Data de la cursa': 'Fecha de la carrera', 'Temps objectiu': 'Tiempo objetivo', 'Km per setmana ara': 'Km por semana ahora', 'Edat': 'Edad', 'Pes (kg, opcional)': 'Peso (kg, opcional)', 'Alçada (cm, opcional)': 'Altura (cm, opcional)', 'Dies per setmana': 'Días por semana', 'Dia de la tirada llarga': 'Día de la tirada larga', 'Començo': 'Empiezo', 'Intermedi': 'Intermedio', 'Avançat': 'Avanzado', 'Competició': 'Competición', 'Marca el que t’apliqui': 'Marca lo que te aplique', 'No': 'No', 'Lleu': 'Leve', 'Moderada': 'Moderada', 'Forta': 'Fuerte', 'No aplica': 'No aplica', 'Regla natural': 'Regla natural', 'Anticonceptius hormonals': 'Anticonceptivos hormonales', 'Embarassada': 'Embarazada', 'Part recent': 'Parto reciente', 'Perimenopausa': 'Perimenopausia', 'Menopausa': 'Menopausia', 'Diabetis tipus 1': 'Diabetes tipo 1', 'Diabetis tipus 2': 'Diabetes tipo 2', 'Malaltia renal': 'Enfermedad renal', 'Asma': 'Asma', 'Al·lèrgies o intoleràncies': 'Alergias o intolerancias', 'Rodatge suau amb rectes': 'Rodaje suave con rectas', 'Tirada contínua': 'Tirada continua', 'Escalfament': 'Calentamiento', 'Tornada a la calma': 'Vuelta a la calma', 'Intensitat': 'Intensidad', 'Per què': 'Por qué', 'Registra la sessió': 'Registra la sesión', 'Minuts': 'Minutos', 'Km': 'Km', 'Desar la sessió': 'Guardar la sesión', 'Començar la sessió en directe': 'Empezar la sesión en directo', 'Canviar de dia': 'Cambiar de día', 'Fer bici o natació': 'Hacer bici o natación', 'Pla de cursa': 'Plan de carrera', 'Llista de comprovació': 'Lista de comprobación', 'Notificacions': 'Notificaciones', 'Què vols fer?': '¿Qué quieres hacer?', 'Registrar la sessió': 'Registrar la sesión', 'Registrar la regla': 'Registrar la regla', 'Enviar una opinió': 'Enviar una opinión', 'Importar del rellotge (GPX o TCX)': 'Importar del reloj (GPX o TCX)', 'Com hauria de ser el plat avui': 'Cómo debería ser el plato hoy', 'Toca cada part per veure exemples.': 'Toca cada parte para ver ejemplos.', 'Llista de la compra ›': 'Lista de la compra ›', 'Calculadora de gels': 'Calculadora de geles', 'Calculadora de cafeïna': 'Calculadora de cafeína', 'Suplements i ferro': 'Suplementos y hierro', 'Dies de calor': 'Días de calor', 'Verdura i fruita': 'Verdura y fruta', 'Proteïna': 'Proteína', 'Puntuació del dia': 'Puntuación del día', 'Predicció': 'Predicción', 'Repte del mes': 'Reto del mes', 'Informe': 'Informe', 'Diari': 'Diario', 'Fites': 'Hitos', 'Pregunta del dia': 'Pregunta del día', 'Qüestionari de la setmana': 'Cuestionario de la semana', 'Mites': 'Mitos', 'Més detall': 'Más detalle', 'Què vol dir per a tu': 'Qué significa para ti', 'Escriu una pregunta': 'Escribe una pregunta', 'La cursa': 'La carrera', 'Com corres': 'Cómo corres', 'Entrenaments': 'Entrenamientos', 'Més detalls': 'Más detalles', 'Editar ›': 'Editar ›', 'Pausar el pla': 'Pausar el plan', 'Estic malalt': 'Estoy enfermo', 'Vacances': 'Vacaciones', 'Menjar i horaris': 'Comida y horarios', 'Objectiu corporal (opcional)': 'Objetivo corporal (opcional)', 'Aparença i accessibilitat': 'Apariencia y accesibilidad', 'Mode senzill': 'Modo sencillo', 'Pla de baix impacte': 'Plan de bajo impacto', 'Ja tinc el vistiplau mèdic': 'Ya tengo el visto bueno médico', 'Vistiplau mèdic': 'Visto bueno médico', 'Mode embaràs': 'Modo embarazo', 'Córrer-caminar': 'Correr-caminar', 'Entesos ›': 'Entendido ›', 'Sí': 'Sí', 'No, gràcies': 'No, gracias', 'Mode complet': 'Modo completo', 'Dubtes': 'Dudas', 'Com estàs avui': 'Cómo estás hoy', 'Atenció': 'Atención', 'Tornada després de la lesió': 'Vuelta tras la lesión', 'Ja estic recuperat ›': 'Ya estoy recuperado ›', 'Com t’has llevat? (3 preguntes)': '¿Cómo te has levantado? (3 preguntas)', 'Fer el check-in complet (8 preguntes)': 'Hacer el check-in completo (8 preguntas)', 'Com et trobes?': '¿Cómo te encuentras?', 'Molt malament': 'Muy mal', 'Malament': 'Mal', 'Normal': 'Normal', 'Bé': 'Bien', 'Molt bé': 'Muy bien', 'Cap': 'Ninguno', 'Moderat': 'Moderado', 'Fort': 'Fuerte', 'Me’n vaig anar a dormir': 'Me fui a dormir', 'Em vaig llevar': 'Me levanté', 'hores de son': 'horas de sueño', 'Check-in ràpid': 'Check-in rápido', 'Bona nit': 'Buenas noches', 'Bon dia': 'Buenos días', 'Bona tarda': 'Buenas tardes', 'Setmana': 'Semana', 'Descans (ajustat)': 'Descanso (ajustado)', 'Feta': 'Hecha', 'Sessions': 'Sesiones', 'Recuperació mitjana': 'Recuperación media', 'Compartir': 'Compartir', 'Tancar': 'Cerrar', 'Privadesa i IA': 'Privacidad e IA', 'Preguntes freqüents': 'Preguntas frecuentes', 'Qui som': 'Quiénes somos', 'Còpia de seguretat amb codi': 'Copia de seguridad con código', 'Historial de molèsties': 'Historial de molestias', 'Connectar el rellotge': 'Conectar el reloj', 'Mode entrenador': 'Modo entrenador', 'Club': 'Club' },
    /* Resta de pantalles */
    {
"Estudis i consensos internacionals, sobretot de PubMed. No substitueixen un professional sanitari.": "Estudios y consensos internacionales, sobre todo de PubMed. No sustituyen a un profesional sanitario.",
"+ Força · nivell # de # · # min": "+ Fuerza · nivel # de # · # min",
"+ força # min": "+ fuerza # min",
". Practica-ho a les tirades llargues.": ". Practícalo en las tiradas largas.",
"# de # plats complets": "# de # platos completos",
"# entrevistes guardades": "# entrevistas guardadas",
"# si no corres": "# si no corres",
"# de #": "# de #",
"# · Quin és el teu objectiu?": "# · ¿Cuál es tu objetivo?",
"# check-ins": "# check-ins",
"# km en total": "# km en total",
"# min · Molt suau": "# min · Muy suave",
"# sessions · rec. #": "# sesiones · rec. #",
"#–# km per setmana": "#–# km por semana",
"# de # sessions fetes. Cada sessió compta.": "# de # sesiones hechas. Cada sesión cuenta.",
"# litres cada hora": "# litros cada hora",
"# min trotant entre sèries · #/km": "# min trotando entre series · #/km",
"# · Com corres ara?": "# · ¿Cómo corres ahora?",
"# plats complets": "# platos completos",
"# km en un dia": "# km en un día",
"# de # km": "# de # km",
"# km per setmana · # kg": "# km por semana · # kg",
"# preguntes": "# preguntas",
"# · Quan pots entrenar?": "# · ¿Cuándo puedes entrenar?",
"# × # per cama": "# × # por pierna",
"# × # s per costat": "# × # s por lado",
"# dies": "# días",
"#–# mg/kg · uns # min abans": "#–# mg/kg · unos # min antes",
"# dies per setmana": "# días por semana",
"# setmanes seguides": "# semanas seguidas",
"# · La teva salut": "# · Tu salud",
"# · Opcional": "# · Opcional",
"# · Uns últims detalls": "# · Unos últimos detalles",
"# · Molt dur": "# · Muy duro",
"Abans de prendre qualsevol suplement, parla amb un dietista-nutricionista o un metge. Tria productes amb certificació antidopatge si competeixes.": "Antes de tomar cualquier suplemento, habla con un dietista-nutricionista o un médico. Elige productos con certificación antidopaje si compites.",
"Abans d’entrenar": "Antes de entrenar",
"Abans: pa amb plàtan i un iogurt, #–# h abans": "Antes: pan con plátano y un yogur, #–# h antes",
"Acabar": "Terminar",
"Acabar la sessió": "Terminar la sesión",
"Accions ràpides": "Acciones rápidas",
"Aconseguida": "Conseguida",
"Afegeix el cicle menstrual, les al·lèrgies i el nom quan vulguis. Ajuda a afinar el pla i el menjar.": "Añade el ciclo menstrual, las alergias y el nombre cuando quieras. Ayuda a afinar el plan y la comida.",
"Afegeix ingredients des de les receptes de la pantalla Menjar.": "Añade ingredientes desde las recetas de la pantalla Comer.",
"Afegir a la llista de la compra": "Añadir a la lista de la compra",
"Afegir la setmana a la llista de la compra": "Añadir la semana a la lista de la compra",
"Ajustar la sessió": "Ajustar la sesión",
"Ajustos recents": "Ajustes recientes",
"Alta": "Alta",
"Altres": "Otros",
"Al·lèrgies o intoleràncies": "Alergias o intolerancias",
"Alçada (cm)": "Altura (cm)",
"Alçada (cm, opcional)": "Altura (cm, opcional)",
"Amagar d’Avui": "Ocultar de Hoy",
"Amagar els números de menjar": "Ocultar los números de comida",
"Amb el check-in: son, cansament, cames, estrès i ànim. Si indiques dolor, baixa. Toca la puntuació a Avui per veure-ho en detall.": "Con el check-in: sueño, cansancio, piernas, estrés y ánimo. Si indicas dolor, baja. Toca la puntuación en Hoy para verlo en detalle.",
"Amb el teu pes, seria entre # i # mg. Un cafè sol en pot tenir uns # mg, però varia molt. Prova-la primer en un entrenament, mai el dia de la cursa, i evita-la a la tarda si et costa dormir.": "Con tu peso, sería entre # y # mg. Un café solo puede tener unos # mg, pero varía mucho. Pruébala primero en un entrenamiento, nunca el día de la carrera, y evítala por la tarde si te cuesta dormir.",
"Amb la corredora de prova veuràs l’app plena de dades en un segon. Amb les teves dades, faràs el registre i veuràs el teu propi pla.": "Con la corredora de prueba verás la app llena de datos en un segundo. Con tus datos, harás el registro y verás tu propio plan.",
"Amb una dieta variada no solen caldre suplements.": "Con una dieta variada no suelen hacer falta suplementos.",
"Anterior": "Anterior",
"Anticonceptius hormonals": "Anticonceptivos hormonales",
"Aparença i accessibilitat": "Apariencia y accesibilidad",
"Aquesta resposta no és correcta": "Esta respuesta no es correcta",
"Aquesta setmana": "Esta semana",
"Aquesta setmana: # km, fase construcció.": "Esta semana: # km, fase de construcción.",
"Aquí no es compten calories: només mirem que cada plat tingui el que necessites per entrenar i recuperar-te.": "Aquí no se cuentan calorías: solo miramos que cada plato tenga lo que necesitas para entrenar y recuperarte.",
"Ara": "Ahora",
"Ara no": "Ahora no",
"Arròs amb pollastre i verdures": "Arroz con pollo y verduras",
"Arròs, pasta o cuscús": "Arroz, pasta o cuscús",
"Pa (amb tomàquet!)": "Pan (¡con tomate!)",
"Patata o moniato": "Patata o boniato",
"Llegums": "Legumbres",
"Fruita": "Fruta",
"Amanida": "Ensalada",
"Verdures de temporada": "Verduras de temporada",
"Escalivada": "Escalivada",
"Bròquil o espinacs": "Brócoli o espinacas",
"Artrosi, osteoporosi o problemes d’ossos o articulacions": "Artrosis, osteoporosis o problemas de huesos o articulaciones",
"Asma": "Asma",
"Avançat": "Avanzado",
"Avui": "Hoy",
"Avui hi ha sèries: el que menges abans hi compta.": "Hoy hay series: lo que comes antes cuenta.",
"Avui m’ha vingut la regla": "Hoy me ha venido la regla",
"Avui tens «# × # m». Pa amb plàtan i un iogurt #–# h abans et deixa marge per digerir-ho.": "Hoy tienes «# × # m». Pan con plátano y un yogur #–# h antes te deja margen para digerirlo.",
"Avui, una mica més de pa, arròs, pasta o fruita que un dia suau, sobretot abans i després de la sessió.": "Hoy, un poco más de pan, arroz, pasta o fruta que un día suave, sobre todo antes y después de la sesión.",
"Valors orientatius per a esportistes sans; no substitueixen un dietista-nutricionista.": "Valores orientativos para deportistas sanos; no sustituyen a un dietista-nutricionista.",
"Avui: # × # m": "Hoy: # × # m",
"Baix": "Bajo",
"Baixa": "Baja",
"Basat en les recomanacions de #–# g/h fins a # h i fins a # g/h en esforços més llargs.": "Basado en las recomendaciones de #–# g/h hasta # h y hasta # g/h en esfuerzos más largos.",
"Base": "Base",
"Base aeròbica amb poc desgast": "Base aeróbica con poco desgaste",
"Bastant": "Bastante",
"Berenar": "Merienda",
"Bessons amb una cama": "Gemelos a una pierna",
"Bessó": "Gemelo",
"Bessó o tíbia": "Gemelo o tibia",
"Beu segons la set i pesa’t abans i després de les sessions llargues: perdre més d’un # % del pes en suor pot empitjorar el rendiment. A les sessions de més d’una hora amb calor, afegeix sal (beguda esportiva). Entrena a primera hora.": "Bebe según la sed y pésate antes y después de las sesiones largas: perder más de un # % del peso en sudor puede empeorar el rendimiento. En las sesiones de más de una hora con calor, añade sal (bebida deportiva). Entrena a primera hora.",
"Bicarbonat sòdic": "Bicarbonato sódico",
"Bol de quinoa, mongetes i alvocat": "Bol de quinoa, alubias y aguacate",
"Bona": "Buena",
"Bull l’arròs. Salta el pollastre a daus amb les verdures i barreja-ho.": "Hierve el arroz. Saltea el pollo en dados con las verduras y mézclalo.",
"Busquem CTO": "Buscamos CTO",
"Busquem soci/a": "Buscamos socio/a",
"Bé": "Bien",
"Cada consell porta el nivell d’evidència i les fonts, revisades per dietistes-nutricionistes i científics de l’esport.": "Cada consejo lleva el nivel de evidencia y las fuentes, revisadas por dietistas-nutricionistas y científicos del deporte.",
"Cafeïna": "Cafeína",
"Cal córrer cada dia per millorar.": "Hay que correr cada día para mejorar.",
"Cal menjar hidrats abans de les sèries?": "¿Hay que comer hidratos antes de las series?",
"Cal menjar hidrats abans?": "¿Hay que comer hidratos antes?",
"Calculadora de cafeïna": "Calculadora de cafeína",
"Calculadora de gels": "Calculadora de geles",
"Calcular": "Calcular",
"Calculats a partir del teu objectiu amb la fórmula de Riegel. Ritmes en min/km.": "Calculados a partir de tu objetivo con la fórmula de Riegel. Ritmos en min/km.",
"Cames": "Piernas",
"Cancel·lar": "Cancelar",
"Cansament": "Cansancio",
"Canvia verds i vermells per blaus i taronges": "Cambia verdes y rojos por azules y naranjas",
"Canviar de dia": "Cambiar de día",
"Cap": "Ninguno",
"Cap condició indicada": "Ninguna condición indicada",
"Cap molèstia registrada. Que duri!": "Ninguna molestia registrada. ¡Que dure!",
"Carregades": "Cargadas",
"Castellano": "Castellano",
"Català": "Català",
"Check-in del matí": "Check-in de la mañana",
"Check-in ràpid": "Check-in rápido",
"Cicle": "Ciclo",
"Cicle · dia # ›": "Ciclo · día # ›",
"Científic/a de l’esport": "Científico/a del deporte",
"Cigrons amb bacallà i espinacs": "Garbanzos con bacalao y espinacas",
"Cigrons amb espinacs i ou dur": "Garbanzos con espinacas y huevo duro",
"Ciència que pots comprovar.": "Ciencia que puedes comprobar.",
"Cofundador/a tècnic/a": "Cofundador/a técnico/a",
"Colors per a daltonisme": "Colores para daltonismo",
"Com afecta la menopausa a l’entrenament?": "¿Cómo afecta la menopausia al entrenamiento?",
"Com arribaràs a la sortida i a quina hora": "Cómo llegarás a la salida y a qué hora",
"Com començo a córrer des de zero?": "¿Cómo empiezo a correr desde cero?",
"Com corres": "Cómo corres",
"Com corro quan fa calor?": "¿Cómo corro cuando hace calor?",
"Com de cansat et notes?": "¿Cómo de cansado te notas?",
"Com es calcula": "Cómo se calcula",
"Com es calcula la puntuació del dia?": "¿Cómo se calcula la puntuación del día?",
"Com està el teu ànim?": "¿Cómo está tu ánimo?",
"Com et dius? (opcional)": "¿Cómo te llamas? (opcional)",
"Com et trobes avui?": "¿Cómo te encuentras hoy?",
"Com et trobes avui? El pla s’adapta als teus símptomes, no a la fase.": "¿Cómo te encuentras hoy? El plan se adapta a tus síntomas, no a la fase.",
"Com funciona l’assistent": "Cómo funciona el asistente",
"Com funciona l’assistent ›": "Cómo funciona el asistente ›",
"Com ha anat el dia? Què has notat?": "¿Cómo ha ido el día? ¿Qué has notado?",
"Com has dormit?": "¿Cómo has dormido?",
"Com hauria de ser el plat avui": "Cómo debería ser el plato hoy",
"Com he de descansar abans de la cursa?": "¿Cómo debo descansar antes de la carrera?",
"Com preparo una cursa de muntanya?": "¿Cómo preparo una carrera de montaña?",
"Com tens les cames?": "¿Cómo tienes las piernas?",
"Com t’has trobat?": "¿Cómo te has encontrado?",
"Començar": "Empezar",
"Començar a córrer": "Empezar a correr",
"Començar amb les meves dades": "Empezar con mis datos",
"Començar amb una corredora de prova": "Empezar con una corredora de prueba",
"Començar la sessió en directe": "Empezar la sesión en directo",
"Començar una entrevista": "Empezar una entrevista",
"Començar-ne una": "Empezar una",
"Començo": "Empiezo",
"Comitè científic": "Comité científico",
"Comparació (períodes de # setmanes)": "Comparación (periodos de # semanas)",
"Comparteix el pla amb el teu entrenador o dietista i rep els seus comentaris.": "Comparte el plan con tu entrenador o dietista y recibe sus comentarios.",
"Compartir el progrés": "Compartir el progreso",
"Compartir la setmana": "Compartir la semana",
"Competició": "Competición",
"Completa el teu perfil": "Completa tu perfil",
"Completar": "Completar",
"Comunitat i clubs": "Comunidad y clubes",
"Confiança baixa · basada en # sessions de qualitat": "Confianza baja · basada en # sesiones de calidad",
"Connexió amb el rellotge": "Conexión con el reloj",
"Consell del dia": "Consejo del día",
"Consell: La cafeïna funciona a #–# mg per kg de pes, uns # minuts abans. Prova-la sempre en un entrenament.": "Consejo: La cafeína funciona a #–# mg por kg de peso, unos # minutos antes. Pruébala siempre en un entrenamiento.",
"Construcció": "Construcción",
"Construeix resistència": "Construye resistencia",
"Constància": "Constancia",
"Consultes amb professionals col·legiats que veuen el teu pla.": "Consultas con profesionales colegiados que ven tu plan.",
"Copia aquest codi i guarda’l. Per recuperar les dades en un altre mòbil, enganxa’l a sota.": "Copia este código y guárdalo. Para recuperar los datos en otro móvil, pégalo abajo.",
"Copiar": "Copiar",
"Copiar el codi": "Copiar el código",
"Copiar l’informe": "Copiar el informe",
"Corres els rodatges suaus # s/km més ràpid que fa # setmanes amb el mateix esforç.": "Corres los rodajes suaves # s/km más rápido que hace # semanas con el mismo esfuerzo.",
"Creatina": "Creatina",
"Cuixa": "Muslo",
"Cursa acabada": "Carrera terminada",
"Cursa de muntanya": "Carrera de montaña",
"Cursa en carretera": "Carrera en asfalto",
"Cursa en directe al rellotge": "Carrera en directo en el reloj",
"Càrrega dels últims # dies": "Carga de los últimos # días",
"Càrrega d’hidrats · #–# dies abans": "Carga de hidratos · #–# días antes",
"Càrrega estable respecte a les últimes setmanes. És una guia orientativa: la ciència no ha trobat un llindar exacte de risc.": "Carga estable respecto a las últimas semanas. Es una guía orientativa: la ciencia no ha encontrado un umbral exacto de riesgo.",
"Càrrega relativa": "Carga relativa",
"Còpia de seguretat": "Copia de seguridad",
"Còpia de seguretat amb codi": "Copia de seguridad con código",
"Data de la cursa": "Fecha de la carrera",
"De # àpats registrats. Continua així.": "De # comidas registradas. Sigue así.",
"De mitjana, el rendiment només baixa una mica (un efecte trivial) a l’inici de la fase fol·licular, i la variació entre dones és molt gran. Per això Kalyos no canvia el pla segons la fase, sinó segons com et trobes cada dia.": "De media, el rendimiento solo baja un poco (un efecto trivial) al inicio de la fase folicular, y la variación entre mujeres es muy grande. Por eso Kalyos no cambia el plan según la fase, sino según cómo te encuentras cada día.",
"De mitjana, molt poc: una metaanàlisi va trobar un efecte trivial a l’inici de la fase fol·licular i una gran variació entre dones.": "De media, muy poco: un metaanálisis encontró un efecto trivial al inicio de la fase folicular y una gran variación entre mujeres.",
"Demostració": "Demostración",
"Demostració · Sortir": "Demostración · Salir",
"Demostració: la Laia prepara una mitja marató.": "Demostración: Laia prepara una media maratón.",
"Demà": "Mañana",
"Demà ›": "Mañana ›",
"Des de": "Desde",
"Desar": "Guardar",
"Desar com a feta": "Guardar como hecha",
"Desar el check-in": "Guardar el check-in",
"Desar i recalcular el pla": "Guardar y recalcular el plan",
"Descans": "Descanso",
"Descarregar-les, copiar-ne una còpia de seguretat, importar-les en un altre mòbil o esborrar-les quan vulguis, des del perfil.": "Descargarlos, hacer una copia de seguridad, importarlos en otro móvil o borrarlos cuando quieras, desde el perfil.",
"Desnivell positiu (m)": "Desnivel positivo (m)",
"Després d’entrenar": "Después de entrenar",
"Després:": "Después:",
"Dia": "Día",
"Dia # de #, Fase fol·licular": "Día # de #, Fase folicular",
"Dia anterior": "Día anterior",
"Dia de descans": "Día de descanso",
"Dia de la tirada llarga": "Día de la tirada larga",
"Dia de qualitat · més hidrats": "Día de calidad · más hidratos",
"Dia següent": "Día siguiente",
"Dia suau": "Día suave",
"Diabetis tipus #": "Diabetes tipo #",
"Diari": "Diario",
"Dies amb entrenament de les últimes # setmanes": "Días con entrenamiento de las últimas # semanas",
"Dies de calor": "Días de calor",
"Dies per setmana": "Días por semana",
"Dietista-nutricionista a l’app": "Dietista-nutricionista en la app",
"Dietistes, fisioterapeutes i metges de l’esport": "Dietistas, fisioterapeutas y médicos del deporte",
"Dinar": "Comida",
"Dinars i sopars segons cada entrenament, amb la llista de la compra.": "Comidas y cenas según cada entrenamiento, con la lista de la compra.",
"Distància (km)": "Distancia (km)",
"Dolenta": "Mala",
"Dolor": "Dolor",
"Dolor al pit, marejos o desmais fent esport": "Dolor en el pecho, mareos o desmayos haciendo deporte",
"Dona": "Mujer",
"Dorsal i imperdibles": "Dorsal e imperdibles",
"Durada (dies)": "Duración (días)",
"Durada prevista (minuts)": "Duración prevista (minutos)",
"Durant aquests dies el pla queda en pausa.": "Durante estos días el plan queda en pausa.",
"Edat": "Edad",
"Edat, sexe i alçada": "Edad, sexo y altura",
"Editar ›": "Editar ›",
"El castellà encara és parcial en aquest prototip.": "El castellano ya está disponible en las pantallas principales.",
"El cicle menstrual afecta el rendiment?": "¿El ciclo menstrual afecta al rendimiento?",
"El pes i l’alçada només serveixen per calcular hidrats i proteïnes. Si no els poses, et mostrarem el plat sense números.": "El peso y la altura solo sirven para calcular hidratos y proteínas. Si no los pones, te mostraremos el plato sin números.",
"El pla d’avui": "El plan de hoy",
"El que has respost": "Lo que has respondido",
"El ritme objectiu i els avisos per als gels, al canell.": "El ritmo objetivo y los avisos para los geles, en la muñeca.",
"El temps és opcional. Si el deixes buit, l’estimem pel teu nivell.": "El tiempo es opcional. Si lo dejas vacío, lo estimamos por tu nivel.",
"El teu any corrent": "Tu año corriendo",
"El teu dia": "Tu día",
"El teu objectiu és #: et convé practicar la ingesta a les tirades llargues.": "Tu objetivo es #: te conviene practicar la ingesta en las tiradas largas.",
"El teu pla s’ha adaptat": "Tu plan se ha adaptado",
"Els banys de gel ajuden a recuperar?": "¿Los baños de hielo ayudan a recuperar?",
"Els dies marcats amb «+ força» tens una rutina de # minuts. Estirar pot ser agradable, però no és la clau per evitar lesions.": "Los días marcados con «+ fuerza» tienes una rutina de # minutos. Estirar puede ser agradable, pero no es la clave para evitar lesiones.",
"Els estiraments eviten les lesions.": "Los estiramientos evitan las lesiones.",
"Els gels em fan mal de panxa. Què faig?": "Los geles me sientan mal al estómago. ¿Qué hago?",
"Els hidrats engreixen.": "Los hidratos engordan.",
"Els teus ritmes": "Tus ritmos",
"Em vaig llevar": "Me levanté",
"Embarassada": "Embarazada",
"En aquest prototip només es guarden al teu mòbil. Pots esborrar-les quan vulguis.": "En este prototipo solo se guardan en tu móvil. Puedes borrarlos cuando quieras.",
"En aquest prototip, tot es guarda només al teu mòbil. A l’app final, les dades de salut (son, dolor, cicle) es xifraran i mai es vendran ni es faran servir per a publicitat.": "En este prototipo, todo se guarda solo en tu móvil. En la app final, los datos de salud (sueño, dolor, ciclo) se cifrarán y nunca se venderán ni se usarán para publicidad.",
"En esforços de menys d’una hora n’hi ha prou amb aigua.": "En esfuerzos de menos de una hora basta con agua.",
"En les #–# hores següents, combina hidrats per reomplir el glucogen i una ració de proteïna (uns # g per kg de pes, o #–# g) per a la reparació muscular.": "En las #–# horas siguientes, combina hidratos para rellenar el glucógeno y una ración de proteína (unos # g por kg de peso, o #–# g) para la reparación muscular.",
"En sessions intenses, arribar amb els dipòsits de glucogen plens ajuda a mantenir el ritme a les últimes sèries. Un àpat ric en hidrats #–# hores abans és la pauta més estudiada.": "En sesiones intensas, llegar con los depósitos de glucógeno llenos ayuda a mantener el ritmo en las últimas series. Una comida rica en hidratos #–# horas antes es la pauta más estudiada.",
"Encara no hi ha entrevistes guardades.": "Todavía no hay entrevistas guardadas.",
"Encara no n’has fet cap. Les respostes es guarden en aquest mòbil.": "Todavía no has hecho ninguna. Las respuestas se guardan en este móvil.",
"Enganxa aquí el codi": "Pega aquí el código",
"Enquesta": "Encuesta",
"Entre # i # hores, #–# g d’hidrats per hora. En esforços més llargs, fins a # g per hora combinant glucosa i fructosa, sempre provat abans en entrenaments.": "Entre # y # horas, #–# g de hidratos por hora. En esfuerzos más largos, hasta # g por hora combinando glucosa y fructosa, siempre probado antes en entrenamientos.",
"Entrenament": "Entrenamiento",
"Entrenaments": "Entrenamientos",
"Entrenar": "Entrenar",
"Entreno a les": "Entreno a las",
"Entreno a primera hora": "Entreno a primera hora",
"Entrepà petit i fruita": "Bocadillo pequeño y fruta",
"Entrevista en curs · Toca per acabar": "Entrevista en curso · Toca para terminar",
"Entrevistes amb corredors": "Entrevistas con corredores",
"Enviar": "Enviar",
"Enviar una opinió": "Enviar una opinión",
"Envia’l per missatge o correu. No conté dades del cicle.": "Envíalo por mensaje o correo. No contiene datos del ciclo.",
"Equivalent aproximat: #–# cafès espresso (uns # mg cadascun, varia molt). Prova-ho primer en un entrenament i evita-la a la tarda si et costa dormir.": "Equivalente aproximado: #–# cafés expreso (unos # mg cada uno, varía mucho). Pruébalo primero en un entrenamiento y evítala por la tarde si te cuesta dormir.",
"Escalfament": "Calentamiento",
"Escalfament suau": "Calentamiento suave",
"Escriu una pregunta": "Escribe una pregunta",
"Esforç": "Esfuerzo",
"Esforç percebut de # a #": "Esfuerzo percibido de # a #",
"Esforç percebut:": "Esfuerzo percibido:",
"Esmorzar": "Desayuno",
"Esmorzar conegut, ric en hidrats i amb poca fibra, unes # hores abans: pa amb plàtan i un iogurt. Prova’l abans en una tirada llarga.": "Desayuno conocido, rico en hidratos y con poca fibra, unas # horas antes: pan con plátano y un yogur. Pruébalo antes en una tirada larga.",
"Esmorzar decidit i provat": "Desayuno decidido y probado",
"Específic": "Específico",
"Esquat búlgar": "Sentadilla búlgara",
"Esquena": "Espalda",
"Estar en forma": "Estar en forma",
"Estic malalt": "Estoy enfermo",
"Estirar prevé lesions?": "¿Estirar previene lesiones?",
"Estàs veient les dades d’una corredora fictícia. El que canviïs aquí no afecta les teves dades.": "Estás viendo los datos de una corredora ficticia. Lo que cambies aquí no afecta a tus datos.",
"Et diem cap on anar segons l’entrenament del dia. I si ho prefereixes, sense cap número.": "Te decimos hacia dónde ir según el entrenamiento del día. Y si lo prefieres, sin ningún número.",
"Et farem un pla de # setmanes, sense cursa, que es renova sol quan s’acaba.": "Te haremos un plan de # semanas, sin carrera, que se renueva solo cuando termina.",
"Evidència alta": "Evidencia alta",
"Evidència baixa": "Evidencia baja",
"Evidència moderada": "Evidencia moderada",
"Evita posar dues sessions dures seguides.": "Evita poner dos sesiones duras seguidas.",
"Exemples per al plat": "Ejemplos para el plato",
"Fa més de # mesos que no tinc la regla": "Hace más de # meses que no tengo la regla",
"Fa un any": "Hace un año",
"Fa un mes": "Hace un mes",
"Fals. El descans és quan el cos s’adapta.": "Falso. El descanso es cuando el cuerpo se adapta.",
"Fals. Els corredors en necessiten #–# g/kg per recuperar-se.": "Falso. Los corredores necesitan #–# g/kg para recuperarse.",
"Fals. La força és el que té més evidència per prevenir lesions.": "Falso. La fuerza es lo que tiene más evidencia para prevenir lesiones.",
"Fals. La suor depèn sobretot de la calor i de cada persona.": "Falso. El sudor depende sobre todo del calor y de cada persona.",
"Fals. Pot ser un senyal de poca energia. Consulta un professional.": "Falso. Puede ser una señal de poca energía. Consulta a un profesional.",
"Fals. Són el combustible principal de les sessions intenses. El que compta és el total del dia.": "Falso. Son el combustible principal de las sesiones intensas. Lo que cuenta es el total del día.",
"Falten # dies": "Faltan # días",
"Fase fol·licular": "Fase folicular",
"Fase: Construcció. Sessió clau: # × # m.": "Fase: Construcción. Sesión clave: # × # m.",
"Fer el check-in complet (# preguntes)": "Hacer el check-in completo (# preguntas)",
"Fer la força guiada": "Hacer la fuerza guiada",
"Fer un test de nivell ›": "Hacer un test de nivel ›",
"Ferro": "Hierro",
"Fes una còpia de seguretat": "Haz una copia de seguridad",
"Feta": "Hecha",
"Fideuà de verdures amb allioli lleuger": "Fideuá de verduras con alioli ligero",
"Fins a": "Hasta",
"Fites": "Hitos",
"Flocs de civada amb fruita": "Copos de avena con fruta",
"Font ›": "Fuente ›",
"Fonts d’aquestes quantitats ›": "Fuentes de estas cantidades ›",
"Fonts ›": "Fuentes ›",
"Fort": "Fuerte",
"Forta": "Fuerte",
"Força": "Fuerza",
"Força guiada amb vídeos": "Fuerza guiada con vídeos",
"Fresques": "Frescas",
"Fruita i un grapat de fruits secs": "Fruta y un puñado de frutos secos",
"Fruits secs": "Frutos secos",
"Fundador · Nutrició Humana i Dietètica": "Fundador · Nutrición Humana y Dietética",
"Garmin, Apple Salut, Strava i Coros: sessions automàtiques i recuperació amb la variabilitat cardíaca.": "Garmin, Apple Salud, Strava y Coros: sesiones automáticas y recuperación con la variabilidad cardiaca.",
"Gels o menjar per a la cursa, provats abans": "Geles o comida para la carrera, probados antes",
"Genoll": "Rodilla",
"Gens": "Nada",
"Gira les targetes": "Gira las tarjetas",
"Gluten": "Gluten",
"Gran": "Grande",
"Greix saludable": "Grasa saludable",
"Greixos · ~# g/kg": "Grasas · ~# g/kg",
"Grups del teu club i reptes de constància, mai de pes ni de calories.": "Grupos de tu club y retos de constancia, nunca de peso ni de calorías.",
"Gràcies per ajudar-nos": "Gracias por ayudarnos",
"Has dormit # h i tens les cames fresques.": "Has dormido # h y tienes las piernas frescas.",
"He de menjar durant la cursa?": "¿Tengo que comer durante la carrera?",
"He de prendre ferro?": "¿Tengo que tomar hierro?",
"Hi estic d’acord": "Estoy de acuerdo",
"Hidrats": "Hidratos",
"Hidrats · # g/kg": "Hidratos · # g/kg",
"Historial de molèsties": "Historial de molestias",
"Home": "Hombre",
"Hora de prendre hidrats: #–# g (un gel o uns dàtils) i aigua.": "Hora de tomar hidratos: #–# g (un gel o unos dátiles) y agua.",
"Hora de sortida i esmorzar": "Hora de salida y desayuno",
"Hores de son": "Horas de sueño",
"I la cafeïna?": "¿Y la cafeína?",
"Idees per avui · menys de # min": "Ideas para hoy · menos de # min",
"Idioma i veu": "Idioma y voz",
"Importar": "Importar",
"Importar del rellotge (GPX o TCX)": "Importar del reloj (GPX o TCX)",
"Importar un codi": "Importar un código",
"Informe": "Informe",
"Informe per al teu entrenador o dietista": "Informe para tu entrenador o dietista",
"Ingredients": "Ingredientes",
"Inici": "Inicio",
"Inici del pla": "Inicio del plan",
"Intensitat": "Intensidad",
"Intermedi": "Intermedio",
"Iogurt amb flocs de civada i fruita": "Yogur con copos de avena y fruta",
"Iogurt amb fruita i fruits secs": "Yogur con fruta y frutos secos",
"Iogurt o fruita": "Yogur o fruta",
"Kalyos està en fase de proves. Durant uns minuts faràs servir l’app com vulguis i al final et farem # preguntes curtes.": "Kalyos está en fase de pruebas. Durante unos minutos usarás la app como quieras y al final te haremos # preguntas cortas.",
"Kalyos no diagnostica ni tracta malalties. Davant de dolor persistent o qualsevol dubte de salut, consulta un professional.": "Kalyos no diagnostica ni trata enfermedades. Ante un dolor persistente o cualquier duda de salud, consulta a un profesional.",
"Kalyos no és un producte sanitari. Si marques alguna opció, et donarem un pla més prudent i et recomanarem parlar amb un professional.": "Kalyos no es un producto sanitario. Si marcas alguna opción, te daremos un plan más prudente y te recomendaremos hablar con un profesional.",
"Kalyos substitueix un dietista o un entrenador?": "¿Kalyos sustituye a un dietista o a un entrenador?",
"Kalyos uneix el pla de cursa, el que menges i com descanses, i ho ajusta cada dia segons com et trobes.": "Kalyos une el plan de carrera, lo que comes y cómo descansas, y lo ajusta cada día según cómo te encuentras.",
"Kalyos és una app de benestar, no un producte sanitari.": "Kalyos es una app de bienestar, no un producto sanitario.",
"Km de la setmana": "Km de la semana",
"Km fets": "Km hechos",
"Km i recuperació per setmana": "Km y recuperación por semana",
"Km per setmana ara": "Km por semana ahora",
"Km setmana": "Km semana",
"La cafeïna funciona a #–# mg per kg de pes, uns # minuts abans. Prova-la sempre en un entrenament.": "La cafeína funciona a #–# mg por kg de peso, unos # minutos antes. Pruébala siempre en un entrenamiento.",
"La constància és el que més pesa": "La constancia es lo que más pesa",
"La cursa": "La carrera",
"La distància de la mitja": "La distancia de la media",
"La més llarga: # km": "La más larga: # km",
"La nit d’abans": "La noche antes",
"La nostra idea": "Nuestra idea",
"La proteïna només cal si fas peses.": "La proteína solo hace falta si haces pesas.",
"La puntuació combina un qüestionari de benestar, com els que es fan servir en esport, amb el son. La càrrega es mesura amb minuts × esforç percebut, un mètode validat.": "La puntuación combina un cuestionario de bienestar, como los que se usan en el deporte, con el sueño. La carga se mide con minutos × esfuerzo percibido, un método validado.",
"La recuperació es calcula amb les teves respostes, com fan els qüestionaris de benestar en esport. A l’app final s’hi afegirà la variabilitat cardíaca del rellotge.": "La recuperación se calcula con tus respuestas, como hacen los cuestionarios de bienestar en el deporte. En la app final se añadirá la variabilidad cardiaca del reloj.",
"La setmana que ve": "La semana que viene",
"La teva salut": "Tu salud",
"La vull primer": "La quiero primero",
"Lactis": "Lácteos",
"Les dades es guarden només en aquest mòbil": "Los datos se guardan solo en este móvil",
"Les dades només són en aquest mòbil. Copia el codi i guarda’l.": "Los datos solo están en este móvil. Copia el código y guárdalo.",
"Les dades són segures?": "¿Los datos son seguros?",
"Les dones han d’entrenar diferent?": "¿Las mujeres deben entrenar diferente?",
"Les dosis eficaces són de # a # mg per kg de pes, uns # minuts abans. Dosis més altes (# mg/kg) donen més efectes secundaris i no més benefici.": "Las dosis eficaces son de # a # mg por kg de peso, unos # minutos antes. Dosis más altas (# mg/kg) dan más efectos secundarios y no más beneficio.",
"Les respostes a les # preguntes": "Las respuestas a las # preguntas",
"Les respostes surten d’una biblioteca de textos basats en estudis científics (sobretot de PubMed). L’assistent no s’inventa res: si no té resposta verificada, t’ho diu. Cada resposta mostra el nivell d’evidència i les fonts.": "Las respuestas salen de una biblioteca de textos basados en estudios científicos (sobre todo de PubMed). El asistente no se inventa nada: si no tiene respuesta verificada, te lo dice. Cada respuesta muestra el nivel de evidencia y las fuentes.",
"Les sabatilles amb placa de carboni ajuden?": "¿Las zapatillas con placa de carbono ayudan?",
"Les sèries a ritme de #K milloren el consum màxim d’oxigen. Combinades amb molt volum suau (entrenament polaritzat), donen més millores que entrenar sempre a ritme mitjà.": "Las series a ritmo de #K mejoran el consumo máximo de oxígeno. Combinadas con mucho volumen suave (entrenamiento polarizado), dan más mejoras que entrenar siempre a ritmo medio.",
"Les teves dades": "Tus datos",
"Les teves notes": "Tus notas",
"Llenties amb arròs i verdura": "Lentejas con arroz y verdura",
"Llest per a la sessió d’avui": "Listo para la sesión de hoy",
"Lleu": "Leve",
"Llevar-se abans de les # cinc dies": "Levantarse antes de las # cinco días",
"Llindar (tempo)": "Umbral (tempo)",
"Llista de comprovació": "Lista de comprobación",
"Llista de la compra": "Lista de la compra",
"Llista de la compra ›": "Lista de la compra ›",
"Lluç al forn amb patata i verdures": "Merluza al horno con patata y verduras",
"L’alcohol afecta la recuperació?": "¿El alcohol afecta a la recuperación?",
"L’anell d’esforç mostra la càrrega de la sessió d’avui (minuts × esforç percebut) i no compta a la puntuació.": "El anillo de esfuerzo muestra la carga de la sesión de hoy (minutos × esfuerzo percibido) y no cuenta en la puntuación.",
"L’endemà Kalyos et pregunta què vols fer: moure-la a un dia lliure o deixar-la estar.": "Al día siguiente Kalyos te pregunta qué quieres hacer: moverla a un día libre o dejarla.",
"L’objectiu": "El objetivo",
"MARATÓ": "MARATÓN",
"MITJA": "MEDIA",
"Mai durant la sessió": "Nunca durante la sesión",
"Mal son": "Mal sueño",
"Malaltia renal": "Enfermedad renal",
"Malament": "Mal",
"Maluc": "Cadera",
"Marca el que t’apliqui": "Marca lo que te aplique",
"Marca els símptomes a la pantalla Avui i ajustarem la sessió si cal.": "Marca los síntomas en la pantalla Hoy y ajustaremos la sesión si hace falta.",
"Material": "Material",
"Matiner": "Madrugador",
"Arròs": "Arroz",
"Pit de pollastre": "Pechuga de pollo",
"Pebrot i carbassó": "Pimiento y calabacín",
"Llenties cuites": "Lentejas cocidas",
"Ceba i pastanaga": "Cebolla y zanahoria",
"Oli d’oliva": "Aceite de oliva",
"Menjar": "Comer",
"Menjar i horaris": "Comida y horarios",
"Menjar per rendir, sense comptar calories.": "Comer para rendir, sin contar calorías.",
"Menopausa": "Menopausia",
"Menys d’# h: n’hi ha prou amb aigua.": "Menos de # h: basta con agua.",
"Menys pantalles i lletra més gran": "Menos pantallas y letra más grande",
"Menú de la setmana": "Menú de la semana",
"Menú orientatiu per a esportistes sans, adaptat a la teva dieta i al·lèrgies. No substitueix un dietista-nutricionista.": "Menú orientativo para deportistas sanos, adaptado a tu dieta y alergias. No sustituye a un dietista-nutricionista.",
"Mes": "Mes",
"Me’n vaig anar a dormir": "Me fui a dormir",
"Mida del text": "Tamaño del texto",
"Millora el rendiment de resistència a #–# mg/kg uns # minuts abans. Prova-la abans en entrenaments.": "Mejora el rendimiento de resistencia a #–# mg/kg unos # minutos antes. Pruébala antes en entrenamientos.",
"Millora el rendiment en esforços de resistència en la majoria d’estudis.": "Mejora el rendimiento en esfuerzos de resistencia en la mayoría de estudios.",
"Millora la velocitat": "Mejora la velocidad",
"Minuts": "Minutos",
"Mite #": "Mito #",
"Mite o realitat?": "¿Mito o realidad?",
"Mites": "Mitos",
"Mitja marató": "Media maratón",
"Mitjana": "Media",
"Mode entrenador": "Modo entrenador",
"Mode entrevista": "Modo entrevista",
"Mode senzill": "Modo sencillo",
"Moderada": "Moderada",
"Moderat": "Moderado",
"Molt": "Mucho",
"Molt bona": "Muy buena",
"Molt bé": "Muy bien",
"Molt carregades": "Muy cargadas",
"Molt dolenta": "Muy mala",
"Molt suau": "Muy suave",
"Molèsties": "Molestias",
"Màxim": "Máximo",
"Més detall": "Más detalle",
"Més detalls": "Más detalles",
"Navegació principal": "Navegación principal",
"Necessito un rellotge?": "¿Necesito un reloj?",
"Nitrats (suc de remolatxa)": "Nitratos (zumo de remolacha)",
"No": "No",
"No aplica": "No aplica",
"No guardem el teu nom ni res que t’identifiqui. Si fas servir les teves dades, s’esborren en acabar. Les respostes es queden en aquest mòbil i només les farà servir l’equip de Kalyos per millorar l’app. Pots parar quan vulguis.": "No guardamos tu nombre ni nada que te identifique. Si usas tus datos, se borran al terminar. Las respuestas se quedan en este móvil y solo las usará el equipo de Kalyos para mejorar la app. Puedes parar cuando quieras.",
"No hi ha cap entrevista en curs.": "No hay ninguna entrevista en curso.",
"No l’he pogut fer": "No la he podido hacer",
"No és un mite.": "No es un mito.",
"No és un producte sanitari": "No es un producto sanitario",
"No. Kalyos funciona amb el que li expliques. El rellotge serà un extra.": "No. Kalyos funciona con lo que le cuentas. El reloj será un extra.",
"No. T’ajuda el dia a dia i et pot preparar un informe per compartir-lo amb ells.": "No. Te ayuda en el día a día y te puede preparar un informe para compartirlo con ellos.",
"Nom": "Nombre",
"Només orientacions, sense grams": "Solo orientaciones, sin gramos",
"Només respostes amb fonts aprovades · # temes": "Solo respuestas con fuentes aprobadas · # temas",
"Només si una analítica mostra nivells baixos, sobretot a l’hivern o si prens poc el sol.": "Solo si una analítica muestra niveles bajos, sobre todo en invierno o si tomas poco el sol.",
"Només si una analítica mostra un dèficit. Les corredores hi tenen més risc per la menstruació. No en prenguis pel teu compte: un excés és perjudicial.": "Solo si una analítica muestra un déficit. Las corredoras tienen más riesgo por la menstruación. No lo tomes por tu cuenta: un exceso es perjudicial.",
"Normal": "Normal",
"Nota d’avui": "Nota de hoy",
"Notes (opcional)": "Notas (opcional)",
"Notificacions": "Notificaciones",
"Notificacions, # noves": "Notificaciones, # nuevas",
"Nou": "Nuevo",
"Objectiu #": "Objetivo #",
"Objectiu # · # setmanes de pla": "Objetivo # · # semanas de plan",
"Omnívora": "Omnívora",
"On?": "¿Dónde?",
"Opció de sortir en dejú als dies suaus": "Opción de salir en ayunas los días suaves",
"Ou": "Huevo",
"Ous": "Huevos",
"Pollastre o gall dindi": "Pollo o pavo",
"Peix blau o blanc": "Pescado azul o blanco",
"Tofu o tempeh": "Tofu o tempeh",
"Iogurt o formatge fresc": "Yogur o queso fresco",
"Ovulació aprox.": "Ovulación aprox.",
"Pa amb tomàquet i formatge fresc, i fruita": "Pan con tomate y queso fresco, y fruta",
"Pantalla # de #": "Pantalla # de #",
"Part recent": "Parto reciente",
"Pas # de #": "Paso # de #",
"Pasta amb tonyina i tomàquet": "Pasta con atún y tomate",
"Pasta": "Pasta",
"Tonyina en conserva": "Atún en conserva",
"Tomàquet triturat": "Tomate triturado",
"Patates amb ou i pebrot (patates a la riojana sense xoriço)": "Patatas con huevo y pimiento (patatas a la riojana sin chorizo)",
"Pausa": "Pausa",
"Pausar el pla": "Pausar el plan",
"Peix": "Pescado",
"Per a la majoria de persones que entrenen, #–# g de proteïna per kg de pes al dia és suficient, repartida en diversos àpats.": "Para la mayoría de personas que entrenan, #–# g de proteína por kg de peso al día es suficiente, repartida en varias comidas.",
"Per a l’entrenador o dietista": "Para el entrenador o dietista",
"Per a tu, entre # i # g al dia, repartits en #–# àpats.": "Para ti, entre # y # g al día, repartidos en #–# comidas.",
"Per a tu, uns #–# g de proteïna: per exemple, arròs amb ous i verdura.": "Para ti, unos #–# g de proteína: por ejemplo, arroz con huevos y verdura.",
"Per això el teu pla inclou força dues vegades per setmana.": "Por eso tu plan incluye fuerza dos veces por semana.",
"Per això es recomana adaptar-se a com et trobes, no a la fase.": "Por eso se recomienda adaptarse a cómo te encuentras, no a la fase.",
"Per exemple: arròs amb pollastre i amanida": "Por ejemplo: arroz con pollo y ensalada",
"Per què": "Por qué",
"Per què força i no estiraments ›": "Por qué fuerza y no estiramientos ›",
"Per què he de córrer tan a poc a poc?": "¿Por qué tengo que correr tan despacio?",
"Per què he d’escalfar abans de les sèries?": "¿Por qué tengo que calentar antes de las series?",
"Per què hi ha dies de descans?": "¿Por qué hay días de descanso?",
"Perdre la regla és normal si entrenes molt.": "Perder la regla es normal si entrenas mucho.",
"Perfil": "Perfil",
"Perfil d’intensitat de la sessió": "Perfil de intensidad de la sesión",
"Perimenopausa": "Perimenopausia",
"Personalitzar aquesta pantalla": "Personalizar esta pantalla",
"Període": "Periodo",
"Pes (kg, opcional)": "Peso (kg, opcional)",
"Peu o turmell": "Pie o tobillo",
"Pla de baix impacte": "Plan de bajo impacto",
"Pla de cursa": "Plan de carrera",
"Pla de gels": "Plan de geles",
"Planxa lateral": "Plancha lateral",
"Plat: # % hidrats, # % proteïna, # % verdura i fruita": "Plato: # % hidratos, # % proteína, # % verdura y fruta",
"Poc": "Poco",
"Poden millorar una mica el rendiment en esforços d’entre # i # minuts. L’efecte és més petit en corredors molt entrenats.": "Pueden mejorar un poco el rendimiento en esfuerzos de entre # y # minutos. El efecto es menor en corredores muy entrenados.",
"Pols en repòs (opcional)": "Pulso en reposo (opcional)",
"Pont de glutis amb una cama": "Puente de glúteos a una pierna",
"Posada a punt": "Puesta a punto",
"Predicció · Mitja marató": "Predicción · Media maratón",
"Prefereixo no dir-ho": "Prefiero no decirlo",
"Pregunta # de #": "Pregunta # de #",
"Pregunta a Kalyos": "Pregunta a Kalyos",
"Pregunta del dia": "Pregunta del día",
"Preguntes freqüents": "Preguntas frecuentes",
"Pren-te el pols en estirat abans de llevar-te, durant # segons, i multiplica per #. Si no ho has fet, salta aquest pas.": "Tómate el pulso tumbado antes de levantarte, durante # segundos, y multiplica por #. Si no lo has hecho, salta este paso.",
"Prepara-ho tot (dorsal, roba, gels) i sopa el que ja coneixes. Si dorms malament per nervis, tranquil: és normal i la nit important és la de dos dies abans.": "Prepáralo todo (dorsal, ropa, geles) y cena lo que ya conoces. Si duermes mal por nervios, tranquilo: es normal y la noche importante es la de dos días antes.",
"Primer dia de l’última regla": "Primer día de la última regla",
"Primera meitat # s/km més lenta i segona una mica més ràpida.": "Primera mitad # s/km más lenta y segunda un poco más rápida.",
"Primera sessió": "Primera sesión",
"Privadesa i IA": "Privacidad e IA",
"Problema de cor o de pressió arterial diagnosticat": "Problema de corazón o de presión arterial diagnosticado",
"Progrés": "Progreso",
"Proteïna": "Proteína",
"Proteïna en pols": "Proteína en polvo",
"Proteïnes · # g/kg": "Proteínas · # g/kg",
"Prova amb un corredor": "Prueba con un corredor",
"Pròxim entrenament": "Próximo entrenamiento",
"Pròxima tirada: fins a # km": "Próxima tirada: hasta # km",
"Pròximament": "Próximamente",
"Puc canviar els dies d’entrenament?": "¿Puedo cambiar los días de entrenamiento?",
"Puc córrer amb asma?": "¿Puedo correr con asma?",
"Puc córrer amb diabetis?": "¿Puedo correr con diabetes?",
"Puc córrer amb una molèstia?": "¿Puedo correr con una molestia?",
"Puc córrer embarassada?": "¿Puedo correr embarazada?",
"Puc córrer en dejú?": "¿Puedo correr en ayunas?",
"Puc perdre pes mentre preparo una cursa?": "¿Puedo perder peso mientras preparo una carrera?",
"Puc rendir bé sent vegetarià o vegà?": "¿Puedo rendir bien siendo vegetariano o vegano?",
"Pujades a banc": "Subidas a banco",
"Pulsacions per minut": "Pulsaciones por minuto",
"Puntuació del dia": "Puntuación del día",
"Puntuació del dia: # de #. Llest per a la sessió d’avui": "Puntuación del día: # de #. Listo para la sesión de hoy",
"Qualitat": "Calidad",
"Qualitat del son": "Calidad del sueño",
"Quan cal beure?": "¿Cuándo hay que beber?",
"Quan puc tornar a córrer després del part?": "¿Cuándo puedo volver a correr después del parto?",
"Quant afecta dormir poc?": "¿Cuánto afecta dormir poco?",
"Quant puc augmentar els quilòmetres?": "¿Cuánto puedo aumentar los kilómetros?",
"Quanta aigua he de beure quan corro?": "¿Cuánta agua tengo que beber cuando corro?",
"Quanta proteïna necessito?": "¿Cuánta proteína necesito?",
"Qui hi ha darrere de Kalyos": "Quién hay detrás de Kalyos",
"Qui som": "Quiénes somos",
"Quilòmetres": "Kilómetros",
"Quilòmetres previstos per setmana": "Kilómetros previstos por semana",
"Quin nivell d’estrès tens?": "¿Qué nivel de estrés tienes?",
"Quin és el teu objectiu?": "¿Cuál es tu objetivo?",
"Quina qualitat ha tingut el son?": "¿Qué calidad ha tenido el sueño?",
"Quines pantalles visites i quanta estona": "Qué pantallas visitas y cuánto tiempo",
"Quins botons toques": "Qué botones tocas",
"Què arribarà a Kalyos": "Qué llegará a Kalyos",
"Què em diu el pols en repòs?": "¿Qué me dice el pulso en reposo?",
"Què funciona i què no": "Qué funciona y qué no",
"Què funciona i què no, segons l’evidència": "Qué funciona y qué no, según la evidencia",
"Què guardem": "Qué guardamos",
"Què has menjat?": "¿Qué has comido?",
"Què hi havia al plat?": "¿Qué había en el plato?",
"Què menjo després d’entrenar?": "¿Qué como después de entrenar?",
"Què passa si em salto una sessió?": "¿Qué pasa si me salto una sesión?",
"Què passa si menjo poc i entreno molt?": "¿Qué pasa si como poco y entreno mucho?",
"Què pots fer": "Qué puedes hacer",
"Què registrem": "Qué registramos",
"Què sopo si entreno al vespre?": "¿Qué ceno si entreno por la tarde-noche?",
"Què vol dir per a tu": "Qué significa para ti",
"Què vols fer?": "¿Qué quieres hacer?",
"Què és la càrrega d’hidrats?": "¿Qué es la carga de hidratos?",
"Qüestionari de la setmana": "Cuestionario de la semana",
"Rampes": "Calambres",
"Recomanem # dies si comences, # o # si ja corres, i # o # només en competició.": "Recomendamos # días si empiezas, # o # si ya corres, y # o # solo en competición.",
"Recordatori del check-in": "Recordatorio del check-in",
"Recorregut i avituallaments revisats": "Recorrido y avituallamientos revisados",
"Recuperació": "Recuperación",
"Recuperació de cada dia · # setmanes": "Recuperación de cada día · # semanas",
"Recuperació i son": "Recuperación y sueño",
"Recuperació mitjana (+# respecte a la setmana anterior). Has dormit # h de mitjana.": "Recuperación media (+# respecto a la semana anterior). Has dormido # h de media.",
"Refer el check-in": "Rehacer el check-in",
"Registra # àpats equilibrats aquest mes": "Registra # comidas equilibradas este mes",
"Registra el resultat de la cursa": "Registra el resultado de la carrera",
"Registrar dolor o molèsties": "Registrar dolor o molestias",
"Registrar la regla": "Registrar la regla",
"Registrar la sessió": "Registrar la sesión",
"Regla natural": "Regla natural",
"Regla prevista": "Regla prevista",
"Rellotge carregat": "Reloj cargado",
"Rellotge, comunitat, dietista… Vota què vols primer": "Reloj, comunidad, dietista… Vota qué quieres primero",
"Repetir un de recent": "Repetir uno reciente",
"Repte del mes": "Reto del mes",
"Resposta": "Respuesta",
"Resultats": "Resultados",
"Resultats de les entrevistes": "Resultados de las entrevistas",
"Pla": "Plan",
"Marató": "Maratón",
"Cursa": "Carrera",
"Ritme de cursa": "Ritmo de carrera",
"Ritme dels rodatges suaus": "Ritmo de los rodajes suaves",
"Ritme per km · objectiu #": "Ritmo por km · objetivo #",
"Roba provada, segons la previsió del temps": "Ropa probada, según la previsión del tiempo",
"Rodatge suau": "Rodaje suave",
"Rodatge suau · # km": "Rodaje suave · # km",
"Rutines curtes per prevenir lesions, amb la tècnica explicada pas a pas.": "Rutinas cortas para prevenir lesiones, con la técnica explicada paso a paso.",
"Sabatilles provades en tirades llargues": "Zapatillas probadas en tiradas largas",
"Salmó amb patata i bròquil": "Salmón con patata y brócoli",
"Saltar": "Saltar",
"Saltar el bloc": "Saltar el bloque",
"Salut": "Salud",
"Salut i benestar": "Salud y bienestar",
"Segons el consens del Comitè Olímpic Internacional": "Según el consenso del Comité Olímpico Internacional",
"Segons els teus entrenaments": "Según tus entrenamientos",
"Segons la set": "Según la sed",
"Segons una metaanàlisi d’assajos controlats, els estiraments no redueixen les lesions, mentre que l’entrenament de força les redueix fins a una tercera part.": "Según un metaanálisis de ensayos controlados, los estiramientos no reducen las lesiones, mientras que el entrenamiento de fuerza las reduce hasta una tercera parte.",
"Següent": "Siguiente",
"Següent ›": "Siguiente ›",
"Seitons o sardines amb amanida i pa": "Boquerones o sardinas con ensalada y pan",
"Sense connexió. Kalyos funciona igual i les dades es guarden al mòbil.": "Sin conexión. Kalyos funciona igual y los datos se guardan en el móvil.",
"Sense números": "Sin números",
"Serveix per fer-te un pla segur. Es guarda només en aquest mòbil.": "Sirve para hacerte un plan seguro. Se guarda solo en este móvil.",
"Sessions": "Sesiones",
"Sessió aturada: # min.": "Sesión detenida: # min.",
"Setmana": "Semana",
"Setmana #, Base, # km": "Semana #, Base, # km",
"Setmana #, Específic, # km": "Semana #, Específico, # km",
"Setmana #, Posada a punt, # km": "Semana #, Puesta a punto, # km",
"Setmana #, Construcció, # km": "Semana #, Construcción, # km",
"Setmana # de # · Construcció": "Semana # de # · Construcción",
"Setmana # de # · Base": "Semana # de # · Base",
"Setmana # de # · Específic": "Semana # de # · Específico",
"Setmana # de # · Posada a punt": "Semana # de # · Puesta a punto",
"Setmana anterior": "Semana anterior",
"Setmana següent": "Semana siguiente",
"Setmanes des del part": "Semanas desde el parto",
"Si el cicle s’allarga molt o desapareix, pot ser un senyal de poca energia disponible (RED-S). En aquest cas, parla amb un professional sanitari.": "Si el ciclo se alarga mucho o desaparece, puede ser una señal de poca energía disponible (RED-S). En ese caso, habla con un profesional sanitario.",
"Si ets dona: situació actual": "Si eres mujer: situación actual",
"Si marques cansament o dolor, et proposarem rebaixar la sessió d’avui.": "Si marcas cansancio o dolor, te propondremos rebajar la sesión de hoy.",
"Si no sues, no t’has esforçat.": "Si no sudas, no te has esforzado.",
"Situacions especials": "Situaciones especiales",
"Skipping suau": "Skipping suave",
"Sobre Kalyos": "Sobre Kalyos",
"Soja": "Soja",
"Son": "Sueño",
"Son dels últims # dies": "Sueño de los últimos # días",
"Son · # dies": "Sueño · # días",
"Sopar": "Cena",
"Sortida": "Salida",
"Sortir de la demostració": "Salir de la demostración",
"Suau i tirades": "Suave y tiradas",
"Suplements": "Suplementos",
"Suplements i ferro": "Suplementos y hierro",
"Sèries (ritme #K)": "Series (ritmo #K)",
"Sí. A cada sessió tens «Canviar de dia», i al perfil pots canviar els dies de la setmana.": "Sí. En cada sesión tienes «Cambiar de día», y en el perfil puedes cambiar los días de la semana.",
"Tancar": "Cerrar",
"Tempo": "Tempo",
"Tempo · # min · # km": "Tempo · # min · # km",
"Temps objectiu": "Tiempo objetivo",
"Tendència": "Tendencia",
"Tendència de la recuperació": "Tendencia de la recuperación",
"Tenir en compte el meu cicle menstrual": "Tener en cuenta mi ciclo menstrual",
"Tens alguna lesió o dolor que et limiti ara?": "¿Tienes alguna lesión o dolor que te limite ahora?",
"Tens dolor o molèsties?": "¿Tienes dolor o molestias?",
"Tinc pressa: check-in de # preguntes": "Tengo prisa: check-in de # preguntas",
"Tipus d’alimentació": "Tipo de alimentación",
"Tira de la setmana": "Tira de la semana",
"Tirada de # km": "Tirada de # km",
"Tirada llarga": "Tirada larga",
"Tirada llarga · # km": "Tirada larga · # km",
"Tirada més llarga (últims # dies)": "Tirada más larga (últimos # días)",
"Toca cada part per veure exemples.": "Toca cada parte para ver ejemplos.",
"Toca cada targeta per girar-la.": "Toca cada tarjeta para girarla.",
"Toca on et fa mal": "Toca donde te duele",
"Toca per registrar-lo": "Toca para registrarlo",
"Toca per veure la resposta": "Toca para ver la respuesta",
"Toca una setmana": "Toca una semana",
"Toca una setmana per veure’n el detall.": "Toca una semana para ver el detalle.",
"Tofu saltat amb fideus d’arròs": "Tofu salteado con fideos de arroz",
"Tornada a la calma": "Vuelta a la calma",
"Tornar": "Volver",
"Torrades amb melmelada i iogurt": "Tostadas con mermelada y yogur",
"Tot el pla": "Todo el plan",
"Totes les dades es guarden només en aquest mòbil. No s’envien enlloc.": "Todos los datos se guardan solo en este móvil. No se envían a ningún sitio.",
"Trastorn de la conducta alimentària (ara o abans)": "Trastorno de la conducta alimentaria (ahora o antes)",
"Tria el dia. Si ja hi havia una sessió, s’intercanvien.": "Elige el día. Si ya había una sesión, se intercambian.",
"Tria la funció que voldries primer. El teu vot ens ajuda a decidir l’ordre.": "Elige la función que querrías primero. Tu voto nos ayuda a decidir el orden.",
"Tria què vols veure a la pantalla Avui.": "Elige qué quieres ver en la pantalla Hoy.",
"Truita de patates amb amanida": "Tortilla de patatas con ensalada",
"Truita d’espinacs amb pa amb tomàquet": "Tortilla de espinacas con pan con tomate",
"Té beneficis clars en esforços curts i intensos i en la força. Per a corredors de fons l’interès és limitat.": "Tiene beneficios claros en esfuerzos cortos e intensos y en la fuerza. Para corredores de fondo el interés es limitado.",
"Un gel (uns # g d’hidrats) amb aigua als km:": "Un gel (unos # g de hidratos) con agua en los km:",
"Un rodatge per setmana en bici, aigua o caminant": "Un rodaje por semana en bici, agua o caminando",
"Un sol pla per entrenar, menjar i recuperar-te.": "Un solo plan para entrenar, comer y recuperarte.",
"Una altra malaltia o medicació que pugui afectar l’exercici": "Otra enfermedad o medicación que pueda afectar al ejercicio",
"Una app que uneix entrenament, menjar i descans, amb ciència de veritat i sense obsessions amb el pes ni les calories.": "Una app que une entrenamiento, comida y descanso, con ciencia de verdad y sin obsesiones con el peso ni las calorías.",
"Una mica": "Un poco",
"Una mica carregades": "Un poco cargadas",
"Unes # g d’hidrats per kg al dia: amb el teu pes, uns # g. Exemples: arròs amb pollastre, pasta amb tomàquet, pa amb melmelada, plàtans, sucs. Poca fibra i poc greix.": "Unos # g de hidratos por kg al día: con tu peso, unos # g. Ejemplos: arroz con pollo, pasta con tomate, pan con mermelada, plátanos, zumos. Poca fibra y poca grasa.",
"Vacances": "Vacaciones",
"Vegana": "Vegana",
"Vegetariana": "Vegetariana",
"Verdura i fruita": "Verdura y fruta",
"Verdura o fruita": "Verdura o fruta",
"Versió web de prova #. Kalyos és una app de benestar, no un producte sanitari: no diagnostica ni tracta cap malaltia. Si tens dolor persistent, una lesió o una condició de salut, consulta un professional sanitari.": "Versión web de prueba #. Kalyos es una app de bienestar, no un producto sanitario: no diagnostica ni trata ninguna enfermedad. Si tienes dolor persistente, una lesión o una condición de salud, consulta a un profesional sanitario.",
"Veu a la sessió en directe": "Voz en la sesión en directo",
"Veure fonts (#) ›": "Ver fuentes (#) ›",
"Veure receptes": "Ver recetas",
"Veure una demostració": "Ver una demostración",
"Veure-la ›": "Verla ›",
"Vista": "Vista",
"Vitamina D": "Vitamina D",
"Volum per setmana": "Volumen por semana",
"Widgets de la pantalla Avui ›": "Widgets de la pantalla Hoy ›",
"Widgets d’Avui": "Widgets de Hoy",
"de #": "de #",
"de # km": "de # km",
"de mitjana": "de media",
"dies": "días",
"fets / previstos": "hechos / previstos",
"hores de son": "horas de sueño",
"plats complets": "platos completos",
"respecte a la mitjana de # setmanes": "respecto a la media de # semanas",
"respecte a la setmana anterior": "respecto a la semana anterior",
"seguides complint el pla": "seguidas cumpliendo el plan",
"setmanes": "semanas",
"«Cal córrer cada dia per millorar.»": "«Hay que correr cada día para mejorar.»",
"«Els estiraments eviten les lesions.»": "«Los estiramientos evitan las lesiones.»",
"«Els hidrats engreixen.»": "«Los hidratos engordan.»",
"«La proteïna només cal si fas peses.»": "«La proteína solo hace falta si haces pesas.»",
"«Perdre la regla és normal si entrenes molt.»": "«Perder la regla es normal si entrenas mucho.»",
"«Si no sues, no t’has esforçat.»": "«Si no sudas, no te has esforzado.»",
"Ànim": "Ánimo",
"És pràctica, però no millor que el menjar. Si arribes a #–# g/kg amb la dieta, no cal.": "Es práctica, pero no mejor que la comida. Si llegas a #–# g/kg con la dieta, no hace falta.",
"Últimes dues setmanes": "Últimas dos semanas",
"Últimes regles registrades": "Últimas reglas registradas",
"Útil en esforços molt intensos d’#–# minuts, poc rellevant per al fons. Pot causar molèsties digestives.": "Útil en esfuerzos muy intensos de #–# minutos, poco relevante para el fondo. Puede causar molestias digestivas.",
"‹ Ahir": "‹ Ayer",
"‹ Anterior": "‹ Anterior",
"‹ Enrere": "‹ Atrás",
"☆ Desar": "☆ Guardar",
"★ Desada": "★ Guardada",
"Ahir": "Ayer",
"Enrere": "Atrás",
"Mode complet": "Modo completo",
"Els estiraments eviten les agulletes?": "¿Los estiramientos evitan las agujetas?",
"Augmentar més d’un # % la distància setmanal s’associa a més lesions que pujar menys d’un # %.": "Aumentar más de un # % la distancia semanal se asocia a más lesiones que subir menos de un # %.",
"Un estudi recent amb dades de rellotges indica que el més important és no fer cap sessió més d’un # % més llarga que la més llarga de l’últim mes.": "Un estudio reciente con datos de relojes indica que lo más importante es no hacer ninguna sesión más de un # % más larga que la más larga del último mes.",
"La pauta amb més evidència és reduir el volum d’entrenament un #–# % durant unes dues setmanes, mantenint la intensitat i la freqüència.": "La pauta con más evidencia es reducir el volumen de entrenamiento un #–# % durante unas dos semanas, manteniendo la intensidad y la frecuencia.",
"La falta de son s’associa a pitjor rendiment i a una recuperació més lenta, tot i que els resultats dels estudis no són del tot coincidents.": "La falta de sueño se asocia a peor rendimiento y a una recuperación más lenta, aunque los resultados de los estudios no son del todo coincidentes.",
"Prioritzar #–# hores és una de les mesures més senzilles.": "Priorizar #–# horas es una de las medidas más sencillas.",
"En corredors entrenats, fer la major part del volum a intensitat baixa i una petita part molt intensa (entrenament polaritzat) ha donat més millores que entrenar sempre a ritme mitjà.": "En corredores entrenados, hacer la mayor parte del volumen a intensidad baja y una pequeña parte muy intensa (entrenamiento polarizado) ha dado más mejoras que entrenar siempre a ritmo medio.",
"Beure segons la set funciona bé en la majoria de sessions.": "Beber según la sed funciona bien en la mayoría de sesiones.",
"L’objectiu és no perdre més d’un # % del pes corporal en suor.": "El objetivo es no perder más de un # % del peso corporal en sudor.",
"En sessions de més d’una hora amb calor, les begudes amb sal ajuden.": "En sesiones de más de una hora con calor, las bebidas con sal ayudan.",
"No.": "No.",
"Els estiraments abans o després de córrer gairebé no redueixen les agulletes.": "Los estiramientos antes o después de correr casi no reducen las agujetas.",
"Per prevenir lesions, el que té més evidència és la força.": "Para prevenir lesiones, lo que tiene más evidencia es la fuerza.",
"Només si una analítica mostra un dèficit.": "Solo si una analítica muestra un déficit.",
"Les corredores hi tenen més risc per la menstruació.": "Las corredoras tienen más riesgo por la menstruación.",
"Un excés de ferro és perjudicial, així que no en prenguis pel teu compte.": "Un exceso de hierro es perjudicial, así que no lo tomes por tu cuenta.",
"Si menges menys del que gastes durant molt de temps, el cos estalvia energia: pots perdre la regla, debilitar els ossos, lesionar-te més i rendir pitjor.": "Si comes menos de lo que gastas durante mucho tiempo, el cuerpo ahorra energía: puedes perder la regla, debilitar los huesos, lesionarte más y rendir peor.",
"Se’n diu deficiència relativa d’energia en l’esport.": "Se llama deficiencia relativa de energía en el deporte.",
"Un sopar amb hidrats, proteïna i verdura ajuda a recuperar i no perjudica el son.": "Una cena con hidratos, proteína y verdura ayuda a recuperar y no perjudica el sueño.",
"Evita els àpats molt grassos just abans d’anar a dormir.": "Evita las comidas muy grasas justo antes de ir a dormir.",
"Per a rodatges suaus i curts, sí, si et trobes bé.": "Para rodajes suaves y cortos, sí, si te encuentras bien.",
"Per a sèries o tirades llargues, millor menjar abans: rendiràs més i et recuperaràs millor.": "Para series o tiradas largas, mejor comer antes: rendirás más y te recuperarás mejor.",
"Sí.": "Sí.",
"Empitjora la qualitat del son i pot alentir la recuperació muscular, sobretot si en beus molt després d’entrenar.": "Empeora la calidad del sueño y puede ralentizar la recuperación muscular, sobre todo si bebes mucho después de entrenar.",
"Les sabatilles amb placa i escuma nova milloren l’economia de cursa uns pocs punts percentuals en molts corredors.": "Las zapatillas con placa y espuma nueva mejoran la economía de carrera unos pocos puntos porcentuales en muchos corredores.",
"Per entrenar cada dia no calen.": "Para entrenar cada día no hacen falta.",
"Poden reduir les molèsties a curt termini, però si en fas sovint després de la força poden frenar una part de l’adaptació.": "Pueden reducir las molestias a corto plazo, pero si los haces a menudo después de la fuerza pueden frenar una parte de la adaptación.",
"Dormir bé és el que més ajuda.": "Dormir bien es lo que más ayuda.",
"Si el dolor és lleu, no canvia la manera de córrer i no empitjora durant la sessió, normalment es pot córrer suau.": "Si el dolor es leve, no cambia la forma de correr y no empeora durante la sesión, normalmente se puede correr suave.",
"Si és fort, empitjora o dura més de # dies, para i consulta un fisioterapeuta.": "Si es fuerte, empeora o dura más de # días, para y consulta a un fisioterapeuta.",
"L’escalfament puja la temperatura dels músculs i prepara el cor i els pulmons.": "El calentamiento sube la temperatura de los músculos y prepara el corazón y los pulmones.",
"A les sèries, ajuda a arribar al ritme sense que la primera repetició et costi el doble.": "En las series, ayuda a llegar al ritmo sin que la primera repetición te cueste el doble.",
"Amb calor el cor treballa més al mateix ritme.": "Con calor el corazón trabaja más al mismo ritmo.",
"Corre a primera hora, baixa el ritme i guia’t per les sensacions.": "Corre a primera hora, baja el ritmo y guíate por las sensaciones.",
"Beu i afegeix sal a les sessions llargues.": "Bebe y añade sal en las sesiones largas.",
"Sí, si l’alimentació està ben planificada.": "Sí, si la alimentación está bien planificada.",
"Cal vigilar la proteïna, el ferro, el calci i la vitamina B#, que en una dieta vegana s’ha de suplementar.": "Hay que vigilar la proteína, el hierro, el calcio y la vitamina B#, que en una dieta vegana se debe suplementar.",
"Menjar unes #–# g d’hidrats per kg durant #–# hores abans d’una cursa de més de # minuts.": "Comer unos #–# g de hidratos por kg durante #–# horas antes de una carrera de más de # minutos.",
"Omple els dipòsits de glucogen i ajuda a mantenir el ritme al final.": "Llena los depósitos de glucógeno y ayuda a mantener el ritmo al final.",
"L’intestí s’entrena.": "El intestino se entrena.",
"Pren hidrats a les tirades llargues de manera regular, començant per poca quantitat, i ves pujant.": "Toma hidratos en las tiradas largas de forma regular, empezando por poca cantidad, y ve subiendo.",
"Evita la fibra i el greix abans de córrer.": "Evita la fibra y la grasa antes de correr.",
"És quan el cos s’adapta a l’entrenament.": "Es cuando el cuerpo se adapta al entrenamiento.",
"Sense descans, l’esforç s’acumula i augmenta el risc de lesió.": "Sin descanso, el esfuerzo se acumula y aumenta el riesgo de lesión.",
"Si el pols en repòs del matí està clarament per sobre del teu habitual diversos dies, pot indicar cansament, estrès o que estàs a punt de posar-te malalt.": "Si el pulso en reposo de la mañana está claramente por encima de tu habitual varios días, puede indicar cansancio, estrés o que estás a punto de ponerte enfermo.",
"Un sol dia no vol dir res.": "Un solo día no significa nada.",
"Es pot, però a poc a poc: com a molt mig quilo per setmana, amb prou proteïna i sense retallar mai els dies intensos.": "Se puede, pero poco a poco: como mucho medio kilo por semana, con suficiente proteína y sin recortar nunca los días intensos.",
"Si baixes massa ràpid, perds múscul i rendiment.": "Si bajas demasiado rápido, pierdes músculo y rendimiento.",
"Els principis d’entrenament són els mateixos.": "Los principios de entrenamiento son los mismos.",
"La fase del cicle té un efecte petit i molt variable en el rendiment, per això Kalyos s’adapta als símptomes i no a la fase.": "La fase del ciclo tiene un efecto pequeño y muy variable en el rendimiento, por eso Kalyos se adapta a los síntomas y no a la fase.",
"Sí, si no hi ha contraindicacions i l’equip obstètric hi està d’acord.": "Sí, si no hay contraindicaciones y el equipo obstétrico está de acuerdo.",
"Es recomanen uns # minuts setmanals d’activitat moderada.": "Se recomiendan unos # minutos semanales de actividad moderada.",
"Si ja corries, pots continuar a ritme suau, escoltant el cos.": "Si ya corrías, puedes continuar a ritmo suave, escuchando al cuerpo.",
"Les guies recomanen esperar unes # setmanes, caminar i treballar el sòl pèlvic abans.": "Las guías recomiendan esperar unas # semanas, caminar y trabajar el suelo pélvico antes.",
"Si notes pèrdues d’orina, pes a la zona pèlvica o dolor, consulta un fisioterapeuta de sòl pèlvic.": "Si notas pérdidas de orina, peso en la zona pélvica o dolor, consulta a un fisioterapeuta de suelo pélvico.",
"Amb la menopausa es perd múscul i densitat òssia més de pressa.": "Con la menopausia se pierde músculo y densidad ósea más deprisa.",
"La força dues vegades per setmana, prou proteïna, calci i vitamina D ajuden a protegir-los.": "La fuerza dos veces por semana, suficiente proteína, calcio y vitamina D ayudan a protegerlos.",
"Córrer continua sent molt recomanable.": "Correr sigue siendo muy recomendable.",
"Sí, i és molt beneficiós.": "Sí, y es muy beneficioso.",
"Amb diabetis tipus # cal mesurar la glucosa abans, durant les sessions llargues i després, portar hidrats ràpids i ajustar la insulina amb l’equip mèdic.": "Con diabetes tipo # hay que medir la glucosa antes, durante las sesiones largas y después, llevar hidratos rápidos y ajustar la insulina con el equipo médico.",
"Sí, amb l’asma ben controlada.": "Sí, con el asma bien controlada.",
"Escalfa de manera progressiva, porta sempre l’inhalador i, amb fred, pol·len o contaminació, baixa la intensitat o entrena a cobert.": "Calienta de forma progresiva, lleva siempre el inhalador y, con frío, polen o contaminación, baja la intensidad o entrena a cubierto.",
"Alternant córrer i caminar: per exemple, # vegades # minut corrent i # caminant, i cada setmana una mica més de córrer.": "Alternando correr y caminar: por ejemplo, # veces # minuto corriendo y # caminando, y cada semana un poco más de correr.",
"En # setmanes pots córrer uns # minuts seguits.": "En # semanas puedes correr unos # minutos seguidos.",
"Amb el mateix principi de molt volum suau, afegint pujades, tirades per corriols i força.": "Con el mismo principio de mucho volumen suave, añadiendo cuestas, tiradas por senderos y fuerza.",
"A la cursa, camina les pujades fortes i menja des del principi.": "En la carrera, camina las subidas fuertes y come desde el principio.",
"Les dosis eficaces són de # a # mg per kg de pes, uns # minuts abans.": "Las dosis eficaces son de # a # mg por kg de peso, unos # minutos antes.",
"Dosis més altes (# mg/kg) donen més efectes secundaris i no més benefici.": "Dosis más altas (# mg/kg) dan más efectos secundarios y no más beneficio.",
"Entre # i # hores, #–# g d’hidrats per hora.": "Entre # y # horas, #–# g de hidratos por hora.",
"En esforços més llargs, fins a # g per hora combinant glucosa i fructosa, sempre provat abans en entrenaments.": "En esfuerzos más largos, hasta # g por hora combinando glucosa y fructosa, siempre probado antes en entrenamientos.",
"En sessions intenses, arribar amb els dipòsits de glucogen plens ajuda a mantenir el ritme a les últimes sèries.": "En sesiones intensas, llegar con los depósitos de glucógeno llenos ayuda a mantener el ritmo en las últimas series.",
"Un àpat ric en hidrats #–# hores abans és la pauta més estudiada.": "Una comida rica en hidratos #–# horas antes es la pauta más estudiada.",
"Revisat el": "Revisado el",
"Última revisió:": "Última revisión:",
"Fals.": "Falso.",
"Vistiplau mèdic": "Visto bueno médico",
"Pel que has indicat a la teva salut, et recomanem parlar amb un metge abans de fer intensitat alta. Mentrestant, el pla només té sessions suaus.": "Por lo que has indicado sobre tu salud, te recomendamos hablar con un médico antes de hacer intensidad alta. Mientras tanto, el plan solo tiene sesiones suaves.",
"Ja tinc el vistiplau": "Ya tengo el visto bueno",
"Ja tinc el vistiplau mèdic": "Ya tengo el visto bueno médico",
"Per què ›": "Por qué ›",
"Mode embaràs": "Modo embarazo",
"Activitat moderada, uns # minuts per setmana, sense sèries ni curses. Has de poder parlar mentre et mous. Segueix sempre les indicacions de la llevadora.": "Actividad moderada, unos # minutos por semana, sin series ni carreras. Tienes que poder hablar mientras te mueves. Sigue siempre las indicaciones de la matrona.",
"Postpart": "Posparto",
"Ara toca caminar i recuperar el sòl pèlvic. Les guies recomanen tornar a córrer a partir de les # setmanes i, si pots, després d’una valoració amb un fisioterapeuta de sòl pèlvic.": "Ahora toca caminar y recuperar el suelo pélvico. Las guías recomiendan volver a correr a partir de las # semanas y, si puedes, después de una valoración con un fisioterapeuta de suelo pélvico.",
"Tornada després de la lesió": "Vuelta tras la lesión",
"Ja estic recuperat ›": "Ya estoy recuperado ›",
"Atenció": "Atención",
"Fa més de # mesos sense regla. Pot ser un senyal de poca energia disponible (REDs), que afecta els ossos i el rendiment. Consulta un metge o un dietista-nutricionista.": "Hace más de # meses sin regla. Puede ser una señal de poca energía disponible (REDs), que afecta a los huesos y al rendimiento. Consulta a un médico o a un dietista-nutricionista.",
"Córrer-caminar": "Correr-caminar",
"Les primeres setmanes alternes córrer i caminar. Cada setmana corres una mica més. És la manera més segura de començar.": "Las primeras semanas alternas correr y caminar. Cada semana corres un poco más. Es la forma más segura de empezar.",
"Entesos ›": "Entendido ›",
"Vols una versió amb menys pantalles i la lletra més gran?": "¿Quieres una versión con menos pantallas y la letra más grande?",
"Sí": "Sí",
"No, gràcies": "No, gracias",
"En aquesta etapa la força és clau per als ossos i els músculs: el pla hi afegeix exercicis d’equilibri. Si les sufocacions o el son t’afecten, indica-ho al check-in i ajustarem.": "En esta etapa la fuerza es clave para los huesos y los músculos: el plan añade ejercicios de equilibrio. Si los sofocos o el sueño te afectan, indícalo en el check-in y ajustaremos.",
"Com estàs avui": "Cómo estás hoy",
"Com t’has llevat? (# preguntes)": "¿Cómo te has levantado? (# preguntas)",
"Dubtes": "Dudas",
"Com ha de ser el plat avui": "Cómo debe ser el plato hoy",
"La setmana passada va anar segons el previst, així que continuem amb el pla.": "La semana pasada fue según lo previsto, así que seguimos con el plan.",
"Sense intensitat alta fins que tinguis el vistiplau mèdic.": "Sin intensidad alta hasta que tengas el visto bueno médico.",
"Un rodatge a la setmana sense impacte, per protegir les articulacions.": "Un rodaje a la semana sin impacto, para proteger las articulaciones.",
"Mode malaltia: descans i sessions suaus.": "Modo enfermedad: descanso y sesiones suaves.",
"Els ritmes són # s/km més ràpids: les sessions de qualitat et costaven menys del previst.": "Los ritmos son # s/km más rápidos: las sesiones de calidad te costaban menos de lo previsto.",
"La setmana és un # % més lleugera: les sessions et costaven més del previst.": "La semana es un # % más ligera: las sesiones te costaban más de lo previsto.",
"Aquesta setmana és un # % més lleugera, tal com vas acceptar.": "Esta semana es un # % más ligera, tal como aceptaste.",
"Flocs de civada amb llet, plàtan i mel": "Copos de avena con leche, plátano y miel",
"Pa amb melmelada, suc i plàtan": "Pan con mermelada, zumo y plátano",
"L’esmorzar que ja has provat, # h abans": "El desayuno que ya has probado, # h antes",
"Batut de plàtan i llet": "Batido de plátano y leche",
"Arròs amb llet o pa amb mel": "Arroz con leche o pan con miel",
"Fruita i un entrepà de recuperació": "Fruta y un bocadillo de recuperación",
"Dia de tirada llarga · més hidrats": "Día de tirada larga · más hidratos",
"Càrrega d’hidrats": "Carga de hidratos",
"Dia de cursa": "Día de carrera",
"Rodatge o caminada suau": "Rodaje o caminata suave",
"Activitat suau · test de la parla": "Actividad suave · test del habla",
"Rodatge suau (sense intensitat)": "Rodaje suave (sin intensidad)",
"Tornada progressiva · suau": "Vuelta progresiva · suave",
"Bici, el·líptica, aigua o caminar ràpid": "Bici, elíptica, agua o caminar rápido",
"Córrer-caminar · # × # min": "Correr-caminar · # × # min",
"Caminar + sòl pèlvic": "Caminar + suelo pélvico",
"Pujades · # × # min": "Cuestas · # × # min",
"Tirada llarga per muntanya": "Tirada larga por montaña",
"Test de forma · # km": "Test de forma · # km",
"Treball aeròbic sense impacte": "Trabajo aeróbico sin impacto",
"El dia que has preparat": "El día que has preparado",
"Pla · Començar a córrer": "Plan · Empezar a correr",
"Pla · Estar en forma": "Plan · Estar en forma",
"Pla · Salut i benestar": "Plan · Salud y bienestar",
"Pots canviar d’idioma quan vulguis.": "Puedes cambiar de idioma cuando quieras.",
"Check-in desat. Puntuació del dia: #.": "Check-in guardado. Puntuación del día: #.",
"Sessió desada. Bona feina.": "Sesión guardada. Buen trabajo.",
"Desat.": "Guardado.",
"Copiat.": "Copiado.",
"Respon totes les preguntes abans de desar.": "Responde todas las preguntas antes de guardar.",
"Bona nit": "Buenas noches",
"Bona tarda": "Buenas tardes",
"Bon dia": "Buenos días",
"Pla creat: # setmanes fins a la cursa.": "Plan creado: # semanas hasta la carrera.",
"Pla creat: # setmanes. Es renovarà sol.": "Plan creado: # semanas. Se renovará solo.",
"Ingredients afegits a la llista.": "Ingredientes añadidos a la lista.",
"# ingredients afegits a la llista.": "# ingredientes añadidos a la lista.",
"Escriu la teva edat: ens ajuda a fer el pla més segur.": "Escribe tu edad: nos ayuda a hacer el plan más seguro.",
"Tria la data de la cursa.": "Elige la fecha de la carrera.",
"Hora de prendre hidrats": "Hora de tomar hidratos",
"Comencem.": "Empezamos.",
"Sessió acabada. Molt bona feina.": "Sesión terminada. Muy buen trabajo.",
"Ara!": "¡Ahora!",
"Sèrie # de #": "Serie # de #",
"Recta # de #": "Recta # de #",
"Recupera caminant": "Recupera caminando",
"Trot molt suau": "Trote muy suave",
"Últim bloc": "Último bloque",
"Rodatge suau amb rectes": "Rodaje suave con rectas",
"Tirada contínua": "Tirada continua",
"Talons al cul": "Talones al glúteo",
"Passes laterals": "Pasos laterales",
"Rectes progressives": "Rectas progresivas",
"Exercici tècnic": "Ejercicio técnico"
},
    /* Ajustos del pla */
    {
  'activat': 'activado', 'desactivat': 'desactivado',
  'la sessió es va deixar estar i el pla continua sense recuperar-la.': 'la sesión se dejó y el plan continúa sin recuperarla.',
  'descans en lloc de la sessió, perquè tenies dolor.': 'descanso en lugar de la sesión, porque tenías dolor.',
  'sessió suau en lloc d’intensa, perquè la recuperació era baixa.': 'sesión suave en lugar de intensa, porque la recuperación era baja.',
  'sessió suau en lloc d’intensa, perquè havies dormit poc.': 'sesión suave en lugar de intensa, porque habías dormido poco.',
  'sessió suau en lloc d’intensa, perquè no estaves en plena forma.': 'sesión suave en lugar de intensa, porque no estabas en plena forma.',
  'sessió suau en lloc d’intensa, perquè tenies dolor.': 'sesión suave en lugar de intensa, porque tenías dolor.',
  'una sèrie menys, perquè no estaves en plena forma.': 'una serie menos, porque no estabas en plena forma.',
  'bici o natació en lloc de córrer, perquè ho vas demanar.': 'bici o natación en lugar de correr, porque lo pediste.',
  'descans en lloc de la sessió, perquè no estaves en plena forma.': 'descanso en lugar de la sesión, porque no estabas en plena forma.'
},
    /* Entrevistes */
    {
  'Notes de l’entrevistador (per a tu)': 'Notas del entrevistador (para ti)', 'Què fa servir ara (apps, entrenador...)': 'Qué usa ahora (apps, entrenador...)', 'Quant paga ara': 'Cuánto paga ahora',
  'La seva frustració principal': 'Su frustración principal', 'La frase més rellevant que ha dit': 'La frase más relevante que ha dicho', 'On s’ha encallat': 'Dónde se ha atascado', 'Altres notes': 'Otras notas',
  'Desar les notes': 'Guardar las notas', 'Desat al registre comú d’entrevistes ✓': 'Guardado en el registro común de entrevistas ✓', 'Les respostes es guarden soles al registre comú d’entrevistes.': 'Las respuestas se guardan solas en el registro común de entrevistas.',
  'Registre comú d’entrevistes': 'Registro común de entrevistas', 'Totes les entrevistes': 'Todas las entrevistas', 'Copiar-ho tot (text)': 'Copiarlo todo (texto)', 'Copiar com a CSV': 'Copiar como CSV', 'Actualitzar ›': 'Actualizar ›',
  'Pla que s’adapta': 'Plan que se adapta', 'Menjar segons l’entrenament': 'Comida según el entrenamiento', 'Sessió en directe': 'Sesión en directo', 'Troba el menú de la setmana': 'Encuentra el menú de la semana',
  'Troba quina sessió toca demà': 'Encuentra qué sesión toca mañana', 'Fes el check-in del matí': 'Haz el check-in de la mañana', 'Mira què has de menjar abans d’entrenar': 'Mira qué debes comer antes de entrenar', 'Pregunta a Kalyos sobre la cafeïna': 'Pregunta a Kalyos sobre la cafeína',
  'Fet': 'Hecho', 'No ho trobo': 'No lo encuentro', '50 o més': '50 o más'
}
    ,
    /* Textos que faltaven (els va trobar la prova de cobertura de tests/) */
    {
      'Dormir poc s’associa a pitjor rendiment i a una recuperació més lenta. Apunta a 7–9 hores.': 'Dormir poco se asocia a un peor rendimiento y a una recuperación más lenta. Intenta dormir de 7 a 9 horas.',
      'Dia de qualitat': 'Día de calidad', 'Dia de tirada llarga': 'Día de tirada larga', 'més hidrats': 'más hidratos', 'Dia suau': 'Día suave', 'Dia de descans': 'Día de descanso', 'Dia de cursa': 'Día de carrera', 'Càrrega d’hidrats': 'Carga de hidratos',
      'El ritme suau es manté estable: és normal, la millora sol arribar al cap d’unes setmanes.': 'El ritmo suave se mantiene estable: es normal, la mejora suele llegar al cabo de unas semanas.',
      'No hi ha cap sessió en marxa.': 'No hay ninguna sesión en marcha.',
      'El descans és quan el cos s’adapta a l’entrenament. Pots caminar o fer mobilitat suau.': 'El descanso es cuando el cuerpo se adapta al entrenamiento. Puedes caminar o hacer movilidad suave.',
      'Presentació de Kalyos': 'Presentación de Kalyos', 'Ritme per quilòmetre': 'Ritmo por kilómetro',
      'Objectiu': 'Objetivo', 'Construcció': 'Construcción', 'Específic': 'Específico', 'Posada a punt': 'Puesta a punto'
    }
  ),
  /* Començaments de frase que porten una part variable */
  patterns: [
  [/^Pla de mitja marató/, 'Plan de media maratón'], [/^Pla de marató/, 'Plan de maratón'], [/^Pla de (\d+K)/, 'Plan de $1'], [/^Pla de /, 'Plan de '],
  [/^cursa el /, 'carrera el '], [/^Cap a la mitja marató del /, 'Hacia la media maratón del '], [/^Cap a la marató del /, 'Hacia la maratón del '], [/^Cap al (\d+K) del /, 'Hacia el $1 del '],
  [/^Mitja marató/, 'Media maratón'], [/^Marató/, 'Maratón'], [/\+ força/g, '+ fuerza'], [/^Cicle: activat/, 'Ciclo: activado'], [/^Cicle: desactivat/, 'Ciclo: desactivado'], [/^Al·lèrgies: /, 'Alergias: '], [/fruits secs/g, 'frutos secos'],
  [/^Trail de /, 'Trail de '], [/^Cursa · /, 'Carrera · '], [/ setmanes de pla$/, ' semanas de plan'], [/^Falten (\d+) dies$/, 'Faltan $1 días'], [/^La sessió del /, 'La sesión del '], [/ s’ha mogut al /, ' se ha movido al '],
  [/^Tornada progressiva per la lesió fins al /, 'Vuelta progresiva por la lesión hasta el '], [/^Fins al /, 'Hasta el '],
  [/^Bona base\. La pròxima vegada hi pots afegir (.+)$/, function(m, x){ return 'Buena base. La próxima vez puedes añadir ' + x.replace(/proteïna/g, 'proteína').replace(/hidrats/g, 'hidratos').replace(/verdura o fruita/g, 'verdura o fruta').replace(/ i /g, ' y '); }],
  [/ Filtre actiu: sense /, ' Filtro activo: sin '], [/^Setmana del /, 'Semana del '], [/^Tirada llarga el /, 'Tirada larga el '],
  [/setmana (\d+) de (\d+) \((Base|Construcció|Específic|Posada a punt)\)/, function(m, a, b, f){ return 'semana ' + a + ' de ' + b + ' (' + ({ Base: 'Base', 'Construcció': 'Construcción', 'Específic': 'Específico', 'Posada a punt': 'Puesta a punto' })[f] + ')'; }],
  [/^Últims (\d+) dies: (\d+) sessions, /, 'Últimos $1 días: $2 sesiones, '], [/esforç mitjà/, 'esfuerzo medio'], [/^Recuperació mitjana: /, 'Recuperación media: '],
  [/^Molèsties: cap\.$/, 'Molestias: ninguna.'], [/^Molèsties: /, 'Molestias: '], [/^Menjar \((\d+) dies\): (\d+) àpats registrats, (\d+) complets\.$/, 'Comida ($1 días): $2 comidas registradas, $3 completas.']
],
  /* Dates, dies de la setmana i salutacions dins de qualsevol text */
  dateRules: [
    [/(^|[^A-Za-zÀ-ú])(dilluns|dimarts|dimecres|dijous|divendres|dissabte|diumenge)(?=$|[^A-Za-zÀ-ú])/g, function(m, a, d){ return a + days[d]; }],
    [/(^|[^A-Za-zÀ-ú])(Dilluns|Dimarts|Dimecres|Dijous|Divendres|Dissabte|Diumenge)(?=$|[^A-Za-zÀ-ú])/g, function(m, a, d){ return a + cap(days[d.toLowerCase()]); }],
    [/ d’(abril|agost|octubre)/g, ' de $1'],
    [/ de (gener|febrer|març|abril|maig|juny|juliol|agost|setembre|octubre|novembre|desembre)(?=$|[^A-Za-zÀ-ú])/g, function(m, mo){ return ' de ' + months[mo]; }],
    [/(\d) (gen\.|febr\.|març|abr\.|maig|juny|jul\.|ag\.|set\.|oct\.|nov\.|des\.)/g, function(m, n, mo){ return n + ' ' + monthsShort[mo]; }],
    [/(^|\s)(DL|DT|DC|DJ|DV|DS|DG|Dl|Dt|Dc|Dj|Dv|Ds|Dg)(?=\s|$)/g, function(m, a, d){ return a + dayAbbr[d]; }],
    [/^Bona nit/, 'Buenas noches'], [/^Bona tarda/, 'Buenas tardes'], [/^Bon dia/, 'Buenos días']
  ]
};
})();

(function(){
'use strict';

/* ═══ src/1-base/1-utils.js ═══ */
/* Kalyos · Utilitats: dates, formats, desar dades i fonts científiques.
   Ordre: cada fitxer pot substituir funcions dels anteriors (vegeu index.html).
*/
/* ───────────── Utilitats ───────────── */
/* Modes: les dades reals, la demostració i les entrevistes es guarden per separat */
var MODE_KEY = 'kalyos-mode', REAL_KEY = 'kalyos-v3', DEMO_KEY = 'kalyos-demo', IVUSER_KEY = 'kalyos-ivuser', IV_KEY = 'kalyos-interviews';
function storeGet(k){ try { return localStorage.getItem(k); } catch (e) { return null; } }
function storeSet(k, v){ try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
function mode(){ return storeGet(MODE_KEY) || 'real'; }
function keyFor(m){ return m === 'demo' ? DEMO_KEY : (m === 'iv' ? IVUSER_KEY : REAL_KEY); }
var KEY = keyFor(mode());
function setMode(m){ storeSet(MODE_KEY, m); KEY = keyFor(m); S = load(); weekView = null; }
var IV = (function(){ try { return JSON.parse(storeGet(IV_KEY)) || { list: [] }; } catch (e) { return { list: [] }; } })();
if (!IV.list) IV.list = [];
function ivSave(){ storeSet(IV_KEY, JSON.stringify(IV)); }
function ivLog(ev){ if (!IV.active) return; ev.t = Date.now() - IV.active.start; IV.active.events.push(ev); if (IV.active.events.length > 3000) IV.active.events.shift(); ivSave(); }
var $ = function(s, r){ return (r || document).querySelector(s); };
var $$ = function(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function clamp(x, a, b){ return Math.max(a, Math.min(b, x)); }
function r1(x){ return Math.round(x * 10) / 10; }
function fmtNum(x){ return String(x).replace('.', ','); }
var pad = function(n){ return String(n).padStart(2, '0'); };
function isoOf(d){ return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function parseD(s){ var p = s.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
function today(){ return isoOf(new Date()); }
function addDays(s, n){ var d = parseD(s); d.setDate(d.getDate() + n); return isoOf(d); }
function dow(s){ return (parseD(s).getDay() + 6) % 7; }
function monday(s){ return addDays(s, -dow(s)); }
function daysBetween(a, b){ return Math.round((parseD(b) - parseD(a)) / 864e5); }
var DIES = ['DL','DT','DC','DJ','DV','DS','DG'];
var DIES_LL = ['dilluns','dimarts','dimecres','dijous','divendres','dissabte','diumenge'];
var MESOS = ['gen.','febr.','març','abr.','maig','juny','jul.','ag.','set.','oct.','nov.','des.'];
var MESOS_LL = ['de gener','de febrer','de març','d’abril','de maig','de juny','de juliol','d’agost','de setembre','d’octubre','de novembre','de desembre'];
function fmtShort(s){ var d = parseD(s); return DIES[dow(s)] + ' ' + d.getDate() + ' ' + MESOS[d.getMonth()]; }
function fmtLong(s){ var d = parseD(s); return DIES_LL[dow(s)] + ' ' + d.getDate() + ' ' + MESOS_LL[d.getMonth()]; }
function fmtDay(s){ var d = parseD(s); return d.getDate() + ' ' + MESOS_LL[d.getMonth()]; }
function parseTime(t){
  if (!t) return 0; t = String(t).trim();
  var hm = /^\d{1,2}\s*h\s*\d{1,2}\s*(min|m|')?$/i.test(t); /* «1h49» o «1 h 49 min» vol dir hores i minuts */
  t = t.replace(/\s*(min|m)$/i, '').replace(/\s+/g, '').replace(/[.,hH']/g, ':').replace(/:+/g, ':');
  if (hm) t += ':00';
  if (!/^\d{1,2}(:\d{1,2}){1,2}$/.test(t)) return 0;
  var p = t.split(':').map(Number); if (p.some(function(x, i){ return i > 0 && x > 59; })) return 0;
  return p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p[0] * 60 + p[1];
}
function fmtPace(s){ s = Math.round(s); return Math.floor(s / 60) + ':' + pad(s % 60); }
function fmtTime(s){ s = Math.round(s); var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return h ? h + ':' + pad(m) + ':' + pad(x) : m + ':' + pad(x); }
function fmtMin(m){ m = Math.round(m); return m >= 60 ? Math.floor(m / 60) + ' h ' + (m % 60 ? pad(m % 60) + ' min' : '') : m + ' min'; }
function norm(s){ return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

var S = null;
function load(){ try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; } }
function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function L(date){ S.logs = S.logs || {}; return S.logs[date] || (S.logs[date] = {}); }
function Lget(date){ return (S && S.logs && S.logs[date]) || {}; }

var toastT;

/* ───────────── Fonts científiques ───────────── */
var SRC = {
  polar: { t: 'Polarized training has greater impact on key endurance variables than threshold, high intensity, or high volume training.', c: 'Stöggl T, Sperlich B. Front Physiol. 2014;5:33.', u: 'https://pubmed.ncbi.nlm.nih.gov/24550842/' },
  taper: { t: 'Effects of tapering on performance: a meta-analysis.', c: 'Bosquet L, Montpetit J, Arvisais D, Mujika I. Med Sci Sports Exerc. 2007;39(8):1358-65.', u: 'https://pubmed.ncbi.nlm.nih.gov/17762369/' },
  strength: { t: 'The effectiveness of exercise interventions to prevent sports injuries: a systematic review and meta-analysis of randomised controlled trials.', c: 'Lauersen JB, Bertelsen DM, Andersen LB. Br J Sports Med. 2014;48(11):871-7.', u: 'https://pubmed.ncbi.nlm.nih.gov/24100287/' },
  progress: { t: 'Excessive progression in weekly running distance and risk of running-related injuries: an association which varies according to type of injury.', c: 'Nielsen RO, et al. J Orthop Sports Phys Ther. 2014;44(10):739-47.', u: 'https://vbn.aau.dk/da/publications/excessive-progression-in-weekly-running-distance-and-risk-of-runn' },
  session: { t: 'Spikes in running distance in a single session and the risk of running-related overuse injury (dades de rellotges Garmin).', c: 'Br J Sports Med. 2025.', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12421110' },
  nutri: { t: 'Position of the Academy of Nutrition and Dietetics, Dietitians of Canada, and the American College of Sports Medicine: Nutrition and Athletic Performance.', c: 'Thomas DT, Erdman KA, Burke LM. J Acad Nutr Diet. 2016;116(3):501-28.', u: 'https://doi.org/10.1016/j.jand.2015.12.006' },
  carbs: { t: 'Carbohydrates for training and competition.', c: 'Burke LM, Hawley JA, Wong SH, Jeukendrup AE. J Sports Sci. 2011;29 Suppl 1:S17-27.', u: 'https://pubmed.ncbi.nlm.nih.gov/21660838/' },
  protein: { t: 'International Society of Sports Nutrition Position Stand: protein and exercise.', c: 'Jäger R, Kerksick CM, Campbell BI, et al. J Int Soc Sports Nutr. 2017;14:20.', u: 'https://pubmed.ncbi.nlm.nih.gov/28642676/' },
  caffeine: { t: 'International society of sports nutrition position stand: caffeine and exercise performance.', c: 'Guest NS, VanDusseldorp TA, Nelson MT, et al. J Int Soc Sports Nutr. 2021;18(1):1.', u: 'https://pubmed.ncbi.nlm.nih.gov/33388079/' },
  cycle: { t: 'The Effects of Menstrual Cycle Phase on Exercise Performance in Eumenorrheic Women: A Systematic Review and Meta-Analysis.', c: 'McNulty KL, Elliott-Sale KJ, Dolan E, et al. Sports Med. 2020;50(10):1813-27.', u: 'https://pubmed.ncbi.nlm.nih.gov/32661839/' },
  sleep: { t: 'Sleep and athletic performance: the effects of sleep loss on exercise performance, and physiological and cognitive responses to exercise.', c: 'Fullagar HH, et al. Sports Med. 2015;45(2):161-86.', u: 'https://pubmed.ncbi.nlm.nih.gov/25315456/' },
  srpe: { t: 'A new approach to monitoring exercise training.', c: 'Foster C, Florhaug JA, Franklin J, et al. J Strength Cond Res. 2001;15(1):109-15.', u: 'https://pubmed.ncbi.nlm.nih.gov/11708692/' }
};

/* ═══ src/1-base/2-pla.js ═══ */
/* Kalyos · Motor del pla: ritmes, generador de setmanes, sessió del dia, puntuacions i nutrició.
   Ordre: cada fitxer pot substituir funcions dels anteriors (vegeu index.html).
*/
/* ───────────── Constants del pla ───────────── */
var RACES = ['5K', '10K', '21K', '42K'];
var RACE_LABEL = { '5K': '5K', '10K': '10K', '21K': 'Mitja marató', '42K': 'Marató' };
var RACE_CHIP = { '5K': '5K', '10K': '10K', '21K': 'MITJA', '42K': 'MARATÓ' };
var DIST = { '5K': 5, '10K': 10, '21K': 21.0975, '42K': 42.195 };
var LEVELS = ['nou', 'intermedi', 'avancat'];
var LEVEL_LABEL = { nou: 'Començo', intermedi: 'Intermedi', avancat: 'Avançat' };
var LEVEL_HINT = { nou: 'Menys de 15 km per setmana o menys d’un any corrent', intermedi: '15–35 km per setmana', avancat: 'Més de 35 km per setmana' };
var PEAK = { '5K': [25, 35, 45], '10K': [30, 42, 55], '21K': [38, 50, 65], '42K': [50, 65, 80] };
var LONGCAP = { '5K': [10, 12, 15], '10K': [12, 16, 20], '21K': [16, 20, 24], '42K': [26, 30, 34] };
var BASEKM = [12, 25, 40];
var DEFAULT_GOAL = { '5K': [1800, 1500, 1200], '10K': [3720, 3000, 2580], '21K': [8100, 6600, 5700], '42K': [17100, 13800, 11700] };
var TEMPLATE = {
  3: [[1, 'q1'], [3, 'easy'], [6, 'long']],
  4: [[1, 'q1'], [2, 'easy'], [3, 'q2'], [6, 'long']],
  5: [[0, 'easy'], [1, 'q1'], [3, 'q2'], [4, 'easy'], [6, 'long']],
  6: [[0, 'easy'], [1, 'q1'], [2, 'easy'], [3, 'q2'], [4, 'easy'], [6, 'long']]
};
var ALLERGENS = ['Gluten', 'Lactis', 'Ou', 'Fruits secs', 'Peix', 'Soja'];
var ZONE_BG = { Z1: 'var(--z1)', Z2: 'var(--z2)', Z3: 'var(--z3)', Z4: 'var(--z4)', Z5: 'var(--z5)' };
function zoneTag(z){ return z ? '<span class="zone ' + (z === 'Z5' ? 'z5' : (z === 'Z4' ? 'z4' : '')) + '" style="background:' + (ZONE_BG[z] || 'var(--z2)') + '">' + z + '</span>' : ''; }

/* ───────────── Ritmes (fórmula de Riegel) ───────────── */
var RP_ZONE = { '5K': 'Z5', '10K': 'Z4', '21K': 'Z4', '42K': 'Z3' };

/* ───────────── Generador del pla ───────────── */
function phaseOf(i, B){ if (i >= B) return 'Posada a punt'; var f = i / B; return f < 0.35 ? 'Base' : (f < 0.75 ? 'Construcció' : 'Específic'); }

function buildPlan(p, fromDate){
  var start = monday(fromDate), raceMon = monday(p.raceDate);
  var n = Math.max(1, Math.round(daysBetween(start, raceMon) / 7) + 1);
  var lvl = Math.max(0, LEVELS.indexOf(p.level));
  var peak = PEAK[p.race][lvl];
  var taper = (p.race === '21K' || p.race === '42K') ? 2 : 1;
  if (n <= taper) taper = Math.max(0, n - 1);
  var B = n - taper;
  var startKm = clamp(Number(p.baseKm) || BASEKM[lvl], 8, peak);
  var vols = [], cur = startKm;
  for (var i = 0; i < B; i++){
    if (i > 0) cur = Math.min(peak, cur * 1.08);
    var rec = (i % 4 === 3) && i < B - 1;
    vols.push({ km: rec ? cur * 0.75 : cur, rec: rec });
  }
  var last = vols.length ? vols[vols.length - 1].km : startKm;
  if (taper === 2){ vols.push({ km: last * 0.7, rec: false }); vols.push({ km: last * 0.5, rec: false }); }
  else if (taper === 1){ vols.push({ km: last * 0.55, rec: false }); }

  var P = paces(p);
  var maxLong = Math.max(5, Math.round(startKm * 0.35));
  var weeks = [];
  var phaseCount = {};
  for (var w = 0; w < n; w++){
    var phase = phaseOf(w, B);
    phaseCount[phase] = (phaseCount[phase] || 0) + 1;
    var k = phaseCount[phase] - 1;
    var mon = addDays(start, 7 * w);
    var isRaceWeek = w === n - 1;
    var V = vols[w].km;
    var days = [null, null, null, null, null, null, null];
    if (isRaceWeek){
      days = [null, null, null, null, null, null, null];
    } else {
      var tpl = TEMPLATE[clamp(Number(p.days) || 4, 3, 6)];
      var shift = (Number(p.longDay) || 6) - 6;
      var nQ = tpl.filter(function(t){ return t[1] !== 'easy' && t[1] !== 'long'; }).length;
      var sessions = [];
      var used = 0;
      tpl.forEach(function(t){
        var kind = t[1];
        if (kind === 'q2' && (lvl === 0 || phase === 'Base' || phase === 'Posada a punt')) kind = 'strides';
        sessions.push({ day: (t[0] + shift + 7) % 7, kind: kind });
      });
      // qualitat primer (km segons l'estructura), després tirada llarga i la resta de rodatges
      sessions.forEach(function(s){
        if (s.kind === 'q1' || s.kind === 'q2'){ s.obj = quality(s.kind, phase, vols[w].rec ? Math.max(0, k - 2) : k, p, P, lvl); used += s.obj.km; }
      });
      var longShare = (Number(p.days) === 3) ? 0.4 : 0.3;
      var lg = Math.round(Math.min(V * longShare, LONGCAP[p.race][lvl], maxLong * 1.1));
      lg = Math.max(5, lg);
      if (vols[w].rec) lg = Math.max(5, Math.round(lg * 0.85));
      maxLong = Math.max(maxLong, lg);
      sessions.forEach(function(s){ if (s.kind === 'long'){ s.obj = longRun(lg, phase, p, P); used += lg; } });
      var easyN = sessions.filter(function(s){ return s.kind === 'easy' || s.kind === 'strides'; }).length;
      var each = easyN ? Math.max(4, Math.round((V - used) / easyN)) : 0;
      sessions.forEach(function(s){
        if (s.kind === 'easy') s.obj = easyRun(each, P, false);
        if (s.kind === 'strides') s.obj = easyRun(each, P, true);
      });
      // força: 2 dies per setmana (1 a la posada a punt), als dies de qualitat per mantenir suaus els dies suaus
      var strengthDays = sessions.filter(function(s){ return s.kind === 'q1' || s.kind === 'q2' || s.kind === 'strides'; }).slice(0, phase === 'Posada a punt' ? 1 : 2);
      strengthDays.forEach(function(s){ s.obj.strength = true; });
      sessions.forEach(function(s){ days[s.day] = s.obj; });
    }
    var tot = days.reduce(function(a, d){ return a + (d && d.km ? d.km : 0); }, 0);
    weeks.push({ i: w, mon: mon, phase: phase, rec: vols[w].rec, km: Math.round(tot), days: days, race: isRaceWeek });
  }
  // Els 6 dies abans de la cursa segueixen sempre la mateixa pauta, encara que caiguin a la setmana anterior
  var rb = raceBlock(p, P, lvl);
  for (var off = -6; off <= 6; off++){
    var dte = addDays(p.raceDate, off); if (dte < start) continue;
    var wk = null; for (var q = 0; q < weeks.length; q++){ if (weeks[q].mon === monday(dte)) wk = weeks[q]; }
    if (!wk) continue;
    if (off <= 0) wk.days[dow(dte)] = rb[off] || null; else if (wk.race) wk.days[dow(dte)] = null;
  }
  weeks.forEach(function(x){ x.km = Math.round(x.days.reduce(function(a, d){ return a + (d && d.km ? d.km : 0); }, 0)); });
  // Cap setmana no supera en més d'un 10 % la setmana més alta anterior (els augments bruscos s'associen a més lesions)
  var maxPrev = startKm;
  weeks.forEach(function(x){
    if (!x.race){
      var allowed = Math.round(maxPrev * 1.1), guard = 0;
      while (x.km > allowed && guard++ < 60){
        var easy = x.days.filter(function(d){ return d && d.type === 'easy' && d.km > 3; }).sort(function(m, n){ return n.km - m.km; })[0];
        var lng = x.days.filter(function(d){ return d && d.type === 'long' && d.km > 5; })[0];
        var tgt = easy || lng; if (!tgt) break;
        tgt.km -= 1; tgt.min = tgt.type === 'long' ? tgt.min - P.easy / 60 : tgt.km * P.easy / 60 + (tgt.title.indexOf('rectes') >= 0 ? 5 : 0);
        tgt.blocks[0].d = (tgt.type === 'long' && tgt.blocks.length > 1 ? tgt.km - parseInt(tgt.blocks[1].d, 10) : tgt.km) + ' km';
        x.km -= 1;
      }
    }
    maxPrev = Math.max(maxPrev, x.km);
  });
  return { v: 3, created: today(), from: start, weeks: weeks, n: n, paces: P };
}

function easyRun(km, P, strides){
  var blocks = [{ n: 'Rodatge suau', d: km + ' km', z: 'Z2', pace: fmtPace(P.easyLo) + '–' + fmtPace(P.easyHi) + '/km' }];
  if (strides) blocks.push({ n: '6 rectes progressives de 20 s', d: 'Recupera caminant', z: 'Z4' });
  return { type: 'easy', title: strides ? 'Rodatge suau amb rectes' : 'Rodatge suau', km: km, min: km * P.easy / 60 + (strides ? 5 : 0), zone: 'Z2', blocks: blocks,
    why: 'Prop del 80 % del temps d’entrenament a intensitat baixa construeix la base aeròbica amb poc desgast. Has de poder parlar mentre corres.', src: ['polar'], ev: 'moderada' };
}
function longRun(km, phase, p, P){
  var blocks, title = 'Tirada llarga';
  var fast = 0;
  if (phase === 'Específic' && (p.race === '21K' || p.race === '42K')){
    fast = p.race === '42K' ? Math.min(8, Math.round(km * 0.3)) : Math.min(5, Math.round(km * 0.25));
  }
  if (fast >= 2){
    title = 'Tirada llarga amb final a ritme de cursa';
    blocks = [{ n: 'Suau', d: (km - fast) + ' km', z: 'Z2', pace: fmtPace(P.easyLo) + '–' + fmtPace(P.easyHi) + '/km' },
              { n: 'Ritme de cursa', d: fast + ' km', z: RP_ZONE[p.race], pace: fmtPace(P.rp) + '/km' }];
  } else {
    blocks = [{ n: 'Tirada contínua', d: km + ' km', z: 'Z2', pace: fmtPace(P.easyLo) + '–' + fmtPace(P.easyHi) + '/km' }];
  }
  return { type: 'long', title: title, km: km, min: ((km - fast) * P.easy + fast * P.rp) / 60, zone: 'Z2', blocks: blocks,
    why: 'La tirada llarga millora la resistència i t’acostuma a estar molta estona corrent. Kalyos no la fa mai més d’un 10 % més llarga que la teva tirada més llarga dels últims 30 dies: els augments bruscos en una sola sessió s’associen a més lesions per sobrecàrrega.', src: ['session', 'progress'], ev: 'moderada' };
}
function quality(kind, phase, k, p, P, lvl){
  var wu = 15, cd = 10, easyKm = (wu + cd) * 60 / P.easy;
  var title, blocks, mainKm, mainMin, zone, why, src = ['polar'], ev = 'moderada';
  var maxR = lvl === 0 ? 6 : 8;
  if (kind === 'q1'){
    if (phase === 'Base'){
      var r = clamp(6 + k, 6, 10);
      title = 'Fartlek · ' + r + ' × 1 min';
      blocks = [{ n: r + ' × 1 min ràpid', d: '1 min suau entre cada un', z: 'Z4', pace: 'Ritme viu, controlat' }];
      mainMin = r * 2; mainKm = r * (60 / P.thr + 60 / P.easy); zone = 'Z4';
      why = 'Canvis de ritme curts per despertar la velocitat sense gaire fatiga, abans de les sèries més exigents.';
    } else if (phase === 'Construcció'){
      var dist = (p.race === '5K' || p.race === '10K') ? 800 : 1000;
      var reps = clamp(4 + k, 4, maxR);
      title = reps + ' × ' + dist + ' m';
      blocks = [{ n: reps + ' × ' + dist + ' m', d: '2 min trotant entre sèries', z: 'Z5', pace: fmtPace(P.int) + '/km' }];
      mainKm = reps * dist / 1000 + reps * 0.3; mainMin = reps * (dist / 1000 * P.int / 60 + 2); zone = 'Z5';
      why = 'Les sèries a ritme de 5K milloren el consum màxim d’oxigen. Combinades amb molt volum suau (entrenament polaritzat), donen més millores que entrenar sempre a ritme mitjà.';
    } else if (phase === 'Específic'){
      var spec = { '5K': [5, 1, 2], '10K': [3, 2, 2], '21K': [3, 3, 3], '42K': [2, 5, 3] }[p.race];
      title = spec[0] + ' × ' + spec[1] + ' km a ritme de cursa';
      blocks = [{ n: spec[0] + ' × ' + spec[1] + ' km', d: spec[2] + ' min trotant entre sèries', z: RP_ZONE[p.race], pace: fmtPace(P.rp) + '/km' }];
      mainKm = spec[0] * spec[1] + (spec[0] - 1) * 0.4; mainMin = spec[0] * (spec[1] * P.rp / 60) + (spec[0] - 1) * spec[2]; zone = RP_ZONE[p.race];
      why = 'Entrenar al ritme exacte de la cursa t’ajuda a interioritzar-lo i a gastar menys energia el dia de la cursa.';
    } else {
      title = '5 × 400 m a ritme de cursa';
      blocks = [{ n: '5 × 400 m', d: '90 s trotant entre sèries', z: RP_ZONE[p.race], pace: fmtPace(P.rp) + '/km' }];
      mainKm = 2 + 1; mainMin = 5 * (0.4 * P.rp / 60) + 6; zone = RP_ZONE[p.race];
      why = 'A la posada a punt es redueix el volum un 41–60 % però es manté la intensitat. Així arribes descansat i amb chispa.';
      src = ['taper']; ev = 'alta';
    }
  } else {
    if (phase === 'Construcció'){
      var mins = clamp(15 + 3 * k, 15, lvl === 2 ? 30 : 25);
      title = 'Tempo · ' + mins + ' min';
      blocks = [{ n: mins + ' min continus', d: 'Ritme còmodament dur', z: 'Z4', pace: fmtPace(P.thr) + '/km' }];
      mainMin = mins; mainKm = mins * 60 / P.thr; zone = 'Z4';
      why = 'El tempo a ritme llindar t’ensenya a aguantar un ritme alt durant més temps. Es fa amb moderació perquè la major part de l’entrenament ha de ser suau.';
    } else {
      var m2 = clamp(8 + 2 * k, 8, 12);
      title = '2 × ' + m2 + ' min a ritme llindar';
      blocks = [{ n: '2 × ' + m2 + ' min', d: '3 min trotant entre blocs', z: 'Z4', pace: fmtPace(P.thr) + '/km' }];
      mainMin = 2 * m2 + 3; mainKm = 2 * m2 * 60 / P.thr + 0.5; zone = 'Z4';
      why = 'Blocs a ritme llindar per mantenir la capacitat d’aguantar ritmes alts mentre afines el ritme de cursa.';
    }
  }
  blocks.unshift({ n: 'Escalfament', d: wu + ' min', z: 'Z1', pace: 'Molt suau' });
  blocks.push({ n: 'Tornada a la calma', d: cd + ' min', z: 'Z1', pace: 'Molt suau' });
  return { type: 'quality', title: title, km: Math.round(easyKm + mainKm), min: wu + cd + mainMin, zone: zone, blocks: blocks, why: why, src: src, ev: ev };
}
function raceBlock(p, P, lvl){
  var o = {};
  o[0] = { type: 'race', title: 'Cursa · ' + RACE_LABEL[p.race], km: Math.round(DIST[p.race] + 2), min: P.goal / 60 + 15, zone: RP_ZONE[p.race],
    blocks: [{ n: 'Escalfament', d: (p.race === '42K' ? '5–10' : '10–15') + ' min', z: 'Z1', pace: 'Molt suau, amb 3–4 rectes' }, { n: RACE_LABEL[p.race], d: fmtNum(r1(DIST[p.race])) + ' km', z: RP_ZONE[p.race], pace: fmtPace(P.rp) + '/km · objectiu ' + fmtTime(P.goal) }],
    why: 'Surt els primers quilòmetres uns segons més lent que el ritme objectiu i accelera a la segona meitat si et trobes bé. Res de nou el dia de la cursa: ni menjar, ni gels, ni sabatilles.', src: ['taper', 'nutri'], ev: 'alta' };
  o[-1] = { type: 'easy', title: 'Activació', km: 3, min: 20, zone: 'Z1', blocks: [{ n: 'Trot molt suau', d: '15 min', z: 'Z1', pace: 'Molt suau' }, { n: '4 rectes de 15 s', d: 'Recupera caminant', z: 'Z4' }], why: 'Una activació curta el dia abans ajuda a sentir les cames llestes sense cansar-te.', src: ['taper'], ev: 'moderada' };
  var q = quality('q1', 'Posada a punt', 0, p, P, lvl); q.title = '3 × 1 km a ritme de cursa'; q.blocks[1] = { n: '3 × 1 km', d: '2 min trotant entre sèries', z: RP_ZONE[p.race], pace: fmtPace(P.rp) + '/km' }; q.km = Math.round(25 * 60 / P.easy + 3.5); o[-3] = q;
  o[-5] = easyRun(DIST[p.race] > 20 ? 7 : 5, P, false);
  return o;
}

/* ───────────── Sessió d'un dia (amb ajustos) ───────────── */
function weekOf(date){ if (!S || !S.plan) return null; var m = monday(date); for (var i = 0; i < S.plan.weeks.length; i++){ if (S.plan.weeks[i].mon === m) return S.plan.weeks[i]; } return null; }

/* ───────────── Puntuacions ───────────── */
function sleepScore(c){ if (!c || c.sleepH == null) return null; return Math.round(clamp(c.sleepH / 8, 0, 1) * 60 + (c.sleepQ - 1) / 4 * 40); }
function srpe(d){ var l = Lget(d).done; return l && l.min && l.rpe ? l.min * l.rpe : 0; }
function effortScore(d){ var x = srpe(d); return x ? Math.round(clamp(x / 8, 0, 100)) : null; }
function avg(arr){ var a = arr.filter(function(x){ return x != null; }); return a.length ? a.reduce(function(s, x){ return s + x; }, 0) / a.length : null; }

/* ───────────── Nutrició ───────────── */
function dayType(date){
  var s = sessionFor(date); if (!s) return 'suau';
  var p = S.profile;
  if ((p.race === '21K' || p.race === '42K') && addDays(date, 1) === p.raceDate) return 'carrega';
  if (s.type === 'race') return 'cursa';
  if (s.type === 'rest') return 'descans';
  if (s.type === 'long') return s.min >= 90 ? 'llarg' : 'intens';
  if (s.type === 'quality') return 'intens';
  return 'suau';
}
var DAY_INFO = {
  descans: { cho: 4, label: 'Dia de descans', tip: 'Avui, raccions d’hidrats com les d’un dia normal. No cal compensar res.' },
  suau: { cho: 5, label: 'Dia suau', tip: 'Avui, una ració d’hidrats a cada àpat principal.' },
  intens: { cho: 6, label: 'Dia de qualitat · més hidrats', tip: 'Avui, una mica més de pa, arròs, pasta o fruita que un dia suau, sobretot abans i després de la sessió.' },
  llarg: { cho: 7, label: 'Dia de tirada llarga · més hidrats', tip: 'Avui, més hidrats que un dia normal i porta’n durant la tirada si passa d’una hora i mitja.' },
  carrega: { cho: 10, label: 'Càrrega d’hidrats', tip: 'Demà cursa llarga: avui, hidrats a tots els àpats i berenars. Tria aliments que ja coneixes i amb poca fibra.' },
  cursa: { cho: 7, label: 'Dia de cursa', tip: 'Esmorzar conegut 2–4 h abans. Després de la cursa, hidrats i proteïna.' }
};
var FOODS = {
  pre: [{ t: 'pa amb plàtan i un iogurt', a: ['Gluten', 'Lactis'] }, { t: 'arròs amb una mica de fruita', a: [] }, { t: 'flocs de civada amb fruita', a: ['Gluten'] }],
  post: [{ t: 'arròs amb ous i verdura', a: ['Ou'] }, { t: 'iogurt amb fruita i pa', a: ['Lactis', 'Gluten'] }, { t: 'llenties amb arròs i verdura', a: [] }],
  dur: [{ t: 'gels, dàtils o beguda esportiva', a: [] }]
};
function food(kind){ var al = S.profile.allergies || []; var f = FOODS[kind].filter(function(x){ return !x.a.some(function(a){ return al.indexOf(a) >= 0; }); })[0] || FOODS[kind][FOODS[kind].length - 1]; return f.t; }

/* ═══ src/2-v4.0/1-navegacio-components.js ═══ */
/* Kalyos · Versió 4.0 · navegació, efectes, components i formulari de registre. */
/* ───────────── Navegació ───────────── */
var MAIN = ['avui', 'entrenar', 'menjar', 'progres', 'perfil'];
var NOPROFILE = ['benvinguda', 'registre', 'entrevista', 'enquesta', 'gracies'];
var prev = 'avui';
var weekView = null;
var chat = [];
var lastName = null;
window.addEventListener('hashchange', route);
function go(h){ if (location.hash === '#' + h) route(); else location.hash = h; }
function topbar(title, back){ return '<div class="top"><a href="#' + (back || prev) + '" class="link" style="font-size:15px;padding:0 8px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>Tornar</a><div class="t">' + title + '</div></div>'; }

/* ───────────── Efectes: animacions, vibració i celebració ───────────── */
function reduced(){ try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
function buzz(ms){ try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} }
function countUps(animate){
  $$('[data-count]').forEach(function(el){
    var to = Number(el.getAttribute('data-count'));
    if (!animate){ el.textContent = to; return; }
    var t0 = performance.now();
    (function f(now){ var k = Math.min(1, (now - t0) / 800), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(to * e); if (k < 1) requestAnimationFrame(f); })(t0);
  });
}

/* ───────────── Components ───────────── */
function ring(label, val, color, trend, href){
  var C = 213.6, d = val == null ? '0 ' + C : (C * val / 100).toFixed(1) + ' ' + C;
  var tr = trend == null || val == null ? '' : (trend >= 0 ? '<span style="color:var(--up)">↑ ' + trend + '</span>' : '<span style="color:var(--down)">↓ ' + Math.abs(trend) + '</span>');
  return '<a class="ring" href="#' + href + '"><div class="r"><svg viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="34" fill="none" stroke="#23262C" stroke-width="4"/>' + (val == null ? '' : '<circle class="v" cx="36" cy="36" r="34" fill="none" stroke="' + color + '" stroke-width="4" stroke-linecap="round" stroke-dasharray="0 ' + C + '" data-d="' + d + '"/>') + '</svg><div class="val">' + (val == null ? '–' : val) + '</div></div><div class="label">' + label + '</div><div class="tr">' + tr + '</div></a>';
}
function blocksHtml(s){
  if (!s.blocks || !s.blocks.length) return '';
  return '<div class="rows">' + s.blocks.map(function(b){
    return '<div><div style="flex:1;min-width:0"><div style="font-size:15px;font-weight:600">' + esc(b.n) + '</div><div class="muted xs">' + esc(b.d) + (b.pace ? ' · ' + esc(b.pace) : '') + '</div></div>' + zoneTag(b.z) + '</div>';
  }).join('') + '</div>';
}
function chipGroup(name, opts, sel, multi, extraStyle){
  return '<div class="chips" data-group="' + name + '"' + (multi ? ' data-multi="1"' : '') + '>' + opts.map(function(o){
    var v = Array.isArray(o) ? o[0] : o, l = Array.isArray(o) ? o[1] : o;
    var on = multi ? (sel || []).indexOf(v) >= 0 : String(sel) === String(v);
    return '<button type="button" class="chip" data-val="' + esc(v) + '" aria-pressed="' + on + '"' + (extraStyle ? ' style="' + extraStyle + '"' : '') + '>' + esc(l) + '</button>';
  }).join('') + '</div>';
}
function groupVal(name, root){ var g = $('[data-group="' + name + '"]', root); if (!g) return null; var on = $$('[aria-pressed="true"]', g).map(function(b){ return b.getAttribute('data-val'); }); return g.getAttribute('data-multi') ? on : (on[0] == null ? null : on[0]); }

/* ───────────── Pantalla: Registre i perfil (formulari comú) ───────────── */
var REG_TITLES = ['Quina cursa prepares?', 'Com corres ara?', 'Quan pots entrenar?', 'Uns últims detalls'];
var regStep = 1;
function showErr(list){ var el = $('#f-err'); if (!el) return; list = list.map(function(x){ return typeof x === 'string' ? x : x.m; }); el.innerHTML = list.map(esc).join('<br>'); el.classList.toggle('hidden', !list.length); if (list.length){ buzz([20, 40, 20]); el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'center' }); } }

function vRegistre(){
  var t = today();
  var rd0 = addDays(t, 70); rd0 = addDays(rd0, 6 - dow(rd0));
  var p = { race: '10K', raceDate: rd0, goal: '', level: 'intermedi', baseKm: null, weight: null, days: 4, longDay: 6, cycle: false, cycleLen: 28, allergies: [] };
  regStep = 1;
  return '<div class="scroll stepped" style="gap:20px">' +
    '<div class="row" style="justify-content:space-between"><button type="button" class="link" data-act="regBack" style="padding:0">‹ Enrere</button><span class="muted xs" id="regCount">Pas 1 de 4</span></div>' +
    '<div class="progress" aria-hidden="true"><i id="regBar" style="width:25%"></i></div>' +
    '<h1 id="regTitle">' + REG_TITLES[0] + '</h1>' +
    profileForm(p, true, true) +
    '<div style="display:flex;flex-direction:column;gap:10px;margin-top:auto"><button type="button" class="btn" data-act="regNext" id="regNext">Següent</button>' +
    '<p class="muted" style="text-align:center;font-size:12px;line-height:16px">Kalyos és una app de benestar, no un producte sanitari.</p></div></div>';
}
function logo(s){ return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" role="img" aria-label="Kalyos"><rect width="64" height="64" rx="14" fill="#0B0D10" stroke="#23262C"/><rect x="12" y="12" width="9" height="40" fill="#F2F4F7"/><polygon points="27,32 35,32 53,52 41,52" fill="#F2F4F7"/><polygon points="27,32 41,12 53,12 35,32" fill="#5A7DF0"/></svg>'; }

/* ═══ src/2-v4.0/2-pantalles.js ═══ */
/* Kalyos · Versió 4.0 · primeres pantalles: Avui, Check-in, Entrenar, Menjar, Progrés, Perfil, Cicle i assistent. */
/* ───────────── Pantalla: Avui ───────────── */
function cycleInfo(date){
  var p = S.profile; if (!p.cycle || !p.cycleStart) return null;
  var len = cycleLength();
  var periods = (p.periods || [p.cycleStart]).filter(function(x){ return x <= date; }).sort();
  var start = periods.length ? periods[periods.length - 1] : p.cycleStart;
  var day = daysBetween(start, date) + 1;
  if (day < 1) return null;
  var late = day > len;
  var ov = len - 14;
  var phase = day <= 5 ? 'Menstruació' : (day < ov - 1 ? 'Fase fol·licular' : (day <= ov + 1 ? 'Ovulació (aprox.)' : (late ? 'Fora de la durada habitual' : 'Fase lútia')));
  return { day: day, phase: phase, len: len, start: start, late: late };
}
function cycleLength(){
  var p = S.profile, ps = (p.periods || []).slice().sort();
  if (ps.length >= 2){ var diffs = []; for (var i = 1; i < ps.length; i++){ var d = daysBetween(ps[i - 1], ps[i]); if (d >= 18 && d <= 45) diffs.push(d); } if (diffs.length) return Math.round(avg(diffs)); }
  return p.cycleLen || 28;
}
function readiness(c){ var r = recScore(c), s = sleepScore(c); if (r == null) return null; return Math.round(0.6 * r + 0.4 * (s == null ? r : s)); }
function readyText(c){
  var a = ['Has dormit ' + fmtNum(c.sleepH) + ' h'];
  a.push(c.soreness <= 2 ? 'tens les cames fresques' : (c.soreness >= 4 ? 'tens les cames carregades' : 'tens les cames normals'));
  if (c.fatigue >= 4) a.push('notes cansament');
  if (c.pain >= 1) a.push('tens dolor ' + ['', 'lleu', 'moderat', 'fort'][c.pain]);
  return a.length > 1 ? a.slice(0, -1).join(', ') + ' i ' + a[a.length - 1] + '.' : a[0] + '.';
}
function advice(t, s, c, lg){
  if (!s || s.type === 'rest' || s.type === 'race' || lg.done) return '';
  if (lg.adjust) return '<div class="card"><span class="label">Sessió ajustada</span><p class="small">Has canviat la sessió d’avui. </p><button type="button" class="link" data-act="adjust" data-v="">Tornar a la sessió original</button></div>';
  var rc = recScore(c), pain = c ? c.pain || 0 : 0;
  var sy = lg.symptoms || [];
  if (pain >= 2){
    return '<div class="card warn"><span class="label" style="color:var(--ev-mod)">Tens dolor ' + (pain === 3 ? 'fort' : 'moderat') + (c.painZone ? ' · ' + esc(c.painZone.toLowerCase()) : '') + '</span>' +
      '<p class="small">Et proposem descansar o fer un rodatge molt suau només si no et fa mal. Si el dolor dura més de 3 dies, empitjora o et fa coixejar, consulta un fisioterapeuta o un metge.</p>' +
      '<div class="grid2"><button type="button" class="btn sm" data-act="adjust" data-v="rest">Descansar</button><button type="button" class="btn sm secondary" data-act="adjust" data-v="easy">Rodatge suau</button></div></div>';
  }
  if (s.type === 'quality' || s.type === 'long'){
    if (rc != null && rc < 45){
      return '<div class="card warn"><span class="label" style="color:var(--ev-mod)">Recuperació baixa · ' + rc + '</span><p class="small">Avui el cos no està a punt per a una sessió exigent. Et proposem canviar-la per un rodatge suau. Tu decideixes.</p>' +
        '<div class="grid2"><button type="button" class="btn sm" data-act="adjust" data-v="easy">Canviar a suau</button><button type="button" class="btn sm secondary" data-act="adjust" data-v="keep">Mantenir-la</button></div></div>';
    }
    if (sy.indexOf('Cansament') >= 0 || sy.indexOf('Dolor') >= 0 || sy.indexOf('Mal son') >= 0 || (rc != null && rc < 60)){
      return '<div class="card"><span class="label">Una proposta</span><p class="small">Avui no estàs al 100 %. Pots fer la sessió amb una sèrie o un bloc menys. Tu decideixes.</p>' +
        '<div class="grid2"><button type="button" class="btn sm" data-act="adjust" data-v="reduce">Fer-ne una menys</button><button type="button" class="btn sm secondary" data-act="adjust" data-v="keep">Fer-la sencera</button></div></div>';
    }
  }
  return '';
}

/* ───────────── Pantalla: Check-in ───────────── */
function scale(name, val, left, right){
  return '<div style="display:flex;flex-direction:column;gap:6px"><div class="grid7" style="grid-template-columns:repeat(5,minmax(0,1fr))" data-group="' + name + '">' +
    [1, 2, 3, 4, 5].map(function(v){ return '<button type="button" class="chip big" data-val="' + v + '" aria-pressed="' + (Number(val) === v) + '">' + v + '</button>'; }).join('') +
    '</div><div class="row hint" style="justify-content:space-between"><span>' + left + '</span><span>' + right + '</span></div></div>';
}

/* ───────────── Pantalla: Entrenar ───────────── */
var PHASE_COLOR = { 'Base': 'var(--z2)', 'Construcció': 'var(--z3)', 'Específic': 'var(--z4)', 'Posada a punt': 'var(--z5)' };
function longestRun(t, days){ var m = 0; for (var i = 0; i <= days; i++){ var l = Lget(addDays(t, -i)).done; if (l && Number(l.km) > m) m = Number(l.km); } return m; }

/* ───────────── Pantalla: Detall de la sessió ───────────── */
var STRENGTH = [['Esquat', '3 × 10'], ['Pont de glutis amb una cama', '3 × 10 per cama'], ['Elevacions de bessons', '3 × 15'], ['Estocades enrere', '3 × 8 per cama'], ['Planxa frontal', '3 × 30 s']];
var RPE_LABEL = ['', 'Molt, molt suau', 'Suau', 'Moderat', 'Una mica dur', 'Dur', 'Dur', 'Molt dur', 'Molt dur', 'Molt, molt dur', 'Màxim'];

/* ───────────── Pantalla: Menjar ───────────── */
var MEALS = [['esmorzar', 'Esmorzar'], ['dinar', 'Dinar'], ['berenar', 'Berenar'], ['sopar', 'Sopar']];
var TAGS = [['h', 'Hidrats'], ['p', 'Proteïna'], ['v', 'Verdura o fruita'], ['g', 'Greix saludable']];
var openMeal = null;
function macro(v, l, c){ return '<div style="display:flex;flex-direction:column;gap:6px"><span class="num" style="font-size:30px;line-height:1">' + v + '</span><span class="muted" style="font-size:12px;line-height:16px">' + l + '</span><div style="height:4px;border-radius:2px;background:' + c + '"></div></div>'; }

/* ───────────── Pantalla: Progrés ───────────── */
var range = 'week';

/* ───────────── Pantalla: Perfil ───────────── */
var confirmDel = false, confirmIv = false;

/* ───────────── Pantalla: Cicle ───────────── */

/* ───────────── Pantalla: IA amb fonts ───────────── */
var KB = [
  { id: 'pre', k: ['hidrat', 'abans', 'glucogen', 'series', 'pasta', 'carbo'], q: 'Cal menjar hidrats abans de les sèries?', ev: 'alta', src: ['nutri', 'carbs'],
    a: 'No és un mite. En sessions intenses, arribar amb els dipòsits de glucogen plens ajuda a mantenir el ritme a les últimes sèries. Un àpat ric en hidrats 1–4 hores abans és la pauta més estudiada.',
    you: function(){ var s = sessionFor(today()); return s && s.type !== 'rest' ? 'Avui tens «' + s.title + '». ' + cap(food('pre')) + ' 2–3 h abans et deixa marge per digerir-ho.' : 'Avui descanses, així que no cal fer res especial.'; } },
  { id: 'caf', k: ['cafe', 'cafeina', 'cafeïna'], q: 'I la cafeïna?', ev: 'alta', src: ['caffeine'],
    a: 'Millora el rendiment en esforços de resistència en la majoria d’estudis. Les dosis eficaces són de 3 a 6 mg per kg de pes, uns 60 minuts abans. Dosis més altes (9 mg/kg) donen més efectes secundaris i no més benefici.',
    you: function(){ var w = S.profile.weight || 65; return 'Amb el teu pes, seria entre ' + Math.round(3 * w) + ' i ' + Math.round(6 * w) + ' mg. Un cafè sol en pot tenir uns 80 mg, però varia molt. Prova-la primer en un entrenament, mai el dia de la cursa, i evita-la a la tarda si et costa dormir.'; } },
  { id: 'post', k: ['despres', 'recuperar', 'recuperacio', 'post'], q: 'Què menjo després d’entrenar?', ev: 'moderada', src: ['protein', 'nutri'],
    a: 'En les 1–2 hores següents, combina hidrats per reomplir el glucogen i una ració de proteïna (uns 0,25 g per kg de pes, o 20–40 g) per a la reparació muscular.',
    you: function(){ var w = S.profile.weight || 65; return 'Per a tu, uns ' + Math.max(20, Math.round(0.25 * w)) + '–' + Math.max(30, Math.round(0.4 * w)) + ' g de proteïna: per exemple, ' + food('post') + '.'; } },
  { id: 'prot', k: ['proteina', 'proteines', 'batut', 'musculs'], q: 'Quanta proteïna necessito?', ev: 'alta', src: ['protein'],
    a: 'Per a la majoria de persones que entrenen, 1,4–2,0 g de proteïna per kg de pes al dia és suficient, repartida en diversos àpats. Amb una dieta variada no solen caldre suplements.',
    you: function(){ var w = S.profile.weight || 65; return 'Per a tu, entre ' + Math.round(1.4 * w) + ' i ' + Math.round(2 * w) + ' g al dia, repartits en 3–5 àpats.'; } },
  { id: 'dur', k: ['durant', 'gel', 'gels', 'beguda', 'avituallament', 'cursa llarga'], q: 'He de menjar durant la cursa?', ev: 'alta', src: ['carbs', 'nutri'],
    a: 'En esforços de menys d’una hora n’hi ha prou amb aigua. Entre 1 i 2,5 hores, 30–60 g d’hidrats per hora. En esforços més llargs, fins a 90 g per hora combinant glucosa i fructosa, sempre provat abans en entrenaments.',
    you: function(){ var p = S.profile, P = S.plan.paces; return 'El teu objectiu és ' + fmtTime(P.goal) + (P.goal > 3600 ? ': et convé practicar la ingesta a les tirades llargues.' : ': amb aigua en tens prou.'); } },
  { id: 'inj', k: ['estirar', 'estiraments', 'lesio', 'lesions', 'forca', 'prevenir'], q: 'Estirar prevé lesions?', ev: 'alta', src: ['strength'],
    a: 'Segons una metaanàlisi d’assajos controlats, els estiraments no redueixen les lesions, mentre que l’entrenament de força les redueix fins a una tercera part. Per això el teu pla inclou força dues vegades per setmana.',
    you: function(){ return 'Els dies marcats amb «+ força» tens una rutina de 20 minuts. Estirar pot ser agradable, però no és la clau per evitar lesions.'; } },
  { id: 'prog', k: ['augmentar', 'quilometres', 'km', '10 %', '10%', 'volum', 'massa'], q: 'Quant puc augmentar els quilòmetres?', ev: 'moderada', src: ['progress', 'session'],
    a: 'Augmentar més d’un 30 % la distància setmanal s’associa a més lesions que pujar menys d’un 10 %. Un estudi recent amb dades de rellotges indica que el més important és no fer cap sessió més d’un 10 % més llarga que la més llarga de l’últim mes.',
    you: function(){ var l = longestRun(today(), 30); return l ? 'La teva tirada més llarga del mes és de ' + fmtNum(r1(l)) + ' km: la pròxima, fins a ' + fmtNum(r1(l * 1.1)) + ' km.' : 'Quan registris sessions, et direm fins on pots allargar la pròxima tirada.'; } },
  { id: 'taper', k: ['posada a punt', 'taper', 'setmana abans', 'abans de la cursa', 'descansar abans'], q: 'Com he de descansar abans de la cursa?', ev: 'alta', src: ['taper'],
    a: 'La pauta amb més evidència és reduir el volum d’entrenament un 41–60 % durant unes dues setmanes, mantenint la intensitat i la freqüència.',
    you: function(){ var p = S.profile; return 'El teu pla ja ho fa: ' + (p.race === '21K' || p.race === '42K' ? 'les dues últimes setmanes' : 'l’última setmana') + ' baixen de volum però mantenen sèries curtes a ritme de cursa.'; } },
  { id: 'cyc', k: ['regla', 'cicle', 'menstru', 'fase'], q: 'El cicle menstrual afecta el rendiment?', ev: 'moderada', src: ['cycle'],
    a: 'De mitjana, molt poc: una metaanàlisi va trobar un efecte trivial a l’inici de la fase fol·licular i una gran variació entre dones. Per això es recomana adaptar-se a com et trobes, no a la fase.',
    you: function(){ return S.profile.cycle ? 'Marca els símptomes a la pantalla Avui i ajustarem la sessió si cal.' : 'Si vols, pots activar el seguiment del cicle al perfil.'; } },
  { id: 'sleep', k: ['son', 'dormir', 'dorm', 'insomni', 'nit'], q: 'Quant afecta dormir poc?', ev: 'moderada', src: ['sleep'],
    a: 'La falta de son s’associa a pitjor rendiment i a una recuperació més lenta, tot i que els resultats dels estudis no són del tot coincidents. Prioritzar 7–9 hores és una de les mesures més senzilles.',
    you: function(){ var c = Lget(today()).checkin; return c ? 'Avui has dormit ' + fmtNum(c.sleepH) + ' h.' + (c.sleepH < 7 ? ' Si pots, avança l’hora d’anar a dormir aquesta nit.' : '') : 'Fes el check-in del matí per seguir el teu son.'; } },
  { id: 'z2', k: ['zona 2', 'z2', 'suau', 'lent', '80/20', 'polaritzat'], q: 'Per què he de córrer tan a poc a poc?', ev: 'moderada', src: ['polar'],
    a: 'En corredors entrenats, fer la major part del volum a intensitat baixa i una petita part molt intensa (entrenament polaritzat) ha donat més millores que entrenar sempre a ritme mitjà.',
    you: function(){ var P = S.plan.paces; return 'Els teus rodatges suaus haurien d’anar a ' + fmtPace(P.easyLo) + '–' + fmtPace(P.easyHi) + ' min/km. Si pots parlar, vas bé.'; } }
];
function cap(s){ return s.charAt(0).toUpperCase() + s.slice(1); }

/* ═══ src/2-v4.0/3-demostracio-benvinguda.js ═══ */
/* Kalyos · Versió 4.0 · dades d’exemple, demostració i benvinguda. */
/* ───────────── Dades d'exemple ───────────── */
function seedDemo(){
  var t = today(), rnd = (function(x){ return function(){ x = (x * 9301 + 49297) % 233280; return x / 233280; }; })(42);
  for (var i = 1; i <= 56; i++){
    var d = addDays(t, -i), wd = dow(d), wk = Math.floor(i / 7);
    var l = L(d);
    l.checkin = { sleepH: 6 + Math.round(rnd() * 6) / 2, sleepQ: 2 + Math.round(rnd() * 3), fatigue: 1 + Math.round(rnd() * 3), soreness: 1 + Math.round(rnd() * 2), mood: 3 + Math.round(rnd() * 2), pain: 0 };
    var f = 1 - wk * 0.05;
    var plan = { 1: [7, 45, 7], 2: [6, 38, 4], 3: [8, 46, 6], 6: [12, 72, 5] }[wd];
    if (plan && rnd() > 0.1) l.done = { km: r1(plan[0] * f), min: Math.round(plan[1] * f), rpe: plan[2] };
  }
  save();
}

/* ───────────── Demostració: la Laia prepara una mitja marató ───────────── */
function buildDemo(){
  var t = today(), start = addDays(monday(t), -35);
  var rd = addDays(start, 7 * 11 + 6);
  var p = { name: 'Laia', race: '21K', raceDate: rd, goal: '1:49:00', level: 'intermedi', baseKm: 26, weight: 58, days: 4, longDay: (dow(t) + 5) % 7,
    cycle: true, cycleLen: 29, cycleStart: addDays(t, -11), periods: [addDays(t, -69), addDays(t, -40), addDays(t, -11)], allergies: ['Fruits secs'], noNumbers: false };
  var st = { v: 3, profile: p, logs: {}, demo: true };
  S = st; st.plan = buildPlan(p, start);
  var x = 7, rnd = function(){ x = (x * 9301 + 49297) % 233280; return x / 233280; };
  for (var i = 56; i >= 1; i--){
    var d = addDays(t, -i), l = L(d), wd = dow(d);
    var tired = wd === 0 ? 1 : 0;
    l.checkin = { sleepH: clamp(6.5 + Math.round(rnd() * 4) / 2 - (rnd() > 0.85 ? 1.5 : 0), 5, 9), sleepQ: clamp(3 + Math.round(rnd() * 2) - (rnd() > 0.85 ? 1 : 0), 1, 5),
      fatigue: clamp(2 + tired + Math.round(rnd() * 1.4) - 1, 1, 5), soreness: clamp(1 + tired + Math.round(rnd() * 1.6), 1, 5), mood: clamp(3 + Math.round(rnd() * 2), 1, 5), pain: 0 };
    if (d >= start){
      var s = sessionFor(d);
      if (s && s.type !== 'rest' && rnd() > 0.07){
        var rpe = { easy: 3, long: 5, quality: 7, race: 9 }[s.type] + (rnd() > 0.7 ? 1 : 0);
        l.done = { km: r1(s.km * (0.96 + rnd() * 0.08)), min: Math.round(s.min * (0.95 + rnd() * 0.08)), rpe: rpe };
      } else if (s && s.type !== 'rest') l.skipped = true;
    } else {
      var pl = { 1: [6, 36, 4], 3: [7, 40, 3], 5: [6, 35, 3], 6: [11, 66, 5] }[wd];
      if (pl && rnd() > 0.12) l.done = { km: r1(pl[0] * (0.9 + rnd() * 0.2)), min: Math.round(pl[1] * (0.9 + rnd() * 0.2)), rpe: pl[2] };
    }
  }
  var yd = addDays(t, -1);
  L(yd).meals = { esmorzar: { text: 'Torrades amb tomàquet i un iogurt', tags: ['h', 'p'] }, dinar: { text: 'Arròs amb pollastre i amanida', tags: ['h', 'p', 'v'] }, berenar: { text: 'Plàtan i pa amb formatge', tags: ['h', 'p', 'v'] }, sopar: { text: 'Truita de patates i verdura', tags: ['h', 'p', 'v'] } };
  var tl = L(t);
  tl.checkin = { sleepH: 7.5, sleepQ: 4, fatigue: 2, soreness: 2, mood: 4, pain: 0 };
  tl.meals = { esmorzar: { text: 'Flocs de civada amb fruita', tags: ['h', 'v'] } };
  return st;
}
function startDemo(){ setMode('demo'); S = buildDemo(); save(); chat = []; go('avui'); toast('Demostració: la Laia prepara una mitja marató.'); }

/* ───────────── Pantalla: Benvinguda ───────────── */
function artEvidence(){
  var row = function(y, col, txt, w){ return '<rect x="' + (140 - w / 2) + '" y="' + y + '" width="' + w + '" height="40" rx="12" fill="#15181D" stroke="#23262C"/><circle cx="' + (140 - w / 2 + 22) + '" cy="' + (y + 20) + '" r="6" fill="' + col + '"/><text x="' + (140 - w / 2 + 38) + '" y="' + (y + 25) + '" font-family="Inter,sans-serif" font-size="14" font-weight="600" fill="#F2F4F7">' + txt + '</text>'; };
  return '<svg viewBox="0 0 280 210" width="100%" height="100%" aria-hidden="true">' + row(22, '#5CC98A', 'Evidència alta', 200) + row(84, '#E5C15A', 'Evidència moderada', 230) + row(146, '#8A8F98', 'Evidència baixa', 205) + '</svg>';
}
function artPlate(){
  return '<svg viewBox="0 0 280 210" width="100%" height="100%" aria-hidden="true">' +
    '<circle cx="140" cy="105" r="88" fill="#0B0D10" stroke="#23262C" stroke-width="2"/>' +
    '<path d="M140 105 L140 35 A70 70 0 0 0 140 175 Z" fill="#F2D38A"/>' +
    '<path d="M140 105 L140 35 A70 70 0 0 1 210 105 Z" fill="#E0A060"/>' +
    '<path d="M140 105 L210 105 A70 70 0 0 1 140 175 Z" fill="#7FD1A8"/>' +
    '<g stroke="#3A3F47" stroke-width="5" stroke-linecap="round"><path d="M28 50v110"/><path d="M20 50v26a8 8 0 0 0 16 0V50"/><path d="M252 50c-10 10-10 34 0 44v66"/></g></svg>';
}
function vBenvinguda(){
  var slides = [
    { h: 'Un sol pla per entrenar, menjar i recuperar-te.', p: 'Kalyos uneix el pla de cursa, el que menges i com descanses, i ho ajusta cada dia segons com et trobes.', art: artScore() },
    { h: 'Ciència que pots comprovar.', p: 'Cada consell porta el nivell d’evidència i les fonts, revisades per dietistes-nutricionistes i científics de l’esport.', art: artEvidence() },
    { h: 'Menjar per rendir, sense comptar calories.', p: 'Et diem cap on anar segons l’entrenament del dia. I si ho prefereixes, sense cap número.', art: artPlate() }
  ];
  return '<div class="onb">' +
    '<div class="onb-top">' + logo(32) + '<span style="font-weight:700;font-size:18px">Kalyos</span>' + (IV.active ? '<span class="pill" style="margin-left:auto">Prova</span>' : '') + '</div>' +
    '<div class="slides" id="slides" tabindex="0" role="region" aria-label="Presentació de Kalyos">' + slides.map(function(s, i){ return '<section class="slide" aria-label="' + (i + 1) + ' de 3"><div class="art">' + s.art + '</div><h1>' + s.h + '</h1><p class="muted" style="font-size:17px;line-height:26px">' + s.p + '</p></section>'; }).join('') + '</div>' +
    '<div class="dots" id="dots">' + [0, 1, 2].map(function(i){ return '<button type="button" data-act="slide" data-v="' + i + '" aria-label="Pantalla ' + (i + 1) + ' de 3"' + (i === 0 ? ' class="on"' : '') + '></button>'; }).join('') + '</div>' +
    '<div class="onb-actions"><button type="button" class="btn" data-act="onbNext" id="onbNext">Següent</button>' +
    '<button type="button" class="btn secondary" data-act="demoStart">Veure una demostració</button></div></div>';
}
function onbInit(){
  var sl = $('#slides'); if (!sl) return;
  sl.addEventListener('scroll', function(){
    var i = Math.round(sl.scrollLeft / sl.clientWidth);
    $$('#dots button').forEach(function(b, k){ b.classList.toggle('on', k === i); });
    var nb = $('#onbNext'); if (nb) nb.textContent = i === 2 ? 'Començar' : 'Següent';
  }, { passive: true });
}

/* ═══ src/2-v4.0/4-entrevistes-accions.js ═══ */
/* Kalyos · Versió 4.0 · entrevistes, pàgina de Pròximament i accions. */
/* ───────────── Entrevistes: consentiment, enquesta i agraïment ───────────── */
function vEntrevista(){
  return topbar('Prova amb un corredor', 'perfil') + '<div class="scroll" style="gap:18px">' +
    '<div style="display:flex;flex-direction:column;gap:6px"><div class="label">Mode entrevista</div><h1>Gràcies per ajudar-nos</h1></div>' +
    '<p style="font-size:16px;line-height:24px">Kalyos està en fase de proves. Durant uns minuts faràs servir l’app com vulguis i al final et farem 5 preguntes curtes.</p>' +
    '<div class="card"><span class="label">Què registrem</span><div class="rows">' +
      '<div><span style="flex:1">Quines pantalles visites i quanta estona</span></div><div><span style="flex:1">Quins botons toques</span></div><div><span style="flex:1">Les respostes a les 5 preguntes</span></div></div>' +
      '<p class="muted xs">No guardem el teu nom ni res que t’identifiqui. Si fas servir les teves dades, s’esborren en acabar. Les respostes es queden en aquest mòbil i només les farà servir l’equip de Kalyos per millorar l’app. Pots parar quan vulguis.</p></div>' +
    '<label class="card" style="flex-direction:row;align-items:center;gap:12px;min-height:56px"><span style="flex:1;font-weight:600">Hi estic d’acord</span><span class="switch"><input type="checkbox" id="iv-ok"><span></span></span></label>' +
    '<button type="button" class="btn" data-act="ivStart" data-v="demo" id="ivA" disabled>Començar amb una corredora de prova</button>' +
    '<button type="button" class="btn secondary" data-act="ivStart" data-v="real" id="ivB" disabled>Començar amb les meves dades</button>' +
    '<p class="hint">Amb la corredora de prova veuràs l’app plena de dades en un segon. Amb les teves dades, faràs el registre i veuràs el teu propi pla.</p></div>';
}
var LIKES = ['Pla d’entrenament', 'Puntuació del dia', 'Menjar sense números', 'Fonts científiques', 'Assistent', 'Cicle', 'Disseny'];
var PAY = [['0', 'Res, només la gratuïta'], ['5', 'Fins a 5 € al mes'], ['10', 'Entre 5 i 10 € al mes'], ['m', '12,99 € al mes'], ['a', '99 € l’any']];
function qBlock(n, t, b){ return '<div style="display:flex;flex-direction:column;gap:10px"><div class="label">Pregunta ' + n + ' de 5</div><h3 style="font-size:18px;line-height:24px">' + t + '</h3>' + b + '</div>'; }
function vEnquesta(){
  if (!IV.active) return topbar('Enquesta', prev) + '<div class="scroll"><p class="muted">No hi ha cap entrevista en curs.</p><a class="btn" href="#' + (S && S.profile ? 'perfil' : 'benvinguda') + '">Tornar</a></div>';
  var a = IV.active, mins = Math.max(1, Math.round((Date.now() - a.start) / 60000));
  return topbar('5 preguntes', S && S.profile ? prev : 'benvinguda') + '<div class="scroll" style="gap:24px">' +
    '<div style="display:flex;flex-direction:column;gap:6px"><div class="label">Ja gairebé hem acabat</div><h1>Què t’ha semblat?</h1><p class="muted small">Has fet servir Kalyos ' + mins + ' min. Respondre et portarà un minut.</p></div>' +
    qBlock(1, 'Què és el que més t’ha agradat?', chipGroup('q1', LIKES, [], true)) +
    qBlock(2, 'Què hi trobes a faltar o què canviaries?', '<label class="field"><textarea id="q2" placeholder="Escriu el que vulguis"></textarea></label>') +
    qBlock(3, 'Faries servir Kalyos per preparar la teva pròxima cursa?', scale('q3', 0, 'Segur que no', 'Segur que sí')) +
    qBlock(4, 'Quant pagaries per la versió Premium?', chipGroup('q4', PAY, '')) +
    qBlock(5, 'Quina funció voldries primer?', chipGroup('q5', AVIAT.map(function(f){ return [f.id, f.t]; }), a.vote || '')) +
    '<div class="card"><span class="label">Sobre tu (opcional)</span><div class="small muted">Edat</div>' + chipGroup('qa', ['18–21', '22–25', '26–29', 'Altres'], '') +
      '<div class="small muted">Quilòmetres per setmana</div>' + chipGroup('qk', ['Menys de 15', '15–35', 'Més de 35'], '') + '</div>' +
    '<button type="button" class="btn" data-act="ivSubmit">Enviar i acabar</button>' +
    '<button type="button" class="link" style="align-self:center" data-act="ivSkip">Acabar sense respondre</button></div>';
}
function vGracies(){
  var last = IV.list[IV.list.length - 1];
  return '<div class="scroll" style="justify-content:center;align-items:center;text-align:center;gap:18px">' + logo(64) +
    '<h1>Gràcies!</h1><p class="muted" style="font-size:16px;line-height:24px;max-width:300px">Les teves respostes ens ajuden a fer de Kalyos la millor app per a corredors.</p>' +
    (last ? '<p class="muted xs">Entrevista ' + esc(last.id) + ' · ' + last.durationMin + ' min</p>' : '') +
    '<a class="btn" href="#' + (S && S.profile ? 'avui' : 'benvinguda') + '" style="max-width:320px">Tornar a l’app</a></div>';
}
function ivStart(kind){
  IV.active = { id: 'E' + pad(IV.list.length + 1), start: Date.now(), kind: kind, events: [], prevMode: mode(), vote: null };
  ivSave(); chat = [];
  if (kind === 'demo'){ setMode('demo'); S = buildDemo(); save(); go('avui'); }
  else { storeSet(IVUSER_KEY, null); setMode('iv'); go('benvinguda'); }
  toast('Entrevista començada. Quan acabi, toca «Acabar».');
}
function ivFinish(answers){
  var a = IV.active; if (!a) return;
  a.end = Date.now();
  var screens = {}, acts = {}, lastS = null, lastT = 0;
  a.events.forEach(function(e){ if (e.s){ if (lastS) screens[lastS] = (screens[lastS] || 0) + (e.t - lastT); lastS = e.s.split('/')[0]; lastT = e.t; } else if (e.a) acts[e.a] = (acts[e.a] || 0) + 1; });
  if (lastS) screens[lastS] = (screens[lastS] || 0) + (a.end - a.start - lastT);
  Object.keys(screens).forEach(function(k){ screens[k] = Math.round(screens[k] / 1000); });
  var top = Object.keys(acts).sort(function(m, n){ return acts[n] - acts[m]; }).slice(0, 20).map(function(k){ return [k, acts[k]]; });
  IV.list.push({ id: a.id, date: today(), startedAt: new Date(a.start).toISOString(), durationMin: Math.max(1, Math.round((a.end - a.start) / 60000)), kind: a.kind, answers: answers || null, vote: a.vote || null, secondsPerScreen: screens, topActions: top, events: a.events });
  var pm = a.prevMode || 'real';
  delete IV.active; ivSave();
  if (mode() === 'iv') storeSet(IVUSER_KEY, null);
  setMode(pm === 'iv' ? 'real' : pm); chat = [];
  if (pm === 'demo'){ S = buildDemo(); save(); }
  go('gracies'); buzz(30); confetti();
}

/* ───────────── Pantalla: Pròximament ───────────── */
var AVIAT = [
  { id: 'watch', t: 'Connexió amb el rellotge', d: 'Apple Salut, Health Connect i Garmin: sessions automàtiques i recuperació amb la variabilitat cardíaca.' },
  { id: 'adapt', t: 'Un pla que aprèn de tu', d: 'Els ritmes i la càrrega s’ajusten sols amb cada sessió que fas.' },
  { id: 'club', t: 'Comunitat i clubs', d: 'Grups del teu club i reptes de constància, mai de pes ni de calories.' },
  { id: 'dn', t: 'Dietista-nutricionista a l’app', d: 'Consultes amb professionals col·legiats que veuen el teu pla.' },
  { id: 'str', t: 'Força guiada amb vídeos', d: 'Rutines curtes per prevenir lesions, amb la tècnica explicada pas a pas.' },
  { id: 'live', t: 'Cursa en directe al rellotge', d: 'El ritme objectiu i els avisos per als gels, al canell.' }
];
function vAviat(){
  var vote = IV.active ? IV.active.vote : storeGet('kalyos-vote');
  return topbar('Pròximament', prev) + '<div class="scroll">' +
    '<div style="display:flex;flex-direction:column;gap:6px"><div class="label">Pròximament</div><h1>Què arribarà a Kalyos</h1><p class="muted small">Tria la funció que voldries primer. El teu vot ens ajuda a decidir l’ordre.</p></div>' +
    AVIAT.map(function(f){ var on = vote === f.id; return '<div class="card' + (on ? ' accent' : '') + '"><h3>' + esc(f.t) + '</h3><p class="muted small">' + esc(f.d) + '</p><button type="button" class="btn sm ' + (on ? '' : 'secondary') + '" data-act="vote" data-v="' + f.id + '" aria-pressed="' + on + '">' + (on ? '✓ La vull primer' : 'La vull primer') + '</button></div>'; }).join('') +
  '</div>';
}

/* ───────────── Accions noves de la versió 4 ───────────── */
function ivClickLog(e){
  if (!IV.active) return;
  var el = e.target.closest('[data-act],[data-val],a[href]'); if (!el) return;
  var lab;
  if (el.getAttribute('data-act')) lab = el.getAttribute('data-act') + (el.getAttribute('data-v') ? '=' + el.getAttribute('data-v') : '') + (el.getAttribute('data-id') ? '=' + el.getAttribute('data-id') : '') + (el.getAttribute('data-m') ? '=' + el.getAttribute('data-m') : '');
  else if (el.getAttribute('data-val') != null){ var g = el.closest('[data-group]'); lab = 'tria:' + (g ? g.getAttribute('data-group') : '') + '=' + el.getAttribute('data-val'); }
  else lab = 'enllaç:' + el.getAttribute('href');
  ivLog({ a: lab });
}
function handleV4(act, a){
  switch (act){
    case 'onbNext': { var sl = $('#slides'), i = Math.round(sl.scrollLeft / sl.clientWidth); if (i < 2) sl.scrollTo({ left: (i + 1) * sl.clientWidth, behavior: reduced() ? 'auto' : 'smooth' }); else go('registre'); return true; }
    case 'slide': { var s2 = $('#slides'); s2.scrollTo({ left: Number(a.getAttribute('data-v')) * s2.clientWidth, behavior: reduced() ? 'auto' : 'smooth' }); return true; }
    case 'regBack': if (regStep > 1) setStep(regStep - 1); else go('benvinguda'); return true;
    case 'regNext': {
      var r = readProfile({});
      var errs = r.errors.filter(function(x){ return x.s === regStep; });
      if (errs.length) return showErr(errs), true;
      if (regStep < 4){ buzz(8); setStep(regStep + 1); return true; }
      if (r.errors.length){ setStep(r.errors[0].s); showErr(r.errors.filter(function(x){ return x.s === regStep; })); return true; }
      doCreate(r.p); return true;
    }
    case 'demoStart': startDemo(); return true;
    case 'demoExit': setMode('real'); chat = []; go(S && S.profile ? 'avui' : 'benvinguda'); toast('Has sortit de la demostració.'); return true;
    case 'ivStart': ivStart(a.getAttribute('data-v')); return true;
    case 'ivSubmit': ivFinish({ likes: groupVal('q1') || [], missing: ($('#q2').value || '').trim(), wouldUse: Number(groupVal('q3')) || null, pay: groupVal('q4'), first: groupVal('q5'), age: groupVal('qa'), km: groupVal('qk') }); return true;
    case 'ivSkip': ivFinish(null); return true;
    case 'vote': { var v = a.getAttribute('data-v'); if (IV.active){ IV.active.vote = v; ivSave(); } storeSet('kalyos-vote', v); buzz(10); route(); toast('Gràcies pel vot!'); return true; }
    case 'ivCopy': {
      var txt = JSON.stringify({ app: 'Kalyos 4.0', exportat: today(), entrevistes: IV.list }, null, 1);
      var box = $('#ivDumpBox'), ta = $('#ivDump');
      var show = function(){ if (box && ta){ ta.value = txt; box.classList.remove('hidden'); ta.focus(); ta.select(); } };
      if (navigator.clipboard){ navigator.clipboard.writeText(txt).then(function(){ toast('Resultats copiats. Enganxa’ls en un correu o una nota.'); }, function(){ show(); toast('Selecciona el text i copia’l.'); }); } else { show(); }
      return true;
    }
    case 'ivClear': if (!confirmIv){ confirmIv = true; route(); setTimeout(function(){ confirmIv = false; }, 5000); return true; } IV.list = []; confirmIv = false; ivSave(); route(); toast('Entrevistes esborrades.'); return true;
  }
  return false;
}

/* ═══ src/3-v4.1/1-estil-components.js ═══ */
/* Kalyos · Versió 4.1 (disseny) · preferències visuals, avisos, full inferior, gràfics, plat i widgets. */
/* ════════════ Versió 4.1 · disseny segons les 100 respostes ════════════ */
/* Les funcions d'aquí substitueixen les anteriors amb el mateix nom */

/* ── Preferències visuals (globals, no depenen del perfil) ── */
var UI = (function(){ try { return JSON.parse(storeGet('kalyos-ui')) || {}; } catch (e) { return {}; } })();
UI.hidden = UI.hidden || [];
function uiSave(){ storeSet('kalyos-ui', JSON.stringify(UI)); applyUI(); }
function applyUI(){ var app = $('#app'); if (!app) return; app.classList.toggle('lg', UI.text === 'gran'); app.classList.toggle('cb', !!UI.cb); }
function scoreColor(v){ return v >= 70 ? 'var(--recovery)' : (v >= 45 ? 'var(--brand)' : 'var(--strain)'); }
function raceInline(r){ return r === '21K' ? 'mitja marató' : (r === '42K' ? 'marató' : RACE_LABEL[r]); }
function greeting(){ var h = new Date().getHours(); return h < 6 ? 'Bona nit' : (h < 13 ? 'Bon dia' : (h < 20 ? 'Bona tarda' : 'Bona nit')); }
var ZO = null;   // origen de l'animació de zoom des d'una targeta
var ckState = null, calOffset = 0, entView = 'setmana', prange = '7', tipText = '';

/* ── Avisos a dalt amb icona ── */
function toast(m, kind){
  var t = $('#toast'); kind = kind || (/^(Escriu|No |Indica|Tria)/.test(m) ? 'warn' : 'ok');
  var ic = kind === 'warn' ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 8v5M12 17h.01"/><circle cx="12" cy="12" r="9"/></svg>'
    : (kind === 'info' ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 11v6M12 7h.01"/><circle cx="12" cy="12" r="9"/></svg>'
    : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>');
  t.className = 'toast ' + kind; t.innerHTML = '<span class="tic">' + ic + '</span><span>' + esc(m) + '</span>';
  requestAnimationFrame(function(){ t.classList.add('on'); });
  clearTimeout(toastT); toastT = setTimeout(function(){ t.classList.remove('on'); }, 3200);
}

/* ── Celebració pròpia: un anell que s'omple i esclata ── */
function confetti(){
  if (reduced()) return;
  var d = document.createElement('div'); d.className = 'burst'; d.setAttribute('aria-hidden', 'true');
  var rays = ''; for (var i = 0; i < 12; i++){ var a = i * 30; rays += '<line x1="100" y1="34" x2="100" y2="18" transform="rotate(' + a + ' 100 100)" style="stroke:' + (i % 3 === 0 ? 'var(--recovery)' : (i % 3 === 1 ? 'var(--brand)' : 'var(--sleep)')) + '"/>'; }
  d.innerHTML = '<svg viewBox="0 0 200 200" width="220" height="220"><circle class="b-ring" cx="100" cy="100" r="52" fill="none" stroke-width="10" stroke-linecap="round" style="stroke:var(--brand)"/><path class="b-check" d="M80 101l14 14 27-30" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><g class="b-rays" stroke-width="5" stroke-linecap="round">' + rays + '</g></svg>';
  $('#app').appendChild(d); setTimeout(function(){ d.remove(); }, 1500);
}

/* ── Full inferior (bottom sheet) ── */
function openSheet(title, html){
  closeSheet(true);
  var w = document.createElement('div'); w.className = 'sheet-wrap';
  w.innerHTML = '<div class="sheet-bg" data-act="closeSheet"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><div class="grab" aria-hidden="true"></div>' +
    '<div class="row" style="justify-content:space-between;align-items:center"><h2>' + esc(title) + '</h2><button type="button" class="icon-btn" data-act="closeSheet" aria-label="Tancar"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
    '<div class="sheet-body">' + html + '</div></div>';
  $('#app').appendChild(w);
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ w.classList.add('on'); }); });
  var sh = $('.sheet', w), y0 = null, dy = 0;
  sh.addEventListener('touchstart', function(e){ if ($('.sheet-body', w).scrollTop > 0) return; y0 = e.touches[0].clientY; dy = 0; sh.style.transition = 'none'; }, { passive: true });
  sh.addEventListener('touchmove', function(e){ if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); sh.style.transform = 'translateY(' + dy + 'px)'; }, { passive: true });
  sh.addEventListener('touchend', function(){ if (y0 == null) return; sh.style.transition = ''; sh.style.transform = ''; if (dy > 110) closeSheet(); y0 = null; });
}
function closeSheet(now){ var w = $('.sheet-wrap'); if (!w) return; if (now){ w.remove(); return; } w.classList.remove('on'); setTimeout(function(){ w.remove(); }, 280); }

/* ── Insígnia d'evidència amb tres barres ── */
function evBadge(ev){
  var n = { alta: 3, moderada: 2, baixa: 1 }[ev] || 1;
  var lab = { alta: 'Evidència alta', moderada: 'Evidència moderada', baixa: 'Evidència baixa' }[ev] || ev;
  var col = n === 3 ? 'var(--ev-high)' : (n === 2 ? 'var(--ev-mod)' : 'var(--ev-low)');
  return '<span class="badge"><span class="evbars" aria-hidden="true">' + [1, 2, 3].map(function(i){ return '<i style="height:' + (3 + i * 3) + 'px;background:' + (i <= n ? col : 'var(--border-strong)') + '"></i>'; }).join('') + '</span>' + lab + '</span>';
}
function whyBox(text, keys, ev){
  return '<div class="card"><span class="label">Per què</span><p class="small">' + text + '</p>' +
    '<div class="row" style="justify-content:space-between;flex-wrap:wrap">' + evBadge(ev || 'alta') +
    '<button type="button" class="link" style="align-self:center" data-act="sources" data-keys="' + keys.join(',') + '" data-ev="' + (ev || 'alta') + '">Veure fonts (' + keys.length + ') ›</button></div></div>';
}

/* ── Il·lustracions petites (estats buits) ── */
function emptyArt(kind){
  var inner = kind === 'chart'
    ? '<rect x="24" y="58" width="14" height="26" rx="4" style="fill:var(--z2)"/><rect x="46" y="42" width="14" height="42" rx="4" style="fill:var(--z3)"/><rect x="68" y="28" width="14" height="56" rx="4" style="fill:var(--brand)"/><path d="M20 90h72" stroke="#3A3F47" stroke-width="3" stroke-linecap="round"/>'
    : '<circle cx="56" cy="52" r="30" fill="none" stroke="#23262C" stroke-width="8"/><circle cx="56" cy="52" r="30" fill="none" stroke-width="8" stroke-linecap="round" stroke-dasharray="90 200" transform="rotate(-90 56 52)" style="stroke:var(--brand)"/><circle cx="56" cy="52" r="4" style="fill:var(--brand)"/>';
  return '<svg width="112" height="100" viewBox="0 0 112 100" aria-hidden="true">' + inner + '</svg>';
}

/* ── Gràfic d'intensitat d'una sessió ── */
var ZH = { Z1: 26, Z2: 46, Z3: 64, Z4: 82, Z5: 100 };
function segmentsOf(s){
  if (!s || !s.blocks || !s.blocks.length) return [];
  var segs = [], known = 0, P = S.plan.paces;
  var mins = function(b){ var m = /(\d+)\s*min/.exec(b.d || ''); return m ? Number(m[1]) : null; };
  var main = null;
  s.blocks.forEach(function(b){
    if (/^Escalfament|^Tornada|^Trot/.test(b.n)){ var m = mins(b) || 12; known += m; }
  });
  var rest = Math.max(4, (s.min || 30) - known);
  s.blocks.forEach(function(b){
    var reps = /^(\d+)\s*[×x]/.exec(b.n);
    if (/^Escalfament|^Tornada|^Trot/.test(b.n)){ segs.push({ m: mins(b) || 12, z: b.z || 'Z1' }); }
    else if (reps && (b.z === 'Z4' || b.z === 'Z5' || b.z === 'Z3') && !/rectes/.test(b.n)){
      var n = Number(reps[1]), work = rest * 0.55 / n, rec = rest * 0.45 / Math.max(1, n - 1);
      for (var i = 0; i < n; i++){ segs.push({ m: work, z: b.z }); if (i < n - 1) segs.push({ m: rec, z: 'Z1' }); }
    } else if (/rectes/.test(b.n)){ for (var j = 0; j < 6; j++){ segs.push({ m: 0.6, z: 'Z4' }); segs.push({ m: 0.8, z: 'Z1' }); } }
    else {
      var km = parseFloat(b.d) || 0;
      var tot = s.blocks.filter(function(x){ return !/^Escalfament|^Tornada|^Trot|rectes/.test(x.n) && !/^(\d+)\s*[×x]/.test(x.n); }).reduce(function(a, x){ return a + (parseFloat(x.d) || 0); }, 0) || 1;
      segs.push({ m: km ? rest * km / tot : rest, z: b.z || 'Z2' });
    }
  });
  return segs;
}
function intensityChart(s, h){
  var segs = segmentsOf(s); if (!segs.length) return '';
  var tot = segs.reduce(function(a, x){ return a + x.m; }, 0);
  h = h || 56;
  return '<div class="ichart" style="height:' + h + 'px" role="img" aria-label="Perfil d’intensitat de la sessió">' + segs.map(function(x){
    return '<i style="flex:' + (x.m / tot * 100).toFixed(2) + ' 0 0;height:' + ZH[x.z] + '%;background:' + (x.z === 'Z1' ? '#34437F' : (ZONE_BG[x.z] || 'var(--z2)')) + '"></i>';
  }).join('') + '</div><div class="row xs muted" style="justify-content:space-between"><span>Inici</span><span>' + fmtMin(s.min) + '</span></div>';
}

/* ── Plat proporcional segons el dia ── */
var PLATE = { descans: [0.33, 0.25], suau: [0.4, 0.25], intens: [0.5, 0.22], llarg: [0.55, 0.2], carrega: [0.65, 0.17], cursa: [0.5, 0.22] };
function plateSvg(dt, size){
  var pr = PLATE[dt] || PLATE.suau, c = pr[0], p = pr[1];
  var R = 40, cx = 50, cy = 50;
  var arc = function(a0, a1, col){
    var x0 = cx + R * Math.sin(a0 * 2 * Math.PI), y0 = cy - R * Math.cos(a0 * 2 * Math.PI), x1 = cx + R * Math.sin(a1 * 2 * Math.PI), y1 = cy - R * Math.cos(a1 * 2 * Math.PI);
    return '<path d="M' + cx + ' ' + cy + ' L' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A' + R + ' ' + R + ' 0 ' + (a1 - a0 > 0.5 ? 1 : 0) + ' 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' Z" style="fill:' + col + '"/>';
  };
  return '<svg class="plate" width="' + size + '" height="' + size + '" viewBox="0 0 100 100" role="img" aria-label="Plat: ' + Math.round(c * 100) + ' % hidrats, ' + Math.round(p * 100) + ' % proteïna, ' + Math.round((1 - c - p) * 100) + ' % verdura i fruita"><circle cx="50" cy="50" r="48" style="fill:var(--raised)"/>' +
    arc(0, c, 'var(--carbs)') + arc(c, c + p, 'var(--protein)') + arc(c + p, 1, 'var(--veg)') + '<circle cx="50" cy="50" r="40" fill="none" stroke="var(--bg)" stroke-width="1.5"/></svg>';
}
function plateLegend(dt){
  var pr = PLATE[dt] || PLATE.suau;
  return [['var(--carbs)', 'Hidrats', pr[0]], ['var(--protein)', 'Proteïna', pr[1]], ['var(--veg)', 'Verdura i fruita', 1 - pr[0] - pr[1]]].map(function(x){
    return '<div class="row xs" style="gap:8px"><i class="sw" style="background:' + x[0] + '"></i><span style="flex:1">' + x[1] + '</span><span class="muted num" style="font-size:15px">' + Math.round(x[2] * 20) * 5 + ' %</span></div>';
  }).join('');
}

/* ── Consell científic del dia ── */
var TIPS = [
  { t: 'La força dues vegades per setmana redueix les lesions esportives molt més que estirar.', src: ['strength'], ev: 'alta' },
  { t: 'Prop del 80 % del temps d’entrenament a ritme suau dona més millores que córrer sempre a ritme mitjà.', src: ['polar'], ev: 'moderada' },
  { t: 'Abans d’una sessió intensa, un àpat ric en hidrats 1–4 hores abans t’ajuda a aguantar les últimes sèries.', src: ['nutri', 'carbs'], ev: 'alta' },
  { t: 'La cafeïna funciona a 3–6 mg per kg de pes, uns 60 minuts abans. Prova-la sempre en un entrenament.', src: ['caffeine'], ev: 'alta' },
  { t: 'Dormir poc s’associa a pitjor rendiment i a una recuperació més lenta. Apunta a 7–9 hores.', src: ['sleep'], ev: 'moderada' },
  { t: 'Abans de la cursa, baixa el volum un 41–60 % durant unes dues setmanes i mantén la intensitat.', src: ['taper'], ev: 'alta' },
  { t: 'Una sessió més d’un 10 % més llarga que la més llarga del mes s’associa a més lesions per sobrecàrrega.', src: ['session'], ev: 'moderada' },
  { t: 'Després d’entrenar, hidrats i uns 20–40 g de proteïna en les 1–2 hores següents.', src: ['protein'], ev: 'moderada' }
];
function tipToday(){ var d = parseD(today()); var n = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5); return TIPS[n % TIPS.length]; }

/* ── Dades per als widgets ── */
function weekStats(w){
  var planned = 0, done = 0, kmDone = 0;
  w.days.forEach(function(_, d){ var date = addDays(w.mon, d), s = sessionFor(date), l = Lget(date); if (s && s.type !== 'rest') planned++; if (l.done){ done++; kmDone += Number(l.done.km) || 0; } });
  return { planned: planned, done: done, km: kmDone };
}
function widget(id, size, html){ return '<div class="wgt ' + size + '" data-wid="' + id + '">' + html + '</div>'; }
function wWeekStrip(t){
  var m = monday(t);
  return widget('setmana', 'wide', '<div class="row" style="justify-content:space-between"><span class="label">Aquesta setmana</span><a class="link xs" href="#entrenar" style="min-height:24px">Veure-la ›</a></div><div class="strip">' + [0, 1, 2, 3, 4, 5, 6].map(function(d){
    var date = addDays(m, d), s = sessionFor(date), l = Lget(date), isT = date === t;
    var st = !s || s.type === 'rest' ? 'rest' : (l.done ? 'done' : (l.skipped ? 'skip' : (date < t ? 'miss' : 'plan')));
    var inner = '<span class="sd">' + DIES[d].charAt(0) + DIES[d].charAt(1).toLowerCase() + '</span><span class="sn">' + parseD(date).getDate() + '</span><span class="sdot ' + st + '" aria-hidden="true"></span>';
    var lab = fmtLong(date) + ': ' + (st === 'rest' ? 'descans' : (st === 'done' ? 'feta' : (st === 'skip' ? 'saltada' : (st === 'miss' ? 'pendent' : 'prevista'))));
    return st === 'rest' ? '<span class="sday' + (isT ? ' on' : '') + '" aria-label="' + lab + '">' + inner + '</span>' : '<a class="sday' + (isT ? ' on' : '') + '" href="#sessio/' + date + '" aria-label="' + lab + '">' + inner + '</a>';
  }).join('') + '</div>');
}
function wKm(t){
  var w = weekOf(t); if (!w) return '';
  var st = weekStats(w), pct = w.km ? clamp(st.km / w.km, 0, 1) : 0, C = 188.5;
  return widget('km', 'small', '<span class="label">Km setmana</span><div class="row" style="gap:12px"><div style="position:relative;width:68px;height:68px"><svg width="68" height="68" viewBox="0 0 68 68" style="transform:rotate(-90deg)" aria-hidden="true"><circle cx="34" cy="34" r="30" fill="none" stroke="#23262C" stroke-width="7"/>' +
    (pct > 0 ? '<circle class="v" cx="34" cy="34" r="30" fill="none" stroke-width="7" stroke-linecap="round" style="stroke:var(--brand)" stroke-dasharray="0 ' + C + '" data-d="' + (C * pct).toFixed(1) + ' ' + C + '"/>' : '') +
    '</svg><span class="num" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:20px">' + Math.round(pct * 100) + '%</span></div><div><div class="num" style="font-size:26px;line-height:1">' + fmtNum(r1(st.km)) + '</div><div class="muted xs">de ' + w.km + ' km</div></div></div>');
}
function wSleep7(t){
  var vals = []; for (var i = 6; i >= 0; i--){ var c = Lget(addDays(t, -i)).checkin; vals.push(c ? c.sleepH : null); }
  var av = avg(vals);
  return widget('son7', 'small', '<span class="label">Son · 7 dies</span><div class="row" style="align-items:flex-end;gap:10px"><div class="minibars" aria-hidden="true">' + vals.map(function(v){ return '<i style="height:' + (v ? clamp(v / 10, 0.08, 1) * 100 : 6) + '%;background:' + (v ? (v >= 7 ? 'var(--sleep)' : 'var(--z2)') : 'var(--border)') + '"></i>'; }).join('') + '<b class="eight"></b></div>' +
    '<div><div class="num" style="font-size:26px;line-height:1">' + (av ? fmtNum(r1(av)) : '–') + '<span class="muted" style="font-size:15px"> h</span></div><div class="muted xs">de mitjana</div></div></div>');
}
function wStreak(){
  var n = streakWeeks(), cur = weekOf(today()), st = cur ? weekStats(cur) : { planned: 0, done: 0 };
  return widget('ratxa', 'small', '<span class="label">Constància</span><div class="row" style="gap:10px"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="stroke:var(--strain)"><path d="M12 3c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg>' +
    '<div><div class="num" style="font-size:26px;line-height:1">' + n + '<span class="muted" style="font-size:15px"> ' + (n === 1 ? 'setmana' : 'setmanes') + '</span></div><div class="muted xs">' + (n ? 'seguides complint el pla' : 'Aquesta setmana: ' + st.done + ' de ' + st.planned) + '</div></div></div>');
}
function wTip(){
  var tp = tipToday();
  return widget('consell', 'small', '<span class="label">Consell del dia</span><p class="xs" style="line-height:18px">' + esc(tp.t) + '</p><button type="button" class="link xs" style="min-height:28px" data-act="sources" data-keys="' + tp.src.join(',') + '" data-ev="' + tp.ev + '">Fonts ›</button>');
}
var WIDGETS = [['setmana', 'Tira de la setmana'], ['km', 'Km de la setmana'], ['son7', 'Son dels últims 7 dies'], ['ratxa', 'Constància'], ['consell', 'Consell del dia'], ['menjar', 'Menjar'], ['cicle', 'Cicle'], ['aviat', 'Pròximament']];
function shown(id){ return UI.hidden.indexOf(id) < 0; }

/* ═══ src/3-v4.1/2-pantalles.js ═══ */
/* Kalyos · Versió 4.1 (disseny) · noves versions de les pantalles. */
/* ── Pantalla Avui ── */
function hero(c, s, t){
  var C = function(r){ return 2 * Math.PI * r; };
  var track = function(r){ return '<circle cx="90" cy="90" r="' + r + '" fill="none" stroke="#1C1F25" stroke-width="11"/>'; };
  var arc = function(r, v, col){ if (v == null || v <= 0) return ''; var cc = C(r); return '<circle class="v" cx="90" cy="90" r="' + r + '" fill="none" stroke-width="11" stroke-linecap="round" style="stroke:' + col + '" stroke-dasharray="0 ' + cc.toFixed(1) + '" data-d="' + (cc * v / 100).toFixed(1) + ' ' + cc.toFixed(1) + '"/>'; };
  var rd = readiness(c), sl = sleepScore(c), rc = recScore(c), ef = effortScore(t);
  var svg = '<div class="tri"><svg viewBox="0 0 180 180" aria-hidden="true">' + track(78) + track(62) + track(46) + arc(78, rc, 'var(--recovery)') + arc(62, sl, 'var(--sleep)') + arc(46, ef, 'var(--strain)') + '</svg>' +
    '<div class="val"><b' + (rd == null ? '' : ' data-count="' + rd + '" style="color:' + scoreColor(rd) + '"') + '>' + (rd == null ? '?' : rd) + '</b>' + (rd == null ? '' : '<span>de 100</span>') + '</div></div>';
  if (!c){
    return '<a class="hero card tap" href="#checkin">' + svg + '<div style="display:flex;flex-direction:column;gap:6px;align-items:center"><span class="label">Puntuació del dia</span><h2>Com estàs avui?</h2><p class="muted small" style="max-width:300px">Fes el check-in de 20 segons i et direm com encarar la sessió.</p></div><span class="btn sm" style="max-width:240px">Fer el check-in</span></a>';
  }
  var title = rd >= 70 ? 'Llest per a la sessió d’avui' : (rd >= 45 ? 'Dia normal: escolta les sensacions' : 'Avui, millor baixar el ritme');
  if (s && s.type === 'rest') title = rd >= 45 ? 'Dia de descans: aprofita’l' : 'Descans: el cos ho necessita';
  if (s && s.type === 'race') title = rd >= 45 ? 'Dia de cursa: a gaudir-la!' : 'Dia de cursa: surt amb calma';
  return '<a class="hero card tap" href="#checkin">' + svg +
    '<div style="display:flex;flex-direction:column;gap:6px;align-items:center"><span class="label">Puntuació del dia</span><h2>' + esc(title) + '</h2><p class="muted small" style="max-width:320px">' + esc(readyText(c)) + '</p></div></a>';
}
function statBars(c, y, t){
  var rows = [['Recuperació', recScore(c), 'var(--recovery)', y ? recScore(y) : null], ['Son', sleepScore(c), 'var(--sleep)', y ? sleepScore(y) : null], ['Esforç', effortScore(t), 'var(--strain)', null]];
  return '<div class="card sbars">' + rows.map(function(r){
    var tr = r[1] != null && r[3] != null ? r[1] - r[3] : null;
    return '<div class="sbar"><span class="sl">' + r[0] + '</span><span class="track"><i style="width:' + (r[1] || 0) + '%;background:' + r[2] + '"></i></span><span class="num sv">' + (r[1] == null ? '–' : r[1]) + '</span><span class="st2">' + (tr == null || tr === 0 ? '' : (tr > 0 ? '<span style="color:var(--up)">↑' + tr + '</span>' : '<span style="color:var(--down)">↓' + Math.abs(tr) + '</span>')) + '</span></div>';
  }).join('') + '</div>';
}

/* ── Check-in pas a pas amb cares ── */
function faceSvg(i, size){
  var mouth = ['M8 17c2-3 6-3 8 0', 'M8 16.5c2-1.5 6-1.5 8 0', 'M8 16h8', 'M8 15c2 1.5 6 1.5 8 0', 'M7.5 14c2 3.5 7 3.5 9 0'][i - 1];
  var col = ['#D9925A', '#D4A95E', '#9AA0A9', '#6FBFA9', '#4DB6A6'][i - 1];
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" style="stroke:' + col + '"><circle cx="12" cy="12" r="10"/><circle cx="9" cy="10" r=".6" style="fill:' + col + '"/><circle cx="15" cy="10" r=".6" style="fill:' + col + '"/><path d="' + mouth + '"/></svg>';
}
var CK = [
  { k: 'sleep', q: 'Com has dormit?' },
  { k: 'sleepQ', q: 'Quina qualitat ha tingut el son?', l: ['Molt dolenta', 'Dolenta', 'Normal', 'Bona', 'Molt bona'], inv: false },
  { k: 'fatigue', q: 'Com de cansat et notes?', l: ['Gens', 'Poc', 'Una mica', 'Bastant', 'Molt'], inv: true },
  { k: 'soreness', q: 'Com tens les cames?', l: ['Fresques', 'Bé', 'Una mica carregades', 'Carregades', 'Molt carregades'], inv: true },
  { k: 'mood', q: 'Com està el teu ànim?', l: ['Malament', 'Baix', 'Normal', 'Bé', 'Molt bé'], inv: false },
  { k: 'pain', q: 'Tens dolor o molèsties?' }
];
function hmin(x){ var m = /^(\d{1,2}):(\d{2})/.exec(x || ''); return m ? Number(m[1]) * 60 + Number(m[2]) : null; }
function hoursBetween(bed, wake){ var b = hmin(bed), w = hmin(wake); if (b == null || w == null) return null; var m = w - b; if (m <= 0) m += 24 * 60; return Math.round(m / 30) / 2; }

/* ── Entrenar: gràfic de volum per fases, setmana i mes ── */
function volumeChart(plan, sel, ci){
  var mx = Math.max.apply(null, plan.weeks.map(function(w){ return w.km; }).concat([10]));
  return '<div class="vchart" role="group" aria-label="Quilòmetres previstos per setmana">' + plan.weeks.map(function(w){
    return '<button type="button" class="vb' + (w.i === sel ? ' sel' : '') + (w.i === ci ? ' now' : '') + '" data-act="selWeek" data-v="' + w.i + '" aria-label="Setmana ' + (w.i + 1) + ', ' + w.phase + ', ' + w.km + ' km"><i style="height:' + Math.max(6, w.km / mx * 100) + '%;background:' + PHASE_COLOR[w.phase] + '"></i></button>';
  }).join('') + '</div><div class="row xs muted" style="gap:12px;flex-wrap:wrap">' + ['Base', 'Construcció', 'Específic', 'Posada a punt'].map(function(ph){ return '<span class="row" style="gap:6px"><i class="sw" style="background:' + PHASE_COLOR[ph] + '"></i>' + ph + '</span>'; }).join('') + '</div>';
}
function monthCal(off){
  var t = today(), base = parseD(t); base.setDate(1); base.setMonth(base.getMonth() + off);
  var first = isoOf(base), mStart = monday(first), y = base.getFullYear(), mo = base.getMonth();
  var cells = '';
  for (var i = 0; i < 42; i++){
    var d = addDays(mStart, i), dd = parseD(d); if (i >= 35 && dd.getMonth() !== mo) break;
    var s = sessionFor(d), l = Lget(d), inM = dd.getMonth() === mo;
    var col = !s || s.type === 'rest' ? '' : (s.type === 'quality' ? 'var(--brand)' : (s.type === 'long' ? 'var(--z3)' : (s.type === 'race' ? 'var(--cycle)' : 'var(--z2)')));
    var inner = '<span>' + dd.getDate() + '</span>' + (col ? '<i style="background:' + (l.done ? 'var(--up)' : col) + '"></i>' : '');
    cells += col ? '<a class="mc' + (inM ? '' : ' out') + (d === t ? ' on' : '') + '" href="#sessio/' + d + '" aria-label="' + fmtLong(d) + ': ' + esc(s.title) + (l.done ? ', feta' : '') + '">' + inner + '</a>' : '<span class="mc' + (inM ? '' : ' out') + (d === t ? ' on' : '') + '">' + inner + '</span>';
  }
  var MN = ['Gener', 'Febrer', 'Març', 'Abril', 'Maig', 'Juny', 'Juliol', 'Agost', 'Setembre', 'Octubre', 'Novembre', 'Desembre'];
  return '<div class="card"><div class="row" style="justify-content:space-between"><button type="button" class="link" data-act="calMove" data-v="-1" aria-label="Mes anterior">‹</button><h3>' + MN[mo] + ' de ' + y + '</h3><button type="button" class="link" data-act="calMove" data-v="1" aria-label="Mes següent">›</button></div>' +
    '<div class="mgrid">' + DIES.map(function(x){ return '<span class="mh">' + x.charAt(0) + x.charAt(1).toLowerCase() + '</span>'; }).join('') + cells + '</div>' +
    '<div class="row xs muted" style="gap:12px;flex-wrap:wrap"><span class="row" style="gap:6px"><i class="sw" style="background:var(--z2)"></i>Suau</span><span class="row" style="gap:6px"><i class="sw" style="background:var(--brand)"></i>Qualitat</span><span class="row" style="gap:6px"><i class="sw" style="background:var(--z3)"></i>Tirada llarga</span><span class="row" style="gap:6px"><i class="sw" style="background:var(--up)"></i>Feta</span></div></div>';
}
function vEntrenar(){
  var p = S.profile, t = today(), plan = S.plan, P = plan.paces;
  var cw = weekOf(t); var ci = cw ? cw.i : 0;
  if (weekView == null) weekView = ci;
  weekView = clamp(weekView, 0, plan.n - 1);
  var w = plan.weeks[weekView], st = weekStats(w);
  var rows = w.days.map(function(_, d){
    var date = addDays(w.mon, d), s = sessionFor(date), lg = Lget(date), isT = date === t;
    var stt = lg.done ? '<span class="st ok">Feta</span>' : (lg.skipped ? '<span class="st muted">Saltada</span>' : (date < t && s.type !== 'rest' ? '<span class="st muted">Pendent</span>' : ''));
    var title = s.type === 'rest' ? '<span class="muted">' + esc(s.title) + '</span>' : esc(s.title) + (s.km ? ' · ' + s.km + ' km' : '');
    var inner = '<span class="label" style="width:34px;' + (isT ? 'color:var(--brand)' : '') + '">' + DIES[d].charAt(0) + DIES[d].charAt(1).toLowerCase() + '<br><span style="font-weight:500">' + parseD(date).getDate() + '</span></span>' +
      sIcon(sType(s), 18, s.type === 'rest' ? 'var(--border-strong)' : null) + '<span style="flex:1;font-size:15px;' + (isT ? 'font-weight:600' : '') + '">' + title + (s.type !== 'rest' && typeof REASON !== 'undefined' ? '<span class="muted xs" style="display:block">' + (s.moved ? 'Moguda · ' : '') + (REASON[sType(s)] || '') + '</span>' : '') + (s.strength ? '<span class="muted xs" style="display:block">+ força 20 min</span>' : '') + '</span>' + (s.type !== 'rest' ? zoneTag(s.zone) : '') + stt;
    return s.type === 'rest' ? '<div class="day' + (isT ? ' today' : '') + '">' + inner + '</div>' : '<a class="day' + (isT ? ' today' : '') + '" data-date="' + date + '" href="#sessio/' + date + '">' + inner + '<span class="chev" aria-hidden="true">›</span></a>';
  }).join('');
  var longest = longestRun(t, 30);
  return '<div class="scroll">' +
    '<div style="display:flex;flex-direction:column;gap:4px"><span class="muted small">Pla de ' + (p.race === '21K' ? 'mitja marató' : (p.race === '42K' ? 'marató' : RACE_LABEL[p.race])) + ' · cursa el ' + fmtDay(p.raceDate) + '</span><h1>' + (p.goal ? 'Objectiu ' + esc(fmtTime(P.goal)) : 'Acabar-la bé') + '</h1></div>' +
    '<div class="card"><div class="row" style="justify-content:space-between"><span class="label">Volum per setmana</span><span class="xs muted">Toca una setmana</span></div>' + volumeChart(plan, weekView, ci) + '</div>' +
    '<div class="seg" role="group" aria-label="Vista"><button type="button" data-act="entView" data-v="setmana" aria-pressed="' + (entView === 'setmana') + '">Setmana</button><button type="button" data-act="entView" data-v="mes" aria-pressed="' + (entView === 'mes') + '">Mes</button></div>' +
    (entView === 'mes' ? monthCal(calOffset) :
      '<div class="row" style="justify-content:space-between"><button type="button" class="link" data-act="week" data-v="-1" aria-label="Setmana anterior"' + (weekView === 0 ? ' disabled style="opacity:.3"' : '') + '>‹</button><span class="small" style="text-align:center;font-weight:600">Setmana ' + (w.i + 1) + ' de ' + plan.n + ' · ' + esc(w.phase) + (w.rec ? ' · descàrrega' : '') + '</span><button type="button" class="link" data-act="week" data-v="1" aria-label="Setmana següent"' + (weekView === plan.n - 1 ? ' disabled style="opacity:.3"' : '') + '>›</button></div>' +
      '<div class="card" style="padding:0;gap:0;overflow:hidden">' + rows + '</div>') +
    '<div class="grid2">' +
      '<div class="card" style="gap:4px"><span class="label">Quilòmetres</span><span class="num" style="font-size:34px;line-height:1">' + Math.round(st.km) + '<span class="muted" style="font-size:18px"> / ' + w.km + '</span></span><span class="muted xs">fets / previstos</span></div>' +
      '<div class="card" style="gap:4px"><span class="label">Sessions</span><span class="num" style="font-size:34px;line-height:1">' + st.done + '<span class="muted" style="font-size:18px"> / ' + st.planned + '</span></span><span class="muted xs">La constància és el que més pesa</span></div>' +
    '</div>' +
    '<div class="card"><span class="label">Els teus ritmes</span><div class="rows">' +
      '<div><span style="flex:1">Suau i tirades</span><span class="num" style="font-size:19px">' + fmtPace(P.easyLo) + '–' + fmtPace(P.easyHi) + '</span>' + zoneTag('Z2') + '</div>' +
      '<div><span style="flex:1">Llindar (tempo)</span><span class="num" style="font-size:19px">' + fmtPace(P.thr) + '</span>' + zoneTag('Z4') + '</div>' +
      '<div><span style="flex:1">Sèries (ritme 5K)</span><span class="num" style="font-size:19px">' + fmtPace(P.int) + '</span>' + zoneTag('Z5') + '</div>' +
      '<div><span style="flex:1">Ritme de cursa</span><span class="num" style="font-size:19px">' + fmtPace(P.rp) + '</span>' + zoneTag(RP_ZONE[p.race]) + '</div></div>' +
      '<p class="muted xs">' + (P.estimated ? 'Estimats pel teu nivell. Afegeix un temps objectiu al perfil per afinar-los.' : 'Calculats a partir del teu objectiu amb la fórmula de Riegel.') + ' Ritmes en min/km.</p></div>' +
    '<div class="card"><span class="label">Tirada més llarga (últims 30 dies)</span><div class="row" style="align-items:baseline;gap:8px"><span class="num" style="font-size:34px;line-height:1">' + (longest ? fmtNum(r1(longest)) + ' km' : '–') + '</span><span class="muted small">' + (longest ? 'Pròxima tirada: fins a ' + fmtNum(r1(longest * 1.1)) + ' km' : 'Registra sessions per veure-ho') + '</span></div></div>' +
    '<a class="btn secondary sm" href="#checkin">Registrar dolor o molèsties</a></div>';
}

/* ── Detall de la sessió amb gràfic, escala de colors i resum ── */
var RPE_COL = ['', '#2C3F82', '#34509E', '#3F63D9', '#5A7DF0', '#8F9FE0', '#E5C15A', '#E3A85A', '#D9925A', '#DE7656', '#E05A5A'];
function vSessio41(date){
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) date = today();
  var s = sessionFor(date);
  if (!s) return topbar('Sessió', 'entrenar') + '<div class="scroll"><p class="muted">No hi ha cap sessió prevista per a aquest dia.</p></div>';
  var lg = Lget(date), d = lg.done, t = today(), future = date > t;
  var h = topbar(fmtShort(date), prev) + '<div class="scroll">' +
    '<div style="display:flex;flex-direction:column;gap:4px"><span class="muted small">' + fmtLong(date) + (s.min ? ' · ' + fmtMin(s.min) : '') + '</span><h1>' + esc(s.title) + '</h1>' + (s.km ? '<span class="muted">' + s.km + ' km en total</span>' : '') + '</div>';
  if (d){
    var diff = r1((Number(d.km) || 0) - (s.km || 0)), wk = weekOf(date), ws = wk ? weekStats(wk) : null, lng = longestRun(date, 30);
    h += '<div class="card done-card"><div class="row" style="gap:14px"><span class="okring" aria-hidden="true"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><div><h2>Sessió feta</h2><span class="muted small">' + (diff === 0 ? 'Exactament el que tocava' : (diff > 0 ? fmtNum(diff) + ' km més del previst' : fmtNum(Math.abs(diff)) + ' km menys del previst')) + '</span></div></div>' +
      '<div class="grid2" style="grid-template-columns:repeat(3,minmax(0,1fr))">' +
        '<div><div class="num" style="font-size:30px">' + fmtNum(d.km) + '</div><div class="muted xs">km</div></div><div><div class="num" style="font-size:30px">' + d.min + '</div><div class="muted xs">minuts</div></div><div><div class="num" style="font-size:30px;color:' + RPE_COL[d.rpe] + '">' + d.rpe + '</div><div class="muted xs">esforç</div></div></div>' +
      (Number(d.km) >= lng && Number(d.km) >= 8 ? '<span class="badge" style="background:#1A2340">Tirada més llarga dels últims 30 dies</span>' : '') +
      (ws ? '<div style="display:flex;flex-direction:column;gap:6px"><div class="row xs muted" style="justify-content:space-between"><span>Aquesta setmana</span><span>' + ws.done + ' de ' + ws.planned + ' sessions</span></div><div class="progress"><i style="width:' + (ws.planned ? ws.done / ws.planned * 100 : 0) + '%;background:var(--up)"></i></div></div>' : '') +
      (d.note ? '<p class="small muted">«' + esc(d.note) + '»</p>' : '') +
      '<p class="muted xs">Càrrega de la sessió: ' + (d.min * d.rpe) + ' unitats (minuts × esforç).</p>' +
      '<button type="button" class="link" data-act="undoDone" data-date="' + date + '">Editar el registre</button></div>';
  }
  if (s.blocks.length) h += '<div class="card"><span class="label">Intensitat</span>' + intensityChart(s, 72) + blocksHtml(s) + '</div>';
  if (s.note) h += '<div class="card warn"><p class="small">' + esc(s.note) + '</p></div>';
  if (s.strength) h += '<div class="card"><span class="label">+ Força i mobilitat · 20 min</span><div class="rows">' + STRENGTH.map(function(x){ return '<div><span style="flex:1;font-size:15px">' + x[0] + '</span><span class="num muted" style="font-size:17px">' + x[1] + '</span></div>'; }).join('') + '</div><button type="button" class="link" data-act="sources" data-keys="strength" data-ev="alta">Per què força i no estiraments ›</button></div>';
  h += whyBox(esc(s.why), s.src, s.ev);
  if (s.type !== 'rest' && !d){
    if (future) h += '<p class="muted small" style="text-align:center">Podràs registrar aquesta sessió el ' + fmtDay(date) + '.</p>';
    else {
      var rpe = { easy: 3, long: 4, quality: 7, race: 8 }[s.type] || 5;
      h += '<div class="card" id="logForm"><span class="label">Registrar la sessió</span>' +
        '<div class="row"><label class="field">Km fets<input type="number" id="l-km" class="num-in" inputmode="decimal" step="0.1" min="0" max="60" value="' + (s.km || '') + '"></label><label class="field">Minuts<input type="number" id="l-min" class="num-in" inputmode="numeric" min="1" max="400" value="' + Math.round(s.min) + '"></label></div>' +
        '<div style="display:flex;flex-direction:column;gap:8px"><span class="small muted">Esforç percebut: <b id="rpeOut" style="color:var(--text)">' + rpe + ' · ' + RPE_LABEL[rpe] + '</b></span><input type="hidden" id="l-rpe" value="' + rpe + '">' +
        '<div class="rpe" role="radiogroup" aria-label="Esforç percebut de 1 a 10">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function(v){ return '<button type="button" role="radio" aria-checked="' + (v === rpe) + '" data-act="rpe" data-v="' + v + '" style="background:' + RPE_COL[v] + '">' + v + '</button>'; }).join('') + '</div>' +
        '<div class="row xs muted" style="justify-content:space-between"><span>Molt suau</span><span>Màxim</span></div></div>' +
        '<label class="field">Notes (opcional)<textarea id="l-note" placeholder="Com t’has trobat?"></textarea></label>' +
        '<button type="button" class="btn" data-act="saveDone" data-date="' + date + '">Desar com a feta</button>' +
        '<div class="grid2"><button type="button" class="btn sm secondary" data-act="skip" data-date="' + date + '">No l’he pogut fer</button>' +
        (date === t ? '<button type="button" class="btn sm secondary" data-act="adjustSheet">Ajustar la sessió</button>' : '<span></span>') + '</div></div>';
    }
  }
  return h + '</div>';
}

/* ── Menjar: plat proporcional i línia del temps ── */

/* ── Progrés: gràfic combinat, calendaris i fites ── */
function medalSvg(ok){ return '<svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true"><path d="M14 4l6 12M30 4l-6 12" stroke-width="4" stroke-linecap="round" style="stroke:' + (ok ? 'var(--brand)' : 'var(--border-strong)') + '"/><circle cx="22" cy="27" r="12" style="fill:' + (ok ? 'var(--carbs)' : 'var(--raised)') + ';stroke:' + (ok ? '#C9A85E' : 'var(--border-strong)') + '" stroke-width="2"/>' + (ok ? '<path d="M17 27.5l3.5 3.5 6.5-7" fill="none" stroke="#5A4A2A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' : '<path d="M19 26v-2a3 3 0 0 1 6 0v2M18 26h8v6h-8z" fill="none" stroke="#5A5F67" stroke-width="1.8" stroke-linejoin="round"/>') + '</svg>'; }
function heatColor(v){ if (v == null) return 'var(--raised)'; return v >= 75 ? 'var(--recovery)' : (v >= 60 ? 'color-mix(in srgb, var(--recovery) 65%, #15171B)' : (v >= 45 ? 'var(--brand)' : 'var(--strain)')); }
function vProgres(){
  var t = today(), N = prange === '7' ? 7 : (prange === '30' ? 30 : Math.max(7, daysBetween(S.plan.from, t) + 1));
  var sumN = function(fn, from, n){ var a = []; for (var i = 0; i < n; i++) a.push(fn(addDays(from, -i))); return a; };
  var kmF = function(d){ var l = Lget(d).done; return l ? Number(l.km) || 0 : 0; };
  var recF = function(d){ return recScore(Lget(d).checkin); };
  var slF = function(d){ var c = Lget(d).checkin; return c ? c.sleepH : null; };
  var kmNow = sumN(kmF, t, N).reduce(function(a, b){ return a + b; }, 0), kmPrev = prange === 'pla' ? null : sumN(kmF, addDays(t, -N), N).reduce(function(a, b){ return a + b; }, 0);
  var recNow = avg(sumN(recF, t, N)), recPrev = prange === 'pla' ? null : avg(sumN(recF, addDays(t, -N), N));
  var slNow = avg(sumN(slF, t, N)), slPrev = prange === 'pla' ? null : avg(sumN(slF, addDays(t, -N), N));
  var weeks = [], m0 = monday(t), nW = prange === 'pla' ? Math.min(30, Math.max(1, (weekOf(t) ? weekOf(t).i + 1 : 1))) : 8;
  for (var i = nW - 1; i >= 0; i--){ var mon = addDays(m0, -7 * i), k = 0, rr = []; for (var d = 0; d < 7; d++){ k += kmF(addDays(mon, d)); rr.push(recF(addDays(mon, d))); } weeks.push({ mon: mon, km: k, rec: avg(rr) }); }
  var mx = Math.max.apply(null, weeks.map(function(x){ return x.km; }).concat([10]));
  var hasData = weeks.some(function(x){ return x.km > 0; }) || recNow != null;
  function delta(a, b, unit, dec){ if (a == null || b == null) return '<span class="muted">–</span>'; var x = dec ? r1(a - b) : Math.round(a - b); return '<span style="color:' + (x === 0 ? 'var(--muted)' : (x > 0 ? 'var(--up)' : 'var(--down)')) + '">' + (x >= 0 ? '↑ ' : '↓ ') + fmtNum(Math.abs(x)) + unit + '</span>'; }
  var W = 340, H = 150, bw = W / weeks.length;
  var bars = weeks.map(function(x, i){ var bh = x.km / mx * (H - 20); return '<rect class="cbar" x="' + (i * bw + bw * 0.18).toFixed(1) + '" y="' + (H - bh).toFixed(1) + '" width="' + (bw * 0.64).toFixed(1) + '" height="' + Math.max(1.5, bh).toFixed(1) + '" rx="3" style="fill:' + (i === weeks.length - 1 ? 'var(--brand)' : 'var(--z2)') + '"/>'; }).join('');
  var pts = weeks.map(function(x, i){ return x.rec == null ? null : [(i * bw + bw / 2).toFixed(1), (H - x.rec / 100 * (H - 20)).toFixed(1)]; }).filter(Boolean);
  var line = pts.length > 1 ? '<polyline points="' + pts.map(function(q){ return q.join(','); }).join(' ') + '" fill="none" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" style="stroke:var(--recovery)"/>' + pts.map(function(q){ return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="3.5" style="fill:var(--recovery)"/>'; }).join('') : '';
  var hits = weeks.map(function(x, i){ return '<button type="button" class="hit" style="left:' + (i / weeks.length * 100) + '%;width:' + (100 / weeks.length) + '%" data-act="tip" data-v="Setmana del ' + fmtDay(x.mon) + ': ' + fmtNum(r1(x.km)) + ' km' + (x.rec != null ? ' · recuperació ' + Math.round(x.rec) : '') + '" aria-label="Setmana del ' + fmtDay(x.mon) + ': ' + fmtNum(r1(x.km)) + ' km"></button>'; }).join('');
  var heat = '', hm = addDays(m0, -49);
  for (var hw = 0; hw < 8; hw++) for (var hd = 0; hd < 7; hd++){ var dd = addDays(hm, hw * 7 + hd), rv = dd > t ? null : recF(dd); heat += '<button type="button" class="hc" style="background:' + (dd > t ? 'transparent' : heatColor(rv)) + '" data-act="tip" data-v="' + fmtLong(dd) + (rv != null ? ': recuperació ' + rv : ': sense check-in') + '" aria-label="' + fmtLong(dd) + '"' + (dd > t ? ' disabled' : '') + '></button>'; }
  var year = '', ys = addDays(m0, -51 * 7);
  for (var yw = 0; yw < 52; yw++) for (var yd = 0; yd < 7; yd++){ var dy = addDays(ys, yw * 7 + yd), kv = dy > t ? -1 : kmF(dy); year += '<i style="background:' + (kv < 0 ? 'transparent' : (kv === 0 ? 'var(--raised)' : (kv < 6 ? 'var(--z2)' : (kv < 12 ? 'var(--z3)' : 'var(--brand)')))) + '"></i>'; }
  var load7 = 0, load28 = 0; for (var j = 0; j < 28; j++){ var x2 = srpe(addDays(t, -j)); if (j < 7) load7 += x2; load28 += x2; }
  var ratio = load28 ? load7 / (load28 / 4) : null;
  var med = medalsList();
  var h = '<div class="scroll">' +
    '<div style="display:flex;flex-direction:column;gap:4px"><span class="muted small">Cap ' + (S.profile.race === '21K' || S.profile.race === '42K' ? 'a la ' : 'al ') + raceInline(S.profile.race) + ' del ' + fmtDay(S.profile.raceDate) + '</span><h1>Progrés</h1></div>';
  if (!hasData) h += '<div class="card" style="align-items:center;text-align:center">' + emptyArt('chart') + '<h3>Encara no hi ha dades</h3><p class="small muted">Fes el check-in del matí i registra les sessions: aquí veuràs com evolucionen els quilòmetres, la recuperació i el son.</p><a class="btn sm" href="#checkin" style="max-width:260px">Fer el check-in</a></div>';
  h += '<div class="seg" role="group" aria-label="Període"><button type="button" data-act="prange" data-v="7" aria-pressed="' + (prange === '7') + '">7 dies</button><button type="button" data-act="prange" data-v="30" aria-pressed="' + (prange === '30') + '">30 dies</button><button type="button" data-act="prange" data-v="pla" aria-pressed="' + (prange === 'pla') + '">Tot el pla</button></div>' +
    '<div class="grid2" style="grid-template-columns:repeat(3,minmax(0,1fr))">' +
      '<div class="card" style="gap:4px;padding:14px"><span class="label">Km</span><span class="num" style="font-size:28px;line-height:1">' + Math.round(kmNow) + '</span><span class="num xs">' + delta(kmNow, kmPrev, '', false) + '</span></div>' +
      '<div class="card" style="gap:4px;padding:14px"><span class="label">Recuperació</span><span class="num" style="font-size:28px;line-height:1;color:var(--recovery)">' + (recNow == null ? '–' : Math.round(recNow)) + '</span><span class="num xs">' + delta(recNow, recPrev, '', false) + '</span></div>' +
      '<div class="card" style="gap:4px;padding:14px"><span class="label">Son</span><span class="num" style="font-size:28px;line-height:1;color:var(--sleep)">' + (slNow == null ? '–' : fmtNum(r1(slNow))) + '</span><span class="num xs">' + delta(slNow, slPrev, ' h', true) + '</span></div>' +
    '</div>' +
    '<div class="card"><div class="row" style="justify-content:space-between"><span class="label">Km i recuperació per setmana</span></div>' +
      '<div class="row xs muted" style="gap:14px"><span class="row" style="gap:6px"><i class="sw" style="background:var(--z2)"></i>Km</span><span class="row" style="gap:6px"><i class="sw" style="background:var(--recovery);height:3px"></i>Recuperació</span></div>' +
      '<div class="cchart"><svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true">' + bars + line + '</svg>' + hits + '</div>' +
      '<p class="xs tipline" id="tipline">' + (tipText || 'Toca una setmana per veure’n el detall.') + '</p></div>' +
    '<div class="card"><span class="label">Recuperació de cada dia · 8 setmanes</span><div class="heat">' + heat + '</div>' +
      '<div class="row xs muted" style="gap:12px;flex-wrap:wrap"><span class="row" style="gap:6px"><i class="sw" style="background:var(--recovery)"></i>Alta</span><span class="row" style="gap:6px"><i class="sw" style="background:var(--brand)"></i>Mitjana</span><span class="row" style="gap:6px"><i class="sw" style="background:var(--strain)"></i>Baixa</span></div></div>' +
    '<div class="card"><span class="label">El teu any corrent</span><div class="year" role="img" aria-label="Dies amb entrenament de les últimes 52 setmanes">' + year + '</div><div class="row xs muted" style="justify-content:space-between"><span>Fa un any</span><span>Avui</span></div></div>' +
    '<div class="card"><span class="label">Càrrega dels últims 7 dies</span>' +
      (ratio == null ? '<p class="muted small">Registra sessions amb l’esforç percebut per veure-la.</p>' :
      '<div class="row" style="align-items:baseline;gap:8px"><span class="num" style="font-size:34px;line-height:1;white-space:nowrap">' + (ratio >= 1 ? '+' : '') + Math.round((ratio - 1) * 100) + ' %</span><span class="muted small">respecte a la mitjana de 4 setmanes</span></div>' +
      '<div class="meter" role="img" aria-label="Càrrega relativa"><i style="left:30%;width:35%;background:var(--z2)"></i><i style="left:' + clamp(ratio / 2 * 100, 1, 98) + '%;width:4px;top:-4px;bottom:-4px;background:var(--text)"></i></div>' +
      '<p class="muted xs">' + (ratio > 1.3 ? 'Has augmentat força la càrrega. Vigila les molèsties i dorm bé aquests dies.' : (ratio < 0.6 ? 'Setmana suau. Si és una descàrrega, perfecte.' : 'Càrrega estable respecte a les últimes setmanes.')) + ' És una guia orientativa: la ciència no ha trobat un llindar exacte de risc.</p>') + '</div>' +
    '<div class="card"><div class="row" style="justify-content:space-between"><span class="label">Fites</span><span class="muted xs">' + med.filter(function(x){ return x.ok; }).length + ' de ' + med.length + '</span></div><div class="medals">' + med.map(function(x){ return '<div class="medal' + (x.ok ? ' ok' : '') + '">' + medalSvg(x.ok) + '<span class="xs" style="font-weight:600">' + x.t + '</span><span class="xs muted">' + (x.ok ? 'Aconseguida' : x.d) + '</span></div>'; }).join('') + '</div></div>' +
    '<button type="button" class="btn secondary" data-act="share">Compartir el progrés</button></div>';
  return h;
}

/* ── Assistent: temes a l'inici, logotip i esquelet mentre pensa ── */
var TOPICS = [['Entrenament', ['z2', 'prog', 'taper', 'inj']], ['Menjar', ['pre', 'post', 'prot', 'dur', 'caf']], ['Descans', ['sleep']], ['Cicle', ['cyc']]];
function askKB(q, id){ chat.push({ q: q, id: id, pending: true }); route(); var c = chat[chat.length - 1]; setTimeout(function(){ c.pending = false; if (lastName === 'ia') route(); }, reduced() ? 0 : 700); }

/* ── Cicle: roda ── */
function vCicle(){
  var p = S.profile, t = today();
  if (!p.cycle) return topbar('Cicle', 'avui') + '<div class="scroll"><p class="muted">Activa l’opció del cicle al perfil per fer-ne el seguiment.</p><a class="btn" href="#perfil">Anar al perfil</a></div>';
  var ci = cycleInfo(t), len = cycleLength(), cx = 110, cy = 110, R = 90, segs = '';
  for (var d = 1; d <= len; d++){
    var a0 = (d - 1) / len * 2 * Math.PI, a1 = d / len * 2 * Math.PI - 0.035;
    var x0 = cx + R * Math.sin(a0), y0 = cy - R * Math.cos(a0), x1 = cx + R * Math.sin(a1), y1 = cy - R * Math.cos(a1);
    var ov = len - 14, col = d <= 5 ? 'var(--cycle)' : (Math.abs(d - ov) <= 1 ? '#6E5A8A' : '#23262C');
    segs += '<path d="M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A' + R + ' ' + R + ' 0 0 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + '" fill="none" stroke-width="' + (ci && d === ci.day ? 22 : 14) + '" style="stroke:' + col + (ci && d === ci.day ? ';filter:brightness(1.3)' : '') + '"/>';
  }
  var mk = '';
  if (ci && ci.day <= len){ var am = (ci.day - 0.5) / len * 2 * Math.PI; mk = '<circle cx="' + (cx + (R + 22) * Math.sin(am)).toFixed(1) + '" cy="' + (cy - (R + 22) * Math.cos(am)).toFixed(1) + '" r="5" style="fill:var(--text)"/>'; }
  var hist = (p.periods || []).slice().sort().reverse().slice(0, 6);
  return topbar('Cicle', 'avui') + '<div class="scroll">' +
    '<div class="card" style="align-items:center"><svg width="240" height="240" viewBox="-10 -10 240 240" role="img" aria-label="' + (ci ? 'Dia ' + ci.day + ' de ' + len + ', ' + ci.phase : 'Cicle') + '">' + segs + mk +
      '<text x="110" y="104" text-anchor="middle" style="fill:var(--cycle);font:600 15px Inter,sans-serif">' + (ci ? 'Dia' : '') + '</text><text x="110" y="140" text-anchor="middle" style="fill:var(--text);font:600 44px \'Barlow Condensed\',Inter,sans-serif">' + (ci ? ci.day : '–') + '</text></svg>' +
      '<h2>' + (ci ? esc(ci.phase) : 'Sense dades') + '</h2><div class="row xs muted" style="gap:12px"><span class="row" style="gap:6px"><i class="sw" style="background:var(--cycle)"></i>Regla prevista</span><span class="row" style="gap:6px"><i class="sw" style="background:#6E5A8A"></i>Ovulació aprox.</span></div></div>' +
    '<button type="button" class="btn" data-act="period">Avui m’ha vingut la regla</button>' +
    '<div class="card"><span class="label">Com et trobes avui?</span>' + chipGroup('sym', ['Bé', 'Cansament', 'Dolor', 'Mal son', 'Rampes'], Lget(t).symptoms || [], true) + '<p class="muted xs">Si marques cansament o dolor, et proposarem rebaixar la sessió d’avui.</p></div>' +
    whyBox('De mitjana, el rendiment només baixa una mica (un efecte trivial) a l’inici de la fase fol·licular, i la variació entre dones és molt gran. Per això Kalyos no canvia el pla segons la fase, sinó segons com et trobes cada dia.', ['cycle'], 'moderada') +
    (hist.length ? '<div class="card"><span class="label">Últimes regles registrades</span><div class="rows">' + hist.map(function(x){ return '<div><span style="flex:1">' + fmtLong(x) + '</span></div>'; }).join('') + '</div></div>' : '') +
    '<p class="hint">Si el cicle s’allarga molt o desapareix, pot ser un senyal de poca energia disponible (RED-S). En aquest cas, parla amb un professional sanitari.</p></div>';
}

/* ── Perfil: targetes de resum i edició en full inferior ── */
function vPerfil(){
  var p = S.profile, demo = mode() === 'demo', n = IV.list.length, last = IV.list[n - 1], P = S.plan.paces;
  var cardSec = function(nn, title, lines){ return '<div class="card"><div class="row" style="justify-content:space-between"><span class="label">' + title + '</span><button type="button" class="link" style="min-height:32px" data-act="editSec" data-v="' + nn + '">Editar ›</button></div>' + lines + '</div>'; };
  var ivBox = IV.active ? '<a class="btn sm" href="#enquesta">Acabar l’entrevista en curs</a>'
    : '<a class="btn sm" href="#entrevista">Començar una entrevista</a><div class="card" style="gap:8px"><span style="font-weight:600">' + (n === 1 ? '1 entrevista guardada' : n + ' entrevistes guardades') + '</span><span class="muted xs">' + (n ? 'Última: ' + fmtDay(last.date) + ' · ' + last.durationMin + ' min' : 'Encara no n’has fet cap. Les respostes es guarden en aquest mòbil.') + '</span>' +
      (n ? '<div class="grid2"><button type="button" class="btn sm secondary" data-act="ivCopy">Copiar resultats</button><button type="button" class="btn sm danger" data-act="ivClear">' + (confirmIv ? 'Toca per confirmar' : 'Esborrar') + '</button></div><label class="field hidden" id="ivDumpBox">Selecciona-ho tot i copia-ho<textarea id="ivDump" readonly style="min-height:120px;font-size:12px"></textarea></label>' : '') + '</div>';
  var sw = function(id, on){ return '<span class="switch"><input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + '><span></span></span>'; };
  return '<div class="scroll">' +
    '<div class="row" style="gap:14px"><span class="avatar big" style="--ring:var(--brand)"><span>' + esc((p.name || 'K').charAt(0).toUpperCase()) + '</span></span><div><span class="muted small">Perfil</span><h1 style="font-size:28px;line-height:34px">' + esc(p.name || 'El teu perfil') + '</h1></div></div>' +
    (demo ? '<div class="card accent"><span class="label" style="color:var(--brand)">Demostració</span><p class="small">Estàs veient les dades d’una corredora fictícia. El que canviïs aquí no afecta les teves dades.</p><button type="button" class="btn sm" data-act="demoExit">Sortir de la demostració</button></div>' : '') +
    cardSec(1, 'La cursa', '<span style="font-weight:600;font-size:17px">' + RACE_LABEL[p.race] + ' · ' + fmtDay(p.raceDate) + '</span><span class="muted small">' + (p.goal ? 'Objectiu ' + esc(fmtTime(P.goal)) : 'Sense temps objectiu') + ' · ' + S.plan.n + ' setmanes de pla</span>') +
    cardSec(2, 'Com corres', '<span style="font-weight:600;font-size:17px">' + LEVEL_LABEL[p.level] + '</span><span class="muted small">' + (p.baseKm != null ? p.baseKm + ' km per setmana · ' : '') + (p.weight ? fmtNum(p.weight) + ' kg' : '') + '</span>') +
    cardSec(3, 'Entrenaments', '<span style="font-weight:600;font-size:17px">' + p.days + ' dies per setmana</span><span class="muted small">Tirada llarga el ' + DIES_LL[p.longDay] + '</span>') +
    cardSec(4, 'Més detalls', '<span class="muted small">Cicle: ' + (p.cycle ? 'activat' : 'desactivat') + ' · Al·lèrgies: ' + ((p.allergies || []).length ? esc(p.allergies.join(', ').toLowerCase()) : 'cap') + '</span>') +
    '<div class="card"><span class="label">Aparença i accessibilitat</span>' +
      '<div class="row"><span style="flex:1;font-weight:600">Mida del text</span><div class="seg" style="width:170px"><button type="button" data-act="textSize" data-v="normal" aria-pressed="' + (UI.text !== 'gran') + '">Normal</button><button type="button" data-act="textSize" data-v="gran" aria-pressed="' + (UI.text === 'gran') + '">Gran</button></div></div>' +
      '<label class="row" style="min-height:44px"><span style="flex:1;font-weight:600">Colors per a daltonisme<span class="muted" style="display:block;font-size:13px;font-weight:400">Canvia verds i vermells per blaus i taronges</span></span>' + sw('ui-cb', UI.cb) + '</label>' +
      '<label class="row" style="min-height:44px"><span style="flex:1;font-weight:600">Amagar els números de menjar<span class="muted" style="display:block;font-size:13px;font-weight:400">Només orientacions, sense grams</span></span>' + sw('ui-nn', p.noNumbers) + '</label>' +
      '<button type="button" class="link" data-act="widgets">Widgets de la pantalla Avui ›</button></div>' +
    '<div style="display:flex;flex-direction:column;gap:10px"><span class="label">Entrevistes amb corredors</span>' + ivBox + '</div>' +
    '<a class="card tap" href="#aviat"><span class="label">Pròximament</span><span style="font-weight:600">Què arribarà a Kalyos</span></a>' +
    '<div style="display:flex;flex-direction:column;gap:10px"><span class="label">Les teves dades</span>' +
      (demo ? '' : '<button type="button" class="btn secondary sm" data-act="export">Descarregar les meves dades</button><button type="button" class="btn secondary sm" data-act="demoStart">Veure la demostració</button>') +
      '<button type="button" class="btn danger sm" data-act="wipe">' + (demo ? 'Sortir de la demostració' : (confirmDel ? 'Toca un altre cop per esborrar-ho tot' : 'Esborrar totes les dades')) + '</button>' +
      '<p class="hint">Totes les dades es guarden només en aquest mòbil. No s’envien enlloc.</p></div>' +
    '<div class="card"><span class="label">Sobre Kalyos</span><p class="small muted">Versió web de prova 4.1. Kalyos és una app de benestar, no un producte sanitari: no diagnostica ni tracta cap malaltia. Si tens dolor persistent, una lesió o una condició de salut, consulta un professional sanitari.</p></div></div>';
}

/* ── Benvinguda amb il·lustracions animades ── */
function artScore(){
  return '<svg viewBox="0 0 280 210" width="100%" height="100%" aria-hidden="true"><g class="spin-slow">' +
    '<circle cx="140" cy="105" r="80" fill="none" stroke="#1C1F25" stroke-width="12"/><circle cx="140" cy="105" r="62" fill="none" stroke="#1C1F25" stroke-width="12"/><circle cx="140" cy="105" r="44" fill="none" stroke="#1C1F25" stroke-width="12"/>' +
    '<circle class="draw d1" cx="140" cy="105" r="80" fill="none" stroke-width="12" stroke-linecap="round" stroke-dasharray="390 503" transform="rotate(-90 140 105)" style="stroke:var(--recovery)"/>' +
    '<circle class="draw d2" cx="140" cy="105" r="62" fill="none" stroke-width="12" stroke-linecap="round" stroke-dasharray="300 390" transform="rotate(-90 140 105)" style="stroke:var(--sleep)"/>' +
    '<circle class="draw d3" cx="140" cy="105" r="44" fill="none" stroke-width="12" stroke-linecap="round" stroke-dasharray="150 277" transform="rotate(-90 140 105)" style="stroke:var(--strain)"/></g>' +
    '<text x="140" y="119" text-anchor="middle" font-family="Barlow Condensed,Inter,sans-serif" font-weight="600" font-size="42" style="fill:var(--recovery)">78</text></svg>';
}

/* ═══ src/3-v4.1/3-accions-navegacio.js ═══ */
/* Kalyos · Versió 4.1 (disseny) · accions, navegació i arrencada. */
/* ── Accions noves ── */
function handleV41(act, a){
  switch (act){
    case 'closeSheet': closeSheet(); return true;
    case 'sources': {
      var keys = (a.getAttribute('data-keys') || '').split(',').filter(Boolean);
      openSheet('Fonts científiques', '<div style="display:flex;flex-direction:column;gap:14px">' + evBadge(a.getAttribute('data-ev') || 'alta') + keys.map(function(k){ var s = SRC[k]; return s ? '<div class="card" style="gap:6px"><b style="font-size:15px;line-height:21px">' + esc(s.t) + '</b><span class="muted xs">' + esc(s.c) + '</span><a class="link" href="' + s.u + '" target="_blank" rel="noopener" style="min-height:32px">Obrir l’article ›</a></div>' : ''; }).join('') + '<p class="muted xs">Estudis i consensos internacionals, sobretot de PubMed. No substitueixen un professional sanitari.</p></div>');
      return true;
    }
    case 'widgets': {
      openSheet('Widgets d’Avui', '<p class="muted small" style="margin-bottom:8px">Tria què vols veure a la pantalla Avui.</p><div class="rows">' + WIDGETS.map(function(wd){ return '<label style="min-height:48px"><span style="flex:1;font-weight:600">' + wd[1] + '</span><span class="switch"><input type="checkbox" data-wsw="' + wd[0] + '"' + (shown(wd[0]) ? ' checked' : '') + '><span></span></span></label>'; }).join('') + '</div>');
      return true;
    }
    case 'editSec': {
      var n = Number(a.getAttribute('data-v'));
      openSheet(['', 'La cursa', 'Com corres', 'Entrenaments', 'Més detalls'][n], '<div class="stepped" style="display:flex;flex-direction:column;gap:14px">' + profileForm(S.profile, false, true) + '<button type="button" class="btn" data-act="saveSec" data-v="' + n + '">Desar i recalcular el pla</button></div>');
      $$('.sheet .step').forEach(function(s){ s.classList.toggle('hidden', Number(s.getAttribute('data-step')) !== n); });
      return true;
    }
    case 'saveSec': {
      var r = readProfile(S.profile), sec = Number(a.getAttribute('data-v'));
      var errs = r.errors.filter(function(x){ return x.s === sec; });
      if (errs.length){ showErr(errs); return true; }
      if (r.p.cycle && r.p.cycleStart && (r.p.periods || []).indexOf(r.p.cycleStart) < 0) r.p.periods = (r.p.periods || []).concat([r.p.cycleStart]);
      S.profile = r.p; S.plan = buildPlan(r.p, today()); save(); weekView = null; closeSheet(); route(); buzz(15); toast('Desat. Pla recalculat: ' + S.plan.n + ' setmanes.');
      return true;
    }
    case 'textSize': UI.text = a.getAttribute('data-v'); uiSave(); route(); return true;
    case 'ckFace': {
      var q = CK[ckState.step]; ckState.d[q.k] = Number(a.getAttribute('data-v'));
      $$('.face').forEach(function(f){ f.setAttribute('aria-checked', f === a ? 'true' : 'false'); });
      setTimeout(function(){ ckState.step++; route(); }, reduced() ? 0 : 260); return true;
    }
    case 'ckNext': {
      if (CK[ckState.step].k === 'sleep'){ var hh = hoursBetween($('#ck-bed').value, $('#ck-wake').value); if (hh == null || hh < 2 || hh > 14){ toast('Revisa les hores: el son ha de durar entre 2 i 14 hores.', 'warn'); return true; } ckState.d.bed = $('#ck-bed').value; ckState.d.wake = $('#ck-wake').value; }
      ckState.step++; route(); return true;
    }
    case 'ckBack': ckState.step = Math.max(0, ckState.step - 1); route(); return true;
    case 'ckSave': {
      var dd = ckState.d, pain = Number(groupVal('ckpain') || 0);
      if ([dd.sleepQ, dd.fatigue, dd.soreness, dd.mood].some(function(v){ return !v; })){ toast('Respon totes les preguntes abans de desar.', 'warn'); return true; }
      L(today()).checkin = { sleepH: hoursBetween(dd.bed, dd.wake), bed: dd.bed, wake: dd.wake, sleepQ: dd.sleepQ, fatigue: dd.fatigue, soreness: dd.soreness, mood: dd.mood, pain: pain, painZone: pain ? groupVal('ckzone') : null };
      save(); ckState = null; buzz(20); go('avui'); toast('Check-in desat. Puntuació del dia: ' + readiness(L(today()).checkin) + '.'); return true;
    }
    case 'rpe': { var v = Number(a.getAttribute('data-v')); $('#l-rpe').value = v; $('#rpeOut').textContent = v + ' · ' + RPE_LABEL[v]; $$('.rpe button').forEach(function(b){ b.setAttribute('aria-checked', b === a ? 'true' : 'false'); }); return true; }
    case 'adjustSheet': {
      openSheet('Ajustar la sessió d’avui', '<p class="muted small">Si avui no et trobes bé, canviar la sessió a temps evita perdre’n moltes després.</p><div style="display:flex;flex-direction:column;gap:10px;margin-top:6px">' +
        '<button type="button" class="btn secondary" data-act="adjust" data-v="reduce">Fer-ne una sèrie o un bloc menys</button><button type="button" class="btn secondary" data-act="adjust" data-v="easy">Canviar-la per un rodatge suau</button><button type="button" class="btn secondary" data-act="adjust" data-v="rest">Descansar avui</button>' +
        (Lget(today()).adjust ? '<button type="button" class="btn" data-act="adjust" data-v="">Tornar a la sessió original</button>' : '') + '</div>');
      return true;
    }
    case 'selWeek': weekView = Number(a.getAttribute('data-v')); entView = 'setmana'; route(); return true;
    case 'entView': entView = a.getAttribute('data-v'); route(); return true;
    case 'calMove': calOffset += Number(a.getAttribute('data-v')); route(); return true;
    case 'prange': prange = a.getAttribute('data-v'); tipText = ''; route(); return true;
    case 'tip': { tipText = a.getAttribute('data-v'); var tl = $('#tipline'); if (tl){ tl.textContent = tipText; tl.classList.add('on'); } else toast(tipText, 'info'); return true; }
    case 'ask': { var e = KB.filter(function(x){ return x.id === a.getAttribute('data-id'); })[0]; askKB(e.q, e.id); return true; }
  }
  if (act === 'adjust') closeSheet(true);
  return false;
}

/* ── Navegació amb zoom des de la targeta, capçal que s'encongeix i més ── */
function route41(){
  closeSheet(true);
  var h = (location.hash || '').replace('#', '');
  var parts = h.split('/'), name = parts[0], arg = parts[1];
  if (!S || !S.profile){ if (NOPROFILE.indexOf(name) < 0) name = 'benvinguda'; }
  else if (name === 'registre' || name === 'benvinguda') name = 'avui';
  var R = { benvinguda: vBenvinguda, registre: vRegistre, avui: vAvui, entrenar: vEntrenar, menjar: vMenjar, progres: vProgres, perfil: vPerfil, ia: vIA, sessio: vSessio, checkin: vCheckin, cicle: vCicle, entrevista: vEntrevista, enquesta: vEnquesta, gracies: vGracies, aviat: vAviat }; if (typeof R42 !== 'undefined') Object.assign(R, R42);
  if (!R[name]) name = S && S.profile ? 'avui' : 'benvinguda';
  if (name !== 'checkin') ckState = null;
  var isMain = MAIN.indexOf(name) >= 0, wasMain = lastName == null || MAIN.indexOf(lastName) >= 0;
  var anim = name === lastName ? 'none' : (isMain && wasMain ? 'fade' : (isMain ? 'pop' : 'push'));
  if (anim === 'push' && ZO && Date.now() - ZO.t < 800) anim = 'zoom';
  if (name !== lastName) ivLog({ s: name + (arg ? '/' + arg : '') });
  lastName = name;
  if (isMain) prev = name;
  var html = R[name](arg);
  var v = $('#view'); v.className = isMain ? '' : 'noTabs'; v.setAttribute('data-anim', reduced() ? 'none' : anim);
  if (anim === 'zoom'){ v.style.setProperty('--ox', ZO.x + 'px'); v.style.setProperty('--oy', ZO.y + 'px'); }
  ZO = null;
  v.innerHTML = html;
  $('#tabs').classList.toggle('hidden', !isMain);
  var fab = $('#fab'); fab.classList.toggle('hidden', !isMain); fab.classList.remove('away');
  var ivOn = !!IV.active && ['entrevista', 'enquesta', 'gracies'].indexOf(name) < 0;
  $('#ivchip').classList.toggle('hidden', !ivOn); $('#app').classList.toggle('ivon', ivOn);
  var idx = -1;
  $$('#tabs a').forEach(function(a, i){ if (a.getAttribute('data-tab') === name){ a.setAttribute('aria-current', 'page'); idx = i; } else a.removeAttribute('aria-current'); });
  var ind = $('#tabs .tab-ind'); if (ind){ ind.style.opacity = idx < 0 ? 0 : 1; if (idx >= 0) ind.style.transform = 'translateX(' + (idx * 100) + '%)'; }
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ $$('circle.v[data-d]').forEach(function(c){ c.setAttribute('stroke-dasharray', c.getAttribute('data-d')); }); }); });
  countUps(anim !== 'none' && !reduced());
  if (name === 'ia'){ var sc = $('#chat'); if (sc) sc.scrollTop = sc.scrollHeight; }
  if (name === 'benvinguda') onbInit();
  // capçal compacte en baixar i botó flotant que s'amaga
  var scr = $('#view .scroll'), h1 = scr ? $('h1', scr) : null;
  if (isMain && scr && h1){
    var mb = document.createElement('div'); mb.className = 'minibar'; mb.setAttribute('aria-hidden', 'true'); mb.textContent = h1.textContent; v.appendChild(mb);
    var lastY = 0;
    scr.addEventListener('scroll', function(){ var y = scr.scrollTop; mb.classList.toggle('on', y > 70); fab.classList.toggle('away', y > lastY + 4 && y > 120); if (y < lastY - 4) fab.classList.remove('away'); lastY = y; }, { passive: true });
  }
}

/* ── Pantalla de càrrega, indicador de pestanya, lliscar enrere, sense connexió ── */
function v41Init(){
  applyUI();
  var tabs = $('#tabs'); if (tabs && !$('.tab-ind', tabs)){ var ind = document.createElement('span'); ind.className = 'tab-ind'; ind.setAttribute('aria-hidden', 'true'); tabs.insertBefore(ind, tabs.firstChild); }
  var seen = false; try { seen = sessionStorage.getItem('kalyos-splash') === '1'; sessionStorage.setItem('kalyos-splash', '1'); } catch (e) {}
  if (!seen && !reduced()){
    var sp = document.createElement('div'); sp.className = 'splash'; sp.setAttribute('aria-hidden', 'true');
    sp.innerHTML = '<svg width="96" height="96" viewBox="0 0 64 64"><rect class="s-bar" x="12" y="12" width="9" height="40" fill="#F2F4F7"/><polygon class="s-leg" points="27,32 35,32 53,52 41,52" fill="#F2F4F7"/><polygon class="s-arm" points="27,32 41,12 53,12 35,32" fill="#5A7DF0"/></svg><span>Kalyos</span>';
    $('#app').appendChild(sp); setTimeout(function(){ sp.classList.add('off'); }, 1100); setTimeout(function(){ sp.remove(); }, 1500);
  }
  document.addEventListener('click', function(e){
    var c = e.target.closest('a.card, a.day, a.sday, a.mc, a[href^="#sessio"]');
    if (c){ var r = c.getBoundingClientRect(), ar = $('#app').getBoundingClientRect(); ZO = { x: r.left + r.width / 2 - ar.left, y: r.top + r.height / 2 - ar.top, t: Date.now() }; }
    var tb = e.target.closest('#tabs a'); if (tb && !reduced()){ tb.classList.remove('pop'); void tb.offsetWidth; tb.classList.add('pop'); }
  }, true);
  document.addEventListener('change', function(e){
    var id = e.target.id, ws = e.target.getAttribute && e.target.getAttribute('data-wsw');
    if (ws){ if (e.target.checked) UI.hidden = UI.hidden.filter(function(x){ return x !== ws; }); else if (UI.hidden.indexOf(ws) < 0) UI.hidden.push(ws); uiSave(); if (lastName === 'avui') { var sc = $('#view .scroll'), y = sc ? sc.scrollTop : 0; var sheet = $('.sheet-wrap'); var keep = sheet; if (keep) keep.remove(); route(); if (keep) $('#app').appendChild(keep); } }
    if (id === 'ui-cb'){ UI.cb = e.target.checked; uiSave(); }
    if (id === 'ui-nn'){ S.profile.noNumbers = e.target.checked; save(); }
    if (id === 'ck-bed' || id === 'ck-wake'){ var hh = hoursBetween($('#ck-bed').value, $('#ck-wake').value); $('#ck-h').textContent = hh == null ? '–' : fmtNum(hh); }
  });
  document.addEventListener('input', function(e){ if (e.target.id === 'ck-bed' || e.target.id === 'ck-wake'){ var hh = hoursBetween($('#ck-bed').value, $('#ck-wake').value); $('#ck-h').textContent = hh == null ? '–' : fmtNum(hh); } });
  document.addEventListener('click', function(e){ var ch = e.target.closest('[data-group="ckpain"] .chip'); if (ch){ var z = $('#ckZone'); if (z) z.classList.toggle('hidden', ch.getAttribute('data-val') === '0'); } });
  // lliscar des de la vora esquerra per tornar enrere
  var sx = null, sy = 0, dx = 0, view = $('#view');
  view.addEventListener('touchstart', function(e){ if (!view.classList.contains('noTabs')) return; var x = e.touches[0].clientX - $('#app').getBoundingClientRect().left; if (x > 28) return; sx = e.touches[0].clientX; sy = e.touches[0].clientY; dx = 0; }, { passive: true });
  view.addEventListener('touchmove', function(e){ if (sx == null) return; dx = e.touches[0].clientX - sx; if (Math.abs(e.touches[0].clientY - sy) > 60){ sx = null; view.style.transform = ''; return; } if (dx > 0){ view.style.transition = 'none'; view.style.transform = 'translateX(' + dx + 'px)'; } }, { passive: true });
  view.addEventListener('touchend', function(){ if (sx == null) return; view.style.transition = 'transform .22s ease'; view.style.transform = ''; var back = $('.top a.link'); if (dx > 90 && back) location.hash = back.getAttribute('href'); sx = null; setTimeout(function(){ view.style.transition = ''; }, 240); });
  // sense connexió
  var off = document.createElement('div'); off.className = 'offline hidden'; off.setAttribute('role', 'status'); off.textContent = 'Sense connexió. Kalyos funciona igual i les dades es guarden al mòbil.'; $('#app').appendChild(off);
  var upd = function(){ off.classList.toggle('hidden', navigator.onLine !== false); };
  window.addEventListener('online', function(){ upd(); toast('Tornes a tenir connexió.', 'info'); }); window.addEventListener('offline', upd); upd();
}

/* ═══ src/4-v4.2/1-pla-widgets.js ═══ */
/* Kalyos · Versió 4.2 · ritmes ajustats, sessió del dia, força, propostes, avisos i widgets. */
/* ════════════ Versió 4.2 · les 150 respostes ════════════ */

SRC.ioc = { t: 'IOC consensus statement: dietary supplements and the high-performance athlete.', c: 'Maughan RJ, Burke LM, Dvorak J, et al. Br J Sports Med. 2018;52(7):439-55.', u: 'https://pubmed.ncbi.nlm.nih.gov/29540367/' };
SRC.wloss = { t: 'Effect of two different weight-loss rates on body composition and strength and power-related performance in elite athletes.', c: 'Garthe I, Raastad T, Refsnes PE, Koivisto A, Sundgot-Borgen J. Int J Sport Nutr Exerc Metab. 2011;21(2):97-104.', u: 'https://journals.humankinetics.com/view/journals/ijsnem/21/2/article-p97.xml' };
var REVIEWED = '20 de novembre de 2026';

/* ── Icones per tipus de sessió ── */
var ICON = {
  quality: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
  long: '<path d="M4 19c4 0 4-6 8-6s4 6 8 6"/><circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/>',
  easy: '<path d="M3 15c3-3 6-3 9 0s6 3 9 0"/><path d="M3 9c3-3 6-3 9 0s6 3 9 0"/>',
  race: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  rest: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  strength: '<path d="M6 7v10M18 7v10M3 9v6M21 9v6M6 12h12"/>',
  cross: '<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l4-8h5l3 8M10 9l2 8"/>'
};
function sIcon(type, size, col){ return '<svg class="sicon" width="' + (size || 20) + '" height="' + (size || 20) + '" viewBox="0 0 24 24" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="stroke:' + (col || 'var(--brand)') + '">' + (ICON[type] || ICON.easy) + '</svg>'; }
function sType(s){ return !s ? 'rest' : (s.cross ? 'cross' : s.type); }
var REASON = { quality: 'Millora la velocitat', long: 'Construeix resistència', easy: 'Base aeròbica amb poc desgast', race: 'El dia que has preparat', cross: 'Treball aeròbic sense impacte' };

/* ── Vibració segons l'acció ── */
function buzzOk(){ buzz([15, 40, 25]); } function buzzWarn(){ buzz([40, 60, 40]); }

/* ── Ritmes amb l'ajust acceptat de l'usuari ── */
function paces(p){
  var lvl = Math.max(0, LEVELS.indexOf(p.level));
  var D = DIST[p.race], g = parseTime(p.goal) || DEFAULT_GOAL[p.race][lvl];
  if (p.testTime && p.testDist){ g = p.testTime * Math.pow(D / p.testDist, 1.06); }
  var pace = function(d){ return g * Math.pow(d / D, 1.06) / d; };
  var adj = Number(p.paceAdj) || 0;
  var p5 = pace(5) - adj, p10 = pace(10) - adj, pH = pace(21.0975) - adj, pM = pace(42.195) - adj;
  return { goal: g - adj * D, rp: g / D - adj, int: p5, thr: (p10 + pH) / 2, mp: pM, easyLo: pM + 40, easyHi: pM + 80, easy: pM + 60, estimated: !parseTime(p.goal) && !p.testTime };
}

/* ── Sessió del dia amb vacances, malaltia, creuat, recuperació post-cursa ── */
function sessionFor(date){
  var p = S.profile, P = S.plan.paces;
  if (p.vacation && date >= p.vacation.from && date <= p.vacation.to) return { type: 'rest', title: 'Vacances', km: 0, min: 0, blocks: [], why: 'Pla en pausa. Moure’t una mica és bo, però sense pla ni culpa.', src: ['polar'], ev: 'moderada', paused: true };
  if (p.illness){
    var di = daysBetween(p.illness, date);
    if (di >= 0 && di < 3) return { type: 'rest', title: 'Recuperació de la malaltia', km: 0, min: 0, blocks: [], why: 'Després d’estar malalt, primer descans. Torna a córrer quan no tinguis febre ni malestar general.', src: ['sleep'], ev: 'baixa', ill: true };
  }
  if (date > p.raceDate && daysBetween(p.raceDate, date) <= 7){
    var k = daysBetween(p.raceDate, date);
    if (k === 2 || k === 4 || k === 7){ var e = easyRun(Math.max(3, Math.round(DIST[p.race] > 20 ? 6 : 5)), P, false); e.title = 'Rodatge de recuperació'; e.why = 'La setmana després de la cursa és per recuperar: poc volum i molt suau.'; e.src = ['taper']; return e; }
    return { type: 'rest', title: 'Recuperació post-cursa', km: 0, min: 0, blocks: [], why: 'Descans actiu: caminar i dormir bé.', src: ['taper'], ev: 'moderada' };
  }
  var w = weekOf(date); if (!w) return null;
  var s = w.days[dow(date)], lg = Lget(date), adj = lg.adjust;
  if (!s) return { type: 'rest', title: 'Descans', km: 0, min: 0, blocks: [], why: 'El descans és quan el cos s’adapta a l’entrenament. Pots caminar o fer mobilitat suau.', src: ['polar'], ev: 'moderada' };
  s = JSON.parse(JSON.stringify(s));
  if (p.illness){ var dj = daysBetween(p.illness, date); if (dj >= 3 && dj < 7 && s.type !== 'easy'){ var es = easyRun(Math.max(3, Math.round(s.km * 0.6)), P, false); es.title = 'Rodatge suau (tornada progressiva)'; es.adjusted = true; es.why = 'Tornes després d’estar malalt: uns dies només suau abans de recuperar la intensitat.'; return es; } }
  if (adj === 'rest') return { type: 'rest', title: 'Descans (ajustat)', km: 0, min: 0, blocks: [], adjusted: true, why: 'Avui toca descansar. Si el dolor dura més de 3 dies o empitjora, consulta un fisioterapeuta o un metge.', src: ['strength'], ev: 'moderada' };
  if (adj === 'easy' && s.type !== 'easy'){ var e2 = easyRun(Math.max(3, Math.round(s.km * 0.6)), P, false); e2.title = 'Rodatge suau (ajustat)'; e2.adjusted = true; e2.why = 'Avui no estaves en plena forma, així que hem canviat la sessió per un rodatge suau.'; return e2; }
  if (adj === 'cross'){ var mm = Math.round((s.min || 40) * 1.2); return { type: 'easy', cross: true, title: 'Bici o natació suau', km: 0, min: mm, zone: 'Z2', blocks: [{ n: 'Bici o natació', d: mm + ' min', z: 'Z2', pace: 'Has de poder parlar' }], why: 'Substituir un rodatge suau per un esport sense impacte manté el treball aeròbic i descansa les cames.', src: ['polar'], ev: 'baixa', adjusted: true }; }
  if (adj === 'reduce'){ s.adjusted = true; s.note = 'Fes una sèrie o un bloc menys del previst.'; s.km = Math.max(3, Math.round(s.km * 0.85)); }
  return s;
}

/* ── Força en 3 nivells ── */
var STRENGTH_LV = [
  [['Esquat', '3 × 10'], ['Pont de glutis', '3 × 12'], ['Elevacions de bessons', '3 × 15'], ['Estocades enrere', '2 × 8 per cama'], ['Planxa frontal', '3 × 30 s']],
  [['Esquat búlgar', '3 × 8 per cama'], ['Pont de glutis amb una cama', '3 × 10 per cama'], ['Bessons amb una cama', '3 × 12 per cama'], ['Pujades a banc', '3 × 8 per cama'], ['Planxa lateral', '3 × 30 s per costat']],
  [['Esquat amb pes', '4 × 6'], ['Pes mort romanès', '3 × 8'], ['Bessons amb pes', '3 × 10 per cama'], ['Salts a la caixa', '3 × 5'], ['Planxa amb elevació de cama', '3 × 40 s']]
];
function strengthLevel(date){ var w = weekOf(date); return !w ? 0 : (w.i < 4 ? 0 : (w.i < 8 ? 1 : 2)); }

/* ── Recuperació amb estrès ── */
function recScore(c){
  if (!c || c.fatigue == null) return null;
  var parts = [(5 - c.fatigue) / 4, (5 - c.soreness) / 4, (c.mood - 1) / 4, (c.sleepQ - 1) / 4];
  if (c.stress) parts.push((5 - c.stress) / 4);
  var v = parts.reduce(function(a, b){ return a + b; }, 0) / parts.length * 100 - (c.pain || 0) * 12;
  return Math.round(clamp(v, 0, 100));
}

/* ── Constància amb un comodí ── */
function streakWeeks(){
  var cur = weekOf(today()); if (!cur) return 0;
  var n = 0, joker = 1;
  for (var i = cur.i - 1; i >= 0; i--){ var st = weekStats(S.plan.weeks[i]); if (st.planned && st.done >= Math.ceil(st.planned * 0.75)) n++; else if (joker){ joker--; } else break; }
  return n;
}

/* ── Propostes del pla segons l'esforç registrat ── */
var EXP_RPE = { easy: 3, long: 5, quality: 7 };
function proposal(){
  var t = today(), p = S.profile, wk = monday(t), rs = [];
  for (var i = 1; i <= 14 && rs.length < 3; i++){ var d = addDays(t, -i), l = Lget(d).done, s = sessionFor(d); if (l && s && EXP_RPE[s.type]) rs.push(l.rpe - EXP_RPE[s.type]); }
  if (rs.length < 3 || (p.propDone || {})[wk]) return null;
  var m = avg(rs);
  if (m <= -2) return { kind: 'faster', t: 'Les últimes sessions t’han costat poc', d: 'Et proposem accelerar els ritmes 3 s/km. Si no et convenç, ho deixem com està.' };
  if (m >= 2) return { kind: 'lighter', t: 'Les últimes sessions t’han costat molt', d: 'Et proposem rebaixar un 15 % el volum de la setmana que ve perquè el cos assimili el treball.' };
  return null;
}

/* ── Notificacions dins l'app ── */
function notifications(){
  var t = today(), p = S.profile, n = [], c = Lget(t).checkin, h = new Date().getHours();
  var rt = hmin(p.reminderTime || '08:00');
  if (!c && (h * 60 + new Date().getMinutes()) >= rt) n.push({ ic: 'rest', t: 'Fes el check-in del matí', d: 'Tens 20 segons? Així ajustem la sessió d’avui.', href: '#checkin' });
  if (summaryReady()) n.push({ ic: 'long', t: 'El teu resum setmanal ja és aquí', d: 'Mira com ha anat la setmana.', href: '#resum' });
  var pr = proposal(); if (pr) n.push({ ic: 'quality', t: 'Proposta del pla', d: pr.t, href: '#avui' });
  var dl = daysBetween(t, p.raceDate); if (dl >= 0 && dl <= 14) n.push({ ic: 'race', t: 'El teu pla de cursa està llest', d: 'Falten ' + dl + ' dies.', href: '#cursa' });
  var ch = challenge(); if (ch.done >= ch.goal) n.push({ ic: 'strength', t: 'Repte del mes aconseguit!', d: ch.t, href: '#progres' });
  return n;
}
function summaryReady(){ var d = new Date(), wd = (d.getDay() + 6) % 7; return (wd === 6 && d.getHours() >= 18) || wd === 0; }

/* ── Repte del mes ── */
function challenge(){
  var t = today(), d = parseD(t), mo = d.getMonth(), start = isoOf(new Date(d.getFullYear(), mo, 1));
  var list = [{ t: 'Fes 12 sessions aquest mes', k: 'ses', goal: 12 }, { t: 'Fes el check-in 20 dies aquest mes', k: 'ck', goal: 20 }, { t: 'Registra 30 àpats equilibrats aquest mes', k: 'meal', goal: 30 }];
  var c = list[mo % 3], v = 0;
  for (var x = start; x <= t; x = addDays(x, 1)){ var l = Lget(x); if (c.k === 'ses' && l.done) v++; if (c.k === 'ck' && l.checkin) v++; if (c.k === 'meal' && l.meals) v += MEALS.filter(function(m){ var e = mealEval(l.meals[m[0]]); return e && e[0] === 'Plat complet!'; }).length; }
  return { t: c.t, goal: c.goal, done: Math.min(v, c.goal) };
}

/* ── Missatge proactiu (màxim un al dia) ── */
function proactive(){
  var t = today(), p = S.profile, sl = [];
  for (var i = 0; i < 3; i++){ var c = Lget(addDays(t, -i)).checkin; if (c && c.sleepH != null) sl.push(c.sleepH); }
  if (sl.length === 3 && sl.every(function(x){ return x < 6.5; })) return { t: 'Fa tres nits que dorms menys de 6 h i mitja.', q: 'sleep', a: 'Què diu la ciència del son?' };
  var s = sessionFor(t);
  if (s && s.type === 'long' && s.min >= 75) return { t: 'Avui tens una tirada de ' + fmtMin(s.min) + '.', q: 'dur', a: 'Què menjo durant la tirada?' };
  if (s && s.type === 'quality') return { t: 'Avui hi ha sèries: el que menges abans hi compta.', q: 'pre', a: 'Cal menjar hidrats abans?' };
  var dl = daysBetween(t, p.raceDate); if (dl > 0 && dl <= 10) return { t: 'Falten ' + dl + ' dies per a la cursa.', q: 'taper', a: 'Com descanso abans de la cursa?' };
  return null;
}

/* ── Missatge segons l'estat ── */
function stateLine(c){
  var t = today(), rs = []; for (var i = 1; i <= 7; i++){ var r = recScore(Lget(addDays(t, -i)).checkin); if (r != null) rs.push(r); }
  var r0 = recScore(c), m = avg(rs); if (r0 == null || m == null) return '';
  if (r0 >= m + 10) return 'Millor que la teva mitjana de la setmana. Bona feina.';
  if (r0 <= m - 15) return 'Avui toca escoltar el cos. Demà serà un altre dia.';
  return '';
}

/* ── Widgets nous ── */
function wTrend(t){
  var vals = []; for (var i = 13; i >= 0; i--) vals.push(recScore(Lget(addDays(t, -i)).checkin));
  var a = avg(vals.slice(0, 7)), b = avg(vals.slice(7)), pts = vals.map(function(v, i){ return v == null ? null : [i / 13 * 100, 40 - v / 100 * 36]; }).filter(Boolean);
  var diff = a != null && b != null ? Math.round(b - a) : null;
  return '<a class="wgt small" data-wid="tendencia" href="#puntuacio"><span class="label">Tendència</span><svg viewBox="0 0 100 44" preserveAspectRatio="none" style="width:100%;height:44px" aria-hidden="true">' + (pts.length > 1 ? '<polyline points="' + pts.map(function(q){ return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' ') + '" fill="none" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke" style="stroke:var(--recovery)"/>' : '') + '</svg>' +
    '<span class="xs">' + (diff == null ? '<span class="muted">Falten dades</span>' : (diff >= 0 ? '<span style="color:var(--up)">↑ ' + diff + '</span> respecte a la setmana anterior' : '<span style="color:var(--down)">↓ ' + Math.abs(diff) + '</span> respecte a la setmana anterior')) + '</span></a>';
}
function wNext(t){
  for (var i = 1; i <= 10; i++){ var d = addDays(t, i), s = sessionFor(d); if (s && s.type !== 'rest') return '<a class="wgt small" data-wid="proper" href="#sessio/' + d + '"><span class="label">Pròxim entrenament</span><div class="row" style="gap:8px">' + sIcon(sType(s), 22) + '<span class="xs muted">' + (i === 1 ? 'Demà' : fmtShort(d)) + '</span></div><span style="font-weight:600;font-size:15px;line-height:20px">' + esc(s.title) + '</span><span class="muted xs">' + (s.km ? s.km + ' km · ' : '') + fmtMin(s.min) + '</span></a>'; }
  return '';
}
WIDGETS = [['setmana', 'Tira de la setmana'], ['km', 'Km de la setmana'], ['son7', 'Son dels últims 7 dies'], ['ratxa', 'Constància'], ['tendencia', 'Tendència de la recuperació'], ['proper', 'Pròxim entrenament'], ['consell', 'Consell del dia'], ['menjar', 'Menjar'], ['cicle', 'Cicle'], ['aviat', 'Pròximament']];

/* ═══ src/4-v4.2/2-avui-checkin.js ═══ */
/* Kalyos · Versió 4.2 · Avui, puntuació, check-in i detall de la sessió. */
/* ── Avui (amb dia anterior i següent, campana, propostes i guia) ── */
var avuiOff = 0;
var GUIDE = ['Toca la puntuació per veure per què és la que és.', 'Toca el botó blau de baix a la dreta per registrar ràpid o preguntar a Kalyos.', 'A la part de baix pots amagar els widgets que no facin servir.'];
function vAvui(){
  var T = today(), t = addDays(T, avuiOff), p = S.profile, w = weekOf(t), s = sessionFor(t), lg = Lget(t), c = lg.checkin;
  var y = Lget(addDays(t, -1)).checkin;
  if (!w && t > p.raceDate && daysBetween(p.raceDate, t) > 7) return '<div class="scroll" style="align-items:center;text-align:center">' + medalBig() + '<h1>Cursa feta!</h1><p class="muted">' + (p.raceResult ? 'Temps: ' + esc(p.raceResult) + '. ' : '') + 'És hora de triar el pròxim objectiu.</p><a class="btn" href="#cursa">Veure el resultat i el pròxim objectiu</a><a class="btn secondary" href="#perfil">Nou objectiu</a></div>';
  var left = daysBetween(T, p.raceDate);
  var pill = mode() === 'demo' && !IV.active ? '<button type="button" class="pill" data-act="demoExit">Demostració · Sortir</button>' : '';
  var title = !s ? 'El pla comença dilluns' : (s.type === 'rest' ? (avuiOff ? 'Descans' : 'Avui, descans') : (s.type === 'race' ? 'Cursa!' : esc(s.title.replace(/ ·.*/, ''))));
  var dayLab = avuiOff === 0 ? greeting() + (p.name ? ', ' + esc(p.name) : '') + ' · ' + fmtShort(t) : (avuiOff === -1 ? 'Ahir · ' : (avuiOff === 1 ? 'Demà · ' : '')) + fmtLong(t);
  var prog = w ? '<div class="planprog"><div class="row xs muted" style="justify-content:space-between"><span>Setmana ' + (w.i + 1) + ' de ' + S.plan.n + ' · ' + esc(w.phase) + '</span><span class="cd">Falten ' + Math.max(0, left) + ' dies</span></div><div class="progress"><i style="width:' + ((w.i + (dow(t) + 1) / 7) / S.plan.n * 100).toFixed(1) + '%"></i></div></div>' : '';
  var rd = readiness(c), nn = notifications().length;
  var h = '<div class="scroll" id="avuiScroll">' +
    '<div class="row" style="align-items:flex-start;justify-content:space-between"><div style="display:flex;flex-direction:column;gap:4px;min-width:0">' + pill +
      '<span class="muted small">' + dayLab + '</span><h1>' + (avuiOff === 0 && s && s.type !== 'rest' && s.type !== 'race' ? 'Avui: ' + title.toLowerCase() : title) + '</h1></div>' +
      '<div class="row" style="gap:8px;flex:none"><button type="button" class="icon-btn bell" data-act="bell" aria-label="Notificacions' + (nn ? ', ' + nn + ' noves' : '') + '"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>' + (nn ? '<i class="dotn">' + nn + '</i>' : '') + '</button>' +
      '<a href="#perfil" class="avatar" aria-label="Perfil" style="--ring:' + (rd == null ? 'var(--border-strong)' : scoreColor(rd)) + '"><span>' + esc((p.name || 'K').charAt(0).toUpperCase()) + '</span></a></div></div>' +
    '<div class="daynav"><button type="button" class="link" data-act="dayOff" data-v="-1"><span aria-hidden="true">‹ </span>' + (avuiOff === 0 ? 'Ahir' : 'Anterior') + '</button>' + (avuiOff !== 0 ? '<button type="button" class="link" data-act="dayOff" data-v="0">Tornar a avui</button>' : '') + '<button type="button" class="link" data-act="dayOff" data-v="1">' + (avuiOff === 0 ? 'Demà' : 'Següent') + '<span aria-hidden="true"> ›</span></button></div>' +
    prog;
  if (avuiOff === 0 && p.illness && daysBetween(p.illness, t) < 7) h += '<div class="card warn"><span class="label" style="color:var(--ev-mod)">Mode malaltia</span><p class="small">Uns dies de descans i després només suau. Quan et trobis bé del tot, torna al pla normal.</p><button type="button" class="btn sm secondary" data-act="illEnd">Ja estic bé</button></div>';
  if (avuiOff === 0 && p.vacation && t >= p.vacation.from && t <= p.vacation.to) h += '<div class="card"><span class="label">Pla en pausa</span><p class="small">Fins al ' + fmtDay(p.vacation.to) + '. Gaudeix de les vacances.</p><button type="button" class="btn sm secondary" data-act="vacEnd">Reprendre el pla ara</button></div>';
  if (avuiOff === 0 && (UI.guide || 0) < GUIDE.length && Object.keys(S.logs || {}).length < 40) h += '<div class="card guide"><span class="label" style="color:var(--brand)">Consell ' + ((UI.guide || 0) + 1) + ' de ' + GUIDE.length + '</span><p class="small">' + GUIDE[UI.guide || 0] + '</p><button type="button" class="link" data-act="guideNext">Entesos ›</button></div>';
  h += (avuiOff === 0 ? hero(c, s, t).replace('href="#checkin"', c ? 'href="#puntuacio"' : 'href="#checkin"') : (c ? hero(c, s, t).replace('href="#checkin"', 'href="#puntuacio"') : ''));
  if (c){ var sln = stateLine(c); if (sln && avuiOff === 0) h += '<p class="small state-line">' + esc(sln) + '</p>'; h += statBars(c, y, t); }
  if (avuiOff === 0){
    var adv = advice(t, s, c, lg); if (adv) h += adv;
    var pr = proposal(); if (pr) h += '<div class="card accent"><span class="label" style="color:var(--brand)">Proposta del pla</span><h3>' + esc(pr.t) + '</h3><p class="small muted">' + esc(pr.d) + '</p><div class="grid2"><button type="button" class="btn sm" data-act="propYes" data-v="' + pr.kind + '">D’acord</button><button type="button" class="btn sm secondary" data-act="propNo">Ara no</button></div></div>';
    var pa = proactive(); if (pa && UI.proDay !== t) h += '<div class="card pro"><div class="row" style="gap:8px">' + logo(22) + '<span class="label">Kalyos</span><button type="button" class="icon-btn" style="margin-left:auto;width:32px;height:32px" data-act="proClose" aria-label="Tancar"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><p class="small">' + esc(pa.t) + '</p><button type="button" class="link" data-act="ask" data-id="' + pa.q + '">' + esc(pa.a) + ' ›</button></div>';
    var sl3 = []; for (var i = 0; i < 3; i++){ var cc = Lget(addDays(t, -i)).checkin; if (cc && cc.sleepH != null) sl3.push(cc.sleepH); }
    var dl = daysBetween(t, p.raceDate);
    if (dl >= 0 && dl <= 14) h += '<a class="card tap racecard" href="#cursa"><div class="row" style="gap:10px">' + sIcon('race', 24, 'var(--cycle)') + '<span class="label" style="color:var(--cycle)">Pla de cursa</span></div><h3>Falten ' + dl + ' dies</h3><span class="muted small">Llista de comprovació, ritme per km, gels i esmorzar.</span></a>';
    if (summaryReady()) h += '<a class="card tap" href="#resum"><span class="label">Resum setmanal</span><h3>Mira com ha anat la setmana</h3></a>';
    if (lowEnergy()) h += '<div class="card warn"><span class="label" style="color:var(--ev-mod)">Una observació</span><p class="small">Aquests dies has registrat pocs àpats per a l’entrenament que fas. Si és un descuit, cap problema. Si menges poc, recorda que entrenar amb poca energia afecta la salut i el rendiment. Un dietista-nutricionista et pot ajudar.</p></div>';
    if (sl3.length === 3 && sl3.every(function(x){ return x < 6.5; })) h += '<div class="card warn"><span class="label" style="color:var(--ev-mod)">Son</span><p class="small">Tres nits seguides per sota de 6 h i mitja. Si pots, avui avança l’hora d’anar a dormir.</p></div>';
    if (w && w.i === 0 && !p.testTime) h += '<div class="card"><span class="label">Opcional</span><p class="small">Fes un test de 5 km (o corre 30 minuts) i afinarem els teus ritmes.</p><button type="button" class="link" data-act="testSheet">Introduir el resultat del test ›</button></div>';
  }
  if (s && w){
    var done = lg.done, st = sType(s);
    h += '<a class="card tap plan" href="' + (s.type === 'rest' ? '#entrenar' : '#sessio/' + t) + '">' +
      '<div class="row" style="justify-content:space-between"><span class="row" style="gap:8px">' + sIcon(st, 20) + '<span class="label">' + (avuiOff === 0 ? 'El pla d’avui' : 'El pla') + '</span></span>' + (s.zone && s.type !== 'rest' ? zoneTag(s.zone) : '') + '</div>' +
      '<h2 class="stitle">' + esc(s.title) + '</h2>' +
      (s.type !== 'rest' ? '<div class="row small muted" style="gap:14px"><span>' + (s.km ? s.km + ' km' : '') + '</span><span>' + fmtMin(s.min) + '</span>' + (s.strength ? '<span>+ força 20 min</span>' : '') + (w.rec ? '<span>descàrrega</span>' : '') + '</div>' + intensityChart(s, 48) : '<p class="muted small">' + esc(s.why) + '</p>') +
      (s.note ? '<p class="small" style="color:var(--ev-mod)">' + esc(s.note) + '</p>' : '') +
      (done ? '<span class="ok small">✓ Feta · ' + fmtNum(done.km || 0) + ' km · ' + done.min + ' min · esforç ' + done.rpe + '/10</span>' : (s.type !== 'rest' && t <= T ? '<span class="btn sm">' + (t === T ? 'Començar' : 'Registrar') + '</span>' : '')) +
    '</a>';
  }
  var grid = '';
  if (w && shown('setmana')) grid += wWeekStrip(t).replace('<div class="wgt wide"', '<div class="wgt wide"');
  if (w && shown('km')) grid += wKm(t).replace('<div class="wgt small" data-wid="km">', '<a class="wgt small" data-wid="km" href="#entrenar">').replace(/<\/div>$/, '</a>');
  if (shown('son7')) grid += wSleep7(t).replace('<div class="wgt small" data-wid="son7">', '<a class="wgt small" data-wid="son7" href="#puntuacio">').replace(/<\/div>$/, '</a>');
  if (w && shown('ratxa')) grid += wStreak().replace('<div class="wgt small" data-wid="ratxa">', '<a class="wgt small" data-wid="ratxa" href="#progres">').replace(/<\/div>$/, '</a>');
  if (shown('tendencia')) grid += wTrend(t);
  if (shown('proper')) grid += wNext(t);
  if (shown('consell')) grid += wTip();
  if (grid) h += '<div class="wgrid">' + grid + '</div>';
  if (shown('menjar') && avuiOff === 0){
    var dt = dayType(t), di = DAY_INFO[dt];
    h += '<a href="#menjar" class="card tap row" style="flex-direction:row;align-items:center;gap:14px">' + plateSvg(dt, 76) + '<div style="flex:1;display:flex;flex-direction:column;gap:4px;min-width:0"><span class="label">Menjar · ' + esc(di.label) + '</span><span style="font-size:16px;line-height:22px;font-weight:600">' + (s && s.type !== 'rest' ? 'Abans: ' + esc(food('pre')) + ', 2–3 h abans' : 'Àpats normals, sense compensar') + '</span>' + evBadge('alta') + '</div></a>';
  }
  var ci = cycleInfo(t);
  if (ci && shown('cicle') && avuiOff === 0){
    h += '<div class="card"><div class="row" style="justify-content:space-between;align-items:center"><a class="label" href="#cicle" style="color:var(--cycle);text-decoration:none">Cicle · dia ' + ci.day + ' ›</a><button type="button" class="link xs" style="min-height:28px" data-act="hideCycle">Amagar d’Avui</button></div>' +
      '<span style="font-size:15px;line-height:22px">Com et trobes avui? El pla s’adapta als teus símptomes, no a la fase.</span>' + chipGroup('sym', ['Bé', 'Cansament', 'Dolor', 'Mal son', 'Rampes'], lg.symptoms || [], true) + '</div>';
  }
  if (avuiOff === 0 && shown('aviat')) h += '<a href="#aviat" class="card tap"><span class="label">Pròximament</span><span style="font-weight:600">Rellotge, comunitat, dietista… Vota què vols primer</span></a>';
  h += '<button type="button" class="link" style="align-self:center" data-act="widgets">Personalitzar aquesta pantalla</button></div>';
  return h;
}
function lowEnergy(){
  var t = today(), low = 0, any = 0, trained = 0;
  for (var i = 1; i <= 5; i++){ var l = Lget(addDays(t, -i)), n = l.meals ? Object.keys(l.meals).length : 0; if (n) any++; if (l.done) trained++; if (n && n <= 2 && l.done) low++; }
  return any >= 3 && trained >= 3 && low >= 3;
}
function medalBig(){ return '<svg width="120" height="140" viewBox="0 0 44 52" aria-hidden="true" class="medal-big"><path d="M14 2l6 14M30 2l-6 14" stroke-width="4" stroke-linecap="round" style="stroke:var(--brand)"/><circle cx="22" cy="32" r="16" style="fill:var(--carbs);stroke:#C9A85E" stroke-width="2"/><path d="M15 32.5l5 5 9-10" fill="none" stroke="#5A4A2A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }

/* ── Detall de la puntuació ── */
function vPuntuacio(){
  var t = today(), c = Lget(t).checkin;
  if (!c) return topbar('Puntuació del dia', 'avui') + '<div class="scroll"><p class="muted">Encara no has fet el check-in d’avui.</p><a class="btn" href="#checkin">Fer el check-in</a></div>';
  var rd = readiness(c), sl = sleepScore(c), rc = recScore(c);
  var f = [['Hores de son', fmtNum(c.sleepH) + ' h', c.sleepH >= 7 ? 'up' : 'down'], ['Qualitat del son', c.sleepQ + '/5', c.sleepQ >= 4 ? 'up' : (c.sleepQ <= 2 ? 'down' : '')], ['Cansament', c.fatigue + '/5', c.fatigue <= 2 ? 'up' : (c.fatigue >= 4 ? 'down' : '')], ['Cames', c.soreness + '/5', c.soreness <= 2 ? 'up' : (c.soreness >= 4 ? 'down' : '')], ['Ànim', c.mood + '/5', c.mood >= 4 ? 'up' : (c.mood <= 2 ? 'down' : '')]];
  if (c.stress) f.push(['Estrès', c.stress + '/5', c.stress <= 2 ? 'up' : (c.stress >= 4 ? 'down' : '')]);
  if (c.rhr) f.push(['Pols en repòs', c.rhr + ' ppm', '']);
  if (c.pain) f.push(['Dolor', ['', 'Lleu', 'Moderat', 'Fort'][c.pain] + (c.painZone ? ' · ' + c.painZone.toLowerCase() : ''), 'down']);
  var vals = []; for (var i = 13; i >= 0; i--) vals.push(readiness(Lget(addDays(t, -i)).checkin));
  var tips = [];
  if (c.sleepH < 7) tips.push('Intenta dormir 7–9 hores: és el factor que més fàcilment pots millorar.');
  var beds = []; for (var j = 0; j < 7; j++){ var cj = Lget(addDays(t, -j)).checkin; if (cj && cj.bed) beds.push(hmin(cj.bed) < 720 ? hmin(cj.bed) + 1440 : hmin(cj.bed)); }
  if (beds.length >= 4 && Math.max.apply(null, beds) - Math.min.apply(null, beds) > 90) tips.push('Les teves hores d’anar a dormir varien més d’una hora i mitja. Un horari regular ajuda a dormir millor.');
  if (c.fatigue >= 4) tips.push('Notes molt cansament: avui prioritza una sessió suau o descans.');
  return topbar('Puntuació del dia', 'avui') + '<div class="scroll">' +
    '<div class="hero card">' + hero(c, sessionFor(t), t).replace(/^<a[^>]*>/, '').replace(/<\/a>$/, '') + '</div>' +
    '<div class="card"><span class="label">Com es calcula</span><div class="rows"><div><span style="flex:1">Recuperació</span><span class="num" style="font-size:22px;color:var(--recovery)">' + rc + '</span><span class="muted xs">× 60 %</span></div><div><span style="flex:1">Son</span><span class="num" style="font-size:22px;color:var(--sleep)">' + sl + '</span><span class="muted xs">× 40 %</span></div><div><span style="flex:1;font-weight:600">Puntuació del dia</span><span class="num" style="font-size:22px;color:' + scoreColor(rd) + '">' + rd + '</span></div></div>' +
    '<p class="muted xs">L’anell d’esforç mostra la càrrega de la sessió d’avui (minuts × esforç percebut) i no compta a la puntuació.</p></div>' +
    '<div class="card"><span class="label">El que has respost</span><div class="rows">' + f.map(function(x){ return '<div><span style="flex:1">' + x[0] + '</span><span class="num" style="font-size:18px">' + esc(x[1]) + '</span>' + (x[2] === 'up' ? '<span style="color:var(--up)">●</span>' : (x[2] === 'down' ? '<span style="color:var(--down)">●</span>' : '<span class="muted">●</span>')) + '</div>'; }).join('') + '</div></div>' +
    '<div class="card"><span class="label">Últimes dues setmanes</span><div class="bars" style="height:90px">' + vals.map(function(v, i){ return '<div><div class="b' + (i === 13 ? ' now' : '') + '" style="height:' + (v || 2) + '%;background:' + (v == null ? 'var(--border)' : scoreColor(v)) + '"></div></div>'; }).join('') + '</div></div>' +
    (tips.length ? '<div class="card"><span class="label">Per millorar</span>' + tips.map(function(x){ return '<p class="small">· ' + esc(x) + '</p>'; }).join('') + '</div>' : '') +
    whyBox('La puntuació combina un qüestionari de benestar, com els que es fan servir en esport, amb el son. La càrrega es mesura amb minuts × esforç percebut, un mètode validat.', ['sleep', 'srpe'], 'moderada') +
    '<a class="btn secondary" href="#checkin">Refer el check-in</a></div>';
}

/* ── Check-in amb estrès, pols, mapa del cos i versió ràpida ── */
CK = [
  { k: 'sleep', q: 'Com has dormit?' },
  { k: 'sleepQ', q: 'Quina qualitat ha tingut el son?', l: ['Molt dolenta', 'Dolenta', 'Normal', 'Bona', 'Molt bona'], inv: false },
  { k: 'fatigue', q: 'Com de cansat et notes?', l: ['Gens', 'Poc', 'Una mica', 'Bastant', 'Molt'], inv: true },
  { k: 'soreness', q: 'Com tens les cames?', l: ['Fresques', 'Bé', 'Una mica carregades', 'Carregades', 'Molt carregades'], inv: true },
  { k: 'stress', q: 'Quin nivell d’estrès tens?', l: ['Gens', 'Poc', 'Normal', 'Força', 'Molt'], inv: true },
  { k: 'mood', q: 'Com està el teu ànim?', l: ['Malament', 'Baix', 'Normal', 'Bé', 'Molt bé'], inv: false },
  { k: 'rhr', q: 'Pols en repòs (opcional)' },
  { k: 'pain', q: 'Tens dolor o molèsties?' }
];
var CK_QUICK = [{ k: 'sleepQ', q: 'Com has dormit?', l: ['Molt malament', 'Malament', 'Normal', 'Bé', 'Molt bé'], inv: false }, { k: 'mood', q: 'Com et trobes?', l: ['Molt malament', 'Malament', 'Normal', 'Bé', 'Molt bé'], inv: false }];
var ZONES = [['Peu o turmell', [[38, 186], [62, 186]]], ['Bessó', [[40, 158], [60, 158]]], ['Genoll', [[40, 132], [60, 132]]], ['Cuixa', [[40, 108], [60, 108]]], ['Maluc', [[50, 86]]], ['Esquena', [[50, 62]]], ['Altres', [[50, 22]]]];
function bodyMap(sel){
  return '<svg viewBox="0 0 100 200" width="160" height="300" class="bodymap" role="group" aria-label="Toca on et fa mal">' +
    '<g style="fill:var(--raised)"><circle cx="50" cy="18" r="11"/><rect x="34" y="32" width="32" height="52" rx="12"/><rect x="22" y="36" width="10" height="44" rx="5"/><rect x="68" y="36" width="10" height="44" rx="5"/><rect x="35" y="80" width="13" height="104" rx="6"/><rect x="52" y="80" width="13" height="104" rx="6"/><rect x="30" y="182" width="18" height="9" rx="4"/><rect x="52" y="182" width="18" height="9" rx="4"/></g>' +
    ZONES.map(function(z){ var on = sel === z[0]; return z[1].map(function(pt){ return '<circle class="bz' + (on ? ' on' : '') + '" cx="' + pt[0] + '" cy="' + pt[1] + '" r="8" data-act="bzone" data-v="' + z[0] + '" role="button" tabindex="0" aria-label="' + z[0] + '"/>'; }).join(''); }).join('') + '</svg>';
}
function vCheckin(){
  var t = today(), c = Lget(t).checkin || {};
  if (!ckState) ckState = { step: 0, quick: false, d: { bed: c.bed || '23:30', wake: c.wake || '07:00', sleepQ: c.sleepQ, fatigue: c.fatigue, soreness: c.soreness, stress: c.stress, mood: c.mood, rhr: c.rhr || '', pain: c.pain || 0, painZone: c.painZone || null } };
  var st = ckState, list = st.quick ? CK_QUICK : CK, q = list[st.step], body;
  if (q.k === 'sleep'){
    var hh = hoursBetween(st.d.bed, st.d.wake);
    body = '<div class="row" style="gap:12px"><label class="field">Me’n vaig anar a dormir<input type="time" id="ck-bed" value="' + st.d.bed + '"></label><label class="field">Em vaig llevar<input type="time" id="ck-wake" value="' + st.d.wake + '"></label></div>' +
      '<div class="card" style="align-items:center;gap:4px"><span class="num" id="ck-h" style="font-size:52px;line-height:1;color:var(--sleep)">' + (hh == null ? '–' : fmtNum(hh)) + '</span><span class="muted small">hores de son</span></div>' +
      '<button type="button" class="btn" data-act="ckNext">Següent</button>' + (st.step === 0 ? '<button type="button" class="link" style="align-self:center" data-act="ckQuick">Tinc pressa: check-in de 2 preguntes</button>' : '');
  } else if (q.k === 'rhr'){
    body = '<p class="muted small">Pren-te el pols en estirat abans de llevar-te, durant 30 segons, i multiplica per 2. Si no ho has fet, salta aquest pas.</p><label class="field">Pulsacions per minut<input type="number" id="ck-rhr" class="num-in" inputmode="numeric" min="30" max="120" value="' + esc(st.d.rhr) + '" placeholder="52"></label><div class="grid2"><button type="button" class="btn" data-act="ckNext">Següent</button><button type="button" class="btn secondary" data-act="ckSkipRhr">Saltar</button></div>';
  } else if (q.k === 'pain'){
    body = chipGroup('ckpain', [['0', 'Cap'], ['1', 'Lleu'], ['2', 'Moderat'], ['3', 'Fort']], String(st.d.pain || 0)) +
      '<div id="ckZone" class="' + (st.d.pain ? '' : 'hidden') + '" style="display:flex;flex-direction:column;gap:8px;align-items:center"><span class="small muted" style="align-self:flex-start">Toca on et fa mal' + (st.d.painZone ? ': <b style="color:var(--text)">' + esc(st.d.painZone) + '</b>' : '') + '</span>' + bodyMap(st.d.painZone) + '</div>' +
      '<button type="button" class="btn" data-act="ckSave">Desar el check-in</button>';
  } else {
    body = '<div class="faces" role="radiogroup" aria-label="' + esc(q.q) + '">' + [1, 2, 3, 4, 5].map(function(v){
      var face = q.inv ? 6 - v : v, on = Number(st.d[q.k]) === v;
      return '<button type="button" class="face" role="radio" aria-checked="' + on + '" data-act="ckFace" data-v="' + v + '">' + faceSvg(face, 46) + '<span>' + q.l[v - 1] + '</span></button>';
    }).join('') + '</div>';
  }
  return topbar(st.quick ? 'Check-in ràpid' : 'Check-in del matí', 'avui') + '<div class="scroll" style="gap:22px">' +
    '<div style="display:flex;flex-direction:column;gap:10px"><div class="row xs muted" style="justify-content:space-between"><span>Pregunta ' + (st.step + 1) + ' de ' + list.length + '</span>' + (st.step > 0 ? '<button type="button" class="link xs" style="min-height:24px;padding:0" data-act="ckBack">‹ Enrere</button>' : '') + '</div><div class="progress"><i style="width:' + ((st.step + 1) / list.length * 100) + '%"></i></div></div>' +
    '<h1 class="ckq">' + esc(q.q) + '</h1>' + body +
    '<p class="hint">La recuperació es calcula amb les teves respostes, com fan els qüestionaris de benestar en esport. A l’app final s’hi afegirà la variabilitat cardíaca del rellotge.</p></div>';
}

/* ── Detall de la sessió: directe, canviar de dia, creuat, força per nivells ── */
function vSessio(date){
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) date = today();
  STRENGTH = STRENGTH_LV[strengthLevel(date)];
  var html = vSessio41(date), s = sessionFor(date), t = today(), lg = Lget(date);
  if (!s) return html;
  html = html.replace('<h1>', '<div class="row" style="gap:10px;align-items:center">' + sIcon(sType(s), 28) + '<span class="muted xs">' + ({ quality: 'Qualitat', long: 'Tirada llarga', easy: s.cross ? 'Entrenament creuat' : 'Suau', race: 'Cursa', rest: 'Descans' }[s.type] || '') + '</span></div><h1 class="stitle">');
  var acts = '';
  if (s.type !== 'rest' && !lg.done && date === t && s.blocks.length) acts += '<button type="button" class="btn live-btn" data-act="liveStart" data-date="' + date + '"><svg width="18" height="18" viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>Començar la sessió en directe</button>';
  var extra = [];
  if (s.type !== 'rest' && !lg.done && date >= t) extra.push('<button type="button" class="btn sm secondary" data-act="swapSheet" data-date="' + date + '">Canviar de dia</button>');
  if (s.type === 'easy' && !s.cross && !lg.done && date >= t) extra.push('<button type="button" class="btn sm secondary" data-act="crossDo" data-date="' + date + '">Fer bici o natació</button>');
  if (s.cross && !lg.done) extra.push('<button type="button" class="btn sm secondary" data-act="crossUndo" data-date="' + date + '">Tornar a córrer</button>');
  if (extra.length) acts += '<div class="grid2">' + extra.join('') + (extra.length === 1 ? '<span></span>' : '') + '</div>';
  if (acts){ var k = html.indexOf('<div class="card"><span class="label">Intensitat</span>'); if (k < 0) k = html.indexOf('<div class="card"><span class="label">Per què</span>'); if (k > 0) html = html.slice(0, k) + acts + html.slice(k); }
  if (s.strength) html = html.replace('<span class="label">+ Força i mobilitat · 20 min</span>', '<span class="label">+ Força · nivell ' + (strengthLevel(date) + 1) + ' de 3 · 20 min</span>').replace('Per què força i no estiraments ›</button></div>', 'Per què força i no estiraments ›</button><button type="button" class="btn sm secondary" data-act="strengthLive" data-date="' + date + '">Fer la força guiada</button></div>');
  if (S.liveResult && S.liveResult.date === date && !lg.done){ html = html.replace(/id="l-min" class="num-in" inputmode="numeric" min="1" max="400" value="\d+"/, 'id="l-min" class="num-in" inputmode="numeric" min="1" max="400" value="' + S.liveResult.min + '"'); }
  return html;
}

/* ═══ src/4-v4.2/3-directe-cursa.js ═══ */
/* Kalyos · Versió 4.2 · sessió en directe, pla de cursa i predicció. */
/* ── Sessió en directe ── */
var LIVE = null, liveTimer = null, wakeLock = null;
var WARMUP_EX = ['Skipping suau', 'Talons al cul', 'Passes laterals', 'Rectes progressives'];
function liveSteps(s){
  var steps = [], P = S.plan.paces;
  s.blocks.forEach(function(b){
    var mm = /(\d+)\s*min/.exec(b.d || ''), reps = /^(\d+)\s*[×x]\s*(.+)$/.exec(b.n);
    if (/^Escalfament/.test(b.n)){
      var wm = mm ? Number(mm[1]) : 12;
      if (s.type === 'quality'){ steps.push({ n: 'Escalfament suau', sec: (wm - 4) * 60, z: 'Z1', pace: 'Molt suau' }); WARMUP_EX.forEach(function(x){ steps.push({ n: x, sec: 60, z: 'Z2', pace: 'Exercici tècnic' }); }); }
      else steps.push({ n: 'Escalfament', sec: wm * 60, z: 'Z1', pace: 'Molt suau' });
    } else if (/^Tornada|^Trot/.test(b.n)) steps.push({ n: b.n, sec: (mm ? Number(mm[1]) : 10) * 60, z: 'Z1', pace: 'Molt suau' });
    else if (reps && /min|m$|km/.test(b.n) && !/rectes/.test(b.n)){
      var n = Number(reps[1]), what = reps[2], ws;
      var dm = /([\d,.]+)\s*(km|m)\b/.exec(what), wmin = /(\d+)\s*min/.exec(what);
      var pv = b.pace && /(\d+):(\d+)/.exec(b.pace), pace = pv ? Number(pv[1]) * 60 + Number(pv[2]) : P.thr;
      if (dm){ var km = parseFloat(dm[1].replace(',', '.')) / (dm[2] === 'm' ? 1000 : 1); ws = Math.round(km * pace); } else ws = (wmin ? Number(wmin[1]) : 1) * 60;
      var rm = /(\d+)\s*(s|min)/.exec(b.d || ''), rs = rm ? Number(rm[1]) * (rm[2] === 'min' ? 60 : 1) : 120;
      for (var i = 0; i < n; i++){ steps.push({ n: 'Sèrie ' + (i + 1) + ' de ' + n, sec: ws, z: b.z, pace: b.pace || '', work: true }); if (i < n - 1) steps.push({ n: 'Recuperació', sec: rs, z: 'Z1', pace: 'Trot molt suau', rest: true }); }
    } else if (/rectes/.test(b.n)){ for (var j = 0; j < 6; j++){ steps.push({ n: 'Recta ' + (j + 1) + ' de 6', sec: 20, z: 'Z4', pace: 'Progressiva', work: true }); steps.push({ n: 'Recupera caminant', sec: 40, z: 'Z1', pace: '', rest: true }); } }
    else {
      var kmb = /min/.test(b.d || '') ? 0 : (parseFloat(b.d) || 0), pv2 = b.pace && /(\d+):(\d+)/.exec(b.pace), pc = pv2 ? Number(pv2[1]) * 60 + Number(pv2[2]) : P.easy;
      steps.push({ n: b.n, sec: Math.round(kmb ? kmb * pc : (mm ? Number(mm[1]) * 60 : (s.min || 30) * 60)), z: b.z || 'Z2', pace: b.pace || '', km: kmb });
    }
  });
  return steps;
}
function strengthSteps(date){
  var steps = [];
  STRENGTH_LV[strengthLevel(date)].forEach(function(x){ var sets = Number((/^(\d+)/.exec(x[1]) || [0, 3])[1]); for (var i = 0; i < sets; i++){ steps.push({ n: x[0], sec: 40, z: 'Z4', pace: x[1] + ' · sèrie ' + (i + 1) + ' de ' + sets, work: true }); steps.push({ n: 'Descans', sec: 20, z: 'Z1', pace: '', rest: true }); } });
  steps.pop(); return steps;
}
function say(txt){ if (!UI.voice && UI.voice !== undefined) return; try { if (!window.speechSynthesis) return; var u = new SpeechSynthesisUtterance(txt); u.lang = UI.lang === 'es' ? 'es-ES' : 'ca-ES'; u.rate = 1.05; window.speechSynthesis.cancel(); window.speechSynthesis.speak(u); } catch (e) {} }
function liveStart(date, kind){
  var s = sessionFor(date);
  var steps = kind === 'strength' ? strengthSteps(date) : liveSteps(s);
  LIVE = { date: date, kind: kind || 'run', title: kind === 'strength' ? 'Força · nivell ' + (strengthLevel(date) + 1) : s.title, steps: steps, i: 0, t0: Date.now(), acc: 0, paused: false, started: Date.now(), cd: steps[0] && steps[0].work ? 3 : 0, lastHyd: 0, total: steps.reduce(function(a, x){ return a + x.sec; }, 0) };
  try { if (navigator.wakeLock) navigator.wakeLock.request('screen').then(function(l){ wakeLock = l; }).catch(function(){}); } catch (e) {}
  go('directe');
  say((kind === 'strength' ? 'Comencem la força. ' : 'Comencem. ') + steps[0].n);
}
function liveElapsedStep(){ return LIVE.acc + (LIVE.paused ? 0 : (Date.now() - LIVE.t0) / 1000); }
function liveNext(skip){
  var L0 = LIVE; L0.i++; L0.acc = 0; L0.t0 = Date.now();
  if (L0.i >= L0.steps.length){ liveEnd(true); return; }
  var st = L0.steps[L0.i];
  if (st.work){ L0.cd = 3; }
  buzz(st.work ? [60, 60, 60] : [120]);
  say(st.n + (st.pace && /\d/.test(st.pace) && !/sèrie/.test(st.pace) ? '. Ritme ' + st.pace.replace('/km', ' per quilòmetre') : ''));
  liveRender();
}
function liveEnd(finished){
  if (!LIVE) return;
  var mins = Math.max(1, Math.round((Date.now() - LIVE.started) / 60000)), d = LIVE.date, kind = LIVE.kind;
  clearInterval(liveTimer); liveTimer = null; try { if (wakeLock) wakeLock.release(); } catch (e) {} wakeLock = null;
  LIVE = null;
  if (kind === 'strength'){ L(d).strengthDone = true; save(); go('sessio/' + d); toast('Força feta. Molt bé!', 'ok'); buzzOk(); return; }
  S.liveResult = { date: d, min: mins }; save();
  if (finished){ say('Sessió acabada. Molt bona feina.'); buzzOk(); }
  go('sessio/' + d);
  toast(finished ? 'Sessió acabada: ' + mins + ' min. Ara registra els km i l’esforç.' : 'Sessió aturada: ' + mins + ' min.', 'info');
}
function vDirecte(){
  if (!LIVE) return topbar('Sessió en directe', 'avui') + '<div class="scroll"><p class="muted">No hi ha cap sessió en marxa.</p></div>';
  setTimeout(function(){ if (!liveTimer) liveTimer = setInterval(liveTick, 250); liveRender(); }, 0);
  return '<div class="live" id="live"><div class="live-top"><button type="button" class="icon-btn" data-act="liveStop" aria-label="Acabar la sessió"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button><span class="live-title">' + esc(LIVE.title) + '</span><span class="live-tot num" id="lv-tot"></span></div>' +
    '<div class="live-mid"><div class="live-ring"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="90" fill="none" stroke="rgba(255,255,255,.15)" stroke-width="10"/><circle id="lv-ring" cx="100" cy="100" r="90" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" stroke-dasharray="0 566" transform="rotate(-90 100 100)"/></svg>' +
    '<div class="live-c"><span id="lv-name" class="live-name"></span><span id="lv-time" class="live-time num" aria-live="off"></span><span id="lv-pace" class="live-pace"></span></div></div>' +
    '<div class="live-next" id="lv-next"></div><div class="live-cd num hidden" id="lv-cd" aria-live="assertive"></div><div class="live-hyd hidden" id="lv-hyd" role="status">Hora de prendre hidrats: 20–30 g (un gel o uns dàtils) i aigua.</div></div>' +
    '<div class="live-btns"><button type="button" class="lbtn" data-act="liveSkip" aria-label="Saltar el bloc"><svg width="22" height="22" viewBox="0 0 24 24" fill="#FFFFFF"><path d="M5 5l10 7-10 7zM17 5h2v14h-2z"/></svg></button><button type="button" class="lbtn big" data-act="livePause" id="lv-pause" aria-label="Pausa"></button><button type="button" class="lbtn" data-act="liveStop" aria-label="Acabar"><svg width="20" height="20" viewBox="0 0 24 24" fill="#FFFFFF"><rect x="6" y="6" width="12" height="12" rx="2"/></svg></button></div></div>';
}
var LIVE_BG = { Z1: '#16203F', Z2: '#1E2E66', Z3: '#2B47A8', Z4: '#3F63D9', Z5: '#6E86E8' };
function liveRender(){
  var el = $('#live'); if (!el || !LIVE) return;
  var st = LIVE.steps[LIVE.i], e = liveElapsedStep(), rem = Math.max(0, st.sec - e);
  var done = LIVE.steps.slice(0, LIVE.i).reduce(function(a, x){ return a + x.sec; }, 0) + Math.min(e, st.sec);
  el.style.background = LIVE.cd > 0 ? '#0A0B0D' : (LIVE_BG[st.z] || '#1E2E66');
  $('#lv-name').textContent = st.n; $('#lv-time').textContent = fmtTime(rem); $('#lv-pace').textContent = st.pace || '';
  $('#lv-tot').textContent = fmtTime((Date.now() - LIVE.started) / 1000);
  $('#lv-ring').setAttribute('stroke-dasharray', (566 * done / LIVE.total).toFixed(1) + ' 566');
  var nx = LIVE.steps[LIVE.i + 1]; $('#lv-next').innerHTML = nx ? 'Després: <b>' + esc(nx.n) + '</b> · ' + fmtTime(nx.sec) : 'Últim bloc';
  $('#lv-pause').innerHTML = LIVE.paused ? '<svg width="30" height="30" viewBox="0 0 24 24" fill="#0A0B0D"><path d="M7 4l13 8-13 8z"/></svg>' : '<svg width="30" height="30" viewBox="0 0 24 24" fill="#0A0B0D"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
  $('#lv-pause').setAttribute('aria-label', LIVE.paused ? 'Continuar' : 'Pausa');
  el.classList.toggle('rest', !!st.rest);
}
function liveTick(){
  if (!LIVE){ clearInterval(liveTimer); liveTimer = null; return; }
  if (lastName !== 'directe') return;
  if (LIVE.cd > 0 && !LIVE.paused){
    var cdEl = $('#lv-cd'), sec = Math.ceil(LIVE.cd);
    cdEl.classList.remove('hidden'); if (cdEl.textContent !== String(sec)){ cdEl.textContent = sec; buzz(40); say(String(sec)); }
    LIVE.cd -= 0.25; LIVE.t0 = Date.now(); LIVE.acc = 0;
    if (LIVE.cd <= 0){ cdEl.classList.add('hidden'); say('Ara!'); buzz([80, 40, 80]); }
    liveRender(); return;
  }
  var st = LIVE.steps[LIVE.i];
  if (!LIVE.paused && liveElapsedStep() >= st.sec){ liveNext(); return; }
  var tot = (Date.now() - LIVE.started) / 60000, hy = $('#lv-hyd');
  if (LIVE.kind === 'run' && LIVE.total > 3600 && tot >= 30 && Math.floor(tot / 30) > LIVE.lastHyd){ LIVE.lastHyd = Math.floor(tot / 30); hy.classList.remove('hidden'); say('Hora de prendre hidrats'); buzz([100, 80, 100]); setTimeout(function(){ if (hy) hy.classList.add('hidden'); }, 9000); }
  liveRender();
}

/* ── Pla de cursa ── */
var RACE_CHECK = ['Dorsal i imperdibles', 'Sabatilles provades en tirades llargues', 'Roba provada, segons la previsió del temps', 'Gels o menjar per a la cursa, provats abans', 'Rellotge carregat', 'Recorregut i avituallaments revisats', 'Com arribaràs a la sortida i a quina hora', 'Esmorzar decidit i provat'];
function racePlan(){
  var p = S.profile, P = S.plan.paces, D = DIST[p.race], pred = prediction();
  var goal = pred ? pred.sec : P.goal, rp = goal / D, km = Math.floor(D), half = D / 2, rows = [], cum = 0;
  for (var k = 1; k <= km; k++){ var pc = k <= half ? rp + 3 : rp - 3 * (half / (D - half)); cum += pc; rows.push([k, pc, cum]); }
  if (D > km){ var rest = D - km; cum += rest * (rp - 3); rows.push([fmtNum(r1(D)), rp - 3, cum]); }
  var gels = []; if (goal > 3600){ var every = 40 * 60, tt = every; while (tt < goal - 600){ gels.push(Math.round(tt / rp)); tt += every; } }
  return { goal: goal, rows: rows, gels: gels };
}
function vCursa(){
  var p = S.profile, t = today(), dl = daysBetween(t, p.raceDate), rp = racePlan(), start = p.raceTime || '09:00';
  var bfast = hmin(start) - 180, bf = pad(Math.floor((bfast + 1440) % 1440 / 60)) + ':' + pad((bfast + 1440) % 60);
  var checks = p.raceChecks || {};
  var after = t >= p.raceDate;
  var h = topbar('Pla de cursa', prev) + '<div class="scroll">' +
    '<div class="card hero race-hero" style="align-items:center;text-align:center;gap:6px">' + sIcon('race', 34, 'var(--cycle)') + '<span class="muted small">' + RACE_LABEL[p.race] + ' · ' + fmtLong(p.raceDate) + '</span><span class="num" style="font-size:64px;line-height:1">' + (after ? '✓' : Math.max(0, dl)) + '</span><span class="muted small">' + (after ? 'Cursa feta' : (dl === 1 ? 'dia' : 'dies')) + '</span></div>';
  if (after){
    var pred = prediction();
    h += '<div class="card"><span class="label">El teu resultat</span><div class="row" style="gap:10px"><label class="field">Temps final<input type="text" id="rc-time" class="num-in" placeholder="1:48:30" value="' + esc(p.raceResult || '') + '"></label><button type="button" class="btn sm" style="width:auto;margin-top:22px" data-act="raceResult">Desar</button></div>' +
      (p.raceResult && pred ? '<p class="small">' + (parseTime(p.raceResult) <= pred.sec ? 'Has millorat la predicció en ' + fmtTime(pred.sec - parseTime(p.raceResult)) + '. Enhorabona!' : 'La predicció era ' + fmtTime(pred.sec) + '. Cada cursa és un aprenentatge.') + '</p>' : '') +
      (p.raceResult ? '<button type="button" class="btn sm secondary" data-act="shareCard" data-v="cursa">Compartir el resultat</button>' : '') + '</div>' +
      '<div class="card"><span class="label">Pròxim objectiu</span><p class="small">' + (p.race === '5K' ? 'Et proposem un 10K d’aquí a 10–12 setmanes.' : (p.race === '10K' ? 'Et proposem una mitja marató d’aquí a 12–14 setmanes, o millorar el 10K.' : 'Després d’una mitja o una marató, deixa 3–4 setmanes de rodatges suaus abans d’un pla nou.')) + '</p><a class="btn sm" href="#perfil">Triar el pròxim objectiu</a></div>';
    return h + '</div>';
  }
  h += '<div class="card"><span class="label">Llista de comprovació</span><div class="rows">' + RACE_CHECK.map(function(x, i){ return '<label style="min-height:44px;cursor:pointer"><input type="checkbox" class="rchk" data-i="' + i + '"' + (checks[i] ? ' checked' : '') + '><span style="flex:1">' + x + '</span></label>'; }).join('') + '</div></div>' +
    '<div class="card"><span class="label">Hora de sortida i esmorzar</span><div class="row" style="gap:12px"><label class="field">Sortida<input type="time" id="rc-start" value="' + start + '"></label><div class="field">Esmorzar<span class="num" style="font-size:28px;color:var(--text);padding-top:8px">' + bf + '</span></div></div><p class="small">Esmorzar conegut, ric en hidrats i amb poca fibra, unes 3 hores abans: ' + esc(food('pre')) + '. Prova’l abans en una tirada llarga.</p></div>';
  if (p.race === '21K' || p.race === '42K') h += '<div class="card"><span class="label">Càrrega d’hidrats · 1–2 dies abans</span><p class="small">Unes 10 g d’hidrats per kg al dia: amb el teu pes, ' + (p.noNumbers ? 'hidrats a tots els àpats i berenars' : 'uns ' + Math.round(10 * (p.weight || 65) / 10) * 10 + ' g') + '. Exemples: arròs amb pollastre, pasta amb tomàquet, pa amb melmelada, plàtans, sucs. Poca fibra i poc greix.</p>' + evBadge('alta') + '<button type="button" class="link" data-act="sources" data-keys="nutri,carbs" data-ev="alta">Fonts ›</button></div>';
  h += '<div class="card"><span class="label">La nit d’abans</span><p class="small">Prepara-ho tot (dorsal, roba, gels) i sopa el que ja coneixes. Si dorms malament per nervis, tranquil: és normal i la nit important és la de dos dies abans.</p></div>' +
    '<div class="card"><div class="row" style="justify-content:space-between"><span class="label">Ritme per km · objectiu ' + fmtTime(rp.goal) + '</span><button type="button" class="link xs" style="min-height:28px" data-act="copyPace">Copiar</button></div><p class="muted xs">Primera meitat 3 s/km més lenta i segona una mica més ràpida.</p>' +
    '<div class="ptable" tabindex="0" role="region" aria-label="Ritme per quilòmetre">' + rp.rows.map(function(r){ return '<span class="num">' + r[0] + '</span><span class="num">' + fmtPace(r[1]) + '</span><span class="num">' + fmtTime(r[2]) + '</span>'; }).join('') + '</div></div>' +
    (rp.gels.length ? '<div class="card"><span class="label">Pla de gels</span><p class="small">Un gel (uns 25 g d’hidrats) amb aigua als km: <b>' + rp.gels.join(', ') + '</b>. Practica-ho a les tirades llargues.</p></div>' : '') +
  '</div>';
  return h;
}

/* ── Predicció ── */
function prediction(){
  var p = S.profile, P = S.plan.paces, D = DIST[p.race], t = today(), rs = [];
  for (var i = 1; i <= 28; i++){ var d = addDays(t, -i), l = Lget(d).done, s = sessionFor(d); if (l && s && s.type === 'quality') rs.push(l.rpe); }
  var base = p.testTime ? p.testTime * Math.pow(D / p.testDist, 1.06) : P.goal;
  if (!rs.length && !p.testTime) return null;
  var adj = rs.length ? clamp((7 - avg(rs)) * 0.01, -0.03, 0.03) : 0;
  var sec = base * (1 - adj);
  return { sec: sec, conf: p.testTime && rs.length >= 3 ? 'mitjana' : 'baixa', n: rs.length };
}

/* ═══ src/4-v4.2/4-menjar-resum-diari.js ═══ */
/* Kalyos · Versió 4.2 · menjar, resum setmanal, diari, lesions i moure sessions. */
/* ── Menjar ── */
var RECIPES = [
  { n: 'Arròs amb pollastre i verdures', t: 15, d: ['intens', 'llarg', 'carrega', 'suau'], diet: 'omni', a: [], ing: ['Arròs', 'Pit de pollastre', 'Pebrot i carbassó', 'Oli d’oliva'], s: 'Bull l’arròs. Salta el pollastre a daus amb les verdures i barreja-ho.' },
  { n: 'Pasta amb tonyina i tomàquet', t: 15, d: ['intens', 'llarg', 'carrega'], diet: 'omni', a: ['Gluten', 'Peix'], ing: ['Pasta', 'Tonyina en conserva', 'Tomàquet triturat', 'Orenga'], s: 'Bull la pasta i barreja-la amb el tomàquet escalfat i la tonyina.' },
  { n: 'Llenties amb arròs i verdura', t: 15, d: ['suau', 'intens', 'descans'], diet: 'vegan', a: [], ing: ['Llenties cuites', 'Arròs', 'Ceba i pastanaga', 'Comí'], s: 'Sofregeix la verdura, afegeix les llenties i serveix-ho amb l’arròs.' },
  { n: 'Truita de patates amb amanida', t: 20, d: ['suau', 'descans'], diet: 'veg', a: ['Ou'], ing: ['Ous', 'Patates', 'Enciam i tomàquet', 'Oli d’oliva'], s: 'Fes la patata al microones 6 min, qualla-la amb els ous i acompanya-ho d’amanida.' },
  { n: 'Pa amb tomàquet, pernil i fruita', t: 5, d: ['suau', 'intens', 'descans'], diet: 'omni', a: ['Gluten'], ing: ['Pa', 'Tomàquet', 'Pernil', 'Fruita de temporada'], s: 'Clàssic, ràpid i amb hidrats i proteïna.' },
  { n: 'Iogurt amb flocs de civada i fruita', t: 3, d: ['intens', 'llarg', 'suau'], diet: 'veg', a: ['Lactis', 'Gluten'], ing: ['Iogurt', 'Flocs de civada', 'Plàtan o fruita vermella', 'Mel'], s: 'Barreja-ho tot en un bol.' },
  { n: 'Cigrons amb espinacs i ou dur', t: 10, d: ['descans', 'suau'], diet: 'veg', a: ['Ou'], ing: ['Cigrons cuits', 'Espinacs', 'Ou dur', 'Pebre vermell'], s: 'Salta els espinacs, afegeix els cigrons i l’ou a trossos.' },
  { n: 'Salmó amb patata i bròquil', t: 20, d: ['suau', 'descans', 'intens'], diet: 'omni', a: ['Peix'], ing: ['Salmó', 'Patata', 'Bròquil', 'Llimona'], s: 'Patata i bròquil al vapor i salmó a la planxa.' },
  { n: 'Tofu saltat amb fideus d’arròs', t: 15, d: ['intens', 'llarg', 'suau'], diet: 'vegan', a: ['Soja'], ing: ['Tofu ferm', 'Fideus d’arròs', 'Verdures variades', 'Salsa de soja'], s: 'Salta el tofu i les verdures i afegeix els fideus hidratats.' },
  { n: 'Entrepà de gall dindi i formatge', t: 5, d: ['intens', 'llarg', 'suau'], diet: 'omni', a: ['Gluten', 'Lactis'], ing: ['Pa', 'Gall dindi', 'Formatge fresc', 'Tomàquet'], s: 'Ideal per abans o després d’entrenar si vas amb presses.' },
  { n: 'Batut de plàtan i beguda de soja', t: 3, d: ['intens', 'llarg'], diet: 'vegan', a: ['Soja'], ing: ['Plàtan', 'Beguda de soja', 'Flocs de civada', 'Canyella'], s: 'Tritura-ho tot. Bo després d’entrenar.' },
  { n: 'Arròs amb llet de recuperació', t: 10, d: ['carrega', 'llarg'], diet: 'veg', a: ['Lactis'], ing: ['Arròs', 'Llet', 'Canyella', 'Sucre o mel'], s: 'Molts hidrats i una mica de proteïna: útil els dies de càrrega.' }
];
var DIET_OK = { omnivora: ['omni', 'veg', 'vegan'], vegetariana: ['veg', 'vegan'], vegana: ['vegan'] };
function recipesFor(dt){
  var p = S.profile, al = p.allergies || [], ok = DIET_OK[p.diet || 'omnivora'];
  return RECIPES.filter(function(r){ return r.d.indexOf(dt) >= 0 && ok.indexOf(r.diet) >= 0 && !r.a.some(function(a){ return al.indexOf(a) >= 0; }); });
}
function mealEval(m){
  if (!m || !m.tags) return null;
  var t = m.tags;
  if (t.indexOf('h') >= 0 && t.indexOf('p') >= 0 && t.indexOf('v') >= 0) return ['Plat complet!', 'var(--up)'];
  var miss = []; if (t.indexOf('h') < 0) miss.push('hidrats'); if (t.indexOf('p') < 0) miss.push('proteïna'); if (t.indexOf('v') < 0) miss.push('verdura o fruita');
  return ['Bona base. La pròxima vegada hi pots afegir ' + miss.join(' i '), 'var(--muted)'];
}
var PLATE_EX = { carbs: ['Arròs, pasta o cuscús', 'Pa (amb tomàquet!)', 'Patata o moniato', 'Llegums', 'Fruita'], protein: ['Ous', 'Pollastre o gall dindi', 'Peix blau o blanc', 'Tofu o tempeh', 'Iogurt o formatge fresc', 'Llegums'], veg: ['Amanida', 'Verdures de temporada', 'Fruita', 'Escalivada', 'Bròquil o espinacs'] };
function macrosFor(dt){
  var p = S.profile, w = p.weight || 65, di = DAY_INFO[dt], cho = di.cho, pro = 1.6, note = '';
  if (p.bodyGoal === 'perdre'){ pro = 2.0; if (dt === 'descans' || dt === 'suau'){ cho = Math.max(3, cho - 1); note = 'Objectiu de pes: avui una mica menys d’hidrats perquè és un dia suau. Els dies intensos no es retalla res.'; } else note = 'Objectiu de pes: avui no es retalla res, perquè entrenar amb poca energia perjudica la salut i el rendiment.'; }
  if (p.bodyGoal === 'guanyar'){ pro = 1.8; cho += 0.5; note = 'Objectiu de guanyar massa muscular: una mica més d’hidrats i proteïna, i força dues vegades per setmana.'; }
  return { cho: Math.round(cho * w / 5) * 5, chokg: cho, pro: Math.round(pro * w / 5) * 5, prokg: pro, fat: Math.round(w / 5) * 5, note: note };
}
function mealTimes(){ var p = S.profile; return p.mealTimes || { esmorzar: '08:00', dinar: '14:00', berenar: '17:00', sopar: '21:00' }; }
function vMenjar(){
  var t = today(), p = S.profile, s = sessionFor(t), dt = dayType(t), di = DAY_INFO[dt], nn = !!p.noNumbers, mc = macrosFor(dt);
  var meals = Lget(t).meals || {}, mins = s ? s.min : 0, train = s && s.type !== 'rest';
  var during = !train ? '' : (mins < 60 ? 'Menys d’1 h: n’hi ha prou amb aigua.' : (mins <= 150 ? '30–60 g d’hidrats per hora a partir de la primera hora (' + food('dur') + ').' : 'Fins a 90 g d’hidrats per hora, combinant glucosa i fructosa.'));
  var mt = mealTimes(), tt = p.trainTime || '19:00';
  var items = MEALS.map(function(m){ return { time: mt[m[0]], meal: m }; });
  if (train) items.push({ time: tt, train: true });
  items.sort(function(a, b){ return hmin(a.time) - hmin(b.time); });
  var ti = items.findIndex(function(x){ return x.train; });
  var tl = items.map(function(x, i){
    if (x.train) return '<div class="tl-item"><span class="tl-time">' + x.time + '</span><span class="tl-dot train"></span><div class="tl-body card" style="background:#131A30"><span class="row" style="gap:8px">' + sIcon(sType(s), 18) + '<span class="label" style="color:var(--brand)">Entrenament</span></span><span style="font-weight:600">' + esc(s.title) + '</span><span class="muted xs">' + esc(during) + '</span>' + (p.early ? '<span class="xs" style="color:var(--ev-mod)">Entrenes d’hora: per a sessions suaus pots anar en dejú; per a sèries o tirades llargues, pren abans una mica d’hidrats ràpids (un plàtan o un suc).</span>' : '') + '</div></div>';
    var tag = ti >= 0 ? (i === ti - 1 ? 'Abans d’entrenar' : (i === ti + 1 ? 'Després d’entrenar' : '')) : '';
    return mealRow(x.meal, x.time, tag);
  }).join('');
  var rec = recipesFor(dt).slice(0, 3);
  var balanced = MEALS.filter(function(m){ var e = mealEval(meals[m[0]]); return e && e[0] === 'Plat complet!'; }).length;
  return '<div class="scroll">' +
    '<div class="row" style="align-items:flex-end;justify-content:space-between"><div style="display:flex;flex-direction:column;gap:4px"><span class="muted small">' + esc(di.label) + '</span><h1>Menjar</h1></div><button type="button" class="chip" data-act="numbers" aria-pressed="' + nn + '" style="font-size:13px">' + (nn ? 'Mostrar números' : 'Sense números') + '</button></div>' +
    '<div class="card" style="align-items:center;gap:14px"><span class="label" style="align-self:flex-start">Com hauria de ser el plat avui</span><div class="platewrap">' + plateSvg(dt, 170) + '</div>' +
      '<div style="align-self:stretch;display:flex;flex-direction:column;gap:8px">' + plateLegend(dt).replace(/<div class="row xs" style="gap:8px">/g, '<button type="button" class="row xs plate-row" style="gap:8px" data-act="plateEx">').replace(/<\/span><\/div>/g, '</span></button>') + '</div><p class="muted xs" style="align-self:stretch">Toca cada part per veure exemples.</p>' +
      (nn ? '<p class="muted small" style="align-self:stretch">' + esc(di.tip) + '</p>' : '<div style="align-self:stretch;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px">' + macro(mc.cho + ' g', 'Hidrats · ' + fmtNum(mc.chokg) + ' g/kg', 'var(--carbs)') + macro(mc.pro + ' g', 'Proteïnes · ' + fmtNum(mc.prokg) + ' g/kg', 'var(--protein)') + macro(mc.fat + ' g', 'Greixos · ~1 g/kg', 'var(--fat)') + '</div><p class="muted xs" style="align-self:stretch">' + esc(di.tip) + ' Valors orientatius per a esportistes sans; no substitueixen un dietista-nutricionista.</p>') +
      (mc.note ? '<p class="small" style="align-self:stretch;color:var(--ev-mod)">' + esc(mc.note) + '</p>' : '') +
      '<button type="button" class="link" style="align-self:flex-start" data-act="sources" data-keys="nutri,carbs,protein' + (p.bodyGoal ? ',wloss' : '') + '" data-ev="alta">Fonts d’aquestes quantitats ›</button></div>' +
    '<div class="row" style="justify-content:space-between"><span class="label">El teu dia</span><span class="muted xs">' + balanced + ' de 4 plats complets</span></div><div class="timeline">' + tl + '</div>' +
    (rec.length ? '<div class="row" style="justify-content:space-between"><span class="label">Idees per avui · menys de 20 min</span><a class="link xs" href="#compra" style="min-height:24px">Llista de la compra ›</a></div><div class="hscroll">' + rec.map(function(r){ return '<button type="button" class="rcard" data-act="recipe" data-v="' + RECIPES.indexOf(r) + '"><span class="xs muted">' + r.t + ' min</span><span style="font-weight:600;font-size:15px;line-height:20px">' + esc(r.n) + '</span><span class="xs muted">' + r.ing.slice(0, 3).join(', ') + '</span></button>'; }).join('') + '</div>' : '') +
    '<div class="grid2"><button type="button" class="card tap tool" data-act="gelCalc">' + sIcon('long', 22, 'var(--carbs)') + '<span style="font-weight:600">Calculadora de gels</span></button><button type="button" class="card tap tool" data-act="cafCalc">' + sIcon('quality', 22, 'var(--strain)') + '<span style="font-weight:600">Calculadora de cafeïna</span></button></div>' +
    '<a class="card tap" href="#suplements"><span class="label">Suplements i ferro</span><span style="font-weight:600">Què funciona i què no, segons l’evidència</span></a>' +
    '<details class="card"><summary class="label" style="cursor:pointer">Dies de calor</summary><p class="small">Beu segons la set i pesa’t abans i després de les sessions llargues: perdre més d’un 2 % del pes en suor pot empitjorar el rendiment. A les sessions de més d’una hora amb calor, afegeix sal (beguda esportiva). Entrena a primera hora.</p><button type="button" class="link" data-act="sources" data-keys="nutri" data-ev="moderada">Font ›</button></details>' +
    '<p class="muted xs">Aquí no es compten calories: només mirem que cada plat tingui el que necessites per entrenar i recuperar-te.' + ((p.allergies || []).length ? ' Filtre actiu: sense ' + esc(p.allergies.join(', ').toLowerCase()) + '.' : '') + (p.diet && p.diet !== 'omnivora' ? ' Alimentació ' + p.diet + '.' : '') + '</p></div>';
}
function mealRow(m, time, tag){
  var meals = Lget(today()).meals || {}, v = meals[m[0]], e = mealEval(v);
  if (openMeal === m[0]){
    var prevM = [], seen = {}; for (var i = 1; i <= 14; i++){ var lm = Lget(addDays(today(), -i)).meals; var x = lm && lm[m[0]]; if (x && x.text && !seen[x.text]){ seen[x.text] = 1; prevM.push(x); } }
    return '<div class="tl-item"><span class="tl-time">' + time + '</span><span class="tl-dot"></span><div class="tl-body card" style="gap:10px"><span style="font-size:15px;font-weight:600">' + m[1] + '</span>' +
      (prevM.length ? '<div class="small muted">Repetir un de recent</div><div class="chips">' + prevM.slice(0, 4).map(function(x, k){ return '<button type="button" class="chip" style="font-size:13px" data-act="mealRepeat" data-m="' + m[0] + '" data-i="' + k + '">' + esc(x.text.length > 28 ? x.text.slice(0, 27) + '…' : x.text) + '</button>'; }).join('') + '</div>' : '') +
      '<label class="field">Què has menjat?<input type="text" id="m-text" value="' + esc(v ? v.text : '') + '" placeholder="Per exemple: arròs amb pollastre i amanida"></label>' +
      '<div class="small muted">Què hi havia al plat?</div>' + chipGroup('mtags', TAGS, v ? v.tags : [], true) +
      '<div class="grid2"><button type="button" class="btn sm" data-act="saveMeal" data-m="' + m[0] + '">Desar</button><button type="button" class="btn sm secondary" data-act="closeMeal">Cancel·lar</button></div></div></div>';
  }
  return '<div class="tl-item"><span class="tl-time">' + time + '</span><span class="tl-dot' + (v ? ' on' : '') + '"></span><div class="tl-body card tap" data-act="openMeal" data-m="' + m[0] + '" role="button" tabindex="0">' +
    '<div class="row" style="justify-content:space-between"><span style="font-size:15px;font-weight:600">' + m[1] + '</span>' + (tag ? '<span class="xs" style="color:var(--brand)">' + tag + '</span>' : '') + '</div>' +
    (v ? '<span class="muted xs" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(v.text || 'Registrat') + '</span><span class="xs" style="color:' + e[1] + '">' + e[0] + '</span>' : '<span class="muted xs">Toca per registrar-lo</span>') + '</div></div>';
}
var SUPPS = [
  ['Cafeïna', 'alta', 'Millora el rendiment de resistència a 3–6 mg/kg uns 60 minuts abans. Prova-la abans en entrenaments.', ['caffeine', 'ioc']],
  ['Nitrats (suc de remolatxa)', 'moderada', 'Poden millorar una mica el rendiment en esforços d’entre 12 i 40 minuts. L’efecte és més petit en corredors molt entrenats.', ['ioc']],
  ['Bicarbonat sòdic', 'moderada', 'Útil en esforços molt intensos d’1–7 minuts, poc rellevant per al fons. Pot causar molèsties digestives.', ['ioc']],
  ['Creatina', 'moderada', 'Té beneficis clars en esforços curts i intensos i en la força. Per a corredors de fons l’interès és limitat.', ['ioc']],
  ['Ferro', 'alta', 'Només si una analítica mostra un dèficit. Les corredores hi tenen més risc per la menstruació. No en prenguis pel teu compte: un excés és perjudicial.', ['ioc']],
  ['Vitamina D', 'moderada', 'Només si una analítica mostra nivells baixos, sobretot a l’hivern o si prens poc el sol.', ['ioc']],
  ['Proteïna en pols', 'moderada', 'És pràctica, però no millor que el menjar. Si arribes a 1,4–2,0 g/kg amb la dieta, no cal.', ['protein']]
];
function vSuplements(){
  return topbar('Suplements', 'menjar') + '<div class="scroll"><div style="display:flex;flex-direction:column;gap:6px"><span class="muted small">Segons el consens del Comitè Olímpic Internacional</span><h1>Què funciona i què no</h1></div>' +
    '<div class="card warn"><p class="small">Abans de prendre qualsevol suplement, parla amb un dietista-nutricionista o un metge. Tria productes amb certificació antidopatge si competeixes.</p></div>' +
    SUPPS.map(function(x){ return '<div class="card"><div class="row" style="justify-content:space-between;flex-wrap:wrap"><h3>' + x[0] + '</h3>' + evBadge(x[1]) + '</div><p class="small">' + x[2] + '</p><button type="button" class="link" data-act="sources" data-keys="' + x[3].join(',') + '" data-ev="' + x[1] + '">Fonts ›</button></div>'; }).join('') + '</div>';
}
function vCompra(){
  var list = S.shopping || [];
  return topbar('Llista de la compra', 'menjar') + '<div class="scroll"><h1>Llista de la compra</h1>' +
    (list.length ? '<div class="card"><div class="rows">' + list.map(function(x, i){ return '<label style="min-height:44px;cursor:pointer"><input type="checkbox" class="shop" data-i="' + i + '"' + (x.ok ? ' checked' : '') + '><span style="flex:1;' + (x.ok ? 'text-decoration:line-through;color:var(--muted)' : '') + '">' + esc(x.n) + '</span></label>'; }).join('') + '</div></div><button type="button" class="btn sm secondary" data-act="shopClear">Buidar la llista</button>'
      : '<div class="card" style="align-items:center;text-align:center">' + emptyArt('ring') + '<p class="small muted">Afegeix ingredients des de les receptes de la pantalla Menjar.</p><a class="btn sm" href="#menjar" style="max-width:240px">Veure receptes</a></div>') + '</div>';
}

/* ── Resum setmanal en format stories ── */
var storyI = 0, storyTimer = null;
function weekSummary(){
  var t = today(), m = monday(t), w = weekOf(t), st = w ? weekStats(w) : { planned: 0, done: 0, km: 0 };
  var rec = [], sl = [], meals = 0, full = 0;
  for (var d = 0; d < 7; d++){ var l = Lget(addDays(m, d)); var r = recScore(l.checkin); if (r != null) rec.push(r); if (l.checkin) sl.push(l.checkin.sleepH); if (l.meals) MEALS.forEach(function(mm){ var e = mealEval(l.meals[mm[0]]); if (e){ meals++; if (e[0] === 'Plat complet!') full++; } }); }
  var prevRec = []; for (var e2 = 7; e2 < 14; e2++){ var r2 = recScore(Lget(addDays(m, -14 + e2)).checkin); if (r2 != null) prevRec.push(r2); }
  var nw = w && S.plan.weeks[w.i + 1], key = nw ? nw.days.filter(Boolean).sort(function(a, b){ return (b.type === 'quality') - (a.type === 'quality') || b.km - a.km; })[0] : null;
  return { st: st, w: w, rec: avg(rec), prevRec: avg(prevRec), sleep: avg(sl), meals: meals, full: full, nw: nw, key: key, tip: tipToday() };
}
function vResum(){
  var x = weekSummary();
  var slides = [
    '<span class="label">Aquesta setmana</span><span class="num story-big">' + fmtNum(r1(x.st.km)) + '<small> km</small></span><p class="story-p">' + x.st.done + ' de ' + x.st.planned + ' sessions fetes.' + (x.st.planned && x.st.done >= x.st.planned ? ' Setmana completa!' : (x.st.done ? ' Cada sessió compta.' : '')) + '</p>',
    '<span class="label">Recuperació i son</span><span class="num story-big" style="color:var(--recovery)">' + (x.rec == null ? '–' : Math.round(x.rec)) + '</span><p class="story-p">Recuperació mitjana' + (x.prevRec != null && x.rec != null ? ' (' + (x.rec >= x.prevRec ? '+' : '') + Math.round(x.rec - x.prevRec) + ' respecte a la setmana anterior)' : '') + '. Has dormit ' + (x.sleep ? fmtNum(r1(x.sleep)) + ' h de mitjana.' : 'sense dades.') + '</p>',
    '<span class="label">Menjar</span><span class="num story-big" style="color:var(--carbs)">' + x.full + '<small> plats complets</small></span><p class="story-p">De ' + x.meals + ' àpats registrats.' + (x.meals ? ' Continua així.' : ' Prova de registrar-ne alguns la setmana que ve.') + '</p>',
    '<span class="label">La setmana que ve</span>' + (x.nw ? '<span class="num story-big">' + x.nw.km + '<small> km</small></span><p class="story-p">Fase: ' + esc(x.nw.phase) + (x.nw.rec ? ', setmana de descàrrega' : '') + '. Sessió clau: ' + esc(x.key ? x.key.title : '–') + '.</p>' : '<p class="story-p">Setmana de cursa. A gaudir-la!</p>') + '<p class="story-p small" style="opacity:.8">Consell: ' + esc(x.tip.t) + '</p>'
  ];
  storyI = clamp(storyI, 0, slides.length - 1);
  setTimeout(storyAuto, 0);
  return '<div class="story" id="story"><div class="sbars2">' + slides.map(function(_, i){ return '<i class="' + (i < storyI ? 'done' : (i === storyI ? 'on' : '')) + '"><b></b></i>'; }).join('') + '</div>' +
    '<div class="row" style="justify-content:space-between;padding:10px 16px 0">' + logo(28) + '<a class="icon-btn" href="#avui" aria-label="Tancar"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></a></div>' +
    '<div class="story-body">' + slides[storyI] + '</div><button type="button" class="story-tap l" data-act="story" data-v="-1" aria-label="Anterior"></button><button type="button" class="story-tap r" data-act="story" data-v="1" aria-label="Següent"></button>' +
    (storyI === slides.length - 1 ? '<div style="padding:0 20px calc(var(--sab) + 24px);display:flex;flex-direction:column;gap:10px;position:relative;z-index:3"><button type="button" class="btn" data-act="shareCard" data-v="setmana">Compartir la setmana</button><a class="btn secondary" href="#avui">Tancar</a></div>' : '') + '</div>';
}
function storyAuto(){ clearTimeout(storyTimer); if (lastName !== 'resum' || storyI >= 3) return; storyTimer = setTimeout(function(){ if (lastName === 'resum'){ storyI++; route(); } }, 6000); }

/* ── Diari i lesions ── */
function vDiari(){
  var t = today(), list = Object.keys(S.logs || {}).filter(function(d){ return S.logs[d].diary; }).sort().reverse();
  return topbar('Diari', 'perfil') + '<div class="scroll"><h1>Diari</h1><div class="card"><span class="label">Nota d’avui</span><label class="field"><textarea id="diary" placeholder="Com ha anat el dia? Què has notat?">' + esc(Lget(t).diary || '') + '</textarea></label><button type="button" class="btn sm" data-act="diarySave">Desar</button></div>' +
    list.filter(function(d){ return d !== t; }).slice(0, 30).map(function(d){ return '<div class="card" style="gap:6px"><span class="label">' + fmtLong(d) + '</span><p class="small">' + esc(S.logs[d].diary) + '</p></div>'; }).join('') + '</div>';
}
function vLesions(){
  var ev = Object.keys(S.logs || {}).filter(function(d){ var c = S.logs[d].checkin; return c && c.pain; }).sort().reverse(), by = {};
  ev.forEach(function(d){ var c = S.logs[d].checkin, z = c.painZone || 'Sense zona'; (by[z] = by[z] || []).push([d, c.pain]); });
  return topbar('Molèsties', 'perfil') + '<div class="scroll"><h1>Historial de molèsties</h1>' +
    (ev.length ? Object.keys(by).map(function(z){ return '<div class="card"><div class="row" style="justify-content:space-between"><h3>' + esc(z) + '</h3><span class="muted xs">' + by[z].length + ' dies</span></div><div class="rows">' + by[z].slice(0, 8).map(function(x){ return '<div><span style="flex:1">' + fmtLong(x[0]) + '</span><span class="xs" style="color:' + (x[1] >= 2 ? 'var(--down)' : 'var(--muted)') + '">' + ['', 'Lleu', 'Moderat', 'Fort'][x[1]] + '</span></div>'; }).join('') + '</div>' + (by[z].length >= 3 ? '<p class="small" style="color:var(--ev-mod)">Aquesta molèstia es repeteix. Et recomanem consultar un fisioterapeuta.</p>' : '') + '</div>'; }).join('')
      : '<div class="card" style="align-items:center;text-align:center">' + emptyArt('ring') + '<p class="small muted">Cap molèstia registrada. Que duri!</p></div>') + '</div>';
}

/* ── Moure i intercanviar sessions ── */
var sessionForBase = sessionFor;
sessionFor = function(date){
  var mv = S && S.moves && S.moves[date], s;
  if (mv){ s = sessionForBase(mv.from); if (s){ s = JSON.parse(JSON.stringify(s)); s.moved = mv.from; if (mv.kind === 'swap' && s.type === 'rest') s.title = 'Descans (intercanviat)'; } }
  else s = sessionForBase(date);
  if (!s) return s;
  if (S.moves && !mv){ var out = Object.keys(S.moves).filter(function(k){ return S.moves[k].from === date && S.moves[k].kind === 'move'; })[0]; if (out) return { type: 'rest', title: 'Sessió moguda al ' + fmtDay(out), km: 0, min: 0, blocks: [], why: 'Has mogut aquesta sessió a un altre dia.', src: ['polar'], ev: 'moderada', movedTo: out }; }
  var p = S.profile;
  if (p.lighterWeek && monday(date) === p.lighterWeek && s.km && s.type !== 'race'){ s = JSON.parse(JSON.stringify(s)); s.km = Math.max(3, Math.round(s.km * 0.85)); s.min = Math.round(s.min * 0.85); s.note = (s.note ? s.note + ' ' : '') + 'Setmana un 15 % més lleugera, tal com vas acceptar.'; }
  return s;
};
function missedSession(){
  var t = today(), y = addDays(t, -1), s = sessionFor(y), l = Lget(y);
  if (!s || s.type === 'rest' || s.type === 'race' || l.done || l.skipped || l.missHandled || !weekOf(y)) return null;
  return { date: y, s: s };
}
function nextFree(from){
  var end = addDays(monday(from), 6);
  for (var d = addDays(from, 1); d <= end && d < S.profile.raceDate; d = addDays(d, 1)){ var s = sessionFor(d); if ((!s || s.type === 'rest') && !(S.moves || {})[d] && addDays(d, 1) !== S.profile.raceDate){ var nx = sessionFor(addDays(d, 1)); if (!nx || nx.type !== 'quality' && nx.type !== 'long' || true) return d; } }
  return null;
}
var vAvuiBase = vAvui;
vAvui = function(){
  var h = vAvuiBase(), ms = avuiOff === 0 ? missedSession() : null;
  if (ms){
    var nf = nextFree(today());
    var card = '<div class="card accent missed"><span class="label" style="color:var(--brand)">Ahir</span><h3>No vas registrar «' + esc(ms.s.title) + '»</h3><p class="small muted">Què vols fer?</p><div style="display:flex;flex-direction:column;gap:8px">' +
      (ms.s.type !== 'easy' && nf ? '<button type="button" class="btn sm" data-act="missMove" data-date="' + ms.date + '" data-to="' + nf + '">Moure-la al ' + fmtDay(nf).toLowerCase() + '</button>' : '') +
      '<a class="btn sm secondary" href="#sessio/' + ms.date + '">La vaig fer: registrar-la</a><button type="button" class="btn sm secondary" data-act="missLeave" data-date="' + ms.date + '">Deixar-la estar</button></div>' +
      (ms.s.type === 'easy' ? '<p class="muted xs">Era un rodatge suau: no cal recuperar-lo.</p>' : '') + '</div>';
    var k = h.indexOf('<a class="card tap plan"'); if (k < 0) k = h.indexOf('<div class="wgrid">');
    h = k > 0 ? h.slice(0, k) + card + h.slice(k) : h;
  }
  return h;
};

/* ═══ src/4-v4.2/5-assistent-pantalles.js ═══ */
/* Kalyos · Versió 4.2 · assistent, mites, compartir, privadesa, medalles, progrés i perfil. */
/* ── Resultats dels assistents: més preguntes, mites, qüestionari ── */
SRC.ioc = SRC.ioc || { t: 'IOC consensus statement: dietary supplements and the high-performance athlete.', c: 'Maughan RJ, Burke LM, Dvorak J, et al. Br J Sports Med. 2018;52(7):439-455. PMID: 29540367', u: 'https://pubmed.ncbi.nlm.nih.gov/29540367/' };
SRC.reds = { t: 'IOC consensus statement on Relative Energy Deficiency in Sport (REDs) 2023.', c: 'Mountjoy M, Ackerman KE, Bailey DM, et al. Br J Sports Med. 2023;57(17):1073-1097. PMID: 37752011', u: 'https://pubmed.ncbi.nlm.nih.gov/37752011/' };
SRC.hydr = { t: 'American College of Sports Medicine position stand. Exercise and fluid replacement.', c: 'Sawka MN, Burke LM, Eichner ER, et al. Med Sci Sports Exerc. 2007;39(2):377-390. PMID: 17277604', u: 'https://pubmed.ncbi.nlm.nih.gov/17277604/' };
SRC.stretch = { t: 'Stretching to prevent or reduce muscle soreness after exercise.', c: 'Herbert RD, de Noronha M, Kamper SJ. Cochrane Database Syst Rev. 2011;(7):CD004577. PMID: 21735398', u: 'https://pubmed.ncbi.nlm.nih.gov/21735398/' };
var cap1 = function(s){ return s.charAt(0).toUpperCase() + s.slice(1); };
var KB_EXTRA = [
  { id: 'hydr', k: ['aigua', 'hidrat', 'beure', 'set', 'sals', 'sodi'], q: 'Quanta aigua he de beure quan corro?', ev: 'alta', src: ['hydr'], a: 'Beure segons la set funciona bé en la majoria de sessions. L’objectiu és no perdre més d’un 2 % del pes corporal en suor. En sessions de més d’una hora amb calor, les begudes amb sal ajuden.', you: function(){ var w = S.profile.weight || 65; return 'Per a tu, un 2 % del pes són uns ' + fmtNum(r1(w * 0.02)) + ' kg. Pesa’t abans i després d’una tirada llarga per saber quant suaes.'; } },
  { id: 'stretch', k: ['estirament', 'estirar', 'agulletes', 'flexibilitat'], q: 'Els estiraments eviten les agulletes?', ev: 'alta', src: ['stretch', 'strength'], a: 'No. Els estiraments abans o després de córrer gairebé no redueixen les agulletes. Per prevenir lesions, el que té més evidència és la força.', you: function(){ return 'Si t’agrada estirar, fes-ho, però no et saltis la força de 20 minuts del pla.'; } },
  { id: 'iron', k: ['ferro', 'anemia', 'cansament', 'ferritina'], q: 'He de prendre ferro?', ev: 'alta', src: ['ioc'], a: 'Només si una analítica mostra un dèficit. Les corredores hi tenen més risc per la menstruació. Un excés de ferro és perjudicial, així que no en prenguis pel teu compte.', you: function(){ return S.profile.cycle ? 'Com que tens la regla, si et notes cansada sense motiu, demana una analítica amb ferritina.' : 'Si et notes cansat sense motiu durant setmanes, demana una analítica.'; } },
  { id: 'reds', k: ['energia', 'menjar poc', 'deficit', 'reds', 'regla', 'amenorrea'], q: 'Què passa si menjo poc i entreno molt?', ev: 'alta', src: ['reds'], a: 'Si menges menys del que gastes durant molt de temps, el cos estalvia energia: pots perdre la regla, debilitar els ossos, lesionar-te més i rendir pitjor. Se’n diu deficiència relativa d’energia en l’esport.', you: function(){ return 'Si et passa alguna d’aquestes coses, consulta un dietista-nutricionista o un metge de l’esport.'; } },
  { id: 'night', k: ['nit', 'sopar', 'tard', 'dormir', 'abans de dormir'], q: 'Què sopo si entreno al vespre?', ev: 'moderada', src: ['protein', 'nutri'], a: 'Un sopar amb hidrats, proteïna i verdura ajuda a recuperar i no perjudica el son. Evita els àpats molt grassos just abans d’anar a dormir.', you: function(){ return 'Per exemple: ' + food('post') + '.'; } },
  { id: 'fasted', k: ['deju', 'dejú', 'sense esmorzar', 'mati', 'matí'], q: 'Puc córrer en dejú?', ev: 'moderada', src: ['carbs'], a: 'Per a rodatges suaus i curts, sí, si et trobes bé. Per a sèries o tirades llargues, millor menjar abans: rendiràs més i et recuperaràs millor.', you: function(){ var s = sessionFor(today()); return s && (s.type === 'quality' || s.type === 'long') ? 'Avui tens una sessió exigent: menja una mica abans.' : 'Avui pots fer-ho si et ve de gust.'; } },
  { id: 'alc', k: ['alcohol', 'cervesa', 'vi', 'festa'], q: 'L’alcohol afecta la recuperació?', ev: 'moderada', src: ['sleep'], a: 'Sí. Empitjora la qualitat del son i pot alentir la recuperació muscular, sobretot si en beus molt després d’entrenar.', you: function(){ return 'Si beus, fes-ho lluny de les sessions clau i beu aigua.'; } },
  { id: 'shoes', k: ['sabatilles', 'calçat', 'placa', 'carboni'], q: 'Les sabatilles amb placa de carboni ajuden?', ev: 'moderada', src: ['polar'], a: 'Les sabatilles amb placa i escuma nova milloren l’economia de cursa uns pocs punts percentuals en molts corredors. Per entrenar cada dia no calen.', you: function(){ return 'Si en vols, prova-les en una tirada llarga abans de la cursa.'; } },
  { id: 'cold', k: ['fred', 'gel', 'bany', 'crioterapia'], q: 'Els banys de gel ajuden a recuperar?', ev: 'moderada', src: ['sleep'], a: 'Poden reduir les molèsties a curt termini, però si en fas sovint després de la força poden frenar una part de l’adaptació. Dormir bé és el que més ajuda.', you: function(){ return 'No són necessaris. Si en vols fer, reserva’ls per a després de la cursa.'; } },
  { id: 'pain', k: ['dolor', 'genoll', 'tibia', 'molestia', 'molèstia'], q: 'Puc córrer amb una molèstia?', ev: 'moderada', src: ['strength', 'progress'], a: 'Si el dolor és lleu, no canvia la manera de córrer i no empitjora durant la sessió, normalment es pot córrer suau. Si és fort, empitjora o dura més de 3 dies, para i consulta un fisioterapeuta.', you: function(){ var c = Lget(today()).checkin; return c && c.pain ? 'Avui has indicat dolor: el pla ja t’ha proposat ajustar la sessió.' : 'Avui no has indicat dolor.'; } },
  { id: 'warm', k: ['escalfar', 'escalfament', 'abans de correr'], q: 'Per què he d’escalfar abans de les sèries?', ev: 'moderada', src: ['polar'], a: 'L’escalfament puja la temperatura dels músculs i prepara el cor i els pulmons. A les sèries, ajuda a arribar al ritme sense que la primera repetició et costi el doble.', you: function(){ return 'Al mode en directe de les sessions de qualitat tens un escalfament guiat.'; } },
  { id: 'heat', k: ['calor', 'estiu', 'temperatura'], q: 'Com corro quan fa calor?', ev: 'alta', src: ['hydr'], a: 'Amb calor el cor treballa més al mateix ritme. Corre a primera hora, baixa el ritme i guia’t per les sensacions. Beu i afegeix sal a les sessions llargues.', you: function(){ return 'Si fa calor, és normal que els ritmes suaus et surtin uns segons més lents.'; } },
  { id: 'veg', k: ['vegetaria', 'vega', 'vegetarià', 'vegà', 'proteina vegetal'], q: 'Puc rendir bé sent vegetarià o vegà?', ev: 'moderada', src: ['nutri', 'protein'], a: 'Sí, si l’alimentació està ben planificada. Cal vigilar la proteïna, el ferro, el calci i la vitamina B12, que en una dieta vegana s’ha de suplementar.', you: function(){ return S.profile.diet === 'vegana' ? 'Com que menges vegà, assegura’t que prens vitamina B12.' : 'Si ho fas, combina llegums i cereals i parla amb un dietista-nutricionista.'; } },
  { id: 'carbload', k: ['carrega', 'càrrega', 'carbo loading', 'abans de la cursa'], q: 'Què és la càrrega d’hidrats?', ev: 'alta', src: ['carbs'], a: 'Menjar unes 10–12 g d’hidrats per kg durant 36–48 hores abans d’una cursa de més de 90 minuts. Omple els dipòsits de glucogen i ajuda a mantenir el ritme al final.', you: function(){ return S.profile.race === '21K' || S.profile.race === '42K' ? 'Per a la teva cursa té sentit. Al pla de cursa en tens exemples.' : 'Per a un ' + RACE_LABEL[S.profile.race] + ' no cal: n’hi ha prou amb menjar normal i ric en hidrats el dia abans.'; } },
  { id: 'gi', k: ['estomac', 'estómac', 'panxa', 'diarrea', 'gels'], q: 'Els gels em fan mal de panxa. Què faig?', ev: 'moderada', src: ['carbs'], a: 'L’intestí s’entrena. Pren hidrats a les tirades llargues de manera regular, començant per poca quantitat, i ves pujant. Evita la fibra i el greix abans de córrer.', you: function(){ return 'Prova a la teva pròxima tirada llarga amb mig gel cada 30 minuts.'; } },
  { id: 'rest', k: ['descans', 'dia lliure', 'no correr'], q: 'Per què hi ha dies de descans?', ev: 'moderada', src: ['polar', 'progress'], a: 'És quan el cos s’adapta a l’entrenament. Sense descans, l’esforç s’acumula i augmenta el risc de lesió.', you: function(){ return 'Pots caminar o fer mobilitat suau els dies de descans.'; } },
  { id: 'hr', k: ['pulsacions', 'pols', 'freqüència', 'frequencia', 'cardio'], q: 'Què em diu el pols en repòs?', ev: 'baixa', src: ['srpe'], a: 'Si el pols en repòs del matí està clarament per sobre del teu habitual diversos dies, pot indicar cansament, estrès o que estàs a punt de posar-te malalt. Un sol dia no vol dir res.', you: function(){ var v = []; for (var i = 0; i < 14; i++){ var c = Lget(addDays(today(), -i)).checkin; if (c && c.rhr) v.push(Number(c.rhr)); } return v.length ? 'El teu pols mitjà dels últims dies és de ' + Math.round(avg(v)) + ' pulsacions.' : 'Pots apuntar el pols al check-in per veure la teva tendència.'; } },
  { id: 'weight', k: ['pes', 'aprimar', 'perdre pes', 'greix', 'composicio'], q: 'Puc perdre pes mentre preparo una cursa?', ev: 'moderada', src: ['wloss', 'reds'], a: 'Es pot, però a poc a poc: com a molt mig quilo per setmana, amb prou proteïna i sense retallar mai els dies intensos. Si baixes massa ràpid, perds múscul i rendiment.', you: function(){ return S.profile.bodyGoal ? 'Tens activat un objectiu de pes: la pantalla Menjar ja ho té en compte.' : 'Si ho vols, pots activar-ho al perfil. Et recomanem fer-ho amb un dietista-nutricionista.'; } },
  { id: 'women', k: ['dona', 'corredora', 'menstrual', 'anticonceptius'], q: 'Les dones han d’entrenar diferent?', ev: 'moderada', src: ['cycle', 'reds'], a: 'Els principis d’entrenament són els mateixos. La fase del cicle té un efecte petit i molt variable en el rendiment, per això Kalyos s’adapta als símptomes i no a la fase.', you: function(){ return S.profile.cycle ? 'Al registre del cicle pots apuntar com et trobes cada dia.' : 'Si tens la regla, pots activar el seguiment del cicle al perfil.'; } }
];
KB_EXTRA.forEach(function(e){ if (!KB.some(function(x){ return x.id === e.id; })) KB.push(e); });
TOPICS = [['Entrenament', ['z2', 'prog', 'taper', 'inj', 'warm', 'rest', 'pain']], ['Menjar', ['pre', 'post', 'prot', 'dur', 'caf', 'hydr', 'carbload', 'gi', 'fasted', 'night', 'veg', 'weight']], ['Descans', ['sleep', 'cold', 'alc', 'hr']], ['Salut', ['iron', 'reds', 'women', 'cyc']], ['Material', ['shoes', 'heat']]];
var MYTHS = [
  ['Els estiraments eviten les lesions.', 'Fals. La força és el que té més evidència per prevenir lesions.', 'stretch'],
  ['Si no sues, no t’has esforçat.', 'Fals. La suor depèn sobretot de la calor i de cada persona.', 'hydr'],
  ['Els hidrats engreixen.', 'Fals. Són el combustible principal de les sessions intenses. El que compta és el total del dia.', 'carbs'],
  ['Cal córrer cada dia per millorar.', 'Fals. El descans és quan el cos s’adapta.', 'polar'],
  ['La proteïna només cal si fas peses.', 'Fals. Els corredors en necessiten 1,4–2,0 g/kg per recuperar-se.', 'protein'],
  ['Perdre la regla és normal si entrenes molt.', 'Fals. Pot ser un senyal de poca energia. Consulta un professional.', 'reds']
];
var QUIZ = [
  ['Quanta cafeïna millora el rendiment?', ['1 mg/kg', '3–6 mg/kg', '12 mg/kg'], 1, 'caf'],
  ['Quants hidrats per hora en una tirada de 2 hores?', ['Cap', '30–60 g', '150 g'], 1, 'dur'],
  ['Què prevé més les lesions?', ['Estirar', 'La força', 'Les sabatilles'], 1, 'inj'],
  ['Quant pot pujar el volum d’una setmana a l’altra?', ['Al voltant d’un 10 %', 'Un 50 %', 'El doble'], 0, 'prog'],
  ['Quina proteïna necessita un corredor?', ['0,5 g/kg', '1,4–2,0 g/kg', '4 g/kg'], 1, 'prot'],
  ['Com s’ha de fer la majoria del volum?', ['A ritme suau', 'A ritme de cursa', 'Molt ràpid'], 0, 'z2'],
  ['Quan cal beure?', ['Segons la set', 'Mai durant la sessió', '2 litres cada hora'], 0, 'hydr'],
  ['Què passa si menges poc durant mesos?', ['Res', 'Rendeixes més', 'Risc per a la salut i el rendiment'], 2, 'reds'],
  ['Quan es fa la càrrega d’hidrats?', ['El mateix matí', '1–2 dies abans', 'Una setmana abans'], 1, 'carbload']
];
function weekQuiz(){ var wk = Math.floor(daysBetween('2026-01-05', today()) / 7); var o = []; for (var i = 0; i < 3; i++) o.push(QUIZ[(wk * 3 + i) % QUIZ.length]); return o; }
var quizState = null;
function findAnswer(text){
  var n = norm(text), toks = n.split(/[^a-z0-9]+/).filter(function(x){ return x.length > 2; }), best = null, sc = 0;
  KB.forEach(function(e){
    var x = 0;
    e.k.forEach(function(k){ var nk = norm(k); if (n.indexOf(nk) >= 0) x += 3; else if (toks.some(function(t){ return t.length > 3 && (nk.indexOf(t.slice(0, 4)) === 0 || t.indexOf(nk.slice(0, 4)) === 0); })) x += 1; });
    norm(e.q).split(/[^a-z0-9]+/).forEach(function(w){ if (w.length > 4 && toks.indexOf(w) >= 0) x += 1; });
    if (x > sc){ sc = x; best = e; }
  });
  return sc >= 1 ? best : null;
}
function shortA(a){ var m = /^(.+?[.!?])\s(.+)$/.exec(a); return m ? [m[1], m[2]] : [a, '']; }
function vIA(){
  var kb = function(id){ return KB.filter(function(x){ return x.id === id; })[0]; };
  UI.favs = UI.favs || [];
  var msgs = chat.map(function(c){
    var u = '<div class="bubble">' + esc(c.q) + '</div>', av = '<div class="row" style="gap:8px;align-items:center">' + logo(24) + '<span class="xs muted">Kalyos</span></div>';
    if (c.pending) return u + av + '<div class="card skel"><i style="width:92%"></i><i style="width:80%"></i><i style="width:64%"></i></div>';
    if (!c.id) return u + av + '<div class="card"><p style="font-size:16px;line-height:24px">Encara no tinc una resposta verificada per a aquesta pregunta. A l’app final buscaré a la biblioteca de fonts aprovades i, si no hi ha prou evidència, t’ho diré clarament.</p>' + evBadge('baixa') + '<span class="xs muted">Prova amb paraules com: hidrats, son, cafeïna, ferro, calor.</span></div>';
    var e = kb(c.id), sa = shortA(e.a), fav = UI.favs.indexOf(e.id) >= 0;
    return u + av + '<div class="card" style="gap:12px"><p style="font-size:17px;line-height:25px;font-weight:600">' + esc(sa[0]) + '</p>' + (sa[1] ? '<details><summary class="link" style="min-height:32px">Més detall</summary><p style="font-size:15px;line-height:22px;margin-top:6px">' + esc(sa[1]) + '</p></details>' : '') +
      '<div style="display:flex;flex-direction:column;gap:6px;padding:12px;border-radius:14px;background:var(--raised)"><span class="label">Què vol dir per a tu</span><span style="font-size:15px;line-height:22px">' + esc(e.you()) + '</span></div>' +
      '<div class="row" style="justify-content:space-between;flex-wrap:wrap">' + evBadge(e.ev) + '<button type="button" class="link" data-act="sources" data-keys="' + e.src.join(',') + '" data-ev="' + e.ev + '">Veure fonts (' + e.src.length + ') ›</button></div>' +
      '<div class="row" style="justify-content:space-between"><span class="xs muted">Revisat el ' + REVIEWED + '</span><button type="button" class="link xs" style="min-height:32px" data-act="fav" data-id="' + e.id + '" aria-pressed="' + fav + '">' + (fav ? '★ Desada' : '☆ Desar') + '</button></div>' +
      '<button type="button" class="link" style="color:var(--muted);font-weight:500;font-size:13px;text-decoration:underline" data-act="report">Aquesta resposta no és correcta</button></div>';
  }).join('');
  var dayQ = KB[daysBetween('2026-01-01', today()) % KB.length];
  var start = chat.length ? '' : '<div class="row" style="gap:12px;align-items:center">' + logo(40) + '<div><h2>Pregunta a Kalyos</h2><p class="muted xs">Només respostes amb fonts aprovades · ' + KB.length + ' temes</p></div></div>' +
    '<button type="button" class="card tap accent" data-act="ask" data-id="' + dayQ.id + '" style="text-align:left"><span class="label" style="color:var(--brand)">Pregunta del dia</span><span style="font-weight:600;font-size:16px">' + esc(dayQ.q) + '</span></button>' +
    (UI.favs.length ? '<div class="card"><span class="label">Les teves desades</span><div class="chips">' + UI.favs.map(function(id){ var e = kb(id); return e ? '<button type="button" class="chip" data-act="ask" data-id="' + id + '" style="font-size:13px">★ ' + esc(e.q) + '</button>' : ''; }).join('') + '</div></div>' : '') +
    '<div class="grid2"><button type="button" class="card tap tool" data-act="quiz">' + sIcon('quality', 22, 'var(--brand)') + '<span style="font-weight:600">Qüestionari de la setmana</span><span class="xs muted">3 preguntes' + (UI.quizWeek === monday(today()) ? ' · fet' : '') + '</span></button><a class="card tap tool" href="#mites">' + sIcon('rest', 22, 'var(--cycle)') + '<span style="font-weight:600">Mites</span><span class="xs muted">Gira les targetes</span></a></div>' +
    TOPICS.map(function(tp){ return '<div class="card"><span class="label">' + tp[0] + '</span><div class="chips">' + tp[1].map(function(id){ var e = kb(id); return e ? '<button type="button" class="chip" data-act="ask" data-id="' + id + '" style="font-size:13px;text-align:left;height:auto;min-height:40px;padding:8px 14px;line-height:18px">' + esc(e.q) + '</button>' : ''; }).join('') + '</div></div>'; }).join('') +
    '<a class="link" href="#privacitat" style="align-self:center">Com funciona l’assistent ›</a>';
  var sugg = chat.length ? '<div class="chips">' + KB.filter(function(e){ return !chat.some(function(c){ return c.id === e.id; }); }).slice(0, 3).map(function(e){ return '<button type="button" class="chip" data-act="ask" data-id="' + e.id + '" style="font-size:13px">' + esc(e.q) + '</button>'; }).join('') + '</div>' : '';
  return '<div class="top"><a href="#' + prev + '" class="link" style="font-size:15px;padding:0 8px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>Tornar</a><div class="t">Pregunta a Kalyos</div></div>' +
    '<div class="scroll" id="chat" style="padding-top:16px;gap:14px;padding-bottom:16px">' + start + msgs + sugg + '</div>' +
    '<form id="askForm" class="askbar"><label><input type="text" id="askInput" placeholder="Escriu una pregunta" aria-label="Escriu una pregunta" autocomplete="off"></label>' +
    '<button type="submit" aria-label="Enviar"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button></form>';
}
function vMites(){
  return topbar('Mites', 'ia') + '<div class="scroll"><h1>Mite o realitat?</h1><p class="muted small">Toca cada targeta per girar-la.</p>' +
    MYTHS.map(function(m, i){ return '<button type="button" class="flip" data-act="flip" aria-pressed="false"><span class="flip-in"><span class="flip-f card"><span class="label">Mite ' + (i + 1) + '</span><span style="font-weight:600;font-size:17px;line-height:24px">«' + esc(m[0]) + '»</span><span class="xs muted">Toca per veure la resposta</span></span><span class="flip-b card accent" aria-hidden="true"><span class="label" style="color:var(--brand)">Resposta</span><span style="font-size:15px;line-height:22px">' + esc(m[1]) + '</span></span></span></button>'; }).join('') + '</div>';
}
function quizHtml(){
  var q = quizState.qs[quizState.i];
  if (!q){ UI.quizWeek = monday(today()); uiSave(); return '<div style="display:flex;flex-direction:column;gap:14px;align-items:center;text-align:center"><span class="num" style="font-size:56px;line-height:1;color:var(--brand)">' + quizState.ok + '/3</span><p class="small">' + (quizState.ok === 3 ? 'Perfecte!' : 'Cada setmana n’hi ha de noves.') + '</p><button type="button" class="btn" data-act="closeSheet">Tancar</button></div>'; }
  return '<div style="display:flex;flex-direction:column;gap:12px"><span class="xs muted">Pregunta ' + (quizState.i + 1) + ' de 3</span><h3>' + esc(q[0]) + '</h3>' + q[1].map(function(o, k){ var cls = quizState.ans == null ? 'secondary' : (k === q[2] ? 'ok' : (k === quizState.ans ? 'danger' : 'secondary')); return '<button type="button" class="btn ' + cls + '" data-act="quizAns" data-v="' + k + '"' + (quizState.ans != null ? ' disabled' : '') + '>' + esc(o) + '</button>'; }).join('') +
    (quizState.ans != null ? '<button type="button" class="link" data-act="ask" data-id="' + q[3] + '">Per què? ›</button><button type="button" class="btn" data-act="quizNext">Següent</button>' : '') + '</div>';
}

/* ── Targetes per compartir (9:16) ── */
function shareCanvas(kind){
  var c = document.createElement('canvas'); c.width = 1080; c.height = 1920; var x = c.getContext('2d');
  var g = x.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#16203F'); g.addColorStop(1, '#0A0B0D'); x.fillStyle = g; x.fillRect(0, 0, 1080, 1920);
  var p = S.profile, big = '', unit = '', l1 = '', l2 = '';
  if (kind === 'sessio'){ var d = Lget(today()).done || {}; var s = sessionFor(today()); big = fmtNum(d.km || 0); unit = 'km'; l1 = s ? s.title : 'Sessió'; l2 = (d.min || 0) + ' min · esforç ' + (d.rpe || '–') + '/10'; }
  else if (kind === 'setmana'){ var w = weekOf(today()), st = w ? weekStats(w) : { km: 0, done: 0, planned: 0 }; big = fmtNum(r1(st.km)); unit = 'km'; l1 = 'La meva setmana'; l2 = st.done + ' de ' + st.planned + ' sessions'; }
  else if (kind === 'cursa'){ big = p.raceResult || '–'; unit = ''; l1 = RACE_LABEL[p.race]; l2 = fmtLong(p.raceDate); }
  else { var md = medalsList().filter(function(m){ return m.ok; }).pop(); big = '★'; unit = ''; l1 = md ? md.t : 'Medalla'; l2 = 'Nova medalla a Kalyos'; }
  x.fillStyle = '#5A7DF0'; x.beginPath(); x.arc(540, 820, 330, 0, Math.PI * 2); x.lineWidth = 34; x.strokeStyle = '#5A7DF0'; x.stroke();
  x.textAlign = 'center'; x.fillStyle = '#F2F4F7';
  x.font = '600 ' + (String(big).length > 5 ? 150 : 230) + 'px "Barlow Condensed", Inter, sans-serif'; x.fillText(big, 540, 880);
  if (unit){ x.font = '500 64px Inter, sans-serif'; x.fillStyle = '#A7ADB6'; x.fillText(unit, 540, 980); }
  x.fillStyle = '#F2F4F7'; x.font = '700 76px Inter, sans-serif'; x.fillText(l1.length > 26 ? l1.slice(0, 25) + '…' : l1, 540, 1340);
  x.fillStyle = '#A7ADB6'; x.font = '500 52px Inter, sans-serif'; x.fillText(l2, 540, 1430);
  x.fillStyle = '#F2F4F7'; x.font = '700 60px Inter, sans-serif'; x.fillText('Kalyos', 540, 1780);
  return c;
}
function shareSheet(kind){
  var c = shareCanvas(kind), url = c.toDataURL('image/png');
  openSheet('Compartir', '<div style="display:flex;flex-direction:column;gap:12px;align-items:center"><img src="' + url + '" alt="Targeta per compartir" style="width:58%;border-radius:16px;box-shadow:0 8px 30px rgba(0,0,0,.4)"><div class="chips" style="justify-content:center">' + [['sessio', 'Sessió'], ['setmana', 'Setmana'], ['medalla', 'Medalla'], ['cursa', 'Cursa']].map(function(k){ return '<button type="button" class="chip" data-act="shareCard" data-v="' + k[0] + '" aria-pressed="' + (k[0] === kind) + '">' + k[1] + '</button>'; }).join('') + '</div><button type="button" class="btn" data-act="shareGo" data-v="' + kind + '">Compartir a les stories</button><p class="muted xs">Format 9:16. Si el mòbil no permet compartir des d’aquí, mantén premuda la imatge per desar-la.</p></div>');
}

/* ── Pantalles: privadesa, informe, qui som, FAQ, resultats ── */
function vPrivacitat(){
  return topbar('Privadesa i IA', 'perfil') + '<div class="scroll"><h1>Les teves dades</h1>' +
    '<div class="card"><span class="label">Què guardem</span><p class="small">En aquest prototip, tot es guarda només al teu mòbil. A l’app final, les dades de salut (son, dolor, cicle) es xifraran i mai es vendran ni es faran servir per a publicitat.</p></div>' +
    '<div class="card"><span class="label">Què pots fer</span><p class="small">Descarregar-les, copiar-ne una còpia de seguretat, importar-les en un altre mòbil o esborrar-les quan vulguis, des del perfil.</p><button type="button" class="btn sm secondary" data-act="backup">Còpia de seguretat</button></div>' +
    '<div class="card"><span class="label">Com funciona l’assistent</span><p class="small">Les respostes surten d’una biblioteca de textos basats en estudis científics (sobretot de PubMed). L’assistent no s’inventa res: si no té resposta verificada, t’ho diu. Cada resposta mostra el nivell d’evidència i les fonts.</p><p class="small muted">Última revisió: ' + REVIEWED + '.</p></div>' +
    '<div class="card"><span class="label">No és un producte sanitari</span><p class="small">Kalyos no diagnostica ni tracta malalties. Davant de dolor persistent o qualsevol dubte de salut, consulta un professional.</p></div></div>';
}
function reportText(){
  var p = S.profile, t = today(), w = weekOf(t), lines = [], km = 0, n = 0, rpe = [], rec = [], pains = [];
  for (var i = 0; i < 14; i++){ var d = addDays(t, -i), l = Lget(d); if (l.done){ n++; km += Number(l.done.km) || 0; rpe.push(l.done.rpe); } var r = recScore(l.checkin); if (r != null) rec.push(r); if (l.checkin && l.checkin.pain) pains.push(fmtDay(d) + ' (' + (l.checkin.painZone || 'sense zona') + ')'); }
  lines.push('Informe Kalyos · ' + (p.name || 'Corredor/a') + ' · ' + fmtLong(t));
  lines.push('Objectiu: ' + RACE_LABEL[p.race] + ' el ' + fmtLong(p.raceDate) + (w ? ' · setmana ' + (w.i + 1) + ' de ' + S.plan.n + ' (' + w.phase + ')' : ''));
  lines.push('Últims 14 dies: ' + n + ' sessions, ' + fmtNum(r1(km)) + ' km, esforç mitjà ' + (rpe.length ? fmtNum(r1(avg(rpe))) : '–') + '/10.');
  lines.push('Recuperació mitjana: ' + (rec.length ? Math.round(avg(rec)) : '–') + '/100.');
  lines.push('Molèsties: ' + (pains.length ? pains.join(', ') : 'cap') + '.');
  var meals = 0, full = 0; for (var j = 0; j < 7; j++){ var lm = Lget(addDays(t, -j)).meals; if (lm) MEALS.forEach(function(m){ var e = mealEval(lm[m[0]]); if (e){ meals++; if (e[0] === 'Plat complet!') full++; } }); }
  lines.push('Menjar (7 dies): ' + meals + ' àpats registrats, ' + full + ' complets.');
  return lines.join('\n');
}
function vInforme(){ return topbar('Informe', 'progres') + '<div class="scroll"><h1>Informe per al teu entrenador o dietista</h1><div class="card"><pre class="report">' + esc(reportText()) + '</pre></div><button type="button" class="btn" data-act="copyReport">Copiar l’informe</button><p class="muted xs">Envia’l per missatge o correu. No conté dades del cicle.</p></div>'; }
function vQuiSom(){
  return topbar('Qui som', 'perfil') + '<div class="scroll"><h1>Qui hi ha darrere de Kalyos</h1>' +
    [['P', 'Pau Comino', 'Fundador · Nutrició Humana i Dietètica'], ['?', 'Cofundador/a tècnic/a', 'Busquem CTO'], ['?', 'Científic/a de l’esport', 'Busquem soci/a'], ['?', 'Comitè científic', 'Dietistes, fisioterapeutes i metges de l’esport']].map(function(x){ return '<div class="card row" style="flex-direction:row;gap:14px;align-items:center"><span class="avatar" style="--ring:var(--brand)"><span>' + x[0] + '</span></span><div><b>' + esc(x[1]) + '</b><p class="xs muted">' + esc(x[2]) + '</p></div></div>'; }).join('') +
    '<div class="card"><span class="label">La nostra idea</span><p class="small">Una app que uneix entrenament, menjar i descans, amb ciència de veritat i sense obsessions amb el pes ni les calories.</p></div></div>';
}
var FAQ = [['Com es calcula la puntuació del dia?', 'Amb el check-in: son, cansament, cames, estrès i ànim. Si indiques dolor, baixa. Toca la puntuació a Avui per veure-ho en detall.'], ['Què passa si em salto una sessió?', 'L’endemà Kalyos et pregunta què vols fer: moure-la a un dia lliure o deixar-la estar.'], ['Puc canviar els dies d’entrenament?', 'Sí. A cada sessió tens «Canviar de dia», i al perfil pots canviar els dies de la setmana.'], ['Les dades són segures?', 'En aquest prototip només es guarden al teu mòbil. Pots esborrar-les quan vulguis.'], ['Necessito un rellotge?', 'No. Kalyos funciona amb el que li expliques. El rellotge serà un extra.'], ['Kalyos substitueix un dietista o un entrenador?', 'No. T’ajuda el dia a dia i et pot preparar un informe per compartir-lo amb ells.']];
function vFAQ(){ return topbar('Preguntes freqüents', 'perfil') + '<div class="scroll"><h1>Preguntes freqüents</h1>' + FAQ.map(function(f){ return '<details class="card"><summary style="font-weight:600;cursor:pointer;min-height:28px">' + esc(f[0]) + '</summary><p class="small" style="margin-top:8px">' + esc(f[1]) + '</p></details>'; }).join('') + '</div>'; }
function npsOf(list){ var v = list.map(function(x){ return x.answers && x.answers.nps; }).filter(function(x){ return x != null; }); if (!v.length) return null; var pro = v.filter(function(x){ return x >= 9; }).length, det = v.filter(function(x){ return x <= 6; }).length; return Math.round((pro - det) / v.length * 100); }
function vResultats(){
  var L0 = IV.list, n = L0.length, likes = {}, pay = {}, wu = [], tt = {};
  L0.forEach(function(x){ var a = x.answers || {}; (a.likes || []).forEach(function(k){ likes[k] = (likes[k] || 0) + 1; }); if (a.pay) pay[a.pay] = (pay[a.pay] || 0) + 1; if (a.wouldUse) wu.push(a.wouldUse); (x.tasks || []).forEach(function(tk){ if (tk.ms != null){ (tt[tk.i] = tt[tk.i] || []).push(tk.ms / 1000); } }); });
  var bar = function(obj, lab){ var mx = Math.max.apply(null, Object.keys(obj).map(function(k){ return obj[k]; }).concat([1])); return Object.keys(obj).sort(function(a, b){ return obj[b] - obj[a]; }).map(function(k){ return '<div class="hbar"><span class="small">' + esc(lab ? lab(k) : k) + '</span><i style="width:' + (obj[k] / mx * 100) + '%"></i><b class="num">' + obj[k] + '</b></div>'; }).join(''); };
  var nps = npsOf(L0);
  return topbar('Resultats', 'perfil') + '<div class="scroll"><h1>Resultats de les entrevistes</h1>' +
    (n ? '<div class="grid2"><div class="card" style="gap:4px"><span class="label">Entrevistes</span><span class="num" style="font-size:40px;line-height:1">' + n + '</span></div><div class="card" style="gap:4px"><span class="label">NPS</span><span class="num" style="font-size:40px;line-height:1;color:' + (nps == null ? 'var(--muted)' : (nps >= 30 ? 'var(--up)' : 'var(--ev-mod)')) + '">' + (nps == null ? '–' : nps) + '</span></div></div>' +
      '<div class="card"><span class="label">La farien servir (1–5)</span><span class="num" style="font-size:34px">' + (wu.length ? fmtNum(r1(avg(wu))) : '–') + '</span></div>' +
      '<div class="card"><span class="label">El que més agrada</span>' + (bar(likes) || '<p class="small muted">Sense dades</p>') + '</div>' +
      '<div class="card"><span class="label">Quant pagarien</span>' + (bar(pay, function(k){ var f = PAY.filter(function(p){ return p[0] === k; })[0]; return f ? f[1] : k; }) || '<p class="small muted">Sense dades</p>') + '</div>' +
      '<div class="card"><span class="label">Temps per tasca</span><div class="rows">' + IV_TASKS.map(function(tk, i){ var a = tt[i]; return '<div><span style="flex:1" class="small">' + esc(tk) + '</span><span class="num">' + (a ? Math.round(avg(a)) + ' s' : '–') + '</span></div>'; }).join('') + '</div></div>' +
      '<button type="button" class="btn sm secondary" data-act="ivCopy">Copiar totes les dades</button>'
      : '<div class="card" style="align-items:center;text-align:center">' + emptyArt('ring') + '<p class="small muted">Encara no hi ha entrevistes guardades.</p><a class="btn sm" href="#entrevista" style="max-width:240px">Començar-ne una</a></div>') + '</div>';
}

/* ── Entrevistes: tasques guiades i NPS ── */
var IV_TASKS = ['Troba quina sessió toca demà', 'Fes el check-in del matí', 'Mira què has de menjar abans d’entrenar', 'Pregunta a Kalyos sobre la cafeïna'];
function ivTaskBar(){
  var a = IV.active; if (!a || !S || !S.profile) return '';
  a.tasks = a.tasks || []; var i = a.tasks.length; if (i >= IV_TASKS.length) return '';
  if (!a.taskStart) a.taskStart = Date.now();
  return '<div class="ivtask" role="status"><span class="xs muted">Tasca ' + (i + 1) + ' de ' + IV_TASKS.length + '</span><b class="small">' + esc(IV_TASKS[i]) + '</b><div class="row" style="gap:8px"><button type="button" class="btn sm" data-act="taskDone">Fet</button><button type="button" class="btn sm secondary" data-act="taskSkip">No ho trobo</button></div></div>';
}
var vEnquestaBase = vEnquesta;
vEnquesta = function(){
  var h = vEnquestaBase();
  var nps = '<div class="card"><span class="label">Recomanaries Kalyos a un amic que corre? (0–10)</span><div class="nps" data-group="nps">' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function(v){ return '<button type="button" class="chip" data-val="' + v + '" aria-pressed="false">' + v + '</button>'; }).join('') + '</div><div class="row xs muted" style="justify-content:space-between"><span>Gens probable</span><span>Molt probable</span></div></div>';
  return h.replace('<div class="card"><span class="label">Sobre tu (opcional)</span>', nps + '<div class="card"><span class="label">Sobre tu (opcional)</span>');
};
var ivFinishBase = ivFinish;
ivFinish = function(ans){ var a = IV.active; if (a){ var v = groupVal('nps'); ans.nps = v == null ? null : Number(v); a.tasks = a.tasks || []; } ivFinishBase(ans); var last = IV.list[IV.list.length - 1]; if (last && a){ last.tasks = a.tasks; last.answers = last.answers || ans; ivSave(); } };

/* ── Medalles ── */
function medalsList(){
  var tot = 0, n = 0, ck = 0, lng = 0, full = 0, early = 0;
  Object.keys(S.logs || {}).forEach(function(d){ var l = S.logs[d]; if (l.done){ n++; tot += Number(l.done.km) || 0; lng = Math.max(lng, Number(l.done.km) || 0); } if (l.checkin){ ck++; if (l.checkin.wake && hmin(l.checkin.wake) <= 390) early++; } if (l.meals) MEALS.forEach(function(m){ var e = mealEval(l.meals[m[0]]); if (e && e[0] === 'Plat complet!') full++; }); });
  var stk = streakWeeks(), ch = challenge(), p = S.profile;
  return [
    { t: 'Primera sessió', ok: n >= 1, d: 'Registra la primera sessió' },
    { t: '10 check-ins', ok: ck >= 10, d: Math.min(ck, 10) + ' de 10' },
    { t: '30 check-ins', ok: ck >= 30, d: Math.min(ck, 30) + ' de 30' },
    { t: '4 setmanes seguides', ok: stk >= 4, d: stk + ' de 4' },
    { t: '8 setmanes seguides', ok: stk >= 8, d: stk + ' de 8' },
    { t: '100 km', ok: tot >= 100, d: Math.round(tot) + ' de 100 km' },
    { t: '250 km', ok: tot >= 250, d: Math.round(tot) + ' de 250 km' },
    { t: 'Tirada de 15 km', ok: lng >= 15, d: 'La més llarga: ' + fmtNum(r1(lng)) + ' km' },
    { t: '21 km en un dia', ok: lng >= 21, d: 'La distància de la mitja' },
    { t: '20 plats complets', ok: full >= 20, d: Math.min(full, 20) + ' de 20' },
    { t: 'Matiner', ok: early >= 5, d: 'Llevar-se abans de les 6:30 cinc dies' },
    { t: 'Repte del mes', ok: ch.done >= ch.goal, d: ch.done + ' de ' + ch.goal },
    { t: 'Cursa acabada', ok: !!p.raceResult, d: 'Registra el resultat de la cursa' }
  ];
}

/* ── Progrés: predicció, comparació, ritme suau, informe ── */
function z2Series(){ var out = []; for (var i = 41; i >= 0; i--){ var d = addDays(today(), -i), l = Lget(d).done, s = sessionFor(d); if (l && s && s.type === 'easy' && !s.cross && l.km && l.min) out.push([d, l.min * 60 / l.km]); } return out; }
function z2Chart(){
  var v = z2Series(); if (v.length < 2) return '<p class="small muted">Registra uns quants rodatges suaus amb km i minuts per veure com baixa el ritme.</p>';
  var W = 320, H = 110, mn = Math.min.apply(null, v.map(function(x){ return x[1]; })) - 10, mx = Math.max.apply(null, v.map(function(x){ return x[1]; })) + 10;
  var pts = v.map(function(x, i){ return [(i / (v.length - 1)) * (W - 20) + 10, 10 + (x[1] - mn) / (mx - mn) * (H - 20)]; });
  var first = v[0][1], last = v[v.length - 1][1], diff = Math.round(first - last);
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" height="' + H + '" aria-label="Ritme dels rodatges suaus"><polyline fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="stroke:var(--recovery)" points="' + pts.map(function(p){ return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '"/>' + pts.map(function(p){ return '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3.5" style="fill:var(--recovery)"/>'; }).join('') + '</svg>' +
    '<p class="small">' + (diff > 0 ? 'Corres els rodatges suaus ' + diff + ' s/km més ràpid que fa 6 setmanes amb el mateix esforç.' : 'El ritme suau es manté estable: és normal, la millora sol arribar al cap d’unes setmanes.') + '</p>';
}
function compareBlock(){
  var t = today(), agg = function(a, b){ var km = 0, n = 0, r = []; for (var d = a; d <= b; d = addDays(d, 1)){ var l = Lget(d); if (l.done){ n++; km += Number(l.done.km) || 0; } var x = recScore(l.checkin); if (x != null) r.push(x); } return { km: km, n: n, r: avg(r) }; };
  var now = agg(addDays(t, -27), t), mo = agg(addDays(t, -55), addDays(t, -28)), st = S.plan.from ? agg(S.plan.from, addDays(S.plan.from, 27)) : null;
  var cell = function(lab, x){ return '<div style="display:flex;flex-direction:column;gap:2px"><span class="xs muted">' + lab + '</span><span class="num" style="font-size:24px">' + Math.round(x.km) + ' km</span><span class="xs muted">' + x.n + ' sessions · rec. ' + (x.r == null ? '–' : Math.round(x.r)) + '</span></div>'; };
  return '<div class="card"><span class="label">Comparació (períodes de 4 setmanes)</span><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px">' + cell('Ara', now) + cell('Fa un mes', mo) + (st ? cell('Inici del pla', st) : '') + '</div></div>';
}
var vProgresBase = vProgres;
vProgres = function(){
  var h = vProgresBase(), pred = prediction(), ch = challenge();
  var add = '<div class="card"><div class="row" style="justify-content:space-between"><span class="label">Predicció · ' + RACE_LABEL[S.profile.race] + '</span><span class="ptag">Premium</span></div>' +
    (pred ? '<span class="num" style="font-size:44px;line-height:1">' + fmtTime(pred.sec) + '</span><span class="xs muted">Confiança ' + pred.conf + ' · basada en ' + pred.n + ' sessions de qualitat' + (S.profile.testTime ? ' i el test' : '') + '</span>' : '<p class="small muted">Registra sessions de qualitat amb l’esforç, o fes un test, i calcularem el temps probable.</p>') +
    '<button type="button" class="link" data-act="testSheet">' + (S.profile.testTime ? 'Actualitzar el test' : 'Fer un test de nivell') + ' ›</button></div>' +
    '<div class="card"><span class="label">Repte del mes</span><span style="font-weight:600">' + esc(ch.t) + '</span><div class="progress"><i style="width:' + (ch.done / ch.goal * 100) + '%"></i></div><span class="xs muted">' + ch.done + ' de ' + ch.goal + '</span></div>' +
    compareBlock() + '<div class="card"><span class="label">Ritme dels rodatges suaus</span>' + z2Chart() + '</div>' +
    '<div class="grid2"><a class="card tap tool" href="#informe">' + sIcon('long', 22, 'var(--brand)') + '<span style="font-weight:600">Informe</span><span class="xs muted">Per a l’entrenador o dietista</span></a><a class="card tap tool" href="#diari">' + sIcon('rest', 22, 'var(--sleep)') + '<span style="font-weight:600">Diari</span><span class="xs muted">Les teves notes</span></a></div>';
  var k = h.indexOf('</h1>'); if (k < 0) return h; var k2 = h.indexOf('</div>', k) + 6;
  return h.slice(0, k2) + add + h.slice(k2);
};

/* ── Perfil: noves opcions ── */
var vPerfilBase = vPerfil;
vPerfil = function(){
  var p = S.profile, h = vPerfilBase().replace('Versió web de prova 4.1', 'Versió web de prova 4.2');
  var sw = function(id, on){ return '<span class="switch"><input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + '><span></span></span>'; };
  var mt = mealTimes();
  var add = '<div class="card"><span class="label">Pausar el pla</span><div class="grid2"><button type="button" class="btn sm secondary" data-act="illStart">Estic malalt</button><button type="button" class="btn sm secondary" data-act="vacSheet">Vacances</button></div></div>' +
    '<div class="card"><span class="label">Menjar i horaris</span>' +
      '<div class="small muted">Tipus d’alimentació</div>' + chipGroup('pdiet', [['omnivora', 'Omnívora'], ['vegetariana', 'Vegetariana'], ['vegana', 'Vegana']], p.diet || 'omnivora') +
      '<div class="row" style="gap:10px"><label class="field">Entreno a les<input type="time" id="p-train" value="' + (p.trainTime || '19:00') + '"></label><label class="field">Recordatori del check-in<input type="time" id="p-rem" value="' + (p.reminderTime || '08:00') + '"></label></div>' +
      '<div class="grid2" style="gap:10px">' + MEALS.map(function(m){ return '<label class="field" style="min-width:0">' + m[1] + '<input type="time" data-mt="' + m[0] + '" value="' + mt[m[0]] + '"></label>'; }).join('') + '</div>' +
      '<label class="row" style="min-height:44px"><span style="flex:1;font-weight:600">Entreno a primera hora<span class="muted" style="display:block;font-size:13px;font-weight:400">Opció de sortir en dejú als dies suaus</span></span>' + sw('p-early', p.early) + '</label>' +
      '<button type="button" class="btn sm" data-act="savePrefs">Desar</button></div>' +
    '<div class="card"><span class="label">Objectiu corporal (opcional)</span><p class="small muted">Desactivat per defecte. Si l’actives, el ritme màxim és de mig quilo per setmana, amb més proteïna i sense retallar mai els dies intensos. Et recomanem fer-ho amb un dietista-nutricionista.</p>' + chipGroup('pbody', [['', 'Cap'], ['perdre', 'Perdre pes'], ['guanyar', 'Guanyar múscul']], p.bodyGoal || '') +
      '<div class="small muted">Edat i sexe (opcional, per afinar els càlculs)</div><label class="field" style="max-width:140px">Edat<input type="number" id="p-age" class="num-in" min="14" max="90" value="' + esc(p.age || '') + '"></label>' + chipGroup('psex', [['', 'Prefereixo no dir-ho'], ['d', 'Dona'], ['h', 'Home']], p.sex || '') +
      '<button type="button" class="btn sm" data-act="saveBody">Desar</button></div>' +
    '<div class="card"><span class="label">Idioma i veu</span><div class="seg"><button type="button" data-act="lang" data-v="ca" aria-pressed="' + (UI.lang !== 'es') + '">Català</button><button type="button" data-act="lang" data-v="es" aria-pressed="' + (UI.lang === 'es') + '">Castellano</button></div><p class="xs muted">El castellà encara és parcial en aquest prototip.</p>' +
      '<label class="row" style="min-height:44px"><span style="flex:1;font-weight:600">Veu a la sessió en directe</span>' + sw('ui-voice', UI.voice !== false) + '</label></div>' +
    '<div class="card" style="padding:0;gap:0;overflow:hidden"><div class="menu">' + [['premium', 'Kalyos Premium', 'quality'], ['diari', 'Diari', 'rest'], ['lesions', 'Historial de molèsties', 'easy'], ['entrenador', 'Mode entrenador', 'long'], ['club', 'Club', 'strength'], ['rellotge', 'Connectar el rellotge', 'cross'], ['privacitat', 'Privadesa i IA', 'rest'], ['faq', 'Preguntes freqüents', 'easy'], ['quisom', 'Qui som', 'race'], ['resultats', 'Resultats de les entrevistes', 'quality']].map(function(x){ return '<a href="#' + x[0] + '">' + sIcon(x[2], 18, 'var(--muted)') + '<span style="flex:1">' + x[1] + '</span><span class="chev">›</span></a>'; }).join('') + '<button type="button" data-act="backup">' + sIcon('long', 18, 'var(--muted)') + '<span style="flex:1;text-align:left">Còpia de seguretat amb codi</span><span class="chev">›</span></button></div></div>';
  var k = h.indexOf('<div class="card"><span class="label">Aparença i accessibilitat</span>');
  return k > 0 ? h.slice(0, k) + add + h.slice(k) : h + add;
};

/* ═══ src/4-v4.2/6-navegacio-accions.js ═══ */
/* Kalyos · Versió 4.2 · desfer, navegació, accions i gestos. */
/* ── Desfer ── */
var undoT = null;
function toastUndo(msg, fn){
  var u = $('#undo'); if (!u){ u = document.createElement('div'); u.id = 'undo'; u.className = 'undo'; u.setAttribute('role', 'status'); $('#app').appendChild(u); }
  u.innerHTML = '<span>' + esc(msg) + '</span><button type="button" class="link" id="undoBtn">Desfer</button>'; u.classList.add('on');
  $('#undoBtn').onclick = function(){ u.classList.remove('on'); fn(); route(); toast('Desfet.', 'info'); };
  clearTimeout(undoT); undoT = setTimeout(function(){ u.classList.remove('on'); }, 5000);
}

/* ── Navegació ── */
var R42 = { directe: vDirecte, cursa: vCursa, puntuacio: vPuntuacio, resum: vResum, suplements: vSuplements, compra: vCompra, diari: vDiari, lesions: vLesions, premium: vAviat, privacitat: vPrivacitat, entrenador: vAviat, club: vAviat, rellotge: vAviat, quisom: vQuiSom, faq: vFAQ, resultats: vResultats, mites: vMites, informe: vInforme };
function route(){
  var h = (location.hash || '').replace('#', '').split('/')[0];
  if (h !== 'resum'){ clearTimeout(storyTimer); if (lastName === 'resum') storyI = 0; }
  if (h !== 'avui' && lastName === 'avui' && h) avuiOff = 0;
  route41();
  var app = $('#app'), t = today();
  if (lastName === 'avui' && S && S.profile){ var rd = readiness(Lget(addDays(t, avuiOff)).checkin); app.setAttribute('data-tint', rd == null ? '' : (rd >= 67 ? 'hi' : (rd >= 34 ? 'mid' : 'lo'))); } else app.removeAttribute('data-tint');
  app.classList.toggle('fullscreen', lastName === 'directe' || lastName === 'resum');
  var old = $('#ivtask'); if (old) old.remove();
  var tb = ivTaskBar(); if (tb && ['entrevista', 'enquesta', 'gracies', 'directe', 'resum'].indexOf(lastName) < 0){ var d = document.createElement('div'); d.id = 'ivtask'; d.innerHTML = tb; app.appendChild(d); }
  applyES($('#view')); applyES($('#tabs'));
}

/* ── Accions ── */
function shareGo(kind){
  var c = shareCanvas(kind);
  c.toBlob(function(b){
    try { var f = new File([b], 'kalyos-' + kind + '.png', { type: 'image/png' }); if (navigator.canShare && navigator.canShare({ files: [f] })){ navigator.share({ files: [f], title: 'Kalyos' }).catch(function(){}); return; } } catch (e) {}
    toast('Mantén premuda la imatge per desar-la.', 'info');
  });
}
function handleV42(act, a){
  var t = today(), p = S && S.profile;
  switch (act){
    case 'ckFace': { var list = ckState.quick ? CK_QUICK : CK, q = list[ckState.step]; ckState.d[q.k] = Number(a.getAttribute('data-v')); $$('.face').forEach(function(f){ f.setAttribute('aria-checked', f === a ? 'true' : 'false'); }); buzz(10); setTimeout(function(){ ckState.step++; route(); }, reduced() ? 0 : 260); return true; }
    case 'ckNext': {
      var lst = ckState.quick ? CK_QUICK : CK, k = lst[ckState.step].k;
      if (k === 'sleep'){ var hh = hoursBetween($('#ck-bed').value, $('#ck-wake').value); if (hh == null || hh < 2 || hh > 14){ toast('Revisa les hores: el son ha de durar entre 2 i 14 hores.', 'warn'); return true; } ckState.d.bed = $('#ck-bed').value; ckState.d.wake = $('#ck-wake').value; }
      if (k === 'rhr'){ var r = $('#ck-rhr').value; if (r && (r < 30 || r > 120)){ toast('Revisa el pols: entre 30 i 120.', 'warn'); return true; } ckState.d.rhr = r; }
      ckState.step++; route(); return true;
    }
    case 'ckSkipRhr': ckState.d.rhr = ''; ckState.step++; route(); return true;
    case 'ckQuick': ckState.quick = true; ckState.step = 0; route(); return true;
    case 'ckBack': ckState.step = Math.max(0, ckState.step - 1); route(); return true;
    case 'bzone': ckState.d.pain = Number(groupVal('ckpain') || ckState.d.pain || 1); ckState.d.painZone = a.getAttribute('data-v'); buzz(10); route(); return true;
    case 'ckSave': {
      var dd = ckState.d, quick = ckState.quick, pain = quick ? 0 : Number(groupVal('ckpain') || 0);
      var need = quick ? [dd.sleepQ, dd.mood] : [dd.sleepQ, dd.fatigue, dd.soreness, dd.stress, dd.mood];
      if (need.some(function(v){ return !v; })){ toast('Respon totes les preguntes abans de desar.', 'warn'); return true; }
      L(t).checkin = { sleepH: hoursBetween(dd.bed, dd.wake), bed: dd.bed, wake: dd.wake, sleepQ: dd.sleepQ, fatigue: quick ? 3 : dd.fatigue, soreness: quick ? 3 : dd.soreness, stress: quick ? null : dd.stress, mood: dd.mood, rhr: dd.rhr ? Number(dd.rhr) : null, pain: pain, painZone: pain ? dd.painZone : null, quick: quick };
      save(); ckState = null; buzzOk(); go('avui'); toast('Check-in desat. Puntuació del dia: ' + readiness(L(t).checkin) + '.'); return true;
    }
    case 'dayOff': { var v = Number(a.getAttribute('data-v')); avuiOff = v === 0 ? 0 : clamp(avuiOff + v, -14, 14); route(); return true; }
    case 'bell': { var ns = notifications(); openSheet('Notificacions', ns.length ? '<div style="display:flex;flex-direction:column;gap:10px">' + ns.map(function(n){ return '<a class="card tap row" style="flex-direction:row;gap:12px;align-items:center" href="' + n.href + '">' + sIcon(n.ic, 22) + '<div style="min-width:0"><b style="font-size:15px">' + esc(n.t) + '</b><p class="xs muted">' + esc(n.d) + '</p></div></a>'; }).join('') + '</div>' : '<p class="small muted">No tens res pendent. Tot al dia!</p>'); return true; }
    case 'illEnd': p.illness = null; save(); route(); toast('Benvingut de nou! Tornem al pla.'); return true;
    case 'illStart': p.illness = t; save(); go('avui'); toast('Mode malaltia activat: 3 dies de descans i després suau.', 'info'); return true;
    case 'vacEnd': p.vacation = null; save(); route(); toast('Pla reprès.'); return true;
    case 'vacSheet': openSheet('Vacances', '<p class="small muted">Durant aquests dies el pla queda en pausa.</p><div class="row" style="gap:10px"><label class="field">Des de<input type="date" id="vac-from" value="' + t + '"></label><label class="field">Fins a<input type="date" id="vac-to" value="' + addDays(t, 6) + '"></label></div><button type="button" class="btn" data-act="vacSave">Pausar el pla</button>'); return true;
    case 'vacSave': { var f = $('#vac-from').value, to = $('#vac-to').value; if (!f || !to || to < f){ toast('Revisa les dates.', 'warn'); return true; } p.vacation = { from: f, to: to }; save(); closeSheet(); go('avui'); toast('Bones vacances! El pla torna el ' + fmtDay(addDays(to, 1)) + '.'); return true; }
    case 'guideNext': UI.guide = (UI.guide || 0) + 1; uiSave(); route(); return true;
    case 'propYes': { var kind = a.getAttribute('data-v'); p.propDone = p.propDone || {}; p.propDone[monday(t)] = kind; if (kind === 'faster'){ p.paceAdj = (Number(p.paceAdj) || 0) + 3; S.plan.paces = paces(p); } else p.lighterWeek = monday(addDays(t, 7)); save(); route(); buzzOk(); toast(kind === 'faster' ? 'Ritmes actualitzats: 3 s/km més ràpids.' : 'La setmana que ve serà un 15 % més lleugera.'); return true; }
    case 'propNo': p.propDone = p.propDone || {}; p.propDone[monday(t)] = 'no'; save(); route(); return true;
    case 'proClose': UI.proDay = t; uiSave(); route(); return true;
    case 'hideCycle': if (UI.hidden.indexOf('cicle') < 0) UI.hidden.push('cicle'); uiSave(); route(); toastUndo('Cicle amagat d’Avui.', function(){ UI.hidden = UI.hidden.filter(function(x){ return x !== 'cicle'; }); uiSave(); }); return true;
    case 'testSheet': openSheet('Test de nivell', '<p class="small muted">Corre tan ràpid com puguis mantenir de manera constant, després d’escalfar 15 minuts.</p><div class="small muted">Distància</div>' + chipGroup('tdist', [['3', '3 km'], ['5', '5 km'], ['10', '10 km']], String(p.testDist || 5)) + '<label class="field">Temps<input type="text" id="t-time" class="num-in" placeholder="24:30" value="' + (p.testTime ? fmtTime(p.testTime) : '') + '"></label><button type="button" class="btn" data-act="testSave">Afinar els ritmes</button>'); return true;
    case 'testSave': { var tm = parseTime($('#t-time').value), dist = Number(groupVal('tdist') || 5); if (!tm || tm / dist < 150 || tm / dist > 600){ toast('Revisa el temps del test.', 'warn'); return true; } p.testTime = tm; p.testDist = dist; S.plan.paces = paces(p); save(); closeSheet(); route(); buzzOk(); toast('Ritmes afinats amb el test.'); return true; }
    case 'missMove': { var from = a.getAttribute('data-date'), to2 = a.getAttribute('data-to'); S.moves = S.moves || {}; S.moves[to2] = { from: from, kind: 'move' }; L(from).missHandled = true; save(); route(); toastUndo('Sessió moguda al ' + fmtDay(to2).toLowerCase() + '.', function(){ delete S.moves[to2]; L(from).missHandled = false; save(); }); return true; }
    case 'missLeave': { var d0 = a.getAttribute('data-date'); L(d0).skipped = true; L(d0).missHandled = true; save(); route(); toastUndo('D’acord, la deixem estar.', function(){ L(d0).skipped = false; L(d0).missHandled = false; save(); }); return true; }
    case 'swapSheet': {
      var d1 = a.getAttribute('data-date'), mon = monday(d1), opts = [];
      for (var i = 0; i < 7; i++){ var dx = addDays(mon, i); if (dx !== d1 && dx >= t && dx < p.raceDate && !Lget(dx).done){ var sx = sessionFor(dx); opts.push('<button type="button" class="card tap row" style="flex-direction:row;justify-content:space-between;align-items:center" data-act="swapDo" data-a="' + d1 + '" data-b="' + dx + '"><span style="font-weight:600">' + fmtDay(dx) + '</span><span class="xs muted">' + esc(sx ? sx.title : 'Descans') + '</span></button>'); } }
      openSheet('Canviar de dia', opts.length ? '<p class="small muted">Tria el dia. Si ja hi havia una sessió, s’intercanvien.</p><div style="display:flex;flex-direction:column;gap:8px">' + opts.join('') + '</div><p class="xs muted">Evita posar dues sessions dures seguides.</p>' : '<p class="small muted">Aquesta setmana no queden dies lliures.</p>'); return true;
    }
    case 'swapDo': { var A = a.getAttribute('data-a'), B = a.getAttribute('data-b'); S.moves = S.moves || {}; var sa = S.moves[A] ? S.moves[A].from : A, sb = S.moves[B] ? S.moves[B].from : B; S.moves[B] = { from: sa, kind: 'swap' }; S.moves[A] = { from: sb, kind: 'swap' }; save(); closeSheet(); go('entrenar'); toast('Fet: sessió moguda al ' + fmtDay(B).toLowerCase() + '.'); return true; }
    case 'crossDo': L(a.getAttribute('data-date')).adjust = 'cross'; save(); route(); toast('Canviat per bici o natació suau.'); return true;
    case 'crossUndo': L(a.getAttribute('data-date')).adjust = null; save(); route(); return true;
    case 'liveStart': liveStart(a.getAttribute('data-date')); return true;
    case 'strengthLive': liveStart(a.getAttribute('data-date'), 'strength'); return true;
    case 'livePause': if (LIVE){ if (LIVE.paused){ LIVE.paused = false; LIVE.t0 = Date.now(); } else { LIVE.acc = liveElapsedStep(); LIVE.paused = true; } buzz(20); liveRender(); } return true;
    case 'liveSkip': if (LIVE){ liveNext(true); } return true;
    case 'liveStop': liveEnd(false); return true;
    case 'raceResult': { var rr = $('#rc-time').value.trim(); if (!parseTime(rr)){ toast('Escriu el temps com 1:48:30.', 'warn'); return true; } p.raceResult = rr; save(); route(); confetti(); buzzOk(); return true; }
    case 'copyPace': { var rp = racePlan(), txt = 'Ritme per km · ' + RACE_LABEL[p.race] + ' · objectiu ' + fmtTime(rp.goal) + '\n' + rp.rows.map(function(r){ return 'Km ' + r[0] + ': ' + fmtPace(r[1]) + ' (' + fmtTime(r[2]) + ')'; }).join('\n'); copyText(txt); return true; }
    case 'copyReport': copyText(reportText()); return true;
    case 'shareCard': shareSheet(a.getAttribute('data-v') || 'setmana'); return true;
    case 'shareGo': shareGo(a.getAttribute('data-v')); return true;
    case 'story': { storyI += Number(a.getAttribute('data-v')); if (storyI > 3){ storyI = 0; go('avui'); return true; } storyI = Math.max(0, storyI); route(); return true; }
    case 'recipe': { var rc = RECIPES[Number(a.getAttribute('data-v'))]; openSheet(rc.n, '<div style="display:flex;flex-direction:column;gap:12px"><span class="xs muted">' + rc.t + ' min' + (rc.a.length ? ' · conté ' + rc.a.join(', ').toLowerCase() : '') + '</span><div class="card" style="gap:6px"><span class="label">Ingredients</span>' + rc.ing.map(function(x){ return '<span class="small">· ' + esc(x) + '</span>'; }).join('') + '</div><p class="small">' + esc(rc.s) + '</p><button type="button" class="btn" data-act="shopAdd" data-v="' + RECIPES.indexOf(rc) + '">Afegir a la llista de la compra</button></div>'); return true; }
    case 'shopAdd': { var r2 = RECIPES[Number(a.getAttribute('data-v'))]; S.shopping = S.shopping || []; r2.ing.forEach(function(x){ if (!S.shopping.some(function(y){ return y.n === x; })) S.shopping.push({ n: x, ok: false }); }); save(); closeSheet(); toast('Afegit a la llista de la compra.'); return true; }
    case 'shopClear': { var bk = S.shopping; S.shopping = []; save(); route(); toastUndo('Llista buidada.', function(){ S.shopping = bk; save(); }); return true; }
    case 'mealRepeat': { var m = a.getAttribute('data-m'), idx = Number(a.getAttribute('data-i')), prevM = [], seen = {}; for (var j = 1; j <= 14; j++){ var lm = Lget(addDays(t, -j)).meals, x = lm && lm[m]; if (x && x.text && !seen[x.text]){ seen[x.text] = 1; prevM.push(x); } } var pick = prevM[idx]; if (pick){ var lg = L(t); lg.meals = lg.meals || {}; lg.meals[m] = { text: pick.text, tags: (pick.tags || []).slice() }; openMeal = null; save(); route(); var e = mealEval(lg.meals[m]); toast(e ? e[0] : 'Desat.', 'ok'); } return true; }
    case 'plateEx': openSheet('Exemples per al plat', '<div style="display:flex;flex-direction:column;gap:12px">' + [['carbs', 'Hidrats', 'var(--carbs)'], ['protein', 'Proteïna', 'var(--protein)'], ['veg', 'Verdura i fruita', 'var(--up)']].map(function(g){ return '<div class="card" style="gap:6px"><span class="label" style="color:' + g[2] + '">' + g[1] + '</span><span class="small">' + PLATE_EX[g[0]].join(' · ') + '</span></div>'; }).join('') + '</div>'); return true;
    case 'gelCalc': openSheet('Calculadora de gels', '<label class="field">Durada prevista (minuts)<input type="number" id="g-min" class="num-in" min="20" max="400" value="' + Math.max(60, (sessionFor(t) || {}).min || 90) + '"></label><button type="button" class="btn" data-act="gelGo">Calcular</button><div id="g-out" class="card hidden"></div><p class="muted xs">Basat en les recomanacions de 30–60 g/h fins a 2,5 h i fins a 90 g/h en esforços més llargs.</p>'); return true;
    case 'gelGo': { var mn = Number($('#g-min').value) || 0, gph = mn < 60 ? 0 : (mn <= 150 ? 45 : 75), tot = Math.round(gph * Math.max(0, mn - 30) / 60), gels = Math.ceil(tot / 25); var o = $('#g-out'); o.classList.remove('hidden'); o.innerHTML = gph ? '<span class="num" style="font-size:36px">' + gels + ' gels</span><span class="small">Uns ' + tot + ' g d’hidrats (' + gph + ' g/h), començant als 30–45 min i amb aigua.</span>' : '<span class="small">Menys d’una hora: n’hi ha prou amb aigua.</span>'; return true; }
    case 'cafCalc': { var w = p.weight || 65; openSheet('Calculadora de cafeïna', '<div class="card" style="align-items:center;text-align:center"><span class="num" style="font-size:40px">' + Math.round(3 * w) + '–' + Math.round(6 * w) + ' mg</span><span class="small muted">3–6 mg/kg · uns 60 min abans</span></div><p class="small">Equivalent aproximat: ' + Math.round(3 * w / 80) + '–' + Math.round(6 * w / 80) + ' cafès espresso (uns 80 mg cadascun, varia molt). Prova-ho primer en un entrenament i evita-la a la tarda si et costa dormir.</p>' + evBadge('alta') + '<button type="button" class="link" data-act="sources" data-keys="caffeine" data-ev="alta">Fonts ›</button>'); return true; }
    case 'diarySave': L(t).diary = $('#diary').value.trim(); save(); a.classList.add('saved'); toast('Nota desada.'); return true;
    case 'fav': { var id = a.getAttribute('data-id'); UI.favs = UI.favs || []; var ix = UI.favs.indexOf(id); if (ix >= 0) UI.favs.splice(ix, 1); else UI.favs.push(id); uiSave(); route(); buzz(10); return true; }
    case 'quiz': quizState = { qs: weekQuiz(), i: 0, ok: 0, ans: null }; openSheet('Qüestionari de la setmana', quizHtml()); return true;
    case 'quizAns': { var q = quizState.qs[quizState.i], an = Number(a.getAttribute('data-v')); quizState.ans = an; if (an === q[2]){ quizState.ok++; buzzOk(); } else buzzWarn(); $('.sheet .sheet-body') ? $('.sheet .sheet-body').innerHTML = quizHtml() : openSheet('Qüestionari de la setmana', quizHtml()); return true; }
    case 'quizNext': quizState.i++; quizState.ans = null; if ($('.sheet .sheet-body')) $('.sheet .sheet-body').innerHTML = quizHtml(); else openSheet('Qüestionari de la setmana', quizHtml()); return true;
    case 'flip': var fon = a.classList.toggle('on'); a.setAttribute('aria-pressed', fon ? 'true' : 'false'); var fb = a.querySelector('.flip-b'), ff = a.querySelector('.flip-f'); if (fb) fb.setAttribute('aria-hidden', fon ? 'false' : 'true'); if (ff) ff.setAttribute('aria-hidden', fon ? 'true' : 'false'); buzz(8); return true;
    case 'planPick': UI.plan = a.getAttribute('data-v'); uiSave(); route(); return true;
    case 'trial': if (!UI.trial){ UI.trial = t; uiSave(); route(); confetti(); toast('Prova de 14 dies activada (simulació).'); } return true;
    case 'watch': { var b = a.getAttribute('data-v'); UI.watch = UI.watch === b ? null : b; uiSave(); route(); if (UI.watch) toast(b + ' connectat (simulació).'); return true; }
    case 'lang': UI.lang = a.getAttribute('data-v'); uiSave(); route(); return true;
    case 'savePrefs': { p.diet = groupVal('pdiet') || 'omnivora'; p.trainTime = $('#p-train').value || '19:00'; p.reminderTime = $('#p-rem').value || '08:00'; var mt = {}; $$('[data-mt]').forEach(function(i){ mt[i.getAttribute('data-mt')] = i.value; }); p.mealTimes = mt; p.early = $('#p-early').checked; save(); a.classList.add('saved'); buzzOk(); toast('Preferències desades.'); setTimeout(route, 600); return true; }
    case 'saveBody': { var bg = groupVal('pbody') || ''; p.bodyGoal = bg || null; p.age = $('#p-age').value ? Number($('#p-age').value) : null; p.sex = groupVal('psex') || null; save(); a.classList.add('saved'); buzzOk(); toast(bg ? 'Objectiu desat. Menjar ja ho té en compte.' : 'Desat.'); setTimeout(route, 600); return true; }
    case 'backup': {
      var code = ''; try { code = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); } catch (e) {}
      openSheet('Còpia de seguretat', '<p class="small muted">Copia aquest codi i guarda’l. Per recuperar les dades en un altre mòbil, enganxa’l a sota.</p><label class="field"><textarea id="bk-code" readonly style="height:90px;font-size:11px">' + code + '</textarea></label><button type="button" class="btn sm secondary" data-act="bkCopy">Copiar el codi</button><label class="field">Importar un codi<textarea id="bk-in" style="height:70px" placeholder="Enganxa aquí el codi"></textarea></label><button type="button" class="btn sm" data-act="bkImport">Importar</button>'); return true;
    }
    case 'bkCopy': copyText($('#bk-code').value); return true;
    case 'bkImport': { try { var obj = JSON.parse(decodeURIComponent(escape(atob($('#bk-in').value.trim())))); if (!obj.profile) throw 0; S = obj; save(); closeSheet(); go('avui'); toast('Dades importades.'); } catch (e) { toast('El codi no és vàlid.', 'warn'); } return true; }
    case 'taskDone': case 'taskSkip': { var ia = IV.active; if (ia){ ia.tasks = ia.tasks || []; ia.tasks.push({ i: ia.tasks.length, ms: act === 'taskDone' ? Date.now() - (ia.taskStart || Date.now()) : null, ok: act === 'taskDone' }); ia.taskStart = Date.now(); ivSave(); buzz(15); route(); } return true; }
    case 'fabMenu': openSheet('Què vols fer?', '<div class="fabmenu">' + [['sessio/' + t, 'Registrar la sessió', 'easy'], [p && p.cycle ? 'cicle' : 'perfil', 'Registrar la regla', 'race'], ['ia', 'Pregunta a Kalyos', 'quality']].map(function(x){ return '<a class="card tap row" href="#' + x[0] + '" style="flex-direction:row;gap:12px;align-items:center">' + sIcon(x[2], 22) + '<span style="font-weight:600">' + x[1] + '</span></a>'; }).join('') + '<button type="button" class="card tap row" data-act="feedback" style="flex-direction:row;gap:12px;align-items:center">' + sIcon('rest', 22) + '<span style="font-weight:600">Enviar una opinió</span></button></div>'); return true;
    case 'feedback': openSheet('La teva opinió', '<p class="small muted">Què milloraries o què no funciona? Ens ajuda moltíssim.</p><label class="field"><textarea id="fb" placeholder="Escriu aquí"></textarea></label><button type="button" class="btn" data-act="fbSend">Enviar</button>'); return true;
    case 'fbSend': { var fb = $('#fb').value.trim(); if (!fb){ toast('Escriu alguna cosa.', 'warn'); return true; } S.feedback = (S.feedback || []).concat([{ d: t, s: lastName, t: fb }]); save(); ivLog({ a: 'feedback', txt: fb }); closeSheet(); toast('Gràcies per la teva opinió!'); return true; }
  }
  return false;
}
function copyText(txt){
  var ok = function(){ toast('Copiat.'); };
  try { if (navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(ok, function(){ fallbackCopy(txt); }); return; } } catch (e) {}
  fallbackCopy(txt);
}
function fallbackCopy(txt){ var ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); toast('Copiat.'); } catch (e) { toast('No s’ha pogut copiar.', 'warn'); } ta.remove(); }

/* ── Inici v4.2: menú del botó flotant, gestos, xecs ── */
function v42Init(){
  var fab = $('#fab');
  if (fab){ fab.setAttribute('aria-label', 'Accions ràpides'); fab.addEventListener('click', function(e){ e.preventDefault(); e.stopPropagation(); handleV42('fabMenu', fab); }, true); }
  document.addEventListener('click', function(e){
    var g = e.target.closest('[data-group="ckpain"] .chip');
    if (g && ckState){ setTimeout(function(){ var v = Number(groupVal('ckpain') || 0); ckState.d.pain = v; var z = $('#ckZone'); if (z) z.classList.toggle('hidden', !v); if (!v) ckState.d.painZone = null; }, 0); }
    var bt = e.target.closest('.bigring'); if (bt){ bt.classList.remove('bounce'); void bt.offsetWidth; bt.classList.add('bounce'); buzz(8); }
  });
  document.addEventListener('change', function(e){
    var el = e.target;
    if (el.classList.contains('rchk')){ var p = S.profile; p.raceChecks = p.raceChecks || {}; p.raceChecks[el.getAttribute('data-i')] = el.checked; save(); buzz(10); }
    if (el.classList.contains('shop')){ S.shopping[Number(el.getAttribute('data-i'))].ok = el.checked; save(); route(); }
    if (el.id === 'rc-start'){ S.profile.raceTime = el.value; save(); route(); }
    if (el.id === 'ui-voice'){ UI.voice = el.checked; uiSave(); }
  });
  // lliscar: dies a Avui i marcar sessions fetes a Entrenar
  var sx = 0, sy = 0, st0 = 0, tgt = null, swiped = false;
  document.addEventListener('touchstart', function(e){ var tt = e.touches[0]; sx = tt.clientX; sy = tt.clientY; st0 = Date.now(); tgt = e.target; swiped = false; }, { passive: true });
  document.addEventListener('touchend', function(e){
    var tt = e.changedTouches[0], dx = tt.clientX - sx, dy = tt.clientY - sy; if (Math.abs(dx) < 70 || Math.abs(dy) > 50 || Date.now() - st0 > 700) return;
    var row = tgt && tgt.closest && tgt.closest('a.day[data-date]');
    if (row && dx > 0){
      var d = row.getAttribute('data-date'), s = sessionFor(d); if (!s || s.type === 'rest' || Lget(d).done || d > today()) return;
      swiped = true; L(d).done = { km: s.km, min: s.min, rpe: EXP_RPE[s.type] || 5, quick: true }; save(); buzzOk(); route();
      toastUndo('Marcada com a feta: ' + s.title, function(){ L(d).done = null; save(); }); return;
    }
    if (lastName === 'avui' && sx > 30 && tgt && !tgt.closest('.hscroll,.wgrid,input,.chips')){ swiped = true; avuiOff = clamp(avuiOff + (dx < 0 ? 1 : -1), -14, 14); buzz(8); route(); }
  }, { passive: true });
  document.addEventListener('click', function(e){ if (swiped){ e.preventDefault(); e.stopPropagation(); swiped = false; } }, true);
}

/* ═══ src/5-v4.3/1-salut-registre.js ═══ */
/* Kalyos · Versió 4.3 (seguretat) · nivell de competició i registre amb preguntes de salut. */
/* ═════════════ v4.3 · Seguretat i millores de la simulació ═════════════ */
SRC.parq = { t: 'PAR-Q+ and ePARmed-X+: new risk stratification and physical activity clearance strategy for physicians and patients alike.', c: 'Bredin SSD, Gledhill N, Jamnik VK, Warburton DER. Can Fam Physician. 2013;59(3):273-277. PMID: 23486800', u: 'https://pubmed.ncbi.nlm.nih.gov/23486800/' };
SRC.preg = { t: '2019 Canadian guideline for physical activity throughout pregnancy.', c: 'Mottola MF, Davenport MH, Ruchat SM, et al. Br J Sports Med. 2018;52(21):1339-1346. doi:10.1136/bjsports-2018-100056', u: 'https://doi.org/10.1136/bjsports-2018-100056' };
SRC.postpart = { t: 'Infographic. Guidance for medical, health and fitness professionals to support women in returning to running postnatally.', c: 'Donnelly GM, Rankin A, Mills H, et al. Br J Sports Med. 2020;54(18):1114-1115. PMID: 32376675', u: 'https://pubmed.ncbi.nlm.nih.gov/32376675/' };
SRC.diab = { t: 'Physical Activity/Exercise and Diabetes: A Position Statement of the American Diabetes Association.', c: 'Colberg SR, Sigal RJ, Yardley JE, et al. Diabetes Care. 2016;39(11):2065-2079. PMID: 27926890', u: 'https://pubmed.ncbi.nlm.nih.gov/27926890/' };
SRC.efsacaf = { t: 'Scientific Opinion on the safety of caffeine.', c: 'EFSA NDA Panel. EFSA Journal. 2015;13(5):4102. doi:10.2903/j.efsa.2015.4102', u: 'https://doi.org/10.2903/j.efsa.2015.4102' };

/* ── Nivell de competició ── */
if (LEVELS.indexOf('elit') < 0){
  LEVELS.push('elit'); LEVEL_LABEL.elit = 'Competició'; LEVEL_HINT.elit = 'Més de 90 km per setmana o competeixes';
  PEAK['5K'].push(90); PEAK['10K'].push(110); PEAK['21K'].push(130); PEAK['42K'].push(160);
  LONGCAP['5K'].push(18); LONGCAP['10K'].push(22); LONGCAP['21K'].push(28); LONGCAP['42K'].push(36);
  BASEKM.push(90); DEFAULT_GOAL['5K'].push(900); DEFAULT_GOAL['10K'].push(1860); DEFAULT_GOAL['21K'].push(4080); DEFAULT_GOAL['42K'].push(8700);
}
var RACE_LABEL0 = JSON.parse(JSON.stringify(RACE_LABEL));
var GOALS = [['cursa', 'Cursa en carretera'], ['muntanya', 'Cursa de muntanya'], ['comencar', 'Començar a córrer'], ['forma', 'Estar en forma'], ['salut', 'Salut i benestar']];
var GOAL_NAME = { comencar: 'Començar a córrer', forma: 'Estar en forma', salut: 'Salut i benestar' };
var HFLAGS = [['cor', 'Problema de cor o de pressió arterial diagnosticat'], ['pit', 'Dolor al pit, marejos o desmais fent esport'], ['dm1', 'Diabetis tipus 1'], ['dm2', 'Diabetis tipus 2'], ['renal', 'Malaltia renal'], ['asma', 'Asma'], ['artic', 'Artrosi, osteoporosi o problemes d’ossos o articulacions'], ['tca', 'Trastorn de la conducta alimentària (ara o abans)'], ['altres', 'Una altra malaltia o medicació que pugui afectar l’exercici']];
var REPRO = [['na', 'No aplica'], ['natural', 'Regla natural'], ['hormonal', 'Anticonceptius hormonals'], ['embaras', 'Embarassada'], ['postpart', 'Part recent'], ['peri', 'Perimenopausa'], ['meno', 'Menopausa'], ['amenorrea', 'Fa més de 3 mesos que no tinc la regla']];
var INJ_Z = ['Peu o turmell', 'Bessó o tíbia', 'Genoll', 'Cuixa', 'Maluc', 'Esquena', 'Altres'];
var MINW = { '5K': [6, 4, 3, 3], '10K': [8, 6, 4, 3], '21K': [12, 8, 6, 5], '42K': [18, 14, 10, 8] };

function H(p){ p = p || (S && S.profile) || {}; return p.health || {}; }
function hf(k, p){ return (H(p).flags || []).indexOf(k) >= 0; }
function isRaceGoal(p){ var g = (p || S.profile).goalType || 'cursa'; return g === 'cursa' || g === 'muntanya'; }
function noRace(p){ return !isRaceGoal(p); }
function goalName(p){ p = p || S.profile; return p.trail ? trailName(p) : (isRaceGoal(p) ? RACE_LABEL0[p.race] : GOAL_NAME[p.goalType]); }
function trailName(p){ return 'Trail de ' + fmtNum(p.trail.km) + ' km (+' + p.trail.dp + ' m)'; }
function bmiOf(p){ return p.weight && p.height ? p.weight / Math.pow(p.height / 100, 2) : null; }
function needClear(p){ p = p || S.profile; var h = H(p); return hf('cor', p) || hf('pit', p) || hf('dm1', p) || hf('altres', p) || h.repro === 'embaras' || (Number(p.age) >= 65 && !(Number(p.baseKm) >= 5)); }
function restricted(p){ p = p || S.profile; return needClear(p) && !H(p).cleared; }
function bodyGoalBlocked(p){ p = p || S.profile; var b = bmiOf(p), h = H(p); if (hf('tca', p)) return 'Per seguretat, Kalyos no ofereix objectius de pes si has tingut un trastorn de la conducta alimentària.'; if (h.repro === 'embaras' || h.repro === 'postpart') return 'Durant l’embaràs i el postpart no hi ha objectius de pes.'; if (Number(p.age) && Number(p.age) < 18) return 'No disponible.'; if (b == null) return 'Per activar-lo cal el pes i l’alçada, per comprovar que és segur.'; if (b < 20) return 'Amb el teu IMC, perdre pes no és recomanable. Si et preocupa el pes, parla amb un dietista-nutricionista.'; return null; }
function needsRunWalk(p){ return p.goalType === 'comencar' || !(Number(p.baseKm) >= 5); }
function ppWalkWeeks(p){ var h = H(p); if (h.repro !== 'postpart') return 0; var wk = Number(h.pp) || 0; return Math.max(0, 12 - wk); }
function applyLabels(){
  Object.keys(RACE_LABEL0).forEach(function(k){ RACE_LABEL[k] = RACE_LABEL0[k]; });
  if (S && S.profile && S.profile.trail) RACE_LABEL[S.profile.race] = trailName(S.profile);
}

/* ── Registre en 5 passos ── */
REG_TITLES = ['Quin és el teu objectiu?', 'Com corres ara?', 'Quan pots entrenar?', 'La teva salut', 'Uns últims detalls'];
function profileForm(p, isNew, stepped){
  var t = today(), min = addDays(t, 14), max = addDays(t, 210), h = p.health || {}, gt = p.goalType || 'cursa', race = gt === 'cursa' || gt === 'muntanya';
  var sec = function(n, label, body){ return '<div class="step' + (stepped && n > 1 ? ' hidden' : '') + '" data-step="' + n + '" style="display:flex;flex-direction:column;gap:12px"><div class="label steplabel">' + n + ' · ' + label + '</div>' + body + '</div>'; };
  return sec(1, 'Quin és el teu objectiu?',
      '<div class="longchips">' + chipGroup('goalType', GOALS, gt) + '</div>' +
      '<div id="raceBox" class="' + (race ? '' : 'hidden') + '" style="display:flex;flex-direction:column;gap:12px">' +
        '<div id="roadBox" class="' + (gt === 'muntanya' ? 'hidden' : '') + '"><div class="grid4" data-group="race">' + RACES.map(function(r){ return '<button type="button" class="chip big" data-val="' + r + '" aria-pressed="' + (p.race === r) + '">' + RACE_CHIP[r] + '</button>'; }).join('') + '</div></div>' +
        '<div id="trailBox" class="row' + (gt === 'muntanya' ? '' : ' hidden') + '" style="align-items:flex-start"><label class="field">Distància (km)<input type="number" id="f-tkm" class="num-in" inputmode="decimal" min="5" max="170" value="' + esc(p.trail ? p.trail.km : '') + '" placeholder="25"></label><label class="field">Desnivell positiu (m)<input type="number" id="f-tdp" class="num-in" inputmode="numeric" min="0" max="12000" value="' + esc(p.trail ? p.trail.dp : '') + '" placeholder="1200"></label></div>' +
        '<div class="row" style="align-items:flex-start"><label class="field">Data de la cursa<input type="date" id="f-date" value="' + esc(race ? (p.raceDate || '') : '') + '" min="' + min + '" max="' + max + '"></label>' +
        '<label class="field">Temps objectiu<input type="text" id="f-goal" class="num-in" inputmode="numeric" placeholder="' + (p.race === '21K' || p.race === '42K' ? '1:45:00' : '45:00') + '" value="' + esc(race ? (p.goal || '') : '') + '"></label></div>' +
        '<p class="hint">El temps és opcional. Si el deixes buit, l’estimem pel teu nivell.</p></div>' +
      '<p class="hint' + (race ? ' hidden' : '') + '" id="noRaceHint">Et farem un pla de 12 setmanes, sense cursa, que es renova sol quan s’acaba.</p>') +
    sec(2, 'Com corres ara?',
      chipGroup('level', LEVELS.map(function(l){ return [l, LEVEL_LABEL[l]]; }), p.level) +
      '<p class="hint" id="levelHint">' + esc(LEVEL_HINT[p.level] || '') + '</p>' +
      '<div class="row" style="align-items:flex-start"><label class="field">Km per setmana ara<input type="number" id="f-km" class="num-in" inputmode="numeric" min="0" max="250" value="' + esc(p.baseKm != null ? p.baseKm : '') + '" placeholder="0 si no corres"></label>' +
      '<label class="field">Edat<input type="number" id="f-age" class="num-in" inputmode="numeric" min="14" max="100" value="' + esc(p.age || '') + '" placeholder="25"></label></div>' +
      '<div class="row" style="align-items:flex-start"><label class="field">Pes (kg, opcional)<input type="number" id="f-w" class="num-in" inputmode="decimal" min="30" max="300" step="0.5" value="' + esc(p.weight || '') + '" placeholder="65"></label>' +
      '<label class="field">Alçada (cm, opcional)<input type="number" id="f-h" class="num-in" inputmode="numeric" min="120" max="230" value="' + esc(p.height || '') + '" placeholder="170"></label></div>' +
      '<p class="hint">El pes i l’alçada només serveixen per calcular hidrats i proteïnes. Si no els poses, et mostrarem el plat sense números.</p>') +
    sec(3, 'Quan pots entrenar?',
      '<div class="small muted">Dies per setmana</div>' +
      '<div class="grid5" data-group="days">' + [3, 4, 5, 6, 7].map(function(d){ return '<button type="button" class="chip big" data-val="' + d + '" aria-pressed="' + (Number(p.days) === d) + '">' + d + '</button>'; }).join('') + '</div>' +
      '<div class="small muted">Dia de la tirada llarga</div>' +
      '<div class="grid7" data-group="longDay">' + DIES.map(function(d, i){ return '<button type="button" class="chip" style="padding:0" data-val="' + i + '" aria-pressed="' + (Number(p.longDay) === i) + '">' + d + '</button>'; }).join('') + '</div>' +
      (stepped ? '<p class="hint">Recomanem 3 dies si comences, 4 o 5 si ja corres, i 6 o 7 només en competició.</p>' : '')) +
    sec(4, 'La teva salut',
      '<p class="small muted">Serveix per fer-te un pla segur. Es guarda només en aquest mòbil.</p><div class="small muted">Marca el que t’apliqui</div>' +
      '<div class="longchips">' + chipGroup('hflags', HFLAGS, h.flags || [], true) + '</div>' +
      '<div class="small muted">Tens alguna lesió o dolor que et limiti ara?</div>' + chipGroup('inj', [['0', 'No'], ['1', 'Lleu'], ['2', 'Moderada'], ['3', 'Forta']], String(h.inj || 0)) +
      '<div id="injBox" class="' + (h.inj ? '' : 'hidden') + '" style="display:flex;flex-direction:column;gap:8px"><div class="small muted">On?</div>' + chipGroup('injz', INJ_Z.map(function(z){ return [z, z]; }), h.injz || '') + '</div>' +
      '<div class="small muted">Si ets dona: situació actual</div><div class="longchips">' + chipGroup('repro', REPRO, h.repro || 'na') + '</div>' +
      '<label class="field' + (h.repro === 'postpart' ? '' : ' hidden') + '" id="ppBox">Setmanes des del part<input type="number" id="f-pp" class="num-in" min="0" max="104" value="' + esc(h.pp != null ? h.pp : '') + '" placeholder="8"></label>' +
      '<p class="hint">Kalyos no és un producte sanitari. Si marques alguna opció, et donarem un pla més prudent i et recomanarem parlar amb un professional.</p>') +
    sec(5, isNew ? 'Uns últims detalls' : 'Opcional',
      '<label class="card" style="flex-direction:row;align-items:center;gap:12px;min-height:56px;padding:12px 16px"><span style="flex:1;font-size:16px;font-weight:600">Tenir en compte el meu cicle menstrual<span class="muted" style="display:block;font-size:13px;font-weight:400">Les dades es guarden només en aquest mòbil</span></span><span class="switch"><input type="checkbox" id="f-cyc"' + (p.cycle ? ' checked' : '') + '><span></span></span></label>' +
      '<div id="cycBox" class="' + (p.cycle ? '' : 'hidden') + '" style="display:flex;gap:8px"><label class="field">Primer dia de l’última regla<input type="date" id="f-cs" value="' + esc(p.cycleStart || '') + '" max="' + t + '"></label><label class="field" style="max-width:120px">Durada (dies)<input type="number" id="f-cl" class="num-in" min="21" max="40" value="' + esc(p.cycleLen || 28) + '"></label></div>' +
      '<div class="small muted">Al·lèrgies o intoleràncies</div>' + chipGroup('allergies', ALLERGENS, p.allergies || [], true) +
      '<label class="field">' + (isNew ? 'Com et dius? (opcional)' : 'Nom') + '<input type="text" id="f-name" value="' + esc(p.name || '') + '" autocomplete="given-name"></label>') +
    '<div class="err hidden" id="f-err" role="alert"></div>';
}
function readProfile(base){
  var p = JSON.parse(JSON.stringify(base || {})), t = today(), e = [];
  var old = (base && base.health) || {};
  p.goalType = groupVal('goalType') || p.goalType || 'cursa';
  var race = p.goalType === 'cursa' || p.goalType === 'muntanya';
  p.level = groupVal('level') || p.level || 'intermedi';
  p.baseKm = $('#f-km').value === '' ? null : Number($('#f-km').value);
  p.age = $('#f-age').value ? Number($('#f-age').value) : null;
  p.weight = $('#f-w').value ? Number($('#f-w').value) : null;
  p.height = $('#f-h').value ? Number($('#f-h').value) : null;
  p.days = Number(groupVal('days')) || p.days || 4;
  p.longDay = Number(groupVal('longDay'));
  p.cycle = $('#f-cyc').checked; p.cycleStart = $('#f-cs').value || null; p.cycleLen = Number($('#f-cl').value) || 28;
  p.allergies = groupVal('allergies') || []; p.name = $('#f-name').value.trim();
  var inj = Number(groupVal('inj') || 0);
  p.health = { flags: groupVal('hflags') || [], inj: inj, injz: inj ? groupVal('injz') : null, injDate: inj ? (old.inj === inj && old.injDate ? old.injDate : t) : null, repro: groupVal('repro') || 'na', pp: $('#f-pp').value === '' ? null : Number($('#f-pp').value), cleared: !!old.cleared, ppDate: null };
  if (p.health.repro === 'postpart' && p.health.pp != null) p.health.ppDate = addDays(t, -7 * p.health.pp);
  if (race){
    p.raceDate = $('#f-date').value; p.goal = $('#f-goal').value.trim();
    if (p.goalType === 'muntanya'){
      var km = Number($('#f-tkm').value), dp = Number($('#f-tdp').value) || 0;
      if (!(km >= 5 && km <= 170)) e.push({ s: 1, m: 'Escriu la distància de la cursa de muntanya (entre 5 i 170 km).' });
      p.trail = { km: km, dp: dp }; var eq = km + dp / 100;
      p.race = eq <= 8 ? '5K' : (eq <= 16 ? '10K' : (eq <= 32 ? '21K' : '42K'));
      p.goal = '';
    } else { p.trail = null; p.race = groupVal('race') || p.race || '10K'; }
    if (!p.raceDate) e.push({ s: 1, m: 'Tria la data de la cursa.' });
    else if (daysBetween(t, p.raceDate) < 14) e.push({ s: 1, m: 'La cursa ha de ser d’aquí a dues setmanes com a mínim.' });
    else if (daysBetween(t, p.raceDate) > 210) e.push({ s: 1, m: 'De moment el pla arriba fins a 30 setmanes. Tria una cursa més propera.' });
    if (p.goal){ var g = parseTime(p.goal), pace = g / DIST[p.race]; if (!g) e.push({ s: 1, m: 'Escriu el temps com 45:00 o 1:45:00.' }); else if (pace < 150 || pace > 600) e.push({ s: 1, m: 'Aquest temps sembla poc realista per a la distància. Revisa’l.' }); }
    if (p.raceDate){
      var li = Math.max(0, LEVELS.indexOf(p.level)), need = MINW[p.race][li], wk = Math.floor(daysBetween(t, p.raceDate) / 7);
      if (!(Number(p.baseKm) >= 5) && p.race === '21K') need = Math.max(need, 16);
      if (!(Number(p.baseKm) >= 5) && p.race === '42K') need = Math.max(need, 24);
      if (p.trail && p.trail.km > 42) need = Math.max(need, li >= 2 ? 16 : 24);
      if (wk < need) e.push({ s: 2, m: 'Amb el teu nivell, per a aquesta cursa recomanem com a mínim ' + need + ' setmanes de preparació i en falten ' + wk + '. Tria una cursa més llunyana o més curta, o puja el nivell si ja corres més.' });
    }
  } else {
    p.trail = null; p.goal = ''; p.race = p.goalType === 'forma' ? '10K' : '5K';
    var mon = monday(t); p.raceDate = addDays(mon, 7 * 12 + 6);
  }
  if (p.age == null) e.push({ s: 2, m: 'Escriu la teva edat: ens ajuda a fer el pla més segur.' });
  else if (p.age < 14 || p.age > 100) e.push({ s: 2, m: 'Revisa l’edat.' });
  if (p.weight != null && (p.weight < 30 || p.weight > 300)) e.push({ s: 2, m: 'Revisa el pes (entre 30 i 300 kg).' });
  if (p.height != null && (p.height < 120 || p.height > 230)) e.push({ s: 2, m: 'Revisa l’alçada (en cm).' });
  if (p.level === 'elit' && p.days < 5) e.push({ s: 3, m: 'El nivell de competició necessita 5 dies o més.' });
  if (p.days === 7 && p.level !== 'elit') e.push({ s: 3, m: 'Entrenar 7 dies només té sentit a nivell de competició. Tria 6 o menys.' });
  if (p.health.repro === 'postpart' && p.health.pp == null) e.push({ s: 4, m: 'Indica quantes setmanes fa del part.' });
  if (p.health.inj && !p.health.injz) e.push({ s: 4, m: 'Indica on tens la lesió.' });
  if (p.cycle && !p.cycleStart) e.push({ s: 5, m: 'Indica el primer dia de l’última regla o desactiva l’opció del cicle.' });
  // conseqüències de seguretat
  if (hf('tca', p)){ p.noNumbers = true; p.bodyGoal = null; }
  if (['embaras', 'postpart', 'meno', 'na'].indexOf(p.health.repro) >= 0 && p.health.repro !== 'na') p.cycle = false;
  if (bodyGoalBlocked(p)) p.bodyGoal = null;
  if (p.lowImpact == null && (hf('artic', p) || Number(p.age) >= 70)) p.lowImpact = true;
  if (p.health.repro === 'embaras' && race) e.push({ s: 4, m: 'Durant l’embaràs no et preparem per a una cursa. Tria «Estar en forma» o «Salut i benestar» al pas 1.' });
  return { p: p, errors: e };
}
function setStep(n){
  regStep = n;
  $$('.step').forEach(function(s){ var on = Number(s.getAttribute('data-step')) === n; s.classList.toggle('hidden', !on); if (on && !reduced()){ s.style.animation = 'none'; void s.offsetWidth; s.style.animation = 'push .3s cubic-bezier(.2,.8,.2,1) both'; } });
  $('#regTitle').textContent = REG_TITLES[n - 1];
  $('#regCount').textContent = 'Pas ' + n + ' de 5';
  $('#regBar').style.width = (n * 20) + '%';
  $('#regNext').textContent = n === 5 ? 'Crear el meu pla' : 'Següent';
  showErr([]);
  var sc = $('.scroll'); if (sc) sc.scrollTop = 0;
  ivLog({ s: 'registre-pas-' + n });
}
var vRegistreBase = vRegistre;
vRegistre = function(){ return vRegistreBase().replace('Pas 1 de 4', 'Pas 1 de 5').replace('width:25%', 'width:20%'); };
function doCreate(p){
  p.periods = p.cycle && p.cycleStart ? [p.cycleStart] : [];
  S = { v: 3, profile: p, logs: {} }; S.plan = buildPlan(p, today()); save(); weekView = null;
  go('avui'); buzz(30); confetti();
  toast(isRaceGoal(p) ? 'Pla creat: ' + S.plan.n + ' setmanes fins a la cursa.' : 'Pla creat: ' + S.plan.n + ' setmanes. Es renovarà sol.');
}

/* ═══ src/5-v4.3/2-pla-sessions.js ═══ */
/* Kalyos · Versió 4.3 (seguretat) · sessions noves, restriccions i avisos de la sessió. */
/* ── Pla: sessions noves ── */
var RW = [[8, 1, 2], [8, 2, 2], [6, 3, 2], [5, 4, 1.5], [4, 6, 1.5], [3, 8, 1]];
function rwSession(stage, isLong){
  var r = RW[clamp(stage, 0, 5)].slice(); if (isLong) r[0] += 1;
  var runMin = r[0] * r[1], walkMin = (r[0] - 1) * r[2];
  return { type: 'easy', rw: true, title: 'Córrer-caminar · ' + r[0] + ' × ' + r[1] + ' min', km: Math.max(2, Math.round(runMin / 7 + (walkMin + 10) / 11)), min: Math.round(runMin + walkMin + 10), zone: 'Z2',
    blocks: [{ n: 'Escalfament caminant', d: '5 min', z: 'Z1', pace: 'Pas viu' }, { n: r[0] + ' × ' + r[1] + ' min corrent', d: fmtNum(r[2]) + ' min caminant entre cada un', z: 'Z2', pace: 'Molt suau: has de poder parlar' }, { n: 'Tornada a la calma caminant', d: '5 min', z: 'Z1', pace: 'Pas tranquil' }],
    why: 'Alternar córrer i caminar acumula temps de moviment amb poc impacte mentre ossos, tendons i cor s’adapten. És la manera més segura de començar.', src: ['progress', 'parq'], ev: 'moderada' };
}
function walkPelvic(wi){
  var m = 20 + Math.min(wi, 6) * 5;
  return { type: 'easy', cross: true, walkpp: true, title: 'Caminar + sòl pèlvic', km: 0, min: m + 10, zone: 'Z1',
    blocks: [{ n: 'Caminar a pas viu', d: m + ' min', z: 'Z1', pace: 'Còmode' }, { n: 'Exercicis de sòl pèlvic', d: '10 min', z: 'Z1', pace: 'Contraccions lentes i ràpides' }],
    why: 'Abans de tornar a córrer, les guies recomanen esperar unes 12 setmanes després del part i recuperar la força del sòl pèlvic. Si notes pèrdues d’orina, pes o dolor, consulta un fisioterapeuta de sòl pèlvic.', src: ['postpart'], ev: 'moderada' };
}
function hillSession(d, n){
  return { type: 'quality', hills: true, title: 'Pujades · ' + n + ' × 1 min', km: d.km, min: Math.round(25 + n * 3), zone: 'Z4', strength: d.strength,
    blocks: [{ n: 'Escalfament', d: '15 min', z: 'Z1', pace: 'Molt suau' }, { n: n + ' × 1 min en pujada', d: 'Baixa caminant o trotant', z: 'Z4', pace: 'Fort però controlat' }, { n: 'Tornada a la calma', d: '10 min', z: 'Z1', pace: 'Molt suau' }],
    why: 'A la muntanya, les pujades curtes milloren la força i la potència que necessitaràs a la cursa. Fes la baixada a poc a poc per protegir els quàdriceps.', src: ['strength', 'polar'], ev: 'moderada' };
}
function scaleSession(d, f){
  if (!d || d.type === 'race' || d.type === 'quality' || !d.km) return;
  var nk = Math.max(2, Math.round(d.km * f)); if (nk === d.km) return;
  d.min = Math.round(d.min * nk / d.km); d.km = nk;
  if (d.blocks && d.blocks[0] && /km/.test(d.blocks[0].d || '') && d.blocks.length === 1) d.blocks[0].d = nk + ' km';
  else if (d.dbl && d.blocks && /^\d+ km$/.test(d.blocks[0].d || '')) d.blocks[0].d = Math.max(2, nk - 7) + ' km';
}
var buildPlanBase = buildPlan;
buildPlan = function(p, from){
  var q = JSON.parse(JSON.stringify(p));
  if (!(Number(q.baseKm) > 0)) q.baseKm = 8;
  var plan = buildPlanBase(q, from), P = plan.paces, raceLo = addDays(p.raceDate, -6);
  var pre = ppWalkWeeks(p), rwN = needsRunWalk(p) || pre ? (Number(p.baseKm) > 2 ? 4 : 6) : 0;
  plan.weeks.forEach(function(w, wi){
    var hillN = 6;
    w.days.forEach(function(d, i){
      if (!d) return;
      var date = addDays(w.mon, i);
      if (d.type === 'race' && p.trail){ d.title = 'Cursa · ' + trailName(p); if (d.blocks[1]){ d.blocks[1].n = trailName(p); d.blocks[1].d = fmtNum(p.trail.km) + ' km'; d.blocks[1].pace = 'Per sensacions'; } d.why = 'Surt prudent: camina les pujades fortes des del principi, menja i beu cada 30–40 minuts i guarda forces per a les baixades del final.'; }
      if (d.type === 'race' && noRace(p)){ var e = easyRun(5, P, false); e.title = 'Test de forma · 5 km'; e.blocks[0].n = '5 km a ritme còmode-ràpid'; e.blocks[0].z = 'Z3'; e.why = 'Un test opcional per veure com has millorat. Si no et ve de gust, fes un rodatge suau.'; w.days[i] = e; return; }
      if (date >= raceLo){ if (noRace(p) && d.type === 'quality'){ var ez = easyRun(Math.max(4, Math.round(d.km * 0.8)), P, true); ez.strength = d.strength; w.days[i] = ez; } return; }
      if (wi < pre){ w.days[i] = walkPelvic(wi); return; }
      if (wi < pre + rwN){ var st = (6 - rwN) + (wi - pre); var rs = rwSession(st, d.type === 'long'); rs.strength = d.strength; w.days[i] = rs; return; }
      if (p.trail){
        if (d.type === 'quality' && /Tempo|llindar/.test(d.title)){ w.days[i] = hillSession(d, clamp(hillN + Math.floor(wi / 3), 6, 10)); return; }
        if (d.type === 'long'){ d.title = 'Tirada llarga per muntanya'; d.blocks[0].n = 'Tirada per corriols'; d.blocks[0].pace = 'Per sensacions: has de poder parlar'; d.note = 'Busca un recorregut amb pujades i baixades. Camina les pujades fortes, com faràs a la cursa.'; }
      }
    });
    if (p.level === 'elit' && !w.race){
      if (Number(p.days) === 7) w.days.forEach(function(d, i){ if (!d && addDays(w.mon, i) < raceLo) w.days[i] = easyRun(10, P, false); });
      var tot = w.days.reduce(function(a, d){ return a + (d && d.km ? d.km : 0); }, 0), c = 0;
      if (tot > 100) w.days.forEach(function(d){ if (d && d.type === 'easy' && !d.dbl && c < 2){ d.dbl = true; d.blocks.push({ n: 'Doble: segona sessió', d: '30–40 min', z: 'Z1', pace: 'Molt suau' }); d.km += 7; d.min += 35; d.title += ' + doble'; c++; } });
    }
  });
  // progressió més lenta: 60 anys o més, baix impacte o postpart.
  // També al nivell de competició: les sessions dobles no poden fer saltar el volum més d'un 10 % d'una setmana a l'altra.
  if (Number(p.age) >= 60 || p.lowImpact || pre || rwN || p.level === 'elit'){
    var maxPrev = null, fac = (Number(p.age) >= 60 || p.lowImpact || pre) ? 1.05 : 1.1;
    plan.weeks.forEach(function(w){
      var km = w.days.reduce(function(a, d){ return a + (d && d.km ? d.km : 0); }, 0);
      if (maxPrev != null && (!w.race || noRace(p)) && km > maxPrev * fac){
        // Les sèries i la cursa no s'escalen: el retall surt només dels rodatges i de la tirada llarga
        var fixed = w.days.reduce(function(a, d){ return a + (d && d.km && (d.type === 'quality' || d.type === 'race') ? d.km : 0); }, 0);
        var f = km > fixed ? Math.max(0, maxPrev * fac - fixed) / (km - fixed) : 1;
        w.days.forEach(function(d){ scaleSession(d, f); });
        // L'arrodoniment de cada sessió pot sumar uns quants km de més: es treuen del rodatge més llarg
        for (var g = 0; g < 20; g++){
          var now = w.days.reduce(function(a, d){ return a + (d && d.km ? d.km : 0); }, 0);
          if (now <= Math.round(maxPrev * fac)) break;
          var big = w.days.filter(function(d){ return d && (d.type === 'easy' || d.type === 'long') && d.km > 3; }).sort(function(x, y){ return y.km - x.km; })[0];
          if (!big) break;
          scaleSession(big, (big.km - 1) / big.km);
        }
      }
      var k2 = w.days.reduce(function(a, d){ return a + (d && d.km ? d.km : 0); }, 0);
      maxPrev = maxPrev == null ? k2 : Math.max(maxPrev, k2);
    });
  }
  plan.weeks.forEach(function(w){ w.km = Math.round(w.days.reduce(function(a, d){ return a + (d && d.km ? d.km : 0); }, 0)); });
  plan.rwWeeks = pre + rwN; plan.ppWeeks = pre;
  return plan;
};

/* ── Sessió del dia: restriccions dinàmiques ── */
function gentle(s, min, title, why){
  var P = S.plan.paces, o = easyRun(Math.max(2, Math.round(min * 60 / P.easy)), P, false);
  o.title = title; o.min = min; o.why = why; o.adjusted = true; o.restricted = true; o.strength = s.strength; o.src = ['parq']; o.ev = 'moderada';
  o.blocks[0].pace = 'Has de poder parlar sense esforç';
  return o;
}
function crossObj(s, why){ var mm = Math.max(25, Math.round((s.min || 35) * 1.1)); return { type: 'easy', cross: true, title: 'Bici, el·líptica, aigua o caminar ràpid', km: 0, min: mm, zone: 'Z2', blocks: [{ n: 'Activitat sense impacte', d: mm + ' min', z: 'Z2', pace: 'Has de poder parlar' }], why: why, src: ['strength'], ev: 'moderada', strength: s.strength }; }
var sessionFor42 = sessionFor;
sessionFor = function(date){
  var s = sessionFor42(date); if (!s || !S || !S.profile) return s;
  var p = S.profile, h = H(p);
  if (s.type === 'rest') return s;
  if (h.repro === 'embaras'){
    if (s.type === 'quality' || s.type === 'race') s = gentle(s, 35, 'Activitat suau · test de la parla', 'Durant l’embaràs es recomana activitat moderada (uns 150 minuts per setmana) i evitar la intensitat alta sense el vistiplau de l’equip obstètric. Para si notes mareig, dolor o pèrdues.');
    else if (s.min > 50) s = gentle(s, 45, 'Rodatge o caminada suau', 'Durant l’embaràs, sessions moderades de fins a uns 45–60 minuts. Escolta el cos i hidrata’t bé.');
    s.preg = true; s.src = ['preg']; s.ev = 'alta'; return s;
  }
  if (h.inj && h.injDate){
    var wks = h.inj === 1 ? 2 : (h.inj === 2 ? 3 : 4), end = addDays(h.injDate, 7 * wks);
    if (date < end){
      if (h.inj === 3 && date < addDays(h.injDate, 14)) return crossObj(s, 'Lesió forta: les dues primeres setmanes, només activitat sense dolor i visita un fisioterapeuta abans de tornar a córrer.');
      if (s.type === 'quality' || s.type === 'long' || s.type === 'race') return gentle(s, Math.round(s.min * 0.6), 'Tornada progressiva · suau', 'Tornes d’una lesió: fins al ' + fmtDay(end).toLowerCase() + ' no hi ha intensitat i el volum és més baix. Si el dolor torna o empitjora, para.');
      if (s.km){ s = JSON.parse(JSON.stringify(s)); scaleSession(s, 0.7); s.note = 'Tornada progressiva després de la lesió.'; }
    }
  }
  if (restricted(p) && (s.type === 'quality' || s.type === 'race')) return gentle(s, Math.min(45, Math.round(s.min * 0.8)), 'Rodatge suau (sense intensitat)', 'Has indicat una situació de salut que requereix el vistiplau d’un metge abans de fer intensitat alta. Fins llavors, només sessions suaus.');
  if (p.lowImpact && s.type === 'easy' && !s.cross && !s.rw){
    var mon = monday(date), first = null;
    for (var i = 0; i < 7; i++){ var d = addDays(mon, i), x = sessionFor42(d); if (x && x.type === 'easy' && !x.cross && !x.rw){ first = d; break; } }
    if (first === date) return crossObj(s, 'Baix impacte: un dels rodatges de la setmana el fas en bici, el·líptica, aigua o caminant ràpid. Protegeix les articulacions i manté la forma.');
  }
  return s;
};
var BALANCE = [['Equilibri sobre un peu', '3 × 30 s per cama'], ['Pujar i baixar un esglaó', '2 × 10 per cama']];
var strengthLevelBase = strengthLevel;
strengthLevel = function(date){ var l = strengthLevelBase(date), p = S.profile; if (Number(p.age) >= 65 || hf('artic') || H().repro === 'embaras' || H().repro === 'postpart') l = Math.min(l, 1); return l; };

/* ── Detall de sessió: avisos ── */
var vSessio42 = vSessio;
vSessio = function(date){
  var p = S.profile, h = H(p), extra = Number(p.age) >= 65 || hf('artic') || h.repro === 'peri' || h.repro === 'meno';
  var orig = STRENGTH_LV; if (extra) STRENGTH_LV = STRENGTH_LV.map(function(l){ return l.concat(BALANCE); });
  var html; try { html = vSessio42(date); } finally { STRENGTH_LV = orig; }
  var s = sessionFor(date || today()), notes = [];
  if (s && s.type !== 'rest'){
    if (hf('asma')) notes.push('Asma: porta l’inhalador, escalfa bé i, amb fred, pol·len o mala qualitat de l’aire, fes la sessió més suau o a cobert.');
    if (hf('dm1')) notes.push('Diabetis tipus 1: mesura la glucosa abans de sortir, porta hidrats ràpids i segueix la pauta del teu equip mèdic per ajustar la insulina.');
    if (hf('dm2')) notes.push('Diabetis tipus 2: si prens insulina o sulfonilurees, porta hidrats ràpids per si de cas.');
    if (hf('cor') || hf('pit')) notes.push('Para immediatament i demana ajuda si notes dolor al pit, falta d’aire desproporcionada, palpitacions o mareig.');
    if (s.preg) notes.push('Embaràs: para si notes mareig, dolor, contraccions, pèrdues de líquid o sang.');
    if (s.restricted && restricted(p)) notes.push('Quan el metge et doni el vistiplau, marca-ho a Avui o al Perfil i recuperarem les sessions d’intensitat.');
  }
  if (notes.length){ var card = '<div class="card warn">' + notes.map(function(n){ return '<p class="small">' + esc(n) + '</p>'; }).join('') + '</div>'; var k = html.indexOf('<div class="card"><span class="label">Intensitat</span>'); if (k < 0) k = html.indexOf('<div class="card"><span class="label">Per què</span>'); if (k > 0) html = html.slice(0, k) + card + html.slice(k); }
  return html;
};

/* ═══ src/5-v4.3/3-checkin-menjar-avui-perfil.js ═══ */
/* Kalyos · Versió 4.3 (seguretat) · check-in, menjar, cicle, avisos de seguretat i perfil. */
/* ── Check-in ràpid per defecte (amb dolor) ── */
CK_QUICK = [CK[0], { k: 'mood', q: 'Com et trobes?', l: ['Molt malament', 'Malament', 'Normal', 'Bé', 'Molt bé'], inv: false }, CK[CK.length - 1]];
var vCheckin42 = vCheckin;
vCheckin = function(){
  var fresh = !ckState; var h = vCheckin42();
  if (fresh && !UI.ckFull){ ckState.quick = true; h = vCheckin42(); }
  if (ckState.quick) h = h.replace('Tinc pressa: check-in de 2 preguntes', 'Fer el check-in complet (8 preguntes)').replace('data-act="ckQuick"', 'data-act="ckFull"');
  return h;
};

/* ── Menjar: pes ajustat, patologies, sense números ── */
function calcWeight(p){
  var w = Number(p.weight); if (!w) return null; var b = bmiOf(p);
  if (b != null && b >= 30){ var ref = 25 * Math.pow(p.height / 100, 2); return { w: Math.round(ref + 0.4 * (w - ref)), adj: true }; }
  if (b == null && w > 110) return { w: 100, adj: true, noH: true };
  return { w: w, adj: false };
}
var macrosForBase = macrosFor;
macrosFor = function(dt){
  var p = S.profile, w0 = p.weight, bg = p.bodyGoal, cw = calcWeight(p);
  p.weight = cw ? cw.w : 65; if (bodyGoalBlocked(p)) p.bodyGoal = null;
  var r; try { r = macrosForBase(dt); } finally { p.weight = w0; p.bodyGoal = bg; }
  if (cw && cw.adj) r.note = (r.note ? r.note + ' ' : '') + (cw.noH ? 'Afegeix l’alçada al perfil per afinar les quantitats.' : 'Calculem amb un pes ajustat de ' + cw.w + ' kg perquè les quantitats siguin realistes.');
  return r;
};
function lockNumbers(p){ return !p.weight || hf('tca', p) || hf('renal', p); }
var vMenjarBase = vMenjar;
vMenjar = function(){
  var p = S.profile, nn0 = p.noNumbers, lock = lockNumbers(p);
  if (lock) p.noNumbers = true;
  var h; try { h = vMenjarBase(); } finally { p.noNumbers = nn0; }
  if (lock) h = h.replace(/<button type="button" class="chip" data-act="numbers"[^>]*>[^<]*<\/button>/, '');
  if (hf('dm1')) h = h.replace('Entrenes d’hora: per a sessions suaus pots anar en dejú; per a sèries o tirades llargues, pren abans una mica d’hidrats ràpids (un plàtan o un suc).', 'Amb diabetis tipus 1, no entrenis en dejú sense la pauta del teu equip mèdic.');
  var notes = [];
  if (!p.weight && !hf('tca')) notes.push('Sense pes no calculem grams: et mostrem com hauria de ser el plat. Si vols números, afegeix el pes al perfil.');
  if (hf('renal')) notes.push('Amb malaltia renal, la quantitat de proteïna l’ha de pautar el teu nefròleg o dietista-nutricionista. Aquí no te la mostrem.');
  if (hf('dm1')) notes.push('Diabetis tipus 1: les quantitats d’hidrats s’han d’ajustar amb la insulina. Revisa-les amb el teu equip mèdic.');
  if (hf('dm2')) notes.push('Diabetis tipus 2: reparteix els hidrats al llarg del dia, prioritza els integrals i llegums, i consulta les quantitats amb el teu equip.');
  if (H().repro === 'embaras') notes.push('Embaràs: menja segons la gana, evita la càrrega d’hidrats i limita la cafeïna a 200 mg al dia. Segueix les indicacions de la llevadora.');
  if (H().repro === 'peri' || H().repro === 'meno') notes.push('Menopausa: reparteix la proteïna en tots els àpats i assegura’t calci i vitamina D per protegir els ossos.');
  if (notes.length){ var card = '<div class="card warn">' + notes.map(function(n){ return '<p class="small">' + esc(n) + '</p>'; }).join('') + '</div>'; var k = h.indexOf('<div class="card" style="align-items:center;gap:14px">'); if (k > 0) h = h.slice(0, k) + card + h.slice(k); }
  return h;
};

/* ── Cicle i situacions de la dona ── */
var vCicleBase = vCicle;
vCicle = function(){
  var h = vCicleBase(), r = H().repro, msg = '';
  if (r === 'hormonal') msg = 'Amb anticonceptius hormonals no hi ha fases naturals: les dates de fase són orientatives. Registra el sagnat i com et trobes.';
  if (r === 'peri') msg = 'A la perimenopausa els cicles poden ser irregulars. Registra la regla i els símptomes (sufocacions, son) per veure com afecten l’entrenament.';
  if (r === 'meno') msg = 'Has indicat menopausa: el seguiment del cicle no s’aplica. Pots desactivar-lo al perfil.';
  if (amenorrhea()) msg = 'Fa més de 3 mesos sense regla. En esportistes pot ser un senyal de poca energia (REDs). Consulta un metge o dietista-nutricionista.';
  if (!msg) return h;
  var k = h.indexOf('<div class="scroll'); if (k < 0) return h; k = h.indexOf('>', k) + 1;
  return h.slice(0, k) + '<div class="card warn"><p class="small">' + esc(msg) + '</p></div>' + h.slice(k);
};
function amenorrhea(){ var p = S.profile, r = H().repro; if (r === 'amenorrea') return true; if (p.cycle && (r === 'natural' || r === 'na' || !r)){ var ci = cycleInfo(today()); return !!(ci && ci.day > 90); } return false; }

/* ── Avui: avisos de seguretat, mode senzill, objectius sense cursa ── */
function safetyCards(){
  var p = S.profile, h = H(p), t = today(), out = '';
  if (restricted(p)) out += '<div class="card warn"><span class="label" style="color:var(--ev-mod)">Vistiplau mèdic</span><p class="small">Pel que has indicat a la teva salut, et recomanem parlar amb un metge abans de fer intensitat alta. Mentrestant, el pla només té sessions suaus.</p><button type="button" class="btn sm secondary" data-act="clearSheet">Ja tinc el vistiplau</button><button type="button" class="link" data-act="sources" data-keys="parq" data-ev="alta">Per què ›</button></div>';
  if (h.repro === 'embaras') out += '<div class="card accent"><span class="label" style="color:var(--brand)">Mode embaràs</span><p class="small">Activitat moderada, uns 150 minuts per setmana, sense sèries ni curses. Has de poder parlar mentre et mous. Segueix sempre les indicacions de la llevadora.</p><button type="button" class="link" data-act="sources" data-keys="preg" data-ev="alta">Font ›</button></div>';
  if (h.repro === 'postpart' && S.plan.ppWeeks && weekOf(t) && weekOf(t).i < S.plan.ppWeeks) out += '<div class="card accent"><span class="label" style="color:var(--brand)">Postpart</span><p class="small">Ara toca caminar i recuperar el sòl pèlvic. Les guies recomanen tornar a córrer a partir de les 12 setmanes i, si pots, després d’una valoració amb un fisioterapeuta de sòl pèlvic.</p><button type="button" class="link" data-act="sources" data-keys="postpart" data-ev="moderada">Font ›</button></div>';
  if (h.inj && h.injDate){ var wks = h.inj === 1 ? 2 : (h.inj === 2 ? 3 : 4), end = addDays(h.injDate, 7 * wks); if (t < end) out += '<div class="card warn"><span class="label" style="color:var(--ev-mod)">Tornada després de la lesió</span><p class="small">Fins al ' + fmtDay(end).toLowerCase() + ', sessions suaus i més curtes' + (h.inj >= 2 ? ', i et recomanem una visita al fisioterapeuta' : '') + '. Si el dolor torna, indica-ho al check-in.</p><button type="button" class="link" data-act="injDone">Ja estic recuperat ›</button></div>'; }
  if (amenorrhea()) out += '<div class="card warn"><span class="label" style="color:var(--ev-mod)">Atenció</span><p class="small">Fa més de 3 mesos sense regla. Pot ser un senyal de poca energia disponible (REDs), que afecta els ossos i el rendiment. Consulta un metge o un dietista-nutricionista.</p><button type="button" class="link" data-act="sources" data-keys="reds" data-ev="alta">Font ›</button></div>';
  var w = weekOf(t); if (w && S.plan.rwWeeks && w.i < S.plan.rwWeeks && w.i >= (S.plan.ppWeeks || 0) && !UI.rwSeen) out += '<div class="card accent"><span class="label" style="color:var(--brand)">Córrer-caminar</span><p class="small">Les primeres setmanes alternes córrer i caminar. Cada setmana corres una mica més. És la manera més segura de començar.</p><button type="button" class="link" data-act="rwSeen">Entesos ›</button></div>';
  if (Number(p.age) >= 70 && !UI.simple && !UI.simpleAsk) out += '<div class="card"><span class="label">Mode senzill</span><p class="small">Vols una versió amb menys pantalles i la lletra més gran?</p><div class="grid2"><button type="button" class="btn sm" data-act="simpleOn">Sí</button><button type="button" class="btn sm secondary" data-act="simpleNo">No, gràcies</button></div></div>';
  if ((h.repro === 'peri' || h.repro === 'meno') && !UI.menoSeen) out += '<div class="card"><span class="label">Menopausa</span><p class="small">En aquesta etapa la força és clau per als ossos i els músculs: el pla hi afegeix exercicis d’equilibri. Si les sufocacions o el son t’afecten, indica-ho al check-in i ajustarem.</p><button type="button" class="link" data-act="menoSeen">Entesos ›</button></div>';
  return out;
}
function vAvuiSimple(){
  var t = today(), p = S.profile, s = sessionFor(t), c = Lget(t).checkin, rd = readiness(c), done = Lget(t).done;
  return '<div class="scroll simplev"><div class="row" style="justify-content:space-between;align-items:center"><span class="muted">' + greeting() + (p.name ? ', ' + esc(p.name) : '') + '</span><button type="button" class="link" data-act="simpleOff">Mode complet</button></div>' +
    safetyCards() +
    (c ? '<div class="card" style="align-items:center;text-align:center"><span class="label">Com estàs avui</span><span class="num" style="font-size:64px;line-height:1">' + rd + '</span><span class="muted">de 100</span></div>' : '<a class="btn big-cta" href="#checkin">Com t’has llevat? (3 preguntes)</a>') +
    '<a class="card tap" href="#sessio/' + t + '"><span class="label">Avui</span><h2 style="font-size:26px">' + esc(s ? s.title : 'Descans') + '</h2>' + (s && s.min ? '<span class="muted">' + Math.round(s.min) + ' minuts</span>' : '') + (done ? '<span style="color:var(--up);font-weight:600">Feta ✓</span>' : '') + '</a>' +
    '<a class="card tap" href="#menjar"><span class="label">Menjar</span><h2 style="font-size:22px">Com ha de ser el plat avui</h2></a>' +
    '<a class="card tap" href="#ia"><span class="label">Dubtes</span><h2 style="font-size:22px">Pregunta a Kalyos</h2></a></div>';
}
var vAvui42 = vAvui;
vAvui = function(){
  if (UI.simple) return vAvuiSimple();
  var h = vAvui42(), p = S.profile, cards = avuiOff === 0 ? safetyCards() : '';
  if (noRace(p)){
    h = h.replace(/<a class="card tap racecard"[\s\S]*?<\/a>/, '').replace(/<span class="cd">Falten -?\d+ dies<\/span>/, '<span class="cd">' + esc(goalName(p)) + '</span>');
  }
  if (cards){ var k = h.indexOf('<a class="card tap plan"'); if (k < 0) k = h.indexOf('<div class="wgrid">'); h = k > 0 ? h.slice(0, k) + cards + h.slice(k) : h + cards; }
  return h;
};
var notificationsBase = notifications;
notifications = function(){
  var n = notificationsBase(), p = S.profile;
  if (noRace(p)) n = n.filter(function(x){ return x.ic !== 'race'; });
  if (restricted(p)) n.unshift({ ic: 'rest', t: 'Pendent: vistiplau mèdic', d: 'Fins llavors, el pla no té intensitat alta.', href: '#avui' });
  if (!UI.lastBackup || daysBetween(UI.lastBackup, today()) >= 7) n.push({ ic: 'long', t: 'Fes una còpia de seguretat', d: 'Les dades només són en aquest mòbil. Copia el codi i guarda’l.', href: '#perfil' });
  return n;
};
var proactiveBase = proactive;
proactive = function(){ var r = proactiveBase(); if (r && r.q === 'taper' && noRace(S.profile)) return null; return r; };
function stripRace(h){
  var p = S.profile; if (!noRace(p)) return h;
  return h.replace(/>Acabar-la bé</g, '>' + esc(goalName(p)) + '<').replace(/Pla de [^<·]+ · cursa el [^<]*/g, 'Pla · ' + esc(goalName(p))).replace(/Cap a la? [^<]*/g, 'Objectiu: ' + esc(goalName(p))).replace(/(Mitja marató|Marató|5K|10K) · \d+ de [a-zç]+/g, esc(goalName(p)));
}
var vEntrenar42 = vEntrenar;
vEntrenar = function(){ return stripRace(vEntrenar42()); };
var vProgres43 = vProgres;
vProgres = function(){ return stripRace(vProgres43()); };
var vCursaBase = vCursa;
vCursa = function(){
  var p = S.profile;
  if (noRace(p)) return topbar('Pla de cursa', 'avui') + '<div class="scroll"><div class="card" style="align-items:center;text-align:center">' + emptyArt('ring') + '<p class="small muted">Ara entrenes sense cursa. Si en vols preparar una, canvia l’objectiu al perfil.</p><a class="btn sm" href="#perfil" style="max-width:240px">Canviar l’objectiu</a></div></div>';
  var rc0 = RACE_CHECK; if (p.trail) RACE_CHECK = RACE_CHECK.concat(['Material obligatori de la cursa', 'Frontal i bateries', 'Bastons provats, si en portes']);
  var h; try { h = vCursaBase(); } finally { RACE_CHECK = rc0; }
  if (p.trail) h = h.replace(/<div class="card"><div class="row" style="justify-content:space-between"><span class="label">Ritme per km[\s\S]*?<div class="ptable">[\s\S]*?<\/div><\/div>/, '<div class="card"><span class="label">Ritme a la muntanya</span><p class="small">A la muntanya el ritme per km no serveix: guia’t per l’esforç. Camina les pujades fortes des del principi, menja i beu cada 30–40 minuts i guarda forces per a les baixades del final.</p></div>');
  return h;
};

/* ── Perfil: salut, mode senzill, objectiu corporal segur ── */
var vPerfil43 = vPerfil;
vPerfil = function(){
  var p = S.profile, h = H(p), html = vPerfil43().replace(/data-act="editSec" data-v="4"/g, 'data-act="editSec" data-v="5"');
  var flags = (h.flags || []).map(function(k){ var f = HFLAGS.filter(function(x){ return x[0] === k; })[0]; return f ? f[1] : k; });
  var rep = REPRO.filter(function(x){ return x[0] === (h.repro || 'na'); })[0];
  var health = '<div class="card"><div class="row" style="justify-content:space-between"><span class="label">La teva salut</span><button type="button" class="link" data-act="editSec" data-v="4">Editar ›</button></div>' +
    '<span class="small">' + (flags.length ? esc(flags.join(' · ')) : 'Cap condició indicada') + '</span>' +
    '<span class="small muted">' + (h.inj ? 'Lesió ' + ['', 'lleu', 'moderada', 'forta'][h.inj] + (h.injz ? ' · ' + esc(h.injz) : '') + ' · ' : '') + (rep && rep[0] !== 'na' ? esc(rep[1]) : '') + '</span>' +
    (needClear(p) ? (h.cleared ? '<span class="xs" style="color:var(--up)">Vistiplau mèdic indicat</span><button type="button" class="link xs" data-act="clearUndo">Treure el vistiplau</button>' : '<button type="button" class="btn sm secondary" data-act="clearSheet">Ja tinc el vistiplau mèdic</button>') : '') +
    '<label class="row" style="min-height:44px"><span style="flex:1;font-weight:600">Pla de baix impacte<span class="muted" style="display:block;font-size:13px;font-weight:400">Un rodatge per setmana en bici, aigua o caminant</span></span><span class="switch"><input type="checkbox" id="p-low"' + (p.lowImpact ? ' checked' : '') + '><span></span></span></label>' +
    '<label class="row" style="min-height:44px"><span style="flex:1;font-weight:600">Mode senzill<span class="muted" style="display:block;font-size:13px;font-weight:400">Menys pantalles i lletra més gran</span></span><span class="switch"><input type="checkbox" id="p-simple"' + (UI.simple ? ' checked' : '') + '><span></span></span></label></div>';
  var k = html.indexOf('<div class="card"><span class="label">Pausar el pla</span>'); html = k > 0 ? html.slice(0, k) + health + html.slice(k) : html + health;
  var blk = bodyGoalBlocked(p);
  if (blk) html = html.replace(/<div class="chips"[^>]*data-group="pbody"[\s\S]*?<\/div>/, '<p class="small" style="color:var(--ev-mod)">' + esc(blk) + '</p>');
  html = html.replace('<label class="field" style="max-width:140px">Edat', '<label class="field" style="max-width:140px">Alçada (cm)<input type="number" id="p-height" class="num-in" min="120" max="230" value="' + esc(p.height || '') + '"></label><label class="field" style="max-width:140px">Edat');
  return stripRace(html).replace('Versió web de prova 4.2', 'Versió web de prova 4.5');
};

/* ═══ src/5-v4.3/4-rellotge-accions.js ═══ */
/* Kalyos · Versió 4.3 (seguretat) · importar del rellotge i accions. */
/* ── Importar activitats del rellotge (GPX o TCX) ── */
function parseActivity(txt){
  var doc = new DOMParser().parseFromString(txt, 'application/xml'), pts = doc.getElementsByTagName('trkpt');
  var hav = function(a, b){ var R = 6371, r = Math.PI / 180, dl = (b[0] - a[0]) * r, dn = (b[1] - a[1]) * r, x = Math.sin(dl / 2) * Math.sin(dl / 2) + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dn / 2) * Math.sin(dn / 2); return 2 * R * Math.asin(Math.sqrt(x)); };
  if (pts.length){
    var km = 0, prev = null, t0 = null, t1 = null;
    for (var i = 0; i < pts.length; i++){ var pt = [Number(pts[i].getAttribute('lat')), Number(pts[i].getAttribute('lon'))], tm = pts[i].getElementsByTagName('time')[0]; if (prev) km += hav(prev, pt); prev = pt; if (tm){ var d = new Date(tm.textContent); if (!t0) t0 = d; t1 = d; } }
    return { km: r1(km), min: t0 && t1 ? Math.round((t1 - t0) / 60000) : null, date: t0 ? t0.toISOString().slice(0, 10) : today() };
  }
  var laps = doc.getElementsByTagName('Lap');
  if (laps.length){
    var sec = 0, m = 0, st = laps[0].getAttribute('StartTime');
    for (var j = 0; j < laps.length; j++){ var tt = laps[j].getElementsByTagName('TotalTimeSeconds')[0], dm = laps[j].getElementsByTagName('DistanceMeters')[0]; sec += tt ? Number(tt.textContent) : 0; m += dm ? Number(dm.textContent) : 0; }
    return { km: r1(m / 1000), min: Math.round(sec / 60), date: st ? st.slice(0, 10) : today() };
  }
  return null;
}
var importData = null;
function importPick(){
  var inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.gpx,.tcx,application/gpx+xml,application/xml,text/xml';
  inp.onchange = function(){ var f = inp.files && inp.files[0]; if (!f) return; var rd = new FileReader(); rd.onload = function(){ var a = null; try { a = parseActivity(String(rd.result)); } catch (e) {} if (!a || !a.km){ toast('No hem pogut llegir el fitxer. Prova amb un GPX o TCX.', 'warn'); return; } importData = a; openSheet('Activitat importada', '<div style="display:flex;flex-direction:column;gap:12px"><div class="grid2"><div class="card" style="gap:2px"><span class="label">Distància</span><span class="num" style="font-size:30px">' + fmtNum(a.km) + ' km</span></div><div class="card" style="gap:2px"><span class="label">Temps</span><span class="num" style="font-size:30px">' + (a.min || '–') + ' min</span></div></div><span class="small muted">' + fmtLong(a.date) + '</span><div class="small muted">Quin esforç t’ha costat? (1–10)</div>' + chipGroup('imprpe', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function(v){ return [String(v), String(v)]; }), '5') + '<button type="button" class="btn" data-act="importSave">Desar la sessió</button></div>'); }; rd.readAsText(f); };
  inp.click();
}


/* ── Accions ── */
function handleV43(act, a){
  var p = S && S.profile, t = today();
  switch (act){
    case 'regNext': {
      var r = readProfile({}); var errs = r.errors.filter(function(x){ return x.s === regStep; });
      if (errs.length) return showErr(errs), true;
      if (regStep < 5){ buzz(8); setStep(regStep + 1); return true; }
      if (r.errors.length){ setStep(r.errors[0].s); showErr(r.errors.filter(function(x){ return x.s === regStep; })); return true; }
      doCreate(r.p); return true;
    }
    case 'regBack': if (regStep > 1) setStep(regStep - 1); else go('benvinguda'); return true;
    case 'editSec': {
      var n = Number(a.getAttribute('data-v'));
      openSheet(['', 'L’objectiu', 'Com corres', 'Entrenaments', 'La teva salut', 'Més detalls'][n], '<div class="stepped" style="display:flex;flex-direction:column;gap:14px">' + profileForm(S.profile, false, true) + '<button type="button" class="btn" data-act="saveSec" data-v="' + n + '">Desar i recalcular el pla</button></div>');
      $$('.sheet .step').forEach(function(s){ s.classList.toggle('hidden', Number(s.getAttribute('data-step')) !== n); });
      return true;
    }
    case 'ckFull': UI.ckFull = true; uiSave(); ckState.quick = false; ckState.step = 0; route(); return true;
    case 'ckQuick': UI.ckFull = false; uiSave(); ckState.quick = true; ckState.step = 0; route(); return true;
    case 'ckSave': {
      var dd = ckState.d, quick = ckState.quick, pain = Number(groupVal('ckpain') || 0);
      var need = quick ? [dd.mood] : [dd.sleepQ, dd.fatigue, dd.soreness, dd.stress, dd.mood];
      if (need.some(function(v){ return !v; })){ toast('Respon totes les preguntes abans de desar.', 'warn'); return true; }
      L(t).checkin = { sleepH: hoursBetween(dd.bed, dd.wake), bed: dd.bed, wake: dd.wake, sleepQ: quick ? (dd.mood >= 4 ? 4 : 3) : dd.sleepQ, fatigue: quick ? 6 - dd.mood : dd.fatigue, soreness: quick ? 3 : dd.soreness, stress: quick ? null : dd.stress, mood: dd.mood, rhr: dd.rhr ? Number(dd.rhr) : null, pain: pain, painZone: pain ? dd.painZone : null, quick: quick };
      save(); ckState = null; buzzOk(); go('avui'); toast('Check-in desat. Puntuació del dia: ' + readiness(L(t).checkin) + '.'); return true;
    }
    case 'clearSheet': openSheet('Vistiplau mèdic', '<p class="small">Confirma que un metge t’ha dit que pots fer exercici d’intensitat alta (sèries, curses) amb la teva situació de salut.</p><p class="small muted">Kalyos no ho pot comprovar: és responsabilitat teva. Si tens qualsevol símptoma nou, para i consulta.</p><button type="button" class="btn" data-act="clearOk">Sí, tinc el vistiplau</button><button type="button" class="btn secondary" data-act="closeSheet">Encara no</button>'); return true;
    case 'clearOk': p.health = p.health || {}; p.health.cleared = true; p.health.clearedDate = t; save(); closeSheet(); route(); toast('Vistiplau desat. Tornem a les sessions d’intensitat.'); return true;
    case 'clearUndo': p.health.cleared = false; save(); route(); return true;
    case 'injDone': p.health.inj = 0; p.health.injDate = null; save(); route(); toast('Perfecte! Tornem al pla normal.'); return true;
    case 'rwSeen': UI.rwSeen = true; uiSave(); route(); return true;
    case 'menoSeen': UI.menoSeen = true; uiSave(); route(); return true;
    case 'simpleOn': UI.simple = true; UI.simpleAsk = true; UI.text = 'gran'; uiSave(); go('avui'); return true;
    case 'simpleNo': UI.simpleAsk = true; uiSave(); route(); return true;
    case 'simpleOff': UI.simple = false; uiSave(); route(); return true;
    case 'numbers': if (lockNumbers(p)){ toast(hf('tca') ? 'En el teu cas, Kalyos no mostra números.' : (!p.weight ? 'Afegeix el pes al perfil per veure els números.' : 'Amb malaltia renal, les quantitats les ha de pautar el teu equip.'), 'info'); return true; } return false;
    case 'saveBody': {
      var blk = bodyGoalBlocked(Object.assign({}, p, { height: $('#p-height') && $('#p-height').value ? Number($('#p-height').value) : p.height }));
      if ($('#p-height') && $('#p-height').value) p.height = Number($('#p-height').value);
      var bg = groupVal('pbody') || '';
      if (bg && blk){ toast(blk, 'warn'); return true; }
      if (bg === 'perdre' && p.weight && p.height && bmiOf(p) < 20){ toast('Amb el teu IMC no és recomanable perdre pes.', 'warn'); return true; }
      return false;
    }
    case 'cafCalc': {
      if (H().repro === 'embaras'){ openSheet('Cafeïna', '<p class="small">Durant l’embaràs, la recomanació és no superar els 200 mg de cafeïna al dia en total (uns 2 cafès) i no fer-la servir per rendir.</p>' + evBadge('alta') + '<button type="button" class="link" data-act="sources" data-keys="efsacaf" data-ev="alta">Font ›</button>'); return true; }
      if (hf('cor') || hf('pit')){ openSheet('Cafeïna', '<p class="small">Amb problemes de cor o de pressió arterial, consulta el teu metge abans de fer servir cafeïna per rendir.</p>'); return true; }
      return false;
    }
    case 'fabMenu': {
      openSheet('Què vols fer?', '<div class="fabmenu">' + [['sessio/' + t, 'Registrar la sessió', 'easy'], [p && p.cycle ? 'cicle' : 'perfil', 'Registrar la regla', 'race'], ['ia', 'Pregunta a Kalyos', 'quality']].map(function(x){ return '<a class="card tap row" href="#' + x[0] + '" style="flex-direction:row;gap:12px;align-items:center">' + sIcon(x[2], 22) + '<span style="font-weight:600">' + x[1] + '</span></a>'; }).join('') + '<button type="button" class="card tap row" data-act="importAct" style="flex-direction:row;gap:12px;align-items:center">' + sIcon('long', 22) + '<span style="font-weight:600">Importar del rellotge (GPX o TCX)</span></button><button type="button" class="card tap row" data-act="feedback" style="flex-direction:row;gap:12px;align-items:center">' + sIcon('rest', 22) + '<span style="font-weight:600">Enviar una opinió</span></button></div>');
      return true;
    }
    case 'importAct': closeSheet(); importPick(); return true;
    case 'importSave': { var d = importData; if (!d) return true; L(d.date).done = { km: d.km, min: d.min || Math.round(d.km * 6), rpe: Number(groupVal('imprpe') || 5), src: 'import' }; save(); importData = null; closeSheet(); route(); buzzOk(); toast('Sessió importada: ' + fmtNum(d.km) + ' km.'); return true; }
    case 'bkCopy': UI.lastBackup = t; uiSave(); return false;
  }
  return false;
}
function renewPlan(){
  var p = S && S.profile; if (!p || !noRace(p)) return;
  if (today() < addDays(p.raceDate, -6)) return;
  var km = []; for (var i = 1; i <= 28; i++){ var l = Lget(addDays(today(), -i)).done; if (l) km.push(Number(l.km) || 0); }
  var wk = km.reduce(function(a, b){ return a + b; }, 0) / 4;
  if (wk >= 5) p.baseKm = Math.round(wk);
  p.raceDate = addDays(monday(today()), 7 * 12 + 6);
  S.plan = buildPlan(p, today()); save(); toast('Comença un nou bloc de 12 setmanes.');
}
function v43Init(){
  document.addEventListener('click', function(e){
    var g = e.target.closest('[data-group="goalType"] .chip, [data-group="inj"] .chip, [data-group="repro"] .chip');
    if (g) setTimeout(function(){
      var gt = groupVal('goalType'), race = gt === 'cursa' || gt === 'muntanya';
      if ($('#raceBox')) $('#raceBox').classList.toggle('hidden', !race);
      if ($('#noRaceHint')) $('#noRaceHint').classList.toggle('hidden', race);
      if ($('#roadBox')) $('#roadBox').classList.toggle('hidden', gt === 'muntanya');
      if ($('#trailBox')) $('#trailBox').classList.toggle('hidden', gt !== 'muntanya');
      if ($('#injBox')) $('#injBox').classList.toggle('hidden', !Number(groupVal('inj') || 0));
      if ($('#ppBox')) $('#ppBox').classList.toggle('hidden', groupVal('repro') !== 'postpart');
    }, 0);
  });
  document.addEventListener('change', function(e){
    if (e.target.id === 'p-low'){ S.profile.lowImpact = e.target.checked; S.plan = buildPlan(S.profile, today()); save(); toast(e.target.checked ? 'Pla de baix impacte activat.' : 'Pla de baix impacte desactivat.'); }
    if (e.target.id === 'p-simple'){ UI.simple = e.target.checked; UI.simpleAsk = true; if (UI.simple) UI.text = 'gran'; uiSave(); route(); }
  });
  try { renewPlan(); } catch (e) {}
  window.removeEventListener('hashchange', route42); window.addEventListener('hashchange', route);
}
R42.cursa = vCursa;
var handleV42base = handleV42;
handleV42 = function(act, a){ if (act === 'fabMenu') return handleV43(act, a); return handleV42base(act, a); };
KB.push(
  { id: 'preg', k: ['embaras', 'embaràs', 'embarassada', 'gestacio'], q: 'Puc córrer embarassada?', ev: 'alta', src: ['preg'], a: 'Sí, si no hi ha contraindicacions i l’equip obstètric hi està d’acord. Es recomanen uns 150 minuts setmanals d’activitat moderada. Si ja corries, pots continuar a ritme suau, escoltant el cos.', you: function(){ return H().repro === 'embaras' ? 'Tens activat el mode embaràs: el pla no té sèries ni curses.' : 'Si et quedes embarassada, indica-ho a la teva salut al perfil.'; } },
  { id: 'postpart', k: ['part', 'postpart', 'sol pelvic', 'sòl pèlvic', 'despres del part'], q: 'Quan puc tornar a córrer després del part?', ev: 'moderada', src: ['postpart'], a: 'Les guies recomanen esperar unes 12 setmanes, caminar i treballar el sòl pèlvic abans. Si notes pèrdues d’orina, pes a la zona pèlvica o dolor, consulta un fisioterapeuta de sòl pèlvic.', you: function(){ return H().repro === 'postpart' ? 'El teu pla comença caminant i passa a córrer-caminar progressivament.' : 'Si has tingut un fill fa poc, indica-ho al perfil.'; } },
  { id: 'meno', k: ['menopausa', 'perimenopausa', 'sufocacions', 'climateri'], q: 'Com afecta la menopausa a l’entrenament?', ev: 'moderada', src: ['strength', 'reds'], a: 'Amb la menopausa es perd múscul i densitat òssia més de pressa. La força dues vegades per setmana, prou proteïna, calci i vitamina D ajuden a protegir-los. Córrer continua sent molt recomanable.', you: function(){ return H().repro === 'meno' || H().repro === 'peri' ? 'El teu pla ja hi afegeix exercicis d’equilibri a la força.' : 'Si hi ets, pots indicar-ho al perfil.'; } },
  { id: 'diab', k: ['diabetis', 'diabetes', 'glucosa', 'insulina', 'hipoglucemia'], q: 'Puc córrer amb diabetis?', ev: 'alta', src: ['diab'], a: 'Sí, i és molt beneficiós. Amb diabetis tipus 1 cal mesurar la glucosa abans, durant les sessions llargues i després, portar hidrats ràpids i ajustar la insulina amb l’equip mèdic.', you: function(){ return hf('dm1') || hf('dm2') ? 'Ho tenim en compte: veuràs avisos a les sessions i a Menjar.' : 'Si tens diabetis, indica-ho a la teva salut.'; } },
  { id: 'asma', k: ['asma', 'inhalador', 'ofec', 'broncoespasme'], q: 'Puc córrer amb asma?', ev: 'moderada', src: ['parq'], a: 'Sí, amb l’asma ben controlada. Escalfa de manera progressiva, porta sempre l’inhalador i, amb fred, pol·len o contaminació, baixa la intensitat o entrena a cobert.', you: function(){ return hf('asma') ? 'Veuràs un recordatori a cada sessió.' : 'Si tens asma, indica-ho al perfil.'; } },
  { id: 'rw', k: ['començar', 'comencar', 'principiant', 'caminar', 'zero'], q: 'Com començo a córrer des de zero?', ev: 'moderada', src: ['progress', 'parq'], a: 'Alternant córrer i caminar: per exemple, 8 vegades 1 minut corrent i 2 caminant, i cada setmana una mica més de córrer. En 6 setmanes pots córrer uns 25 minuts seguits.', you: function(){ return S.plan.rwWeeks ? 'El teu pla comença així.' : 'Si et costa, pots tornar a fer el pla amb l’objectiu «Començar a córrer».'; } },
  { id: 'trail', k: ['muntanya', 'trail', 'desnivell', 'ultra', 'baixades'], q: 'Com preparo una cursa de muntanya?', ev: 'moderada', src: ['strength', 'polar'], a: 'Amb el mateix principi de molt volum suau, afegint pujades, tirades per corriols i força. A la cursa, camina les pujades fortes i menja des del principi.', you: function(){ return S.profile.trail ? 'El teu pla ja inclou pujades i tirades per muntanya.' : 'Pots triar «Cursa de muntanya» com a objectiu.'; } }
);
TOPICS.push(['Situacions especials', ['preg', 'postpart', 'meno', 'diab', 'asma', 'rw', 'trail']]);
(function(){ var f = KB.filter(function(x){ return x.id === 'fasted'; })[0]; if (f){ var y = f.you; f.you = function(){ return hf('dm1') ? 'Amb diabetis tipus 1, no corris en dejú sense la pauta del teu equip mèdic: hi ha risc d’hipoglucèmia.' : y(); }; } })();
var route42 = route;
route = function(){ applyLabels(); route42(); var app = $('#app'); if (app) app.classList.toggle('simple', !!UI.simple); };

/* ═══ src/6-v4.4/1-prova-usuaris.js ═══ */
/* Kalyos · Versió 4.4 (prova amb usuaris) · registre curt, el pla s’adapta i ho diu, menú setmanal. */
/* ═════════════ v4.4 · Prioritats per a la prova amb usuaris ═════════════ */

/* ── 5. Registre més curt: 4 passos, detalls després ── */
REG_TITLES = ['Quin és el teu objectiu?', 'Com corres ara?', 'Quan pots entrenar?', 'La teva salut'];
var setStep43 = setStep;
setStep = function(n){
  setStep43(n);
  $('#regCount').textContent = 'Pas ' + n + ' de 4';
  $('#regBar').style.width = (n * 25) + '%';
  $('#regNext').textContent = n === 4 ? 'Crear el meu pla' : 'Següent';
};
vRegistre = function(){ return vRegistreBase().replace('Pas 1 de 4', 'Pas 1 de 4').replace('width:20%', 'width:25%'); };

/* ── 7. Fora el que és simulat ── */
AVIAT = [
  { id: 'watch', t: 'Connexió amb el rellotge', d: 'Garmin, Apple Salut, Strava i Coros: sessions automàtiques i recuperació amb la variabilitat cardíaca.' },
  { id: 'club', t: 'Comunitat i clubs', d: 'Grups del teu club i reptes de constància, mai de pes ni de calories.' },
  { id: 'coach', t: 'Mode entrenador', d: 'Comparteix el pla amb el teu entrenador o dietista i rep els seus comentaris.' },
  { id: 'dn', t: 'Dietista-nutricionista a l’app', d: 'Consultes amb professionals col·legiats que veuen el teu pla.' },
  { id: 'str', t: 'Força guiada amb vídeos', d: 'Rutines curtes per prevenir lesions, amb la tècnica explicada pas a pas.' },
  { id: 'live', t: 'Cursa en directe al rellotge', d: 'El ritme objectiu i els avisos per als gels, al canell.' }
];
['premium', 'entrenador', 'club', 'rellotge'].forEach(function(k){ R42[k] = vAviat; });

/* ── 8. El pla s'adapta i ho diu ── */
var ADJ_TXT = { rest: 'descans en lloc de la sessió', easy: 'sessió suau en lloc d’intensa', reduce: 'una sèrie menys', cross: 'bici o natació en lloc de córrer' };
function adaptLog(fromDate, toDate){
  var p = S.profile, h = H(p), out = [];
  for (var d = fromDate; d <= toDate; d = addDays(d, 1)){
    var l = Lget(d), c = l.checkin;
    if (l.adjust && ADJ_TXT[l.adjust]){
      var why = c ? (c.pain >= 2 ? 'tenies dolor' : (recScore(c) != null && recScore(c) < 45 ? 'la recuperació era baixa' : (c.sleepH != null && c.sleepH < 6 ? 'havies dormit poc' : 'no estaves en plena forma'))) : 'ho vas demanar';
      out.push({ d: d, t: cap1(fmtDay(d)) + ': ' + ADJ_TXT[l.adjust] + ', perquè ' + why + '.' });
    }
    if (l.skipped) out.push({ d: d, t: cap1(fmtDay(d)) + ': la sessió es va deixar estar i el pla continua sense recuperar-la.' });
  }
  Object.keys(S.moves || {}).forEach(function(k){ var m = S.moves[k]; if (k >= fromDate && k <= addDays(toDate, 7) && m.kind === 'move') out.push({ d: k, t: 'La sessió del ' + fmtDay(m.from).toLowerCase() + ' s’ha mogut al ' + fmtDay(k).toLowerCase() + '.' }); });
  var pd = p.propDone && p.propDone[monday(fromDate)];
  if (pd === 'faster') out.push({ t: 'Els ritmes són 3 s/km més ràpids: les sessions de qualitat et costaven menys del previst.' });
  if (pd === 'lighter') out.push({ t: 'La setmana és un 15 % més lleugera: les sessions et costaven més del previst.' });
  if (p.lighterWeek && p.lighterWeek === monday(toDate)) out.push({ t: 'Aquesta setmana és un 15 % més lleugera, tal com vas acceptar.' });
  if (restricted(p)) out.push({ t: 'Sense intensitat alta fins que tinguis el vistiplau mèdic.' });
  if (h.inj && h.injDate){ var wks = h.inj === 1 ? 2 : (h.inj === 2 ? 3 : 4), end = addDays(h.injDate, 7 * wks); if (toDate < end || fromDate < end) out.push({ t: 'Tornada progressiva per la lesió fins al ' + fmtDay(end).toLowerCase() + '.' }); }
  if (p.illness && daysBetween(p.illness, toDate) < 7) out.push({ t: 'Mode malaltia: descans i sessions suaus.' });
  if (p.lowImpact) out.push({ t: 'Un rodatge a la setmana sense impacte, per protegir les articulacions.' });
  return out;
}
function adaptCard(){
  var t = today(), mon = monday(t);
  if (UI.adaptSeen === mon) return '';
  var last = adaptLog(addDays(mon, -7), addDays(mon, -1)), now = adaptLog(mon, t).filter(function(x){ return !x.d || x.d >= mon; });
  var items = now.concat(last).filter(function(x, i, a){ return a.findIndex(function(y){ return y.t === x.t; }) === i; }).slice(0, 4);
  var w = weekOf(t); if (!w) return '';
  var head = 'Aquesta setmana: ' + w.km + ' km, fase ' + w.phase.toLowerCase() + (w.rec ? ', setmana de descàrrega per assimilar el treball' : '') + '.';
  return '<div class="card adapt"><div class="row" style="justify-content:space-between"><span class="label" style="color:var(--brand)">El teu pla s’ha adaptat</span><button type="button" class="icon-btn sm" data-act="adaptSeen" aria-label="Tancar"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><p class="small">' + esc(head) + '</p>' +
    (items.length ? '<ul class="adlist">' + items.map(function(x){ return '<li class="small">' + esc(x.t) + '</li>'; }).join('') + '</ul>' : '<p class="small muted">La setmana passada va anar segons el previst, així que continuem amb el pla.</p>') + '</div>';
}

/* ── 9. Menú setmanal segons l'entrenament ── */
RECIPES = RECIPES.concat([
  { n: 'Fideuà de verdures amb allioli lleuger', t: 20, d: ['intens', 'llarg', 'carrega'], diet: 'veg', a: ['Gluten', 'Ou'], ing: ['Fideus', 'Brou de verdures', 'Carbassó i pebrot', 'Allioli lleuger'], s: 'Torra els fideus, afegeix el brou i les verdures i cou 10 min.' },
  { n: 'Cigrons amb bacallà i espinacs', t: 15, d: ['suau', 'descans', 'intens'], diet: 'omni', a: ['Peix'], ing: ['Cigrons cuits', 'Bacallà dessalat', 'Espinacs', 'All'], s: 'Salta l’all i els espinacs, afegeix el bacallà a trossos i els cigrons.' },
  { n: 'Arròs integral amb tonyina i tomàquet', t: 15, d: ['suau', 'intens'], diet: 'omni', a: ['Peix'], ing: ['Arròs integral', 'Tonyina en conserva', 'Tomàquet', 'Olives'], s: 'Amanida tèbia: arròs bullit, tonyina, tomàquet a daus i olives.' },
  { n: 'Truita d’espinacs amb pa amb tomàquet', t: 10, d: ['descans', 'suau'], diet: 'veg', a: ['Ou', 'Gluten'], ing: ['Ous', 'Espinacs', 'Pa', 'Tomàquet'], s: 'Salta els espinacs, qualla els ous i acompanya-ho de pa amb tomàquet.' },
  { n: 'Lluç al forn amb patata i verdures', t: 25, d: ['suau', 'descans', 'intens'], diet: 'omni', a: ['Peix'], ing: ['Lluç', 'Patata', 'Ceba i pebrot', 'Oli d’oliva'], s: 'Patata a rodanxes i verdures al forn 15 min; afegeix el lluç i 10 min més.' },
  { n: 'Macarrons amb tomàquet i gall dindi', t: 15, d: ['intens', 'llarg', 'carrega'], diet: 'omni', a: ['Gluten'], ing: ['Macarrons', 'Gall dindi picat', 'Tomàquet triturat', 'Ceba'], s: 'Sofregeix la ceba, daura el gall dindi, afegeix el tomàquet i barreja-ho amb la pasta.' },
  { n: 'Bol de quinoa, mongetes i alvocat', t: 10, d: ['suau', 'descans'], diet: 'vegan', a: [], ing: ['Quinoa', 'Mongetes cuites', 'Alvocat', 'Tomàquet'], s: 'Bull la quinoa i barreja-ho tot amb oli i llimona.' },
  { n: 'Patates amb ou i pebrot (patates a la riojana sense xoriço)', t: 25, d: ['llarg', 'intens', 'carrega'], diet: 'veg', a: ['Ou'], ing: ['Patates', 'Pebrot vermell', 'Ous', 'Pebre vermell'], s: 'Cou les patates amb el pebrot i el pebre vermell; afegeix-hi ous durs.' },
  { n: 'Escudella lleugera amb pasta', t: 20, d: ['suau', 'intens', 'llarg'], diet: 'omni', a: ['Gluten'], ing: ['Brou de carn', 'Galets', 'Pollastre desfilat', 'Verdures del brou'], s: 'Escalfa el brou, cou-hi els galets i afegeix el pollastre.' },
  { n: 'Seitons o sardines amb amanida i pa', t: 15, d: ['descans', 'suau'], diet: 'omni', a: ['Peix', 'Gluten'], ing: ['Sardines', 'Enciam i tomàquet', 'Pa', 'Llimona'], s: 'Sardines a la planxa amb amanida i pa.' },
  { n: 'Tofu al curri amb arròs', t: 20, d: ['intens', 'llarg'], diet: 'vegan', a: ['Soja'], ing: ['Tofu', 'Arròs', 'Llet de coco lleugera', 'Curri'], s: 'Salta el tofu, afegeix la llet de coco i el curri, i serveix-ho amb arròs.' },
  { n: 'Llenties estofades amb verdures', t: 20, d: ['suau', 'descans', 'intens'], diet: 'vegan', a: [], ing: ['Llenties cuites', 'Pastanaga', 'Patata', 'Ceba'], s: 'Sofregeix la ceba, afegeix les verdures, les llenties i aigua, i cou 15 min.' }
]);
var BREAKFAST = { intens: 'Torrades amb melmelada i iogurt', llarg: 'Flocs de civada amb llet, plàtan i mel', carrega: 'Pa amb melmelada, suc i plàtan', suau: 'Pa amb tomàquet i formatge fresc, i fruita', descans: 'Iogurt amb fruita i fruits secs', cursa: 'L’esmorzar que ja has provat, 3 h abans' };
var SNACK = { intens: 'Entrepà petit i fruita', llarg: 'Batut de plàtan i llet', carrega: 'Arròs amb llet o pa amb mel', suau: 'Fruita i un grapat de fruits secs', descans: 'Iogurt o fruita', cursa: 'Fruita i un entrepà de recuperació' };
var DIET_SWAP = { vegana: { 'Torrades amb melmelada i iogurt': 'Torrades amb melmelada i iogurt de soja', 'Flocs de civada amb llet, plàtan i mel': 'Flocs de civada amb beguda de soja i plàtan', 'Pa amb tomàquet i formatge fresc, i fruita': 'Pa amb tomàquet i hummus, i fruita', 'Iogurt amb fruita i fruits secs': 'Iogurt de soja amb fruita', 'Batut de plàtan i llet': 'Batut de plàtan i beguda de soja', 'Arròs amb llet o pa amb mel': 'Pa amb melmelada', 'Iogurt o fruita': 'Fruita' } };
function swapDiet(x){ var m = DIET_SWAP[S.profile.diet]; return m && m[x] ? m[x] : x; }
function weekMenu(mon){
  var used = {}, out = [];
  for (var i = 0; i < 7; i++){
    var d = addDays(mon, i), dt = dayType(d), list = recipesFor(dt === 'cursa' ? 'llarg' : dt);
    if (!list.length) list = recipesFor('suau');
    var pickOne = function(off){ if (!list.length) return null; var fresh = list.filter(function(r){ return !used[r.n]; }); var pool = fresh.length ? fresh : list; var r = pool[(i * 3 + off) % pool.length]; used[r.n] = 1; return r; };
    out.push({ d: d, dt: dt, s: sessionFor(d), esmorzar: swapDiet(BREAKFAST[dt] || BREAKFAST.suau), dinar: pickOne(0), berenar: swapDiet(SNACK[dt] || SNACK.suau), sopar: pickOne(1) });
  }
  return out;
}
var menuWeek = 0;
function vMenu(){
  var mon = addDays(monday(today()), 7 * menuWeek), m = weekMenu(mon), t = today();
  return topbar('Menú de la setmana', 'menjar') + '<div class="scroll">' +
    '<div style="display:flex;flex-direction:column;gap:6px"><span class="muted small">Segons els teus entrenaments</span><h1>Menú de la setmana</h1></div>' +
    '<div class="row" style="justify-content:space-between"><button type="button" class="link" data-act="menuWeek" data-v="-1"' + (menuWeek <= 0 ? ' disabled' : '') + '>‹ Anterior</button><span class="small muted">' + fmtDay(mon) + ' – ' + fmtDay(addDays(mon, 6)) + '</span><button type="button" class="link" data-act="menuWeek" data-v="1"' + (menuWeek >= 1 ? ' disabled' : '') + '>Següent ›</button></div>' +
    m.map(function(x){
      var di = DAY_INFO[x.dt] || DAY_INFO.suau;
      return '<div class="card menuday' + (x.d === t ? ' accent' : '') + '"><div class="row" style="justify-content:space-between;align-items:center"><span style="font-weight:700">' + cap1(fmtDay(x.d)) + '</span><span class="row xs muted" style="gap:6px">' + sIcon(sType(x.s), 16) + esc(x.s ? x.s.title.replace(/ ·.*/, '') : 'Descans') + '</span></div><span class="xs" style="color:var(--carbs)">' + esc(di.label) + '</span>' +
        '<div class="mrow"><span class="xs muted">Esmorzar</span><span class="small">' + esc(x.esmorzar) + '</span></div>' +
        (x.dinar ? '<button type="button" class="mrow tapr" data-act="recipe" data-v="' + RECIPES.indexOf(x.dinar) + '"><span class="xs muted">Dinar</span><span class="small">' + esc(x.dinar.n) + ' ›</span></button>' : '') +
        '<div class="mrow"><span class="xs muted">Berenar</span><span class="small">' + esc(x.berenar) + '</span></div>' +
        (x.sopar ? '<button type="button" class="mrow tapr" data-act="recipe" data-v="' + RECIPES.indexOf(x.sopar) + '"><span class="xs muted">Sopar</span><span class="small">' + esc(x.sopar.n) + ' ›</span></button>' : '') + '</div>';
    }).join('') +
    '<button type="button" class="btn" data-act="menuShop">Afegir la setmana a la llista de la compra</button>' +
    '<p class="muted xs">Menú orientatiu per a esportistes sans, adaptat a la teva dieta i al·lèrgies. No substitueix un dietista-nutricionista.' + (hf('dm1') || hf('dm2') || hf('renal') ? ' Amb la teva situació de salut, revisa’l amb el teu equip.' : '') + '</p></div>';
}
R42.menu = vMenu;
var vMenjar43 = vMenjar;
vMenjar = function(){
  var h = vMenjar43(), card = '<a class="card tap menucta" href="#menu"><span class="label" style="color:var(--carbs)">Nou</span><span style="font-weight:700;font-size:17px">Menú de la setmana</span><span class="small muted">Dinars i sopars segons cada entrenament, amb la llista de la compra.</span></a>';
  var k = h.indexOf('<div class="row" style="justify-content:space-between"><span class="label">El teu dia</span>');
  return k > 0 ? h.slice(0, k) + card + h.slice(k) : h + card;
};

/* ── Avui, Perfil i Progrés ── */
var vAvui43 = vAvui;
vAvui = function(){
  var h = vAvui43(); if (UI.simple || avuiOff !== 0) return h;
  var p = S.profile, extra = adaptCard();
  if (!UI.detailsAsk && !p.detailsDone) extra += '<div class="card"><span class="label">Completa el teu perfil</span><p class="small">Afegeix el cicle menstrual, les al·lèrgies i el nom quan vulguis. Ajuda a afinar el pla i el menjar.</p><div class="grid2"><button type="button" class="btn sm" data-act="editSec" data-v="5">Completar</button><button type="button" class="btn sm secondary" data-act="detailsNo">Ara no</button></div></div>';
  if (!extra) return h;
  var k = h.indexOf('<a class="card tap plan"'); if (k < 0) k = h.indexOf('<div class="wgrid">');
  return k > 0 ? h.slice(0, k) + extra + h.slice(k) : h + extra;
};
var vPerfil43b = vPerfil;
vPerfil = function(){
  var h = vPerfil43b();
  ['premium', 'entrenador', 'club', 'rellotge'].forEach(function(k){ h = h.replace(new RegExp('<a href="#' + k + '">[\\s\\S]*?<\\/a>'), ''); });
  h = h.replace('<a href="#privacitat">', '<a href="#aviat">' + sIcon('race', 18, 'var(--muted)') + '<span style="flex:1">Pròximament</span><span class="chev">›</span></a><a href="#privacitat">');
  h = h.replace('<span class="label">Objectiu corporal (opcional)</span>', '<span class="label">Edat, sexe i alçada</span>')
       .replace(/<p class="small muted">Desactivat per defecte\.[\s\S]*?<\/p>/, '')
       .replace(/<p class="small" style="color:var\(--ev-mod\)">[^<]*<\/p>/, '')
       .replace(/<div class="chips"[^>]*data-group="pbody"[\s\S]*?<\/div>/, '')
       .replace('<div class="small muted">Edat i sexe (opcional, per afinar els càlculs)</div>', '');
  return h;
};
var vProgres44 = vProgres;
vProgres = function(){ return vProgres44().replace('<span class="ptag">Premium</span>', ''); };
var vEntrenar44 = vEntrenar;
vEntrenar = function(){
  var h = vEntrenar44(), mon = monday(today()), items = adaptLog(addDays(mon, -7), today()).slice(0, 3);
  if (!items.length) return h;
  var card = '<div class="card adapt"><span class="label" style="color:var(--brand)">Ajustos recents</span><ul class="adlist">' + items.map(function(x){ return '<li class="small">' + esc(x.t) + '</li>'; }).join('') + '</ul></div>';
  var k = h.indexOf('<div class="card"'); return k > 0 ? h.slice(0, k) + card + h.slice(k) : h;
};

/* ── Accions ── */
function handleV44(act, a){
  switch (act){
    case 'adaptSeen': UI.adaptSeen = monday(today()); uiSave(); route(); return true;
    case 'detailsNo': UI.detailsAsk = true; uiSave(); route(); return true;
    case 'menuWeek': menuWeek = clamp(menuWeek + Number(a.getAttribute('data-v')), 0, 1); route(); return true;
    case 'menuShop': {
      var m = weekMenu(addDays(monday(today()), 7 * menuWeek)), n = 0; S.shopping = S.shopping || [];
      m.forEach(function(x){ [x.dinar, x.sopar].forEach(function(r){ if (r) r.ing.forEach(function(i){ if (!S.shopping.some(function(y){ return y.n === i; })){ S.shopping.push({ n: i, ok: false }); n++; } }); }); });
      save(); buzzOk(); toast(n + ' ingredients afegits a la llista.'); go('compra'); return true;
    }
    case 'saveSec': if (Number(a.getAttribute('data-v')) === 5) S.profile.detailsDone = true; return false;
    case 'regNext': {
      var r = readProfile({}); var errs = r.errors.filter(function(x){ return x.s === regStep; });
      if (errs.length) return showErr(errs), true;
      if (regStep < 4){ buzz(8); setStep(regStep + 1); return true; }
      var rest = r.errors.filter(function(x){ return x.s <= 4; });
      if (rest.length){ setStep(rest[0].s); showErr(rest.filter(function(x){ return x.s === regStep; })); return true; }
      doCreate(r.p); return true;
    }
  }
  return false;
}
if (S && S.profile && S.profile.bodyGoal){ S.profile.bodyGoal = null; try { save(); } catch (e) {} }

/* ═══ src/7-idioma/motor.js ═══ */
/* Kalyos · motor d'idioma.
   L'app s'escriu en català. Si la persona tria una altra llengua, aquest mòdul tradueix
   els textos amb el paquet de js/i18n/<codi>.js just abans de mostrar-los.
   Funcions:
     tr(text)        → el text traduït (o el mateix si no hi ha traducció)
     applyES(node)   → tradueix tots els textos d'una part de la pantalla
     i18nOn()        → si cal traduir ara */
var NUMRE = /\d+(?:[.,:]\d+)*/g;
function langPack(){ var l = UI.lang || 'ca'; return l === 'ca' ? null : ((window.KALYOS_LANG || {})[l] || null); }
function i18nOn(){ return !!langPack(); }
/* Dates, dies i salutacions */
function trDates(s){ var P = langPack(); if (!P) return s; P.dateRules.forEach(function(r){ s = s.replace(r[0], r[1]); }); return s; }
/* Una frase exacta, o amb números («Falten # dies») */
function trOne(v){
  var P = langPack(); if (!P) return null;
  if (P.phrases[v] != null) return P.phrases[v];
  var nums = v.match(NUMRE);
  if (nums){ var key = v.replace(NUMRE, '#'), tpl = P.phrases[key]; if (tpl != null){ var i = 0; return tpl.replace(/#/g, function(){ return nums[i] != null ? nums[i++] : '#'; }); } }
  return null;
}
/* Començaments de frase amb una part variable */
function trPhr(v){ var P = langPack(), o = v; if (P) P.patterns.forEach(function(p){ o = o.replace(p[0], p[1]); }); return o; }
/* Una frase sencera: prova la frase, després les parts (separades per «·», comes, punts o «:») */
function trText(v){
  var r = trOne(v); if (r != null) return trDates(r);
  var m = /^(‹ |☆ |★ |· |«)?([\s\S]*?)( ›|»)?$/.exec(v);
  if (m && (m[1] || m[3])){ var inner = trOne(m[2]); if (inner != null) return trDates((m[1] || '') + inner + (m[3] || '')); }
  var parts, changed = false, out;
  if (v.indexOf(' · ') > 0){ parts = v.split(' · '); out = parts.map(function(p){ var t = tr(p); if (t !== p) changed = true; return t; }); if (changed) return out.join(' · '); }
  if (v.indexOf(', ') > 0 && v.length < 120){ parts = v.split(', '); var all = parts.every(function(p){ return trOne(p) != null; }); if (all) return parts.map(trOne).join(', '); }
  parts = v.split(/(?<=[.!?:])\s+(?=[A-ZÀ-ÚÈÉÍÒÓÚ«])/);
  if (parts.length > 1){ out = parts.map(function(p){ var t = trOne(p); if (t != null){ changed = true; return t; } return p; }); if (changed) return trDates(out.join(' ')); }
  return trDates(v);
}
function tr(v){
  if (!v || !i18nOn()) return v;
  if (v.indexOf('\n') >= 0) return v.split('\n').map(tr).join('\n'); /* text de diverses línies: línia a línia */
  var r = trText(v);
  if (r === trDates(v) && v.indexOf(': ') > 0){ var k = v.indexOf(': '), a = v.slice(0, k), b = v.slice(k + 2), ta = trText(a), tb = trText(b); if (ta !== a || tb !== b) r = ta + ': ' + tb; }
  return trDates(trPhr(r));
}
/* Tradueix una part de la pantalla: textos, etiquetes per a lectors de pantalla i exemples dels camps */
function applyES(root){
  if (!i18nOn() || !root) return;
  var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
  while ((n = w.nextNode())) list.push(n);
  list.forEach(function(t){ var raw = t.nodeValue, v = raw.trim(); if (!v || !/[A-Za-zÀ-ú]/.test(v)) return; var x = tr(v); if (x !== v) t.nodeValue = raw.replace(v, x); });
  $$('[aria-label],[placeholder],[title],[alt]', root).forEach(function(e){ ['aria-label', 'placeholder', 'title', 'alt'].forEach(function(a){ var v = e.getAttribute(a); if (v){ var x = tr(v); if (x !== v) e.setAttribute(a, x); } }); });
}
/* Textos que es creen fora de les pantalles: avisos, fulls inferiors, veu i sessió en directe */
var toastI18n = toast;
toast = function(m, k){ return toastI18n(i18nOn() ? tr(String(m)) : m, k); };
var openSheetI18n = openSheet;
openSheet = function(t, h){ var r = openSheetI18n(i18nOn() ? tr(t) : t, h); if (i18nOn()) applyES(document.querySelector('.sheet')); return r; };
var sayI18n = say;
say = function(t){ return sayI18n(i18nOn() ? tr(t) : t); };
var liveRenderI18n = liveRender;
liveRender = function(){ liveRenderI18n(); if (i18nOn()) applyES($('#live')); };
var route44 = route;
route = function(){ route44(); document.documentElement.lang = UI.lang || 'ca'; if (i18nOn()){ applyES($('#ivtask')); applyES($('#app')); } };
var vPerfil44 = vPerfil;
vPerfil = function(){ return vPerfil44().replace('El castellà encara és parcial en aquest prototip.', 'Pots canviar d’idioma quan vulguis.'); };

/* ═══ src/8-v4.5/1-entrevistes-nuvol.js ═══ */
/* Kalyos · Versió 4.5 · entrevistes desades al núvol i document de resultats. */
/* ═════════════ v4.5 · Entrevistes desades al núvol ═════════════ */
var CLOUD = { db: null, user: null, uid: null, owner: false, ready: false, list: null, loading: false, err: null, tried: false };
function cloudInit(){
  if (!window.claude || typeof claude.use !== 'function') { CLOUD.tried = true; return; }
  Promise.all([claude.use('db'), claude.use('user')]).then(function(r){
    CLOUD.db = r[0]; CLOUD.user = r[1];
    if (!CLOUD.db || !CLOUD.user){ CLOUD.tried = true; return; }
    return Promise.all([CLOUD.user.id(), CLOUD.user.isOwner(), CLOUD.user.canEdit()]).then(function(x){
      CLOUD.uid = x[0]; CLOUD.owner = !!(x[1] || x[2]); CLOUD.ready = !!CLOUD.uid; CLOUD.tried = true;
      ivSync();
      if (lastName === 'resultats' || lastName === 'gracies' || lastName === 'perfil') route();
    });
  }).catch(function(){ CLOUD.tried = true; });
}
function cloudId(x){ return (String(x.id || 'E') + '-' + (x.startedAt ? new Date(x.startedAt).getTime() : Date.now())).replace(/[^A-Za-z0-9_-]/g, ''); }
function ivRecord(x){
  return { id: x.id, date: x.date, startedAt: x.startedAt, durationMin: x.durationMin, kind: x.kind, answers: x.answers || null, vote: x.vote || null,
    secondsPerScreen: x.secondsPerScreen || {}, topActions: x.topActions || [], tasks: x.tasks || [], notes: x.notes || null, lang: UI.lang || 'ca', version: '4.5', savedAt: new Date().toISOString() };
}
var ivSyncing = false;
function ivSync(){
  if (!CLOUD.ready || ivSyncing) return;
  var todo = IV.list.filter(function(x){ return !x.synced || x.dirty; }); if (!todo.length) return;
  ivSyncing = true;
  var base = CLOUD.db.doc('entrevistes/' + CLOUD.uid);
  (async function(){
    try {
      await base.set({ updatedAt: new Date().toISOString(), total: IV.list.length });
      for (var i = 0; i < todo.length; i++){ var x = todo[i]; await base.collection('items').doc(cloudId(x)).set(ivRecord(x)); x.synced = true; x.dirty = false; ivSave(); }
      CLOUD.err = null; CLOUD.list = null;
    } catch (e) { CLOUD.err = (e && e.code) || 'error'; }
    ivSyncing = false;
    if (lastName === 'gracies' || lastName === 'resultats') route();
  })();
}
function cloudLoad(){
  if (!CLOUD.ready || !CLOUD.owner || CLOUD.loading) return;
  CLOUD.loading = true;
  var timer = setTimeout(function(){ if (CLOUD.loading){ CLOUD.loading = false; CLOUD.err = 'timeout'; if (lastName === 'resultats') route(); } }, 10000);
  (async function(){
    try {
      var users = await CLOUD.db.collection('entrevistes').get(), all = [];
      for (var i = 0; i < users.docs.length; i++){
        var items = await CLOUD.db.collection('entrevistes/' + users.docs[i].id + '/items').get();
        items.docs.forEach(function(d){ var v = d.data(); if (v) all.push(Object.assign({ _who: users.docs[i].id === CLOUD.uid ? 'tu' : 'altre' }, v)); });
      }
      all.sort(function(a, b){ return String(a.startedAt).localeCompare(String(b.startedAt)); });
      CLOUD.list = all; CLOUD.err = null;
    } catch (e) { CLOUD.err = (e && e.code) || 'error'; }
    clearTimeout(timer); CLOUD.loading = false;
    if (lastName === 'resultats') route();
  })();
}
function cloudStatus(){
  if (CLOUD.ready && !CLOUD.err) return ['ok', 'Les respostes es guarden soles al registre comú d’entrevistes.'];
  if (CLOUD.ready && CLOUD.err) return ['warn', 'No s’ha pogut desar al registre comú. Es guarda en aquest mòbil i es tornarà a provar.'];
  return ['warn', 'Sense sessió de Claude: les respostes es guarden només en aquest mòbil. Copia-les des del Perfil i envia-les.'];
}

/* ── Desar en acabar ── */
var ivFinish44 = ivFinish;
ivFinish = function(ans){ ivFinish44(ans); ivSync(); };

/* ── Enquesta i mode entrevista actualitzats ── */
LIKES = ['Pla d’entrenament', 'Pla que s’adapta', 'Puntuació del dia', 'Menjar segons l’entrenament', 'Menú de la setmana', 'Sessió en directe', 'Fonts científiques', 'Assistent', 'Cicle', 'Disseny'];
IV_TASKS = ['Troba quina sessió toca demà', 'Fes el check-in del matí', 'Mira què has de menjar abans d’entrenar', 'Pregunta a Kalyos sobre la cafeïna', 'Troba el menú de la setmana'];
var vEnquesta45 = vEnquesta;
vEnquesta = function(){
  return vEnquesta45().replace(/chipGroupAgePlaceholder/, '')
    .replace(/<div class="small muted">Edat<\/div><div class="chips"[^>]*data-group="qa"[\s\S]*?<\/div>/, '<div class="small muted">Edat</div>' + chipGroup('qa', ['18–24', '25–29', '30–39', '40–49', '50 o més'], ''));
};
var vEntrevista45 = vEntrevista;
vEntrevista = function(){
  var st = cloudStatus();
  return vEntrevista45().replace('Les respostes es queden en aquest mòbil i només les farà servir l’equip de Kalyos per millorar l’app.', 'Les respostes es guarden de manera anònima al registre d’entrevistes de Kalyos i només les farà servir l’equip per millorar l’app.')
    .replace('<label class="card" style="flex-direction:row;align-items:center;gap:12px;min-height:56px"><span style="flex:1;font-weight:600">Hi estic d’acord', '<p class="xs" style="color:' + (st[0] === 'ok' ? 'var(--up)' : 'var(--ev-mod)') + '">' + esc(st[1]) + '</p><label class="card" style="flex-direction:row;align-items:center;gap:12px;min-height:56px"><span style="flex:1;font-weight:600">Hi estic d’acord');
};

/* ── Pantalla final amb notes de l'entrevistador ── */
var NOTE_F = [['apps', 'Què fa servir ara (apps, entrenador...)'], ['paga', 'Quant paga ara'], ['frus', 'La seva frustració principal'], ['cita', 'La frase més rellevant que ha dit'], ['encallat', 'On s’ha encallat'], ['altres', 'Altres notes']];
var vGracies45 = vGracies;
vGracies = function(){
  var h = vGracies45(), last = IV.list[IV.list.length - 1]; if (!last) return h;
  var n = last.notes || {}, st = last.synced && !last.dirty ? ['ok', 'Desat al registre comú d’entrevistes ✓'] : cloudStatus();
  var card = '<p class="xs" style="color:' + (st[0] === 'ok' ? 'var(--up)' : 'var(--ev-mod)') + ';max-width:320px">' + esc(st[1]) + '</p>' +
    '<details class="card ivnotes" style="text-align:left;width:100%;max-width:360px"' + (last.notes ? '' : '') + '><summary class="label" style="cursor:pointer;min-height:32px">Notes de l’entrevistador (per a tu)</summary>' +
    NOTE_F.map(function(f){ return '<label class="field">' + f[1] + '<textarea data-note="' + f[0] + '" style="min-height:54px">' + esc(n[f[0]] || '') + '</textarea></label>'; }).join('') +
    '<button type="button" class="btn sm" data-act="ivNotes">Desar les notes</button></details>';
  return h.replace('<a class="btn" href="#', card + '<a class="btn" href="#');
};

/* ── El document de resultats: totes les entrevistes ── */
function ivText(x, i){
  var a = x.answers || {}, n = x.notes || {}, L0 = [];
  L0.push('ENTREVISTA ' + (i + 1) + ' · ' + (x.date || '') + ' · ' + (x.durationMin || '?') + ' min · ' + (x.kind === 'demo' ? 'corredora de prova' : 'dades pròpies'));
  L0.push('Li ha agradat: ' + ((a.likes || []).join(', ') || '–'));
  L0.push('Troba a faltar: ' + (a.missing || '–'));
  L0.push('La faria servir (1–5): ' + (a.wouldUse || '–') + ' · Recomanació (0–10): ' + (a.nps != null ? a.nps : '–'));
  var pay = PAY.filter(function(p){ return p[0] === a.pay; })[0];
  L0.push('Pagaria: ' + (pay ? pay[1] : '–') + ' · Funció que vol primer: ' + (a.first || x.vote || '–'));
  L0.push('Edat: ' + (a.age || '–') + ' · Km/setmana: ' + (a.km || '–'));
  if ((x.tasks || []).length) L0.push('Tasques: ' + x.tasks.map(function(t){ return (IV_TASKS[t.i] || ('Tasca ' + (t.i + 1))) + ' ' + (t.ok ? Math.round(t.ms / 1000) + ' s' : 'no ho ha trobat'); }).join(' · '));
  var scr = x.secondsPerScreen || {}; var top = Object.keys(scr).sort(function(p, q){ return scr[q] - scr[p]; }).slice(0, 4);
  if (top.length) L0.push('Pantalles on ha passat més temps: ' + top.map(function(k){ return k + ' ' + scr[k] + ' s'; }).join(', '));
  NOTE_F.forEach(function(f){ if (n[f[0]]) L0.push(f[1] + ': ' + n[f[0]]); });
  return L0.join('\n');
}
function ivCsv(list){
  var cols = ['data', 'minuts', 'mode', 'agrada', 'falta', 'faria_servir', 'nps', 'pagaria', 'primer', 'edat', 'km', 'apps', 'paga_ara', 'frustracio', 'cita', 'encallat', 'notes'];
  var q = function(v){ v = v == null ? '' : String(v); return '"' + v.replace(/"/g, '""') + '"'; };
  return [cols.join(',')].concat(list.map(function(x){ var a = x.answers || {}, n = x.notes || {}; return [x.date, x.durationMin, x.kind, (a.likes || []).join('; '), a.missing, a.wouldUse, a.nps, a.pay, a.first || x.vote, a.age, a.km, n.apps, n.paga, n.frus, n.cita, n.encallat, n.altres].map(q).join(','); })).join('\n');
}
var vResultats44 = vResultats;
vResultats = function(){
  var cloudOn = CLOUD.ready && CLOUD.owner;
  if (cloudOn && !CLOUD.list && !CLOUD.loading) setTimeout(cloudLoad, 0);
  var data = cloudOn && CLOUD.list ? CLOUD.list : IV.list;
  var saved = IV.list; IV.list = data;
  var h; try { h = vResultats44(); } finally { IV.list = saved; }
  var head = '<div class="card ' + (cloudOn ? 'accent' : 'warn') + '"><span class="label">' + (cloudOn ? 'Registre comú d’entrevistes' : 'Només les d’aquest mòbil') + '</span><p class="small">' +
    (cloudOn ? (CLOUD.loading ? 'Carregant totes les entrevistes…' : (CLOUD.err ? 'No s’han pogut carregar ara. Mostrem les d’aquest mòbil.' : data.length + ' entrevistes desades automàticament, de tots els mòbils on has obert Kalyos amb el teu compte.')) : 'Obre Kalyos amb la sessió de Claude iniciada per veure el registre comú.') + '</p>' +
    (cloudOn ? '<button type="button" class="link" data-act="cloudReload">Actualitzar ›</button>' : '') + '</div>';
  var entries = data.length ? '<h2 style="font-size:20px">Totes les entrevistes</h2>' + data.slice().reverse().map(function(x, k){ var i = data.length - 1 - k; return '<details class="card ivdoc"><summary style="cursor:pointer;font-weight:600;min-height:28px">Entrevista ' + (i + 1) + ' · ' + esc(x.date || '') + ' · ' + esc(String(x.durationMin || '?')) + ' min</summary><pre class="report">' + esc(ivText(x, i)) + '</pre></details>'; }).join('') +
    '<div class="grid2"><button type="button" class="btn sm secondary" data-act="ivCopyText">Copiar-ho tot (text)</button><button type="button" class="btn sm secondary" data-act="ivCopyCsv">Copiar com a CSV</button></div>' : '';
  var k = h.indexOf('<h1>'); var k2 = k > 0 ? h.indexOf('</h1>', k) + 5 : -1;
  h = k2 > 0 ? h.slice(0, k2) + head + h.slice(k2) : head + h;
  var e = h.lastIndexOf('<button type="button" class="btn sm secondary" data-act="ivCopy">');
  if (e > 0){ var e2 = h.indexOf('</button>', e) + 9; h = h.slice(0, e) + entries + h.slice(e2); } else h = h.replace(/<\/div>$/, entries + '</div>');
  return h;
};
function ivDataNow(){ return CLOUD.ready && CLOUD.owner && CLOUD.list ? CLOUD.list : IV.list; }
function handleV45(act, a){
  switch (act){
    case 'ivNotes': {
      var last = IV.list[IV.list.length - 1]; if (!last) return true;
      var n = {}; $$('[data-note]').forEach(function(t){ var v = t.value.trim(); if (v) n[t.getAttribute('data-note')] = v; });
      last.notes = n; last.dirty = true; ivSave(); ivSync(); buzzOk(); toast(CLOUD.ready ? 'Notes desades al registre comú.' : 'Notes desades en aquest mòbil.'); return true;
    }
    case 'cloudReload': CLOUD.list = null; cloudLoad(); route(); return true;
    case 'ivCopyText': { var d = ivDataNow(); copyText(d.map(ivText).join('\n\n')); return true; }
    case 'ivCopyCsv': copyText(ivCsv(ivDataNow())); return true;
  }
  return false;
}
R42.resultats = vResultats;

/* ═══ src/9-inici.js ═══ */
/* Kalyos · Arrencada: esdeveniments (tocs, formularis, gestos) i primera pantalla.
   Ordre: cada fitxer pot substituir funcions dels anteriors (vegeu index.html).
*/
/* ───────────── Esdeveniments ───────────── */
document.addEventListener('click', function(e){
  ivClickLog(e);
  var chip = e.target.closest('[data-group] .chip, [data-group] > .chip');
  if (chip && !chip.hasAttribute('data-act')){
    var g = chip.closest('[data-group]'), name = g.getAttribute('data-group');
    if (g.getAttribute('data-multi')){ chip.setAttribute('aria-pressed', chip.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); }
    else { $$('.chip', g).forEach(function(b){ b.setAttribute('aria-pressed', b === chip ? 'true' : 'false'); }); }
    if (name === 'level'){ var hEl = $('#levelHint'); if (hEl) hEl.textContent = LEVEL_HINT[chip.getAttribute('data-val')]; }
    if (name === 'pain'){ var box = $('#painZoneBox'); if (box) box.classList.toggle('hidden', chip.getAttribute('data-val') === '0'); }
    if (name === 'race'){ var gi = $('#f-goal'); if (gi) gi.placeholder = (chip.getAttribute('data-val') === '21K' || chip.getAttribute('data-val') === '42K') ? '1:45:00' : '45:00'; }
    if (name === 'sym'){ L(today()).symptoms = groupVal('sym'); save(); var h = location.hash.replace('#', ''); if (h === 'avui' || h === '') route(); }
    return;
  }
  var a = e.target.closest('[data-act]'); if (!a) return;
  var act = a.getAttribute('data-act'), t = today();
  if (handleV45(act, a)) return;
  if (handleV44(act, a)) return;
  if (handleV43(act, a)) return;
  if (handleV42(act, a)) return;
  if (handleV41(act, a)) return;
  if (handleV4(act, a)) return;
  if (act === 'noop'){ e.preventDefault(); return; }
  if (act === 'toggle'){ var el = document.getElementById(a.getAttribute('data-target')); var open = el.classList.contains('hidden'); el.classList.toggle('hidden', !open); a.setAttribute('aria-expanded', open); if (!a.hasAttribute('data-label')) a.setAttribute('data-label', a.textContent); if (/^Veure/.test(a.getAttribute('data-label'))) a.textContent = open ? 'Amagar' : a.getAttribute('data-label'); return; }
  if (act === 'create'){
    var r = readProfile({}); if (r.errors.length) return showErr(r.errors);
    r.p.periods = r.p.cycle && r.p.cycleStart ? [r.p.cycleStart] : [];
    S = { v: 3, profile: r.p, logs: {} }; S.plan = buildPlan(r.p, t); save(); weekView = null; go('avui'); toast('Pla creat: ' + S.plan.n + ' setmanes fins a la cursa.'); return;
  }
  if (act === 'saveProfile'){
    var r2 = readProfile(S.profile); if (r2.errors.length) return showErr(r2.errors);
    r2.p.noNumbers = $('#f-nn').checked;
    if (r2.p.cycle && r2.p.cycleStart && (r2.p.periods || []).indexOf(r2.p.cycleStart) < 0) r2.p.periods = (r2.p.periods || []).concat([r2.p.cycleStart]);
    S.profile = r2.p; S.plan = buildPlan(r2.p, t); save(); weekView = null; toast('Pla recalculat: ' + S.plan.n + ' setmanes.'); go('entrenar'); return;
  }
  if (act === 'sleep'){ var el2 = $('#sleepH'); var v = parseFloat(el2.textContent.replace(',', '.')) + parseFloat(a.getAttribute('data-v')); v = clamp(v, 3, 12); el2.textContent = fmtNum(v) + ' h'; return; }
  if (act === 'saveCheckin'){
    var pain = Number(groupVal('pain') || 0);
    L(t).checkin = { sleepH: parseFloat($('#sleepH').textContent.replace(',', '.')), sleepQ: Number(groupVal('sleepQ')), fatigue: Number(groupVal('fatigue')), soreness: Number(groupVal('soreness')), mood: Number(groupVal('mood')), pain: pain, painZone: pain ? groupVal('painZone') : null };
    save(); buzz(15); go('avui'); toast('Check-in desat. Puntuació del dia: ' + readiness(L(t).checkin) + '.'); return;
  }
  if (act === 'adjust'){ var v2 = a.getAttribute('data-v'); var lg = L(t); if (v2 === 'keep'){ lg.adjust = null; lg.kept = true; } else lg.adjust = v2 || null; save(); route(); toast(v2 === 'rest' ? 'Fet. Avui descans.' : v2 === 'easy' ? 'Sessió canviada per un rodatge suau.' : v2 === 'reduce' ? 'D’acord, una sèrie menys.' : 'Sessió original.'); return; }
  if (act === 'week'){ weekView += Number(a.getAttribute('data-v')); route(); return; }
  if (act === 'saveDone'){
    var dd = a.getAttribute('data-date'), km = parseFloat(($('#l-km').value || '0').replace(',', '.')), mn = parseInt($('#l-min').value, 10), rp = Number($('#l-rpe').value);
    if (!(mn > 0)){ toast('Escriu quants minuts ha durat.'); return; }
    L(dd).done = { km: isNaN(km) ? 0 : r1(km), min: mn, rpe: rp, note: $('#l-note').value.trim() }; L(dd).skipped = false; save(); route(); buzz([20, 40, 30]); confetti();
    var lgst = longestRun(t, 30);
    toast(km && km > 0 && km >= lgst ? 'Desat. Nova tirada més llarga del mes!' : 'Sessió desada. Bona feina.'); return;
  }
  if (act === 'skip'){ var ds = a.getAttribute('data-date'); L(ds).skipped = true; save(); go('entrenar'); toast('Cap problema. Una sessió perduda no canvia el pla.'); return; }
  if (act === 'undoDone'){ var du = a.getAttribute('data-date'); delete L(du).done; save(); route(); return; }
  if (act === 'numbers'){ S.profile.noNumbers = !S.profile.noNumbers; save(); route(); return; }
  if (act === 'openMeal'){ openMeal = a.getAttribute('data-m'); route(); var mt = $('#m-text'); if (mt) mt.focus(); return; }
  if (act === 'closeMeal'){ openMeal = null; route(); return; }
  if (act === 'saveMeal'){ var lm = L(t); lm.meals = lm.meals || {}; lm.meals[a.getAttribute('data-m')] = { text: $('#m-text').value.trim(), tags: groupVal('mtags') || [] }; openMeal = null; save(); route(); return; }
  if (act === 'range'){ range = a.getAttribute('data-v'); route(); return; }
  if (act === 'share'){
    var wk = 0; for (var i2 = 0; i2 < 7; i2++){ var x = Lget(addDays(t, -i2)).done; if (x) wk += Number(x.km) || 0; }
    var txt = 'Preparant ' + (S.profile.race === '21K' || S.profile.race === '42K' ? 'la ' : 'el ') + RACE_LABEL[S.profile.race] + ' amb Kalyos: ' + fmtNum(r1(wk)) + ' km aquesta setmana.';
    var copy = function(){ if (navigator.clipboard){ navigator.clipboard.writeText(txt).then(function(){ toast('Text copiat per compartir.'); }, function(){ toast(txt); }); } else toast(txt); };
    if (navigator.share){ navigator.share({ title: 'Kalyos', text: txt }).catch(function(er){ if (!er || er.name !== 'AbortError') copy(); }); } else if (navigator.clipboard){ navigator.clipboard.writeText(txt).then(function(){ toast('Text copiat per compartir.'); }, function(){ toast(txt); }); } else toast(txt);
    return;
  }
  if (act === 'demo'){ seedDemo(); toast('Dades d’exemple carregades (8 setmanes).'); go('progres'); return; }
  if (act === 'export'){
    var json = JSON.stringify(S, null, 2);
    var framed = false; try { framed = window.self !== window.top; } catch (er) { framed = true; }
    if (framed){ if (navigator.clipboard){ navigator.clipboard.writeText(json).then(function(){ toast('Dades copiades. Enganxa-les en una nota o un correu per guardar-les.'); }, function(){ toast('No s\u2019han pogut copiar les dades en aquesta vista.'); }); } return; }
    var blob = new Blob([json], { type: 'application/json' }), u = URL.createObjectURL(blob), ln = document.createElement('a');
    ln.href = u; ln.download = 'kalyos-dades-' + t + '.json'; document.body.appendChild(ln); ln.click(); ln.remove(); setTimeout(function(){ URL.revokeObjectURL(u); }, 1000); return;
  }
  if (act === 'wipe'){
    if (mode() === 'demo'){ handleV4('demoExit', a); return; }
    if (!confirmDel){ confirmDel = true; route(); setTimeout(function(){ confirmDel = false; }, 5000); return; }
    try { localStorage.removeItem(KEY); } catch (er) {} S = null; confirmDel = false; chat = []; go('registre'); return;
  }
  if (act === 'period'){ var pp = S.profile; pp.periods = (pp.periods || []); if (pp.periods.indexOf(t) < 0) pp.periods.push(t); pp.cycleStart = t; save(); route(); toast('Registrat. Dia 1 del cicle.'); return; }
  if (act === 'ask'){ chat.push({ q: KB.filter(function(x){ return x.id === a.getAttribute('data-id'); })[0].q, id: a.getAttribute('data-id') }); route(); return; }
  if (act === 'report'){ toast('Gràcies. Una persona del comitè revisarà aquesta resposta.'); return; }
});
document.addEventListener('keydown', function(e){ if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role="button"][data-act]')){ e.preventDefault(); e.target.click(); } });
document.addEventListener('change', function(e){ if (e.target.id === 'f-cyc'){ $('#cycBox').classList.toggle('hidden', !e.target.checked); } if (e.target.id === 'iv-ok'){ $('#ivA').disabled = !e.target.checked; $('#ivB').disabled = !e.target.checked; } });
document.addEventListener('input', function(e){ if (e.target.id === 'l-rpe'){ var v = Number(e.target.value); $('#rpeOut').textContent = v + ' · ' + RPE_LABEL[v]; } });
document.addEventListener('submit', function(e){
  if (e.target.id !== 'askForm') return; e.preventDefault();
  var v = $('#askInput').value.trim(); if (!v) return;
  var ans = findAnswer(v); chat.push({ q: v, id: ans ? ans.id : null }); route();
});

/* ───────────── Inici ───────────── */
S = load();
if (S && S.profile && (!S.plan || S.plan.v !== 3)){ var keepCreated = S.plan; S.plan = buildPlan(S.profile, (keepCreated && keepCreated.from) || today()); S.plan.v = 3; save(); }
v41Init();
v42Init();
v43Init();
cloudInit();
route();
if ('serviceWorker' in navigator && location.protocol === 'https:'){ try { navigator.serviceWorker.register('sw.js').catch(function(){}); } catch (e) {} }

// Exposat només per a proves automàtiques
window.__kalyos = { buildPlan: buildPlan, paces: paces, recScore: recScore, sleepScore: sleepScore, readiness: readiness,
  DIST: DIST, PEAK: PEAK, LONGCAP: LONGCAP, LEVELS: LEVELS, DAY_INFO: DAY_INFO, SRC: SRC, MINW: MINW,
  parseTime: parseTime, fmtPace: fmtPace, fmtTime: fmtTime, addDays: addDays, monday: monday, daysBetween: daysBetween, tr: tr };
})();

// Contenido del cuaderno. Redacción propia, inspirada en los conceptos del libro de Lindsay C. Gibson.
// OJO: el ORDEN y la CANTIDAD de afirmaciones definen las claves guardadas en el navegador
// de cada persona (por ejemplo "e1|p1|0"). Puedes corregir palabras, pero no reordenar ni quitar.

export const ESCALA = [['0', 'No'], ['1', 'A veces'], ['2', 'Sí, claro']];

export const E1 = [
  ['Reactividad emocional', [
    'Lo pequeño podía terminar en una gran explosión.',
    'Nunca sabía con qué ánimo iba a aparecer: a ratos razonable, a ratos imposible.',
    'Si yo opinaba distinto, aunque fuera con respeto, se ponía a la defensiva.',
    'Cuando yo lo pasaba mal, me respondía con una frase hecha, con fastidio o con ironía.']],
  ['Poca empatía', [
    'Lo que yo sentía le pasaba por delante sin que lo notara.',
    'Hablaba o actuaba sin pensar en cómo nos afectaría a los demás.',
    'Para recibir sus cuidados tenía que enfermarme o estar en una crisis.',
    'Cuando le contaba algo que me había salido bien, su reacción me desinflaba.']],
  ['Egocentrismo', [
    'Empezara donde empezara la conversación, terminaba hablando de lo suyo.',
    'Me contaba sus problemas como si fuéramos pares, pero no tenía espacio para los míos.',
    'Le molestaba que yo tuviera gustos o ideas propias.']],
  ['Rigidez y poca autorreflexión', [
    'Si los hechos contradecían su opinión, ganaba su opinión.',
    'Era raro oírle admitir que había tenido parte en un problema.',
    'Las cosas eran buenas o malas, sin punto medio, y lo nuevo le incomodaba.',
    'Si la conversación se ponía íntima, cambiaba de tema o se iba.']],
];

export const E2 = [
  ['No ser visto ni escuchado', [
    'Hablarle era competir con otra cosa: pocas veces tuve toda su atención.',
    'Lo que yo sentía no parecía cambiar en nada su manera de tratarme.',
    'Si lo que yo decía no le gustaba, dejaba de escuchar.',
    'Me hizo creer que yo exageraba o que mi sensibilidad era un defecto.']],
  ['Clima emocional del hogar', [
    'En casa, todos estábamos pendientes de su humor.',
    'Yo tenía que adivinar lo que quería, porque no lo decía.',
    'Hiciera lo que hiciera, sentía que no bastaba para que estuviera a gusto.']],
  ['Roles y límites', [
    'Yo hacía más esfuerzo por entenderle que al revés.',
    'Mi cuarto, mis cosas o mis conversaciones no eran realmente privadas.',
    'En la familia cada quien tenía un papel asignado, y salirse de él traía problemas.',
    'Se notaba quién era su hijo o hija favorita.']],
  ['Lo que quedó en mí', [
    'A su lado terminaba sintiendo culpa, vergüenza o que algo malo había en mí.',
    'Decirle lo que pensaba de verdad me parecía arriesgado o inútil.',
    'Después de una pelea, casi nunca se acercaba a arreglar las cosas.',
    'Guardaba una rabia que no tenía dónde poner.']],
];

export const TIPOS = {
  emo: { n: 'Emocional', d: 'Sus emociones mandan: pasa de una cercanía que ahoga a un corte repentino, y esa intensidad asusta. El hijo o la hija aprende a calmar y a vigilar el ánimo de la casa. Suele verse a sí mismo/a como víctima.' },
  imp: { n: 'Impulsado', d: 'Siempre con una meta por delante, exigente y perfeccionista. Trata al hijo o la hija como un proyecto que hay que corregir. Desde fuera todo parece funcionar, pero queda poco espacio para lo que se siente. Suele verse como quien arregla las cosas.' },
  pas: { n: 'Pasivo', d: 'Cariñoso/a y más fácil de tratar, pero evita el conflicto y deja que otra persona sea la mala. Muchas veces es la figura favorita, y aun así no aparece cuando más se necesita protección. Suele verse como alguien bueno/a y blando/a.' },
  rec: { n: 'Que rechaza', d: 'Mantiene distancia: ignora, se irrita o se burla cuando alguien busca cercanía. Prefiere que no le molesten. El hijo o la hija aprende a no pedir y a sentirse un estorbo.' },
};

export const E3 = [
  ['emo', 'La fuerza de sus emociones me asustaba o me dejaba sin palabras.'],
  ['imp', 'Esperaba de mí un nivel muy alto y no aceptaba matices.'],
  ['pas', 'Me daba cariño y buenos ratos, pero no me protegía.'],
  ['rec', 'Si me acercaba, me ignoraba o se molestaba.'],
  ['emo', 'Cuando se desbordaba, me tocaba calmarle, sin importar cómo estaba yo.'],
  ['imp', 'Siempre había una meta o una tarea por delante, y lo demás no existía.'],
  ['pas', 'Ante algo serio, actuaba como si nada estuviera pasando.'],
  ['rec', 'Me daba la impresión de que yo estorbaba.'],
  ['emo', 'Un día no me soltaba y al siguiente estallaba o dejaba de hablarme.'],
  ['imp', 'Mis logros parecían suyos, y casi nunca me preguntaba qué quería yo.'],
  ['pas', 'Dejaba que otra persona pusiera los límites y quedara como la mala.'],
  ['rec', 'Me despachaba con burlas o desprecio.'],
  ['emo', 'En las historias que contaba, siempre era quien salía perdiendo.'],
  ['imp', 'Las cosas se hacían a su manera, hasta en los detalles.'],
  ['pas', 'Se tenía por buena persona, incapaz de imponerse a nadie.'],
  ['rec', 'Su trato era frío, cortante o casi sin palabras.'],
  ['emo', 'Decía que no mandaba, pero su ánimo decidía el día de todos.'],
  ['imp', 'Sentía que su misión era corregir o mejorar a los demás.'],
  ['pas', 'En privado me apoyaba; delante de otros, guardaba silencio.'],
  ['rec', 'Se enorgullecía de no necesitar a nadie.'],
];

// Índices 0–4: fantasía curativa. Índices 5–9: rol-yo.
export const E4_FANTASIA = [
  'Lo que más echo en falta en los demás es que sean…',
  'Me desconcierta que a tanta gente le resulte difícil…',
  'Lo que siempre he querido es que me traten como…',
  'Imagino que un día llegará una persona que…',
  'Si la vida fuera como debería, la gente…'];
export const E4_ROL = [
  'Gasto mucha energía en mostrarme como alguien…',
  'Sospecho que me quieren sobre todo porque…',
  'Pocas personas se dan cuenta de cuánto…',
  'En casi todos los grupos me toca ser quien…',
  'Durante años he querido convertirme en una persona que…'];

export const E5 = [
  ['E', 'Primero actúo y después veo qué pasa.'],
  ['I', 'Le doy muchas vueltas a lo que podría salir mal.'],
  ['E', 'Cuando algo falla, suelo encontrar la causa en otros o en la situación.'],
  ['I', 'Cuando algo falla, lo primero que reviso es qué hice yo.'],
  ['E', 'Cuento con que alguien venga a arreglar lo que anda mal.'],
  ['I', 'Antes de hacer algo, lo pienso bastante.'],
  ['E', 'Suelo creer que las cosas serán más fáciles de lo que resultan.'],
  ['I', 'Suelo creer que las cosas serán más difíciles de lo que resultan.'],
  ['E', 'Si me siento mal, busco distraerme antes que mirar qué me pasa.'],
  ['I', 'La culpa me aparece rápido, incluso por cosas menores.'],
  ['E', 'Pierdo la paciencia o me enojo con facilidad.'],
  ['I', 'Me atrapa entender por qué sentimos lo que sentimos.'],
  ['E', 'Cuando me invade una emoción, siento que ella manda.'],
  ['I', 'Confío en que puedo hacer algo con lo que siento.'],
  ['E', 'Mirar hacia adentro me aburre o no le veo la utilidad.'],
  ['I', 'Antes de pensar en lo mío, ya estoy viendo qué necesitan los demás.'],
  ['E', 'Si una relación va mal, espero que la otra persona cambie.'],
  ['I', 'Si una relación va mal, lo primero que intento es cambiar yo.'],
  ['E', 'En una conversación, hablo más de lo que escucho.'],
  ['I', 'Prefiero quedarme conversando un problema hasta que se aclare.'],
  ['E', 'Me cuesta que me repitan lo que hice mal.'],
  ['I', 'Resuelvo mis cosas sin pedir ayuda.'],
  ['E', 'Vivo el momento y dejo las consecuencias para después.'],
  ['I', 'Explico una y otra vez por qué algo es un problema, hasta que me entiendan.'],
];

export const E9 = [
  ['Realista y confiable', [
    'Ve las cosas como son, aunque no le gusten.',
    'Puede emocionarse mucho y seguir pensando con claridad.',
    'Su trato es estable: sé con quién me voy a encontrar.',
    'No convierte todo en un ataque personal.']],
  ['Respetuoso y recíproco', [
    'Cuando digo que no, lo acepta.',
    'En la relación, lo que da y lo que recibe está equilibrado.',
    'Puede ceder o cambiar de planes sin hacer un drama.',
    'Podemos estar en desacuerdo sin que pierda la calma.',
    'Mi opinión le importa y a veces cambia la suya.',
    'Me dice la verdad.',
    'Si se equivoca, pide perdón e intenta repararlo.']],
  ['Receptivo', [
    'A su lado puedo bajar la guardia, porque le importa cómo estoy.',
    'Siento que me conoce de verdad y me entiende.',
    'Sabe dar consuelo y también recibirlo.',
    'Piensa en lo que hizo y trata de hacerlo mejor la próxima vez.',
    'Se ríe, juega y no se toma todo tan en serio.',
    'Lo paso bien cuando estamos juntos.']],
];

export const E10 = [
  ['Pedir ayuda', [
    'Pedir ayuda a tiempo, antes de llegar al límite.',
    'Recordar que a muchas personas les gusta ayudar cuando pueden.',
    'Decir qué necesito, cómo me siento y por qué lo pido.']],
  ['Ser yo, me acepten o no', [
    'Dar mi opinión con respeto y dejar que los demás reaccionen como quieran.',
    'No decir que sí a algo de lo que me voy a arrepentir.',
    'Mostrar cómo estoy de verdad, en vez de poner buena cara.',
    'Responder a un comentario hiriente con otra mirada, sin dejarlo pasar.']],
  ['Cuidar los vínculos', [
    'Escribir o llamar a la gente que quiero, y contestar cuando me busca.',
    'Dar las gracias cuando alguien intenta ayudarme, aunque le salga a medias.',
    'Calmarme primero y después preguntar si es buen momento para hablar de lo que siento.']],
  ['Expectativas razonables conmigo', [
    'Dar algo por terminado cuando está bien, sin esperar que quede perfecto.',
    'Descansar con las primeras señales de cansancio.',
    'Tratar mis errores como trataría los de alguien que quiero.',
    'Dejar que cada persona se haga cargo de decir lo que necesita.']],
  ['Comunicar con claridad', [
    'Decir lo que necesito, sin esperar que lo adivinen.',
    'Cuando algo me duela, preguntarme si es de hoy o si despertó algo antiguo.',
    'Insistir con amabilidad hasta recibir una respuesta clara.',
    'Avisar cuando se me acaba la energía para seguir conversando.']],
];

export const BLOQUES = {
  padres: 'Tus padres',
  patrones: 'Tus patrones',
  yo: 'Tu verdadero yo',
  vinculos: 'Tus vínculos',
};

// id: valor guardado en S.cur. hash: lo que va en la URL (/cuaderno/#e1).
export const PASOS = [
  { id: 'inicio', hash: 'inicio', t: 'Inicio' },
  { id: 'e1', hash: 'e1', n: 1, b: 'padres', t: 'Inmadurez emocional', cap: 2, slug: 'test-padres-emocionalmente-inmaduros',
    que: 'Un test breve sobre empatía, reactividad y autorreflexión en quienes te criaron.' },
  { id: 'e2', hash: 'e2', n: 2, b: 'padres', t: 'Tu infancia', cap: 3, slug: 'dificultades-de-la-infancia',
    que: 'Cómo se vivía eso desde tu lugar de niño o niña.' },
  { id: 'e3', hash: 'e3', n: 3, b: 'padres', t: 'Tipo de padre', cap: 4, slug: 'que-tipo-de-padre-tuviste',
    que: 'Emocional, impulsado, pasivo o que rechaza: cuál se parece más.' },
  { id: 'e4', hash: 'e4', n: 4, b: 'patrones', t: 'Fantasía y rol', cap: 5, slug: 'descubre-tu-fantasia-curativa',
    que: 'Lo que esperabas que cambiara en los demás y el papel que aprendiste a actuar.' },
  { id: 'e5', hash: 'e5', n: 5, b: 'patrones', t: 'Afrontamiento', cap: 5, slug: 'estilo-de-afrontamiento',
    que: 'Si buscas la solución adentro, afuera o en algún punto medio.' },
  { id: 'e6', hash: 'e6', n: 6, b: 'yo', t: 'Verdadero yo', cap: 7, slug: 'verdadero-yo',
    que: 'Quién eras antes de aprender a actuar y quién has tenido que ser.' },
  { id: 'e7', hash: 'e7', n: 7, b: 'yo', t: 'Salir del rol', cap: 7, slug: 'salir-del-rol',
    que: 'Una relación de hoy en la que te sientes pequeño o pequeña.' },
  { id: 'e8', hash: 'e8', n: 8, b: 'yo', t: 'Sentimientos ocultos', cap: 7, slug: 'sentimientos-ocultos',
    que: 'Frases simples para nombrar lo que cuesta admitir.' },
  { id: 'e9', hash: 'e9', n: 9, b: 'vinculos', t: 'Madurez de otros', cap: 10, slug: 'madurez-emocional-de-otros',
    que: 'Qué tan recíproca puede ser la relación con alguien de tu vida.' },
  { id: 'e10', hash: 'e10', n: 10, b: 'vinculos', t: 'Nuevos hábitos', cap: 10, slug: 'nuevos-habitos',
    que: 'Una o dos formas nuevas de relacionarte para practicar.' },
  { id: 'res', hash: 'resultados', t: 'Dónde estoy parado' },
];
export const EJERCICIOS = PASOS.filter((p) => p.n);

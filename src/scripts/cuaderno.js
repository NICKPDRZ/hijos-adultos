import { BLOQUES, E1, E2, E3, E4_FANTASIA, E4_ROL, E5, E9, E10, EJERCICIOS, ESCALA, PASOS, TIPOS } from '../lib/datos.mjs';
import { KEY, leer, nuevo } from '../lib/estado.mjs';
import { N_ITEMS, avance, figuras, habitos, lectura, nivel, nivelF, resultados, texto } from '../lib/calculo.mjs';
import { prompt } from '../lib/prompt.mjs';
import { LINEAS } from '../lib/ayuda.mjs';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const CHECK = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>';

// ---------- Guardado (solo en este navegador) ----------
let S = nuevo(), guarda = true;
try { S = leer(localStorage.getItem(KEY)); } catch { guarda = false; }
function guardar() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); guarda = true; } catch { guarda = false; }
  avisoGuardado();
}
function avisoGuardado() {
  if (!guarda) document.querySelectorAll('[data-guardado]').forEach((e) => { e.textContent = 'Este navegador no permite guardar. Tus respuestas se perderán al cerrar la página.'; });
}
// Si el cuaderno está abierto en otra pestaña, toma sus cambios sin perder el lugar de esta.
addEventListener('storage', (e) => {
  if (e.key !== KEY && e.key !== null) return;
  const { cur, cp, co } = S;
  S = { ...leer(e.newValue), cur, cp, co };
  // Si se borró todo, se repinta siempre: no puede quedar texto borrado a la vista.
  if (e.newValue === null || !document.activeElement?.matches('textarea, input[type=text]')) pintar();
  else if (S.cur !== 'inicio') marco();
});

// Al volver con «atrás», el navegador puede restaurar la página con datos viejos: se releen.
addEventListener('pageshow', (e) => {
  if (!e.persisted) return;
  try { S = { ...leer(localStorage.getItem(KEY)), cur: S.cur }; } catch { return; }
  pintar();
});

// ---------- Piezas ----------
const escala = (key, q) => `<fieldset><legend>${q}</legend><div class="esc">${ESCALA.map(([v, l]) =>
  `<label><input type="radio" name="${esc(key)}" data-r="${esc(key)}" value="${v}"${String(S.r[key]) === v ? ' checked' : ''}>${l}</label>`).join('')}</div></fieldset>`;
const grupos = (ex, G, pid) => {
  let k = 0;
  return G.map(([t, items]) => `<section class="grupo"><h2>${t}</h2>${items.map((q) => escala(`${ex}|${pid}|${k++}`, q)).join('')}</section>`).join('');
};
const campo = (k, label, { linea, ph = '' } = {}) => `<div class="campo"><label for="${k}">${label}</label>${linea
  ? `<input type="text" id="${k}" data-t="${k}" value="${esc(S.t[k])}" placeholder="${esc(ph)}" autocomplete="off">`
  : `<textarea id="${k}" data-t="${k}" placeholder="${esc(ph)}">${esc(S.t[k])}</textarea>`}</div>`;
const rango = (k, label, izq, der) => `<div class="rango"><label for="sl-${k}">${label}</label><input type="range" id="sl-${k}" min="0" max="100" data-sl="${k}" value="${+S.sl[k]}" aria-describedby="sl-${k}-d"><div class="ext" id="sl-${k}-d"><span>${izq}</span><span>${der}</span></div></div>`;
const cabeza = (titulo, p) => `<header class="cabeza"><h1 tabindex="-1">${titulo}</h1><p>${p}</p>${paso().slug ? `<p><a href="/ejercicios/${paso().slug}/">Más sobre este ejercicio</a></p>` : ''}</header>`;
const medidor = (l, p) => `<div class="medidor"><div><span>${esc(l)}</span><b>${p} %</b></div><i style="--p:${p}%"></i></div>`;

function quien(cuerpo) {
  const P = figuras(S);
  if (!P.length) return '<div class="panel"><p>Primero elige a quién quieres evaluar.</p><button class="btn principal" type="button" data-go="inicio">Elegir personas</button></div>';
  if (!P.some((p) => p.id === S.cp)) S.cp = P[0].id;
  const otras = P.filter((p) => p.id !== S.cp);
  return `<div class="panel"><h2>¿Sobre quién respondes?</h2><p>Piensa en cómo era contigo cuando eras niño, niña o adolescente.</p>
    <div class="quien" role="group" aria-label="Persona que evalúas">${P.map((p) => `<button type="button" data-cp="${esc(p.id)}" aria-pressed="${p.id === S.cp}">${esc(p.name)}</button>`).join('')}</div>
    <button class="enlace" type="button" data-go="inicio">Agregar o cambiar personas</button></div>
    <div class="panel">${cuerpo(S.cp)}</div>
    ${otras.length ? `<div class="acciones">${otras.map((p) => `<button class="btn" type="button" data-cp="${esc(p.id)}" data-sube="1">Responder sobre ${esc(p.name)}</button>`).join('')}</div>` : ''}`;
}

function pintarFiguras() {
  $('figuras').hidden = false;
  $('figuras').innerHTML = `<h2>¿A quién vas a evaluar?</h2><p>Puedes incluir a padrastros, madrastras, abuelos u otra persona que te crió.</p>
    ${S.parents.map((p, i) => `<div class="figura"><label><input type="checkbox" data-pon="${i}"${p.on ? ' checked' : ''} aria-label="Incluir a ${esc(p.name || 'esta persona')}"></label><input type="text" data-pn="${i}" value="${esc(p.name)}" aria-label="Nombre o rol de la persona ${i + 1}" placeholder="Nombre o rol" autocomplete="off"></div>`).join('')}
    <button class="btn" type="button" data-a="masfigura">Agregar otra persona</button>`;
}

// ---------- Ejercicios ----------
const V = {
  e1: () => cabeza('¿Qué tan inmaduro emocionalmente era?', 'Una persona emocionalmente inmadura no es una mala persona. Le cuesta ponerse en el lugar del otro, mirarse a sí misma y sostener la cercanía, y por eso casi todo termina girando en torno a ella.')
    + quien((pid) => grupos('e1', E1, pid)),
  e2: () => cabeza('Cómo lo viviste tú', 'La inmadurez se nota sobre todo en la relación. Marca lo que se parece a tu experiencia con cada persona.')
    + quien((pid) => grupos('e2', E2, pid)),
  e3: () => cabeza('¿Qué tipo de padre o madre fue?', 'El libro describe cuatro tipos: emocional, impulsado, pasivo y que rechaza. Aquí solo aparecen los rasgos que los diferencian. Es normal encontrar mezclas, sobre todo en épocas de estrés.')
    + quien((pid) => E3.map(([, q], i) => escala(`e3|${pid}|${i}`, q)).join('')),
  e4: () => cabeza('Tu fantasía curativa y tu rol-yo', 'De niños solemos inventar dos cosas para salir adelante: una idea de cómo tendrían que cambiar los demás para que por fin nos quieran bien, y un papel que actuamos para ganarnos ese cariño. Completa las frases sin pensarlo demasiado.')
    + `<div class="panel"><h2>Fantasía curativa</h2><p class="suave">Lo que esperas de los demás.</p>${E4_FANTASIA.map((q, i) => campo('e4_' + i, q, { linea: 1 })).join('')}</div>
    <div class="panel"><h2>Rol-yo</h2><p class="suave">El papel que aprendiste a actuar.</p>${E4_ROL.map((q, i) => campo('e4_' + (i + 5), q, { linea: 1 })).join('')}</div>
    <div class="panel"><h2>Júntalo en tus palabras</h2><p class="suave">Relee lo que escribiste arriba y resúmelo en una o dos frases.</p>${campo('e4_10', '¿Qué tendría que pasar con los demás para que te sintieras valorado/a?')}${campo('e4_11', '¿Qué sientes que tienes que hacer o ser para que te quieran?')}${campo('e4_12', '¿Cómo te ha ido esperando que otros cambien? ¿Y cómo te sientes cuando actúas ese papel?')}</div>`,
  e5: () => cabeza('Tu estilo de afrontamiento', 'Hay quienes buscan afuera la causa y la solución de lo que les pasa (externalizar) y quienes las buscan adentro (internalizar). Casi todos estamos en algún punto intermedio. Responde pensando en cómo eres hoy.')
    + `<div class="panel">${E5.map(([, q], i) => escala('e5|' + i, q)).join('')}</div>`,
  e6: () => cabeza('Despierta a tu verdadero yo', 'El cansancio, la ansiedad o las pocas ganas a veces avisan que una parte tuya necesita espacio. Aquí comparas quién eras antes de aprender a actuar con quién has tenido que ser.')
    + `<div class="panel"><h2>Mi verdadero yo</h2><p>Vuelve a cuando tenías menos de 9 o 10 años. ¿Con qué se te pasaba el tiempo volando? ¿Con quién te gustaba estar? ¿Cómo era un día perfecto? Y hoy, si el dinero no fuera un problema, ¿qué harías?</p>${campo('e6_a', 'Escribe lo que aparezca, sin ordenarlo')}</div>
    <div class="panel"><h2>Mi rol-yo</h2><p>¿En quién te has tenido que convertir para que te quieran o te admiren? ¿Qué haces solo por obligación? ¿Con quién terminas sin energía? ¿Qué parte tuya prefieres que no se note?</p>${campo('e6_b', 'Escribe lo que aparezca')}</div>
    <div class="panel"><h2>Compara</h2><p>Si puedes, espera un día antes de releer las dos listas.</p>${rango('self', 'Hoy, ¿desde dónde vives más?', 'Desde mi rol', 'Desde mi verdadero yo')}${campo('e6_c', '¿Qué te llama la atención al compararlas?')}</div>`,
  e7: () => cabeza('Sal de un rol que te achica', 'Piensa en alguien de tu vida actual con quien te pones nervioso/a, te sientes pequeño/a o sientes que le debes algo.')
    + `<div class="panel">${campo('e7_a', '¿Cómo es esa persona?')}${campo('e7_b', '¿Qué papel te toca cuando están juntos?')}${campo('e7_c', '¿Qué esperas que pase si por fin te aprueba?', { ph: 'Si hago esto, por fin va a…' })}${campo('e7_d', '¿Desde cuándo esperas que te trate de otra manera?')}${rango('ready', '¿Qué tan listo/a estás para tratarla como a cualquier otra persona?', 'Nada', 'Totalmente')}</div>`,
  e8: () => cabeza('¿Hay sentimientos que no te has dicho?', 'Sirve cuando sientes ansiedad o bajón sin saber por qué. Fíjate si el malestar aparece al pensar en alguien. Suele costar mucho admitir que alguien nos da miedo o que no nos cae bien.')
    + `<div class="panel"><p class="aviso">Busca un lugar privado. Usa frases cortas, como las de un niño o una niña, y si puedes dilas en voz baja. No tienes que confrontar a nadie: esto es para saber qué sientes.</p>${campo('e8_a', '¿En quién pensabas cuando te sentiste peor?', { linea: 1 })}${campo('e8_b', 'No me gusta cuando esta persona…')}${campo('e8_c', 'Me da miedo cuando esta persona…')}${campo('e8_d', 'Lo que de verdad siento es…')}
    <label class="marca-op" style="margin-top:1rem"><input type="checkbox" data-rel="1"${S.sl.relief ? ' checked' : ''}><span>Al reconocerlo sentí alivio o se me aflojó el cuerpo. Según el libro, es señal de que encontraste algo verdadero.</span></label></div>`,
  e9: () => {
    if (!S.people.some((p) => p.id === S.co)) S.co = S.people[0].id;
    const p = S.people.find((x) => x.id === S.co);
    return cabeza('¿Qué tan madura es esta relación?', 'Úsalo con tu pareja, una amistad, alguien de tu familia o tu jefatura. Cuantas más cualidades reconozcas, más posible es una relación en la que los dos den y reciban.')
      + `<div class="panel"><h2>¿En quién piensas?</h2><div class="quien" role="group" aria-label="Persona que evalúas">${S.people.map((x) => `<button type="button" data-co="${esc(x.id)}" aria-pressed="${x.id === S.co}">${esc(x.name.trim() || 'Sin nombre')}</button>`).join('')}<button class="mas" type="button" data-a="maspersona">Agregar persona</button></div>
      <div class="campo" style="margin-top:1.1rem"><label for="pn">Nombre o rol</label><input type="text" id="pn" data-on="${esc(p.id)}" value="${esc(p.name)}" placeholder="Una amiga, mi pareja, mi jefe" autocomplete="off" aria-describedby="pn-d"></div><p class="chico suave" id="pn-d" style="margin-top:.45rem">Sin un nombre, esta persona no aparecerá en tus resultados.</p></div>
      <div class="panel">${grupos('e9', E9, p.id)}</div>`;
  },
  e10: () => {
    let k = 0;
    return cabeza('Explora nuevas formas de relacionarte', 'Así se ve la madurez emocional en lo cotidiano. Elige una o dos para practicar estas semanas. No tienes que hacerlo todo, ni hacerlo perfecto.')
      + `<div class="panel">${E10.map(([t, qs]) => `<section class="grupo"><h2>${t}</h2>${qs.map((q) => { const id = 'h' + k++; return `<label class="marca-op"><input type="checkbox" data-pk="${id}"${S.pick[id] ? ' checked' : ''}><span>${q}</span></label>`; }).join('')}</section>`).join('')}</div>`;
  },
  res: () => vistaResultados(),
};

const ESTILO = {
  int: 'Buscas la causa y la solución dentro de ti: reflexionas, te haces cargo y piensas primero en los demás. El riesgo es poner casi todo el trabajo emocional en tus relaciones, culparte de más, no pedir ayuda y terminar sin energía.',
  ext: 'Tiendes a actuar rápido y a buscar la causa y la solución afuera. Eso te da impulso, pero puede cansar a quienes te apoyan. Puede ayudarte preguntarle a alguien de confianza cómo te ve.',
  eq: 'No te vas a ningún extremo. Cada estilo sirve según la situación. Mira qué frases marcaste con «Sí, claro»: ahí puede estar tu inclinación.',
};

function vistaResultados() {
  const R = resultados(S), L = lectura(S, R), picks = habitos(S), f = texto(S, 'e4_10'), rol = texto(S, 'e4_11');
  const pend = EJERCICIOS.filter((e) => avance(S, e.id) < 1);
  const frase = (c) => (c >= 2 ? 'Según el criterio del libro, con más de uno ya es muy posible que hayas crecido con una figura emocionalmente inmadura.' : c === 1 ? 'Hay una señal clara, pero no necesariamente un patrón.' : 'No aparecen señales claras.');
  return `<div class="res">${cabeza('Dónde estoy parado', `${R.completos} de 10 ejercicios completos. Los resultados se actualizan a medida que respondes.`)}
  <section class="panel"><h2>Lectura general</h2>${L.length ? L.map((p) => `<p>${esc(p)}</p>`).join('') : '<p>Aún no hay respuestas suficientes para una lectura. Con el primer ejercicio ya verás algo aquí.</p>'}
    ${pend.length ? `<button class="btn" type="button" data-go="${pend[0].id}">Ir a «${pend[0].t}»</button>` : ''}</section>
  ${R.padres.filter((p) => p.s1.a || p.s2.a || p.tipoResp).map((p) => `<section class="panel" data-bloque="padres"><h2>${esc(p.nombre)}</h2>
    ${p.s1.a ? `<h3>Inmadurez emocional: ${nivelF(p.s1.pct)}</h3><p>Marcaste ${p.s1.clear} de ${p.s1.n} rasgos como «Sí, claro». ${frase(p.s1.clear)}</p>${p.g1.map((g) => medidor(g.name, g.pct)).join('')}` : '<p class="suave">Falta responder el ejercicio 1.</p>'}
    ${p.s2.a ? `<h3>Impacto en tu infancia: ${nivel(p.s2.pct).toLowerCase()}</h3>${p.g2.map((g) => medidor(g.name, g.pct)).join('')}` : ''}
    ${p.tipoResp ? `<h3>Tipo: ${p.tipo}</h3>${p.ts.map(([k, v]) => medidor(TIPOS[k].n, v)).join('')}${p.desc ? `<p class="cita">${p.desc}</p>` : ''}` : ''}</section>`).join('')}
  <section class="panel" data-bloque="patrones"><h2>Tus patrones hoy</h2>
    ${R.estilo === 'sd' ? '<p>Responde al menos 10 frases del ejercicio 5 para ver tu estilo.</p>' : `<h3>Estilo: ${R.estiloNombre.toLowerCase()}</h3><div class="eje" aria-hidden="true"><b style="left:${R.pos}%"></b></div><div class="rango"><div class="ext"><span>Externalizador ${R.c.E} %</span><span>Internalizador ${R.c.I} %</span></div></div><p style="margin-top:.75rem">${ESTILO[R.estilo]}</p>`}
    ${f ? `<h3>Tu fantasía curativa</h3><p class="cita">${esc(f)}</p>` : ''}${rol ? `<h3>Tu rol-yo</h3><p class="cita">${esc(rol)}</p>` : ''}</section>
  ${avance(S, 'e6') > 0 || avance(S, 'e7') > 0 ? `<section class="panel" data-bloque="yo"><h2>Tu verdadero yo</h2>${avance(S, 'e6') > 0 ? medidor('Vivo desde mi verdadero yo', +S.sl.self) : ''}${avance(S, 'e7') > 0 ? medidor('Listo/a para salir del rol con esa persona', +S.sl.ready) : ''}</section>` : ''}
  ${R.otros.length || picks.length ? `<section class="panel" data-bloque="vinculos"><h2>Tus vínculos</h2>${R.otros.map((o) => `<h3>${esc(o.nombre)}: ${o.s.pct} %</h3><p>${o.lectura}.</p>${o.g.map((g) => medidor(g.name, g.pct)).join('')}`).join('')}
    ${picks.length ? `<h3>Lo que vas a practicar</h3><ul class="puntos">${picks.map((p) => `<li>${p}</li>`).join('')}</ul>${picks.length > 2 ? `<p class="aviso" style="margin-top:1rem">Elegiste ${picks.length}. Quédate con una o dos por ahora: es más fácil sostenerlas.</p>` : ''}` : ''}</section>` : ''}
  <section class="panel"><h2>Sigue explorando con una IA</h2><p>Este texto reúne tus resultados y le pide a la IA una lectura honesta. Cópialo y pégalo en la que uses.</p>
    <fieldset class="tono"><legend>¿Cómo quieres que te hable?</legend><div class="esc">${[['directo', 'Directo y desafiante'], ['calido', 'Cálido y suave']].map(([k, l]) => `<label><input type="radio" name="tono" data-tono="1" value="${k}"${(S.sl.tone || 'directo') === k ? ' checked' : ''}>${l}</label>`).join('')}</div></fieldset>
    <label class="marca-op" style="margin-top:.5rem"><input type="checkbox" data-ther="1"${S.sl.ther ? ' checked' : ''}><span>Estoy en terapia. Quiero ideas de qué llevar a mi sesión.</span></label>
    <p class="aviso"><b>Antes de pegarlo, revísalo.</b> Incluye todo lo que escribiste en el cuaderno. Puedes cambiar nombres o quitar partes. Al pegarlo en una IA, se aplica la política de privacidad de esa empresa.</p>
    <pre class="prompt" id="prompt" tabindex="0" role="region" aria-label="Texto para la IA">${esc(prompt(S))}</pre>
    <div class="acciones"><button class="btn principal" type="button" data-a="copiar">Copiar texto</button><span id="copia" role="status"></span></div>
    <p style="margin-top:1rem">Abrir <a href="https://chatgpt.com" target="_blank" rel="noopener noreferrer">ChatGPT</a>, <a href="https://claude.ai" target="_blank" rel="noopener noreferrer">Claude</a> o <a href="https://gemini.google.com" target="_blank" rel="noopener noreferrer">Gemini</a> en otra pestaña.</p></section>
  <section class="panel ayuda"><h2>Si esto te removió</h2><p>Es normal que aparezcan tristeza, rabia o culpa. No tienes que resolverlo hoy. Si estás en crisis, estas líneas atienden gratis todos los días. Si hay peligro inmediato, llama al número de emergencias de tu país.</p>
    <ul>${LINEAS.map((l) => `<li>${l.pais}<br><a class="num" href="tel:${l.tel}">${l.num}</a></li>`).join('')}</ul></section></div>`;
}

// ---------- Marco: franja, índice, barra inferior ----------
const paso = () => PASOS.find((p) => p.id === S.cur) || PASOS[0];
function pintarIndice() {
  const item = (p) => `<li${p.b ? ` data-bloque="${p.b}"` : ''}><button class="ir" type="button" data-go="${p.id}">${p.n ? `<span class="est">${CHECK}</span>` : ''}<span>${p.n ? `${p.n}. ` : ''}${p.t}</span>${p.n ? '<span class="oculto" data-av></span>' : ''}</button></li>`;
  $('indice-lista').innerHTML = `<ol>${item(PASOS[0])}</ol>${Object.entries(BLOQUES).map(([b, t]) => `<p class="tit" data-bloque="${b}">${t}</p><ol>${EJERCICIOS.filter((e) => e.b === b).map(item).join('')}</ol>`).join('')}<p class="tit" style="color:inherit">Resultados</p><ol>${item(PASOS.at(-1))}</ol>`;
}
function cuenta(p) {
  const de = (pre, n) => { let a = 0; for (let i = 0; i < n; i++) if (S.r[pre + i] != null) a++; return `${a} de ${n}<br>respondidas`; };
  if (['e1', 'e2', 'e3'].includes(p.id)) return figuras(S).length ? de(`${p.id}|${S.cp}|`, N_ITEMS[p.id]) : '';
  if (p.id === 'e5') return de('e5|', N_ITEMS.e5);
  if (p.id === 'e9') return de(`e9|${S.co}|`, N_ITEMS.e9);
  return '';
}
function marco() {
  const p = paso(), i = PASOS.indexOf(p);
  $('donde').innerHTML = p.n ? `<b>${BLOQUES[p.b]}</b>Ejercicio ${p.n} de 10` : '<b>Resultados</b>Tu cuaderno completo';
  $('barra').style.transform = `scaleX(${EJERCICIOS.reduce((a, e) => a + avance(S, e.id), 0) / EJERCICIOS.length})`;
  $('cuenta').innerHTML = cuenta(p);
  $('sig').textContent = i === PASOS.length - 1 ? 'Ir al inicio' : PASOS[i + 1].id === 'res' ? 'Ver resultados' : 'Siguiente';
  $('indice-lista').querySelectorAll('.ir').forEach((b) => {
    const q = PASOS.find((x) => x.id === b.dataset.go);
    if (q === p) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    if (!q.n) return;
    const a = avance(S, q.id);
    b.querySelector('.est').dataset.e = a >= 1 ? 'listo' : a > 0 ? 'medio' : 'no';
    b.querySelector('[data-av]').textContent = a >= 1 ? ', completo' : a > 0 ? ', a medias' : ', sin hacer';
  });
}
const TITULO = document.title;
function pintar() {
  const p = paso(), inicio = p.id === 'inicio';
  document.title = inicio ? TITULO : `${p.n ? `${p.n}. ` : ''}${p.t} | Hijos Adultos`;
  $('portada').hidden = !inicio;
  $('app').hidden = inicio;
  if (inicio) {
    pintarFiguras();
    const sigue = EJERCICIOS.find((e) => avance(S, e.id) < 1), algo = EJERCICIOS.some((e) => avance(S, e.id) > 0);
    $('empezar').textContent = !algo ? 'Empezar el cuaderno' : sigue ? 'Continuar donde quedaste' : 'Ver mis resultados';
    $('empezar').href = '#' + (sigue ? sigue.hash : 'resultados');
  } else {
    $('app').dataset.bloque = p.b || 'padres';
    $('paso').innerHTML = V[p.id]();
    marco();
  }
  avisoGuardado();
}

// ---------- Navegación: cada sección tiene su dirección (#e1 … #e10, #resultados) ----------
const porHash = () => PASOS.find((p) => '#' + p.hash === location.hash);
const arriba = () => scrollTo({ top: 0, behavior: 'instant' });
function mostrar(id) {
  S.cur = id;
  $('estado').hidden = true;
  pintar();
  guardar();
  if ($('indice').matches(':popover-open')) $('indice').hidePopover();
  arriba();
  const pas = $('paso');
  pas.classList.remove('entra'); void pas.offsetWidth; pas.classList.add('entra');
  (id === 'inicio' ? $('contenido') : pas.querySelector('h1')).focus({ preventScroll: true });
}
function ir(id) {
  const h = '#' + PASOS.find((p) => p.id === id).hash;
  if (location.hash === h) mostrar(id); else location.hash = h;
}
addEventListener('hashchange', () => {
  const p = porHash();
  if (p) mostrar(p.id); else if (!location.hash) mostrar('inicio');
});

// ---------- Eventos ----------
const enfocar = (attr, v) => document.querySelector(`[${attr}="${CSS.escape(v)}"]`)?.focus();
document.addEventListener('click', async (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (d.go) ir(d.go);
  else if (d.cp) {
    S.cp = d.cp; pintar(); guardar();
    if (d.sube) { arriba(); $('paso').querySelector('h1').focus({ preventScroll: true }); } else enfocar('data-cp', d.cp);
  } else if (d.co) { S.co = d.co; pintar(); guardar(); enfocar('data-co', d.co); }
  else if (b.id === 'ant' || b.id === 'sig') ir((PASOS[PASOS.indexOf(paso()) + (b.id === 'sig' ? 1 : -1)] || PASOS[0]).id);
  else if (d.a === 'masfigura') { S.parents.push({ id: 'p' + Date.now(), name: '', on: true }); pintarFiguras(); guardar(); enfocar('data-pn', String(S.parents.length - 1)); }
  else if (d.a === 'maspersona') { const id = 'o' + Date.now(); S.people.push({ id, name: '' }); S.co = id; pintar(); guardar(); $('pn').focus(); }
  else if (d.a === 'borrar') $('borrar').showModal();
  else if (d.a === 'copiar') {
    try { await navigator.clipboard.writeText(prompt(S)); $('copia').textContent = 'Copiado. Incluye lo que escribiste: revísalo antes de enviarlo.'; }
    catch { getSelection().selectAllChildren($('prompt')); $('copia').textContent = 'No se pudo copiar. Dejamos el texto seleccionado para que lo copies.'; }
  }
});
$('borrar').addEventListener('close', () => {
  if ($('borrar').returnValue !== 'si') return;
  $('borrar').returnValue = '';
  S = nuevo();
  pintar();
  history.replaceState(null, '', '#inicio');
  arriba();
  try { localStorage.removeItem(KEY); } catch { /* sin almacenamiento no hay nada que borrar */ }
  $('contenido').focus({ preventScroll: true });
  $('estado').textContent = 'Listo. Tus datos se borraron de este navegador.';
  $('estado').hidden = false;
});
document.addEventListener('input', (e) => {
  const t = e.target, d = t.dataset;
  if (d.t) S.t[d.t] = t.value;
  else if (d.on) { S.people.find((x) => x.id === d.on).name = t.value; document.querySelector(`[data-co="${CSS.escape(d.on)}"]`).textContent = t.value.trim() || 'Sin nombre'; }
  else if (d.pn) S.parents[+d.pn].name = t.value;
  else if (d.sl) S.sl[d.sl] = +t.value;
  else if (d.r) S.r[d.r] = t.value;
  else if (d.pon) S.parents[+d.pon].on = t.checked;
  else if (d.pk) S.pick[d.pk] = t.checked;
  else if (d.rel) S.sl.relief = t.checked;
  else if (d.tono || d.ther) {
    if (d.tono) S.sl.tone = t.value; else S.sl.ther = t.checked;
    $('prompt').textContent = prompt(S); $('copia').textContent = '';
  } else return;
  $('estado').hidden = true;
  guardar();
  if (S.cur !== 'inicio') marco();
});

// ---------- Inicio ----------
pintarIndice();
const entrada = porHash();
S.cur = entrada ? entrada.id : paso().id;
if (!entrada && S.cur !== 'inicio') history.replaceState(null, '', '#' + paso().hash);
pintar();

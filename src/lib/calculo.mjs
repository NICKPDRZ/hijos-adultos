// Cálculos puros del cuaderno: reciben el estado S y devuelven números o textos.
import { E1, E2, E3, E5, E9, E10, EJERCICIOS, TIPOS } from './datos.mjs';

export const plano = (grupos) => grupos.flatMap((g) => g[1]);
export const texto = (S, k) => String(S.t[k] ?? '').trim();
export const figuras = (S) => S.parents.filter((p) => p.on && p.name.trim());
export const personas = (S) => S.people.filter((p) => p.name.trim());
export const nivel = (p) => (p < 15 ? 'Bajo' : p < 35 ? 'Leve' : p < 60 ? 'Moderado' : p < 80 ? 'Alto' : 'Muy alto');

// Para concordar con «inmadurez»: baja, leve, moderada, alta, muy alta.
export const nivelF = (p) => nivel(p).toLowerCase().replace(/o$/, 'a');

export function puntaje(S, prefijo, n) {
  let sum = 0, a = 0, clear = 0;
  for (let i = 0; i < n; i++) {
    const v = S.r[prefijo + i];
    if (v != null) { a++; sum += +v; if (+v === 2) clear++; }
  }
  return { a, n, pct: a ? Math.round((sum / (2 * n)) * 100) : 0, clear };
}

export function puntajeGrupos(S, ex, grupos, pid) {
  let k = 0;
  return grupos.map(([name, items]) => {
    let sum = 0, a = 0;
    items.forEach(() => { const v = S.r[`${ex}|${pid}|${k++}`]; if (v != null) { a++; sum += +v; } });
    return { name, pct: Math.round((sum / (2 * items.length)) * 100), a };
  });
}

export function puntajeTipos(S, pid) {
  const o = { emo: 0, imp: 0, pas: 0, rec: 0 }, n = { ...o };
  let a = 0;
  E3.forEach(([tipo], i) => {
    n[tipo]++;
    const v = S.r[`e3|${pid}|${i}`];
    if (v != null) { a++; o[tipo] += +v; }
  });
  for (const k in o) o[k] = Math.round((o[k] / (2 * n[k])) * 100);
  return { o, a };
}

export function afrontamiento(S) {
  let e = 0, i = 0, ne = 0, ni = 0, a = 0;
  E5.forEach(([tipo], k) => {
    const v = S.r['e5|' + k];
    if (tipo === 'E') ne++; else ni++;
    if (v != null) { a++; if (tipo === 'E') e += +v; else i += +v; }
  });
  return { E: Math.round((e / (2 * ne)) * 100), I: Math.round((i / (2 * ni)) * 100), a };
}

const respondidas = (S, prefijo, n) => { let a = 0; for (let i = 0; i < n; i++) if (S.r[prefijo + i] != null) a++; return a; };
const fraccion = (S, claves) => claves.filter((k) => texto(S, k)).length / claves.length;
export const N_ITEMS = { e1: plano(E1).length, e2: plano(E2).length, e3: E3.length, e5: E5.length, e9: plano(E9).length };

// Avance de 0 a 1 de cada ejercicio.
export function avance(S, id) {
  if (id === 'e1' || id === 'e2' || id === 'e3') {
    const P = figuras(S), n = N_ITEMS[id];
    return P.length ? P.reduce((a, p) => a + respondidas(S, `${id}|${p.id}|`, n), 0) / (n * P.length) : 0;
  }
  if (id === 'e5') return afrontamiento(S).a / E5.length;
  if (id === 'e4') return fraccion(S, Array.from({ length: 12 }, (_, i) => 'e4_' + i));
  if (id === 'e6') return fraccion(S, ['e6_a', 'e6_b', 'e6_c']);
  if (id === 'e7') return fraccion(S, ['e7_a', 'e7_b', 'e7_c', 'e7_d']);
  if (id === 'e8') return fraccion(S, ['e8_a', 'e8_b', 'e8_c', 'e8_d']);
  if (id === 'e9') {
    const P = personas(S), n = N_ITEMS.e9;
    return P.length ? P.reduce((a, p) => a + respondidas(S, `e9|${p.id}|`, n), 0) / (n * P.length) : 0;
  }
  if (id === 'e10') return Math.min(1, Object.values(S.pick).filter(Boolean).length / 2);
  return 0;
}

export function habitos(S) {
  return plano(E10).filter((_, i) => S.pick['h' + i]);
}

// Todo lo que muestran los resultados y el prompt.
export function resultados(S) {
  let maxImm = 0, maxChild = 0, areaInfancia = '';
  const padres = figuras(S).map((p) => {
    const s1 = puntaje(S, `e1|${p.id}|`, N_ITEMS.e1), s2 = puntaje(S, `e2|${p.id}|`, N_ITEMS.e2);
    const g1 = puntajeGrupos(S, 'e1', E1, p.id), g2 = puntajeGrupos(S, 'e2', E2, p.id);
    const ty = puntajeTipos(S, p.id);
    maxImm = Math.max(maxImm, s1.pct);
    if (s2.pct > maxChild) { maxChild = s2.pct; areaInfancia = [...g2].sort((a, b) => b.pct - a.pct)[0].name; }
    const ts = Object.entries(ty.o).sort((a, b) => b[1] - a[1]);
    let tipo = 'Sin datos suficientes';
    if (ty.a >= 8) {
      tipo = ts[0][1] < 25 ? 'Sin un tipo marcado'
        : ts[0][1] - ts[1][1] < 10 && ts[1][1] >= 25 ? `Mixto: ${TIPOS[ts[0][0]].n} + ${TIPOS[ts[1][0]].n}`
        : TIPOS[ts[0][0]].n;
    }
    return { nombre: p.name, s1, s2, g1, g2, ts, tipo, tipoResp: ty.a, desc: ty.a >= 8 && ts[0][1] >= 25 ? TIPOS[ts[0][0]].d : '' };
  });

  const c = afrontamiento(S), d = c.I - c.E;
  const estilo = c.a < 10 ? 'sd' : d > 15 ? 'int' : d < -15 ? 'ext' : 'eq';
  const estiloNombre = { sd: 'Sin datos', int: 'Internalizador/a', ext: 'Externalizador/a', eq: 'Cerca del equilibrio' }[estilo];
  const pos = c.a < 10 ? 50 : Math.max(3, Math.min(97, 50 + d / 2));

  const otros = personas(S).map((p) => {
    const s = puntaje(S, `e9|${p.id}|`, N_ITEMS.e9);
    return { nombre: p.name, s, g: puntajeGrupos(S, 'e9', E9, p.id),
      lectura: s.pct >= 75 ? 'Madurez alta: buena candidata para un vínculo recíproco'
        : s.pct >= 50 ? 'Madurez parcial: posible, con expectativas claras'
        : 'Madurez baja: ajusta lo que esperas de esta relación' };
  }).filter((o) => o.s.a);

  const completos = EJERCICIOS.filter((e) => avance(S, e.id) >= 1).length;
  return { padres, maxImm, maxChild, areaInfancia, c, estilo, estiloNombre, pos, otros, completos };
}

// Resumen numérico en texto, el que va dentro de <resultados> en el prompt.
export function resumen(S, R = resultados(S)) {
  const out = [], dims = (g) => g.map((x) => `${x.name} ${x.pct}%`).join(', ');
  R.padres.forEach((p) => {
    out.push(`${p.nombre}: inmadurez ${p.s1.a ? `${nivel(p.s1.pct)} (${p.s1.pct}%, ${p.s1.clear} rasgos claros)` : 's/d'}; impacto infancia ${p.s2.a ? `${nivel(p.s2.pct)} (${p.s2.pct}%)` : 's/d'}; tipo ${p.tipo}`);
    if (p.s1.a) out.push('  Dimensiones: ' + dims(p.g1));
    if (p.s2.a) out.push('  Infancia: ' + dims(p.g2));
  });
  out.push(`Afrontamiento: ${R.estiloNombre} (internalizador ${R.c.I}%, externalizador ${R.c.E}%)`);
  R.otros.forEach((o) => out.push(`Madurez de ${o.nombre}: ${o.s.pct}% — ${o.lectura}`));
  return out.join('\n').trim();
}

// Lectura personalizada: lista de párrafos en texto plano (la interfaz los escapa).
export function lectura(S, R = resultados(S)) {
  const L = [];
  if (R.padres.some((p) => p.s1.a)) {
    L.push(R.maxImm >= 35
      ? `Tus respuestas describen al menos una figura con inmadurez emocional ${nivelF(R.maxImm)}. No se trata de culpar a nadie, sino de dejar de leer como fallas tuyas cosas que venían de su límite.`
      : 'Tus respuestas no muestran un patrón fuerte de inmadurez emocional en tus figuras de crianza. Si aun así te sientes identificado/a con el tema, mira el ejercicio 2: a veces es más fácil reconocer lo que sentías que describir a la otra persona.');
  }
  if (R.maxChild >= 35) L.push(`Donde más se nota el impacto es en «${R.areaInfancia}». Es un buen punto de partida para entender tu rol-yo.`);
  if (R.c.a >= 10 && R.c.I - R.c.E > 15 && R.maxChild >= 35) L.push('Una infancia con carga y un estilo internalizador suelen ir juntos. Es el perfil al que el libro dedica más espacio: personas muy perceptivas y autosuficientes, que a menudo sienten soledad y la sensación de dar más de lo que reciben.');
  const f = texto(S, 'e4_10');
  if (f) L.push(`En tu fantasía curativa, son los demás quienes cambian («${f}»). Una pregunta para quedarte pensando: ¿cuánta de tu energía sigue puesta en esperar eso?`);
  if (avance(S, 'e6') > 0) L.push(S.sl.self < 40
    ? 'Dices vivir más desde tu rol que desde tu verdadero yo. Ese desbalance suele notarse primero como cansancio o falta de ganas.'
    : S.sl.self > 65
      ? 'Dices vivir sobre todo desde tu verdadero yo. Compáralo con lo que escribiste en el ejercicio 7: el rol suele reaparecer con personas concretas.'
      : 'Vives a medio camino entre tu rol y tu verdadero yo. Fíjate en qué situaciones concretas se activa el rol.');
  const bajos = R.otros.filter((o) => o.s.pct < 50);
  if (bajos.length) L.push(`${bajos.map((o) => o.nombre).join(', ')} ${bajos.length > 1 ? 'puntúan' : 'puntúa'} bajo en madurez emocional. Desde la mirada del libro, insistir en que cambie alguien que no quiere hacerlo repite la fantasía curativa. Ajustar expectativas y cuidar tu energía sí depende de ti.`);
  return L;
}

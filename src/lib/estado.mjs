// Estado del cuaderno. La clave y la forma son las del cuaderno original: no cambiarlas,
// o las personas que ya respondieron perderían sus respuestas.
export const KEY = 'gibson-cuaderno-v1';

export function nuevo() {
  return {
    parents: [{ id: 'p1', name: 'Mamá', on: true }, { id: 'p2', name: 'Papá', on: true }],
    r: {}, t: {}, people: [{ id: 'o1', name: '' }], pick: {},
    sl: { self: 50, ready: 50, relief: false }, cur: 'inicio', cp: 'p1', co: 'o1',
  };
}

const esObjeto = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const sonPersonas = (v) => Array.isArray(v) && v.length > 0 && v.every((p) => esObjeto(p) && p.id);

// Lee lo guardado; si algún campo está dañado usa el valor inicial solo para ese campo.
export function leer(texto) {
  const base = nuevo();
  let s = null;
  try { s = JSON.parse(texto || 'null'); } catch { /* dato dañado: se parte de cero */ }
  if (!esObjeto(s)) return base;
  const out = { ...base, ...s };
  for (const k of ['r', 't', 'pick']) if (!esObjeto(out[k])) out[k] = base[k];
  out.sl = esObjeto(s.sl) ? { ...base.sl, ...s.sl } : base.sl;
  for (const k of ['parents', 'people']) {
    out[k] = sonPersonas(out[k]) ? out[k].map((p) => ({ ...p, name: String(p.name ?? '') })) : base[k];
  }
  return out;
}

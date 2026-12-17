import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as D from '../src/lib/datos.mjs';
import { KEY, leer, nuevo } from '../src/lib/estado.mjs';
import { avance, lectura, nivelF, plano, resumen } from '../src/lib/calculo.mjs';
import { ETIQUETAS, prompt } from '../src/lib/prompt.mjs';

// Resultados producidos por el cuaderno original para 40 estados generados.
const casos = JSON.parse(fs.readFileSync(new URL('./golden.json', import.meta.url), 'utf8'));

test('los cálculos son idénticos a los del cuaderno original', () => {
  for (const [i, { S, esperado }] of casos.entries()) {
    assert.equal(resumen(S), esperado.resumen, `resumen del caso ${i}`);
    for (const e of D.EJERCICIOS) assert.equal(avance(S, e.id), esperado.avance[e.id], `avance ${e.id} del caso ${i}`);
  }
});

test('la clave y la cantidad de afirmaciones no cambian', () => {
  assert.equal(KEY, 'gibson-cuaderno-v1');
  assert.deepEqual([plano(D.E1).length, plano(D.E2).length, D.E3.length, D.E5.length, plano(D.E9).length, plano(D.E10).length], [15, 15, 20, 24, 17, 18]);
  assert.equal(D.E3.map((x) => x[0]).join(''), 'emoimppasrec'.repeat(5));
  assert.equal(D.E5.map((x) => x[0]).join(''), 'EI'.repeat(12));
});

test('datos guardados válidos se leen sin perder nada', () => {
  for (const { S } of casos) assert.deepEqual(leer(JSON.stringify(S)), S);
});

test('datos dañados no rompen el cuaderno y conservan lo sano', () => {
  for (const malo of [null, '', '{', '[]', '"x"', '5', 'null']) assert.deepEqual(leer(malo), nuevo());
  const s = leer(JSON.stringify({ r: { 'e5|0': '2' }, parents: [], people: 'x', t: null, sl: 7, pick: [] }));
  assert.equal(s.r['e5|0'], '2');
  assert.deepEqual({ ...s, r: {} }, nuevo());
  assert.doesNotThrow(() => prompt(leer('{"parents":[{"id":"p1","name":null,"on":true}],"t":{"e4_10":5}}')));
});

test('el prompt incluye lo escrito, los hábitos y los pendientes', () => {
  const S = nuevo();
  S.t.e4_10 = 'que me "vean"\n<b>siempre</b>'; S.pick = { h0: true, h3: true, h7: true }; S.sl.ther = true; S.sl.tone = 'calido';
  const p = prompt(S);
  assert.ok(p.includes(`- ${ETIQUETAS.e4_10}: que me "vean"\n<b>siempre</b>`));
  assert.ok(p.includes('- ' + plano(D.E10)[3]) && p.includes('Si elegí demasiados hábitos') && p.includes('Estoy en terapia') && p.includes('cálido, paciente'));
  assert.ok(p.includes('Fantasía y rol (a medias)') && p.includes('Afrontamiento (sin hacer)'));
  assert.ok(!/undefined|NaN/.test(p));
});

test('la lectura nunca falla ni queda con huecos', () => {
  assert.deepEqual(lectura(nuevo()), []);
  for (const { S } of casos) assert.ok(lectura(S).every((l) => l && !/undefined|NaN/.test(l)));
});

test('los niveles concuerdan con «inmadurez»', () => {
  assert.deepEqual([0, 20, 50, 70, 90].map(nivelF), ['baja', 'leve', 'moderada', 'alta', 'muy alta']);
});

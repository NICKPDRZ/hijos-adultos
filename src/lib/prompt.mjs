import { E4_FANTASIA, E4_ROL, EJERCICIOS } from './datos.mjs';
import { avance, habitos, resumen, texto } from './calculo.mjs';

export const ETIQUETAS = {
  ...Object.fromEntries([...E4_FANTASIA, ...E4_ROL].map((q, i) => ['e4_' + i, q])),
  e4_10: 'Síntesis de mi fantasía curativa', e4_11: 'Síntesis de mi rol-yo',
  e4_12: 'Cómo me ha ido intentando que otros cambien / actuando ese rol',
  e6_a: 'Mi verdadero yo (de niño/a)', e6_b: 'Mi rol-yo actual', e6_c: 'Al comparar ambas listas',
  e7_a: 'Persona que me hace sentir pequeño/a: cómo es', e7_b: 'El papel que juego con esa persona',
  e7_c: 'La fantasía que me empuja a buscar su aprobación', e7_d: 'Cuánto tiempo llevo deseando que cambie',
  e8_a: 'En quién pensaba cuando me sentí peor', e8_b: 'No me gusta cuando esa persona…',
  e8_c: 'Me da miedo cuando esa persona…', e8_d: 'Lo que de verdad siento',
};

export function prompt(S) {
  const tono = S.sl.tone || 'directo';
  const inc = EJERCICIOS.filter((x) => avance(S, x.id) < 1).map((x) => x.t + (avance(S, x.id) > 0 ? ' (a medias)' : ' (sin hacer)'));
  const libres = Object.keys(ETIQUETAS).filter((k) => texto(S, k)).map((k) => `- ${ETIQUETAS[k]}: ${texto(S, k)}`);
  const picks = habitos(S).map((q) => '- ' + q);
  return `Quiero que me ayudes a entender mis resultados de un cuaderno de autoconocimiento inspirado en el libro "Hijos adultos de padres emocionalmente inmaduros" de Lindsay C. Gibson. Actúa como un acompañante reflexivo que conoce bien el marco del libro (inmadurez emocional, los cuatro tipos de padres, internalizadores y externalizadores, fantasía curativa, rol-yo, verdadero yo, enfoque de conciencia de la madurez). No eres mi terapeuta ni haces diagnósticos.

Cómo leer los datos: respondí cada afirmación con No / A veces / Sí, claro. Los porcentajes indican la intensidad promedio (0% = nada, 100% = patrón claro en todo). "Rasgos claros" = afirmaciones marcadas como "Sí, claro".

<resultados>
${resumen(S) || '(Aún no hay resultados cuantitativos)'}
</resultados>
${libres.length ? `
<mis_respuestas_escritas>
${libres.join('\n')}
</mis_respuestas_escritas>
` : ''}${picks.length ? `
<habitos_que_elegi_practicar>
${picks.join('\n')}
</habitos_que_elegi_practicar>
` : ''}${inc.length ? `
Ejercicios incompletos: ${inc.join(', ')}.
` : ''}
Lo que te pido:
1. Una lectura de dónde estoy parado, usando los conceptos del libro y citando datos concretos de mis resultados.
2. Las contradicciones o puntos ciegos entre lo que respondí (por ejemplo, entre mi fantasía curativa, mi rol-yo y lo que hago). Sé honesto/a: no me des la razón solo por dármela.
3. Qué me aportaría completar los ejercicios pendientes, si hay alguno.
4. Una o dos prácticas concretas para las próximas dos semanas, no más.${picks.length > 2 ? ' Si elegí demasiados hábitos, ayúdame a quedarme con los más importantes.' : ''}
5. Termina con dos o tres preguntas para seguir explorando y espera mi respuesta antes de seguir.${S.sl.ther ? '\n6. Estoy en terapia: sugiéreme qué temas o hallazgos llevar a mi próxima sesión.' : ''}

Tono: ${tono === 'directo' ? 'directo, claro y desafiante, como un colega inteligente que no deja pasar inconsistencias, pero con respeto.' : 'cálido, paciente y validante, sin dejar de ser honesto.'} Responde en español.
Cuidados: el objetivo es comprender, no culpar ni demonizar a mis padres. No inventes cosas que no dije. Si algo de lo que escribo sugiere angustia intensa o riesgo para mí o para otros, prioriza mi seguridad y anímame a buscar ayuda profesional o los servicios de emergencia de mi país.`;
}

import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const base = {
  titulo: z.string().max(60),        // <title>
  descripcion: z.string().max(155),  // meta description
  h1: z.string(),
  lead: z.string(),
  publicado: z.coerce.date().default(new Date('2026-12-16')),
  actualizado: z.coerce.date(),
};

export const collections = {
  articulos: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/articulos' }),
    schema: z.object({ ...base, corto: z.string(), resumen: z.string(), orden: z.number(), breve: z.array(z.string()), ejercicios: z.array(z.string()) }),
  }),
  ejercicios: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/ejercicios' }),
    schema: z.object({ ...base, ej: z.string(), responde: z.string(), concepto: z.string() }),
  }),
};

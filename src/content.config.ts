import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { CATEGORIAS } from './site';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    titulo: z.string(),
    resumo: z.string(),
    data: z.coerce.date(),
    categoria: z.enum(CATEGORIAS),
    tags: z.array(z.string()).default([]),
    // Rascunhos aparecem só no seu computador, nunca no site publicado.
    rascunho: z.boolean().default(false),
    // Só para leituras.
    autor: z.string().optional(),
    nota: z.number().min(0).max(5).optional(),
  }),
});

export const collections = { posts };

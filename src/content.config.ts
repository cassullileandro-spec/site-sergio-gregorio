// Blog: artigos aprovados pelo Sérgio, copiados de material/2026-12-21-conteudo-30-dias/agendamento/site/
// sem o bloco "NOTAS (não publicar)". O texto não é reescrito aqui.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '*.md' }),
  schema: z.object({
    dia: z.number(),
    titulo: z.string(),
    slug: z.string(),
    meta: z.string(),
    palavraChave: z.string(),
    data: z.coerce.date(),
  }),
});

export const collections = { blog };

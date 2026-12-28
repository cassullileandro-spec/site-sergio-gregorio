// Publicação por data: o artigo só entra no build (página, lista, sitemap, llms.txt) a partir do dia dele,
// no horário de Fortaleza. O site é estático: scripts/build-por-data.mjs gera uma versão para cada data futura.
// BLOG_HOJE=2027-01-26 npm run build mostra tudo até essa data (só para conferir no computador).
import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

export const dataIso = (p: Post) => p.data.data.toISOString().slice(0, 10);
export const dataExtenso = (p: Post) =>
  new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(p.data.data);

const hoje = () => process.env.BLOG_HOJE ?? new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Fortaleza' });

export async function postsPublicados(): Promise<Post[]> {
  const limite = hoje();
  const todos = await getCollection('blog');
  return todos.filter((p) => dataIso(p) <= limite).sort((a, b) => b.data.data.getTime() - a.data.data.getTime());
}

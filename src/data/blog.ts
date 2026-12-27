// Publicação por data: o artigo só entra no build (página, lista, sitemap, llms.txt) a partir do dia dele,
// no horário de Fortaleza. Site estático: precisa de um build por dia para o artigo do dia aparecer.
// Quem dispara esse build é .github/workflows/blog-diario.yml (scripts/publicar-blog.sh).
// BLOG_HOJE=2027-02-02 npm run build mostra tudo até essa data (só para conferir localmente).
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

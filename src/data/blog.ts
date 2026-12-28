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

// Páginas do site que tratam do tema de cada artigo (chave = campo "dia"). A primeira é a principal.
const PAGINAS = {
  ansiedade: { href: '/areas-de-atuacao/ansiedade/', rotulo: 'Psicólogo para ansiedade em Fortaleza' },
  depressao: { href: '/areas-de-atuacao/depressao/', rotulo: 'Psicólogo para depressão em Fortaleza' },
  regulacao: { href: '/areas-de-atuacao/regulacao-emocional/', rotulo: 'Acompanhamento em regulação emocional' },
  relacoes: { href: '/areas-de-atuacao/relacionamentos/', rotulo: 'Acompanhamento em questões de relacionamento' },
  autoconhecimento: { href: '/areas-de-atuacao/autoconhecimento/', rotulo: 'Autoconhecimento e conflitos pessoais' },
  tdah: { href: '/servicos/tdah/', rotulo: 'Rastreio e avaliação de TDAH em Fortaleza' },
  tea: { href: '/servicos/tea/', rotulo: 'Rastreio e avaliação de autismo (TEA) em Fortaleza' },
  neuro: { href: '/servicos/neuropsicologia/', rotulo: 'Neuropsicólogo em Fortaleza: como funciona o rastreio' },
  adultos: { href: '/servicos/psicoterapia-adultos/', rotulo: 'Psicoterapia para adultos' },
  adolescentes: { href: '/servicos/psicoterapia-adolescentes/', rotulo: 'Psicoterapia para adolescentes' },
  infantil: { href: '/servicos/psicoterapia-infantil/', rotulo: 'Psicoterapia infantil' },
};
const POR_DIA: Record<number, (keyof typeof PAGINAS)[]> = {
  1: ['depressao'], 2: ['ansiedade'], 3: ['tdah', 'neuro'], 4: ['depressao'], 5: ['tea', 'neuro'],
  6: ['autoconhecimento'], 7: ['adultos', 'ansiedade'], 8: ['relacoes', 'depressao'], 9: ['relacoes'], 10: ['tdah', 'ansiedade'],
  11: ['autoconhecimento'], 12: ['autoconhecimento'], 13: ['ansiedade'], 14: ['relacoes'], 15: ['relacoes'],
  16: ['relacoes', 'autoconhecimento'], 17: ['autoconhecimento', 'ansiedade'], 18: ['regulacao'], 19: ['autoconhecimento'], 20: ['regulacao', 'ansiedade'],
  21: ['regulacao'], 22: ['adultos', 'infantil'], 23: ['regulacao'], 24: ['ansiedade'], 25: ['ansiedade', 'autoconhecimento'],
  26: ['adultos', 'ansiedade'], 27: ['tdah', 'ansiedade'], 28: ['adolescentes', 'infantil'], 29: ['tdah'], 30: ['neuro'],
};
export const paginasDoPost = (p: Post) => (POR_DIA[p.data.dia] ?? []).map((k) => PAGINAS[k]);

// llms.txt: resumo em texto puro para IAs, gerado dos mesmos dados do site.
import type { APIRoute } from 'astro';
import { pro, areas, servicos, abordagens } from '../data/site';
import { postsPublicados } from '../data/blog';

export const GET: APIRoute = async ({ site }) => {
  const posts = await postsPublicados();
  const u = (p: string) => new URL(p, site).href;
  const linhas = [
    `# ${pro.nome} · Psicólogo clínico e neuropsicólogo · ${pro.crp}`,
    '',
    `> Psicoterapia para crianças (a partir de 5 anos), adolescentes e adultos, presencial na Aldeota, em Fortaleza (CE), e online. Abordagens: ${abordagens.map((a) => a.nome).join(', ')}, escolhidas conforme a necessidade de cada pessoa. Atendimento particular, sem convênio.`,
    '',
    `- Endereço: ${pro.endereco}`,
    `- Horários: ${pro.horarios}`,
    `- Agendamento: WhatsApp ${pro.whatsappExibicao} (https://wa.me/${pro.whatsappNumero})`,
    `- E-mail: ${pro.email}`,
    '- Rastreio e avaliação de TDAH e de TEA, com escuta clínica e instrumentos simples. Acompanhamento com psicoterapia só para TDAH (não faz acompanhamento contínuo de TEA). Não oferece avaliação neuropsicológica abrangente.',
    '',
    '## Páginas principais',
    `- [Início](${u('/')})`,
    `- [Sobre o Sérgio](${u('/sobre/')}): formação e trajetória`,
    `- [Como funciona a consulta](${u('/consulta/')})`,
    `- [Contato e localização](${u('/contato/')})`,
    '',
    '## Serviços',
    ...servicos.map((s) => `- [${s.nome}](${u(`/servicos/${s.slug}/`)}): ${s.curto}`),
    '',
    '## Áreas de atuação',
    ...areas.map((a) => `- [${a.nome}](${u(`/areas-de-atuacao/${a.slug}/`)})`),
    '',
    ...(posts.length ? ['## Blog', ...posts.map((p) => `- [${p.data.titulo}](${u(`/blog/${p.data.slug}/`)}): ${p.data.meta}`), ''] : []),
    '## Perfis oficiais',
    `- Google: ${pro.mapsUrl}`,
    '- Doctoralia: https://www.doctoralia.com.br/perfil/sergio-gregorio',
    `- Instagram: ${pro.instagram}`,
    `- LinkedIn: ${pro.linkedin}`,
    '- Facebook: https://www.facebook.com/sergiogregoriopsi',
    '',
  ];
  return new Response(linhas.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

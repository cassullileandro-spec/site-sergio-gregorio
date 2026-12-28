# Site · Sérgio Gregório

O site novo do Sérgio, feito em Astro e estático.
O CSS está em `src/styles/ref.css` (com ajustes em `src/styles/mobile.css`) e os scripts do menu, dos contadores, do carrossel, do botão flutuante e do mapa estão em `src/scripts/site.js`. Os seletores do CSS usam atributos `data-astro-cid-*`: para mexer numa seção, mantenha as classes e os atributos.

- Rodar: `npm run dev` (ou, na pasta do projeto, a configuração `site-sergio` em `.claude/launch.json`, porta 4329)
- Gerar: `npm run build`, que cria a pasta `dist/`, pronta para Vercel, Netlify ou qualquer hospedagem estática
- Conteúdo: tudo em `src/data/site.ts`

## Pendências

Ficam no controle interno do projeto, fora deste repositório.

## Blog

Cada artigo em `src/content/blog/` abre sozinho na data dele (00:00 de Fortaleza), sem depender de um build por dia:
`npm run build` já gera o site de cada data futura em `dist/_dias/`, e o `Caddyfile` escolhe pela hora do servidor.

- Artigo novo ou data trocada: rode `node scripts/build-por-data.mjs --caddyfile` antes do commit.
- `.github/workflows/blog-diario.yml` confere todo dia se o artigo do dia abriu e só envia o site de novo se não abriu.
- A StayCloud reaproveita arquivos do envio anterior e compara só o tamanho: uma edição que não muda o tamanho do arquivo não vai para o ar. Mude também o tamanho (um espaço ou comentário serve).
- Ela também ignora o que chega durante outro deploy. A última linha de `https://www.psicologosergiogregorio.com.br/publicacao.txt` mostra o último envio da tarefa que entrou no ar.

## Regras de conteúdo (CFP)

- **Depoimentos:** nenhum. O CFP proíbe depoimento de paciente em propaganda.
- **Números de satisfação:** nenhum. A faixa de números usa só fatos (anos de trabalho, públicos atendidos, formatos de atendimento).
- **Bloco de urgência:** mostra o CVV 188 e o SAMU 192.
- **Agendamento:** pelo WhatsApp.

## Publicar no GitHub Pages

Endereço: https://cassullileandro-spec.github.io/site-sergio-gregorio/ (publicado a partir da branch `gh-pages`).
Para atualizar, rode `npm run build:pages` e envie a pasta `dist/` para a branch `gh-pages`:

    cd dist && git init -q -b gh-pages && git add -A && git commit -qm deploy && git push -f https://github.com/cassullileandro-spec/site-sergio-gregorio.git gh-pages && rm -rf .git

Quando houver domínio próprio, use `npm run build` (sem subpasta) e remova o `scripts/base-path.mjs`.

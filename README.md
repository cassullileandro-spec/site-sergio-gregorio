# Site · Sérgio Gregório

O site novo do Sérgio, feito em Astro e estático.
O CSS está em `src/styles/ref.css` (com ajustes em `src/styles/mobile.css`) e os scripts do menu, dos contadores, do carrossel, do botão flutuante e do mapa estão em `src/scripts/site.js`. Os seletores do CSS usam atributos `data-astro-cid-*`: para mexer numa seção, mantenha as classes e os atributos.

- Rodar: `npm run dev` (ou, na pasta do projeto, a configuração `site-sergio` em `.claude/launch.json`, porta 4329)
- Gerar: `npm run build`, que cria a pasta `dist/`, pronta para Vercel, Netlify ou qualquer hospedagem estática
- Conteúdo: tudo em `src/data/site.ts`

## Pendências

Ficam no controle interno do projeto, fora deste repositório.

## Regras de conteúdo (CFP)

- **Depoimentos:** nenhum. O CFP proíbe depoimento de paciente em propaganda.
- **Números de satisfação:** nenhum. A faixa de números usa só fatos (anos de trabalho, públicos atendidos, formatos de atendimento).
- **Bloco de urgência:** mostra o CVV 188 e o SAMU 192.
- **Agendamento:** pelo WhatsApp.
- **Blog:** ainda não existe; fica para quando houver artigos de verdade.

## Publicar no GitHub Pages

Endereço: https://cassullileandro-spec.github.io/site-sergio-gregorio/ (publicado a partir da branch `gh-pages`).
Para atualizar, rode `npm run build:pages` e envie a pasta `dist/` para a branch `gh-pages`:

    cd dist && git init -q -b gh-pages && git add -A && git commit -qm deploy && git push -f https://github.com/cassullileandro-spec/site-sergio-gregorio.git gh-pages && rm -rf .git

Quando houver domínio próprio, use `npm run build` (sem subpasta) e remova o `scripts/base-path.mjs`.

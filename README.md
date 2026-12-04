# Site · Sérgio Gregório

O site novo do Sérgio, feito em Astro e estático.
Copia a UI/UX do drmarcelopedrocardio.com.br: o CSS está em `src/styles/ref.css` (recolorido para #004E64 e #25A18E) e os scripts do menu, dos contadores, do carrossel, do botão flutuante e do mapa estão em `src/scripts/site.js`. Os seletores do CSS usam atributos `data-astro-cid-*`, então a marcação de cada seção repete esses atributos da referência. Para mexer numa seção, mantenha as classes e os atributos.

- Rodar: `npm run dev` (ou, na pasta do projeto, a configuração `site-sergio` em `.claude/launch.json`, porta 4329)
- Gerar: `npm run build`, que cria a pasta `dist/`, pronta para Vercel, Netlify ou qualquer hospedagem estática
- Conteúdo: tudo em `src/data/site.ts`

## Pendências (todas dependem do Sérgio)

- Fotos: hoje o topo usa `public/img/hero.webp` (cabeça de vidro gerada por IA) e o bloco "sobre" usa `cerebro.webp`. Quando chegarem as fotos reais, trocar pelo retrato dele (topo da home, cartão do FAQ) e pensar na galeria do consultório, que ficou de fora.
- Logotipo: `src/components/Logo.astro` é uma marca provisória em texto.
- Link da videochamada do atendimento online "enviado pelo WhatsApp" (texto da página Consulta): confirmar.
- Horários, convênios e valores (`horarios` e o `faqGeral` em `site.ts`).
- Instituição da graduação em Psicologia, e o nome do curso de DBT.
- Se "especialista em Neuropsicologia" pode ser usado (precisa de título registrado no CRP).
- Sala e CEP do endereço.
- Publicar e apontar o domínio psicologosergiogregorio.com.br (Fase 2).

## Diferenças em relação ao site de referência (CFP)

- **Depoimentos:** a referência tem, este não. O CFP proíbe depoimento de paciente em propaganda.
- **Números de satisfação:** saíram. A faixa de números usa só fatos (anos de trabalho, públicos atendidos, formatos de atendimento).
- **Bloco de urgência:** em vez do SAMU sozinho, mostra o CVV 188 e o SAMU 192.
- **Agendamento:** pelo WhatsApp, em vez do widget do Doctoralia.
- **Blog:** ainda não existe; fica para quando houver artigos de verdade.

## Publicar no GitHub Pages

Endereço: https://cassullileandro-spec.github.io/site-sergio-gregorio/ (publicado a partir da branch `gh-pages`).
Para atualizar, rode `npm run build:pages` e envie a pasta `dist/` para a branch `gh-pages`:

    cd dist && git init -q -b gh-pages && git add -A && git commit -qm deploy && git push -f https://github.com/cassullileandro-spec/site-sergio-gregorio.git gh-pages && rm -rf .git

Quando houver domínio próprio, use `npm run build` (sem subpasta) e remova o `scripts/base-path.mjs`.

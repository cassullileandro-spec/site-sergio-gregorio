// Conteúdo do site. Fonte: briefing do Sérgio de 03/12/2026 (conversa-inicio/2026-12-03-briefing-do-sergio.md).
// Regras CFP: texto informativo, sem promessa de resultado, sem depoimento de paciente.

export const pro = {
  nome: 'Sérgio da Silva Gregório',
  nomeCurto: 'Sérgio Gregório',
  titulo: 'Psicólogo Clínico | Neuropsicólogo',
  crp: 'CRP 11/15165',
  linha: 'Psicologia, Neuropsicologia e Desenvolvimento Humano',
  frase: 'Compreender o ser humano é reconhecer que cada história importa.',
  cidade: 'Fortaleza',
  bairro: 'Aldeota',
  endereco: 'Av. Santos Dumont, 1267, sala 807 (entrada pela Rua Isac Meyer, 40) · Aldeota · Fortaleza-CE',
  // Perfil do Sérgio no Google (com as avaliações), não só o prédio.
  mapsUrl: 'https://www.google.com/maps?cid=2404614694525486096',
  whatsappNumero: '5585998146550',
  whatsappExibicao: '(85) 99814-6550',
  email: 'sergiogregoriopsi@gmail.com',
  instagram: 'https://www.instagram.com/psicologosergiogregorio/',
  instagramUser: '@psicologosergiogregorio',
  linkedin: 'https://www.linkedin.com/in/sergiogregoriopsi/',
  horarios: 'Segunda a sexta, das 8h às 20h, presencial na Aldeota e online.',
  site: 'https://www.psicologosergiogregorio.com.br',
};

export const whatsapp = (texto = 'Olá, Sérgio! Vim pelo site e gostaria de saber os horários disponíveis para atendimento.') =>
  `https://wa.me/${pro.whatsappNumero}?text=${encodeURIComponent(texto)}`;

export const marquee = [
  'Psicoterapia para crianças, adolescentes e adultos',
  'Ansiedade e depressão',
  'Regulação emocional e DBT',
  'Terapia Cognitivo-Comportamental',
  'Escuta qualificada',
  'Atendimento presencial e online',
];

export const pilares = [
  { titulo: 'Escuta qualificada', texto: 'Cada atendimento começa pela sua história, seus contextos e suas relações.' },
  { titulo: 'Base científica', texto: 'Psicologia clínica e neuropsicologia como fundamento do cuidado.' },
  { titulo: 'Olhar humano', texto: 'Formação em Filosofia e Ciências da Religião ampliando a compreensão da experiência humana.' },
  { titulo: 'Cuidado singular', texto: 'Abordagem e recursos escolhidos conforme a necessidade de cada pessoa.' },
];

export const numeros = [
  { valor: '+10 anos', rotulo: 'dedicados ao desenvolvimento humano' },
  { valor: '3 públicos', rotulo: 'crianças, adolescentes e adultos' },
  { valor: '2 formatos', rotulo: 'presencial na Aldeota e online' },
];

export const processo = [
  { titulo: 'Primeiro contato', texto: 'Você chama no WhatsApp, tira dúvidas sobre o atendimento e escolhe um horário.' },
  { titulo: 'Acolhimento', texto: 'No primeiro encontro, a conversa é sobre o que trouxe você até aqui, sua história e o que espera do acompanhamento.' },
  { titulo: 'Compreensão da demanda', texto: 'Com o tempo, construímos juntos um entendimento do que está acontecendo e de quais recursos fazem sentido.' },
  { titulo: 'Acompanhamento', texto: 'As sessões seguem num ritmo combinado, com espaço para rever caminhos sempre que for preciso.' },
];

export type Abordagem = { slug: string; nome: string; sigla?: string; resumo: string };
export const abordagens: Abordagem[] = [
  {
    slug: 'orientacao-analitica',
    nome: 'Psicoterapia de orientação analítica',
    resumo: 'Busca compreender os processos psíquicos, os conflitos internos, a história pessoal e os aspectos subjetivos envolvidos na experiência de cada pessoa.',
  },
  {
    slug: 'tcc',
    nome: 'Terapia Cognitivo-Comportamental',
    sigla: 'TCC',
    resumo: 'Trabalha a relação entre pensamentos, emoções e comportamentos, ajudando a identificar padrões e a desenvolver estratégias de enfrentamento.',
  },
  {
    slug: 'dbt',
    nome: 'Terapia Comportamental Dialética',
    sigla: 'DBT',
    resumo: 'Trabalha habilidades de regulação emocional, tolerância ao mal-estar, atenção plena e efetividade nas relações.',
  },
];

export type Faq = { p: string; r: string };

// Texto corrido de uma página: título e parágrafos.
export type Bloco = { titulo: string; paragrafos: string[] };

export type Area = {
  slug: string;
  nome: string;
  curto: string;
  resumo: string;
  objetivo: string;
  sinaisTitulo: string;
  sinais: { titulo: string; texto: string }[];
  abordagens: string[];
  faq: Faq[];
  relacionadas: string[];
  // Como o paciente procura no Google: vai no título da aba e no H1. Sem ele, fica "{nome} em Fortaleza".
  busca?: string;
  blocos?: Bloco[];
};

// Áreas de atuação = demandas clínicas que o Sérgio listou.
export const areas: Area[] = [
  {
    slug: 'ansiedade',
    nome: 'Ansiedade',
    busca: 'Psicólogo para ansiedade em Fortaleza',
    blocos: [
      { titulo: 'O que é a ansiedade e quando ela merece cuidado', paragrafos: [
        'A ansiedade é uma reação natural do corpo diante do que parece ameaça: uma prova, uma conversa difícil, uma conta que vai vencer. Ela prepara você para agir e costuma diminuir quando a situação passa.',
        'O cuidado faz sentido quando o alerta não desliga. A preocupação ocupa o dia, o sono fica leve, o corpo vive tenso e a pessoa começa a evitar lugares, conversas ou decisões para não sentir de novo o desconforto. Nesse ponto, a ansiedade deixa de proteger e passa a limitar a vida.',
      ] },
      { titulo: 'Crise de ansiedade: o que costuma acontecer', paragrafos: [
        'Na crise, o medo ou o desconforto cresce em pouco tempo. Coração acelerado, falta de ar, tremor, suor e sensação de que algo grave vai acontecer são relatos comuns. É uma experiência assustadora, e muita gente procura primeiro um pronto-atendimento.',
        'Sintomas físicos novos ou intensos, como dor no peito, precisam de avaliação médica, porque podem ter outras causas. Com essa parte esclarecida, a psicoterapia ajuda a entender o que vem antes da crise, o que acontece durante e o que mantém o medo de ela voltar.',
      ] },
      { titulo: 'Como a ansiedade é trabalhada na psicoterapia', paragrafos: [
        'O trabalho começa pela escuta: quando a ansiedade apareceu, em que situações ela aumenta, o que você já tentou e o que ela tirou da sua rotina. A partir daí, a abordagem é escolhida conforme a sua necessidade.',
        'A Terapia Cognitivo-Comportamental olha para a relação entre pensamentos, emoções e comportamentos. A DBT traz habilidades de regulação emocional e de tolerância ao mal-estar. A psicoterapia de orientação analítica busca compreender os conflitos e a história por trás do sintoma. O ritmo é combinado com você, e nenhum caminho é igual para todas as pessoas.',
      ] },
    ],
    curto: 'Preocupação constante, tensão e crises de ansiedade.',
    resumo: 'Acompanhamento psicológico para quem convive com preocupação excessiva, tensão, crises de ansiedade ou medo que atrapalha a rotina.',
    objetivo: 'Entender como a ansiedade aparece na sua vida, o que a mantém e quais caminhos ajudam você a lidar melhor com ela.',
    sinaisTitulo: 'Quando a ansiedade passa a pesar no dia a dia',
    sinais: [
      { titulo: 'Preocupação que não desliga', texto: 'Pensamentos repetitivos sobre o futuro, difíceis de interromper.' },
      { titulo: 'Sintomas no corpo', texto: 'Aperto no peito, coração acelerado, falta de ar ou tensão muscular.' },
      { titulo: 'Crises de ansiedade', texto: 'Episódios intensos de medo ou desconforto que surgem de repente.' },
      { titulo: 'Evitação', texto: 'Deixar de ir a lugares ou fazer coisas por medo de passar mal.' },
      { titulo: 'Sono e concentração', texto: 'Dificuldade para dormir, cansaço e foco prejudicado.' },
      { titulo: 'Irritabilidade', texto: 'Impaciência e sensação de estar sempre no limite.' },
    ],
    abordagens: ['tcc', 'dbt', 'orientacao-analitica'],
    faq: [
      { p: 'Ansiedade é sempre um transtorno?', r: 'Não. A ansiedade é uma reação natural. Ela merece atenção quando fica intensa, frequente ou passa a limitar a rotina, o trabalho ou as relações.' },
      { p: 'Preciso de diagnóstico para começar a terapia?', r: 'Não. Você pode procurar atendimento a partir do que está sentindo. A compreensão do quadro é construída ao longo do acompanhamento.' },
      { p: 'A psicoterapia substitui o acompanhamento psiquiátrico?', r: 'Não. São cuidados diferentes que podem caminhar juntos. Quando há indicação, a avaliação médica é recomendada.' },
    ],
    relacionadas: ['depressao', 'toc', 'regulacao-emocional'],
  },
  {
    slug: 'depressao',
    nome: 'Depressão',
    busca: 'Psicólogo para depressão em Fortaleza',
    curto: 'Tristeza persistente, desânimo e perda de interesse.',
    resumo: 'Acompanhamento psicológico para quem vive tristeza persistente, desânimo, perda de interesse ou sensação de vazio.',
    objetivo: 'Oferecer um espaço de escuta para compreender o sofrimento, sua história e os fatores que contribuem para ele, construindo caminhos de cuidado.',
    sinaisTitulo: 'Sinais que merecem atenção',
    sinais: [
      { titulo: 'Tristeza persistente', texto: 'Um peso que dura semanas e não passa com o descanso.' },
      { titulo: 'Perda de interesse', texto: 'Atividades que antes davam prazer deixam de fazer sentido.' },
      { titulo: 'Cansaço', texto: 'Falta de energia mesmo para tarefas simples.' },
      { titulo: 'Alterações no sono e no apetite', texto: 'Dormir ou comer muito mais, ou muito menos, que o habitual.' },
      { titulo: 'Culpa e autocrítica', texto: 'Sensação de inutilidade ou de ser um peso para os outros.' },
      { titulo: 'Isolamento', texto: 'Afastamento de amigos, família e compromissos.' },
    ],
    abordagens: ['orientacao-analitica', 'tcc'],
    faq: [
      { p: 'Tristeza e depressão são a mesma coisa?', r: 'Não. A tristeza faz parte da vida. A depressão envolve um conjunto de sinais que persistem e afetam o funcionamento do dia a dia.' },
      { p: 'Quem toma medicação também faz psicoterapia?', r: 'Pode e muitas vezes é indicado. Psicoterapia e acompanhamento psiquiátrico são cuidados que se complementam.' },
      { p: 'E se eu tiver pensamentos de morte?', r: 'Procure ajuda imediata: CVV pelo 188 (24 horas, gratuito), SAMU 192 ou o pronto-atendimento mais próximo. Você não precisa passar por isso sozinho.' },
    ],
    relacionadas: ['ansiedade', 'bipolaridade', 'autoconhecimento'],
  },
  {
    slug: 'bipolaridade',
    nome: 'Transtorno bipolar',
    curto: 'Oscilações de humor que afetam a vida e as relações.',
    resumo: 'Acompanhamento psicológico para pessoas com transtorno afetivo bipolar e para quem vive oscilações importantes de humor.',
    objetivo: 'Apoiar a compreensão das variações de humor, o reconhecimento de sinais e a organização da rotina, em conjunto com o acompanhamento psiquiátrico.',
    sinaisTitulo: 'O que costuma trazer pessoas ao consultório',
    sinais: [
      { titulo: 'Oscilações de humor', texto: 'Períodos de muita energia alternados com fases de desânimo.' },
      { titulo: 'Impulsividade', texto: 'Decisões tomadas no calor do momento, com consequências depois.' },
      { titulo: 'Sono irregular', texto: 'Fases de dormir pouco sem sentir cansaço.' },
      { titulo: 'Relações afetadas', texto: 'Conflitos com família, trabalho ou parceiros ligados às mudanças de humor.' },
      { titulo: 'Diagnóstico recente', texto: 'Necessidade de entender o diagnóstico e o que muda na vida.' },
      { titulo: 'Família', texto: 'Familiares que buscam orientação sobre como apoiar.' },
    ],
    abordagens: ['dbt', 'tcc', 'orientacao-analitica'],
    faq: [
      { p: 'A psicoterapia substitui a medicação?', r: 'Não. No transtorno bipolar, o acompanhamento psiquiátrico é fundamental. A psicoterapia caminha junto, como parte do cuidado.' },
      { p: 'Familiares podem participar?', r: 'Quando faz sentido para o acompanhamento e com o consentimento do paciente, a participação da família pode ser combinada.' },
      { p: 'Atende quem ainda não tem diagnóstico?', r: 'Sim. A conversa começa pelo que você está vivendo. Quando necessário, é indicada a avaliação psiquiátrica.' },
    ],
    relacionadas: ['depressao', 'regulacao-emocional', 'borderline'],
  },
  {
    slug: 'borderline',
    nome: 'Transtorno de personalidade borderline',
    curto: 'Emoções intensas, instabilidade nas relações e impulsividade.',
    resumo: 'Acompanhamento psicológico para pessoas com transtorno de personalidade borderline ou que vivem emoções muito intensas e relações instáveis.',
    objetivo: 'Desenvolver habilidades de regulação emocional, tolerância ao mal-estar e efetividade nas relações, com base, quando indicado, na DBT.',
    sinaisTitulo: 'Quando as emoções parecem grandes demais',
    sinais: [
      { titulo: 'Emoções intensas', texto: 'Reações emocionais fortes e difíceis de acalmar.' },
      { titulo: 'Medo de abandono', texto: 'Angústia diante da possibilidade de ser deixado.' },
      { titulo: 'Relações instáveis', texto: 'Alternância entre idealizar e se decepcionar com pessoas próximas.' },
      { titulo: 'Impulsividade', texto: 'Ações no impulso que trazem arrependimento depois.' },
      { titulo: 'Sensação de vazio', texto: 'Um vazio interno que acompanha por muito tempo.' },
      { titulo: 'Identidade', texto: 'Dúvidas frequentes sobre quem se é e o que se quer.' },
    ],
    abordagens: ['dbt', 'orientacao-analitica'],
    faq: [
      { p: 'O que é DBT?', r: 'A Terapia Comportamental Dialética é uma abordagem que trabalha habilidades de regulação emocional, tolerância ao mal-estar, atenção plena e efetividade interpessoal.' },
      { p: 'Preciso ter o diagnóstico para procurar atendimento?', r: 'Não. Você pode procurar atendimento a partir do que vive. A compreensão do quadro é construída com cuidado.' },
      { p: 'E em momentos de crise?', r: 'Em situação de risco, procure ajuda imediata: CVV 188, SAMU 192 ou o pronto-atendimento mais próximo.' },
    ],
    relacionadas: ['regulacao-emocional', 'bipolaridade', 'relacionamentos'],
  },
  {
    slug: 'toc',
    nome: 'TOC',
    curto: 'Pensamentos intrusivos e rituais que tomam tempo.',
    resumo: 'Acompanhamento psicológico para quem convive com pensamentos intrusivos e comportamentos repetitivos que tomam tempo e geram sofrimento.',
    objetivo: 'Compreender o ciclo entre pensamentos, ansiedade e rituais e construir formas de lidar com ele, com base, quando indicado, na TCC.',
    sinaisTitulo: 'Como o TOC pode aparecer',
    sinais: [
      { titulo: 'Pensamentos intrusivos', texto: 'Ideias indesejadas que surgem repetidamente e causam angústia.' },
      { titulo: 'Rituais', texto: 'Verificar, limpar, contar ou organizar de forma repetida.' },
      { titulo: 'Tempo perdido', texto: 'Rituais que ocupam muito tempo do dia.' },
      { titulo: 'Necessidade de certeza', texto: 'Dificuldade em tolerar dúvida ou imperfeição.' },
      { titulo: 'Evitação', texto: 'Evitar situações que disparam os pensamentos.' },
      { titulo: 'Vergonha', texto: 'Esconder os sintomas de pessoas próximas.' },
    ],
    abordagens: ['tcc', 'orientacao-analitica'],
    faq: [
      { p: 'Ser organizado é ter TOC?', r: 'Não. O TOC envolve pensamentos intrusivos e rituais que causam sofrimento e tomam tempo, o que é diferente de gostar de organização.' },
      { p: 'Crianças podem ter TOC?', r: 'Sim. Nesses casos, o acompanhamento considera as particularidades da infância e a participação da família.' },
      { p: 'A psicoterapia pode ser feita junto com medicação?', r: 'Sim. Quando há indicação médica, os dois cuidados caminham juntos.' },
    ],
    relacionadas: ['ansiedade', 'regulacao-emocional', 'depressao'],
  },
  {
    slug: 'regulacao-emocional',
    nome: 'Regulação emocional',
    curto: 'Dificuldade em lidar com emoções intensas.',
    resumo: 'Acompanhamento psicológico para quem sente que as emoções tomam conta, com reações difíceis de controlar e arrependimento depois.',
    objetivo: 'Desenvolver habilidades para reconhecer, nomear e lidar com as emoções de forma mais equilibrada.',
    sinaisTitulo: 'Quando as emoções dirigem as escolhas',
    sinais: [
      { titulo: 'Explosões', texto: 'Reações intensas desproporcionais à situação.' },
      { titulo: 'Arrependimento', texto: 'Culpa depois de agir no impulso.' },
      { titulo: 'Dificuldade de nomear', texto: 'Não saber bem o que está sentindo.' },
      { titulo: 'Conflitos frequentes', texto: 'Brigas que se repetem em casa ou no trabalho.' },
      { titulo: 'Evitar sentir', texto: 'Usar distrações ou comportamentos de risco para não sentir.' },
      { titulo: 'Cansaço emocional', texto: 'Sensação de estar sempre esgotado.' },
    ],
    abordagens: ['dbt', 'tcc'],
    faq: [
      { p: 'Regulação emocional é só para quem tem diagnóstico?', r: 'Não. Muitas pessoas sem diagnóstico se beneficiam de aprender a lidar melhor com as próprias emoções.' },
      { p: 'Atende crianças e adolescentes com essa dificuldade?', r: 'Sim. O acompanhamento é adaptado à idade, com participação da família quando necessário.' },
    ],
    relacionadas: ['borderline', 'ansiedade', 'relacionamentos'],
  },
  {
    slug: 'relacionamentos',
    nome: 'Questões comportamentais e relacionais',
    curto: 'Conflitos nas relações e padrões que se repetem.',
    resumo: 'Acompanhamento psicológico para dificuldades nos relacionamentos, padrões de comportamento que se repetem e conflitos em família, no trabalho ou a dois.',
    objetivo: 'Compreender os padrões que se repetem nas relações e construir novas formas de se relacionar.',
    sinaisTitulo: 'Quando as relações pesam',
    sinais: [
      { titulo: 'Conflitos repetidos', texto: 'As mesmas brigas voltando com pessoas diferentes.' },
      { titulo: 'Dificuldade de dizer não', texto: 'Colocar as necessidades dos outros sempre na frente.' },
      { titulo: 'Isolamento', texto: 'Dificuldade em criar ou manter vínculos.' },
      { titulo: 'Ciúme e insegurança', texto: 'Medo constante de perder pessoas importantes.' },
      { titulo: 'Comportamento', texto: 'Hábitos ou reações que você gostaria de mudar.' },
      { titulo: 'Família', texto: 'Tensões e mudanças na dinâmica familiar.' },
    ],
    abordagens: ['orientacao-analitica', 'dbt', 'tcc'],
    faq: [
      { p: 'Faz terapia de casal?', r: 'O atendimento é individual. Questões do relacionamento são trabalhadas a partir da sua experiência.' },
    ],
    relacionadas: ['regulacao-emocional', 'autoconhecimento', 'borderline'],
  },
  {
    slug: 'desenvolvimento-emocional',
    nome: 'Desenvolvimento emocional',
    curto: 'Dificuldades emocionais ao longo do crescimento.',
    resumo: 'Acompanhamento psicológico para dificuldades no desenvolvimento emocional de crianças, adolescentes e adultos.',
    objetivo: 'Considerar a fase de vida, a história e o contexto de cada pessoa para cuidar das dificuldades emocionais que surgem no desenvolvimento.',
    sinaisTitulo: 'Sinais que pais e pacientes costumam relatar',
    sinais: [
      { titulo: 'Mudanças de comportamento', texto: 'Alterações bruscas na escola, em casa ou com amigos.' },
      { titulo: 'Medos e inseguranças', texto: 'Medos que limitam a rotina e a autonomia.' },
      { titulo: 'Autoestima', texto: 'Insegurança e autocrítica intensa.' },
      { titulo: 'Transições', texto: 'Mudanças de escola, cidade, separação ou perdas.' },
      { titulo: 'Socialização', texto: 'Dificuldade em fazer ou manter amizades.' },
      { titulo: 'Expressão emocional', texto: 'Dificuldade em falar sobre o que sente.' },
    ],
    abordagens: ['orientacao-analitica', 'tcc'],
    faq: [
      { p: 'Os pais participam do atendimento infantil?', r: 'Sim, quando necessário. A participação da família é combinada conforme a idade e a demanda.' },
    ],
    relacionadas: ['regulacao-emocional', 'ansiedade', 'autoconhecimento'],
  },
  {
    slug: 'autoconhecimento',
    nome: 'Autoconhecimento e conflitos pessoais',
    curto: 'Escolhas, sentido e conflitos internos.',
    resumo: 'Um espaço de escuta para quem quer se conhecer melhor, atravessar conflitos pessoais ou repensar escolhas e caminhos.',
    objetivo: 'Refletir sobre a própria história, valores e escolhas, com escuta qualificada e sem julgamento.',
    sinaisTitulo: 'O que leva pessoas a buscar esse espaço',
    sinais: [
      { titulo: 'Momento de mudança', texto: 'Decisões importantes sobre carreira, relações ou vida.' },
      { titulo: 'Conflitos internos', texto: 'Sensação de estar dividido entre caminhos.' },
      { titulo: 'Sentido', texto: 'Questionamentos sobre propósito e significado.' },
      { titulo: 'Repetição', texto: 'Perceber que certas situações sempre se repetem.' },
      { titulo: 'Luto e perdas', texto: 'Elaborar perdas e despedidas.' },
      { titulo: 'Desejo de cuidar de si', texto: 'Querer um espaço próprio, mesmo sem uma crise.' },
    ],
    abordagens: ['orientacao-analitica'],
    faq: [
      { p: 'Preciso estar em crise para fazer terapia?', r: 'Não. Muitas pessoas procuram a psicoterapia para se conhecer melhor e cuidar de si.' },
    ],
    relacionadas: ['relacionamentos', 'depressao', 'ansiedade'],
  },
];

export type Servico = {
  slug: string;
  nome: string;
  curto: string;
  resumo: string;
  paraQuem: { titulo: string; texto: string }[];
  comoFunciona: string[];
  faq: Faq[];
  busca?: string;
  blocos?: Bloco[];
  // Páginas de rastreio e avaliação (TDAH, TEA), com o texto do Sérgio de 21/12/2026.
  investigacao?: {
    tituloSeo: string;
    texto: string[];
    passos: { titulo: string; texto: string; lista?: string[] }[];
    devolutiva: string;
    aviso?: string;
    naoE: string;
    paraQuemTexto: string;
  };
};

export const servicos: Servico[] = [
  {
    slug: 'psicoterapia-infantil',
    nome: 'Psicoterapia infantil',
    curto: 'Cuidado emocional na infância, com a família por perto.',
    resumo: 'Acompanhamento psicológico voltado às necessidades emocionais, comportamentais e relacionais da infância, considerando as particularidades do desenvolvimento e a participação da família quando necessária.',
    paraQuem: [
      { titulo: 'Emoções e comportamento', texto: 'Birras intensas, medos, ansiedade ou tristeza.' },
      { titulo: 'Escola', texto: 'Dificuldades de adaptação ou de convivência.' },
      { titulo: 'Mudanças na família', texto: 'Separação, nascimento de irmãos, mudanças e perdas.' },
      { titulo: 'Socialização', texto: 'Dificuldade em fazer amigos ou se expressar.' },
    ],
    comoFunciona: [
      'Conversa inicial com os responsáveis sobre a história e a demanda.',
      'Sessões com a criança, com recursos adequados à idade, como o brincar.',
      'Encontros periódicos de orientação com a família.',
    ],
    faq: [
      { p: 'A partir de que idade atende?', r: 'A partir de 5 anos. Chame no WhatsApp para conversar sobre a demanda da criança.' },
      { p: 'Os pais participam das sessões?', r: 'A participação da família é combinada conforme a idade e a necessidade de cada caso.' },
      { p: 'Precisa de autorização dos responsáveis?', r: 'Sim. O atendimento de crianças e adolescentes começa com a autorização de pelo menos um responsável.' },
    ],
  },
  {
    slug: 'psicoterapia-adolescentes',
    nome: 'Psicoterapia para adolescentes',
    curto: 'Escuta para as transformações da adolescência.',
    resumo: 'Um espaço de escuta e acompanhamento das transformações emocionais, sociais e comportamentais da adolescência, incluindo identidade, autoestima, ansiedade, relacionamentos e saúde mental.',
    paraQuem: [
      { titulo: 'Identidade e autoestima', texto: 'Dúvidas sobre quem se é e como se vê.' },
      { titulo: 'Ansiedade e tristeza', texto: 'Sofrimento emocional que afeta escola e convivência.' },
      { titulo: 'Relacionamentos', texto: 'Conflitos com amigos, família ou relacionamentos afetivos.' },
      { titulo: 'Regulação emocional', texto: 'Emoções intensas e comportamentos impulsivos.' },
    ],
    comoFunciona: [
      'Conversa inicial com o adolescente e os responsáveis.',
      'Sessões individuais com sigilo, nos limites do Código de Ética.',
      'Diálogo com a família quando faz sentido para o acompanhamento.',
    ],
    faq: [
      { p: 'O que é conversado na sessão fica em sigilo?', r: 'Sim. O sigilo é garantido pelo Código de Ética, com exceções previstas em lei para situações de risco.' },
      { p: 'Precisa de autorização dos responsáveis?', r: 'Sim. O atendimento de crianças e adolescentes começa com a autorização de pelo menos um responsável.' },
    ],
  },
  {
    slug: 'psicoterapia-adultos',
    nome: 'Psicoterapia para adultos',
    curto: 'Acompanhamento para o sofrimento emocional na vida adulta.',
    resumo: 'Acompanhamento de pessoas que enfrentam sofrimento emocional, transtornos psicológicos, conflitos pessoais, dificuldades nos relacionamentos e desafios da vida cotidiana.',
    paraQuem: [
      { titulo: 'Ansiedade e depressão', texto: 'Sofrimento que pesa na rotina e no trabalho.' },
      { titulo: 'Transtornos psicológicos', texto: 'Bipolaridade, borderline, TOC e outros quadros.' },
      { titulo: 'Relações', texto: 'Conflitos em família, no trabalho ou a dois.' },
      { titulo: 'Momentos de mudança', texto: 'Perdas, transições e decisões importantes.' },
    ],
    comoFunciona: [
      'Primeiro encontro para conhecer sua história e sua demanda.',
      'Sessões regulares, com frequência combinada.',
      'Abordagem escolhida conforme a necessidade: analítica, TCC ou DBT.',
    ],
    faq: [
      { p: 'Quanto tempo dura o acompanhamento?', r: 'Depende de cada pessoa e da demanda. O ritmo é conversado e revisto ao longo do processo.' },
    ],
  },
  {
    slug: 'atendimento-online',
    nome: 'Atendimento online',
    curto: 'Psicoterapia por vídeo, de onde você estiver.',
    resumo: 'Sessões de psicoterapia por chamada de vídeo, com o mesmo cuidado do atendimento presencial, para quem está fora de Fortaleza ou prefere a praticidade.',
    paraQuem: [
      { titulo: 'Fora de Fortaleza', texto: 'Quem mora em outra cidade ou viaja com frequência.' },
      { titulo: 'Rotina corrida', texto: 'Quem precisa encaixar a sessão no dia sem deslocamento.' },
      { titulo: 'Continuidade', texto: 'Quem já faz acompanhamento e precisa manter o ritmo.' },
      { titulo: 'Preferência', texto: 'Quem se sente mais à vontade em casa.' },
    ],
    comoFunciona: [
      'Agendamento pelo WhatsApp, como no presencial.',
      'Sessão por videochamada, na plataforma informada a você antes da primeira sessão, junto com os cuidados de sigilo.',
      'Escolha um lugar reservado e com boa conexão.',
    ],
    faq: [
      { p: 'Como funciona o atendimento online?', r: 'O cuidado, o sigilo e a ética são os mesmos do presencial. A escolha entre online e presencial é conversada conforme cada caso.' },
      { p: 'Crianças e adolescentes podem ser atendidos online?', r: 'Depende da idade e da demanda. A possibilidade é avaliada caso a caso, com o responsável.' },
    ],
  },
  {
    slug: 'neuropsicologia',
    nome: 'Neuropsicologia',
    busca: 'Neuropsicólogo em Fortaleza',
    blocos: [
      { titulo: 'O que faz um neuropsicólogo', paragrafos: [
        'O neuropsicólogo é o psicólogo com formação para compreender como funções como atenção, memória, linguagem e planejamento se relacionam com as emoções e o comportamento. Ele observa como essas funções aparecem na vida real: na escola, no trabalho, em casa e nas relações.',
        'Isso ajuda a diferenciar situações que se parecem por fora. Dificuldade de concentração, por exemplo, pode ter relação com TDAH, mas também com ansiedade, depressão, noites mal dormidas ou sobrecarga. Por isso, a história da pessoa pesa tanto quanto o resultado de qualquer instrumento.',
      ] },
      { titulo: 'Quando procurar', paragrafos: [
        'Alguns motivos comuns são desatenção que atrapalha os estudos ou o trabalho, suspeita de TDAH ou de autismo em crianças, adolescentes e adultos, orientação da escola para investigar e esquecimentos que preocupam.',
        'Se a queixa for de memória que piora com o passar dos meses, a avaliação médica é indispensável. O rastreio pode ajudar a organizar os sinais, e o encaminhamento a neurologista ou geriatra faz parte do cuidado quando há indicação.',
      ] },
      { titulo: 'O que você encontra aqui, com transparência', paragrafos: [
        'O trabalho em Neuropsicologia é de rastreio e avaliação de TDAH e de TEA, a partir de 5 anos, com escuta clínica, instrumentos simples e devolutiva. A avaliação neuropsicológica abrangente, com bateria extensa de testes, ainda não é oferecida. Se for esse o seu caso, isso é dito logo na primeira conversa.',
      ] },
    ],
    curto: 'Rastreio e avaliação de TDAH e de TEA.',
    resumo: 'A Neuropsicologia estuda a relação entre o funcionamento do cérebro, as funções cognitivas e o comportamento. Com especialização em Neuropsicologia pela UNESC, o Sérgio faz rastreio e avaliação de TDAH e de TEA, com escuta clínica e instrumentos simples.',
    paraQuem: [
      { titulo: 'Funções cognitivas', texto: 'Atenção, memória, linguagem e funções executivas.' },
      { titulo: 'Desenvolvimento', texto: 'Como o desenvolvimento cognitivo se relaciona com emoções e comportamento.' },
      { titulo: 'Olhar integrado', texto: 'A clínica considerando aspectos emocionais e cognitivos juntos.' },
      { titulo: 'Rastreio e avaliação', texto: 'Investigação de sinais de TDAH e de TEA, com instrumentos simples.' },
    ],
    comoFunciona: [
      'Rastreio: um primeiro olhar organizado sobre os sinais, a história e o impacto no dia a dia. Ajuda a decidir se vale aprofundar.',
      'Avaliação: entrevistas, escalas e instrumentos psicológicos e neuropsicológicos simples, sempre relacionados com a história da pessoa.',
      'Devolutiva: o que foi compreendido e os próximos passos, em linguagem clara.',
      'A avaliação neuropsicológica abrangente ainda não é oferecida.',
    ],
    faq: [
      { p: 'Você faz avaliação neuropsicológica?', r: 'Faço rastreio e avaliação de TDAH e de TEA, com escuta clínica e instrumentos simples. A avaliação neuropsicológica abrangente ainda não é oferecida.' },
      { p: 'Rastreio é diagnóstico?', r: 'Não. Rastreio organiza sinais e indica se vale aprofundar. Diagnóstico pede avaliação completa.' },
    ],
  },
  {
    slug: 'tdah',
    nome: 'TDAH: rastreio, avaliação e acompanhamento',
    busca: 'Avaliação de TDAH em Fortaleza',
    blocos: [
      { titulo: 'Sinais de TDAH em adultos', paragrafos: [
        'No adulto, o TDAH nem sempre aparece como agitação visível. Costuma aparecer como prazos que estouram, contas esquecidas, muitas tarefas abertas ao mesmo tempo, dificuldade de esperar e uma inquietação que fica por dentro. É comum a pessoa ter passado anos ouvindo que era desorganizada ou que não se esforçava.',
        'Na avaliação, interessa saber se esses sinais vêm desde a infância, se aparecem em mais de um lugar da vida e quanto atrapalham de verdade. Ansiedade, depressão, sono ruim e excesso de trabalho também afetam a atenção e precisam ser considerados.',
      ] },
      { titulo: 'Sinais de TDAH em crianças e adolescentes', paragrafos: [
        'Na infância, a família ou a escola costuma notar distração frequente, dificuldade de terminar atividades, material perdido, impulsividade ou agitação acima do esperado para a idade. Há crianças mais quietas, que parecem estar no mundo da lua, e por isso demoram mais a chamar atenção.',
        'A escuta inclui os responsáveis e, quando necessário e com autorização, informações da escola. Um comportamento isolado ou uma fase difícil não significa TDAH.',
      ] },
    ],
    curto: 'Rastreio, avaliação e acompanhamento com psicoterapia.',
    resumo: 'Entender como sua atenção funciona é o primeiro passo para organizar a vida com menos culpa e mais estratégia.',
    paraQuem: [],
    comoFunciona: [],
    faq: [
      { p: 'Questionário de internet diz se eu tenho TDAH?', r: 'Não. Questionário é rastreio, um ponto de partida. Diagnóstico pede história, contexto e avaliação profissional.' },
      { p: 'Preciso ter diagnóstico para fazer psicoterapia?', r: 'Não. Se a desatenção, a procrastinação ou a impulsividade atrapalham sua vida, já há o que trabalhar.' },
      { p: 'Você prescreve remédio?', r: 'Não. Prescrição é ato médico. Se for o caso, oriento você a procurar psiquiatra ou neurologista e trabalho em conjunto.' },
      { p: 'Adulto pode fazer avaliação de TDAH?', r: 'Pode. A avaliação atende crianças a partir de 5 anos, adolescentes e adultos, e considera a história desde a infância.' },
    ],
    investigacao: {
      tituloSeo: 'Avaliação de TDAH em Fortaleza: adultos e crianças | Sérgio Gregório',
      texto: [
        'Você começa muitas coisas e termina poucas? Esquece compromissos, perde objetos, adia tarefas importantes até o último momento e depois se cobra como se fosse falta de esforço? Para muita gente, isso não é preguiça. Pode ser o jeito como o cérebro lida com atenção, tempo e impulsos — e é aí que investigar o TDAH faz sentido.',
        'O Transtorno do Déficit de Atenção com Hiperatividade (TDAH) é uma condição do neurodesenvolvimento que pode aparecer na infância e continuar na adolescência e na vida adulta. Ele pode afetar os estudos, o trabalho, os relacionamentos e a autoestima. Nem toda distração é TDAH, e nenhum questionário sozinho fecha diagnóstico. Por isso, o caminho é uma avaliação cuidadosa, com escuta clínica e instrumentos adequados.',
      ],
      passos: [
        { titulo: 'Rastreio', texto: 'Um primeiro olhar organizado sobre os sinais: história de vida, rotina, escola ou trabalho, sono, emoções e o impacto real das dificuldades no dia a dia. O rastreio ajuda a decidir, com clareza, se vale aprofundar a investigação.' },
        { titulo: 'Avaliação', texto: 'Quando o rastreio indica, aprofundamos com entrevistas, escalas e instrumentos psicológicos e neuropsicológicos simples, sempre relacionando os resultados com a sua história. O objetivo não é só um nome para o problema: é entender como você funciona, quais são suas forças e onde estão os pontos que mais travam sua vida.' },
        {
          titulo: 'Acompanhamento e psicoterapia',
          texto: 'Com ou sem diagnóstico fechado, a psicoterapia ajuda a transformar entendimento em rotina. No acompanhamento, trabalhamos:',
          lista: [
            'Psicoeducação: entender o TDAH sem culpa, para você e, quando faz sentido, para sua família;',
            'Organização da rotina e do tempo: agenda que você realmente usa, listas que cabem no dia, lembretes externos;',
            'Procrastinação: baixar a barreira para começar, dividir tarefas grandes em passos pequenos;',
            'Impulsividade: pausar antes de responder, comprar, interromper ou desistir;',
            'Regulação emocional: lidar com frustração, irritação e a autocrítica que costuma acompanhar o TDAH;',
            'Orientação aos pais, quando se trata de criança ou adolescente;',
            'Diálogo com a escola, quando necessário e com autorização da família.',
          ],
        },
      ],
      devolutiva: 'Ao final do processo de avaliação, você recebe uma devolutiva clara, com orientações práticas para a vida real: estudos, trabalho, casa e relacionamentos.',
      naoE: 'Não prometo cura e não faço diagnóstico só por questionário. Quando há indicação de acompanhamento médico, oriento a busca por psiquiatra ou neurologista, porque medicação, quando necessária, é decisão médica. Psicologia e medicina, juntas, costumam cuidar melhor.',
      paraQuemTexto: 'Crianças a partir de 5 anos, adolescentes e adultos com suspeita de TDAH ou já diagnosticados, que querem entender o próprio funcionamento e construir estratégias possíveis.',
    },
  },
  {
    slug: 'tea',
    nome: 'TEA: rastreio e avaliação',
    busca: 'Rastreio e avaliação de autismo (TEA) em Fortaleza',
    blocos: [
      { titulo: 'Sinais de autismo em adultos', paragrafos: [
        'Muitos adultos chegam à investigação depois de anos se adaptando. Relatam cansaço após encontros sociais, dificuldade de entender o que não é dito de forma direta, necessidade de previsibilidade, interesses muito intensos e incômodo com barulho, luz ou toque. Alguns começam a se perguntar sobre si quando um filho ou parente é avaliado.',
        'Esses sinais podem ter outras explicações, como ansiedade social ou TDAH, e também podem existir juntos. Por isso, a história de vida, desde a infância, é parte central da avaliação.',
      ] },
      { titulo: 'Sinais de autismo em crianças e adolescentes', paragrafos: [
        'A família pode notar diferenças na forma de brincar e de se comunicar, pouco interesse em compartilhar o que faz, sofrimento com mudanças pequenas, movimentos repetitivos ou reações intensas a sons e texturas. Na adolescência, a dificuldade em fazer e manter amizades costuma ficar mais visível.',
        'Nenhum sinal sozinho indica autismo. O atendimento é a partir de 5 anos. Para crianças menores, o caminho é conversar com o pediatra ou o neuropediatra.',
      ] },
    ],
    curto: 'Rastreio e avaliação de sinais de autismo.',
    resumo: 'Sinais de autismo merecem um olhar cuidadoso, sem pressa e sem rótulo apressado.',
    paraQuem: [],
    comoFunciona: [],
    faq: [
      { p: 'Rastreio é diagnóstico?', r: 'Não. Rastreio organiza sinais e indica se vale aprofundar. Diagnóstico pede avaliação completa e, muitas vezes, outros profissionais junto.' },
      { p: 'Adulto também pode investigar TEA?', r: 'Pode. Muita gente só percebe os sinais na vida adulta, depois de anos se adaptando sem saber o porquê de certas dificuldades.' },
      { p: 'Depois da avaliação, você acompanha o caso?', r: 'Meu trabalho é rastreio e avaliação. Na devolutiva, oriento os próximos passos e, quando necessário, indico o tipo de acompanhamento adequado.' },
    ],
    investigacao: {
      tituloSeo: 'Autismo (TEA) em Fortaleza: rastreio e avaliação | Sérgio Gregório',
      texto: [
        'Você percebe, em você ou no seu filho, dificuldades persistentes na comunicação e na interação social, necessidade intensa de rotina, interesses muito específicos ou sensibilidade maior a sons, luzes, texturas e mudanças? Esses sinais podem estar relacionados ao Transtorno do Espectro Autista (TEA) — e merecem ser investigados com calma, respeito e método.',
        'O TEA é uma condição do neurodesenvolvimento. Cada pessoa no espectro funciona de um jeito único: não existe um único retrato do autismo. Por isso, rastrear e avaliar bem é tão importante quanto não tirar conclusões a partir de um único sinal ou de um questionário isolado.',
      ],
      passos: [
        { titulo: 'Rastreio', texto: 'Escuta da história do desenvolvimento, da comunicação, do comportamento, da escola ou do trabalho e da vida social, com instrumentos simples de rastreio quando indicados. O rastreio organiza os sinais e ajuda a decidir se uma avaliação mais aprofundada é o próximo passo.' },
        { titulo: 'Avaliação', texto: 'Aprofundamento com entrevistas, observação clínica e instrumentos psicológicos e neuropsicológicos simples, buscando compreender o perfil da pessoa: comunicação, interação social, comportamento, interesses, sensibilidades e funcionamento no dia a dia. Quando o caso pede, oriento a participação de outros profissionais, como neuropediatra, psiquiatra ou fonoaudiólogo, porque o diagnóstico do TEA é clínico e muitas vezes construído em conjunto.' },
      ],
      devolutiva: 'Ao final, a devolutiva apresenta, em linguagem clara, o que foi compreendido e quais caminhos práticos fazem sentido a partir dali: escola, família, trabalho e próximos cuidados.',
      aviso: 'Meu trabalho com TEA é de rastreio e avaliação. Eu não faço acompanhamento contínuo de TEA. Se, depois da avaliação, houver necessidade de acompanhamento, oriento a família ou a pessoa sobre os próximos passos e os profissionais adequados. Dizer isso desde o início é uma forma de respeito com você.',
      naoE: 'Não faço diagnóstico só por questionário, não prometo resultado e não anuncio avaliação neuropsicológica abrangente. O que ofereço é rastreio e avaliação com escuta clínica, instrumentos simples e devolutiva responsável.',
      paraQuemTexto: 'Crianças a partir de 5 anos, adolescentes e adultos com suspeita de TEA, incluindo adultos que nunca foram avaliados e querem compreender o próprio funcionamento.',
    },
  },
];

export const faqGeral: Faq[] = [
  { p: 'Como agendar uma sessão?', r: 'Pelo WhatsApp (85) 99814-6550. Você tira dúvidas, conversa sobre a demanda e escolhe um horário.' },
  { p: 'Onde é o consultório?', r: 'No Centro Comercial Barros Leal, Av. Santos Dumont, 1267, sala 807 (8º andar), Aldeota, Fortaleza-CE. A entrada é pela Rua Isac Meyer, 40, atrás da Drogasil, no início da Santos Dumont. Também há atendimento online.' },
  { p: 'Quais são os horários?', r: 'De segunda a sexta, das 8h às 20h, presencial na Aldeota e online. Os horários livres são combinados pelo WhatsApp.' },
  { p: 'Atende crianças, adolescentes e adultos?', r: 'Sim, crianças a partir de 5 anos, adolescentes e adultos. O acompanhamento é adaptado a cada fase da vida, com participação da família quando necessário.' },
  { p: 'Como é a primeira sessão?', r: 'É um momento de acolhimento: você conta o que trouxe você até aqui e tira dúvidas sobre como o acompanhamento funciona.' },
  { p: 'Atende por convênio?', r: 'Não. O atendimento é particular, com pagamento por PIX, dinheiro ou cartão de débito e crédito. Os valores são informados pelo WhatsApp.' },
  { p: 'Qual abordagem é usada?', r: 'Psicoterapia de orientação analítica, TCC e DBT. A escolha considera a demanda e as características de cada pessoa.' },
  { p: 'A psicoterapia substitui o psiquiatra?', r: 'Não. São cuidados diferentes que podem caminhar juntos quando há indicação.' },
  { p: 'O que é falado na sessão fica em sigilo?', r: 'Sim. O sigilo é garantido pelo Código de Ética Profissional do Psicólogo, com exceções previstas para situações de risco.' },
  { p: 'Estou em crise. O que faço?', r: 'Em situação de risco, procure ajuda imediata: CVV 188 (24 horas, gratuito), SAMU 192, um CAPS, a UPA 24h ou o pronto-socorro mais próximo.' },
];

export const formacao = [
  { ano: '', titulo: 'Graduação em Psicologia', local: 'Universidade de Fortaleza (Unifor), 2019' },
  { ano: '', titulo: 'Licenciatura em Filosofia', local: 'Universidade Estadual do Ceará (UECE), 2017' },
  { ano: '', titulo: 'Licenciatura em Ciências da Religião', local: 'Universidade Estadual Vale do Acaraú (UVA), 2007' },
  { ano: '', titulo: 'Especialização em Neuropsicologia', local: 'UNESC, 360 h, 2023' },
  { ano: '', titulo: 'Estudos em DBT', local: 'Terapia Comportamental Dialética' },
];

export const areaPorSlug = (s: string) => areas.find((a) => a.slug === s)!;
export const abordagemPorSlug = (s: string) => abordagens.find((a) => a.slug === s)!;

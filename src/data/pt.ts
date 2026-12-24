// Textos do site em português. Ao mudar algo aqui, mude também em en.ts.
import { enderecos, gh, type Textos } from './tipos';

export const pt: Textos = {
  idioma: 'pt-BR',
  caminho: '/',
  outroIdioma: { texto: 'English', caminho: '/en/', idioma: 'en' },
  imagem: '/compartilhar.png',

  rotulos: {
    continueLendo: 'Continue lendo',
    pular: 'Pular para o conteúdo',
    menu: 'Principal',
    tocarMusica: 'Tocar música',
    pausarMusica: 'Pausar música',
    musica: 'Música',
    sobre: 'Sobre',
    curriculo: 'Currículo',
    projetos: 'Projetos',
    contato: 'Contato',
    verProjetos: 'Ver projetos',
    verExemplo: 'Veja um laudo traduzido',
    outrosEstudos: 'Outros estudos',
    sobreMim: 'Sobre mim',
    oQueFaco: 'O que eu faço',
    alemDoCodigo: 'Além do código',
    tecnologias: 'Tecnologias e idiomas',
    experiencia: 'Experiência',
    formacao: 'Formação',
    cursosTitulo: 'Cursos e certificações',
    projetosTitulo: 'Projetos',
    pesquisa: 'Pesquisa',
    outros: 'Outros projetos',
    motivo: 'Motivo',
    como: 'Como fiz',
    resultado: 'Resultado',
    tela: 'Tela do {nome}',
    foto: 'Foto de Lucas Matheus',
    telaCelular: 'Página inicial do QuemJoga no celular',
  },

  perfil: {
    nome: 'Lucas Matheus',
    titulo: 'Lucas Matheus, engenheiro de software',
    resumo:
      'Engenheiro de software. Back-end em Java, sistemas financeiros e inteligência artificial aplicada.',
    // O morcego é desenhado logo depois da última palavra.
    frase: 'Não sou Bruce Wayne, mas gosto de construir boas ferramentas.',
    apresentacao:
      'Sou mestrando em Tecnologia da Informação no IFPB e especialista em Docência na Educação Profissional e Tecnológica. No tempo livre, crio aplicativos para problemas que vejo de perto: o racha da semana, a agenda da barbearia, o laudo médico que ninguém entende.',
  },

  sobre: [
    'Sou engenheiro de software, **mestrando no IFPB** e **especialista em Docência na Educação Profissional e Tecnológica**. Trabalho com desenvolvimento desde 2021. Comecei na área de TI em 2019, no suporte da Unifacisa, em Campina Grande. Depois passei por Zup, Valtech, Midway e PicPay.',
    '**Também faço pesquisa científica.** No mestrado em Tecnologia da Informação do IFPB, levo problemas reais para a pesquisa e transformo o resultado em software. Tenho **pesquisas aceitas, entre elas o Traduz Saúde e o LGPD Guard**, e outras em andamento. Também estudo e acompanho as novidades do mercado, da inteligência artificial e da pesquisa científica.',
    'No tempo livre, transformo ideias em produtos para a comunidade em volta: barbearias, grupos de teatro e encontros da igreja.',
  ],

  alemDoCodigo: {
    intro:
      'Não sou apenas engenheiro de software. Também sou estudante, compositor e jogador nas horas vagas.',
    itens: [
      {
        foto: 'musica',
        alt: 'Lucas sorri e toca violão ao lado de uma mulher de cabelos longos.',
        nome: 'Música',
        descricao: 'Componho minhas próprias músicas e toco violão, cavaquinho e teclado.',
        link: { antes: 'Também toco no', texto: '@ministerio.renascercg', url: enderecos.ministerio },
      },
      {
        foto: 'futebol',
        alt: 'Lucas, com medalha no peito, segura um troféu na quadra ao lado de um homem de boné.',
        nome: 'Futebol',
        descricao: 'O racha é minha pausa do código, e às vezes rende até troféu. Foi da bagunça para organizar os jogos que nasceu o QuemJoga.',
      },
      {
        foto: 'londres',
        alt: 'Lucas ao lado de uma cabine telefônica vermelha, com o Big Ben ao fundo.',
        nome: 'Inglês',
        descricao: 'Gosto muito de estudar o idioma e fiz um intercâmbio em Londres.',
      },
      {
        foto: 'casamento',
        alt: 'Lucas e a noiva, de costas um para o outro, no dia do casamento.',
        nome: 'Em casa',
        descricao: 'Sou casado e gosto de filmes medievais.',
      },
      {
        foto: 'cachorros',
        alt: 'Montagem com três cachorros: um preto e caramelo de orelhas em pé, um rajado e um branco.',
        nome: 'Cachorros',
        descricao: 'Três companheiros que não perdem uma brincadeira.',
      },
      {
        foto: 'cachorro-morcego',
        alt: 'Cachorro branco com uma máscara preta de morcego.',
        nome: 'O verdadeiro Bruce Wayne',
        descricao: 'Eu não sou, mas desconfio deste aqui.',
      },
    ],
  },

  introducao: [
    { rotulo: 'O que estudo', texto: 'Engenharia de software com foco em inteligência artificial, sempre a partir de um problema que alguém tem de verdade.' },
    { rotulo: 'Como trabalho', texto: 'Construo sistemas completos, do serviço que roda por trás até a tela que a pessoa usa. Já trabalhei com contas digitais, meios de pagamento e um portal de seguradora.' },
    { rotulo: 'Resultado', texto: 'Aplicativos próprios no ar, para saúde, esporte, teatro, barbearias e igreja. Também tenho pesquisas científicas aceitas e outras em andamento.' },
  ],

  especialidades: [
    {
      nome: 'Back-end e microsserviços',
      descricao:
        'Java, Kotlin, Spring Boot, APIs REST, mensageria assíncrona e integração de sistemas com Apache Camel.',
    },
    { nome: 'Nuvem e entrega', descricao: 'AWS, Docker, GitHub Actions e Railway.' },
    {
      nome: 'IA aplicada',
      descricao: 'Aplicações com modelos de linguagem, RAG e visão computacional, em Python.',
    },
    {
      nome: 'Aplicações web completas',
      descricao: 'React, Node.js, FastAPI e PostgreSQL, do banco à tela.',
    },
    {
      nome: 'Outras experiências',
      descricao: 'Adobe Experience Manager, Apache Sling e iOS com Swift.',
    },
    { nome: 'Idiomas', descricao: 'Português nativo e inglês B2, estudando para chegar ao avançado.' },
  ],

  // O destaque aparece com as imagens de src/assets/quemjoga-*.png.

  projetosIntro:
    'O problema que motivou cada um, as tecnologias que usei e o que ficou pronto.',

  traduzSaude: {
    imagem: 'traduz-saude',
    nome: 'Traduz Saúde',
    selo: 'Artigo publicado no SEMISH 2026',
    motivo:
      'Laudos e receitas médicas usam termos que muita gente não entende, justo quando a pessoa está preocupada com a própria saúde.',
    como: 'Python, FastAPI, React e Claude. O sistema lê PDF, imagem ou texto e remove os dados pessoais.',
    resultado:
      'O paciente recebe um resumo, uma explicação detalhada e um glossário. O artigo saiu no SEMISH 2026, seminário da Sociedade Brasileira de Computação. Não substitui a consulta médica.',
    links: [
      { texto: 'Abrir o app', url: enderecos.traduzSaude },
      { texto: 'Ler o artigo', url: 'https://doi.org/10.5753/semish.2026.23117' },
    ],
    exemplo: {
      aviso: 'Exemplo ilustrativo, com dados fictícios.',
      tituloLaudo: 'O que está no laudo',
      tituloSimples: 'O que o paciente lê',
      laudo: [
        'Paciente: [Maria Exemplo da Silva]',
        'CPF: [000.000.000-00]',
        '{Hemoglobina}: 10,2 g/dL (ref. 12,0 a 16,0)',
        '{VCM}: 72 fL (ref. 80 a 100)',
        '{Leucócitos}: 7.200/mm³ (ref. 4.000 a 11.000)',
        'Conclusão: anemia {microcítica} e {hipocrômica}.',
      ],
      simples: [
        'Seu exame mostra anemia: o sangue está com menos hemoglobina do que o esperado.',
        'Os glóbulos vermelhos estão menores e mais claros que o normal.',
        'As células de defesa estão dentro da faixa de referência.',
        'Leve o resultado ao seu médico, que pode investigar a causa.',
      ],
      dica: 'Toque em um termo destacado no laudo para ver o significado.',
      glossario: {
        Hemoglobina: 'proteína do sangue que leva o oxigênio para o corpo.',
        VCM: 'tamanho médio dos glóbulos vermelhos.',
        Leucócitos: 'células que defendem o corpo contra infecções.',
        microcítica: 'com glóbulos vermelhos menores que o normal.',
        hipocrômica: 'com glóbulos vermelhos mais claros que o normal.',
      },
      repetir: 'Ver de novo',
    },
  },

  lgpdGuard: {
    imagem: 'lgpd-guard',
    alt: 'Ilustração de um relatório do LGPD Guard: duas falhas de severidade alta em um código e o merge bloqueado.',
    nome: 'LGPD Guard',
    selo: 'Artigo publicado no SEMISH 2026',
    motivo: 'Dados pessoais, como CPF e senha, podem vazar pelo código e contrariar a LGPD, a lei brasileira de proteção de dados.',
    como: 'Python, RAG e GitHub Actions. A ferramenta analisa cada pull request com regras fixas e IA, consultando os artigos da lei.',
    resultado: 'Ela comenta no pull request o que encontrou e bloqueia o merge nos casos graves. Funciona com Java, Python, JavaScript e TypeScript.',
    links: [{ texto: 'Ler o artigo', url: 'https://doi.org/10.5753/semish.2026.21832' }],
  },

  quemjoga: {
    imagem: 'quemjoga-computador',
    nome: 'QuemJoga',
    motivo:
      'Organizar o racha pelo WhatsApp era uma bagunça: várias listas ao mesmo tempo, recados perdidos no meio da conversa e ninguém sabia ao certo quem ia jogar. Ainda faltava dividir os times e cobrar o pagamento de cada um.',
    como: 'Python, FastAPI, React e PostgreSQL.',
    resultado:
      'Um app no ar para futebol, vôlei e basquete, com confirmação de presença, times, pagamentos, placar ao vivo e o histórico de cada atleta.',
    links: [
      { texto: 'Acessar', url: enderecos.quemjoga },
    ],
  },

  casos: [
    {
      imagem: 'detetives-do-sertao',
      alt: 'Os personagens do canal na praça de uma cidade do sertão, seguindo pegadas: tatu, capivara com lupa, jumento, cabra e um pássaro azul.',
      nome: 'Pequenos Detetives do Sertão',
      motivo:
        'Levar às crianças aventuras de mistério e investigação que se passam no sertão.',
      resultado:
        'Um canal no YouTube com cinco personagens, uma capivara, um tatu, um jumento, uma cabra e um pássaro, que seguem as pistas de cada aventura.',
      links: [{ texto: 'Ver o canal', url: enderecos.detetivesDoSertao }],
    },
    {
      imagem: 'sementinhas-da-fe',
      nome: 'Sementinhas da Fé',
      motivo:
        'Contar histórias bíblicas às crianças de um jeito que elas possam jogar, e não só ouvir.',
      como: 'JavaScript e Node.js, como aplicativo web instalável (PWA).',
      resultado:
        'Dez histórias em quatro mundos, com 40 cenas jogáveis, orações e atividades narradas.',
      links: [
        { texto: 'Acessar', url: enderecos.sementinhas },
        { texto: 'Código', url: gh('Projeto---sementinha-da-F-') },
      ],
    },
    {
      imagem: 'teatro',
      nome: 'Teatro EAC',
      motivo:
        'As peças do Encontro de Adolescentes com Cristo, em Campina Grande, estavam em PDF, e cada ator precisa achar as próprias falas.',
      como: 'HTML, CSS e JavaScript, sem framework.',
      resultado:
        'Quatro peças no ar, organizadas por cena e personagem, com uma área para ensaiar.',
      links: [
        { texto: 'Acessar', url: enderecos.teatro },
        { texto: 'Código', url: gh('Teatro-Estou-a-caminho-') },
      ],
    },
    {
      imagem: 'cardapio-teatro',
      nome: 'Cardápio, Teatro e Diversão SA',
      motivo:
        'No mesmo encontro, era preciso vender rosas, botons e trotes e entregar cada pedido à pessoa certa.',
      como: 'Node.js, PostgreSQL e Pix integrado pela Efí.',
      resultado:
        'Loja no ar com pagamento por Pix, consulta do pedido por ticket e entregas divididas entre as equipes.',
      links: [
        { texto: 'Acessar', url: enderecos.cardapio },
      ],
    },
    {
      imagem: 'barbearia-do-ze',
      nome: 'Barbearia do Zé',
      motivo:
        'Dois barbeiros dividem a casa, mas cada um tem a própria agenda e os próprios clientes.',
      como: 'Node.js, Express e SQLite.',
      resultado:
        'O cliente escolhe o barbeiro e agenda em quatro passos. Cada barbeiro vê só o próprio painel.',
      links: [
        { texto: 'Acessar', url: enderecos.barbeariaDoZe },
        { texto: 'Código', url: gh('barbearia-do-z-') },
      ],
    },
    {
      imagem: 'naque-barber',
      nome: 'Naque Barber',
      motivo:
        'Marcar horário sem depender de mensagem nem esperar na fila.',
      como: 'Node.js, Express e SQLite.',
      resultado:
        'Agendamento online, painel para reorganizar a fila arrastando os cartões e histórico de visitas por cliente.',
      links: [
        { texto: 'Acessar', url: enderecos.naqueBarber },
        { texto: 'Código', url: gh('Naque-Barber') },
      ],
    },
  ],

  outros: [
    {
      nome: 'GeoAjuda PB',
      descricao:
        'Mapa colaborativo para localizar pessoas afetadas por enchentes na Paraíba, com um índice de confiabilidade para cada relato. É um protótipo.',
      tecnologias: ['Java 17', 'Spring Boot', 'React', 'PostGIS'],
      links: [{ texto: 'Código', url: gh('geoajuda') }],
    },
    {
      nome: 'Português por Lógica',
      descricao:
        'Ensina gramática como raciocínio, com foco em questões de concurso. Mostra o caminho até a resposta, e não só a resposta.',
      tecnologias: ['Python', 'Streamlit', 'SQLite'],
      links: [{ texto: 'Código', url: gh('PORTUGU-S-POR-L-GICA') }],
    },
    {
      nome: 'Mapa 3D do Convento',
      descricao:
        'Planejamento da ornamentação de um evento, com fotos e vídeos em cada ponto.',
      tecnologias: ['JavaScript', 'Node.js'],
      links: [{ texto: 'Código', url: gh('mapa-eac') }],
    },
    {
      nome: 'Paraliturgia',
      descricao:
        'Inscrições para um retiro anual, com painel administrativo.',
      tecnologias: ['Node.js', 'SQLite'],
      links: [{ texto: 'Código', url: gh('paraliturgia') }],
    },
  ],

  pesquisaIntro: 'Meus estudos em engenharia de software e inteligência artificial.',

  pesquisa: [
    {
      nome: 'APIDrift-SDD',
      url: gh('APIDrift-SDD'),
      passos: [
        { rotulo: 'O que estudo', texto: 'Como perceber quando o código de uma API deixa de cumprir o que o contrato promete, mesmo com todos os testes passando.' },
        { rotulo: 'O que fiz', texto: 'Um verificador em quatro níveis, o último com IA, que roda a cada pull request de um serviço Spring.' },
        { rotulo: 'Resultado', texto: 'Com a IA, detectou as 12 divergências do experimento. As checagens que as equipes já costumam usar detectaram 6.' },
      ],
    },
    {
      nome: 'EvoPolicy-SDD',
      url: gh('evopolicy-sdd'),
      passos: [
        { rotulo: 'O que estudo', texto: 'O que acontece quando as regras de negócio mudam e os documentos usados por um agente de IA ficam para trás.' },
        { rotulo: 'O que fiz', texto: 'Um verificador que liga cada regra ao seu documento e bloqueia a mudança quando os dois discordam.' },
        { rotulo: 'Resultado', texto: 'Nos primeiros testes, detectou 12 de 12 divergências. Sem ele, a IA errou 4 de 18 decisões com documentos antigos.' },
      ],
    },
    {
      nome: 'EvoSpec-UX',
      url: gh('evospec-ux'),
      passos: [
        { rotulo: 'O que estudo', texto: 'Como transformar dificuldades reais de uso em requisitos de software, com uma pessoa decidindo cada mudança.' },
        { rotulo: 'O que fiz', texto: 'Um protótipo que vai da evidência à proposta da IA, à aprovação humana e aos testes de acessibilidade.' },
        { rotulo: 'Resultado', texto: 'Na demonstração, barrou uma correção que apagava o formulário. A versão seguinte passou nos 7 critérios.' },
      ],
    },
  ],

  experiencias: [
    {
      empresa: 'PicPay',
      cargo: 'Software Engineer',
      periodo: '2026',
      modelo: 'Remoto',
      passos: [
        { rotulo: 'Desafio', texto: 'Dar mais clareza e controle a quem vende, no time do aplicativo para empresas (PJ).' },
        { rotulo: 'O que fiz', texto: 'Trabalhei com Kotlin e outras tecnologias nos canais de venda: Tap on Phone, link de pagamento, POS e Smart POS. Atuei também no simulador de vendas das maquininhas.' },
        { rotulo: 'Resultado', texto: 'Antes de passar o cartão, o lojista pode simular a venda e ver quanto vai pagar de taxa e quanto vai receber.' },
      ],
    },
    {
      empresa: 'Midway',
      cargo: 'Software Engineer',
      periodo: '2024 – 2026',
      modelo: 'Remoto',
      passos: [
        { rotulo: 'Desafio', texto: 'Evoluir a plataforma do banco digital, que precisa estar sempre disponível, no time de Contas Digitais.' },
        { rotulo: 'O que fiz', texto: 'Microsserviços com Java 17, Spring Boot e AWS, processamento de eventos por mensageria e integração de sistemas com Apache Camel.' },
        { rotulo: 'Resultado', texto: 'Eventos processados de forma assíncrona e clientes avisados por push, SMS e e-mail.' },
      ],
    },
    {
      empresa: 'Valtech',
      cargo: 'Desenvolvedor Back-end AEM',
      periodo: '2022 – 2024',
      modelo: 'Remoto',
      passos: [
        { rotulo: 'Desafio', texto: 'Melhorar a experiência dos usuários em projetos de dois clientes: a Prudential, com o Auto Service, e a Infinite Electronics, Inc., um projeto internacional nos Estados Unidos.' },
        { rotulo: 'O que fiz', texto: 'APIs REST e integração entre back-end e front-end com Java, Adobe Experience Manager e Apache Sling, em contato com clientes internacionais.' },
        { rotulo: 'Resultado', texto: 'APIs integradas e uma experiência mais eficiente para os usuários, tanto na Prudential como na Infinite Electronics.' },
      ],
    },
    {
      empresa: 'Zup Innovation',
      cargo: 'Desenvolvedor Back-end Pleno I',
      periodo: '2021 – 2022',
      modelo: 'Remoto',
      passos: [
        { rotulo: 'Desafio', texto: 'Manter e evoluir um sistema legado de meios de pagamento do Itaú.' },
        { rotulo: 'O que fiz', texto: 'Novas funcionalidades, correções e testes regulares, com Java, Spring Boot e AWS.' },
        { rotulo: 'Resultado', texto: 'Meu início como desenvolvedor, com a base em back-end e nuvem que levei para os trabalhos seguintes.' },
      ],
    },
    {
      empresa: 'Unifacisa',
      cargo: 'Assistente de TI',
      periodo: '2019 – 2021',
      modelo: 'Presencial',
      passos: [
        { rotulo: 'Desafio', texto: 'Manter funcionando os sistemas e a infraestrutura que as pessoas usavam todos os dias.' },
        { rotulo: 'O que fiz', texto: 'Atendi no service desk e no help desk, tratei incidentes e levei ao nível 3, o time de desenvolvimento, o que exigia mudança no sistema. Também fiz testes manuais e automatizados.' },
        { rotulo: 'Resultado', texto: 'Problemas resolvidos no atendimento ou entregues a quem podia corrigi-los, e uma experiência com incidentes que levei para o desenvolvimento.' },
      ],
    },
  ],

  formacao: [
    {
      curso: 'Mestrado em Tecnologia da Informação (em andamento)',
      instituicao: 'IFPB, João Pessoa, PB',
      periodo: '2026 – 2027',
      passos: [
        { rotulo: 'O que estudo', texto: 'Engenharia de software com foco em inteligência artificial, no PPGTI: como usar a IA para construir sistemas melhores e resolver problemas reais.' },
        { rotulo: 'O que fiz', texto: 'Cursei disciplinas como Ciência de Dados, Engenharia de Software, Geoprocessamento, Empreendedorismo e Iniciação Científica, e levei o que aprendi para as minhas pesquisas e protótipos.' },
        { rotulo: 'Resultado', texto: 'Pesquisas científicas aceitas, entre elas o Traduz Saúde e o LGPD Guard, e outras em andamento.' },
      ],
    },
    {
      curso: 'Pós-graduação em Docência na Educação Profissional e Tecnológica',
      instituicao: 'IFPB, Campus Cabedelo, PB',
      periodo: '2025 – 2026',
      passos: [
        { rotulo: 'O que estudei', texto: 'Metodologias de ensino e práticas pedagógicas, na especialização DocentEPT.' },
        { rotulo: 'Resultado', texto: 'Uma forma mais clara de explicar conteúdo técnico e de ajudar na formação de novos profissionais da área.' },
      ],
    },
    {
      curso: 'Extensão em Digital Transformation Technologies',
      instituicao: 'Unisinos e Dell, remoto',
      periodo: '2024',
      passos: [
        { rotulo: 'O que estudei', texto: 'Inovação e transformação digital, com foco em consultoria para plataformas de serviços digitais.' },
        { rotulo: 'O que fiz', texto: 'Projetos de cibersegurança, dados e aplicações, e infraestrutura multicloud.' },
        { rotulo: 'Resultado', texto: '220 horas de formação concluídas em nove meses.' },
      ],
    },
    {
      curso: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
      instituicao: 'Unicesumar, Campina Grande',
      periodo: '2021 – 2024',
      passos: [
        { rotulo: 'O que estudei', texto: 'Programação, algoritmos, estruturas de dados e desenvolvimento orientado a objetos.' },
        { rotulo: 'Resultado', texto: 'Graduação concluída enquanto eu já trabalhava como desenvolvedor.' },
      ],
    },
    {
      curso: 'Técnico em Eletroeletrônica',
      instituicao: 'SENAI PB, Campina Grande',
      periodo: '2015 – 2017',
      passos: [
        { rotulo: 'O que estudei', texto: 'Eletrônica e automação, na Escola Stenio Lopes.' },
        { rotulo: 'Resultado', texto: 'Uma visão que une hardware e software, e a base para entender os fundamentos da programação.' },
      ],
    },
  ],

  cursos: [
    'Adobe Certified Expert: Adobe Experience Manager Sites Developer',
    'Scrum Fundamentals Certified',
    'HCIA Redes 5G',
    'Cyber Academy, da FEBRABAN',
    'Cybersecurity Essentials',
    'DevOps Essentials',
    'Engenharia de Prompt',
    'Inglês avançado para negócios',
  ],

  blogIntro: 'O que aprendo construindo meus projetos, explicado de um jeito simples.',

  contato: 'Quer conversar sobre um projeto, uma vaga ou uma pesquisa? Escreva para mim.',
  mensagemWhatsapp: 'Olá, Lucas! Vim pelo seu portfólio.',
};

// Textos do site em português. Ao mudar algo aqui, mude também em en.ts.
import { enderecos, gh, type Textos } from './tipos';

export const pt: Textos = {
  idioma: 'pt-BR',
  caminho: '/',
  outroIdioma: { texto: 'English', caminho: '/en/', idioma: 'en' },
  imagem: '/compartilhar.png',

  rotulos: {
    pular: 'Pular para o conteúdo',
    menu: 'Principal',
    sobre: 'Sobre',
    curriculo: 'Currículo',
    cursos: 'Cursos',
    projetos: 'Projetos',
    contato: 'Contato',
    verProjetos: 'Ver projetos',
    sobreMim: 'Sobre mim',
    oQueFaco: 'O que eu faço',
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
      'Faço mestrado no IFPB e, no tempo livre, crio aplicativos para problemas que vejo de perto: o racha da semana, a agenda da barbearia, o laudo médico que ninguém entende.',
  },

  sobre: [
    'Sou engenheiro de software e trabalho com desenvolvimento desde 2021. Comecei na área de TI em 2019, no suporte da Unifacisa, em Campina Grande. Depois passei por Zup, Valtech, Midway e PicPay.',
    'Minha base é o back-end: Java, Spring Boot, AWS, microsserviços e mensageria. Também já desenvolvi para iOS com Swift e para Adobe Experience Manager.',
    '**Também faço pesquisa científica.** No mestrado em Tecnologia da Informação do IFPB, levo problemas reais para a pesquisa e transformo o resultado em software. Entre os trabalhos estão o Traduz Saúde, **aceito como pesquisa científica**, e um estudo sobre o acesso às unidades de saúde de Campina Grande.',
    'No tempo livre, transformo ideias em produtos para a comunidade em volta: barbearias, grupos de teatro e encontros da igreja.',
  ],

  especialidades: [
    {
      nome: 'Back-end e microsserviços',
      descricao:
        'Java, Spring Boot, APIs REST, mensageria assíncrona e integração de sistemas com Apache Camel.',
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
    { nome: 'Idiomas', descricao: 'Português nativo e inglês B2.' },
  ],

  // O destaque aparece com as imagens de src/assets/quemjoga-*.png.

  projetosIntro:
    'O problema que motivou cada um, as tecnologias que usei e o que ficou pronto.',

  traduzSaude: {
    imagem: 'traduz-saude',
    nome: 'Traduz Saúde',
    selo: 'Aceito como pesquisa científica',
    motivo:
      'Laudos e receitas médicas usam termos que muita gente não entende, justo quando a pessoa está preocupada com a própria saúde.',
    como: 'Python, FastAPI, React e Claude. O sistema lê PDF, imagem ou texto e remove os dados pessoais.',
    resultado:
      'O paciente recebe um resumo, uma explicação detalhada e um glossário. O projeto foi aceito como pesquisa científica. Não substitui a consulta médica.',
    links: [
      { texto: 'Abrir o app', url: enderecos.traduzSaude },
      { texto: 'Código', url: gh('tradutor-de-laudos') },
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

  quemjoga: {
    imagem: 'quemjoga-computador',
    nome: 'QuemJoga',
    motivo:
      'Todo racha tem o mesmo trabalho: saber quem vai, dividir os times e cobrar o pagamento de cada um.',
    como: 'Python, FastAPI, React e PostgreSQL.',
    resultado:
      'Um app no ar para futebol, vôlei e basquete, com confirmação de presença, times, pagamentos, placar ao vivo e o histórico de cada atleta.',
    links: [
      { texto: 'Acessar', url: enderecos.quemjoga },
      { texto: 'Código', url: gh('futebol') },
    ],
  },

  casos: [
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
        { texto: 'Código', url: gh('cardapio-teatro-diversao-sa') },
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
  ],

  outros: [
    {
      nome: 'LGPD Guard',
      descricao:
        'Analisa pull requests em busca de dados pessoais expostos e violações da LGPD, comenta no código e bloqueia o merge nos casos graves.',
      tecnologias: ['Python', 'RAG', 'GitHub Actions'],
      links: [{ texto: 'Código', url: gh('lgpd-guard') }],
    },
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

  pesquisaIntro: 'Estudos e protótipos em engenharia de software e saúde pública.',

  pesquisa: [
    {
      nome: 'APIDrift-SDD',
      descricao:
        'Procura divergências entre a especificação, o contrato OpenAPI e o código de um serviço Spring.',
      url: gh('APIDrift-SDD'),
    },
    {
      nome: 'EvoSpec-UX',
      descricao:
        'Atualiza especificações de software a partir de evidências de usabilidade, com decisão humana.',
      url: gh('evospec-ux'),
    },
    {
      nome: 'EvoPolicy-SDD',
      descricao:
        'Detecta quando regras de negócio e os documentos usados por um agente deixam de concordar.',
      url: gh('evopolicy-sdd'),
    },
    {
      nome: 'Acesso às UBS de Campina Grande',
      descricao:
        'Estimou que 9.868 moradores vivem a mais de 2 km de uma unidade de saúde. Com três novas unidades simuladas, o total cairia para 7.359.',
      url: gh('colab-ubs'),
    },
  ],

  experiencias: [
    {
      empresa: 'PicPay',
      cargo: 'Software Engineer',
      periodo: '2026',
      modelo: 'Remoto',
      detalhes: ['Desenvolvimento e evolução de soluções em um banco digital.'],
    },
    {
      empresa: 'Midway',
      cargo: 'Software Engineer',
      periodo: '2024 – 2026',
      modelo: 'Remoto',
      detalhes: [
        'Microsserviços do time de Contas Digitais, com Java 17, Spring Boot e AWS.',
        'Consumers e producers para processamento assíncrono de eventos.',
        'Integração de sistemas com Apache Camel.',
        'Notificações por push, SMS e e-mail.',
      ],
    },
    {
      empresa: 'Valtech',
      cargo: 'Desenvolvedor Back-end AEM',
      periodo: '2022 – 2024',
      modelo: 'Remoto',
      detalhes: [
        'Projeto Auto Service, da Prudential, com Java, Adobe Experience Manager e Apache Sling.',
        'Desenvolvimento e integração de APIs REST.',
        'Trabalho em equipe ágil, com contato com clientes internacionais.',
      ],
    },
    {
      empresa: 'Zup Innovation',
      cargo: 'Desenvolvedor Back-end Júnior',
      periodo: '2021 – 2022',
      modelo: 'Remoto',
      detalhes: [
        'Novas funcionalidades, correções e testes em um sistema legado de meios de pagamento do Itaú, com Java, Spring Boot e AWS.',
      ],
    },
    {
      empresa: 'Unifacisa',
      cargo: 'Assistente de TI',
      periodo: '2019 – 2021',
      modelo: 'Presencial',
      detalhes: ['Suporte, infraestrutura, service desk e testes manuais e automatizados.'],
    },
  ],

  formacao: [
    {
      curso: 'Mestrado em Tecnologia da Informação (em andamento)',
      instituicao: 'IFPB, Campina Grande',
      periodo: '2026 – 2027',
      explicacao:
        'No PPGTI, o programa de pós-graduação do IFPB, estudo engenharia de software com foco em inteligência artificial: como usar a IA para construir sistemas melhores e resolver problemas reais. Cursei disciplinas como Ciência de Dados, Engenharia de Software, Geoprocessamento, Empreendedorismo e Iniciação Científica. Essa base me permite ir da pergunta de pesquisa à análise dos dados e chegar a um produto que as pessoas possam usar.',
    },
    {
      curso: 'Pós-graduação em Docência na Educação Profissional e Tecnológica',
      instituicao: 'IFPB, Campina Grande',
      periodo: '2025 – 2026',
      explicacao:
        'Especialização DocentEPT, sobre metodologias de ensino e práticas pedagógicas. Busquei nela uma forma mais clara de ensinar conteúdo técnico e ajudar a formar novos profissionais da área.',
    },
    {
      curso: 'Extensão em Digital Transformation Technologies',
      instituicao: 'Unisinos e Dell, remoto',
      periodo: '2024',
      explicacao:
        'Nove meses e 220 horas de formação para consultoria em plataformas de serviços digitais, com projetos de cibersegurança, dados e aplicações, e infraestrutura multicloud.',
    },
    {
      curso: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
      instituicao: 'Unicesumar, Campina Grande',
      periodo: '2021 – 2024',
      explicacao:
        'Minha graduação. Nela me aprofundei em programação, algoritmos, estruturas de dados e desenvolvimento orientado a objetos.',
    },
    {
      curso: 'Técnico em Eletroeletrônica',
      instituicao: 'SENAI PB, Campina Grande',
      periodo: '2015 – 2017',
      explicacao:
        'Curso na Escola Stenio Lopes, com base em eletrônica e automação, que ampliou minha compreensão dos fundamentos da programação.',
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

  contato: 'Quer conversar sobre um projeto, uma vaga ou uma pesquisa? Escreva para mim.',
};

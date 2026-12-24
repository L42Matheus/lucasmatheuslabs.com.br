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
    projetosTitulo: 'Projetos em destaque',
    pesquisa: 'Pesquisa',
    comunidade: 'Projetos para a comunidade',
    foto: 'Lucas Matheus sorrindo, de terno e gravata azul, com um notebook no colo',
    telaComputador: 'Página inicial do QuemJoga no computador',
    telaCelular: 'Página inicial do QuemJoga no celular',
  },

  perfil: {
    nome: 'Lucas Matheus',
    titulo: 'Lucas Matheus, engenheiro de software',
    resumo:
      'Engenheiro de software. Back-end em Java, sistemas financeiros e pesquisa em IA aplicada ao desenvolvimento.',
    // O morcego é desenhado logo depois da última palavra.
    frase: 'Não sou Bruce Wayne, mas gosto de construir boas ferramentas.',
    apresentacao:
      'Trabalho no PicPay, faço mestrado no IFPB e, no tempo livre, crio aplicativos para problemas que vejo de perto: o racha da semana, a agenda da barbearia, o laudo médico que ninguém entende.',
  },

  sobre: [
    'Sou engenheiro de software e trabalho com desenvolvimento desde 2021. Comecei na área de TI em 2019, no suporte da Unifacisa, em Campina Grande. Depois passei por Zup, CI&T, Valtech e Midway, e hoje estou no PicPay.',
    'Minha base é o back-end: Java, Spring Boot, AWS, microsserviços e mensageria. Também já desenvolvi para iOS com Swift e para Adobe Experience Manager.',
    'No mestrado em Tecnologia da Informação do IFPB, pesquiso IA e modelos de linguagem no desenvolvimento de software. Quero entender onde a IA ajuda de verdade a construir e manter sistemas, e onde ela precisa de verificação.',
    'Fora do trabalho, transformo ideias em produtos. Alguns nasceram de disciplinas do mestrado, outros da comunidade em volta: barbearias, grupos de teatro e encontros da igreja.',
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

  destaque: {
    nome: 'QuemJoga',
    descricao:
      'Organiza rachas de futebol, vôlei e basquete. O grupo confirma presença, monta os times e controla os pagamentos em um só lugar.',
    tecnologias: ['Python', 'FastAPI', 'React', 'PostgreSQL'],
    links: [
      { texto: 'Acessar', url: enderecos.quemjoga },
      { texto: 'Código', url: gh('futebol') },
    ],
  },

  projetos: [
    {
      nome: 'Traduz Saúde',
      descricao:
        'Traduz laudos e receitas médicas para uma linguagem que o paciente entende. Aceita PDF, imagem ou texto, remove dados pessoais e devolve resumo, explicação detalhada e glossário. Não substitui a consulta médica.',
      tecnologias: ['Python', 'Visão computacional', 'Claude'],
      links: [{ texto: 'Código', url: gh('tradutor-de-laudos') }],
    },
    {
      nome: 'LGPD Guard',
      descricao:
        'Analisa pull requests em busca de dados pessoais expostos e violações da LGPD. Combina regras estáticas com um modelo de linguagem que consulta a lei, comenta no pull request e bloqueia o merge nos casos graves.',
      tecnologias: ['Python', 'RAG', 'GitHub Actions'],
      links: [{ texto: 'Código', url: gh('lgpd-guard') }],
    },
    {
      nome: 'GeoAjuda PB',
      descricao:
        'Mapa colaborativo para localizar pessoas afetadas por chuvas e enchentes na Paraíba. Cada relato recebe um índice de confiabilidade, calculado com critérios como localização, fotos e relatos próximos. É um protótipo.',
      tecnologias: ['Java 17', 'Spring Boot', 'React', 'PostGIS'],
      links: [{ texto: 'Código', url: gh('geoajuda') }],
    },
    {
      nome: 'Português por Lógica',
      descricao:
        'Ensina gramática como raciocínio, com foco em questões de concurso. O aplicativo mostra o caminho até a resposta, e não só a resposta.',
      tecnologias: ['Python', 'Streamlit', 'SQLite'],
      links: [{ texto: 'Código', url: gh('PORTUGU-S-POR-L-GICA') }],
    },
    {
      nome: 'Sementinhas da Fé',
      descricao:
        'Aplicativo web para famílias, com dez histórias bíblicas adaptadas, missões, orações e atividades narradas.',
      tecnologias: ['JavaScript', 'Node.js', 'PWA'],
      links: [{ texto: 'Código', url: gh('Projeto---sementinha-da-F-') }],
    },
  ],

  pesquisaIntro: 'Protótipos e experimentos ligados à minha pesquisa em IA e engenharia de software. São trabalhos exploratórios, em andamento.',

  pesquisa: [
    {
      nome: 'AI-CogWalk',
      descricao:
        'Usa um modelo de linguagem para antecipar dificuldades de usuários iniciantes em interfaces web, com revisão humana de cada alerta.',
      url: gh('ai-cogwalk'),
    },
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
      nome: 'Complexidade de código gerado por IA',
      descricao:
        'Compara a complexidade das soluções geradas com um prompt padrão e com um prompt minimalista.',
      url: gh('llm-code-complexity'),
    },
    {
      nome: 'Acesso às UBS de Campina Grande',
      descricao:
        'Identifica setores a mais de 2 km de uma unidade de saúde e simula onde uma nova unidade alcançaria mais moradores.',
      url: gh('colab-ubs'),
    },
  ],

  comunidade: [
    {
      nome: 'Naque Barber',
      descricao: 'Agendamento online com painel para o barbeiro.',
      url: gh('Naque-Barber'),
    },
    {
      nome: 'Barbearia do Zé',
      descricao: 'Agendamento online com painel para o barbeiro.',
      url: gh('barbearia-do-z-'),
    },
    {
      nome: 'Mercado do Evento',
      descricao: 'Pedidos com pagamento por Pix e acompanhamento da entrega.',
      url: gh('cardapio-teatro-diversao-sa'),
    },
    {
      nome: 'Teatro EAC',
      descricao:
        'Peças, personagens e falas do Encontro de Adolescentes com Cristo, em Campina Grande.',
      url: gh('Teatro-Estou-a-caminho-'),
    },
    {
      nome: 'Mapa 3D do Convento',
      descricao: 'Planejamento da ornamentação de um evento, com fotos e vídeos em cada ponto.',
      url: gh('mapa-eac'),
    },
    {
      nome: 'Paraliturgia',
      descricao: 'Inscrições para um retiro anual, com painel administrativo.',
      url: gh('paraliturgia'),
    },
  ],

  experiencias: [
    {
      empresa: 'PicPay',
      cargo: 'Software Engineer',
      periodo: '2026 – atual',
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
      empresa: 'CI&T',
      cargo: 'Desenvolvedor iOS',
      periodo: '2022',
      modelo: 'Remoto',
      detalhes: ['Entrada pelo programa de bootcamp. Aplicativos iOS com Swift, Scrum e GitFlow.'],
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
      instituicao: 'IFPB',
      periodo: '2026 – 2027',
    },
    {
      curso: 'Pós-graduação em Docência na Educação Profissional e Tecnológica',
      instituicao: 'IFPB',
      periodo: '2025 – 2026',
    },
    {
      curso: 'Extensão em Digital Transformation Technologies, 220 h',
      instituicao: 'Unisinos e Dell',
      periodo: '2024',
    },
    {
      curso: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
      instituicao: 'Unicesumar',
      periodo: '2021 – 2024',
    },
    { curso: 'Técnico em Eletroeletrônica', instituicao: 'SENAI PB', periodo: '2015 – 2017' },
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

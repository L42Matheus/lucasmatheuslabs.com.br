// Textos do site em inglês. Ao mudar algo aqui, mude também em pt.ts.
import { enderecos, gh, type Textos } from './tipos';

export const en: Textos = {
  idioma: 'en',
  caminho: '/en/',
  outroIdioma: { texto: 'Português', caminho: '/', idioma: 'pt-BR' },
  imagem: '/share.png',

  rotulos: {
    pular: 'Skip to content',
    menu: 'Main',
    sobre: 'About',
    curriculo: 'Résumé',
    cursos: 'Courses',
    projetos: 'Projects',
    contato: 'Contact',
    verProjetos: 'See projects',
    sobreMim: 'About me',
    oQueFaco: 'What I do',
    experiencia: 'Experience',
    formacao: 'Education',
    cursosTitulo: 'Courses and certifications',
    projetosTitulo: 'Featured projects',
    pesquisa: 'Research',
    comunidade: 'Community projects',
    foto: 'Lucas Matheus smiling, in a suit and blue tie, with a laptop',
    telaComputador: 'QuemJoga home page on a computer',
    telaCelular: 'QuemJoga home page on a phone',
  },

  perfil: {
    nome: 'Lucas Matheus',
    titulo: 'Lucas Matheus, software engineer',
    resumo:
      'Software engineer. Java back ends, financial systems and research on AI for software development.',
    // O morcego é desenhado logo depois da última palavra.
    frase: "I'm not Bruce Wayne, but I do like building good tools.",
    apresentacao:
      "I work at PicPay, I'm doing a master's at IFPB and, in my free time, I build apps for problems I see up close: the weekly pickup game, the barbershop's bookings, the medical report nobody understands.",
  },

  sobre: [
    "I'm a software engineer and have worked in development since 2021. I started out in IT in 2019, doing support at Unifacisa in Campina Grande, Brazil. After that I worked at Zup, CI&T, Valtech and Midway, and I'm now at PicPay, a Brazilian digital bank.",
    "My foundation is the back end: Java, Spring Boot, AWS, microservices and messaging. I've also built iOS apps with Swift and worked with Adobe Experience Manager.",
    "In my master's in Information Technology at IFPB, a federal institute in Paraíba, Brazil, I research AI and language models in software development. I want to understand where AI really helps build and maintain systems, and where it needs checking.",
    'Outside work, I turn ideas into products. Some came out of my master\'s courses, others from the community around me: barbershops, theater groups and church gatherings.',
  ],

  especialidades: [
    {
      nome: 'Back end and microservices',
      descricao:
        'Java, Spring Boot, REST APIs, asynchronous messaging and systems integration with Apache Camel.',
    },
    { nome: 'Cloud and delivery', descricao: 'AWS, Docker, GitHub Actions and Railway.' },
    {
      nome: 'Applied AI',
      descricao: 'Applications with language models, RAG and computer vision, in Python.',
    },
    {
      nome: 'Full web applications',
      descricao: 'React, Node.js, FastAPI and PostgreSQL, from database to screen.',
    },
    {
      nome: 'Other experience',
      descricao: 'Adobe Experience Manager, Apache Sling and iOS with Swift.',
    },
    { nome: 'Languages', descricao: 'Native Portuguese and B2 English.' },
  ],

  // O destaque aparece com as imagens de src/assets/quemjoga-*.png.
  destaque: {
    nome: 'QuemJoga',
    descricao:
      'Organizes pickup soccer, volleyball and basketball games. The group confirms who is playing, sets up the teams and tracks payments in one place.',
    tecnologias: ['Python', 'FastAPI', 'React', 'PostgreSQL'],
    links: [
      { texto: 'Visit site', url: enderecos.quemjoga },
      { texto: 'Code', url: gh('futebol') },
    ],
  },

  projetos: [
    {
      nome: 'Traduz Saúde',
      descricao:
        'Turns medical reports and prescriptions into language patients understand. It accepts PDFs, images or text, removes personal data and returns a summary, a detailed explanation and a glossary. It does not replace a medical appointment.',
      tecnologias: ['Python', 'Computer vision', 'Claude'],
      links: [{ texto: 'Code', url: gh('tradutor-de-laudos') }],
    },
    {
      nome: 'LGPD Guard',
      descricao:
        "Scans pull requests for exposed personal data and violations of the LGPD, Brazil's data protection law. It combines static rules with a language model that consults the law, comments on the pull request and blocks the merge in serious cases.",
      tecnologias: ['Python', 'RAG', 'GitHub Actions'],
      links: [{ texto: 'Code', url: gh('lgpd-guard') }],
    },
    {
      nome: 'GeoAjuda PB',
      descricao:
        'A collaborative map for locating people affected by heavy rain and floods in Paraíba, Brazil. Each report gets a reliability score, based on criteria such as location, photos and nearby reports. It is a prototype.',
      tecnologias: ['Java 17', 'Spring Boot', 'React', 'PostGIS'],
      links: [{ texto: 'Code', url: gh('geoajuda') }],
    },
    {
      nome: 'Português por Lógica',
      descricao:
        'Teaches Portuguese grammar as reasoning, with a focus on questions from Brazilian civil service exams. The app shows the path to the answer, not just the answer.',
      tecnologias: ['Python', 'Streamlit', 'SQLite'],
      links: [{ texto: 'Code', url: gh('PORTUGU-S-POR-L-GICA') }],
    },
    {
      nome: 'Sementinhas da Fé',
      descricao:
        'A web app for families, with ten adapted Bible stories, missions, prayers and narrated activities.',
      tecnologias: ['JavaScript', 'Node.js', 'PWA'],
      links: [{ texto: 'Code', url: gh('Projeto---sementinha-da-F-') }],
    },
  ],

  pesquisaIntro:
    'Prototypes and experiments tied to my research on AI and software engineering. This is exploratory work in progress.',

  pesquisa: [
    {
      nome: 'AI-CogWalk',
      descricao:
        'Uses a language model to anticipate where novice users will struggle in web interfaces, with human review of every alert.',
      url: gh('ai-cogwalk'),
    },
    {
      nome: 'APIDrift-SDD',
      descricao:
        'Looks for mismatches between the specification, the OpenAPI contract and the code of a Spring service.',
      url: gh('APIDrift-SDD'),
    },
    {
      nome: 'EvoSpec-UX',
      descricao:
        'Updates software specifications based on usability evidence, with a human making the decision.',
      url: gh('evospec-ux'),
    },
    {
      nome: 'EvoPolicy-SDD',
      descricao: 'Detects when business rules and the documents an agent relies on stop agreeing.',
      url: gh('evopolicy-sdd'),
    },
    {
      nome: 'Complexity of AI-generated code',
      descricao:
        'Compares the complexity of solutions generated with a standard prompt and with a minimalist one.',
      url: gh('llm-code-complexity'),
    },
    {
      nome: 'Access to public clinics in Campina Grande',
      descricao:
        'Identifies areas more than 2 km from a primary care clinic and simulates where a new one would reach the most residents.',
      url: gh('colab-ubs'),
    },
  ],

  comunidade: [
    {
      nome: 'Naque Barber',
      descricao: 'Online booking with a dashboard for the barber.',
      url: gh('Naque-Barber'),
    },
    {
      nome: 'Barbearia do Zé',
      descricao: 'Online booking with a dashboard for the barber.',
      url: gh('barbearia-do-z-'),
    },
    {
      nome: 'Mercado do Evento',
      descricao: "Orders paid through Pix, Brazil's instant payment system, with delivery tracking.",
      url: gh('cardapio-teatro-diversao-sa'),
    },
    {
      nome: 'Teatro EAC',
      descricao:
        'Plays, characters and lines for Encontro de Adolescentes com Cristo, a Christian youth gathering in Campina Grande.',
      url: gh('Teatro-Estou-a-caminho-'),
    },
    {
      nome: 'Mapa 3D do Convento',
      descricao: 'A 3D map for planning event decorations, with photos and videos at each spot.',
      url: gh('mapa-eac'),
    },
    {
      nome: 'Paraliturgia',
      descricao: 'Sign-ups for a yearly retreat, with an admin dashboard.',
      url: gh('paraliturgia'),
    },
  ],

  experiencias: [
    {
      empresa: 'PicPay',
      cargo: 'Software Engineer',
      periodo: '2026 – present',
      modelo: 'Remote',
      detalhes: ['Building and improving solutions at a digital bank.'],
    },
    {
      empresa: 'Midway',
      cargo: 'Software Engineer',
      periodo: '2024 – 2026',
      modelo: 'Remote',
      detalhes: [
        'Microservices for the Digital Accounts team, with Java 17, Spring Boot and AWS.',
        'Consumers and producers for asynchronous event processing.',
        'Systems integration with Apache Camel.',
        'Push, SMS and email notifications.',
      ],
    },
    {
      empresa: 'Valtech',
      cargo: 'AEM Back-end Developer',
      periodo: '2022 – 2024',
      modelo: 'Remote',
      detalhes: [
        "Prudential's Auto Service project, with Java, Adobe Experience Manager and Apache Sling.",
        'REST API development and integration.',
        'Agile teamwork, in contact with international clients.',
      ],
    },
    {
      empresa: 'CI&T',
      cargo: 'iOS Developer',
      periodo: '2022',
      modelo: 'Remote',
      detalhes: ['Joined through the bootcamp program. iOS apps with Swift, Scrum and GitFlow.'],
    },
    {
      empresa: 'Zup Innovation',
      cargo: 'Junior Back-end Developer',
      periodo: '2021 – 2022',
      modelo: 'Remote',
      detalhes: [
        'New features, fixes and tests in a legacy payments system for Itaú, a Brazilian bank, with Java, Spring Boot and AWS.',
      ],
    },
    {
      empresa: 'Unifacisa',
      cargo: 'IT Assistant',
      periodo: '2019 – 2021',
      modelo: 'On-site',
      detalhes: ['Support, infrastructure, service desk, and manual and automated testing.'],
    },
  ],

  formacao: [
    {
      curso: "Master's in Information Technology (in progress)",
      instituicao: 'IFPB',
      periodo: '2026 – 2027',
    },
    {
      curso: 'Postgraduate program in Teaching for Vocational and Technological Education',
      instituicao: 'IFPB',
      periodo: '2025 – 2026',
    },
    {
      curso: 'Extension course in Digital Transformation Technologies, 220 hours',
      instituicao: 'Unisinos and Dell',
      periodo: '2024',
    },
    {
      curso: 'Technology degree in Systems Analysis and Development',
      instituicao: 'Unicesumar',
      periodo: '2021 – 2024',
    },
    {
      curso: 'Technical diploma in Electrical and Electronic Systems',
      instituicao: 'SENAI PB',
      periodo: '2015 – 2017',
    },
  ],

  cursos: [
    'Adobe Certified Expert: Adobe Experience Manager Sites Developer',
    'Scrum Fundamentals Certified',
    'HCIA 5G Networks',
    'Cyber Academy, by FEBRABAN',
    'Cybersecurity Essentials',
    'DevOps Essentials',
    'Prompt Engineering',
    'Advanced Business English',
  ],

  contato: 'Want to talk about a project, a job or research? Write to me.',
};

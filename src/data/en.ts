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
    projetosTitulo: 'Projects',
    pesquisa: 'Research',
    outros: 'Other projects',
    motivo: 'Why',
    como: 'How',
    resultado: 'Result',
    tela: '{nome} screen',
    foto: 'Photo of Lucas Matheus',
    telaCelular: 'QuemJoga home page on a phone',
  },

  perfil: {
    nome: 'Lucas Matheus',
    titulo: 'Lucas Matheus, software engineer',
    resumo:
      'Software engineer. Java back ends, financial systems and applied artificial intelligence.',
    // O morcego é desenhado logo depois da última palavra.
    frase: "I'm not Bruce Wayne, but I do like building good tools.",
    apresentacao:
      "I'm doing a master's at IFPB and, in my free time, I build apps for problems I see up close: the weekly pickup game, the barbershop's bookings, the medical report nobody understands.",
  },

  sobre: [
    "I'm a software engineer and have worked in development since 2021. I started out in IT in 2019, doing support at Unifacisa in Campina Grande, Brazil. After that I worked at Zup, Valtech, Midway and PicPay.",
    "My foundation is the back end: Java, Spring Boot, AWS, microservices and messaging. I've also built iOS apps with Swift and worked with Adobe Experience Manager.",
    "**I also do scientific research.** In my master's in Information Technology at IFPB, a federal institute in Paraíba, Brazil, I take real problems into research and turn the results into software. My work includes Traduz Saúde, **accepted as scientific research**, and a study on access to public clinics in Campina Grande.",
    'In my free time, I turn ideas into products for the community around me: barbershops, theater groups and church gatherings.',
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

  projetosIntro:
    'The problem behind each one, the technologies I used and what came out of it.',

  traduzSaude: {
    imagem: 'traduz-saude',
    nome: 'Traduz Saúde',
    selo: 'Accepted as scientific research',
    motivo:
      'Medical reports and prescriptions use terms many people do not understand, right when they are worried about their own health.',
    como: 'Python, FastAPI, React and Claude. The system reads PDFs, images or text and removes personal data.',
    resultado:
      'Patients get a summary, a detailed explanation and a glossary in plain Portuguese. The project was accepted as scientific research. It does not replace a medical appointment.',
    links: [
      { texto: 'Open the app', url: enderecos.traduzSaude },
      { texto: 'Code', url: gh('tradutor-de-laudos') },
    ],
    exemplo: {
      aviso: 'Illustrative example with made-up data. The app works in Portuguese.',
      tituloLaudo: 'What the report says',
      tituloSimples: 'What the patient reads',
      laudo: [
        'Patient: [Maria Exemplo da Silva]',
        'Taxpayer ID: [000.000.000-00]',
        '{Hemoglobin}: 10.2 g/dL (ref. 12.0 to 16.0)',
        '{MCV}: 72 fL (ref. 80 to 100)',
        '{Leukocytes}: 7,200/mm³ (ref. 4,000 to 11,000)',
        'Conclusion: {microcytic}, {hypochromic} anemia.',
      ],
      simples: [
        'Your test shows anemia: your blood has less hemoglobin than expected.',
        'Your red blood cells are smaller and paler than normal.',
        'Your defense cells are within the reference range.',
        'Take the result to your doctor, who can look into the cause.',
      ],
      dica: 'Tap a highlighted term in the report to see what it means.',
      glossario: {
        Hemoglobin: 'the blood protein that carries oxygen around the body.',
        MCV: 'the average size of red blood cells.',
        Leukocytes: 'cells that defend the body against infection.',
        microcytic: 'with red blood cells smaller than normal.',
        hypochromic: 'with red blood cells paler than normal.',
      },
      repetir: 'Watch again',
    },
  },

  quemjoga: {
    imagem: 'quemjoga-computador',
    nome: 'QuemJoga',
    motivo:
      'Every pickup game takes the same work: finding out who is coming, splitting the teams and collecting the money.',
    como: 'Python, FastAPI, React and PostgreSQL.',
    resultado:
      "A live app for soccer, volleyball and basketball, with attendance, teams, payments, live scores and each player's history.",
    links: [
      { texto: 'Visit site', url: enderecos.quemjoga },
      { texto: 'Code', url: gh('futebol') },
    ],
  },

  casos: [
    {
      imagem: 'teatro',
      nome: 'Teatro EAC',
      motivo:
        'The plays for a Christian youth gathering in Campina Grande were in PDF files, and each actor has to find their own lines.',
      como: 'HTML, CSS and JavaScript, with no framework.',
      resultado:
        'Four plays online, organized by scene and character, with a rehearsal area.',
      links: [
        { texto: 'Visit site', url: enderecos.teatro },
        { texto: 'Code', url: gh('Teatro-Estou-a-caminho-') },
      ],
    },
    {
      imagem: 'cardapio-teatro',
      nome: 'Cardápio, Teatro e Diversão SA',
      motivo:
        'The same gathering needed to sell roses, badges and prank deliveries, and get each order to the right person.',
      como: "Node.js, PostgreSQL and Pix, Brazil's instant payment system, through Efí.",
      resultado:
        'A live store with Pix payments, order lookup by ticket and deliveries split among teams.',
      links: [
        { texto: 'Visit site', url: enderecos.cardapio },
        { texto: 'Code', url: gh('cardapio-teatro-diversao-sa') },
      ],
    },
    {
      imagem: 'barbearia-do-ze',
      nome: 'Barbearia do Zé',
      motivo:
        'Two barbers share the shop, but each has their own schedule and their own clients.',
      como: 'Node.js, Express and SQLite.',
      resultado:
        'Clients pick a barber and book in four steps. Each barber sees only their own dashboard.',
      links: [
        { texto: 'Visit site', url: enderecos.barbeariaDoZe },
        { texto: 'Code', url: gh('barbearia-do-z-') },
      ],
    },
    {
      imagem: 'naque-barber',
      nome: 'Naque Barber',
      motivo:
        'Booking a haircut without trading messages or waiting in line.',
      como: 'Node.js, Express and SQLite.',
      resultado:
        "Online booking, a dashboard for reordering the queue by dragging cards, and each client's visit history.",
      links: [
        { texto: 'Visit site', url: enderecos.naqueBarber },
        { texto: 'Code', url: gh('Naque-Barber') },
      ],
    },
    {
      imagem: 'sementinhas-da-fe',
      nome: 'Sementinhas da Fé',
      motivo:
        'Telling children Bible stories in a way they can play, not just listen to.',
      como: 'JavaScript and Node.js, as an installable web app (PWA).',
      resultado:
        'Ten stories across four worlds, with 40 playable scenes, prayers and narrated activities.',
      links: [
        { texto: 'Visit site', url: enderecos.sementinhas },
        { texto: 'Code', url: gh('Projeto---sementinha-da-F-') },
      ],
    },
  ],

  outros: [
    {
      nome: 'LGPD Guard',
      descricao:
        "Scans pull requests for exposed personal data and violations of the LGPD, Brazil's data protection law, comments on the code and blocks the merge in serious cases.",
      tecnologias: ['Python', 'RAG', 'GitHub Actions'],
      links: [{ texto: 'Code', url: gh('lgpd-guard') }],
    },
    {
      nome: 'GeoAjuda PB',
      descricao:
        'A collaborative map for locating people affected by floods in Paraíba, Brazil, with a reliability score for each report. It is a prototype.',
      tecnologias: ['Java 17', 'Spring Boot', 'React', 'PostGIS'],
      links: [{ texto: 'Code', url: gh('geoajuda') }],
    },
    {
      nome: 'Português por Lógica',
      descricao:
        'Teaches Portuguese grammar as reasoning, with a focus on Brazilian civil service exams. It shows the path to the answer, not just the answer.',
      tecnologias: ['Python', 'Streamlit', 'SQLite'],
      links: [{ texto: 'Code', url: gh('PORTUGU-S-POR-L-GICA') }],
    },
    {
      nome: 'Mapa 3D do Convento',
      descricao:
        'A 3D map for planning event decorations, with photos and videos at each spot.',
      tecnologias: ['JavaScript', 'Node.js'],
      links: [{ texto: 'Code', url: gh('mapa-eac') }],
    },
    {
      nome: 'Paraliturgia',
      descricao:
        'Sign-ups for a yearly retreat, with an admin dashboard.',
      tecnologias: ['Node.js', 'SQLite'],
      links: [{ texto: 'Code', url: gh('paraliturgia') }],
    },
  ],

  pesquisaIntro:
    'Studies and prototypes in software engineering and public health.',

  pesquisa: [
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
      nome: 'Access to public clinics in Campina Grande',
      descricao:
        'Estimated that 9,868 residents live more than 2 km from a clinic. With three new simulated clinics, that would drop to 7,359.',
      url: gh('colab-ubs'),
    },
  ],

  experiencias: [
    {
      empresa: 'PicPay',
      cargo: 'Software Engineer',
      periodo: '2026',
      modelo: 'Remote',
      detalhes: ['Built and improved solutions at a Brazilian digital bank.'],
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
      instituicao: 'IFPB, Campina Grande, Brazil',
      periodo: '2026 – 2027',
      explicacao:
        'At PPGTI, the graduate program at IFPB, I study software engineering with a focus on artificial intelligence: how to use AI to build better systems and solve real problems. My courses have included Data Science, Software Engineering, Geoprocessing, Entrepreneurship and Introduction to Scientific Research. That foundation lets me go from a research question to data analysis and on to a product people can use.',
    },
    {
      curso: 'Postgraduate program in Teaching for Vocational and Technological Education',
      instituicao: 'IFPB, Campina Grande, Brazil',
      periodo: '2025 – 2026',
      explicacao:
        'The DocentEPT program, on teaching methods and practice. I took it to teach technical content more clearly and help train new people in the field.',
    },
    {
      curso: 'Extension course in Digital Transformation Technologies',
      instituicao: 'Unisinos and Dell, remote',
      periodo: '2024',
      explicacao:
        'Nine months and 220 hours of training for consulting on digital service platforms, with projects in cybersecurity, data and applications, and multicloud infrastructure.',
    },
    {
      curso: 'Technology degree in Systems Analysis and Development',
      instituicao: 'Unicesumar, Campina Grande, Brazil',
      periodo: '2021 – 2024',
      explicacao:
        'My undergraduate degree, where I went deeper into programming, algorithms, data structures and object-oriented development.',
    },
    {
      curso: 'Technical diploma in Electrical and Electronic Systems',
      instituicao: 'SENAI PB, Campina Grande, Brazil',
      periodo: '2015 – 2017',
      explicacao:
        'Taken at Escola Stenio Lopes, with a grounding in electronics and automation that broadened my understanding of the basics of programming.',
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

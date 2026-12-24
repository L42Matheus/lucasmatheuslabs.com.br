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
    alemDoCodigo: 'Beyond code',
    tecnologias: 'Technologies and languages',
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
    "**I also do scientific research.** In my master's in Information Technology at IFPB, a federal institute in Paraíba, Brazil, I take real problems into research and turn the results into software. I have **two accepted research projects**, including Traduz Saúde, and more in progress. I also built LGPD Guard, which looks for personal data exposed in code, and have a study, not yet submitted, on access to public clinics in Campina Grande.",
    'In my free time, I turn ideas into products for the community around me: barbershops, theater groups and church gatherings.',
  ],

  alemDoCodigo: {
    intro:
      "I'm not only a software engineer. I'm also a student, a songwriter and a casual soccer player.",
    itens: [
      { nome: 'Music', descricao: 'I write songs in my spare time and play the guitar, the keyboard and the cavaquinho, a small Brazilian guitar.' },
      { nome: 'Soccer', descricao: 'I play whenever I have time to spare.' },
      { nome: 'English', descricao: 'I really enjoy studying the language, and I have done an exchange program abroad.' },
      { nome: 'At home', descricao: "I'm married and enjoy medieval films." },
    ],
  },

  introducao: [
    { rotulo: 'What I study', texto: 'Software engineering with a focus on artificial intelligence, always starting from a problem someone really has.' },
    { rotulo: 'How I work', texto: "I build complete systems, from the service running behind the scenes to the screen people use. I've worked on digital accounts, payments and an insurance company's portal." },
    { rotulo: 'Result', texto: 'Seven apps of my own online, for health, sports, theater, barbershops and church. I also have two accepted scientific research projects and more in progress.' },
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
    {
      imagem: 'detetives-do-sertao',
      alt: "The channel's characters in a small-town square in the sertão, following paw prints: an armadillo, a capybara with a magnifying glass, a donkey, a goat and a blue bird.",
      nome: 'Pequenos Detetives do Sertão',
      motivo:
        "Bringing children mystery and detective adventures set in the sertão, Brazil's dry northeastern backlands.",
      resultado:
        'A YouTube channel, in Portuguese, where five characters, a capybara, an armadillo, a donkey, a goat and a bird, follow the clues in each adventure.',
      links: [{ texto: 'Watch the channel', url: enderecos.detetivesDoSertao }],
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
      url: gh('APIDrift-SDD'),
      passos: [
        { rotulo: 'What I study', texto: "How to notice when an API's code stops doing what its contract promises, even with every test passing." },
        { rotulo: 'What I did', texto: 'A four-level checker, the last one using AI, that runs on every pull request to a Spring service.' },
        { rotulo: 'Result', texto: 'With AI, it caught all 12 mismatches in the experiment. The checks teams already tend to use caught 6.' },
      ],
    },
    {
      nome: 'EvoPolicy-SDD',
      url: gh('evopolicy-sdd'),
      passos: [
        { rotulo: 'What I study', texto: 'What happens when business rules change and the documents an AI agent relies on fall behind.' },
        { rotulo: 'What I did', texto: 'A checker that ties each rule to its document and blocks the change when the two disagree.' },
        { rotulo: 'Result', texto: 'In early tests, it caught 12 of 12 mismatches. Without it, the AI got 4 of 18 decisions wrong using outdated documents.' },
      ],
    },
    {
      nome: 'EvoSpec-UX',
      url: gh('evospec-ux'),
      passos: [
        { rotulo: 'What I study', texto: 'How to turn real usability problems into software requirements, with a person deciding on every change.' },
        { rotulo: 'What I did', texto: 'A prototype that goes from evidence to an AI proposal, human approval and accessibility tests.' },
        { rotulo: 'Result', texto: 'In the demo, it blocked a fix that wiped the form. The next version passed all 7 criteria.' },
      ],
    },
    {
      nome: 'Access to public clinics in Campina Grande',
      url: gh('colab-ubs'),
      passos: [
        { rotulo: 'What I study', texto: 'How many people in my city live far from a primary care clinic.' },
        { rotulo: 'What I did', texto: 'I matched the 2022 census with the public clinic registry across 791 areas and simulated where to open new ones.' },
        { rotulo: 'Result', texto: 'I estimated 9,868 residents living more than 2 km from a clinic. Three new ones would bring that to 7,359, a 25% drop. The study has not been submitted yet.' },
      ],
    },
  ],

  experiencias: [
    {
      empresa: 'PicPay',
      cargo: 'Software Engineer',
      periodo: '2026',
      modelo: 'Remote',
      passos: [
        { rotulo: 'What I did', texto: "Built and improved solutions at one of Brazil's largest digital banks." },
      ],
    },
    {
      empresa: 'Midway',
      cargo: 'Software Engineer',
      periodo: '2024 – 2026',
      modelo: 'Remote',
      passos: [
        { rotulo: 'Challenge', texto: 'Evolve a digital bank platform that must always be available, on the Digital Accounts team.' },
        { rotulo: 'What I did', texto: 'Microservices with Java 17, Spring Boot and AWS, event processing through messaging, and systems integration with Apache Camel.' },
        { rotulo: 'Result', texto: 'Events processed asynchronously and customers notified by push, SMS and email.' },
      ],
    },
    {
      empresa: 'Valtech',
      cargo: 'AEM Back-end Developer',
      periodo: '2022 – 2024',
      modelo: 'Remote',
      passos: [
        { rotulo: 'Challenge', texto: "Improve the experience of people using Prudential's Auto Service." },
        { rotulo: 'What I did', texto: 'REST APIs and back-end to front-end integration with Java, Adobe Experience Manager and Apache Sling, in contact with international clients.' },
        { rotulo: 'Result', texto: 'APIs integrated into the portal and a more efficient experience for users.' },
      ],
    },
    {
      empresa: 'Zup Innovation',
      cargo: 'Junior Back-end Developer',
      periodo: '2021 – 2022',
      modelo: 'Remote',
      passos: [
        { rotulo: 'Challenge', texto: 'Maintain and evolve a legacy payments system for Itaú, a Brazilian bank.' },
        { rotulo: 'What I did', texto: 'New features, fixes and regular testing, with Java, Spring Boot and AWS.' },
        { rotulo: 'Result', texto: 'My start as a developer, with the back-end and cloud foundation I took into later jobs.' },
      ],
    },
    {
      empresa: 'Unifacisa',
      cargo: 'IT Assistant',
      periodo: '2019 – 2021',
      modelo: 'On-site',
      passos: [
        { rotulo: 'What I did', texto: 'Helped users at the service desk, solved infrastructure problems and ran manual and automated tests.' },
      ],
    },
  ],

  formacao: [
    {
      curso: "Master's in Information Technology (in progress)",
      instituicao: 'IFPB, Campina Grande, Brazil',
      periodo: '2026 – 2027',
      passos: [
        { rotulo: 'What I study', texto: 'Software engineering with a focus on artificial intelligence, in the PPGTI program: how to use AI to build better systems and solve real problems.' },
        { rotulo: 'What I did', texto: 'I took courses such as Data Science, Software Engineering, Geoprocessing, Entrepreneurship and Introduction to Scientific Research, and applied them in prototypes and studies with public data.' },
        { rotulo: 'Result', texto: 'Two accepted scientific research projects, including Traduz Saúde, and more in progress. One study, not yet submitted, estimated how many residents of Campina Grande live far from a clinic.' },
      ],
    },
    {
      curso: 'Postgraduate program in Teaching for Vocational and Technological Education',
      instituicao: 'IFPB, Campina Grande, Brazil',
      periodo: '2025 – 2026',
      passos: [
        { rotulo: 'What I studied', texto: 'Teaching methods and practice, in the DocentEPT program.' },
        { rotulo: 'Result', texto: 'A clearer way to explain technical content and help train new people in the field.' },
      ],
    },
    {
      curso: 'Extension course in Digital Transformation Technologies',
      instituicao: 'Unisinos and Dell, remote',
      periodo: '2024',
      passos: [
        { rotulo: 'What I studied', texto: 'Innovation and digital transformation, with a focus on consulting for digital service platforms.' },
        { rotulo: 'What I did', texto: 'Projects in cybersecurity, data and applications, and multicloud infrastructure.' },
        { rotulo: 'Result', texto: '220 hours of training completed in nine months.' },
      ],
    },
    {
      curso: 'Technology degree in Systems Analysis and Development',
      instituicao: 'Unicesumar, Campina Grande, Brazil',
      periodo: '2021 – 2024',
      passos: [
        { rotulo: 'What I studied', texto: 'Programming, algorithms, data structures and object-oriented development.' },
        { rotulo: 'Result', texto: 'A degree completed while I was already working as a developer.' },
      ],
    },
    {
      curso: 'Technical diploma in Electrical and Electronic Systems',
      instituicao: 'SENAI PB, Campina Grande, Brazil',
      periodo: '2015 – 2017',
      passos: [
        { rotulo: 'What I studied', texto: 'Electronics and automation, at Escola Stenio Lopes.' },
        { rotulo: 'Result', texto: 'A view that joins hardware and software, and the grounding to understand the basics of programming.' },
      ],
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

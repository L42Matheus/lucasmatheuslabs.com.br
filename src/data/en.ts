// Textos do site em inglês. Ao mudar algo aqui, mude também em pt.ts.
import { enderecos, gh, type Textos } from './tipos';

export const en: Textos = {
  idioma: 'en',
  caminho: '/en/',
  outroIdioma: { texto: 'Português', caminho: '/', idioma: 'pt-BR' },
  imagem: '/share.png',

  rotulos: {
    continueLendo: 'Keep reading',
    pular: 'Skip to content',
    menu: 'Main',
    tocarMusica: 'Play music',
    pausarMusica: 'Pause music',
    musica: 'Music',
    sobre: 'About',
    curriculo: 'Résumé',
    projetos: 'Projects',
    contato: 'Contact',
    verProjetos: 'See projects',
    verExemplo: 'See a translated report',
    outrosEstudos: 'Other studies',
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
      "I'm a master's student in Information Technology at IFPB, with a postgraduate specialization in Teaching for Vocational and Technological Education. In my free time, I build apps for problems I see up close: the weekly pickup game, the barbershop's bookings, the medical report nobody understands.",
  },

  sobre: [
    "I'm a software engineer, a **master's student at IFPB** and a **specialist in Teaching for Vocational and Technological Education**. I have worked in development since 2021. I started out in IT in 2019, doing support at Unifacisa in Campina Grande, Brazil. After that I worked at Zup, Valtech, Midway and PicPay.",
    "**I also do scientific research.** In my master's in Information Technology at IFPB, a federal institute in Paraíba, Brazil, I take real problems into research and turn the results into software. I have **accepted research, including Traduz Saúde and LGPD Guard**, and more in progress. I also study and keep up with what's new in the market, in artificial intelligence and in scientific research.",
    'In my free time, I turn ideas into products for the community around me: barbershops, theater groups and church gatherings.',
  ],

  alemDoCodigo: {
    intro:
      "I'm not only a software engineer. I'm also a student, a songwriter and a casual soccer player.",
    itens: [
      {
        foto: 'musica',
        alt: 'Lucas smiling and playing the guitar next to a woman with long hair.',
        nome: 'Music',
        descricao: 'I write my own songs and play the guitar, the piano and the cavaquinho, a small Brazilian guitar.',
        link: { antes: 'I also play with', texto: '@ministerio.renascercg', url: enderecos.ministerio },
      },
      {
        foto: 'futebol',
        alt: 'Lucas wearing a medal and holding a trophy on an indoor court, next to a man in a cap.',
        nome: 'Soccer',
        descricao: 'Pickup soccer is my break from code, and sometimes it even comes with a trophy. The mess of organizing those games led me to build QuemJoga.',
      },
      {
        foto: 'londres',
        alt: 'Lucas next to a red telephone box, with Big Ben in the background.',
        nome: 'English',
        descricao: 'I really enjoy studying the language, and I did an exchange program in London.',
      },
      {
        foto: 'casamento',
        alt: 'Lucas and the bride standing back to back on their wedding day.',
        nome: 'At home',
        descricao: "I'm married and enjoy medieval films.",
      },
      {
        foto: 'cachorros',
        alt: 'Collage of three dogs: one black and tan with upright ears, one brindle and one white.',
        nome: 'Dogs',
        descricao: 'Three companions who never miss a chance to play.',
      },
      {
        foto: 'cachorro-morcego',
        alt: 'A white dog wearing a black bat mask.',
        nome: 'The real Bruce Wayne',
        descricao: "It isn't me, but I have my suspicions about this one.",
      },
    ],
  },

  introducao: [
    { rotulo: 'What I study', texto: 'Software engineering with a focus on artificial intelligence, always starting from a problem someone really has.' },
    { rotulo: 'How I work', texto: "I build complete systems, from the service running behind the scenes to the screen people use. I've worked on digital accounts, payments and an insurance company's portal." },
    { rotulo: 'Result', texto: 'My own apps online, for health, sports, theater, barbershops and church. I also have accepted scientific research and more in progress.' },
  ],

  especialidades: [
    {
      nome: 'Back end and microservices',
      descricao:
        'Java, Kotlin, Spring Boot, REST APIs, asynchronous messaging and systems integration with Apache Camel.',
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
    { nome: 'Languages', descricao: 'Native Portuguese and B2 English, studying to reach the advanced level.' },
  ],

  projetosIntro:
    'The problem behind each one, the technologies I used and what came out of it.',

  traduzSaude: {
    imagem: 'traduz-saude',
    nome: 'Traduz Saúde',
    selo: 'Paper published at SEMISH 2026',
    motivo:
      'Medical reports and prescriptions use terms many people do not understand, right when they are worried about their own health.',
    como: 'Python, FastAPI, React and Claude. The system reads PDFs, images or text and removes personal data.',
    resultado:
      'Patients get a summary, a detailed explanation and a glossary in plain Portuguese. The paper was published at SEMISH 2026, a seminar of the Brazilian Computer Society. It does not replace a medical appointment.',
    links: [
      { texto: 'Open the app', url: enderecos.traduzSaude },
      { texto: 'Read the paper (in Portuguese)', url: 'https://doi.org/10.5753/semish.2026.23117' },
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

  lgpdGuard: {
    imagem: 'lgpd-guard-en',
    alt: 'Illustration of an LGPD Guard report: two high-severity problems in the code and the merge blocked.',
    nome: 'LGPD Guard',
    selo: 'Paper published at SEMISH 2026',
    motivo: "Personal data, such as ID numbers and passwords, can leak through code and violate the LGPD, Brazil's data protection law.",
    como: 'Python, RAG and GitHub Actions. The tool checks every pull request with fixed rules and AI, consulting the articles of the law.',
    resultado: 'It comments on the pull request with what it found and blocks the merge in serious cases. It works with Java, Python, JavaScript and TypeScript.',
    links: [{ texto: 'Read the paper (in Portuguese)', url: 'https://doi.org/10.5753/semish.2026.21832' }],
  },

  quemjoga: {
    imagem: 'quemjoga-computador',
    nome: 'QuemJoga',
    motivo:
      'Organizing the pickup game on WhatsApp was a mess: several lists at once, messages lost in the chat and nobody quite sure who was playing. Then someone still had to split the teams and collect the money from each player.',
    como: 'Python, FastAPI, React and PostgreSQL.',
    resultado:
      "A live app for soccer, volleyball and basketball, with attendance, teams, payments, live scores and each player's history.",
    links: [
      { texto: 'Visit site', url: enderecos.quemjoga },
    ],
  },

  casos: [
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
  ],

  outros: [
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

  pesquisaIntro: 'My studies in software engineering and artificial intelligence.',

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
  ],

  experiencias: [
    {
      empresa: 'PicPay',
      cargo: 'Software Engineer',
      periodo: '2026',
      modelo: 'Remote',
      passos: [
        { rotulo: 'Challenge', texto: 'Give sellers more clarity and control, on the team behind the app for businesses.' },
        { rotulo: 'What I did', texto: 'I worked with Kotlin and other technologies on the sales channels: Tap on Phone, payment links, POS and Smart POS. I also worked on the sales simulator for card machines.' },
        { rotulo: 'Result', texto: 'Before charging a card, sellers can simulate the sale and see how much they will pay in fees and how much they will receive.' },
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
        { rotulo: 'Challenge', texto: "Improve the user experience in projects for two clients: Prudential, with Auto Service, and Infinite Electronics, Inc., an international project in the United States." },
        { rotulo: 'What I did', texto: 'REST APIs and back-end to front-end integration with Java, Adobe Experience Manager and Apache Sling, in contact with international clients.' },
        { rotulo: 'Result', texto: 'Integrated APIs and a more efficient experience for users, at both Prudential and Infinite Electronics.' },
      ],
    },
    {
      empresa: 'Zup Innovation',
      cargo: 'Mid-level Back-end Developer',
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
        { rotulo: 'Challenge', texto: 'Keep the systems and infrastructure people used every day up and running.' },
        { rotulo: 'What I did', texto: 'I worked on the service desk and help desk, handled incidents and escalated to level 3, the development team, whatever needed a change in the system. I also ran manual and automated tests.' },
        { rotulo: 'Result', texto: 'Problems solved at the desk or handed to the people who could fix them, and experience with incidents that I took into development.' },
      ],
    },
  ],

  formacao: [
    {
      curso: "Master's in Information Technology (in progress)",
      instituicao: 'IFPB, João Pessoa, Brazil',
      periodo: '2026 – 2027',
      passos: [
        { rotulo: 'What I study', texto: 'Software engineering with a focus on artificial intelligence, in the PPGTI program: how to use AI to build better systems and solve real problems.' },
        { rotulo: 'What I did', texto: 'I took courses such as Data Science, Software Engineering, Geoprocessing, Entrepreneurship and Introduction to Scientific Research, and applied them in my research and prototypes.' },
        { rotulo: 'Result', texto: 'Accepted scientific research, including Traduz Saúde and LGPD Guard, and more in progress.' },
      ],
    },
    {
      curso: 'Postgraduate program in Teaching for Vocational and Technological Education',
      instituicao: 'IFPB, Cabedelo campus, Brazil',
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

  blogIntro: 'What I learn from building my projects, explained simply.',

  contato: 'Want to talk about a project, a job or research? Write to me.',
  mensagemWhatsapp: 'Hi, Lucas! I found you through your portfolio.',
};

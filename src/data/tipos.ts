// Tipos e endereços usados pelos textos em português (pt.ts) e em inglês (en.ts).

export interface Link {
  texto: string;
  url: string;
}

/** Projeto com tela: o motivo, como foi feito e o resultado. */
export interface Caso {
  /** Nome da imagem em src/assets/, sem a extensão. */
  imagem: string;
  /** Descrição da imagem, quando ela não é uma tela do app. */
  alt?: string;
  nome: string;
  motivo: string;
  como?: string;
  resultado: string;
  links: Link[];
}

/** Foto e legenda da parte "Além do código". */
export interface Momento {
  /** Nome da foto em src/assets/, sem a extensão. */
  foto: string;
  alt: string;
  nome: string;
  descricao: string;
  /** Frase com link, mostrada depois da descrição. */
  link?: { antes: string; texto: string; url: string };
}

/** Projeto sem tela, mostrado em uma linha. */
export interface Projeto {
  nome: string;
  descricao: string;
  tecnologias: string[];
  links: Link[];
}

export interface Formacao {
  curso: string;
  instituicao: string;
  periodo: string;
  /** Aparece quando a pessoa clica na formação. */
  passos: Passo[];
}

/** Exemplo animado do Traduz Saúde. */
export interface Traducao {
  aviso: string;
  tituloLaudo: string;
  tituloSimples: string;
  /** Trechos entre [colchetes] são dados pessoais e somem; entre {chaves} são termos do glossário. */
  laudo: string[];
  simples: string[];
  dica: string;
  glossario: Record<string, string>;
  repetir: string;
}

/** Uma etapa da explicação: o que estudei, o que fiz ou o resultado. */
export interface Passo {
  rotulo: string;
  texto: string;
}

export interface Pesquisa {
  nome: string;
  url: string;
  passos: Passo[];
}

export interface Experiencia {
  empresa: string;
  cargo: string;
  periodo: string;
  modelo: string;
  passos: Passo[];
}

export const gh = (repo: string) => `https://github.com/L42Matheus/${repo}`;

export const enderecos = {
  email: 'lmatheus.tome@gmail.com',
  whatsapp: 'https://wa.me/5583981607920',
  linkedin: 'https://www.linkedin.com/in/lucas-matheus-984736293/',
  github: 'https://github.com/L42Matheus',
  quemjoga: 'https://www.quemjogasport.com.br/',
  traduzSaude: 'https://traduz-saude-app.up.railway.app/',
  teatro: 'https://teatro-e-diversao-sa.up.railway.app/',
  cardapio: 'https://cardapio-teatro-e-diversao-sa.up.railway.app/',
  barbeariaDoZe: 'https://barbeariadoze.up.railway.app/',
  naqueBarber: 'https://naque-barber.up.railway.app/',
  detetivesDoSertao: 'https://www.youtube.com/@detetivesdosertao',
  ministerio: 'https://www.instagram.com/ministerio.renascercg',
  sementinhas: 'https://sementinhas-da-fe-production.up.railway.app/',
};

export interface Textos {
  idioma: 'pt-BR' | 'en';
  /** Endereço desta versão e da versão no outro idioma. */
  caminho: string;
  outroIdioma: { texto: string; caminho: string; idioma: string };
  imagem: string;
  rotulos: {
    continueLendo: string;
    pular: string;
    menu: string;
    tocarMusica: string;
    pausarMusica: string;
    musica: string;
    sobre: string;
    curriculo: string;
    projetos: string;
    contato: string;
    verProjetos: string;
    verExemplo: string;
    outrosEstudos: string;
    sobreMim: string;
    tecnologias: string;
    alemDoCodigo: string;
    oQueFaco: string;
    experiencia: string;
    formacao: string;
    cursosTitulo: string;
    projetosTitulo: string;
    pesquisa: string;
    outros: string;
    motivo: string;
    como: string;
    resultado: string;
    foto: string;
    /** Texto alternativo das telas; {nome} vira o nome do projeto. */
    tela: string;
    telaCelular: string;
  };
  perfil: { nome: string; titulo: string; resumo: string; frase: string; apresentacao: string };
  /** Trechos entre **asteriscos** aparecem em destaque. */
  sobre: string[];
  alemDoCodigo: { intro: string; itens: Momento[] };
  introducao: Passo[];
  especialidades: { nome: string; descricao: string }[];
  projetosIntro: string;
  lgpdGuard: Caso & { selo: string };
  traduzSaude: Caso & { selo: string; exemplo: Traducao };
  quemjoga: Caso;
  casos: Caso[];
  outros: Projeto[];
  pesquisaIntro: string;
  pesquisa: Pesquisa[];
  experiencias: Experiencia[];
  formacao: Formacao[];
  cursos: string[];
  blogIntro: string;
  contato: string;
  mensagemWhatsapp: string;
}

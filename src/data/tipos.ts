// Tipos e endereços usados pelos textos em português (pt.ts) e em inglês (en.ts).

export interface Link {
  texto: string;
  url: string;
}

export interface Projeto {
  nome: string;
  descricao: string;
  tecnologias: string[];
  links: Link[];
}

export interface Item {
  nome: string;
  descricao: string;
  url: string;
}

export interface Experiencia {
  empresa: string;
  cargo: string;
  periodo: string;
  modelo: string;
  detalhes: string[];
}

export const gh = (repo: string) => `https://github.com/L42Matheus/${repo}`;

export const enderecos = {
  email: 'lmatheus.tome@gmail.com',
  linkedin: 'https://www.linkedin.com/in/lucas-matheus-984736293/',
  github: 'https://github.com/L42Matheus',
  quemjoga: 'https://www.quemjogasport.com.br/',
};

export interface Textos {
  idioma: 'pt-BR' | 'en';
  /** Endereço desta versão e da versão no outro idioma. */
  caminho: string;
  outroIdioma: { texto: string; caminho: string; idioma: string };
  imagem: string;
  rotulos: {
    pular: string;
    menu: string;
    sobre: string;
    curriculo: string;
    cursos: string;
    projetos: string;
    contato: string;
    verProjetos: string;
    sobreMim: string;
    oQueFaco: string;
    experiencia: string;
    formacao: string;
    cursosTitulo: string;
    projetosTitulo: string;
    pesquisa: string;
    comunidade: string;
    foto: string;
    telaComputador: string;
    telaCelular: string;
  };
  perfil: { nome: string; titulo: string; resumo: string; frase: string; apresentacao: string };
  sobre: string[];
  especialidades: { nome: string; descricao: string }[];
  destaque: Projeto;
  projetos: Projeto[];
  pesquisaIntro: string;
  pesquisa: Item[];
  comunidade: Item[];
  experiencias: Experiencia[];
  formacao: { curso: string; instituicao: string; periodo: string }[];
  cursos: string[];
  contato: string;
}

// Cada artigo é um arquivo .md em src/pages/blog/ (português) ou src/pages/en/blog/ (inglês).
// Para publicar outro, copie um deles e mude o começo do arquivo: a lista se atualiza sozinha.
import type { MarkdownInstance } from 'astro';

export interface DadosDoArtigo {
  idioma: 'pt-BR' | 'en';
  titulo: string;
  resumo: string;
  /** Ano, mês e dia, como 2026-12-24. */
  data: string;
  /** Endereço do mesmo artigo no outro idioma. */
  outro: string;
}

const arquivos = import.meta.glob<MarkdownInstance<DadosDoArtigo>>(['../pages/blog/*.md', '../pages/en/blog/*.md']);

/** Artigos de um idioma, do mais novo para o mais antigo. */
export async function listarArtigos(idioma: string) {
  const todos = await Promise.all(Object.values(arquivos).map((abrir) => abrir()));
  return todos
    .filter((a) => a.frontmatter.idioma === idioma)
    .map((a) => ({ ...a.frontmatter, caminho: `${a.url}/` }))
    .sort((a, b) => String(b.data).localeCompare(String(a.data)) || a.caminho.localeCompare(b.caminho));
}

# lucasmatheuslabs.com.br

Portfólio de Lucas Matheus. Site estático feito com [Astro](https://astro.build).

## Rodar no computador

Precisa do Node.js 22.23.4 ou mais recente.

```sh
npm install
npm run dev      # abre em http://localhost:4321
npm run build    # confere os tipos e gera o site em dist/
```

## Atualizar o conteúdo

Todos os textos ficam em `src/data/site.ts`: frase de abertura, currículo, cursos, projetos e contato. As imagens do QuemJoga ficam em `src/assets/`, e a imagem que aparece ao compartilhar o link é `public/compartilhar.png`.

## Publicar

`npm run build` gera arquivos estáticos em `dist/`, que servem em qualquer hospedagem. O domínio está definido em `astro.config.mjs`.

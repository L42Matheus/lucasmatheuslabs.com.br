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

O site tem duas versões: português em `/` e inglês em `/en/`. Quem abre `/` com o navegador em outro idioma vai para `/en/`, e a escolha feita no botão fica guardada. Os textos ficam em `src/data/pt.ts` e `src/data/en.ts`: frase de abertura, currículo, cursos, projetos e contato. Ao mudar um, mude o outro. A foto de perfil e as telas dos projetos ficam em `src/assets/`, e a imagem que aparece ao compartilhar o link é `public/compartilhar.png` (`share.png` na versão em inglês).

## Trocar a música

O botão no topo toca `public/noturno.mp3`, uma trilha original gerada por `scripts/trilha.py`. Para usar outra, substitua o arquivo por uma música sua ou com licença para uso público.

## Escrever no blog

Cada artigo é um arquivo `.md`: `src/pages/blog/` em português e `src/pages/en/blog/` em inglês. Copie um dos que já existem e mude o começo (título, resumo, data e o endereço da outra versão). A lista na página inicial se atualiza sozinha.

## Publicar

O `Dockerfile` gera o site e o serve com o Caddy (`Caddyfile`). O Railway usa os dois a cada merge na `main`. O endereço oficial está em `astro.config.mjs`; enquanto o domínio não estiver no ar, a variável `SITE_URL` do serviço diz qual endereço usar.

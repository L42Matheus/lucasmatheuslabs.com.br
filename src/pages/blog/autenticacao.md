---
layout: ../../components/Artigo.astro
idioma: pt-BR
titulo: "Autenticação: o que acontece depois da senha"
resumo: Senha, token, cookie e sessão, explicados com as decisões que tomei no login do QuemJoga.
data: 2026-12-24
outro: /en/blog/authentication/
---

Digitar a senha é a parte fácil do login. O trabalho começa depois: como o sistema lembra quem você é, por quanto tempo, e o que acontece se alguém copiar o seu acesso.

Precisei responder a isso no QuemJoga, o app que criei para organizar rachas. Estas são as regras que segui.

## Autenticação e autorização

Os nomes são parecidos, mas as perguntas são diferentes.

- **Autenticação:** quem é você?
- **Autorização:** o que você pode fazer?

Um jogador e o organizador do racha fazem o mesmo login. Só o organizador pode mexer nas cobranças. O servidor precisa conferir as duas coisas em cada pedido, porque esconder um botão na tela não impede ninguém de chamar a API direto.

## Nunca guarde a senha

O banco guarda só um hash, o resultado de uma conta que não dá para desfazer. No login, o sistema refaz a conta e compara.

Para senhas, use um algoritmo feito para ser lento, como bcrypt ou Argon2. A lentidão quase não se nota em um login, mas atrapalha muito quem tenta bilhões de combinações com um banco vazado.

## Dois tokens, dois papéis

Depois da senha, o app recebe duas credenciais:

1. O **token de acesso** acompanha cada pedido e dura pouco. No QuemJoga, são 15 minutos.
2. O **token de renovação** serve só para pedir um novo token de acesso. Ele dura mais e fica mais protegido.

Se alguém copia o token de acesso, o estrago tem hora para acabar. E quem usa o app não precisa digitar a senha a cada 15 minutos.

O token de acesso costuma ser um JWT. Ele é assinado, mas não é secreto: qualquer pessoa com o token consegue ler o que está dentro. Nunca coloque ali uma senha ou um dado pessoal.

## Como proteger a renovação

O token de renovação é o mais valioso, então recebe mais cuidado:

- Fica em um cookie `HttpOnly`, que o JavaScript da página não consegue ler, e `Secure`, que só viaja por conexão segura.
- O banco guarda apenas o hash dele, como faz com a senha.
- A cada renovação, ele é trocado por um novo.

A troca traz uma vantagem. Se um token antigo aparece de novo, é sinal de que alguém pode ter feito uma cópia, e a sessão é encerrada.

Aqui também mora uma pegadinha: duas abas abertas podem renovar quase ao mesmo tempo. Sem uma pequena tolerância, o sistema confunde a segunda aba com um invasor e desconecta a pessoa.

## Sair precisa ser sair de verdade

Apagar o token do navegador não basta, porque uma cópia dele continuaria funcionando. No QuemJoga, cada sessão existe no servidor. Quando a pessoa sai, a sessão é cancelada lá, e o acesso para na hora.

## Para levar

Use senhas com hash lento, acesso curto, renovação protegida e sessões que o servidor possa cancelar. E, sempre que der, use uma biblioteca conhecida e testada: segurança não é lugar para inventar a própria criptografia.

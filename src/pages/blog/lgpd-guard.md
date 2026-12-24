---
layout: ../../components/Artigo.astro
idioma: pt-BR
titulo: Como achar dados pessoais vazando no código antes do merge
resumo: O que aprendi criando o LGPD Guard, uma ferramenta que revisa cada pull request com regras fixas e IA.
data: 2026-12-24
outro: /en/blog/lgpd-guard/
---

Um vazamento de dado pessoal pode começar em uma linha que parece inofensiva. Um exemplo:

```java
log.info("Criando usuário com CPF: " + usuario.getCpf());
```

A linha ajuda a achar um erro, passa na revisão e vai para produção. A partir daí, o CPF de cada cliente fica gravado nos logs, onde muita gente da equipe consegue ler.

A LGPD, a lei brasileira de proteção de dados, pede no artigo 46 que as empresas protejam os dados pessoais contra acesso não autorizado. O difícil é lembrar disso em cada mudança de código. Criei o LGPD Guard para que essa conferência aconteça sozinha.

## Como funciona

1. Alguém abre um pull request, o pedido para juntar o código novo ao projeto.
2. A ferramenta lê só as linhas que foram adicionadas.
3. Regras fixas procuram problemas conhecidos.
4. Uma IA analisa o que foi encontrado, com trechos da LGPD como apoio.
5. O resultado vira um comentário no pull request. Se uma regra acha um caso grave, o merge é bloqueado.

Olhar só o que mudou faz diferença. Quem abriu o pull request recebe o aviso enquanto ainda lembra do código, e não uma lista de mil problemas antigos.

## A primeira camada: regras

As regras são expressões regulares, padrões que procuram um texto. Esta é uma versão simplificada da que encontra o CPF no log:

```python
r"(log\.|print|console\.).*(cpf|email|senha|telefone)"
```

Outras regras procuram senha escrita direto no código, endereço sem HTTPS e dado pessoal montado dentro de uma consulta SQL. Cada uma aponta o artigo da lei, a gravidade e uma sugestão de correção.

Regras são rápidas, baratas e sempre dão a mesma resposta. Mas elas leem letras, sem entender o que o código faz.

## Onde as regras erram

O repositório tem um arquivo de exemplo com problemas de propósito. Rodando só as regras nele, os limites aparecem.

**Alarme falso.** Esta linha está certa, porque o CPF já foi mascarado, e mesmo assim a regra reclama:

```java
log.info("Atualizando usuário CPF: " + cpfMascarado);
```

**Problema que passa.** Aqui o CPF vai para um serviço de estatísticas, e a regra não percebe. O envio está dividido em várias linhas, e ela lê uma linha por vez:

```java
analyticsClient.track("user_created", Map.of(
    "cpf", usuario.getCpf(),
    "email", usuario.getEmail()
));
```

## A segunda camada: IA com a lei na mão

Para julgar casos assim, é preciso entender o contexto. É aí que entra o modelo de linguagem.

Perguntar direto para a IA traz um risco: ela pode citar um artigo que não existe. Por isso uso RAG, uma técnica que busca primeiro os trechos da LGPD mais ligados ao caso e os entrega junto com a pergunta. A resposta passa a ter uma fonte que dá para conferir.

Isso diminui o risco de erro, mas não acaba com ele. Então a decisão ficou dividida: **a IA comenta e as regras bloqueiam**. Um bloqueio precisa ser previsível, e a mesma mudança não pode passar hoje e falhar amanhã.

## O que a pesquisa mostrou

O LGPD Guard virou um [artigo no SEMISH 2026](https://doi.org/10.5753/semish.2026.21832), que escrevi com três colegas. Avaliamos a ferramenta em três repositórios de código aberto, dois deles de sistemas do governo brasileiro em uso.

Os resultados são preliminares. Eles indicam que a camada de IA pode complementar as regras e ajudar a encontrar possíveis violações que elas não veem.

## Para levar

Você não precisa de IA para começar. Procure por `cpf`, `email` e `senha` perto de `log` e `print` no seu projeto, e veja o que aparece. Depois transforme essa busca em uma verificação automática.

E lembre que uma ferramenta assim aponta riscos. Dizer se a empresa cumpre a lei continua sendo trabalho de pessoas, com apoio jurídico.

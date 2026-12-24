---
layout: ../../components/Artigo.astro
idioma: pt-BR
titulo: Cache para não pagar duas vezes pela mesma resposta
resumo: Como o Traduz Saúde guarda as respostas da IA, e as três perguntas que faço antes de usar cache em qualquer sistema.
data: 2026-12-24
outro: /en/blog/cache/
---

O Traduz Saúde explica laudos médicos em linguagem simples. Cada tradução chama um modelo de IA, e cada chamada custa dinheiro e alguns segundos de espera. Se a pessoa atualiza a página ou envia o mesmo laudo de novo, não faz sentido pagar e esperar outra vez.

É para isso que serve o cache: guardar uma resposta pronta para usar de novo.

## Como funciona

1. O laudo chega ao sistema, já sem os dados pessoais.
2. O sistema cria uma chave a partir do conteúdo e do tipo de documento.
3. Se já existe uma resposta com essa chave, ela volta na hora.
4. Se não existe, o sistema chama a IA, guarda a resposta e devolve para a pessoa.

Esta é a ideia em Python, simplificada:

```python
def traduzir(texto, tipo):
    chave = sha256(f"{tipo}:{texto}".encode()).hexdigest()

    resposta = cache.get(chave)
    if resposta is None:
        resposta = chamar_ia(texto, tipo)
        cache.set(chave, resposta)

    return resposta
```

A chave é um hash, uma espécie de impressão digital do texto. O mesmo laudo gera sempre a mesma chave. Se uma vírgula mudar, a chave muda também.

## Três perguntas antes de usar cache

**Por quanto tempo a resposta continua certa?** No Traduz Saúde, ela vale por uma hora. O preço de uma ação muda em segundos, e a lista de estados do Brasil quase nunca muda. Esse prazo é o TTL, sigla em inglês para tempo de vida.

**O que acontece quando o espaço acaba?** Um cache sem limite cresce até derrubar o servidor. O nosso guarda até 100 respostas e, quando enche, descarta a mais antiga.

**De quem é essa resposta?** Este é o erro mais perigoso. Se a resposta depende de quem está logado, o usuário precisa fazer parte da chave. Sem isso, uma pessoa pode ver os dados de outra.

## Memória ou Redis?

O cache do Traduz Saúde fica na memória do próprio servidor. É simples, rápido e não exige mais nada. O limite aparece quando o sistema passa a rodar em vários servidores, porque cada um teria o seu cache, sem saber dos outros.

Nesse caso, o caminho comum é o Redis, um banco em memória que todos os servidores consultam. Por isso o código usa uma interface: dá para trocar a memória pelo Redis sem mexer no resto do sistema.

## O cuidado com IA

Com IA existe um detalhe a mais. Se eu melhoro a instrução enviada ao modelo, as respostas guardadas continuam sendo as antigas até o prazo vencer. Uma boa saída é colocar a versão da instrução e o nome do modelo na chave. Mudou um deles, a chave muda, e a resposta nova aparece na hora.

## Para levar

Comece pelo que é caro, lento e se repete. Defina um prazo, um limite e uma chave que inclua tudo o que muda a resposta. E meça quantas vezes o cache acerta: se quase nunca acerta, ele só está ocupando espaço.

O Traduz Saúde também virou [artigo no SEMISH 2026](https://doi.org/10.5753/semish.2026.23117).

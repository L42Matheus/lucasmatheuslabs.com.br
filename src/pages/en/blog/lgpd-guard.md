---
layout: ../../../components/Artigo.astro
idioma: en
titulo: How to catch personal data leaking in code before the merge
resumo: What I learned building LGPD Guard, a tool that reviews every pull request with fixed rules and AI.
data: 2026-12-24
outro: /blog/lgpd-guard/
---

A personal data leak can start with a line that looks harmless. For example:

```java
log.info("Creating user with CPF: " + user.getCpf());
```

The CPF is Brazil's individual taxpayer number. This line helps track down a bug, gets through review and goes to production. From then on, every customer's CPF is stored in the logs, where many people on the team can read it.

Article 46 of the LGPD, Brazil's data protection law, requires companies to protect personal data from unauthorized access. The hard part is remembering that on every code change. I built LGPD Guard so that this check happens on its own.

## How it works

1. Someone opens a pull request, asking to add new code to the project.
2. The tool reads only the lines that were added.
3. Fixed rules look for known problems.
4. An AI model analyzes what was found, with excerpts from the LGPD as support.
5. The result becomes a comment on the pull request. If a rule finds a serious case, the merge is blocked.

Looking only at what changed makes a difference. The person who opened the pull request gets the warning while the code is still fresh in their mind, rather than a list of a thousand old problems.

## The first layer: rules

The rules are regular expressions, patterns that search for text. This is a simplified version of the one that finds a CPF in a log:

```python
r"(log\.|print|console\.).*(cpf|email|password|phone)"
```

Other rules look for passwords written directly in the code, addresses without HTTPS and personal data pasted into an SQL query. Each one points to the article of the law, the severity and a suggested fix.

Rules are fast, cheap and always give the same answer. But they read letters, without understanding what the code does.

## Where rules get it wrong

The repository has a sample file with problems on purpose. Running only the rules on it shows their limits. The names below are translated.

**False alarm.** This line is fine, because the CPF has already been masked, and the rule complains anyway:

```java
log.info("Updating user CPF: " + maskedCpf);
```

**A problem that slips through.** Here the CPF goes to an analytics service, and the rule doesn't notice. The call is split across several lines, and the rule reads one line at a time:

```java
analyticsClient.track("user_created", Map.of(
    "cpf", user.getCpf(),
    "email", user.getEmail()
));
```

## The second layer: AI with the law at hand

Judging cases like these takes context. That is where the language model comes in.

Asking the AI directly carries a risk: it may cite an article that doesn't exist. That is why I use RAG, a technique that first finds the excerpts of the LGPD most related to the case and hands them over with the question. The answer then has a source you can check.

This lowers the risk of mistakes, but doesn't remove it. So the decision is split: **the AI comments and the rules block**. A block has to be predictable, and the same change can't pass today and fail tomorrow.

## What the research showed

LGPD Guard became [a paper at SEMISH 2026](https://doi.org/10.5753/semish.2026.21832), written in Portuguese with three colleagues. We evaluated the tool on three open source repositories, two of them Brazilian government systems in production.

The results are preliminary. They suggest that the AI layer can complement the rules and help find possible violations that the rules miss.

## Takeaway

You don't need AI to get started. Search your project for `email`, `phone` and `password` near `log` and `print`, and see what comes up. Then turn that search into an automatic check.

And remember that a tool like this points out risks. Deciding whether a company complies with the law is still a job for people, with legal support.

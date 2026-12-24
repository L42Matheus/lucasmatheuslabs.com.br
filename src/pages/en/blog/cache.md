---
layout: ../../../components/Artigo.astro
idioma: en
titulo: Caching, so you don't pay twice for the same answer
resumo: How Traduz Saúde stores AI answers, and the three questions I ask before adding a cache to any system.
data: 2026-12-24
outro: /blog/cache/
---

Traduz Saúde explains medical reports in plain language. Each translation calls an AI model, and each call costs money and a few seconds of waiting. If someone refreshes the page or sends the same report again, it makes no sense to pay and wait a second time.

That is what a cache is for: keeping an answer ready to use again.

## How it works

1. The report reaches the system with personal data already removed.
2. The system builds a key from the content and the type of document.
3. If there is already an answer under that key, it comes back right away.
4. If not, the system calls the AI, stores the answer and returns it.

Here is the idea in Python, simplified:

```python
def translate(text, kind):
    key = sha256(f"{kind}:{text}".encode()).hexdigest()

    answer = cache.get(key)
    if answer is None:
        answer = call_ai(text, kind)
        cache.set(key, answer)

    return answer
```

The key is a hash, a kind of fingerprint of the text. The same report always produces the same key. Change one comma and the key changes too.

## Three questions before adding a cache

**How long does the answer stay right?** In Traduz Saúde, it is valid for one hour. A stock price changes in seconds, while a list of countries hardly ever does. This period is called the TTL, or time to live.

**What happens when space runs out?** A cache with no limit grows until it takes the server down. Ours holds up to 100 answers and, when full, drops the oldest one.

**Whose answer is it?** This is the most dangerous mistake. If the answer depends on who is logged in, the user has to be part of the key. Otherwise, one person may see another person's data.

## Memory or Redis?

The Traduz Saúde cache lives in the server's own memory. It is simple, fast and needs nothing else. The limit shows up when the system runs on several servers, because each one would have its own cache and know nothing about the others.

The usual next step is Redis, an in-memory database that every server can query. That is why the code uses an interface: memory can be swapped for Redis without touching the rest of the system.

## A detail about AI

AI adds one more detail. If I improve the prompt sent to the model, the stored answers are still the old ones until they expire. A good way out is to put the prompt version and the model name in the key. When either one changes, the key changes and the new answer shows up right away.

## Takeaway

Start with what is expensive, slow and repeated. Set a lifetime, a size limit and a key that includes everything that changes the answer. Then measure how often the cache hits: if it almost never does, it is only taking up space.

Traduz Saúde also became [a paper at SEMISH 2026](https://doi.org/10.5753/semish.2026.23117), written in Portuguese.

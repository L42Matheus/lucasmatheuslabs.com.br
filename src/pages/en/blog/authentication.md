---
layout: ../../../components/Artigo.astro
idioma: en
titulo: "Authentication: what happens after the password"
resumo: Passwords, tokens, cookies and sessions, explained through the decisions I made for the QuemJoga login.
data: 2026-12-24
outro: /blog/autenticacao/
---

Typing the password is the easy part of logging in. The work starts afterwards: how the system remembers who you are, for how long, and what happens if someone copies your access.

I had to answer that in QuemJoga, the app I built to organize pickup games. These are the rules I followed.

## Authentication and authorization

The names look alike, but the questions are different.

- **Authentication:** who are you?
- **Authorization:** what are you allowed to do?

A player and the game's organizer log in the same way. Only the organizer can manage payments. The server has to check both things on every request, because hiding a button on the screen doesn't stop anyone from calling the API directly.

## Never store the password

The database stores only a hash, the result of a calculation that can't be undone. At login, the system repeats the calculation and compares.

For passwords, use an algorithm designed to be slow, such as bcrypt or Argon2. You barely notice it in a single login, but it gets in the way of anyone trying billions of combinations against a leaked database.

## Two tokens, two jobs

After the password, the app receives two credentials:

1. The **access token** goes with every request and is short-lived. In QuemJoga, it lasts 15 minutes.
2. The **refresh token** is only used to ask for a new access token. It lasts longer and is better protected.

If someone copies the access token, the damage has an end time. And people using the app don't have to type their password every 15 minutes.

The access token is often a JWT. It is signed, but it isn't secret: anyone holding the token can read what is inside. Never put a password or personal data in it.

## Protecting the refresh token

The refresh token is the most valuable one, so it gets more care:

- It lives in an `HttpOnly` cookie, which the page's JavaScript can't read, and `Secure`, which only travels over a secure connection.
- The database stores only its hash, as it does with the password.
- Each time it is used, it is replaced with a new one.

Replacing it brings an advantage. If an old token shows up again, someone may have made a copy, and the session is closed.

There is a catch, too: two open tabs may refresh at almost the same time. Without a small tolerance, the system mistakes the second tab for an intruder and logs the person out.

## Logging out has to mean it

Deleting the token from the browser isn't enough, because a copy of it would keep working. In QuemJoga, every session exists on the server. When someone logs out, the session is cancelled there and access stops right away.

## Takeaway

Use slow password hashes, short-lived access, a protected refresh token and sessions the server can cancel. And whenever you can, use a well-known, tested library: security is no place to invent your own cryptography.

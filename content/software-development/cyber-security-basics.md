---
title: Cyber security basics
summary: What you protect, how apps get broken into, and the habits that stop most of it.
---

> [!aha] Security is a building, not a lock. A steel front door does nothing if a back window is open, and attackers only need to find one window.

## Three things to protect

| Goal | Meaning | It fails when |
|---|---|---|
| **Confidentiality** | Only the right people can read it | A score list is shared with "anyone with the link" |
| **Integrity** | Only the right people can change it | A student edits their own grade |
| **Availability** | It works when needed | The site is flooded and nobody can sign up |

Ask these three about anything you build.

## Two different questions

| Question | Name | Example |
|---|---|---|
| Who are you? | **Authentication** | Signing in |
| What may you do? | **Authorization** | Can this user delete that post? |

Many apps check the first and forget the second. If `/orders/1001` shows your order, try to imagine someone typing `/orders/1002`. The server must check the owner on every request.

> [!warn] Hiding a button is not security. Anyone can send the request without your page.

## Think before you defend

You cannot protect everything equally. Answer four questions first. This is called **threat modelling**.

| Question | Example: a class sign-up site |
|---|---|
| What is worth stealing? | Names, phone numbers, admin account |
| Who might try? | A bored classmate, a bot, a scammer |
| How could they get in? | Sign-in form, public link, a stolen laptop |
| What would hurt most? | The contact list becoming public |

| Word | Meaning |
|---|---|
| **Vulnerability** | A weak spot, like an unlocked window |
| **Threat** | Someone or something that could use it |
| **Risk** | How likely it is, times how bad it would be |
| **Exploit** | The method that uses the weak spot |
| **Patch** | The fix |
| **Zero-day** | A hole with no fix available yet |

Most attacks are not aimed at you personally. Bots scan the whole internet and take whatever is open.

## Malware

| Type | What it does |
|---|---|
| Virus or worm | Copies itself to other files or machines |
| Trojan | Looks useful, such as a free game, and hides something else |
| Ransomware | Locks your files and demands payment. Backups are the way out |
| Spyware or keylogger | Watches what you type |
| Infostealer | Grabs saved passwords and browser sessions |
| Botnet | Your device quietly joins an army used to attack others |

## Tricking people (social engineering)

| Trick | How it looks |
|---|---|
| Phishing | A fake email or page that asks you to sign in |
| Smishing and vishing | The same by SMS or phone call |
| Pretexting | A believable story: "I am from IT, I need your password" |
| Baiting | A found USB drive, a "free" download |
| Tailgating | Walking through a door behind someone with a card |

They all push you to act before you think. Stop, then check by a route **you** choose.

## How apps get broken into

| Attack | What happens | Stop it with |
|---|---|---|
| SQL injection | Typed text becomes a database command | Placeholders, see [Databases](chapter.html#software-development/databases) |
| Cross-site scripting (XSS) | Typed text runs as code in another visitor's browser | `textContent`, or a framework that escapes for you |
| Broken access control | Changing an ID shows someone else's data | Check the owner on the server |
| Leaked secrets | An API key is pushed to GitHub and used by strangers | `.env` plus `.gitignore` |
| Password guessing | A bot tries thousands of passwords | Rate limits, slow hashing, two-step sign-in |
| Old libraries | A known hole in a package you installed | Update, and run `npm audit` |
| Phishing | A person is tricked into handing over access | Habits, see [Staying safe online](chapter.html#how-computers-work/staying-safe-online) |

## XSS in two lines

```
// unsafe: a comment containing HTML is run by the browser
box.innerHTML = comment;

// safe: shown as plain text
box.textContent = comment;
```

## Staying signed in

After sign-in, the server gives the browser a **session** cookie or a token. Whoever holds it is treated as you, even without the password. So protect it:

| Setting | Effect |
|---|---|
| `HttpOnly` | Page scripts cannot read the cookie |
| `Secure` | Sent only over HTTPS |
| `SameSite` | Limits sending it with requests from other sites |
| Expiry and sign-out | A stolen session stops working |

**CSRF** (cross-site request forgery) is another site making your signed-in browser send a request you did not mean to. `SameSite` cookies and CSRF tokens stop it, and frameworks usually include this.

## Uploads and requests

- Limit file size and type, rename uploads, and never run an uploaded file
- Add **rate limits** to sign-in, reset and OTP requests
- Give the same message for "wrong email" and "wrong password", so nobody learns which accounts exist
- Use HTTPS everywhere
- Keep logs of sign-ins and admin actions, and keep passwords and tokens **out** of the logs

## Layers

Assume one protection will fail, and put another behind it. This is **defence in depth**.

| Layer | Example |
|---|---|
| People | Know the common tricks |
| Account | Unique password and two-step sign-in |
| Device | Updates and screen lock |
| Network | Change the router's default password |
| App | Input checks and permission checks |
| Data | Encryption and **backups** |

## Rules for anything you build

- Never trust input, including hidden fields, cookies and URLs
- Check permission on the server
- Give each account and key the **least** access it needs
- Never write your own encryption or password storage, see [Encryption and hashing](chapter.html#how-computers-work/encryption-and-hashing)
- Do not collect data you do not need: it cannot leak if you never had it
- Do not show raw error messages to visitors

## If a secret leaks

1. **Revoke** the key and make a new one. This comes first.
2. Check the logs for use you do not recognise.
3. Then remove it from the code. Deleting the line is not enough, because Git keeps history and bots scan public repositories quickly.

> [!warn] Only test systems you own or have written permission to test. "I was just checking" is not permission.

## Practise legally

| Place | What you get |
|---|---|
| [OWASP Top 10](https://owasp.org/www-project-top-ten/) | The most important web app risks |
| [PortSwigger Web Security Academy](https://portswigger.net/web-security) | Free labs built to be attacked |
| [picoCTF](https://picoctf.org) | Beginner capture-the-flag puzzles |

In Thailand, getting into a computer system or its data without permission is an offence under the Computer Crime Act, even if you take nothing. If you find a hole, tell the owner privately and do not look further.

## Try it

1. Take a project of yours and answer the three goals for it.
2. Search it for `innerHTML` and for keys written in the code.
3. Run `npm audit` in a project that has packages.

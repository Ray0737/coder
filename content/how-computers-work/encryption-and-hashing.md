---
title: Encryption and hashing
summary: Symmetric and asymmetric encryption, SHA hashes, digital signatures and how HTTPS uses them.
---

> [!aha] Encryption can be opened again with the right key. Hashing is one way: you cannot open it, only compare.

## Three things that look alike

| | Purpose | Needs a key | Can be reversed |
|---|---|---|---|
| Encoding (Base64, UTF-8) | Change the format | No | Yes, by anyone |
| Encryption (AES, RSA) | Keep it secret | Yes | Yes, with the right key |
| Hashing (SHA-256) | Fingerprint of data | No | No |

> [!warn] Base64 is **not** protection. Anyone can decode it.

## Symmetric: one key

The same key locks and unlocks, like a house key.

```
message ──[ key ]──> scrambled ──[ same key ]──> message
```

It is fast, and good for large files. The problem is how to give the other person the key safely. The usual choice is **AES**.

## Asymmetric: a pair of keys

You have a **public key**, which anyone may have, and a **private key**, which only you keep. Think of an open padlock you hand out: anyone can snap it shut, only you can open it.

| Job | Sender uses | Receiver uses |
|---|---|---|
| Send a secret to Ann | Ann's **public** key | Ann's **private** key |
| Ann signs a file | Ann's **private** key | Ann's **public** key checks it |

A **digital signature** shows who made the data and that it was not changed. It does not hide the data. Common systems are **RSA** and **elliptic curve** keys such as Ed25519 (signing) and X25519 (agreeing on a key).

Your SSH key for GitHub is such a pair: GitHub gets the `.pub` file, you keep the other.

> [!warn] **Unverified rumour, checked 8 December 2026.** Posts since late November 2026 claim that an AI lab has cracked 2048-bit RSA, and Elon Musk said he had heard it too. No method, paper or broken 2048-bit key has been published. Treat it as a rumour, not a fact, and check newer reports. Background: [Ticker News](https://tickernews.co/elon-musks-rumours-about-ai-lab-cracking-rsa-2048-remain-unproven/), [Tom's Hardware](https://www.tomshardware.com/tech-industry/cyber-security/anthropic-paper-leaves-rsa-encryption-intact-as-global-cybersecurity-panic-intensifies-november-30-study-addresses-theoretical-attacks-on-post-quantum-algorithms).

RSA could still be replaced in the future, for example because large quantum computers would break it. New **post-quantum** standards such as ML-KEM and ML-DSA already exist. Keep your software updated so you get safer methods when they arrive.

## Hashing

A hash turns any data into a short fixed-length value. The same input always gives the same result, and a tiny change gives a completely different one.

```python
import hashlib
print(hashlib.sha256(b"hello").hexdigest())
print(hashlib.sha256(b"Hello").hexdigest())
```

| Name | Today |
|---|---|
| SHA-256, SHA-512 (the SHA-2 family) | Widely used |
| SHA-3 | Newer standard |
| MD5, SHA-1 | Broken for security, do not use for it |

Use it to check a download: compare the file's hash with the one on the official page.

## Passwords

A site should store a **hash** of your password, not the password. Plain SHA-256 is too fast, so attackers can try enormous numbers of guesses. Use a slow password hash made for the job: **Argon2id**, **scrypt** or **bcrypt**. A random **salt** for each user makes equal passwords look different.

## Salt, up close

Without salt, two people with the password `sunshine` get the same hash. An attacker can compute hashes of common passwords once and match them against everyone.

| User | Salt | Stored hash |
|---|---|---|
| Ann | `k3F9...` | hash of salt and `sunshine`, one value |
| Boss | `Qx72...` | hash of salt and `sunshine`, a different value |

A salt is **random, different for each user and not secret**. It is stored beside the hash. It does not make a weak password strong.

A **pepper** is an extra secret shared by all passwords and kept outside the database, so a stolen database alone is not enough. It is optional and does not replace salt.

## Argon2id

Argon2id is made to be slow and to use a lot of memory, which makes mass guessing expensive.

| Setting | Controls |
|---|---|
| Memory | RAM used for each guess |
| Time (iterations) | How many passes |
| Parallelism | How many lanes at once |

Install with `pip install argon2-cffi`:

```python
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError

ph = PasswordHasher()                 # sensible defaults, salt added for you
stored = ph.hash("correct horse")     # save this whole string

try:
    ph.verify(stored, "correct horse")
    print("signed in")
except VerifyMismatchError:
    print("wrong password")
```

The stored string looks like this. It carries the settings and salt, so you need no extra columns:

```
$argon2id$v=19$m=65536,t=3,p=4$<salt>$<hash>
```

Without installing anything, Python has `scrypt` built in:

```python
import hashlib, hmac, os

salt = os.urandom(16)
def h(password):
    return hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1)

stored = h("correct horse")
print(hmac.compare_digest(stored, h("correct horse")))   # True
print(hmac.compare_digest(stored, h("wrong")))           # False
```

In a real system, save the salt and the settings with each hash.

## PEM key files

**PEM** is a text format for keys and certificates: Base64 between two marker lines.

```
-----BEGIN PUBLIC KEY-----
MCowBQYDK2VwAyEA...
-----END PUBLIC KEY-----
```

| First line says | Contents | Share it? |
|---|---|---|
| `BEGIN PUBLIC KEY` | Public key | Yes |
| `BEGIN CERTIFICATE` | Public key plus identity, signed by an authority | Yes |
| `BEGIN PRIVATE KEY` | Private key, not encrypted | **Never** |
| `BEGIN ENCRYPTED PRIVATE KEY` | Private key locked with a passphrase | **Never** |
| `BEGIN OPENSSH PRIVATE KEY` | Private key made by `ssh-keygen` | **Never** |

The extension does not tell you what is inside: `.pem`, `.key` and `.crt` are all used. Read the first line.

Make a pair with OpenSSL, which comes with Git Bash and Linux:

```bash
openssl genpkey -algorithm ed25519 -out private.pem
openssl pkey -in private.pem -pubout -out public.pem
```

Add `-aes-256-cbc` to the first command to protect the private key with a passphrase.

| Look | SSH public key (`.pub`) | PEM public key |
|---|---|---|
| Starts with | `ssh-ed25519 AAAA...` | `-----BEGIN PUBLIC KEY-----` |
| Used for | SSH login, GitHub | TLS, tokens, many libraries |

> [!warn] A cloud server often gives you a `.pem` private key to log in with. Keep it out of Git, add `*.pem` to `.gitignore`, and on Linux or macOS run `chmod 600 key.pem`. If it leaks, replace it.

## HMAC: a hash with a key

An **HMAC** mixes a secret key into a hash. Only someone with the key can produce or check it. LINE signs webhook requests this way, so your server can tell they really came from LINE.

## How HTTPS puts them together

1. The server shows a **certificate**, signed by an authority your device trusts.
2. Browser and server use asymmetric methods to agree on a fresh shared key.
3. All the data then uses fast symmetric encryption.

> [!warn] Do not invent your own encryption. Use a well known library and its recommended settings.

## Try it

1. Run the code above and compare the two results.
2. You want to send Ann a secret. Which key do you use?
3. Why can a website that emails you your old password not be storing it properly?

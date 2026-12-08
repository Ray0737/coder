---
title: การเข้ารหัสและ hashing
summary: การเข้ารหัสแบบ symmetric และ asymmetric, hash แบบ SHA, digital signature และ HTTPS ใช้มันอย่างไร
---

> [!aha] การเข้ารหัส (encryption) เปิดกลับได้ด้วย key ที่ถูก ส่วน hashing ไปทางเดียว เปิดไม่ได้ ได้แค่เปรียบเทียบ

## สามอย่างที่ดูคล้ายกัน

| | จุดประสงค์ | ต้องใช้ key | ย้อนกลับได้ |
|---|---|---|---|
| Encoding (Base64, UTF-8) | เปลี่ยนรูปแบบ | ไม่ | ได้ ใครก็ทำได้ |
| Encryption (AES, RSA) | เก็บเป็นความลับ | ใช่ | ได้ ด้วย key ที่ถูก |
| Hashing (SHA-256) | ลายนิ้วมือของข้อมูล | ไม่ | ไม่ได้ |

> [!warn] Base64 **ไม่ใช่**การป้องกัน ใครก็ decode ได้

## Symmetric: key เดียว

key เดียวกันใช้ทั้งล็อกและปลด เหมือนกุญแจบ้าน

```
message ──[ key ]──> scrambled ──[ same key ]──> message
```

เร็ว และเหมาะกับไฟล์ใหญ่ ปัญหาคือจะส่ง key ให้อีกฝั่งอย่างปลอดภัยอย่างไร ตัวที่ใช้กันทั่วไปคือ **AES**

## Asymmetric: key หนึ่งคู่

มี **public key** ที่ใครมีก็ได้ และ **private key** ที่เก็บไว้คนเดียว นึกถึงแม่กุญแจเปิดค้างที่แจกออกไป ใครก็กดปิดได้ แต่มีคุณคนเดียวที่ไขได้

| งาน | คนส่งใช้ | คนรับใช้ |
|---|---|---|
| ส่งความลับให้ Ann | **public** key ของ Ann | **private** key ของ Ann |
| Ann เซ็นไฟล์ | **private** key ของ Ann | **public** key ของ Ann ใช้ตรวจ |

**digital signature** แสดงว่าใครสร้างข้อมูลและข้อมูลไม่ถูกแก้ ไม่ได้ซ่อนข้อมูล ระบบที่ใช้บ่อยคือ **RSA** และ key แบบ **elliptic curve** เช่น Ed25519 (เซ็น) และ X25519 (ตกลง key ร่วมกัน)

SSH key สำหรับ GitHub ก็เป็นคู่แบบนี้: GitHub ได้ไฟล์ `.pub` คุณเก็บอีกไฟล์ไว้

> [!warn] **ข่าวลือที่ยังไม่ได้รับการยืนยัน ตรวจเมื่อ 8 ธันวาคม 2026** ตั้งแต่ปลายพฤศจิกายน 2026 มีโพสต์อ้างว่าห้องวิจัย AI แห่งหนึ่งเจาะ RSA ขนาด 2048 bit ได้ และ Elon Musk บอกว่าเคยได้ยินเช่นกัน ยังไม่มีการเผยแพร่วิธีการ งานวิจัย หรือ key 2048 bit ที่ถูกเจาะ ให้ถือว่าเป็นข่าวลือ ไม่ใช่ข้อเท็จจริง และติดตามรายงานที่ใหม่กว่า อ่านเพิ่ม: [Ticker News](https://tickernews.co/elon-musks-rumours-about-ai-lab-cracking-rsa-2048-remain-unproven/), [Tom's Hardware](https://www.tomshardware.com/tech-industry/cyber-security/anthropic-paper-leaves-rsa-encryption-intact-as-global-cybersecurity-panic-intensifies-november-30-study-addresses-theoretical-attacks-on-post-quantum-algorithms)

ในอนาคต RSA อาจถูกแทนที่ เช่น เพราะ quantum computer ขนาดใหญ่จะเจาะได้ มาตรฐาน **post-quantum** ใหม่อย่าง ML-KEM และ ML-DSA มีแล้ว ให้ update ซอฟต์แวร์อยู่เสมอเพื่อให้ได้วิธีที่ปลอดภัยกว่าเมื่อมาถึง

## Hashing

hash เปลี่ยนข้อมูลใดๆ เป็นค่าสั้นความยาวคงที่ input เดิมให้ผลเดิมเสมอ เปลี่ยนนิดเดียวได้ผลต่างกันโดยสิ้นเชิง

```python
import hashlib
print(hashlib.sha256(b"hello").hexdigest())
print(hashlib.sha256(b"Hello").hexdigest())
```

| ชื่อ | ปัจจุบัน |
|---|---|
| SHA-256, SHA-512 (ตระกูล SHA-2) | ใช้กันแพร่หลาย |
| SHA-3 | มาตรฐานใหม่กว่า |
| MD5, SHA-1 | ถูกเจาะแล้วในแง่ความปลอดภัย อย่าใช้เพื่อการนี้ |

ใช้ตรวจไฟล์ที่ดาวน์โหลด: เทียบ hash ของไฟล์กับค่าบนหน้าเว็บทางการ

## Password

เว็บควรเก็บ **hash** ของ password ไม่ใช่ตัว password SHA-256 เฉยๆ เร็วเกินไป คนร้ายจึงลองเดาได้จำนวนมหาศาล ให้ใช้ password hash แบบช้าที่ออกแบบมาเพื่องานนี้: **Argon2id**, **scrypt** หรือ **bcrypt** การใส่ **salt** สุ่มให้แต่ละคนทำให้ password เหมือนกันดูต่างกัน

## Salt แบบละเอียด

ถ้าไม่มี salt คนสองคนที่ใช้ password `sunshine` จะได้ hash เดียวกัน คนร้ายคำนวณ hash ของ password ยอดนิยมครั้งเดียว แล้วเทียบกับทุกคนได้

| ผู้ใช้ | Salt | hash ที่เก็บ |
|---|---|---|
| Ann | `k3F9...` | hash ของ salt กับ `sunshine` ได้ค่าหนึ่ง |
| Boss | `Qx72...` | hash ของ salt กับ `sunshine` ได้อีกค่าที่ต่างกัน |

salt เป็นค่า**สุ่ม ต่างกันในแต่ละคน และไม่ใช่ความลับ** เก็บไว้ข้าง hash มันไม่ได้ทำให้ password อ่อนกลายเป็นแข็งแรง

**pepper** คือความลับเพิ่มที่ใช้ร่วมกันทุก password และเก็บไว้นอก database ขโมย database อย่างเดียวจึงไม่พอ เป็นทางเลือกเสริม ใช้แทน salt ไม่ได้

## Argon2id

Argon2id ออกแบบให้ช้าและใช้ memory มาก การเดาจำนวนมหาศาลจึงแพง

| ค่าตั้ง | ควบคุม |
|---|---|
| Memory | RAM ที่ใช้ต่อการเดาหนึ่งครั้ง |
| Time (iterations) | จำนวนรอบ |
| Parallelism | จำนวนช่องที่ทำพร้อมกัน |

ติดตั้งด้วย `pip install argon2-cffi`:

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

ข้อความที่เก็บหน้าตาแบบนี้ มีค่าตั้งและ salt อยู่ในตัว ไม่ต้องมีคอลัมน์เพิ่ม:

```
$argon2id$v=19$m=65536,t=3,p=4$<salt>$<hash>
```

ถ้าไม่อยากติดตั้งอะไร Python มี `scrypt` มาให้:

```python
import hashlib, hmac, os

salt = os.urandom(16)
def h(password):
    return hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1)

stored = h("correct horse")
print(hmac.compare_digest(stored, h("correct horse")))   # True
print(hmac.compare_digest(stored, h("wrong")))           # False
```

ในระบบจริง ให้เก็บ salt และค่าตั้งไว้กับ hash ของแต่ละคน

## ไฟล์ key แบบ PEM

**PEM** คือรูปแบบข้อความสำหรับ key และ certificate: Base64 อยู่ระหว่างบรรทัดเครื่องหมายสองบรรทัด

```
-----BEGIN PUBLIC KEY-----
MCowBQYDK2VwAyEA...
-----END PUBLIC KEY-----
```

| บรรทัดแรกเขียนว่า | ข้างใน | แชร์ได้ไหม |
|---|---|---|
| `BEGIN PUBLIC KEY` | public key | ได้ |
| `BEGIN CERTIFICATE` | public key พร้อมตัวตน เซ็นโดยหน่วยงานรับรอง | ได้ |
| `BEGIN PRIVATE KEY` | private key ที่ไม่ได้เข้ารหัส | **ห้าม** |
| `BEGIN ENCRYPTED PRIVATE KEY` | private key ที่ล็อกด้วย passphrase | **ห้าม** |
| `BEGIN OPENSSH PRIVATE KEY` | private key ที่ `ssh-keygen` สร้าง | **ห้าม** |

นามสกุลไฟล์ไม่ได้บอกว่าข้างในคืออะไร: ใช้ทั้ง `.pem`, `.key` และ `.crt` ให้อ่านบรรทัดแรก

สร้างคู่ key ด้วย OpenSSL ซึ่งมากับ Git Bash และ Linux:

```bash
openssl genpkey -algorithm ed25519 -out private.pem
openssl pkey -in private.pem -pubout -out public.pem
```

เพิ่ม `-aes-256-cbc` ในคำสั่งแรกเพื่อป้องกัน private key ด้วย passphrase

| หน้าตา | SSH public key (`.pub`) | PEM public key |
|---|---|---|
| ขึ้นต้นด้วย | `ssh-ed25519 AAAA...` | `-----BEGIN PUBLIC KEY-----` |
| ใช้กับ | SSH login, GitHub | TLS, token, library หลายตัว |

> [!warn] cloud server มักให้ private key ไฟล์ `.pem` ไว้ login อย่าใส่ลง Git เพิ่ม `*.pem` ใน `.gitignore` และบน Linux หรือ macOS รัน `chmod 600 key.pem` ถ้ารั่วให้เปลี่ยนใหม่

## HMAC: hash ที่มี key

**HMAC** ผสม key ลับเข้าไปใน hash คนที่มี key เท่านั้นจึงสร้างหรือตรวจได้ LINE เซ็น request ของ webhook ด้วยวิธีนี้ server ของคุณจึงรู้ว่ามาจาก LINE จริง

## HTTPS รวมทุกอย่างอย่างไร

1. server แสดง **certificate** ที่เซ็นโดยหน่วยงานที่เครื่องคุณเชื่อถือ
2. browser กับ server ใช้วิธี asymmetric ตกลง key ร่วมอันใหม่
3. จากนั้นข้อมูลทั้งหมดใช้การเข้ารหัส symmetric ที่เร็ว

> [!warn] อย่าคิดวิธีเข้ารหัสเอง ใช้ library ที่เป็นที่รู้จักและค่าตั้งที่แนะนำ

## ลองทำ

1. รัน code ด้านบนแล้วเทียบผลสองบรรทัด
2. อยากส่งความลับให้ Ann ต้องใช้ key ไหน
3. ทำไมเว็บที่ส่ง password เดิมของคุณกลับมาทาง email จึงแปลว่าเก็บไม่ถูกวิธี

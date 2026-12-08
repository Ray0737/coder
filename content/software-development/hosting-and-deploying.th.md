---
title: Hosting และการ deploy
summary: เว็บไซต์ไปอยู่ที่ไหนได้ push กลายเป็นหน้าจริงอย่างไร และต้องตรวจอะไรก่อนแชร์ link
---

> [!aha] hosting คือการเช่าคอมที่ไม่เคยหลับ คนอื่นจึงเข้าถึงโปรเจกต์ของคุณได้

## เลือกตามสิ่งที่สร้าง

| คุณสร้าง | ชนิด hosting | ตัวอย่าง |
|---|---|---|
| ไฟล์ static อย่างเดียว | Static host | GitHub Pages, Vercel, Netlify, Cloudflare Pages |
| front end กับ function ฝั่ง server เล็กๆ | Serverless | Vercel, Netlify, Cloudflare Workers |
| server ที่ต้องรันตลอด | App platform | Render, Railway, Fly.io |
| ควบคุมเครื่องเองทั้งหมด | Virtual server (VPS) | DigitalOcean, AWS EC2 |
| database | Managed database | Supabase, Neon, MongoDB Atlas |

แผนฟรี ข้อจำกัด และราคาเปลี่ยนบ่อย อ่านหน้าปัจจุบันของผู้ให้บริการก่อนพึ่งพา

## จาก push ถึงขึ้นจริง

static host และ serverless ส่วนมากทำขั้นเดียวกัน:

1. sign in ด้วย GitHub แล้วเลือก repository
2. ตั้งคำสั่ง build และ output folder ถ้าโปรเจกต์ต้อง build
3. ใส่ environment variable ในค่าตั้งของ host ไม่ใช่ใน code
4. Deploy

หลังจากนั้น push เข้า main branch มักอัปเดตเว็บจริง หลาย host สร้างที่อยู่ **preview** ให้ทุก pull request ด้วย

## ชื่อ domain

| ส่วน | หน้าที่ |
|---|---|
| ที่อยู่ฟรีจาก host | พอสำหรับงานห้อง |
| domain ของตัวเอง | ซื้อจาก registrar ต่ออายุทุกปี |
| DNS record | ชี้ชื่อไปที่ host |
| ใบรับรอง HTTPS | เข้ารหัสการเชื่อมต่อ host มักตั้งให้ |

## ตรวจก่อนแชร์

- เปิดบนโทรศัพท์ได้
- ไม่มี key หรือ password ใน code หรือใน browser
- พิมพ์ที่อยู่ผิดแล้วมีหน้าที่ช่วยได้
- ตั้งกฎการเข้าถึง database แล้ว
- รู้ว่า log อยู่ไหน และย้อน version อย่างไร
- ถ้ามีโอกาสเสียเงิน ตั้งเพดานหรือการแจ้งเตือนค่าใช้จ่ายแล้ว

> [!warn] เอาขึ้น online คือเปิดสู่สาธารณะ อย่าเผยแพร่ชื่อ รูป หรือข้อมูลของคนอื่นโดยไม่ได้รับอนุญาต

## ไปต่อทางไหน

| หัวข้อ | ค้นคำว่า |
|---|---|
| Container | Docker |
| การ sign in | OAuth |
| ความเร็ว | Caching, CDN, Lighthouse |
| ความปลอดภัย | OWASP Top 10 |
| ระบบใหญ่ขึ้น | System design |

## ลองทำ

1. เอาหน้า counter ใน folder นี้ขึ้น static host
2. แก้ข้อความ push แล้วดูหน้าจริงอัปเดต

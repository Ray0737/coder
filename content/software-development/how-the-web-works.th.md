---
title: เว็บทำงานอย่างไร
summary: client, server, request และ response และ front end, back end, database ทำอะไร
---

> [!aha] เว็บคือการถามและตอบ browser ถาม server ที่ไหนสักแห่งตอบ

## ร้านอาหาร

| ร้านอาหาร | เว็บ | หน้าที่ |
|---|---|---|
| โต๊ะและเมนู | **Front end** (browser) | สิ่งที่เห็นและกด |
| พนักงานเสิร์ฟ | **API** | ส่ง order และอาหาร |
| ครัว | **Back end** (server) | ใช้กฎและลงมือทำ |
| ตู้เย็นและห้องเก็บของ | **Database** | เก็บของไว้ใช้ทีหลัง |

## เกิดอะไรขึ้นเมื่อเปิดหน้าเว็บ

```
You type https://example.com
   │
   ├─ 1. DNS: turn the name into an IP address
   ├─ 2. Browser sends a request:  GET /
   ├─ 3. Server sends a response:  200 OK + HTML
   └─ 4. Browser draws it, then asks for CSS, JavaScript and images
```

`https` แปลว่าการคุยถูกเข้ารหัส

## Method และ status code

| Method | ความหมาย |
|---|---|
| `GET` | อ่านข้อมูล |
| `POST` | สร้างหรือส่งข้อมูล |
| `PUT`, `PATCH` | แทนที่หรือแก้ข้อมูล |
| `DELETE` | ลบข้อมูล |

| Code | ความหมาย |
|---|---|
| `200` | สำเร็จ |
| `301`, `302` | ย้ายแล้ว ไปที่อยู่อื่น |
| `400` | request ของคุณผิด |
| `401`, `403` | ยังไม่ sign in หรือไม่มีสิทธิ์ |
| `404` | หาไม่เจอ |
| `500` | server พัง |

code ที่ขึ้นต้นด้วย `4` ให้ดูที่ request ขึ้นต้นด้วย `5` ให้ดูที่ server

## Static หรือ dynamic

| | Static site | Web app ที่มี back end |
|---|---|---|
| หน้าเว็บ | ส่งไฟล์ตามที่มี | สร้างหรือเติมข้อมูลตาม request |
| ต้องมี database | ไม่ | ส่วนมากต้องมี |
| เหมาะกับ | portfolio, โน้ต, เอกสาร | บัญชีผู้ใช้ ซื้อของ ข้อมูลร่วมกัน |
| ความยาก | ต่ำ | สูงกว่า |

เว็บนี้ส่วนใหญ่เป็น static: ไฟล์บทเรียนถูกส่งมาที่ browser และโน้ตของคุณเก็บใน browser

## ดูด้วยตาตัวเอง

กด `F12` เปิดแท็บ **Network** แล้ว reload แต่ละบรรทัดคือหนึ่ง request คลิกดู method, status และ response

## ลองทำ

1. เปิดแท็บ Network ที่เว็บไหนก็ได้แล้วนับ request
2. เข้าที่อยู่ที่ไม่มีจริง แล้วหา status code

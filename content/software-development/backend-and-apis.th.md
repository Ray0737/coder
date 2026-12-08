---
title: Backend และ API
summary: ฝั่ง server ทำอะไร API เล็กๆ ที่รันได้จริง และกฎที่ทำให้ปลอดภัย
---

> [!aha] API คือเมนูอาหาร บอกว่าสั่งอะไรได้และจะได้อะไรกลับมา

## back end มีไว้ทำอะไร

- เก็บความลับ เช่น API key
- ตรวจว่าผู้ใช้เป็นใครและทำอะไรได้
- อ่านและเขียน database
- ทำงานที่ไว้ใจ browser ไม่ได้ เช่น เรื่องราคา

## API เล็กๆ ด้วย Node.js ล้วน

save เป็น `server.js`:

```js
const http = require('node:http');

http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/api/hello') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'Hello' }));
    return;
  }
  res.writeHead(404);
  res.end('Not found');
}).listen(3000);
```

```bash
node server.js
```

เปิด `http://localhost:3000/api/hello` คำว่า `localhost` คือคอมของคุณเอง เพื่อนจึงเข้าไม่ได้ กด `Ctrl+C` เพื่อหยุด

front end เรียกใช้แบบนี้:

```js
const res = await fetch('/api/hello');
if (!res.ok) throw new Error(res.status);
const data = await res.json();
```

ที่อยู่แบบสั้นอย่างนี้ใช้ได้เมื่อหน้าเว็บมาจาก server เดียวกัน

## คำศัพท์

| คำ | ความหมาย |
|---|---|
| Endpoint | ที่อยู่หนึ่งของ API เช่น `/api/hello` |
| JSON | รูปแบบข้อความที่ใช้ส่งข้อมูลเป็นปกติ |
| REST | สไตล์ที่นิยม: ที่อยู่บอกว่าสิ่งใด method บอกว่าทำอะไร |
| Webhook | service อื่นเรียก endpoint **ของคุณ** เมื่อมีเหตุการณ์ เหมือนที่ LINE ทำกับ chatbot |
| Authentication | คุณคือใคร |
| Authorization | คุณทำอะไรได้ |
| Environment variable | ค่าตั้งหรือความลับที่เก็บไว้นอก code |

## กฎความปลอดภัย

> [!warn] ทุกอย่างจาก browser ปลอมได้ ต้องตรวจซ้ำที่ server แม้ form จะตรวจแล้ว

| กฎ | เพราะอะไร |
|---|---|
| key อยู่ที่ server ใน environment variable | อะไรที่ส่งไป browser อ่านได้หมด |
| ห้ามเก็บ password เป็นข้อความตรงๆ | ใช้บริการ sign in หรือ library ที่พิสูจน์แล้ว |
| ตรวจสิทธิ์ทุก request | ซ่อนปุ่มไม่ได้หยุด request |
| จำกัดความถี่การเรียกของผู้ใช้ | กันการใช้ในทางผิดและบิลที่ไม่คาดคิด |

## ลองทำ

1. เพิ่ม `/api/time` ที่คืนเวลาปัจจุบัน
2. เรียกที่อยู่ที่ไม่ได้กำหนด แล้วดู status ในแท็บ Network

---
title: Database (ฐานข้อมูล)
summary: ตารางและ document, SQL สองสามบรรทัด และจะเลือกที่เก็บข้อมูลอย่างไร
---

> [!aha] database เก็บข้อมูลไว้หลังโปรแกรมปิด และให้หลายคนใช้พร้อมกันได้

## สองตระกูลหลัก

| | SQL (relational) | NoSQL (มักเป็น document) |
|---|---|---|
| รูปร่าง | ตารางมีแถวและคอลัมน์ | record คล้าย JSON |
| กฎ | โครงสร้างตายตัว เชื่อมตารางกันได้ | โครงสร้างยืดหยุ่น |
| ตัวอย่าง | PostgreSQL, MySQL, SQLite | MongoDB, Firestore |

ถ้าไม่แน่ใจ เริ่มที่ SQL ข้อมูลของ app ส่วนมากเชื่อมกัน: ผู้ใช้ order คะแนน

## SQL นิดหน่อย

```
CREATE TABLE students (
  id    INTEGER PRIMARY KEY,
  name  TEXT NOT NULL,
  score INTEGER CHECK (score BETWEEN 0 AND 100)
);

INSERT INTO students (name, score) VALUES ('Ann', 82);
SELECT name, score FROM students WHERE score >= 50 ORDER BY score DESC;
UPDATE students SET score = 90 WHERE id = 1;
DELETE FROM students WHERE id = 1;
```

> [!warn] `UPDATE` หรือ `DELETE` ที่ไม่มี `WHERE` จะเปลี่ยน**ทุกแถว** รัน `SELECT` ด้วย `WHERE` เดียวกันดูก่อน

## เชื่อมตาราง

```
students                 clubs
id  name  club_id        id  title
1   Ann   2              1   Music
2   Boss  1              2   Robot
```

`club_id` ชี้ไปที่แถวใน `clubs` ชื่อชมรมจึงเก็บครั้งเดียว

## ห้ามสร้าง query ด้วยการต่อข้อความ

```
# unsafe: the user's text becomes part of the command
db.execute("SELECT * FROM students WHERE name = '" + name + "'")

# safe: the value is sent separately
db.execute("SELECT * FROM students WHERE name = ?", (name,))
```

บรรทัดแบบไม่ปลอดภัยเปิดช่อง **SQL injection** เครื่องหมายตัวแทนอาจต่างกันในแต่ละ library

## เก็บข้อมูลที่ไหน

| ที่ | เหมาะกับ |
|---|---|
| `localStorage` ใน browser | ค่าตั้งหรือโน้ตของคนเดียว ไม่ใช่ความลับ |
| SQLite ไฟล์เดียว | ตอนเรียน และ app เล็กในเครื่องเดียว |
| Hosted database (Supabase, Neon, Firebase, MongoDB Atlas) | ข้อมูลร่วมกัน online โดยไม่ต้องดูแล server |
| database server ของตัวเอง | เมื่อต้องการควบคุมเองและดูแลไหว |

กับ Supabase หรือ Firebase browser อาจคุยกับ database โดยตรง จึง**ต้อง**ตั้งกฎการเข้าถึง

backup ข้อมูลสำคัญ และลองกู้คืนดูสักครั้ง

## ลองทำ

1. ใช้ `sqlite3` ที่มากับ Python สร้างตารางด้านบน
2. เพิ่มนักเรียนสามคน แล้ว select คนที่ได้ 50 ขึ้นไป

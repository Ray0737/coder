---
title: การ test และ CI/CD
summary: เส้นทางจากไอเดียถึงเว็บจริง: วางแผน เขียน test ตรวจ stage และ deploy
---

> [!aha] CI/CD คือหุ่นยนต์ผู้ช่วย ทุกครั้งที่ push มันรันการตรวจ และปล่อยของเมื่อผ่านเท่านั้น

## ลำดับงาน

```
plan -> branch -> write -> test -> push -> pull request
                                              │
                                   CI runs the checks
                                              │
                              review -> preview or staging
                                              │
                                  merge -> deploy -> watch
                                                      │
                                       a bug? start again
```

| ขั้น | ทำอะไร |
|---|---|
| Plan | เขียนว่าต้องทำอะไรได้ มักเป็น GitHub issue |
| Write | แก้ทีละเล็กบน branch ของตัวเอง |
| Test | พิสูจน์ว่าใช้ได้ และของเดิมยังใช้ได้ |
| Review | มีคนอ่านใน pull request |
| Stage | ลองในที่ที่เหมือนเว็บจริง |
| Deploy | เอาไปไว้ที่ผู้ใช้อยู่ |
| Watch | อ่าน log และรายงาน error |

## Environment

| ชื่อ | ใครใช้ | ข้อมูล |
|---|---|---|
| Development | คุณ ในคอมของตัวเอง | ปลอม |
| Staging หรือ preview | ทีมและคนทดสอบ | ข้อมูลทดสอบ |
| Production | ผู้ใช้จริง | จริง |

แต่ละที่มีค่าตั้งและ key ของตัวเอง อย่า test กับข้อมูล production

## ชนิดของ test

| ชนิด | ตรวจอะไร | ความเร็ว |
|---|---|---|
| Unit | function เดียว | เร็ว |
| Integration | หลายส่วนด้วยกัน เช่น API กับ database | ปานกลาง |
| End to end | ผู้ใช้กดไล่ทั้งเว็บ (Playwright, Cypress) | ช้า |

## test ด้วย Node.js

save เป็น `grade.test.js`:

```js
const test = require('node:test');
const assert = require('node:assert');

const grade = score => score >= 50 ? 'pass' : 'fail';

test('50 passes', () => assert.strictEqual(grade(50), 'pass'));
test('49 fails', () => assert.strictEqual(grade(49), 'fail'));
```

```bash
node --test
```

ในโปรเจกต์จริง function อยู่ไฟล์ของมัน แล้ว test import เข้ามา ฝั่ง Python มี `pytest` และ `unittest` ทำงานเดียวกัน

## CI และ CD

| คำ | ความหมาย |
|---|---|
| CI, continuous integration | ทุก push ถูก build และ test อัตโนมัติ |
| Continuous delivery | พร้อมปล่อยเสมอ คนเป็นผู้กดปุ่ม |
| Continuous deployment | การแก้ที่ผ่านขึ้นเว็บจริงเอง |

กับ GitHub Actions ให้ save ไว้ที่ `.github/workflows/test.yml`:

```
name: test
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: node --test
```

เครื่องหมายถูกสีเขียวคือผ่าน กากบาทสีแดงคือให้เปิด log อ่าน เลข version เปลี่ยนไปเรื่อยๆ ตรวจเลขปัจจุบันจากเอกสาร GitHub Actions

ถ้าจะกันไม่ให้การแก้ที่ไม่ผ่านถูก merge หรือ deploy ต้องตั้งกฎนั้นเอง workflow อย่างเดียวแค่รายงานผล

## เมื่อ deploy แล้วพัง

1. ย้อนกลับ (roll back) ไป version ล่าสุดที่ดี
2. แล้วค่อยหาสาเหตุ
3. เพิ่ม test ที่จะจับปัญหานี้ได้

## ลองทำ

1. รัน test ด้านบน แล้วเปลี่ยน `>=` เป็น `>` ดูว่า test ไหนไม่ผ่าน
2. ใส่ workflow ใน repo แล้ว push

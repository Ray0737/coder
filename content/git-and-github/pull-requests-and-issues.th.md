---
title: pull request และ issue
summary: แจ้งปัญหาด้วย issue เสนอการแก้ด้วย pull request ตรวจและ merge และร่วมงานกับโปรเจกต์ของคนอื่น
---

> [!aha] issue บอกว่า "มีบางอย่างควรเปลี่ยน" pull request บอกว่า "นี่คือสิ่งที่แก้ ช่วยตรวจด้วย"

## Issue

issue คือกระดาษโน้ตบนผนังโปรเจกต์: bug งาน หรือไอเดีย เปิดแท็บ **Issues** แล้วกด **New issue**

รายงาน bug ที่ดีมีสี่ส่วน:

| ส่วน | ตัวอย่าง |
|---|---|
| หัวข้อ | สั่งเลี้ยวซ้ายแต่หุ่นเลี้ยวขวา |
| ขั้นตอน | รัน `main.py` แล้วกด `A` |
| ที่ควรเกิด | เลี้ยวซ้าย |
| ที่เกิดจริง | เลี้ยวขวา พร้อมข้อความ error เต็มๆ ถ้ามี |

ทุก issue มีเลข เช่น `#12` ติด label มอบหมายคนทำ และปิดเมื่อเสร็จ

## เปิด pull request

1. สร้าง branch, commit แล้ว push

```bash
git switch -c fix-turn
git add motor.py
git commit -m "Fix left and right motor order"
git push -u origin fix-turn
```

2. เปิด repo บน GitHub แล้วกด **Compare & pull request**
3. ตรวจว่า **base** คือ `main` และ **compare** คือ branch ของคุณ
4. บอกว่าแก้อะไรและทำไม เขียน `Closes #12` เพื่อให้ issue ปิดเองเมื่อ PR ถูก merge เข้า default branch
5. กด **Create pull request**

ยังไม่เสร็จ? เลือก **Create draft pull request** จากลูกศรข้างปุ่ม

## Review

| คนตรวจ | คนเขียน |
|---|---|
| อ่าน **Files changed** | ตอบทุก comment |
| comment ที่บรรทัด | แก้ code |
| approve หรือขอให้แก้ | commit แล้ว push ไปที่ **branch เดิม** |

pull request อัปเดตเองหลัง push ทุกครั้ง ไม่ต้องเปิดใหม่ วิจารณ์ code ไม่ใช่ตัวคน

## Merge

กด **Merge pull request** GitHub มีให้เลือกสามแบบ:

| ปุ่ม | ผลในประวัติ | ใช้เมื่อ |
|---|---|---|
| Create a merge commit | commit ทั้งหมด บวก merge commit | อยากเก็บเรื่องราวครบ |
| Squash and merge | commit เดียว | มี commit แก้จุกจิกเยอะ |
| Rebase and merge | commit ของคุณเรียงเป็นเส้นตรง | ไม่อยากได้ merge commit |

จากนั้นลบ branch และอัปเดตคอมของคุณ:

```bash
git switch main
git pull
git branch -d fix-turn
```

หลัง **Squash and merge** คำสั่ง `git branch -d` อาจบอกว่า branch ยังไม่ถูก merge ครบ ให้ตรวจว่า PR ขึ้น **Merged** แล้วใช้ `git branch -D fix-turn`

ถ้า GitHub บอก **This branch has conflicts** ให้ดึง `main` เข้า branch ของคุณ แก้ แล้ว push:

```bash
git switch main
git pull
git switch fix-turn
git merge main
git push
```

## โปรเจกต์ของคนอื่น: fork

คุณ push เข้า repo ของคนแปลกหน้าไม่ได้ กด **Fork** เพื่อได้สำเนาของตัวเอง clone ทำบน branch แล้ว push จากนั้นเปิด PR กลับไปที่ต้นฉบับ

```bash
git clone https://github.com/YOU/REPO.git
cd REPO
git remote add upstream https://github.com/OWNER/REPO.git
git pull upstream main     # get the owner's newest work
```

## ป้องกัน main ในทีม

ใน Settings ของ repo ที่ Branches หรือ Rules ตั้งให้ต้องเปิด pull request ก่อน merge เข้า `main` จะได้ไม่มีใครเปลี่ยนโดยไม่ตั้งใจ แผนฟรีใช้ได้กับ repo สาธารณะ

## ลองทำ

1. ชวนเพื่อน แล้วเปิด issue บน repo ของคุณ
2. แก้บน branch และเปิด PR พร้อม `Closes` ตามด้วยเลข issue
3. ให้เพื่อน comment, push การแก้ แล้ว merge

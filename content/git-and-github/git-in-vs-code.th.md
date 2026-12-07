---
title: Git ใน VS Code
summary: แต่ละส่วนของหน้า Source Control ทำอะไร และปุ่มไหนรันคำสั่งอะไร
---

> [!aha] ปุ่มพวกนี้รันคำสั่ง Git เดียวกับที่พิมพ์ รู้จักคำสั่งแล้วจะเข้าใจปุ่ม

## มันคือ extension หรือเปล่า

Source Control **มาพร้อม VS Code** ไม่ต้องติดตั้งอะไรเพิ่ม มีแค่ Git ก็พอ เปิดด้วย icon รูป branch ที่แถบซ้าย หรือ `Ctrl+Shift+G` ตัวเลขบน icon คือจำนวนไฟล์ที่เปลี่ยน

ให้เปิดทั้ง **folder** ของโปรเจกต์ (File, Open Folder) ไม่ใช่เปิดไฟล์เดียว VS Code จึงจะหา `.git` เจอ

## แผนที่หน้าจอ

```
SOURCE CONTROL
v Changes
  v coder          main*   (sync) (commit) (refresh) ...
    [ Message (Ctrl+Enter to commit) ]
    [        Commit            |v]
    v Changes                          17
        shell.js                        M
        sitemap.xml                     M
        content/git-and-github/new.md   U
v Graph            Auto  (target) (fetch) (pull) (push) (refresh) ...
    o  Merge pull request ...          main
    |  fix: ...
```

| ที่เห็น | ความหมาย |
|---|---|
| ชื่อ repo สองอันขึ้นไป | folder ที่เปิดมีหลาย repo ตรวจว่ากำลัง commit ลง repo ไหน |
| `main` | branch ที่อยู่ ดูได้ที่มุมซ้ายล่างด้วย คลิกเพื่อสลับหรือสร้าง branch |
| `*` หลังชื่อ branch | มีการเปลี่ยนแปลงที่ยังไม่ commit |
| ช่อง Message | ข้อความ commit icon ประกายคือให้ AI เขียนให้ อ่านก่อนใช้ |
| ลูกศรข้างปุ่ม Commit | ตัวเลือกเพิ่ม: Commit & Push, Commit & Sync, Commit (Amend) |

## ตัวอักษรข้างไฟล์

| ตัวอักษร | ความหมาย |
|---|---|
| `U` | Untracked: ไฟล์ใหม่ |
| `M` | ถูกแก้ |
| `A` | add เข้า staging แล้ว |
| `D` | ถูกลบ |
| `R` | เปลี่ยนชื่อ |
| `!` | merge conflict ต้องแก้ก่อน commit |

คลิกไฟล์เพื่อดู **diff**: ซ้ายคือของเก่า ขวาคือของใหม่

## ปุ่มกับคำสั่ง

| ปุ่ม | คำสั่ง |
|---|---|
| `+` ข้างไฟล์ | `git add file` |
| `−` ข้างไฟล์ที่ staged | `git restore --staged file` |
| ลูกศรโค้ง (Discard Changes) | `git restore file` หรือลบไฟล์ถ้าเป็นไฟล์ใหม่ |
| Commit | `git commit` |
| Sync | `git pull` แล้ว `git push` |
| Fetch, Pull, Push เหนือ graph | `git fetch`, `git pull`, `git push` |
| Publish Branch | `git push -u origin branch` |

> [!warn] **Discard Changes** ทิ้งงานของคุณ ถ้าเป็นไฟล์ใหม่จะลบไฟล์นั้นเลย อ่านกล่องที่เด้งขึ้นก่อนยืนยัน

ถ้ายังไม่ได้ stage อะไรแล้วกด Commit VS Code อาจถามว่าจะ stage การเปลี่ยนแปลง**ทั้งหมด**ไหม ตรวจรายการก่อน จะได้ไม่มี `.env` หรือไฟล์ model ใหญ่หลุดเข้าไป

## ทำครบรอบด้วยปุ่ม

1. คลิกชื่อ branch ที่มุมซ้ายล่าง เลือก **Create new branch**
2. แก้ไฟล์แล้ว save
3. กด `+` ที่ไฟล์ที่ต้องการ
4. พิมพ์ข้อความแล้วกด **Commit**
5. กด **Publish Branch**
6. เปิด pull request บน GitHub

จะ clone ให้กด `Ctrl+Shift+P` รัน **Git: Clone** วางที่อยู่ แล้วเลือก folder ที่จะเก็บ

## Graph

graph คือ `git log` ที่วาดเป็นภาพ จุดแต่ละจุดคือ commit เส้นแต่ละสีคือสายงาน เส้นแยกออกคือ branch เส้นมารวมคือ merge ป้ายชื่อ branch บอกว่า branch นั้นอยู่ตรงไหนตอนนี้ เครื่องหมายรูปเมฆคือสำเนาบน GitHub (`origin`) ถ้าสองป้ายอยู่คนละจุด แปลว่ายังมีของต้อง push หรือ pull

## Merge conflict

VS Code แสดงลิงก์เหนือจุด conflict: **Accept Current Change**, **Accept Incoming Change**, **Accept Both Changes** เลือก ตรวจ code แล้ว save กด `+` แล้ว **Commit**

## Extension เสริม

| Extension | เพิ่มอะไร |
|---|---|
| GitHub Pull Requests | อ่าน ตรวจ merge PR และดู issue ใน VS Code |
| GitLens | บอกว่าใครแก้แต่ละบรรทัดล่าสุด และมีหน้าดูประวัติเพิ่ม |

ติดตั้งจากหน้า Extensions (`Ctrl+Shift+X`) ตรวจชื่อผู้เผยแพร่ก่อนติดตั้ง

## ลองทำ

1. แก้ไฟล์แล้วเปิดดู diff
2. แก้สองไฟล์ stage แค่ไฟล์เดียว แล้ว commit เฉพาะไฟล์นั้น
3. หา commit ของคุณใน graph แล้ว push ดูป้ายเลื่อน

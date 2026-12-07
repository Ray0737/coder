---
title: ย้อนสิ่งที่ทำผิด
summary: วิธีเอาคืนการแก้ไฟล์ การ add การ commit หรือการ push และคำสั่งไหนทำให้งานหายได้
---

> [!aha] งานที่ commit แล้วหายยากมาก งานที่ไม่เคย commit หายง่าย

## เลือกตามจุดที่ผิด

| ความผิดพลาด | วิธีแก้ | งานหายไหม |
|---|---|---|
| แก้ไฟล์แล้วอยากได้ฉบับที่ save ล่าสุดคืน | `git restore file` | **หาย** การแก้นั้นไม่เหลือ |
| add ผิดไฟล์ | `git restore --staged file` | ไม่ |
| ข้อความ commit ล่าสุดพิมพ์ผิด ยังไม่ push | `git commit --amend -m "New message"` | ไม่ |
| ลืมไฟล์ใน commit ล่าสุด ยังไม่ push | `git add file` แล้ว `git commit --amend --no-edit` | ไม่ |
| ยกเลิก commit ล่าสุด แต่เก็บการแก้ไว้ ยังไม่ push | `git reset --soft HEAD~1` | ไม่ |
| ยกเลิก commit ที่ push ไปแล้ว | `git revert HASH` แล้ว `git push` | ไม่ |

`HASH` คือรหัสสั้นหน้าบรรทัดใน `git log --oneline`

## revert หรือ reset

| | `git revert` | `git reset` |
|---|---|---|
| วิธี | เพิ่ม commit ใหม่ที่หักล้างอันเก่า | เลื่อน branch ถอยหลัง |
| ประวัติ | ยังอยู่ | ถูกเขียนใหม่ |
| หลัง push แล้ว | ปลอดภัย | สร้างปัญหาให้คนอื่นทั้งหมด |

> [!warn] `git reset --hard` และ `git clean -fd` ลบงานที่ยังไม่ commit และไม่มีถังขยะ รัน `git status` ก่อน สำหรับ `clean` ดูตัวอย่างก่อนด้วย `git clean -nd`

## commit ผิด branch

commit หนึ่งอันบน `main` ทั้งที่ตั้งใจใช้ branch ใหม่ และยังไม่ push ตรวจว่า `git status` ไม่มีงานค้าง แล้วทำ:

```bash
git branch my-feature        # keep the commit on a new branch
git reset --hard HEAD~1      # move main back one commit
git switch my-feature
```

คำสั่งนี้ถอยหนึ่ง commit พอดี ตรวจด้วย `git log --oneline` ก่อนและหลัง

## กู้ commit ที่ "หาย"

Git จดบันทึกว่าคุณไปที่ไหนมา เก็บไว้หลายสัปดาห์:

```bash
git reflog
git branch rescue HASH
```

หาได้เฉพาะ commit กู้การแก้ที่ไม่เคย commit หรือ add ไม่ได้

## push ความลับขึ้นไปแล้ว

1. ยกเลิก key หรือ password **ก่อน** แล้วสร้างใหม่
2. ลบออกจาก code และเพิ่มไฟล์ที่เก็บมันใน `.gitignore`
3. การล้างประวัติเก่าเป็นอีกขั้น: ดูคู่มือ GitHub เรื่อง [removing sensitive data](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)

## ลองทำ

1. ทำ commit ที่ผิด แล้วยกเลิกด้วย `git reset --soft HEAD~1`
2. commit แล้ว push จากนั้นหักล้างด้วย `git revert`
3. ดู `git reflog` แล้วจับคู่แต่ละบรรทัดกับสิ่งที่ทำ

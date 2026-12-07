---
title: branch และการ merge
summary: ลองไอเดียบน branch แยก นำกลับมาด้วย merge และแก้ conflict โดยไม่ตกใจ
---

> [!aha] branch คือเส้นเวลาแยกที่ทำพังได้ `main` ยังปลอดภัยจนกว่าจะ merge

## ทำไมต้องแยก branch

นึกถึงการทำอาหาร เราไม่ลองเครื่องเทศใหม่ทั้งหม้อ แบ่งใส่ถ้วยเล็กก่อน อร่อยแล้วค่อยใช้กับทั้งหม้อ

## สร้างและสลับ

```bash
git branch                      # list branches, * marks yours
git switch -c line-follower     # make a branch and move to it
git switch main                 # go back
```

คู่มือเก่าใช้ `git checkout -b name` ผลเหมือน `git switch -c name`

## merge กลับ

ไปที่ branch ที่จะเป็นฝ่าย**รับ**งานก่อน แล้วค่อย merge

```bash
git switch main
git merge line-follower
git branch -d line-follower     # delete the finished branch
```

| ชนิดของ merge | เกิดเมื่อไร |
|---|---|
| Fast-forward | `main` ไม่ได้ขยับ Git แค่เลื่อนไปข้างหน้า |
| Merge commit | ทั้งสอง branch มี commit ใหม่ Git ต่อเข้าด้วยกันด้วย commit เพิ่มอีกหนึ่ง |

ถ้า Git เปิด editor ให้เขียนข้อความ merge ให้ save แล้วปิด ใน `nano` กด `Ctrl+O`, `Enter`, `Ctrl+X` ใน `vim` พิมพ์ `:wq` แล้วกด `Enter`

## Merge conflict

conflict เกิดเมื่อสอง branch แก้**บรรทัดเดียวกัน** Git เดาไม่ได้ว่าจะเอาอันไหน จึงถามคุณ

```
<<<<<<< HEAD
speed = 40
=======
speed = 60
>>>>>>> line-follower
```

| ส่วน | ความหมาย |
|---|---|
| ระหว่าง `<<<<<<<` กับ `=======` | ฉบับใน branch ปัจจุบัน |
| ระหว่าง `=======` กับ `>>>>>>>` | ฉบับที่กำลังเข้ามา |

วิธีแก้:

1. รัน `git status` ดูว่าไฟล์ไหน conflict
2. เปิดทีละไฟล์ เก็บส่วนที่ต้องการ และลบบรรทัดเครื่องหมายทั้งสามออก
3. รันโปรแกรมดูว่ายังทำงานได้
4. save ผลลัพธ์:

```bash
git add main.py
git commit
```

ถ้าจะยกเลิกและกลับไปก่อน merge:

```bash
git merge --abort
```

> [!tip] ลด conflict: pull ก่อนเริ่มงาน อย่าเปิด branch ค้างนาน และบอกทีมว่าใครแก้ไฟล์ไหน

## พักงานที่ยังไม่เสร็จ

Git อาจไม่ยอมให้สลับ branch ตอนมีงานแก้ที่ยังไม่ commit ให้พักไว้ก่อน แล้วเอาออกมาเมื่อกลับมา:

```bash
git stash            # put changes away
git switch main
git switch -         # back to the previous branch
git stash pop        # take them out again
```

`git stash` เฉยๆ ไม่เก็บไฟล์ untracked ใส่ `-u` ถ้าจะเก็บด้วย

## Local หรือ remote?

ชื่อเดียวกันอาจเป็นของสามอย่าง

| ชื่อ | อยู่ที่ไหน | คืออะไร |
|---|---|---|
| `fix-turn` | **Local** คอมของคุณ | branch ของคุณ commit ลงที่นี่ |
| `origin/fix-turn` | **Local** คอมของคุณ | บันทึกแบบอ่านอย่างเดียวว่า branch บน GitHub อยู่ตรงไหนตอน fetch, pull หรือ push ครั้งล่าสุด |
| `fix-turn` บน `origin` | **Remote** GitHub | branch ที่ใช้ร่วมกันและคนอื่นเห็น |

```bash
git branch              # local branches only
git branch -r           # origin/... notes only
git branch -a           # both
git branch -vv          # which remote branch each one follows, and ahead or behind
```

> [!warn] branch ใหม่อยู่แค่ local ไม่มีใครเห็นจนกว่าจะ push ลบฝั่งหนึ่งไม่ได้ลบอีกฝั่ง

## สรุป

| คำสั่ง | เปลี่ยน local | เปลี่ยน remote (GitHub) |
|---|---|---|
| `git switch -c name` | ใช่ | ไม่ |
| `git commit` | ใช่ | ไม่ |
| `git merge name` | ใช่ | ไม่ |
| `git branch -d name` | ใช่ ลบ branch ของคุณ | ไม่ |
| `git fetch` | เฉพาะบันทึก `origin/...` | ไม่ |
| `git pull` | ใช่ | ไม่ |
| `git push -u origin name` | เฉพาะบันทึกและการติดตาม | ใช่ |
| `git push origin --delete name` | ลบแค่บันทึก | ใช่ ลบ branch |
| ปุ่ม **Merge pull request** | ไม่ ต้อง `git pull` ตามหลัง | ใช่ |

## ลองทำ

1. สร้าง branch แก้หนึ่งบรรทัดแล้ว commit
2. สลับไป `main` แก้บรรทัด**เดียวกัน**ให้ต่างออกไปแล้ว commit
3. merge branch นั้นและแก้ conflict

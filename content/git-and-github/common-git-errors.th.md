---
title: error ของ Git ที่เจอบ่อย
summary: หาข้อความที่ขึ้นบนจอ รู้ว่าหมายความว่าอะไร และแก้ได้
---

> [!aha] อ่านข้อความให้ครบ Git มักพิมพ์คำสั่งแก้ปัญหาไว้ถัดจากคำว่า `error` หรือ `fatal` ไม่กี่บรรทัด

## การตั้งค่าและ sign in

| ข้อความ | สาเหตุ | วิธีแก้ |
|---|---|---|
| `git: command not found` หรือ `'git' is not recognized` | ยังไม่ติดตั้ง Git หรือเปิด terminal ค้างไว้ตอนติดตั้ง | ติดตั้ง Git แล้วเปิด terminal ใหม่ |
| `fatal: not a git repository` | อยู่ผิด folder | `cd` เข้าโปรเจกต์ ใช้ `git init` เฉพาะโปรเจกต์ใหม่ |
| `Please tell me who you are` | ยังไม่ตั้งชื่อและ email | `git config --global user.name` และ `user.email` |
| `Authentication failed` หรือ `Support for password authentication was removed` | ใช้ password หรือมี sign in เก่าค้างอยู่ | `gh auth login` หรือลบ credential ของ `github.com` ที่บันทึกไว้ แล้ว push ใหม่ |
| `Permission denied (publickey)` | GitHub ไม่รู้จัก SSH key | เพิ่ม key `.pub` ใน GitHub แล้วทดสอบด้วย `ssh -T git@github.com` |
| `The requested URL returned error: 403` | sign in ด้วยบัญชีที่ไม่มีสิทธิ์ push | ตรวจว่าบันทึกบัญชีไหนไว้ ขอเป็น collaborator หรือ fork |
| `detected dubious ownership` | folder เป็นของ user อื่น พบบ่อยกับ USB drive และคอมที่ใช้ร่วมกัน | ถ้าเชื่อใจ folder นั้น รันคำสั่ง `safe.directory` ที่ Git พิมพ์ให้ |

## Commit และ branch

| ข้อความ | สาเหตุ | วิธีแก้ |
|---|---|---|
| `nothing to commit, working tree clean` | ไม่มีอะไรเปลี่ยนจาก commit ล่าสุด | กด save ไฟล์ใน editor ก่อน |
| `nothing added to commit` | ยังไม่ได้ `git add` | `git add` ไฟล์ แล้ว commit |
| `pathspec 'name' did not match any file(s)` | สะกดผิด หรือสำเนาของคุณยังไม่รู้จัก branch นั้น | ตรวจชื่อ รัน `git fetch` แล้วลองใหม่ |
| `Your local changes to the following files would be overwritten` | การสลับหรือ pull จะทับงานแก้ของคุณ | commit หรือ `git stash` แล้วทำซ้ำ |
| `You are in 'detached HEAD' state` | เปิด commit เก่าอยู่ ไม่ใช่ branch | `git switch main` ถ้าจะเก็บงานใหม่ ให้ `git switch -c my-branch` ก่อน |
| `Unable to create '.git/index.lock': File exists` | มี Git อีกตัวทำงานอยู่ หรือเคยค้างตาย | ปิดโปรแกรม Git อื่น แล้วลบ `.git/index.lock` |

## Push, pull และ merge

| ข้อความ | สาเหตุ | วิธีแก้ |
|---|---|---|
| `src refspec main does not match any` | ยังไม่มี commit หรือ branch ชื่อ `master` | commit ก่อน แล้วดู `git branch` |
| `has no upstream branch` | push branch นี้ครั้งแรก | `git push -u origin branch-name` |
| `rejected ... (fetch first)` หรือ `(non-fast-forward)` | remote มี commit ที่คุณยังไม่มี | `git pull` แล้ว `git push` |
| `Need to specify how to reconcile divergent branches` | ทั้งสองฝั่งขยับ และยังไม่ตั้งกฎการ pull | `git config --global pull.rebase false` แล้ว pull |
| `refusing to merge unrelated histories` | สอง repo เริ่มแยกกัน มักเพราะ GitHub เพิ่ม README ให้ | `git pull origin main --allow-unrelated-histories` |
| `remote origin already exists` | ตั้ง `origin` ไว้แล้ว | `git remote set-url origin URL` |
| `Repository not found` | URL ผิด หรือเป็น repo ส่วนตัวที่คุณไม่มีสิทธิ์เห็น | ตรวจ `git remote -v` และบัญชีที่ใช้ |
| `CONFLICT (content): Merge conflict in file` | บรรทัดเดียวกันถูกแก้สองแบบ | แก้ไฟล์ `git add` แล้ว `git commit` |
| `You have not concluded your merge (MERGE_HEAD exists)` | merge ค้างอยู่ครึ่งทาง | ทำให้จบด้วย `git commit` หรือ `git merge --abort` |
| `exceeds GitHub's file size limit of 100.00 MB` | มีไฟล์ใหญ่อยู่ใน commit | เอาออกจาก commit ดูด้านล่าง |
| `GH013: Repository rule violations` | มีกฎกัน push ไว้ มักเพราะพบความลับใน code | อ่านเหตุผล ถ้าเป็นความลับ ลบออกจาก commit และเปลี่ยน key |

## กับดักไฟล์ใหญ่

ลบไฟล์ใน commit ใหม่ยังไม่พอ เพราะ commit เก่ายังเก็บมันอยู่ ถ้าอยู่ใน commit **ล่าสุด**เท่านั้นและยังไม่ push:

```bash
git rm --cached model.pt
git commit --amend --no-edit
git push
```

แล้วเพิ่มไฟล์ใน `.gitignore` ถ้าอยู่ใน commit เก่ากว่านั้น ขอความช่วยเหลือก่อนเขียนประวัติใหม่

## ติดเรื่องอื่น

1. รัน `git status` แล้วอ่านให้ครบ
2. คัดลอกข้อความ error ตรงตัวไปค้นหา
3. ก่อนรันคำสั่งที่มี `--force` หรือ `--hard` ให้คัดลอก folder โปรเจกต์ทั้งหมดไว้ที่ปลอดภัย
4. เปิด issue หรือถามเพื่อน แนบคำสั่งและข้อความเต็ม โดยลบ token และ password ออก

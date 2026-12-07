---
title: commit แรกของคุณ
summary: เปลี่ยน folder ให้เป็น repository เลือกว่าจะ save อะไร เขียนข้อความให้ดี และอ่านประวัติ
---

> [!aha] การ save ใน Git มีสองขั้น: `git add` เลือกว่าจะเอาอะไรเข้าไป `git commit` ถ่ายภาพเก็บไว้

## สามที่

นึกถึงการส่งพัสดุ มีของบนโต๊ะ หยิบบางอย่างใส่กล่อง แล้วปิดกล่องติดป้าย

| ที่ | เทียบกับพัสดุ | คำสั่งไปขั้นถัดไป |
|---|---|---|
| Working folder | ของบนโต๊ะ | `git add` |
| Staging area | ในกล่องที่ยังเปิด | `git commit` |
| Repository | กล่องปิดและติดป้ายบนชั้น | |

## สร้าง repository

```bash
mkdir my-robot
cd my-robot
git init
```

`git init` เพิ่ม folder ซ่อนชื่อ `.git` folder นั้น**คือ**ประวัติ ลบทิ้งแล้วประวัติหายหมด

คำสั่งเหล่านี้ทำอะไรกับ folder:

```
Documents/              <- start here
└── my-robot/           <- "mkdir my-robot" makes it, "cd my-robot" enters it
    └── .git/           <- "git init" makes this (hidden, "ls -a" shows it)
```

เมื่อเพิ่มไฟล์แล้ว โปรเจกต์อาจหน้าตาแบบนี้:

```
Documents/my-robot/
├── .git/               Git's own data, do not edit
├── .gitignore          list of files to skip
├── .env                secret keys, listed in .gitignore
├── main.py             tracked
├── motors/
│   └── drive.py        tracked, add it with: git add motors/drive.py
└── venv/               skipped, listed in .gitignore
```

path ในคำสั่งเริ่มจาก folder ที่คุณอยู่ รัน `pwd` เพื่อดู

## วงจรที่ใช้ทุกวัน

```bash
git status                  # what changed?
git add main.py             # put one file in the box
git add .                   # or everything in this folder
git commit -m "Add motor test"
git log --oneline           # list of save points
```

รัน `git status` บ่อยๆ ได้ ไม่เปลี่ยนไฟล์ใดๆ และมักบอกคำสั่งถัดไปให้ด้วย

| `git status` บอกว่า | ความหมาย |
|---|---|
| Untracked files | ไฟล์ใหม่ที่ Git ยังไม่เคย save |
| Changes not staged for commit | แก้แล้ว แต่ยังไม่ได้ add |
| Changes to be committed | อยู่ในกล่อง พร้อมแล้ว |
| nothing to commit, working tree clean | save ครบทุกอย่างแล้ว |

## ดูว่าอะไรเปลี่ยน

```bash
git diff             # edits not added yet
git diff --staged    # what is in the box
git show             # the last commit
```

ถ้าด้านล่างจอขึ้น `:` ให้กด `q` เพื่อออก

## ข้อความ commit ที่ดี

เติมประโยค "commit นี้จะ ..." ให้จบ

| อ่อน | ดีกว่า |
|---|---|
| `update` | `Fix left motor spinning backwards` |
| `asdf` | `Add ultrasonic distance reading` |
| `final final 2` | `Tune turn speed to 40 percent` |

commit ทีละเล็กและบ่อยๆ หนึ่ง commit หนึ่งเรื่อง

## ไฟล์ที่ห้ามเข้าไป

สร้างไฟล์ชื่อ `.gitignore` ใน folder โปรเจกต์ Git จะข้ามทุกอย่างที่เขียนไว้

```
.env
venv/
__pycache__/
*.pt
node_modules/
```

> [!warn] ห้าม commit password, API key หรือ LINE channel token การลบบรรทัดนั้นใน commit ถัดมาไม่ได้ลบออกจากประวัติ ถ้า push ความลับขึ้นไปแล้ว ให้ถือว่าถูกขโมย: ยกเลิกอันเก่าแล้วสร้างใหม่

`.gitignore` มีผลกับไฟล์ที่ Git ยังไม่ได้ติดตามเท่านั้น ถ้าจะเลิกติดตามแต่ยังเก็บไฟล์ไว้ในเครื่อง:

```bash
git rm --cached .env
git commit -m "Stop tracking .env"
```

## ลองทำ

1. สร้าง repo ที่มีไฟล์ข้อความหนึ่งไฟล์แล้ว commit
2. แก้ไฟล์ แล้วรัน `git diff` ก่อน `git add`
3. เพิ่มไฟล์ `.env` เขียนชื่อใน `.gitignore` แล้วดูว่า `git status` ไม่แสดงอีก

## สรุป

| คำสั่ง | ทำอะไร |
|---|---|
| `git init` | เริ่มติดตาม folder นี้ |
| `git status` | แสดงว่าอะไรเปลี่ยน |
| `git add` | เลือกว่าจะ save อะไร |
| `git commit -m` | save พร้อมข้อความ |
| `git log --oneline` | แสดงประวัติ |
| `git diff` | แสดงการเปลี่ยนแปลงอย่างละเอียด |

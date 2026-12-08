---
title: push, pull และ clone
summary: เอา repository ขึ้น GitHub คัดลอกลงมา และทำให้ทั้งสองฝั่งตรงกันเสมอ
---

> [!aha] commit ของคุณยังไม่ไปถึง GitHub จนกว่าจะ push commit อย่างเดียวยังอยู่ในคอมของคุณ

## ดูทีละขั้น

เลือกเรื่อง แล้วกด `<` และ `>` เพื่อเลื่อนทีละคำสั่ง กรอบบนคือ GitHub กรอบล่างคือคอมของคุณ วงกลมเส้นประคือ commit ที่ fetch มาแล้วแต่ยังไม่ merge

```widget
gitflow
```

## เริ่มได้สองแบบ

| คุณมี | ทำแบบนี้ |
|---|---|
| repo ที่อยู่บน GitHub แล้ว | `git clone` ลงมา |
| folder ในคอม | สร้าง repo เปล่าบน GitHub แล้วเชื่อมต่อ |

## Clone

```bash
git clone https://github.com/USER/REPO.git
cd REPO
```

ได้ทั้งไฟล์ ประวัติทั้งหมด และ remote ชื่อ `origin`

clone **สร้าง folder ใหม่**ไว้ใน folder ที่คุณยืนอยู่ สมมติอยู่ใน `Documents` แล้ว clone repo ชื่อ `my-robot`:

```
Documents/              <- you run "git clone" here
└── my-robot/           <- new folder made by clone, "cd my-robot" next
    ├── .git/           <- history and the address of origin (hidden)
    ├── .gitignore
    ├── README.md
    ├── main.py
    └── motors/
        └── drive.py
```

| คำสั่ง | folder ที่ได้ |
|---|---|
| `git clone URL` | `Documents/my-robot/` |
| `git clone URL robot2` | `Documents/robot2/` |
| `git clone URL .` | ไฟล์ลงใน folder ปัจจุบันเลย ซึ่งต้องว่าง |

รัน `pwd` ดูว่าอยู่ที่ไหนก่อน clone และอย่า clone ไว้ข้างใน repo อื่น

## clone, fetch และ pull ต่างกันอย่างไร

ทั้งสามดาวน์โหลดจาก GitHub ต่างกันที่**อะไรเปลี่ยนในคอมของคุณ**

| | `git clone` | `git fetch` | `git pull` |
|---|---|---|---|
| ใช้เมื่อ | ครั้งเดียว เพื่อเอาโปรเจกต์มา | เมื่อไรก็ได้ เพื่อดู | เมื่อไรก็ได้ เพื่ออัปเดต |
| ต้องมี folder อยู่แล้ว | ไม่ มันสร้างให้ | ใช่ | ใช่ |
| ดาวน์โหลด commit ใหม่ | ทั้งหมด | ใช่ | ใช่ |
| เปลี่ยน branch ของคุณ | สร้างให้ | **ไม่** | **ใช่** |
| เปลี่ยนไฟล์ของคุณ | สร้างให้ | **ไม่** | **ใช่** |
| เกิด conflict ได้ | ไม่ | ไม่ | ได้ |

`git pull` คือ `git fetch` ตามด้วย `git merge`

### เรื่องเดียวกัน สามคำสั่ง

เพื่อนเพิ่ม `sensor.py` บน GitHub ลองดู folder ของคุณ

```
BEFORE                  AFTER git fetch             AFTER git pull
my-robot/               my-robot/                   my-robot/
├── README.md           ├── README.md               ├── README.md
└── main.py             └── main.py                 ├── main.py
                                                    └── sensor.py
                        (sensor.py is downloaded    (now it is in your folder)
                         into .git, not shown yet)
```

หลัง fetch ดูก่อน พร้อมแล้วค่อย merge รันคำสั่งเหล่านี้ใน `my-robot/`:

```bash
git fetch
git status                        # "Your branch is behind 'origin/main' by 1 commit"
git log --oneline main..origin/main   # which commits are new?
git diff main origin/main             # which lines are different?
git merge origin/main                 # now take them
```

`main` คือ branch ของคุณ `origin/main` คือบันทึกในคอมว่า `main` บน GitHub อยู่ตรงไหนตอน fetch ครั้งล่าสุด

ถ้าจะคัดลอกโปรเจกต์ครั้งแรกใช้ `clone` ถ้ามี folder อยู่แล้ว **อย่า clone ซ้ำ**เพื่ออัปเดต ให้ใช้ `pull`

## ต้อง fetch แล้ว pull แล้ว merge ไหม

ไม่ต้องทั้งสาม `pull` มีอีกสองอย่างอยู่ในตัวแล้ว เลือก**ทางเดียว**:

| ทาง | คำสั่ง | เลือกเมื่อ |
|---|---|---|
| เร็ว | `git pull` | แค่อยากได้ฉบับล่าสุด |
| รอบคอบ | `git fetch` ดูก่อน แล้ว `git merge origin/main` | อยากเห็นการเปลี่ยนแปลงก่อน |

## คำสั่งไหนเขียนทับ folder ในเครื่อง

| คำสั่ง | งานที่ commit แล้ว | งานแก้ที่ยังไม่ commit |
|---|---|---|
| `git fetch` | ไม่แตะ | ไม่แตะ |
| `git pull` หรือ `git merge` | ยังอยู่ และรวมกับงานใหม่ | ยังอยู่ Git **หยุด**ถ้าจะต้องเขียนทับ |
| `git restore file` | ยังอยู่ | **ถูกเขียนทับ**เฉพาะไฟล์นั้น |
| `git reset --hard origin/main` | commit ที่ยังไม่ push **ถูกเอาออก**จาก branch | **ถูกเขียนทับ** |
| `git clean -fd` | ยังอยู่ | ไฟล์และ folder ที่ untracked **ถูกลบ** |

ดังนั้น `pull` ปกติไม่ล้าง folder ของคุณ มันอัปเดตไฟล์ที่ GitHub เปลี่ยน และให้แก้ conflict ถ้าแก้บรรทัดเดียวกันทั้งสองฝั่ง

## ทำให้ folder ตรงกับ GitHub ทุกอย่าง

เฉพาะเมื่อต้องการ**ทิ้ง**การเปลี่ยนแปลงในเครื่อง:

```bash
git fetch
git status                     # read what you are about to lose
git stash -u                   # puts uncommitted edits and new files aside
git switch main
git branch backup              # keeps main's commits before the reset
git reset --hard origin/main   # main now matches GitHub
```

> [!warn] ข้ามบรรทัด `backup` และ `stash` ได้เมื่อมั่นใจเท่านั้น ไฟล์ที่อยู่ใน `.gitignore` เช่น `.env` ไม่ถูกเก็บด้วยทั้งสองวิธี

## รันคำสั่งใน folder ไหน

```
Documents/              git clone works here
└── my-robot/           all other git commands work here
    └── motors/         and here: Git looks upward for .git
```

| รันใน | ผลของ `git status` |
|---|---|
| `Documents/` | `fatal: not a git repository` |
| `Documents/my-robot/` | ใช้ได้ |
| `Documents/my-robot/motors/` | ใช้ได้ |

> [!tip] `git add .` หมายถึง "folder นี้และข้างล่าง" ถ้ารันจาก `motors/` จะข้ามการแก้ใน `main.py` ใช้ `git add -A` เพื่อ add ทุกอย่างใน repo

## เชื่อม folder ของตัวเอง

บน GitHub กด **New repository** อย่าติ๊ก "Add a README" เพื่อให้เริ่มแบบเปล่า จากนั้นใน folder ที่มี commit อย่างน้อยหนึ่งอันแล้ว:

```bash
git remote add origin https://github.com/USER/REPO.git
git branch -M main
git push -u origin main
```

`-u` จำไว้ว่า branch นี้ไปที่ไหน หลังจากนั้นพิมพ์ `git push` เฉยๆ ก็พอ

## Push และ pull

```bash
git push              # send my commits up
git fetch             # download news, change none of my files
git pull              # fetch, then merge into my branch
git remote -v         # where does origin point?
```

| คำสั่ง | เทียบกับจดหมาย |
|---|---|
| `git fetch` | เก็บจดหมายมาจากตู้ แต่ยังไม่เปิดอ่าน |
| `git pull` | เก็บจดหมายมาจัดเข้าแฟ้ม |
| `git push` | ส่งจดหมายของเรา |

## กิจวัตรที่ปลอดภัย

```bash
git switch main
git pull                          # 1. start from the newest version
git switch -c add-sensor          # 2. work on a branch
git add .
git commit -m "Add sensor code"   # 3. save as you go
git push -u origin add-sensor     # 4. send the branch
```

จากนั้นเปิด pull request บน GitHub (บทถัดไป)

## เมื่อ push ถูกปฏิเสธ

ถ้ามีคน push ก่อน GitHub จะไม่รับของคุณ เพื่อไม่ให้งานของเขาหาย ให้ดึง commit ของเขาก่อน:

```bash
git pull
git push
```

ถ้ามี conflict แก้แบบบทที่แล้ว แล้วจึง push

ถ้า `git pull` บอกว่า branch แยกออกจากกัน (divergent) ให้เลือกครั้งเดียวว่าจะรวมแบบไหน แล้ว pull อีกครั้ง:

```bash
git config --global pull.rebase false    # merge (simplest)
```

> [!warn] อย่า "แก้" push ที่ถูกปฏิเสธด้วย `git push --force` มันเขียนทับ remote และอาจลบ commit ของเพื่อนร่วมทีม

## ลองทำ

1. สร้าง repo เปล่าบน GitHub แล้ว push folder ขึ้นไป
2. แก้ไฟล์บนเว็บ แล้ว `git pull` และหาการเปลี่ยนแปลงในคอม
3. รัน `git log --oneline` แล้วหาว่า `origin/main` อยู่ตรงไหน

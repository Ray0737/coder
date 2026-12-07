---
title: Git คืออะไร และการตั้งค่า
summary: Git กับ GitHub ทำอะไรต่างกัน ติดตั้ง Git อย่างไร และ sign in ครั้งเดียวให้ push ได้
---

> [!aha] Git คือระบบ save ของทั้งโปรเจกต์ ทุก save มีข้อความกำกับ และย้อนกลับไปจุดไหนก็ได้

## Git กับ GitHub ไม่ใช่อย่างเดียวกัน

นึกถึงวิดีโอเกม **Git** คือปุ่ม save บนเครื่องเกม เก็บจุด save ไว้ในคอมของคุณเอง **GitHub** คือ cloud ที่อัปโหลด save ขึ้นไป ให้เพื่อนเห็นและช่วยเพิ่มได้

| | Git | GitHub |
|---|---|---|
| คืออะไร | โปรแกรมในคอมของคุณ | เว็บไซต์ |
| ต้องใช้ internet | ไม่ | ใช่ |
| หน้าที่ | บันทึกประวัติของไฟล์ | เก็บสำเนา online และให้หลายคนทำงานด้วยกัน |

## คำที่จะได้เจอ

| คำ | ความหมาย |
|---|---|
| Repository (repo) | folder โปรเจกต์ที่ Git ติดตามอยู่ |
| Commit | จุด save หนึ่งจุด พร้อมข้อความ |
| Branch | สายงานที่แยกออกไป |
| Remote | สำเนาของ repo ที่อยู่ที่อื่น ปกติคือบน GitHub |
| Push | ส่ง commit ของคุณไปที่ remote |
| Pull | ดึง commit ใหม่จาก remote ลงมา |
| Pull request (PR) | ขอให้ merge branch ของคุณ โดยให้คนอื่นตรวจก่อน |
| Issue | บันทึกบน GitHub เรื่อง bug งาน หรือไอเดีย |

## ติดตั้ง Git

| ระบบ | วิธี |
|---|---|
| Windows | ดาวน์โหลดจาก [git-scm.com](https://git-scm.com/downloads) ใช้ตัวเลือกเริ่มต้นได้เลย จะได้ **Git Bash** ด้วย |
| macOS | รัน `xcode-select --install` |
| Raspberry Pi, Ubuntu | รัน `sudo apt install git` |

ตรวจว่าติดตั้งได้:

```bash
git --version
```

## บอก Git ว่าคุณคือใคร

ทุก commit ลงชื่อด้วยชื่อและ email ตั้งครั้งเดียวพอ

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
```

> [!warn] ใครที่เห็น repo สาธารณะก็เห็น email นี้ GitHub มีที่อยู่ `noreply` แบบส่วนตัวให้ที่ Settings, Emails ใช้อันนั้นถ้าไม่อยากเปิดเผย email จริง

## Sign in เข้า GitHub

สมัครบัญชีที่ [github.com](https://github.com) push ครั้งแรกต้อง sign in โดย password ของ GitHub **ใช้ใน terminal ไม่ได้**

| วิธี | ทำงานอย่างไร | เหมาะกับ |
|---|---|---|
| Sign in ผ่าน browser | Git for Windows เปิดหน้าต่าง browser ให้เอง | laptop Windows ของตัวเอง |
| GitHub CLI | ติดตั้ง `gh` แล้วรัน `gh auth login` | ทุกระบบ |
| SSH key | สร้าง key แล้วเพิ่มครึ่งที่เป็น public ใน GitHub | Raspberry Pi หรือ server |

ตั้งค่า SSH key:

```bash
ssh-keygen -t ed25519 -C "you@example.com"
cat ~/.ssh/id_ed25519.pub
ssh -T git@github.com
```

คัดลอกบรรทัดที่ `cat` พิมพ์ออกมา ไปใส่ที่ GitHub, Settings, SSH and GPG keys ก่อนรันคำสั่งสุดท้าย ห้ามแชร์ไฟล์ที่ไม่มี `.pub` เพราะนั่นคือ private key เมื่อใช้ SSH key ให้ clone ด้วยที่อยู่ที่ขึ้นต้นด้วย `git@github.com:`

> [!warn] บนคอมของโรงเรียนที่ใช้ร่วมกัน ใช้เสร็จให้ sign out ไม่อย่างนั้นคนถัดไป push ในชื่อคุณได้ บน Windows ให้ลบรายการ `github.com` ใน Credential Manager

## ลองทำ

1. รัน `git --version`
2. ตั้งชื่อและ email แล้วรัน `git config --global --list` เพื่อตรวจ
3. อธิบายด้วยคำของตัวเองว่า Git กับ GitHub ต่างกันอย่างไร

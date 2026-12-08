---
title: ระบบปฏิบัติการ
summary: ระบบปฏิบัติการทำอะไร ไฟล์และ path ทำงานอย่างไร และโปรแกรมที่กำลังรันคืออะไร
---

> [!aha] ระบบปฏิบัติการคือผู้จัดการ โปรแกรมขอ memory ไฟล์ และอุปกรณ์จากมัน จึงไม่แย่งกัน

## ทำอะไรบ้าง

| งาน | ตัวอย่าง |
|---|---|
| รันโปรแกรม | เปิด editor และ browser |
| แบ่ง CPU และ memory | ฟังเพลงไปพิมพ์ไป |
| ดูแลไฟล์ | folder ชื่อ สิทธิ์ |
| คุยกับ hardware | ใช้ **driver** กับเครื่องพิมพ์ กล้อง บอร์ด USB |
| แยกผู้ใช้ออกจากกัน | บัญชีและ password |

## ตัวที่พบบ่อย

| ระบบ | มักอยู่บน |
|---|---|
| Windows | PC ที่โรงเรียนและบ้าน |
| macOS | คอม Apple |
| Linux | server, Raspberry Pi มีหลายรุ่นเรียกว่า distribution เช่น Ubuntu |
| Android, iOS | โทรศัพท์และ tablet |

## ไฟล์และ path

**path** คือที่อยู่ของไฟล์

```
Windows:        C:\Users\ann\Documents\robot\main.py
macOS:          /Users/ann/Documents/robot/main.py
Linux:          /home/ann/Documents/robot/main.py
```

```
Documents/
├── robot/
│   ├── main.py          <- you are in robot/
│   └── data/
│       └── log.csv      data/log.csv
└── notes.txt            ../notes.txt
```

| ชนิดของ path | เริ่มจาก | ตัวอย่าง |
|---|---|---|
| Absolute | บนสุดของ drive หรือระบบ | `/home/ann/Documents/notes.txt` |
| Relative | folder ที่คุณอยู่ | `data/log.csv` |

`.` คือ folder นี้ และ `..` คือ folder ข้างบน error "หาไฟล์ไม่เจอ" หลายครั้งเกิดจากรัน relative path ผิด folder

ตัวอักษรหลังจุด เช่น `.py` หรือ `.jpg` บอกระบบว่าจะเปิดด้วยโปรแกรมอะไร ให้เปิดการแสดงนามสกุลไฟล์ไว้ `photo.jpg.exe` จะได้ปลอมเป็นรูปไม่ได้

## Process

**โปรแกรม**คือไฟล์ที่รออยู่ใน disk **process** คือโปรแกรมนั้นตอนกำลังรัน โปรแกรมเดียวมีหลาย process ได้

| ดูและหยุด process | ที่ไหน |
|---|---|
| Windows | Task Manager |
| macOS | Activity Monitor |
| Linux | `top`, `ps`, `kill` |

## สิทธิ์

**administrator** (Windows) หรือ **root** (Linux) เปลี่ยนได้ทุกอย่าง รวมถึงทำระบบพัง ให้ทำงานเป็นผู้ใช้ธรรมดา และให้สิทธิ์สูงเมื่อรู้ว่าต้องใช้เพราะอะไรเท่านั้น

## ลองทำ

1. หา path เต็มของไฟล์ที่สร้างสัปดาห์นี้
2. จาก `robot/` ในแผนผังด้านบน path ไปหา `notes.txt` คืออะไร

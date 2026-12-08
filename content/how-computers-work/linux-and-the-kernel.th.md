---
title: Linux และ kernel
summary: kernel ทำอะไร คอม boot อย่างไร Linux distribution คืออะไร และจะเลือกอย่างไร
---

> [!aha] พูดอย่างเคร่งครัด "Linux" คือ kernel ส่วน distribution คือ kernel บวกเครื่องมือ package manager และมักมี desktop ด้วย

## Kernel

kernel คือแกนกลางของระบบปฏิบัติการ เป็นส่วนเดียวที่ควบคุม hardware ได้โดยตรง

```
┌──────────────────────────────┐
│ Programs: browser, Python    │  user space
├──────────────────────────────┤
│ Libraries, shell, desktop    │  user space
├──────────────────────────────┤  system calls
│ Kernel                       │  kernel space
├──────────────────────────────┤
│ Hardware: CPU, RAM, disk     │
└──────────────────────────────┘
```

| งานของ kernel | หมายความว่า |
|---|---|
| Scheduling | ตัดสินว่า process ไหนได้ใช้ CPU ต่อ |
| Memory | ให้แต่ละ process มีพื้นที่ของตัวเอง อ่านของกันไม่ได้ |
| Driver | คุยกับอุปกรณ์ |
| File system | เปลี่ยน block บน disk ให้เป็นไฟล์และ folder |
| Networking | ส่งและรับ packet |
| Security | ตรวจผู้ใช้และสิทธิ์ |

โปรแกรมขอสิ่งต่างๆ จาก kernel ผ่าน **system call** เช่น "เปิดไฟล์นี้" ถ้าโปรแกรมพัง ปกติหยุดแค่โปรแกรมนั้น ถ้า kernel พัง ทุกอย่างหยุด: kernel panic บน Linux หรือจอฟ้าบน Windows

| การออกแบบ | แนวคิด | ตัวอย่าง |
|---|---|---|
| Monolithic | service ส่วนใหญ่รันใน kernel | Linux ซึ่งโหลด module เพิ่มได้ |
| Microkernel | kernel เล็กมาก service รันอยู่ข้างนอก | QNX, MINIX |
| Hybrid | ผสมกัน | Windows NT, macOS (XNU) |

บน Linux `uname -r` แสดง version ของ kernel และ `lsmod` แสดง module ที่โหลดอยู่

## คอม boot อย่างไร

1. firmware (UEFI หรือ BIOS) ตรวจ hardware
2. bootloader บน PC มักเป็น GRUB โหลด kernel
3. kernel เตรียม hardware แล้วเริ่ม process แรก ปกติคือ `systemd`
4. service ต่างๆ เริ่มทำงาน แล้วได้หน้า login

Raspberry Pi boot จาก firmware ของตัวเองกับ SD card ไม่ใช้ GRUB

## เลือก distribution

| Distribution | เหมาะกับ | Package manager |
|---|---|---|
| Linux Mint | desktop Linux ครั้งแรก หน้าตาคุ้นเคย | `apt` |
| Ubuntu | มือใหม่และ server มีคู่มือเยอะ | `apt` |
| Raspberry Pi OS | Raspberry Pi | `apt` |
| Debian | server ที่เสถียร เปลี่ยนช้า | `apt` |
| Fedora | ซอฟต์แวร์ใหม่ นักพัฒนา | `dnf` |
| Arch | เรียนรู้โดยประกอบเอง update แบบต่อเนื่อง | `pacman` |
| Kali | ทดสอบความปลอดภัยเมื่อได้รับอนุญาต ไม่เหมาะใช้ประจำวัน | `apt` |

ถามตามลำดับนี้:

1. hardware อะไร เครื่องเก่าหรือเล็กต้องใช้ desktop ที่เบา
2. ใช้ทำอะไร ใช้ประจำวัน server บอร์ด หรือเรียนรู้
3. อยากได้ของใหม่หรือความเสถียร
4. มีคนช่วยไหม เลือกตัวที่ครูหรือเพื่อนใช้

ลองครั้งแรก Ubuntu หรือ Linux Mint เป็นตัวเลือกที่ปลอดภัย

## Desktop environment

| Desktop | ความรู้สึก |
|---|---|
| GNOME | เรียบง่าย ใช้ workspace เป็นหลัก |
| KDE Plasma | ปรับแต่งได้มาก |
| Cinnamon | taskbar และเมนูแบบคลาสสิก |
| Xfce | เบา เหมาะกับเครื่องแรงน้อย |

server หลายเครื่องไม่มี desktop มีแต่ terminal

## ลองโดยไม่ต้องล้างคอม

| วิธี | ความเสี่ยงต่อไฟล์ |
|---|---|
| Virtual machine (VirtualBox) | ต่ำสุด |
| WSL บน Windows รัน `wsl --install` | ต่ำ |
| Live USB เลือก "ลองโดยไม่ติดตั้ง" | ต่ำ ถ้าไม่กด Install |
| Dual boot | เสี่ยงข้อมูลหายจริง backup ก่อน |

## Package และสิทธิ์

```bash
sudo apt update              # refresh the package list
sudo apt install git         # install
ls -l                        # show permissions
chmod +x run.sh              # allow running a script
```

ใน `-rwxr-xr--` สามกลุ่มคือ เจ้าของ group และคนอื่น `r` คืออ่าน `w` คือเขียน `x` คือรัน

> [!warn] อ่านคำสั่งให้เข้าใจก่อนรันด้วย `sudo`

## ลองทำ

1. วาดว่า Python อยู่ตรงไหนในแผนภาพด้านบน
2. เลือก distribution สำหรับ laptop เก่า และสำหรับ server ที่บ้าน พร้อมบอกเหตุผล

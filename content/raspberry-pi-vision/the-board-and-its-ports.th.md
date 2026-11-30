---
title: บอร์ดและช่องเชื่อมต่อ
summary: พาชมบอร์ด Raspberry Pi 4: chip ตรงกลาง และ port กับ connector ทุกตัวรอบขอบ
---

> [!aha] Raspberry Pi คือคอมพิวเตอร์ครบเครื่องบนบอร์ดเล็กใบเดียว processor memory network และ video อยู่ครบ ของที่ไม่ได้ให้มาคือ hard drive ที่จ่ายไฟ และจอ จึงมี port รอบขอบไว้ต่อของเหล่านั้น

## คอมพิวเตอร์ขนาดบัตร

วิชาของคุณใช้ **Raspberry Pi 4** chip หลักคือ Broadcom **BCM2711**: processor ARM Cortex-A72 64-bit สี่ core และส่วน graphics ใน package เดียว ข้างๆ คือ RAM และ chip ไร้สายที่มี Wi-Fi สองย่านกับ Bluetooth 5.0 เป็นคอมพิวเตอร์จริง แต่เล็กและกำลังต่ำ บทหลังๆ จึงย่อภาพและ model ก่อนรัน คลิกส่วนไหนของบอร์ดด้านล่างเพื่อดูว่าใช้ทำอะไร

```widget
piboard
```

> [!compare] เหมือนห้องชุดเล็กๆ ที่มีประตูอยู่หลายจุด port คือประตูและหน้าต่าง: ไฟเข้าประตูหนึ่ง video ออกอีกประตู และแถว pin GPIO คือประตูโรงช่างบานใหญ่ด้านบนที่อุปกรณ์ electronic ทั้งหมดเข้ามา

> [!more] สรุปสั้น: มันรัน Linux
> เพราะเป็นคอมพิวเตอร์ครบเครื่อง จึงรันระบบปฏิบัติการเต็มตัว: **Linux** และเจาะจงคือ **Debian** Raspberry Pi OS ที่ flash ลงการ์ดสร้างบน Debian และ folder วิชาตั้งค่าบน Debian GNU/Linux 13 (trixie) 64-bit คำสั่งในวิชานี้ เช่น `ls`, `sudo apt install` และ `pip` จึงเป็นคำสั่ง Linux ธรรมดา และ Pi ทำตัวเหมือน PC Linux เครื่องเล็ก ไม่ใช่ microcontroller ที่รันโปรแกรมเดียว

## port ต่างๆ

ตารางนี้แสดง connector ทุกตัวบนบอร์ด เป็นสเปกมาตรฐานของ Pi 4 Model B ส่วนขนาด RAM ขึ้นกับรุ่นที่มี ดูที่ฉลากหรือรัน `free -h` ใน terminal

| Port | จำนวน | ใช้ทำอะไร |
|---|---|---|
| ไฟเข้า USB-C | 1 | รับไฟ 5 volt ใช้ที่จ่ายไฟดีๆ เพราะตัวอ่อนทำให้ Pi ลดความเร็วหรือ reboot |
| micro-HDMI | 2 | ส่ง video ออกจอ ต้องใช้สาย micro-HDMI to HDMI |
| USB 3.0 (สีน้ำเงิน) | 2 | USB เร็ว เหมาะกับ webcam หรือ drive |
| USB 2.0 (สีดำ) | 2 | USB ช้ากว่า ใช้กับ keyboard และ mouse ได้สบาย |
| Gigabit Ethernet | 1 | network แบบใช้สาย |
| ช่องเสียงและ video 3.5 mm | 1 | หูฟัง หรือ composite video |
| CSI connector | 1 | สายแพสำหรับ camera module ของ Raspberry Pi |
| DSI connector | 1 | สายแพสำหรับจอสัมผัสของทางการ |
| ช่อง microSD | 1 | คือ "hard drive" อยู่ใต้บอร์ด |
| แถว GPIO 40 pin | 1 | จุดต่อ LED ปุ่มกด sensor motor และ LCD |

## ตัวที่สำคัญที่สุด: GPIO

**แถว 40 pin** คือสิ่งที่ทำให้ Pi ต่างจากคอมพิวเตอร์ทั่วไป บทถัดไปจะต่ออุปกรณ์จริงเข้ากับมัน สำหรับงาน vision มีสอง port ที่สำคัญ:

- **USB** สำหรับ webcam camera จะปรากฏเป็น `/dev/video0` และ OpenCV เปิดด้วย `cv.VideoCapture(0)`
- **CSI** ถ้าใช้ camera สายแพแทน `rpicam-hello --list-cameras` บอกว่าตรวจเจอ camera ไหม และจะขึ้น "No cameras available!" ถ้าไม่เจอทั้ง camera CSI และ USB

## ลองทำดู

1. ใช้ port ไหนจ่ายไฟให้ Pi และถ้าที่จ่ายไฟอ่อนจะเกิดอะไร
2. ระบบปฏิบัติการอยู่ที่ไหน และอยู่ตรงไหนของบอร์ด
3. webcam เปิดไม่ติด สองคำสั่งไหนในบทนี้ใช้ตรวจว่า Pi เห็นมันไหม
4. ทำไมต้องใช้สาย micro-HDMI to HDMI ไม่ใช่ HDMI ธรรมดา

## สรุปท้ายบท

| เครื่องมือ | ภาพในชีวิตจริง | ทำอะไร |
|---|---|---|
| BCM2711 | สมองของห้องชุด | สี่ core 64-bit และ graphics ใน chip เดียว |
| microSD | ตู้เอกสารในห้องใต้ดิน | เก็บ OS และไฟล์ |
| USB-C | ปลั๊กไฟบ้าน | นำไฟ 5 volt เข้า |
| micro-HDMI | หน้าต่างไปยังจอ | ส่ง video ออก |
| USB 3.0 / 2.0 | ประตูข้างบานเร็วและบานช้า | เสียบ webcam keyboard mouse |
| แถว GPIO | ประตูโรงช่าง | ต่ออุปกรณ์ electronic จริง |

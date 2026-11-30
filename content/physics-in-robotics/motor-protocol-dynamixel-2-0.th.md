---
title: โปรโตคอลมอเตอร์: Dynamixel 2.0
summary: ESP32 ส่งอะไรให้ motor จริง ๆ ทีละ byte
---

> [!aha] `Motor.turnWheel(1, LEFT, 50)` ดูเหมือนบรรทัดเดียว แต่มันสร้างข้อความสั้น ๆ เป็น byte ที่มี header, ID, คำสั่ง และ checksum motor เชื่อฟังเฉพาะข้อความที่มีรูปแบบนี้เป๊ะ

## packet

**packet** คือแถวของ byte ใน Dynamixel Protocol 2.0 ทุก packet เริ่มด้วย header เดียวกัน แล้วบอกว่าส่งถึงใคร ยาวเท่าไร และให้ทำอะไร จบด้วย **CRC** ซึ่งเป็น checksum ให้ motor เช็กว่าไม่มีอะไรเสียหายระหว่างทาง

| Bytes | ความหมาย |
|---|---|
| `FF FF FD 00` | header เหมือนเดิมเสมอ |
| ID | motor ตัวไหน (1 หรือ 2) |
| length (2 bytes) | มีอีกกี่ byte ตามมา |
| instruction | `0x03` คือเขียนค่า |
| address (2 bytes) | จะเปลี่ยนค่าตั้งตัวไหน |
| data | ค่าใหม่ |
| CRC (2 bytes) | checksum |

> [!more] สรุปสั้น: โครงเดิมทุกครั้ง
> header, ID, length, instruction, address, data และ CRC จากคำสั่งหนึ่งไปอีกคำสั่ง เปลี่ยนแค่ address กับ data

## เปิด motor

ก่อนล้อจะหมุน ต้องเขียนค่าตั้งสองตัวครั้งเดียวใน `Motor.begin()` ตัวแรกเปิด **torque** ที่ address `0x40` ตัวที่สองตั้ง **operating mode** ที่ address `0x0B` ให้ motor รับคำสั่งความเร็ว

```cpp
packet[7]  = 0x03;     // write
packet[8]  = 0x40;     // address: torque enable
packet[10] = 0x01;     // value: on
```

> [!more] สรุปสั้น: begin() ตั้งค่าให้
> `Motor.begin()` เปิด torque และตั้งโหมดให้ motor 1 และ 2 ถ้าไม่เรียก คำสั่งความเร็วจะไปถึงแต่ไม่เกิดอะไร

## ตั้งความเร็ว

ความเร็วถูกเขียนไปที่ address `0x68` (goal velocity) เป็นตัวเลข 4 byte motor นับเป็นขั้นละ **0.229 RPM** library จึงเอา RPM หารด้วย 0.229 ล้อฝั่ง `RIGHT` ได้ตัวเลขเดียวกันแต่ติดลบ เพราะ motor ติดกลับด้าน

```cpp
int Speed = RPM / 0.229;          // 49.9 RPM becomes 217
if (SIDE == RIGHT) Speed = Speed * (-1);
```

> [!more] สรุปสั้น: RPM เป็นหน่วยของ motor
> 49.9 RPM คือ 217 ขั้น ส่งเป็น byte `D9 00 00 00` ที่ล้อขวาตัวเลขคือ -217 ซึ่งคือ `27 FF FF FF`

> [!more] คณิต: two's complement
> ตัวเลขติดลบเก็บเป็น `2^32` ลบด้วยขนาดของมัน -217 จึงกลายเป็น `0xFFFFFF27` byte ถูกส่งโดยตัวเล็กสุดก่อน (little-endian) จึงไปถึงเป็น `27 FF FF FF`

## สอง protocol ใน folder เดียว

ใน folder มีของปนกัน `Motor.h` และ `Motor.cpp` อธิบาย **Protocol 1.0** ที่เก่ากว่า (header `FF FF`) แต่ `turnWheel` เรียก `turn()` จาก `MotorV2.h` ซึ่งสร้าง packet แบบ **Protocol 2.0** ล้อจึงใช้ได้ แต่ function อื่นใน `Motor.h` เช่น `move` และ `readPosition` จะส่ง packet ผิดชนิดให้ motor

> [!more] สรุปสั้น: turnWheel เท่านั้นที่ปลอดภัย
> ใช้แค่ `Motor.begin()` และ `Motor.turnWheel()` ส่วนที่เหลือของ library เขียนมาสำหรับ protocol คนละตัวกับที่ motor ฟัง

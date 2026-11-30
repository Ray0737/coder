---
title: การตั้งค่าโปรเจกต์
summary: ต้องติดตั้งอะไร ไฟล์ไหนอยู่ด้วยกัน และ sketch หุ่นยนต์ทุกตัวมีโครงแบบไหน
---

> [!aha] sketch หุ่นยนต์ทุกตัวเป็นสูตรเดียวกัน: เริ่ม motor รอไม่กี่วินาที รันท่าทั้งหมดครั้งเดียว แล้วปล่อย `loop()` ว่าง

## ของที่ต้องใช้

ไม่มี Python ในวิชานี้ sketch เป็น Arduino C++ ส่งเข้า ESP32 จาก Arduino IDE (หรือ PlatformIO) มีสามอย่างที่ต้องตรงกับที่วิชาใช้

| รายการ | ใช้อะไร |
|---|---|
| ESP32 board package | **2.0.17** หาได้ง่ายใน Boards Manager |
| library ของ motor | `Motor.h`, `Motor.cpp` และ `MotorV2.h` ใน folder ชื่อ `src` ในโฟลเดอร์เดียวกับไฟล์ `.ino` |
| library ของ servo | `ESP32Servo` จาก Library Manager (ใช้เฉพาะงานสุดท้าย) |

```cpp
#include "src/Motor.h"      // the motor library, in the src folder
#include <ESP32Servo.h>     // only the final task uses the arm
```

> [!more] สรุปสั้น: version และ folder
> ติดตั้ง board package **esp32** version 2.0.17 และเก็บไฟล์ motor สามตัวไว้ใน folder `src` ข้าง sketch board package version อื่นอาจทำงานไม่เหมือนกัน ถ้าได้ให้ใช้ตัวเดียวกัน

```cta
github-logo | รับไฟล์ของวิชา | library ของ motor, sketch, แบบวาด และไฟล์ CAD
Code - Robot on GitHub | https://github.com/eai-spsm/M.4-Classwork/tree/main/Code%20-%20Robot | เปิด folder
```

## โครงของ sketch

ทุกงานมีโครงเดียวกัน `setup()` เปิด serial port และ motor แล้วรอ 5 ถึง 10 วินาทีให้เราถอยออกและวางหุ่น จากนั้นรันท่า**ครั้งเดียว** และ `loop()` ว่าง เพราะหุ่นไม่ได้ทำอะไรซ้ำ ๆ

```cpp
#define DirectionPin 4
#define BaudRate 115200

void setup() {
  Serial.begin(115200);
  Motor.begin(BaudRate, DirectionPin, &Serial2);
  delay(5000);               // time to get your hands away
  execute();                 // all the moves, one time
}

void loop() { }
```

> [!more] สรุปสั้น: รันครั้งเดียว แล้วจบ
> ภารกิจอยู่ใน `setup()` หรือใน function ที่มันเรียก วิธีเดียวที่จะหยุดการรันที่ผิดคือตัดไฟ การทดสอบครั้งแรกจึงควรสั้น

## เรื่องที่ควรรู้ก่อนรัน

library ของ motor ใช้ได้ แต่มีเรื่องให้แปลกใจ `Motor.begin()` ไม่สนใจเลขขาและ baud rate ที่ส่งเข้าไป ใช้ `Serial2` ที่ 115200 และขา 4 เสมอ การเปลี่ยนใน sketch จึงไม่เปลี่ยนอะไร และ `Task Exercise.ino` ลืม semicolon หลัง `int i = 1` จึง compile ไม่ผ่านจนกว่าจะเติม

> [!more] สรุปสั้น: คำเตือนตรง ๆ สองข้อ
> จะเปลี่ยนขากำหนดทิศหรือ serial port ต้องแก้ไฟล์ library ไม่ใช่ตรงที่เรียก และเมื่อ sketch compile ไม่ผ่าน ให้อ่านบรรทัด error ก่อน เพราะ `;` หายตัวเดียวก็พอ

---
title: GPIO ต่อกับอะไรได้บ้าง
summary: แถว 40 pin บน Pi: pin ไหนเป็นไฟเลี้ยง ground และ GPIO ทั่วไป และ script ควรเริ่มกับจบอย่างปลอดภัยอย่างไร
---

> [!aha] **GPIO** ย่อมาจาก general-purpose input/output แต่ละ pin คือ switch จิ๋วที่ควบคุมจาก code ได้ เป็น **output** จะตั้งสายเป็น HIGH (3.3 volt) หรือ LOW (0 volt) เป็น **input** จะอ่านว่ามีอะไรข้างนอกดันสายให้สูงหรือต่ำ

## แถว 40 pin

แถวนี้มี 40 pin สองแถว ไม่ใช่ GPIO ทั้งหมด หลายตัวเป็นไฟเลี้ยงหรือ ground และบางตัวมีหน้าที่พิเศษ ทุก pin มีสองชื่อ และการสับสนสองชื่อนี้คือความผิดที่พบบ่อยที่สุด script ของคุณใช้ **เลข BCM** ตั้งด้วย `GPIO.setmode(GPIO.BCM)` ดังนั้น `GPIO18` คือ pin ตำแหน่งที่ 12 คลิก pin ในแผนภาพด้านล่างเพื่อดูหน้าที่ และลองแท็บ "Used in the course"

| ระบบเลข | หมายความว่า | ตัวอย่าง |
|---|---|---|
| **Physical** (board) | นับตาม pin จาก 1 ถึง 40 | Pin 12 |
| **BCM** (Broadcom) | เลข GPIO ของ chip เอง | GPIO18 |

```widget
gpiopins
```

> [!compare] เหมือนที่นั่งในโรงหนัง แต่ละที่มีป้ายแถวกับคอลัมน์บนตั๋ว (ตำแหน่งจริง) และเลขที่ผู้จัดการใช้ในรายชื่อแขก (เลข BCM) ต้องใช้เลขที่รายชื่อของผู้จัดการคาดไว้ และ `setmode` คือการบอก code ว่าหมายถึงรายชื่อไหน

## ชนิดของ pin

| ชนิด | Pin | คืออะไร |
|---|---|---|
| ไฟ 3.3 V | 1, 17 | จ่ายไฟ 3.3 volt |
| ไฟ 5 V | 2, 4 | ตรงจากที่จ่ายไฟ 5 volt |
| Ground | 6, 9, 14, 20, 25, 30, 34, 39 | 0 volt ทุกวงจรต้องมี |
| GPIO ทั่วไป | ส่วนใหญ่ที่เหลือ | digital เข้าหรือออก |
| Hardware PWM | GPIO12, 13, 18, 19 | ทำ PWM ได้เรียบ |
| Bus I2C | GPIO2 (SDA, pin 3), GPIO3 (SCL, pin 5) | สองสายของ LCD I2C ถูกกำหนดตายตัวโดย hardware |

## กฎสามข้อที่ปกป้อง pin

- **3.3 volt เท่านั้น** pin GPIO ทน 5 volt ไม่ได้ pin Echo ของ HC-SR04 ให้ 5 volt จึงต้องใส่ voltage divider บนสายนั้น
- **กระแสนิดเดียว** pin จ่ายให้ LED ผ่าน resistor ได้ แต่จ่าย motor ไม่ได้เด็ดขาด ใช้บอร์ด driver ตามหัวข้อ motor ในบทถัดไป
- **เก็บกวาด** จบทุก script ด้วย `GPIO.cleanup()` ใน block `finally` เพื่อให้ pin ถูกปล่อยแม้หลัง Ctrl+C หรือโปรแกรมพัง

## Ctrl+C และ cleanup: จบ script อย่างปลอดภัย

script ที่มี `while True:` ไม่จบเอง จึงหยุดด้วย **Ctrl+C** ใน terminal ส่วนนี้ต่างจาก Arduino จึงควรเข้าใจ

1. **Ctrl+C** ส่ง interrupt Python จะ raise **`KeyboardInterrupt`** ในบรรทัดที่กำลังรัน
2. block **`except KeyboardInterrupt:`** จับไว้ โปรแกรมจึงจบสุภาพแทนการพังด้วย error ตรงนี้เหมาะจะพิมพ์ข้อความ
3. จากนั้น block **`finally:`** ทำงาน **เสมอ**: หลังจบปกติ หลัง Ctrl+C และแม้หลังพัง
4. **`GPIO.cleanup()`** ใน `finally` คืนทุก pin ที่ใช้ให้ระบบ กลับเป็น input

```python
GPIO.setmode(GPIO.BCM)
try:
    while True:
        ...                                   # the main loop
except KeyboardInterrupt:
    print("\nProgram interrupted by user.")    # Ctrl+C lands here
finally:
    GPIO.cleanup()                            # always runs, releases the pins
```

> [!warn] ถ้าข้าม cleanup pin จะค้างสถานะสุดท้าย LED ยังติด motor ยังหมุน และรันรอบหน้าจะบ่นว่า "channel is already in use" PWM object ต้อง `pwm.stop()` ก่อน `GPIO.cleanup()` Arduino ไม่มีขั้นนี้: `loop()` รันจนตัดไฟ ส่วน Pi รัน script ของคุณเป็นโปรแกรมหนึ่งในหลายตัว จึงต้องคืน pin ตอนจบ

> [!aha] **hardware เดียวกับวิชา microcontroller** LED ปุ่มกด ultrasonic sensor motor driver servo และ LCD ในวิชานี้คือตัวเดียวกับที่ต่อกับ Arduino หรือ ESP32 การต่อสายและ electronic ไม่เปลี่ยนเลย สิ่งที่เปลี่ยนคือ **code**: Python บน Pi แทน C++ บน microcontroller พร้อมนิสัยใหม่ไม่กี่อย่าง เช่น `GPIO.setmode`, `GPIO.cleanup()` และ duty cycle ของ PWM เป็น 0 ถึง 100

## ลองทำดู

1. GPIO18 คือ pin ตำแหน่งไหน และ pin ตำแหน่งที่ 33 คือเลข BCM อะไร
2. ทำไม `GPIO.cleanup()` อยู่ใน block `finally` ไม่ใช่แค่ท้ายไฟล์
3. ถ้า script ไม่มี `GPIO.cleanup()` LED ที่ติดอยู่จะเป็นอย่างไรเมื่อกด Ctrl+C

## สรุปท้ายบท

| เครื่องมือ | ภาพในชีวิตจริง | ทำอะไร |
|---|---|---|
| pin GPIO | switch ไฟที่สั่งจาก code ได้ | output (ตั้ง HIGH หรือ LOW) หรือ input (อ่าน) |
| BCM กับ physical | ป้ายบนตั๋ว กับเลขในรายชื่อแขก | สองวิธีเรียก pin เดียวกัน |
| `KeyboardInterrupt` | กดปุ่มหยุด | สิ่งที่ Ctrl+C raise ใน script |
| `GPIO.cleanup()` | เก็บเครื่องมือเข้าที่ | ปล่อย pin เมื่อ script จบ |

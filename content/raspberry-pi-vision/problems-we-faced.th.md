---
title: ปัญหาที่เราเจอ
summary: error ที่จะเจอจริงบน Pi สาเหตุของแต่ละตัว และวิธีแก้ที่ได้ผล
---

> [!aha] error บน Pi แทบทั้งหมดมาจากสี่สาเหตุ: **ผิด environment** **ไม่มีจอ** **camera ไม่ว่างหรือหายไป** หรือ **interface ถูกปิดอยู่** จับคู่ข้อความกับสาเหตุ แล้วทางแก้มักเป็นบรรทัดเดียว

## สี่ตระกูล

| ตระกูล | ข้อความที่มักเจอ | สาเหตุในประโยคเดียว |
|---|---|---|
| ผิด environment | `No module named 'cv2'`, `'ultralytics'`, `'rpi_lcd'`, `externally-managed-environment`, `Python.h` | ไม่ได้อยู่ใน environment ที่ package อยู่ |
| ไม่มีจอ | `qt.qpa.xcb: could not connect to display` ตามด้วย `Aborted` | เปิดหน้าต่างโดยไม่มีจอให้แสดง |
| Camera | `Could not open camera device at index 0`, `No cameras available!` | ไม่มี camera หรือโปรแกรมอื่นใช้อยู่ |
| Interface ปิด | `i2cdetect` ขึ้นตารางว่าง | ยังไม่เปิด I2C หรือต่อสายผิด |

## แต่ละแบบแก้อย่างไร

### ผิด environment

activate virtual environment ของโปรเจกต์ก่อน แล้วค่อยติดตั้งหรือรัน ควรแก้ที่ต้นเหตุ ไม่ใช่ฝืน เพราะ `--break-system-packages` ปิดตัวตรวจความปลอดภัย ใช้เมื่อตั้งใจจะเปลี่ยน Python ของระบบจริงๆ เท่านั้น

```bash
source venv/bin/activate
pip install rpi_lcd
```

### ไม่มีจอ

ใส่ `DISPLAY=:0` หน้าคำสั่ง และเปิดหน้าต่าง screen share หรือ VNC ไว้ให้ภาพมีที่แสดง หรือลบ `cv.imshow` และ `cv.waitKey` แล้วรันแบบ headless

```bash
DISPLAY=:0 python3 lcd_yolo.py
```

### Camera ไม่ว่าง

หาว่าใครจับอยู่ แล้วปล่อยมัน

```bash
lsusb
ls /dev/video*
fuser /dev/video0
kill <pid>
```

### I2C ตารางว่าง

เปิด I2C แล้ว reboot จากนั้นตรวจ bus และสายไฟ

```bash
sudo raspi-config        # Interface Options, I2C, Enable
sudo reboot
ls /dev/i2c*
sudo i2cdetect -y 1
```

## สองอย่างที่ดูเหมือน bug แต่ไม่ใช่

| ที่เห็น | เพราะอะไร |
|---|---|
| servo อ่อนแรงหลัง script จบ | `servo.stop()` และ `GPIO.cleanup()` หยุด pulse ของ PWM จึงไม่มีอะไรยึดแขนไว้ ถ้าอยากให้ค้างตำแหน่งสุดท้าย ให้เอาสองคำสั่งนี้ตอนท้ายออก |
| `TypeError: unsupported operand type(s) for &: 'NoneType' and 'int'` หลัง "Done" | cleanup ซ้ำที่ไม่อันตราย: PWM object พยายามหยุด channel อีกครั้งหลัง `GPIO.cleanup()` เป็นแค่ข้อความ ข้ามได้ |

> [!compare] เหมือนหมออ่านอาการ อาการไอมาจากได้หลายสาเหตุ แต่ที่เจอบ่อยมีไม่กี่อย่าง ตัดตัวที่เจอบ่อยออกก่อน: "เปิด environment ถูกไหม มีจอไหม camera ว่างไหม" ส่วนใหญ่คำตอบคือหนึ่งในนี้

## ป้องกันไว้ก่อน

- รัน `./setup.sh` หนึ่งครั้ง และ `source venv/bin/activate` ทุกครั้งก่อนรันอะไร
- เลือก interpreter ให้ถูกใน VS Code จะได้ไม่มีเส้นแดงใต้ import โดยไม่มีเหตุ
- จบ script GPIO ด้วย `try` / `except KeyboardInterrupt` / `finally: GPIO.cleanup()`
- ปิด script camera รอบก่อนก่อนเริ่มรอบใหม่

## ลองทำดู

1. script พิมพ์ `qt.qpa.xcb: could not connect to display` แล้ว `Aborted` นับเป็นกี่ปัญหา และแก้อย่างไร
2. `No module named 'ultralytics'` ทั้งที่ติดตั้งเมื่อวาน สาเหตุที่เป็นไปได้มากที่สุดคืออะไร
3. จะหา process ที่จับ camera อยู่และหยุดมันได้อย่างไร
4. servo ตกอ่อนแรงเมื่อ script จบ เป็น bug ไหม และจะเปลี่ยนอย่างไร

## สรุปท้ายบท

| เครื่องมือ | ภาพในชีวิตจริง | ทำอะไร |
|---|---|---|
| `source venv/bin/activate` | เปิดกล่องข้าวให้ถูกใบ | แก้ "module not found" ได้เกือบทั้งหมด |
| `DISPLAY=:0` | ชี้ไปที่จอที่ถูก | แก้ error จอของ Qt |
| `fuser`, `kill` | หาและหยุดคนที่ยึด camera | ปล่อย camera ที่ไม่ว่าง |
| `raspi-config` | แผงควบคุมของ Pi | เปิด I2C และ interface อื่น |
| `finally: GPIO.cleanup()` | เก็บเครื่องมือทุกครั้ง | ปล่อย pin ไม่ว่า script จบแบบไหน |

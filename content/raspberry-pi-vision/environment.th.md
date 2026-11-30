---
title: สภาพแวดล้อมการทำงาน
summary: เก็บ Python และ package ของแต่ละโปรเจกต์แยกกล่อง ติดตั้งอย่างหนึ่งจะได้ไม่ทำอีกอย่างพัง
---

> [!aha] "บน Pi ของเราใช้ได้นะ" มักแปลว่า "ตอนนั้นใช้ Python และ package ถูกเวอร์ชันอยู่" **virtual environment** คือกล่อง package ส่วนตัวของโปรเจกต์เดียว เปิดกล่องแล้วจะได้เวอร์ชันที่รู้ว่าใช้ได้พอดี

## ทำไมต้องมี environment

Pi มี Python ที่ตัวระบบปฏิบัติการใช้งานอยู่ การติดตั้ง package ลงไปตรงๆ อาจทำให้เครื่องมือของระบบพัง Debian รุ่นใหม่จึงไม่ยอมให้ทำ และขึ้น error ด้านล่าง นี่เป็นความตั้งใจ (เรียกว่า PEP 668) ทางแก้ไม่ใช่การฝืน แต่คือทำงานใน environment ของตัวเอง

```text
error: externally-managed-environment
```

> [!compare] เหมือนกล่องข้าวของแต่ละโปรเจกต์ ใส่เฉพาะของที่ต้องใช้ และไม่มีอะไรรั่วเข้ากระเป๋านักเรียน ซึ่งก็คือ Python ของระบบ เปิดผิดกล่องก็เจอแซนด์วิชผิดอัน คือ library ผิดเวอร์ชัน

## folder ของคุณล็อกอะไรไว้

folder `Code - Raspi` ตั้งอยู่บน **Python 3.11.9** จัดการด้วย `pyenv` และใช้เวอร์ชันต่อไปนี้:

| Package | เวอร์ชัน | ใช้ทำอะไร |
|---|---|---|
| `numpy` | 2.4.6 | array: ภาพทุกภาพคือ array |
| `opencv-python` | 5.0.0.93 | camera การวาด การแสดงผล |
| `mediapipe` | 0.10.9 | ติดตามมือ |
| `RPi.GPIO` | 0.7.1 | pin และ PWM |

> [!more] สรุปสั้น: ทำไมต้อง Python 3.11
> รายการนี้อยู่ใน `requirements.txt` เวอร์ชัน Python สำคัญเพราะ `mediapipe==0.10.9` มีไฟล์ที่ build ไว้แล้ว (wheel) สำหรับ Python 3.11 บน Pi 64-bit ถ้าใช้ Python เวอร์ชันอื่น pip อาจพยายาม build จาก source ซึ่งช้าและมักพังด้วย `fatal error: Python.h: No such file or directory`

## ตั้งค่าด้วยคำสั่งเดียว

script จะตรวจว่ามี Python 3.11.x สร้าง `venv/` ถ้ายังไม่มี ติดตั้งทุกอย่างจาก `requirements.txt` แล้วตรวจว่า `cv2` `mediapipe` `numpy` และ `RPi.GPIO` import ได้ รันซ้ำได้อย่างปลอดภัย เพราะใช้ environment เดิมแทนการสร้างใหม่

```bash
./setup.sh
```

## หรือทำเอง

การตั้งค่าแบบเดียวกันใช้ไม่กี่คำสั่ง ตามด้วยการตรวจหนึ่งบรรทัดว่า import ได้ครบ ออกจาก environment ด้วย `deactivate`

```bash
pyenv install 3.11.9        # skip if you already have it
pyenv local 3.11.9          # writes .python-version in this folder

python3 -m venv venv
source venv/bin/activate    # the prompt now starts with (venv)

pip install --upgrade pip
pip install -r requirements.txt
```

```bash
python3 -c "import cv2, mediapipe, numpy, RPi.GPIO; print('all good')"
```

## package ของแต่ละส่วน

`requirements.txt` ครอบคลุมแค่สี่ตัวหลัก บางส่วนต้องมี package เพิ่มอีกตัวก่อน code จะรันได้ และลืมง่าย การติดตั้งมีสองแบบ ใช้แทนกันไม่ได้:

| ติดตั้งด้วย | สำหรับ | ตัวอย่าง |
|---|---|---|
| `pip install` (ใน venv) | library Python ที่ code ของคุณ import | `rpi_lcd`, `ultralytics` |
| `sudo apt install` | เครื่องมือและไฟล์ของระบบ | `i2c-tools`, `python3-dev` |

| ส่วน | ต้องใช้อะไร | ทำอย่างไร |
|---|---|---|
| LED ปุ่มกด ultrasonic motor driver servo | `RPi.GPIO` | อยู่ใน `requirements.txt` แล้ว |
| LCD 16x2 แบบ I2C | `rpi_lcd` (จะดึง `smbus` มาเอง) | `pip install rpi_lcd` และเปิด I2C ใน `sudo raspi-config` (ดูหัวข้อถัดไป) |
| ตรวจ address ของ LCD | คำสั่ง `i2cdetect` จาก `i2c-tools` | `sudo apt install i2c-tools` แล้ว `sudo i2cdetect -y 1` |
| webcam และการวาด | `opencv-python` | อยู่ใน `requirements.txt` แล้ว |
| จดจำใบหน้า (LBPH) | `opencv-contrib-python` เพราะ `cv.face` ไม่มีใน `opencv-python` ธรรมดา | `pip install opencv-contrib-python` แทน `opencv-python` ห้ามลงทั้งคู่ |
| ติดตามมือ | `mediapipe==0.10.9` และไฟล์ `hand_landmarker.task` | อยู่ใน `requirements.txt` แล้ว และวางไฟล์ไว้ข้าง script |
| ตรวจจับด้วย YOLO | `ultralytics` | `pip install ultralytics` |
| export model YOLO ให้เบาลง | `ncnn`, `onnx`, `onnxsim` | `pip install ncnn onnx onnxsim` |
| package ที่พยายาม compile แล้วพังที่ `Python.h` | C header ของ Python | `sudo apt install python3-dev` |

> [!warn] activate venv ก่อน `pip install` ทุกครั้ง ไม่อย่างนั้น package จะไปอยู่ผิดที่ และ script จะขึ้น `No module named ...` ส่วน `sudo apt install` ไม่ต้องใช้ venv เพราะติดตั้งให้ทั้งระบบ

> [!more] สรุปสั้น: บรรทัด i2c-tools
> บรรทัด `i2c-tools` คือสิ่งที่ README ของคุณไม่ได้บอกไว้ README ใช้ `i2cdetect` แต่ไม่บอกว่าคำสั่งมาจากไหน ถ้าหาคำสั่งไม่เจอ แปลว่าขาด package นี้

## เปิด interface: `raspi-config`

บางอุปกรณ์คุยกับ Pi ผ่าน interface ในตัวที่ **ปิดไว้ตั้งแต่แรก** ติดตั้ง library อย่างเดียวจึงไม่พอ ให้เปิด interface ในเครื่องมือตั้งค่าของ Pi คือ `raspi-config` ซึ่งต้องใช้ `sudo` เลื่อนเมนูด้วยปุ่มลูกศร กด Enter เพื่อเลือก กด Tab เพื่อไปที่ Select และ Finish แล้วดูตารางว่าอุปกรณ์ไหนต้องใช้ interface อะไร

```bash
sudo raspi-config        # Interface Options, then the interface you need, then Enable
sudo reboot              # the change only takes effect after a reboot
```

| ส่วน | interface ที่ต้องเปิด | ตรวจว่าใช้ได้อย่างไร |
|---|---|---|
| LCD 16x2 แบบ I2C | **I2C** | `ls /dev/i2c*` เห็น `/dev/i2c-1` และ `sudo i2cdetect -y 1` เห็น address ของ LCD (เช่น `27`) |
| ควบคุม Pi จากคอมพิวเตอร์อีกเครื่อง | **SSH** | `ssh <user>@<host>.local` เชื่อมต่อได้ ถ้าตั้งใน Imager แล้วก็เปิดอยู่แล้ว |
| LED ปุ่มกด ultrasonic sensor motor driver servo | ไม่ต้องเปิดอะไร | GPIO ใช้ได้ทันที PWM จาก `RPi.GPIO` ก็เช่นกัน |
| USB webcam | ไม่ต้องเปิดอะไร | `ls /dev/video*` เห็น `/dev/video0` |
| camera สายแพ (CSI) | ปกติไม่ต้องใน Raspberry Pi OS รุ่นใหม่ | `rpicam-hello --list-cameras` จะแสดงรายการ |

> [!warn] ถ้า `i2cdetect` ขึ้นตารางว่าง สาเหตุปกติคือ I2C ยังปิดอยู่ หรือเปิดแล้วแต่ยังไม่ได้ reboot README ของคุณแนะนำ `lsmod | grep i2c_` ด้วย ซึ่งควรเห็น `i2c_dev` และ `i2c_bcm2835` เมื่อ interface เปิดแล้ว

> [!more] สรุปสั้น: วิชานี้ใช้ interface ไหน
> วิชานี้ต้องเปิดแค่ I2C และใช้กับ LCD เท่านั้น interface อื่นในเมนู เช่น SPI และ serial port ไม่มี script ไหนในนี้ใช้

## ตอนนี้อยู่ environment ไหน

folder ของคุณมี environment มากกว่าหนึ่ง: `venv/` `env/` ตัวเก่าที่สร้างบน Python 3.13 ของระบบ และ shim ของ pyenv แต่ละตัวไม่แชร์ package กัน ตรวจง่ายๆ สองอย่างก็รู้ว่าอยู่ที่ไหน:

| ตรวจ | บอกอะไร |
|---|---|
| prompt ขึ้นต้นด้วย `(venv)` | environment เปิดอยู่ |
| `pip show <package>` | package มีใน environment ที่ *เปิดอยู่* หรือไม่ |

> [!warn] ถ้าเจอ `ModuleNotFoundError: No module named 'ultralytics'` ทั้งที่ติดตั้งแล้ว แทบแน่ใจได้ว่าอยู่ผิด environment ให้รัน `source venv/bin/activate` แล้วลองใหม่

> [!more] สรุปสั้น: ปัญหาเดียวกันใน VS Code
> ถ้า `cv2` ถูกขีดแดงแต่รันใน terminal ได้ ให้เลือก interpreter ให้ถูกด้วย **Python: Select Interpreter**

## ลองทำดู

1. ทำไม Debian ถึงไม่ยอมให้ `pip install` ลง Python ของระบบ
2. ทำไมถึงกำหนด Python 3.11 ไม่ใช่ตัวใหม่ล่าสุด
3. ดูจาก prompt อย่างไรว่า environment เปิดอยู่
4. package ขึ้นว่า "not found" ทั้งที่เพิ่งติดตั้งเมื่อวาน สาเหตุที่เป็นไปได้มากที่สุดคืออะไร

## สรุปท้ายบท

| เครื่องมือ | ภาพในชีวิตจริง | ทำอะไร |
|---|---|---|
| Virtual environment | กล่องข้าวของโปรเจกต์เดียว | แยก package ของโปรเจกต์นั้นไว้ |
| `requirements.txt` | รายการของที่ต้องจัด | ล็อกเวอร์ชันที่ใช้ได้ |
| `pyenv` | ตู้เก็บ Python หลายเวอร์ชัน | เลือก Python ให้แต่ละ folder |
| `setup.sh` | ผู้ช่วยจัดของ | สร้างกล่องและตรวจว่าครบ |
| `(venv)` ใน prompt | ฝากล่องข้าวเปิดอยู่ | environment ทำงานอยู่ |

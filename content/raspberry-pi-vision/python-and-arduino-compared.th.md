---
title: เปรียบเทียบ Python กับ Arduino
summary: อุปกรณ์เดิมที่เคยต่อกับ Arduino คราวนี้ควบคุมจาก Python: วางสองภาษาเทียบกันทีละอุปกรณ์
---

ถ้ารู้จัก Arduino C++ (sketch ไฟล์ `.ino`) แล้ว Pi ทำงานเดียวกันด้วยคำสั่งคนละแบบ แต่ละอุปกรณ์ในบทนี้มี code ส่วนเล็กๆ ที่ใช้ควบคุม และแบบ Arduino วางไว้ข้างกัน เลข pin คือเลขที่ script ของคุณใช้

เรียงตามนี้: เริ่มจากสิ่งที่ Pi **ควบคุม** (LED ความสว่าง motor servo) ต่อด้วยสิ่งที่ Pi **อ่าน** (ปุ่มกด ultrasonic sensor) แล้วจบที่ **จอ**

## Output, input และ pull-up

```python
import RPi.GPIO as GPIO
import time

GPIO.setmode(GPIO.BCM)                                    # number pins by GPIO (BCM) name
GPIO.setup(18, GPIO.OUT)                                  # an output: an LED
GPIO.setup(23, GPIO.IN, pull_up_down=GPIO.PUD_UP)         # an input: a button

try:
    while True:
        pressed = GPIO.input(23) == GPIO.LOW              # pressed reads LOW
        GPIO.output(18, GPIO.HIGH if pressed else GPIO.LOW)   # LED follows the button
        time.sleep(0.05)
except KeyboardInterrupt:
    print("\nStopped by user.")            # Ctrl+C lands here
finally:
    GPIO.cleanup()                         # always runs, releases the pins
```

ปุ่มที่ต่อระหว่าง pin กับ **GND** ต้องมี pull-up ถ้าไม่มี pin จะ "ลอย" และอ่านได้ noise สุ่ม เมื่อเปิด pull-up ภายใน pin จะอยู่ที่ HIGH การกดปุ่มคือต่อ pin ลง ground จึงอ่านได้ **LOW** นี่คือเหตุผลที่การกดอ่านได้ 0

## LED และ resistor

```python
import RPi.GPIO as GPIO
import time

LED_PIN = 18                  # GPIO18 > 220 ohm > LED anode (+), cathode (-) > GND

GPIO.setmode(GPIO.BCM)
GPIO.setup(LED_PIN, GPIO.OUT)

try:
    while True:
        GPIO.output(LED_PIN, GPIO.HIGH)
        time.sleep(1)
        GPIO.output(LED_PIN, GPIO.LOW)
        time.sleep(1)
except KeyboardInterrupt:
    print("\nStopped by user.")            # Ctrl+C lands here
finally:
    GPIO.cleanup()                         # always runs, releases the pins
```

**resistor 220 ohm** จำกัดกระแสให้อยู่ในระดับปลอดภัย ถ้าไม่มี LED หรือ pin อาจเสียหายได้

## PWM: จำลองค่าตรงกลาง

pin เป็นได้แค่ HIGH เต็มหรือ LOW เต็ม **PWM** (pulse width modulation) สลับเปิดปิดเร็วมาก และสัดส่วนเวลาที่เปิดอยู่ คือ **duty cycle** ทำหน้าที่เหมือนระดับ LED ที่ duty 50% ดูสว่างครึ่งเดียว motor ที่ 50% หมุนประมาณครึ่งความเร็ว servo อ่านความกว้างของ pulse เป็นมุม

```python
import RPi.GPIO as GPIO
import time

GPIO.setmode(GPIO.BCM)
GPIO.setup(13, GPIO.OUT)            # the pin must be an output first
pwm = GPIO.PWM(13, 1000)            # GPIO13 at 1000 Hz
pwm.start(0)                        # start at 0% duty

try:
    while True:
        for brightness in range(0, 256, 5):
            pwm.ChangeDutyCycle((brightness / 255) * 100)   # map 0-255 to 0-100 %
            time.sleep(0.02)
except KeyboardInterrupt:
    print("\nStopped by user.")            # Ctrl+C lands here
finally:
    pwm.stop()                             # stop the PWM before cleanup
    GPIO.cleanup()                         # always runs, releases the pins
```

## ความคิดเดียวกันในสองภาษา

| งาน | Arduino (C++) | Raspberry Pi (Python) |
|---|---|---|
| เลือกระบบเลข pin | เลข pin ตายตัว | `GPIO.setmode(GPIO.BCM)` ก่อน |
| ตั้ง pin เป็น output | `pinMode(pin, OUTPUT)` | `GPIO.setup(pin, GPIO.OUT)` |
| ตั้ง pin เป็น HIGH หรือ LOW | `digitalWrite(pin, HIGH)` | `GPIO.output(pin, GPIO.HIGH)` |
| อ่าน pin | `digitalRead(pin)` | `GPIO.input(pin)` |
| รอ | `delay(1000)` (milliseconds) | `time.sleep(1)` (วินาที) |
| รันตลอดไป | `void loop()` | `while True:` |
| เก็บกวาดตอนออก | ไม่มี ปิดไฟเลย | `GPIO.cleanup()` ใน `finally` |

## LED (digital output): `GPIO18` ผ่าน 220 ohm

```python
import RPi.GPIO as GPIO
import time

GPIO.setmode(GPIO.BCM)          # init: number pins by GPIO name
GPIO.setup(18, GPIO.OUT)        # init: the pin is an output

try:
    while True:
        GPIO.output(18, GPIO.HIGH)      # on
        time.sleep(1)                   # seconds, not milliseconds
        GPIO.output(18, GPIO.LOW)       # off
        time.sleep(1)
except KeyboardInterrupt:
    print("\nStopped by user.")            # Ctrl+C lands here
finally:
    GPIO.cleanup()                         # always runs, releases the pins
```

```cpp
void setup() {
  pinMode(18, OUTPUT);          // init
}
void loop() {
  digitalWrite(18, HIGH);
  delay(1000);                  // milliseconds
  digitalWrite(18, LOW);
}
```

## ความสว่าง LED (PWM): `GPIO13` ผ่าน 220 ohm

บน Arduino คำสั่งเดียวคือ `analogWrite` ทำ PWM ได้เลย บน Pi ต้องสร้าง PWM object สั่ง start แล้วเปลี่ยน duty cycle ซึ่งเป็น 0 ถึง 100 ไม่ใช่ 0 ถึง 255

```python
import RPi.GPIO as GPIO
import time

GPIO.setmode(GPIO.BCM)
GPIO.setup(13, GPIO.OUT)        # init: the pin must be an output first
pwm = GPIO.PWM(13, 1000)        # init: pin, frequency in Hz
pwm.start(0)                    # init: start at 0% duty

try:
    while True:
        for duty in range(0, 101, 5):       # fade up, 0-100 percent
            pwm.ChangeDutyCycle(duty)
            time.sleep(0.03)
        for duty in range(100, -1, -5):     # fade down
            pwm.ChangeDutyCycle(duty)
            time.sleep(0.03)
except KeyboardInterrupt:
    print("\nStopped by user.")            # Ctrl+C lands here
finally:
    pwm.stop()                             # stop the PWM before cleanup
    GPIO.cleanup()                         # always runs, releases the pins
```

```cpp
pinMode(13, OUTPUT);            // init, in setup()
analogWrite(13, 128);           // 0-255 in one call, no start or stop
```

## DC motor ผ่าน L298N: `IN1` `GPIO18`, `IN2` `GPIO12`, `ENA` `GPIO13`

pin ขับ motor เองไม่ได้ motor กินกระแสมากกว่าที่ pin จ่ายได้มาก และส่ง noise ทางไฟฟ้ากลับเข้า Pi ได้ Pi จึงส่งแค่ **สัญญาณเล็กๆ สามเส้น** ไปที่ **บอร์ด driver** (แบบ L298N) ซึ่งมีไฟเลี้ยงของตัวเองและรับงานหนักแทน สอง pin เลือก **ทิศทาง** อีกหนึ่ง pin ตั้ง **ความเร็ว**

> [!compare] เหมือนผู้จัดการเสียงเบากับ crane แรงเยอะ ผู้จัดการ (Pi) สั่งอย่างเดียว: "ขึ้น" "ลง" "ช้าลง" crane (driver) มีเครื่องยนต์ของตัวเองและเป็นคนยก

### pin ทำงานอย่างไร

ถ้า `IN1` กับ `IN2` **เหมือนกัน** motor หยุด ถ้า **ต่างกัน** (ตัวหนึ่ง HIGH ตัวหนึ่ง LOW) motor หมุน และตัวที่ HIGH กำหนดทิศ `ENA` คือความเร็ว เป็นสัญญาณ PWM ที่ 1000 Hz: 0% คือปิด 100% คือเต็มกำลัง ภายในมี H-bridge จาก switch สี่ตัวที่ใช้กลับทิศ

| IN1 | IN2 | ผล |
|---|---|---|
| LOW | LOW | เหมือนกัน: หยุด |
| HIGH | HIGH | เหมือนกัน: หยุด (เบรก) |
| HIGH | LOW | ต่างกัน: เดินหน้า |
| LOW | HIGH | ต่างกัน: ถอยหลัง |

### ต่อกับแบตเตอรี่ lithium 2 cell

ชุดแบต 2 cell (2S) ที่มีสายสองเส้นก็คือ **+** และ **-** แบตจ่ายไฟให้ motor ผ่าน driver **ไม่ใช่** ให้ Pi แบตเต็มประมาณ 8.4 V (ค่าระบุ 7.4 V) และ L298N กินไปประมาณ 2 V ข้างใน motor จึงได้เกิน 6 V นิดหน่อย

> [!warn] **อันตราย: แบตเตอรี่ lithium ร้อนจัด มีควัน ไหม้ และระเบิดได้** การให้สายสองเส้นแตะกันคือ short circuit ที่ทำให้ไฟลุกได้ในไม่กี่วินาที ต่อสายตอนที่ **ถอดแบตออก** และต่อแบตเป็น **อย่างสุดท้าย** ห้ามสลับ + กับ - ห้ามปล่อยปลายสายเปลือยหลวมๆ ห้ามชาร์จทิ้งไว้โดยไม่มีคนดู และห้ามเจาะหรือบีบแบต ถ้าแบตร้อน มีกลิ่น มีเสียงฟู่ มีควัน หรือบวม ให้ **หยุดทันที** ย้ายออกห่างจากของติดไฟ และห้ามใช้หรือชาร์จอีก

| ขั้น | สาย | ต่อเข้าที่ |
|---|---|---|
| 1 | แบต **-** (ดำ) | `GND` ของ driver |
| 2 | `GND` ของ Pi | `GND` เดียวกันของ driver (รวม ground) |
| 3 | สาย motor | `OUT1` และ `OUT2` ของ driver |
| 4 | `GPIO13`, `GPIO18`, `GPIO12` ของ Pi | `ENA`, `IN1`, `IN2` ของ driver |
| 5 | แบต **+** (แดง) ผ่าน switch หรือ fuse | ขั้วไฟ motor ของ driver (มักเขียนว่า `+12V`) |

```widget
motorwiring
```

### ก่อนเปิดไฟ

- ถอดฝา jumper เล็กๆ บน `ENA` ออก ไม่อย่างนั้น PWM ลดความเร็ว motor ไม่ได้
- จ่ายไฟ Pi จาก USB-C ของมันเอง และห้ามต่อ `+5V` ของ driver เข้ากับ pin 5V ของ Pi
- ชาร์จแบตด้วยที่ชาร์จที่ทำมาสำหรับแบตนั้นเท่านั้น รักษาแรงดันให้สูงกว่าประมาณ 6 V (3 V ต่อ cell) และให้กระแสของ motor รวมถึงตอนติดขัด อยู่ในขีดจำกัดของ L298N ประมาณ 2 A ต่อ channel

### code

pin เหมือนบน Arduino ต่างแค่คำสั่ง PWM

```python
import RPi.GPIO as GPIO
import time

IN1, IN2, ENA = 18, 12, 13

GPIO.setmode(GPIO.BCM)
GPIO.setwarnings(False)                 # init: hide "channel already in use" warnings
GPIO.setup([ENA, IN1, IN2], GPIO.OUT)   # init: all three are outputs
pwm_motor = GPIO.PWM(ENA, 1000)         # init: speed pin at 1000 Hz
pwm_motor.start(0)                      # init: start stopped

try:
    GPIO.output(IN1, GPIO.HIGH)         # IN1
    GPIO.output(IN2, GPIO.LOW)          # IN2: forward
    pwm_motor.ChangeDutyCycle(40)       # ENA speed, 0-100
    time.sleep(3)                       # run for 3 seconds

    GPIO.output(IN1, GPIO.LOW)          # IN1 and IN2 match: stop
    pwm_motor.ChangeDutyCycle(0)
except KeyboardInterrupt:
    print("\nStopped by user.")            # Ctrl+C lands here
finally:
    pwm_motor.stop()                       # stop the motor first, then release the pins
    GPIO.cleanup()                         # always runs, releases the pins
```

```cpp
void setup() {
  pinMode(18, OUTPUT);          // IN1
  pinMode(12, OUTPUT);          // IN2
  pinMode(13, OUTPUT);          // ENA
}
void loop() {
  digitalWrite(18, HIGH);       // IN1
  digitalWrite(12, LOW);        // IN2: forward
  analogWrite(13, 100);         // ENA speed, 0-255
}
```

> [!more] สรุปสั้น: แบบฝึกหัด motor สองข้อในวิชา
> ใน `motor_buttons.py` ใช้ปุ่มสองปุ่มขับ: เดินหน้าที่ `GPIO19` ถอยหลังที่ `GPIO26` ใช้ pull-up ภายใน และ motor หยุดเมื่อปล่อยปุ่ม ใน `motor_cmd.py` พิมพ์คำสั่ง: `F` เดินหน้า `B` ถอยหลัง `S` หยุด และ `+` หรือ `-` เปลี่ยนความเร็วทีละ 10%

## Servo: สัญญาณ `GPIO18`

library `Servo` ของ Arduino รับค่าเป็นมุม บน Pi ต้องแปลงมุมเป็น duty cycle เอง

```python
import RPi.GPIO as GPIO
import time

GPIO.setmode(GPIO.BCM)
GPIO.setup(18, GPIO.OUT)        # init: the signal pin is an output
servo = GPIO.PWM(18, 50)        # init: 50 Hz, the rate every hobby servo expects
servo.start(0)                  # init: no pulses yet, so the arm does not jump

try:
    while True:
        for angle in (0, 90, 180, 90):                 # sweep 0-180 degrees
            servo.ChangeDutyCycle(2 + angle / 18.0)    # angle 0-180 -> duty 2-12 %
            time.sleep(1)
except KeyboardInterrupt:
    print("\nStopped by user.")            # Ctrl+C lands here
finally:
    servo.stop()                           # stop the pulses before cleanup
    GPIO.cleanup()                         # always runs, releases the pins
```

```cpp
#include <Servo.h>
Servo servo;                    // create the object
void setup() {
  servo.attach(18);             // init: bind it to the pin
}
void loop() {
  servo.write(angle);           // 0-180 directly
}
```

## ปุ่มกด: `GPIO23` ต่อ GND พร้อม pull-up

```python
import RPi.GPIO as GPIO
import time

GPIO.setmode(GPIO.BCM)
GPIO.setup(23, GPIO.IN, pull_up_down=GPIO.PUD_UP)   # init: input with pull-up

try:
    while True:
        pressed = GPIO.input(23) == GPIO.LOW        # pressed reads LOW
        print("pressed" if pressed else "released")
        time.sleep(0.2)
except KeyboardInterrupt:
    print("\nStopped by user.")            # Ctrl+C lands here
finally:
    GPIO.cleanup()                         # always runs, releases the pins
```

```cpp
void setup() {
  pinMode(23, INPUT_PULLUP);    // init
}
void loop() {
  bool pressed = digitalRead(23) == LOW;
}
```

pull-up ทำงานเหมือนกันทั้งสองแบบ ต่างแค่ Pi ตั้งเป็น argument ของ `setup`

## Ultrasonic sensor: Trig `GPIO23`, Echo `GPIO24`

> [!warn] อย่าลืม `import time` code ของ ultrasonic ใช้ `time.sleep` และ `time.time()` ตลอด ถ้าไม่ import จะหยุดด้วย `NameError: name 'time' is not defined` ใส่ `import RPi.GPIO as GPIO` และ `import time` ไว้บนสุด

ตรงนี้ Python ต้องทำงานมากกว่า sensor ทำงานสามขั้น: pulse 10 microsecond บน **Trig** สั่งให้ปล่อยคลื่น ultrasound ออกไป แล้ว pin **Echo** จะเป็น HIGH และค้างไว้นานเท่ากับเวลาที่เสียงเดินทางไปถึงวัตถุและกลับมาพอดี ระยะทางซ่อนอยู่ในความนานที่ Echo เป็น HIGH Arduino มี `pulseIn` ที่วัดเวลา HIGH ให้ในคำสั่งเดียว บน Pi ไม่มีคำสั่งแบบนั้น จึงจับเวลาเองด้วยนาฬิกา: จดตอนที่ Echo เป็น HIGH จดตอนที่ตกเป็น LOW แล้วลบกัน

```python
import RPi.GPIO as GPIO
import time

GPIO.setmode(GPIO.BCM)
GPIO.setup(23, GPIO.OUT)                                             # init: Trig is an output
GPIO.setup(24, GPIO.IN)                                              # init: Echo is an input
GPIO.output(23, False)                                               # init: Trig starts LOW
time.sleep(0.5)                                                      # init: let the sensor settle

try:
    while True:
        GPIO.output(23, True); time.sleep(0.00001); GPIO.output(23, False)   # 10 microsecond ping
        pulse_start = pulse_end = time.time()
        while GPIO.input(24) == 0: pulse_start = time.time()         # echo begins
        while GPIO.input(24) == 1: pulse_end = time.time()           # echo ends
        speed_cm = (331 + 0.6 * 25) * 100                            # speed of sound in cm/s at 25 degrees C
        distance = (pulse_end - pulse_start) * speed_cm / 2          # cm, halved: there and back
        print(f"{distance:.1f} cm")
        time.sleep(0.5)
except KeyboardInterrupt:
    print("\nStopped by user.")            # Ctrl+C lands here
finally:
    GPIO.cleanup()                         # always runs, releases the pins
```

```cpp
void setup() {
  pinMode(23, OUTPUT);                      // init: Trig
  pinMode(24, INPUT);                       // init: Echo
}
void loop() {
  digitalWrite(23, HIGH); delayMicroseconds(10); digitalWrite(23, LOW);
  long duration = pulseIn(24, HIGH);        // times the echo for you, in microseconds
  float distance = duration * 0.0343 / 2;   // cm, 0.0343 cm per microsecond is about 20 degrees C
}
```

> [!tip] **อุณหภูมิห้องทำให้คำตอบเปลี่ยน** เสียงเดินทางเร็วขึ้นในอากาศร้อนและช้าลงในอากาศเย็น: ประมาณ `331 + 0.6 x อุณหภูมิ` เมตรต่อวินาที โดยอุณหภูมิเป็น degree C code ของวิชาใช้ 25 degree C ซึ่งได้ 346 m/s ในห้องที่เย็นหรือร้อนกว่านั้นมาก ระยะจะเพี้ยน ถ้าต้องการค่าแม่นให้เปลี่ยน `25` เป็นอุณหภูมิห้องจริง

## LCD 16x2 ผ่าน I2C: `SDA` `GPIO2`, `SCL` `GPIO3`

LCD ต้องใช้ library ที่ไม่อยู่ในชุด `requirements.txt`: ติดตั้งใน venv ด้วย `pip install rpi_lcd` และเปิด I2C ก่อน บท Environment มีรายการ package ของแต่ละอุปกรณ์ ถ้า `i2cdetect` แสดง address อื่น หรือจอเป็น 16x2 แต่ข้อความตัดบรรทัดแปลกๆ ให้ส่งค่าเข้าไป: `LCD(address=0x3F, width=16, rows=2)`

```python
from rpi_lcd import LCD
import time

lcd = LCD()                     # init: I2C bus 1, address 0x27 (I2C pins GPIO2 and GPIO3 are fixed, so no setmode)

try:
    count = 0
    while True:
        lcd.text(f"Count: {count}", 1)      # text, line number (starts at 1)
        count += 1
        time.sleep(1)
except KeyboardInterrupt:
    print("\nStopped by user.")            # Ctrl+C lands here
finally:
    lcd.clear()                            # always runs, blanks the screen
```

```cpp
#include <Wire.h>
#include <LiquidCrystal_I2C.h>
LiquidCrystal_I2C lcd(0x27, 16, 2);   // address, columns, rows
void setup() {
  lcd.init();                   // init: start the screen
  lcd.backlight();              // init: switch the light on
}
void loop() {
  lcd.setCursor(0, 1);          // column, row (starts at 0)
  lcd.print("Count: 5");
}
```

สังเกตการนับ: บรรทัดของ `lcd.text` บน Pi เริ่มที่ **1** แต่แถวของ `setCursor` บน Arduino เริ่มที่ **0**

## ลองทำดู

1. ปุ่มที่ต่อลง ground อ่านได้ 1 ตอนปล่อย และ 0 ตอนกด เพราะอะไร
2. ทำไม LED ต้องมี resistor และบทนี้ใช้ค่าเท่าไร
3. อุปกรณ์ไหนทำบน Arduino ง่ายกว่าเพราะมี `pulseIn` และบน Pi ทำอย่างไรแทน
4. ทำไม motor ต้องมีไฟเลี้ยงของตัวเองและ ground ร่วม ถ้า `IN1` กับ `IN2` เป็น LOW ทั้งคู่ motor จะเป็นอย่างไร
5. motor เดินหน้าได้แต่ไม่ถอยหลัง จะตรวจอะไรใน code เป็นอย่างแรก

## สรุปท้ายบท

| เครื่องมือ | ภาพในชีวิตจริง | ทำอะไร |
|---|---|---|
| Pull-up | สปริงที่ดันประตูให้ปิด | ให้ input เป็น HIGH จนกว่าปุ่มจะดึงลง LOW |
| PWM และ duty cycle | กด switch เร็วจนดูเหมือนเปิดครึ่งเดียว | ความสว่าง ความเร็ว มุม servo |
| Resistor | ก๊อกที่จำกัดการไหล | ปกป้อง LED และ pin |
| `pulseIn` กับ loop จับเวลา | นาฬิกาจับเวลาในตัว กับนาฬิกาที่ต้องกดเอง | Arduino จับเวลา echo ให้ Pi ไม่ทำให้ |
| L298N driver | crane ที่มีเครื่องยนต์เอง | ให้ pin แรงน้อยควบคุม motor แรงมาก |
| `IN1`, `IN2` | คันโยกขึ้นลง | เหมือนกัน: หยุด ต่างกัน: เดินหน้าหรือถอยหลัง |
| `ENA` + PWM | คันเร่ง | ตั้งความเร็ว motor |

---
title: อ่านและแสดงภาพ
summary: เปิดภาพหรือ webcam ด้วย OpenCV แสดงในหน้าต่าง และเลี่ยงความสับสนสองอย่างที่มือใหม่ทุกคนเจอ
---

> [!aha] ภาพใน OpenCV คือ NumPy array เท่านั้น เมื่อโหลดแล้ว ทุกอย่างที่เหลือในวิชานี้คือเลขคณิตกับ array นั้น กับดักสองอย่างที่ต้องจำ: สีเก็บเป็น **B, G, R** (ไม่ใช่ R, G, B) และตำแหน่งเป็น **(แถว, คอลัมน์)** ตอน index แต่เป็น **(x, y)** ตอนวาด

## แสดงภาพในหน้าต่าง

สี่ function ทำงานนี้ argument ตัวที่สองของ `imread` เลือกวิธีโหลด: `1` คือสี `0` คือ greyscale `-1` คือเก็บ channel ความโปร่งใสด้วย `waitKey(0)` รอตลอดไป ส่วน `waitKey(20)` รอ 20 milliseconds แล้วทำต่อ ซึ่งคือที่ต้องการสำหรับ video

| Function | ทำอะไร |
|---|---|
| `cv.imread(path, flag)` | โหลดไฟล์เป็น array |
| `cv.imshow(name, img)` | เปิดหน้าต่างชื่อ `name` และแสดง array |
| `cv.waitKey(delay)` | รอการกดปุ่ม และให้หน้าต่างมีชีวิตระหว่างรอ |
| `cv.destroyAllWindows()` | ปิดหน้าต่าง OpenCV ทั้งหมด |

```python
import cv2 as cv

img = cv.imread('assets/img.jpg', 1)   # 1 colour | 0 grey | -1 keep transparency
cv.imshow('Original Image', img)       # pop up a window
cv.waitKey(0)                          # 0 = wait forever for a key
cv.destroyAllWindows()                 # note the (): without it nothing closes
```

> [!warn] ถ้าเจอ `error -215: Assertion failed ... !_src.empty()` แปลว่า path ผิด `imread` ไม่บ่นเรื่องไฟล์หาย แค่คืนความว่างเปล่าเงียบๆ แล้ว function ถัดไปจึงสะดุด

## video คือ loop ของภาพ

video หรือ webcam อ่านทีละ frame `cv.VideoCapture(source)` รับ path ของไฟล์ หรือเลขของ camera (`0` คือ webcam เริ่มต้น) `capture.read()` คืนสองอย่าง: `isTrue` ซึ่งเป็น `False` เมื่อไม่มี frame เหลือ และ `frame` ซึ่งเป็น array ภาพธรรมดา ทำอะไรกับรูปได้ก็ทำกับแต่ละ frame ของ video ได้ `& 0xFF` เก็บแค่ 8 bit ท้ายของรหัสปุ่มเพื่อให้การเทียบใช้ได้ทุกระบบ

```python
capture = cv.VideoCapture('assets/Sequence 01.mp4')   # or 0 for the webcam

while True:
    isTrue, frame = capture.read()      # grab the next frame
    if not isTrue:                      # no frame left: the video ended
        break
    cv.imshow('Video Playback', frame)
    if cv.waitKey(20) & 0xFF == ord('d'):   # press d to quit early
        break

capture.release()                       # free the file or camera
cv.destroyAllWindows()
```

> [!compare] เหมือนสมุดพลิกภาพ `read()` พลิกหนึ่งหน้า แสดงหน้าละ 20 milliseconds ทำให้ดูเหมือนเคลื่อนไหว และ `release()` เก็บสมุดคืนชั้นให้โปรแกรมถัดไปใช้ camera ได้

> [!more] Code: วาดบนภาพสด
> เพราะแต่ละ frame คือ array ธรรมดา จึงวาดบนมันก่อนแสดงได้ นี่คือ `webcam_live_overlay.py`: วงกลม เส้น กรอบ และนาฬิกาสดทับบน webcam สังเกตว่าสีเป็น `(B, G, R)` และ `thickness` เป็น `-1` คือเติมสีในรูป `cv.LINE_AA` ทำให้ขอบตัวหนังสือเรียบ
>
> ```python
> from datetime import datetime
>
> capture = cv.VideoCapture(0)
> while capture.isOpened():
>     ret, frame = capture.read()
>     if ret:
>         h, w = frame.shape[0], frame.shape[1]
>         time_string = datetime.now().strftime("%H:%M:%S")
>
>         cv.circle(frame, (w // 2, h // 2), 50, (0, 255, 0), thickness=-1)   # filled green circle
>         cv.line(frame, (0, 0), (w, h), (0, 0, 255), 3)                      # red diagonal
>         cv.rectangle(frame, (10, 10), (w - 10, h - 10), (255, 191, 0), thickness=20)
>         cv.putText(frame, f'live: {time_string}', (40, 63),
>                    cv.FONT_HERSHEY_SIMPLEX, 0.8, (0, 0, 0), 2, cv.LINE_AA)
>
>         cv.imshow('Frame', frame)
>         if cv.waitKey(33) & 0xFF == ord('d'):
>             break
>     else:
>         break
> capture.release()
> cv.destroyAllWindows()
> ```

## กับดัก 1: ลำดับสีคือ B, G, R

OpenCV สร้างตอนที่ camera รายงานสีน้ำเงินก่อน จึงเก็บแต่ละ pixel เป็น **(Blue, Green, Red)** ทุกสีที่ส่งให้ function วาดใช้ลำดับเดียวกัน เครื่องมืออื่นส่วนใหญ่รวมถึง matplotlib คาดว่าเป็น RGB ลองผสมสีด้านล่างแล้วเทียบสิ่งที่ตั้งใจกับสิ่งที่เห็นเมื่อลำดับผิด

```widget
bgrmix
```

## กับดัก 2: (แถว, คอลัมน์) หรือ (x, y)

array ภาพ index โดย **แถวก่อน**: `img[y, x]` และ `img.shape` คือ `(สูง, กว้าง, channel)` function วาดและเรขาคณิต รวมถึงตำแหน่ง mouse ใช้ **x ก่อน** การสับสนนี้คือ bug OpenCV ที่พบบ่อยที่สุด

| ที่ไหน | ลำดับ | ตัวอย่าง |
|---|---|---|
| Index และ slice | (แถว, คอลัมน์) = (y, x) | `img[50:200, 200:400]` |
| `img.shape` | (สูง, กว้าง, channel) | `(480, 640, 3)` |
| การวาด mouse ขนาดใน `cv.resize` | (x, y) / (กว้าง, สูง) | `cv.circle(img, (320, 240), 40, ...)` |

## ระบบพิกัด: (0, 0) อยู่มุมบนซ้าย

ภาพมีระบบพิกัดของตัวเอง และ **ไม่ใช่** กราฟที่วาดในคาบคณิต จุดกำเนิด **(0, 0)** คือ pixel **บนซ้าย** **x** นับคอลัมน์ไปทางขวา และ **y** นับแถว **ลงล่าง** pixel ล่างขวาของภาพ 640 × 480 จึงเป็น (639, 479) ไม่ใช่ (639, 0) ชี้และคลิกตารางไหนก็ได้ด้านล่าง pixel เดียวกันจะสว่างบนกราฟคณิตข้างๆ ให้เห็นความต่าง

```widget
coordsys
```

> [!compare] เหมือนอ่านหน้าหนังสือ เริ่มบนซ้าย อ่านไปตามบรรทัด (x) แล้วลงบรรทัดถัดไป (y) กราฟคณิตเหมือนแผนที่ที่ทิศเหนืออยู่บน ขึ้นคือเลขมากขึ้น ส่วนภาพนับแบบที่คุณอ่าน ลงจึงคือเลขมากขึ้น

สำหรับภาพกว้าง 640 pixel สูง 480 pixel (`img.shape = (480, 640, 3)`) มุมทั้งสี่คือ:

| มุม | (x, y) สำหรับวาด | NumPy index | เพราะอะไร |
|---|---|---|---|
| บนซ้าย | (0, 0) | `img[0, 0]` | จุดกำเนิด |
| บนขวา | (639, 0) | `img[0, 639]` | x วิ่งจาก 0 ถึง กว้าง - 1 |
| ล่างซ้าย | (0, 479) | `img[479, 0]` | y วิ่งจาก 0 ถึง สูง - 1 |
| ล่างขวา | (639, 479) | `img[479, 639]` | pixel สุดท้ายทั้งสองทิศ |

> [!more] สรุปสั้น: ทำไมเลขสุดท้ายน้อยกว่าหนึ่ง
> เลขสุดท้ายที่ใช้ได้น้อยกว่าขนาดหนึ่งเสมอ เพราะเริ่มนับที่ 0 ภาพกว้าง 640 มีค่า x ตั้งแต่ 0 ถึง 639 และการขอ x = 640 คือ error

## ลองทำดู

1. `cv.imread('photo.jpg', 0)` ให้อะไร เทียบกับ `cv.imread('photo.jpg', 1)`
2. ทำไม `cv.waitKey(0)` เหมาะกับรูปนิ่ง แต่ `cv.waitKey(20)` เหมาะกับ video
3. pixel อ่านได้ `(255, 0, 0)` ใน OpenCV คือสีอะไร และถ้าลืมแปลง matplotlib จะแสดงสีอะไร
4. frame มี shape `(480, 640, 3)` กว้าง 480 หรือสูง 480 และตัวไหนคือช่วงของ x
5. พิกัด (x, y) ของ pixel ล่างขวาของภาพ 1280 × 720 คืออะไร เขียน NumPy index ของ pixel เดียวกัน
6. บนกราฟคณิต (3, 8) อยู่สูง ในภาพ OpenCV (3, 8) อยู่สูงหรือต่ำ ตรวจกับ widget

## สรุปท้ายบท

| เครื่องมือ | ภาพในชีวิตจริง | ทำอะไร |
|---|---|---|
| `imread` | หยิบรูปออกจากอัลบั้ม | โหลดไฟล์เป็น array |
| `imshow` + `waitKey` | กรอบรูปที่ต้องมีคนถือไว้ | แสดง array ในหน้าต่างและรอ |
| `VideoCapture` + `read` | พลิกหน้าสมุดพลิกภาพ | ส่ง frame หนึ่งภาพต่อครั้ง |
| `release` | เก็บสมุดคืน | ปล่อยไฟล์หรือ camera |
| ลำดับ BGR | ป่าจ่าหน้าที่เขียนรหัสไปรษณีย์ก่อน | OpenCV เก็บน้ำเงิน เขียว แดง |
| (แถว, คอลัมน์) กับ (x, y) | ช่อง spreadsheet กับพิกัดแผนที่ | index คือ y ก่อน การวาดคือ x ก่อน |
| จุดกำเนิด (0, 0) | ตัวอักษรแรกของหน้า | pixel บนซ้าย โดย y เพิ่มลงล่าง |

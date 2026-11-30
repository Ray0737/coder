---
title: ตัด กลับด้าน และปรับขนาด
summary: การเปลี่ยนภาพแบบง่ายครั้งเดียวจบ: ตัดชิ้นออก กลับด้าน และย่อขยาย
---

> [!aha] เพราะภาพคือ array การ crop จึงเป็นแค่ slicing ไม่มี function "crop" พิเศษ: เก็บแถวกับคอลัมน์ที่ต้องการ ที่เหลือทิ้ง

## Crop: slice array

ช่วงแรกคือ **แถว** (แนวตั้ง แกน y) ช่วงที่สองคือ **คอลัมน์** (แนวนอน แกน x) จุด (0, 0) คือมุม **บนซ้าย** และ y เพิ่มลงด้านล่าง slice นี้เก็บแถว 50 ถึง 200 และคอลัมน์ 200 ถึง 400 ได้ชิ้นสูง 150 กว้าง 200

```python
cropped = img[50:200, 200:400]   # [y1:y2, x1:x2]
```

> [!compare] เหมือนเจาะหน้าต่างจากกระดาษแข็ง ตัวเลขคู่แรกบอกว่าหน้าต่างเริ่มและจบตรงไหนในแนวลง คู่ที่สองบอกแบบเดียวกันในแนวขวาง

## Flip: สามรหัส

`cv.flip(img, code)` กลับภาพแบบกระจก code เลือกทิศ:

| Code | ผลลัพธ์ |
|---|---|
| `0` | กลับหัว (flip แนวตั้ง) |
| `1` | สลับซ้ายขวา (flip แนวนอน) |
| `-1` | ทั้งสองพร้อมกัน คือหมุนครึ่งรอบ |

## Resize: ย่อหรือขยาย

การ resize คือการสร้างหรือทิ้ง pixel และ **interpolation** คือวิธีที่ใช้ตัดสิน จึงเลือกให้ตรงกับงาน ลองแต่ละ operation กับภาพด้านล่าง บรรทัด code ใต้ภาพจะเปลี่ยนตาม

```python
small = cv.resize(img, (500, 500), interpolation=cv.INTER_AREA)   # exact size
half  = cv.resize(img, None, fx=0.5, fy=0.5)                      # by a factor
```

```widget
cropflip
```

> [!warn] `img.shape` คือ `(สูง, กว้าง)` แต่ `cv.resize` ต้องการ `(กว้าง, สูง)` ลำดับตรงข้ามกัน สับสนแล้วภาพจะถูกบีบผิดด้าน

| เป้าหมาย | Flag | เพราะอะไร |
|---|---|---|
| ย่อ | `cv.INTER_AREA` | ไม่ให้ขอบหยัก |
| ขยาย คุณภาพดีสุด | `cv.INTER_CUBIC` | คมและเรียบ แต่ช้ากว่า |
| ขยาย เร็ว | `cv.INTER_LINEAR` | ค่าเริ่มต้น สมดุลดี |
| pixel art หรือ mask | `cv.INTER_NEAREST` | ไม่เบลอ เป็นบล็อกคมๆ |

## เลื่อนและหมุน

การเลื่อนและหมุนใช้ matrix ขนาด 2 × 3 ส่งให้ `cv.warpAffine` เลื่อนไปขวา `x` ลง `y` ใช้ matrix `[[1, 0, x], [0, 1, y]]` ส่วนการหมุน `cv.getRotationMatrix2D(center, angle, scale)` สร้าง matrix ให้ มุมบวกคือหมุน **ทวนเข็มนาฬิกา** รอบจุดศูนย์กลางที่ให้ ถ้าจะหมุนทีละ 90 องศา `cv.rotate(img, cv.ROTATE_90_CLOCKWISE)` ทำได้ในคำสั่งเดียว

> [!more] Code: ตัวช่วยสามตัว คัดลอกใช้ได้เลย
> `rescaleFrame` ใช้กับ video ทั้งไฟล์ได้ด้วย เพราะทุก frame คือ array และการย่อ frame เหลือครึ่งคือวิธีเร็วที่สุดที่ทำให้โปรแกรม vision เร็วขึ้น
>
> ```python
> def rescaleFrame(frame, scale):
>     width  = int(frame.shape[1] * scale)               # shape[1] is the width
>     height = int(frame.shape[0] * scale)               # shape[0] is the height
>     return cv.resize(frame, (width, height), interpolation=cv.INTER_AREA)
>
> def translate(img, x, y):
>     transMat = np.float32([[1, 0, x], [0, 1, y]])      # warpAffine needs float32
>     return cv.warpAffine(img, transMat, (img.shape[1], img.shape[0]))
>
> def rotate(img, angle, rotPoint=None):
>     (height, width) = img.shape[:2]
>     if rotPoint is None:
>         rotPoint = (width // 2, height // 2)           # default: spin round the centre
>     rotMat = cv.getRotationMatrix2D(rotPoint, angle, 1.0)
>     return cv.warpAffine(img, rotMat, (width, height))
>
> half       = rescaleFrame(img, 0.5)
> moved      = translate(img, 100, 100)                  # right 100, down 100
> turned     = rotate(img, 45)                           # 45 degrees counter-clockwise
> ```

## ลองทำดู

1. เขียน slice ที่เก็บแค่เสี้ยวบนซ้ายของภาพ 400 × 600 (สูง 400 กว้าง 600)
2. รูปสูง 480 กว้าง 640 `dsize` ไหนทำให้เหลือครึ่งใน `cv.resize`: `(240, 320)` หรือ `(320, 240)`
3. flip code ไหนกลับรูป selfie ซ้ายเป็นขวา
4. ขยาย icon เล็กแล้วเบลอ interpolation ไหนจะคงความคมเป็นบล็อก เพราะอะไร

## สรุปท้ายบท

| เครื่องมือ | ภาพในชีวิตจริง | ทำอะไร |
|---|---|---|
| `img[y1:y2, x1:x2]` | เจาะหน้าต่างบนกระดาษแข็ง | เก็บแค่ช่วงแถวและคอลัมน์นั้น |
| `cv.flip` | ส่องรูปกับกระจก | 0 แนวตั้ง 1 แนวนอน -1 ทั้งคู่ |
| `cv.resize` | ซูมเครื่องถ่ายเอกสาร | ทำภาพเป็น (กว้าง, สูง) ใหม่ |
| Interpolation | เครื่องถ่ายเอกสารเติมช่องว่างอย่างไร | วิธีสร้างหรือทิ้ง pixel |
| `warpAffine` | เลื่อนหรือหมุนรูปบนโต๊ะ | ย้ายทุก pixel ด้วย matrix 2 × 3 |

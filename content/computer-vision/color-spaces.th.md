---
title: ปริภูมิสี
summary: BGR grey และ HSV: ภาพเดียวกันเขียนสามแบบ และทำไม HSV คือตัวที่ใช้หาสี
---

> [!aha] color space คือวิธีจดสีชุดเดียวกันที่ต่างกัน BGR บอกว่า "น้ำเงิน เขียว แดง อย่างละเท่าไร" HSV บอกว่า "สีอะไร เข้มแค่ไหน สว่างแค่ไหน" แบบหลังง่ายกว่ามากเมื่องานคือ "หาทุกอย่างที่เป็นสีเขียว"

## color space ที่ใช้บ่อย

`cv.cvtColor(img, code)` แปลงภาพจาก space หนึ่งไปอีก space code บอกทิศทาง เช่น `COLOR_BGR2GRAY` และทุกการแปลงมีทางกลับ (`COLOR_HSV2BGR`)

| Code | ผลลัพธ์ | ใช้ทำอะไร |
|---|---|---|
| `cv.COLOR_BGR2GRAY` | ความสว่าง channel เดียว | edge contour threshold |
| `cv.COLOR_BGR2HSV` | Hue, saturation, value | หาสีที่ต้องการ |
| `cv.COLOR_BGR2LAB` | ความสว่างบวกแกนสีสองแกน | เปรียบเทียบว่าสองสีดูต่างกันแค่ไหน |
| `cv.COLOR_BGR2RGB` | สลับแดงกับน้ำเงินให้เป็นลำดับปกติ | แสดงภาพด้วย matplotlib |

```python
gray = cv.cvtColor(img, cv.COLOR_BGR2GRAY)   # grayscale
hsv  = cv.cvtColor(img, cv.COLOR_BGR2HSV)    # for colour tracking
bgr  = cv.cvtColor(hsv, cv.COLOR_HSV2BGR)    # and back again
```

> [!warn] Matplotlib คาดว่าเป็น RGB ถ้าส่งภาพ OpenCV ดิบเข้าไป แดงกับน้ำเงินจะสลับกัน (ผิวกลายเป็นสีน้ำเงิน ท้องฟ้ากลายเป็นสีส้ม) แปลงด้วย `COLOR_BGR2RGB` ก่อน

## ทำไมใช้ HSV หาสี

ใน BGR "สีเขียว" คือสูตรตัวเลขสามตัวที่ขยับหมดเมื่อแสงเปลี่ยน ใบไม้สีเขียวในร่มกับกลางแดดมีค่า B G R ต่างกันมาก HSV แยกปัญหาเป็นคำถามชัดๆ สามข้อ:

| Channel | ความหมาย | ช่วงใน OpenCV |
|---|---|---|
| H (hue) | สีอะไร: แดง เหลือง เขียว น้ำเงิน... รอบวงล้อ | 0 ถึง 179 |
| S (saturation) | สีเข้มแค่ไหน จากซีดไปสด | 0 ถึง 255 |
| V (value) | สว่างแค่ไหน จากดำไปเต็ม | 0 ถึง 255 |

> [!warn] OpenCV อัด HSV ลง channel ละหนึ่ง byte hue จึงขึ้นได้ถึง **179** ไม่ใช่ 360 ถ้าเครื่องมือเลือกสีให้ hue เป็นองศา ให้หาร 2 ก่อนใช้

> [!compare] เหมือนบรรยายกระป๋องสี "เขียว แต่ซีดและมืด" คือสามความคิดแยกกัน: สี (hue) ปริมาณเนื้อสี (saturation) และปริมาณแสง (value) เงาเปลี่ยนแค่อย่างสุดท้าย hue จึงยังบอกว่า "เขียว"

## เก็บเฉพาะสีที่ต้องการ

`cv.inRange(hsv, lower, upper)` คืน **mask**: ภาพขาวดำที่สีขาวหมายถึง "pixel นี้อยู่ในช่วง" ลาก slider ด้านล่างให้เก็บสีเขียว แล้วลองเหลืองหรือน้ำเงิน

```widget
hsvmask
```

```python
hsv  = cv.cvtColor(img, cv.COLOR_BGR2HSV)
mask = cv.inRange(hsv, np.array([35, 50, 50]), np.array([85, 255, 255]))   # green
```

> [!more] Code: หลายสีพร้อมกันแบบสด
> mask อย่างเดียวบอกแค่ว่าสีอยู่ตรงไหน บทถัดไปใช้ร่วมกับ bitwise operation เพื่อตัดสีออกจากภาพต้นฉบับ และรวมหลายสีพร้อมกัน นี่คือ `hsv_multi_color_mask_webcam.py`: mask สามอัน (ขาว เหลือง เขียว) รวมด้วย `bitwise_or` แล้วใช้กับทุก frame ของ webcam
>
> ```python
> capture = cv.VideoCapture(0)
> while capture.isOpened():
>     ret, frame = capture.read()
>     if not ret:
>         break
>     hsv = cv.cvtColor(frame, cv.COLOR_BGR2HSV)
>
>     white_mask  = cv.inRange(hsv, np.array([0, 0, 200]),   np.array([180, 40, 255]))
>     mask_yellow = cv.inRange(hsv, np.array([20, 100, 100]), np.array([32, 255, 255]))
>     green_mask  = cv.inRange(hsv, np.array([35, 50, 50]),   np.array([85, 255, 255]))
>
>     pre    = cv.bitwise_or(mask_yellow, green_mask)
>     pre2   = cv.bitwise_or(pre, white_mask)             # yellow OR green OR white
>     result = cv.bitwise_and(frame, frame, mask=pre2)
>
>     cv.imshow('Frame', result)
>     if cv.waitKey(33) & 0xFF == ord('d'):
>         break
> capture.release()
> cv.destroyAllWindows()
> ```
>
> สีขาวมี saturation ต่ำมาก (แทบไม่มีสี) และ value สูง ช่วงจึงเป็น `[0, 0, 200]` ถึง `[180, 40, 255]`: hue ใดก็ได้ แต่เฉพาะ pixel ที่ซีดและสว่าง

## channel สี: แยกภาพเป็นชิ้น

ภาพสีคือ greyscale สามชั้นซ้อนกัน `cv.split(img)` ดึงแยกเป็น `b, g, r` แต่ละอันเป็นแผนที่ขาวดำบอกว่ามีสีนั้นเท่าไร (สว่างคือเยอะ) `cv.merge([b, g, r])` ประกอบกลับ และลำดับต้องเป็นน้ำเงิน เขียว แดง

```python
b, g, r = cv.split(img)
blank = np.zeros(img.shape[:2], dtype='uint8')
blue_only = cv.merge([b, blank, blank])   # see blue in its own colour
```

## ลองทำดู

1. เครื่องมือเลือกสีบอกว่าใบไม้อยู่ที่ hue 120° จาก 360 ต้องใส่ hue เท่าไรใน OpenCV
2. ทำไมวัตถุสีเขียวชิ้นเดียวกันให้ค่า BGR ต่างกันมากในแดดกับในร่ม แต่ hue ใกล้เคียงกัน
3. ใน widget ตั้ง S min เป็น 255 mask จะเป็นอย่างไร เพราะอะไร
4. แสดงรูป OpenCV ด้วย matplotlib แล้วท้องฟ้าเป็นสีส้ม บรรทัดเดียวอะไรที่แก้ได้

## สรุปท้ายบท

| เครื่องมือ | ภาพในชีวิตจริง | ทำอะไร |
|---|---|---|
| `cvtColor` | แปลประโยคเป็นอีกภาษา | จดภาพเดียวกันใน color space อื่น |
| HSV | "เขียว ซีด มืด" เป็นสามความคิดแยกกัน | แยกสีเป็น hue, saturation และ value |
| Hue 0 ถึง 179 | วงล้อสีที่ถูกบีบลงหนึ่ง byte | สเกล hue ขนาดครึ่งของ OpenCV |
| `inRange` | ตะแกรงที่ปล่อยผ่านสีเดียว | สร้าง mask ขาวดำของ pixel ที่อยู่ในช่วง |
| `split` / `merge` | แยกและซ้อนแผ่นใส | แยกภาพเป็นชั้น B G R และประกอบกลับ |

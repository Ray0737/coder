---
title: การตรวจจับการเคลื่อนไหว
summary: จับการเคลื่อนไหวโดยเทียบแต่ละ frame กับ frame ก่อนหน้า: อะไรเปลี่ยนคือสิ่งที่ขยับ
---

> [!aha] camera ไม่เคย "เห็น" การเคลื่อนไหว มันเห็นแค่ภาพนิ่งทีละ frame การเคลื่อนไหวคือ *ผลต่าง* ระหว่างสองภาพ ลบ frame ก่อนออกจาก frame นี้ pixel ที่เหลือคือตัวที่เปลี่ยน

## ความคิด: ลบ frame ก่อนหน้า

ถ้าไม่มีอะไรขยับ สอง frame ติดกันแทบเหมือนกัน ผลต่างจึงเกือบเป็นศูนย์ทุกที่ ถ้าลูกบอลกลิ้งผ่านภาพ pixel ตรงที่มัน **เคยอยู่** และที่ **อยู่ตอนนี้** เปลี่ยนมาก ส่วนอื่นนิ่ง ส่วนที่เหลือคือแผนที่ของการเคลื่อนไหว ขั้นด้านล่างใช้เครื่องมือที่รู้จักแล้ว และในแผนภาพขยับลูกบอลระหว่าง frame ได้: ภาพขวาคือผลต่าง และการลด threshold ทำให้ noise ของ camera เริ่มดูเหมือนการเคลื่อนไหว

> [!compare] เหมือนเกมจับผิดภาพที่เอารูปสองใบซ้อนกัน อะไรที่เหมือนกันจะหายไป เหลือโผล่มาแค่สิ่งที่ขยับ

| ขั้น | Function | เพราะอะไร |
|---|---|---|
| 1 | `cvtColor` เป็นเทา แล้ว `GaussianBlur` | channel เดียว และการเบลอกัน noise ของ camera ไม่ให้ดูเหมือนการขยับ |
| 2 | `cv.absdiff(prev, gray)` | แต่ละ pixel เปลี่ยนเท่าไร เป็นเลขบวก |
| 3 | `cv.threshold(diff, 25, 255, THRESH_BINARY)` | pixel ที่เปลี่ยนมากเป็นขาว ที่เหลือดำ |
| 4 | `cv.dilate(thresh, None, iterations=2)` | เติมช่องว่างเล็กๆ ให้ของที่ขยับหนึ่งชิ้นเป็นก้อนเดียว |
| 5 | `findContours` แล้วตรวจขนาด | หนึ่ง contour ต่อวัตถุที่ขยับ ข้ามจุดเล็กๆ |
| 6 | `boundingRect` และ `rectangle` | ตีกรอบแต่ละก้อน |

```widget
motiondiff
```

## code

> [!more] Code: loop ตรวจการเคลื่อนไหวเต็ม
> รายละเอียดสองอย่างพลาดง่าย ที่ frame แรกยังไม่มี "ก่อนหน้า" loop จึงเก็บไว้แล้วข้ามไป และบรรทัดสุดท้าย `prev = gray` ทำให้แต่ละ frame เทียบกับตัวก่อนหน้าพอดี
>
> ```python
> cap = cv.VideoCapture(0)
> prev = None
>
> while True:
>     ret, frame = cap.read()
>     if not ret:
>         break
>
>     gray = cv.cvtColor(frame, cv.COLOR_BGR2GRAY)
>     gray = cv.GaussianBlur(gray, (21, 21), 0)          # smooth away noise
>
>     if prev is None:                                   # first frame: nothing to compare yet
>         prev = gray
>         continue
>
>     diff   = cv.absdiff(prev, gray)                    # |this frame - last frame|
>     thresh = cv.threshold(diff, 25, 255, cv.THRESH_BINARY)[1]
>     thresh = cv.dilate(thresh, None, iterations=2)
>
>     contours, _ = cv.findContours(thresh, cv.RETR_EXTERNAL, cv.CHAIN_APPROX_SIMPLE)
>     moving = False
>     for c in contours:
>         if cv.contourArea(c) < 500:                    # too small: noise
>             continue
>         x, y, w, h = cv.boundingRect(c)
>         cv.rectangle(frame, (x, y), (x + w, y + h), (0, 255, 0), 2)
>         moving = True
>
>     cv.putText(frame, 'MOVING' if moving else 'still', (10, 30),
>                cv.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 0), 2)
>     cv.imshow('Movement', frame)
>     prev = gray                                        # this frame is next time's "last frame"
>     if cv.waitKey(30) & 0xFF == ord('q'):
>         break
>
> cap.release()
> cv.destroyAllWindows()
> ```

> [!warn] ไฟเปิด camera ปรับ exposure หรือม่านพลิ้ว ล้วนเปลี่ยน pixel จำนวนมากโดยไม่มีอะไร "ขยับ" การลบ frame รู้แค่ว่ามีอะไรเปลี่ยน ไม่รู้ว่าอะไร สำหรับห้องที่มีแดดส่อง background model ใช้ได้ดีกว่า (ด้านล่าง)

## สองวิธีเปรียบเทียบ

| วิธี | เทียบกับ | เก่งเรื่อง | อ่อนเรื่อง |
|---|---|---|---|
| ลบ frame (ด้านบน) | frame ก่อนหน้า | เร็ว ง่าย ไม่สนแสงที่ค่อยๆ เปลี่ยน | วัตถุที่หยุดขยับจะหาย ตัวที่ขยับช้าเหลือแค่เส้นบาง |
| Background subtraction | model ฉากว่างที่เรียนรู้ไว้ | จับของที่เข้ามาแล้วอยู่นิ่ง | ต้องใช้เวลาเรียนก่อน และเพี้ยนเมื่อแสงเปลี่ยนมาก |

OpenCV มี background model สำเร็จรูป: `cv.createBackgroundSubtractorMOG2()` เรียก `.apply(frame)` กับแต่ละ frame แล้วได้ mask ของ foreground คืนมาเลย ใช้แทนขั้น 2 และ 3

```python
subtractor = cv.createBackgroundSubtractorMOG2()
mask = subtractor.apply(frame)          # white = foreground (not part of the learned background)
```

## ลองทำดู

1. ทำไมโปรแกรมข้าม frame แรกสุด
2. ใน widget ลาก "Last frame was" ไปที่ 0 ทำไมผลต่างถึงดำหมด
3. ทำไมการเปิดไฟในห้องทำให้ตัวตรวจการเคลื่อนไหวทำงานแย่
4. ทำไม `prev = gray` เป็นบรรทัดสุดท้ายของ loop ไม่ใช่บรรทัดแรก

## สรุปท้ายบท

| เครื่องมือ | ภาพในชีวิตจริง | ทำอะไร |
|---|---|---|
| `absdiff` | เอารูปสองใบซ้อนกัน | แต่ละ pixel เปลี่ยนเท่าไรระหว่าง frame |
| Threshold | เกณฑ์ผ่านว่าเปลี่ยนเท่าไรถึงนับ | เก็บเฉพาะการเปลี่ยนใหญ่เป็นสีขาว |
| `dilate` | ต่อจุดที่อยู่ใกล้กัน | รวมช่องว่างเล็กเป็นก้อนเดียว |
| ตรวจพื้นที่ | ไม่สนฝุ่น | ข้าม contour ที่เล็กกว่าขนาดที่ตั้ง |
| `prev = gray` | จำ frame ล่าสุดไว้ใช้รอบหน้า | แต่ละ frame เทียบกับตัวก่อนหน้า |
| Background subtraction | จำว่าห้องว่างหน้าตาอย่างไร | ชี้ทุกอย่างที่ไม่ใช่ส่วนของมัน |

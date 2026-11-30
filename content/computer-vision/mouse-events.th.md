---
title: เหตุการณ์จากเมาส์
summary: ทำให้หน้าต่าง OpenCV ตอบสนองการคลิกและการขยับด้วย callback function
---

> [!aha] คุณไม่เคยต้องถาม OpenCV ว่า "mouse ขยับหรือยัง" คุณส่ง function ให้ครั้งเดียว แล้ว OpenCV เรียก function นั้นให้ทุกครั้งที่มีอะไรเกิดบนหน้าต่าง ความคิด "เกิดแล้วโทรหาเรา" นี้เรียกว่า **callback**

## callback

`cv.setMouseCallback(window_name, callback)` ผูก function ของคุณกับหน้าต่าง จากนั้น OpenCV จะเรียกมันด้วย argument ห้าตัวพอดี ตามลำดับนี้ ทุกครั้งที่ mouse ทำอะไรบนหน้าต่างนั้น `flags` และ `param` มักไม่ได้ใช้ แต่ต้องอยู่ใน signature ของ function ไม่อย่างนั้น OpenCV เรียกไม่ได้

| Argument | เก็บอะไร |
|---|---|
| `event` | เกิดการกระทำอะไร เป็นค่าคงที่ `cv.EVENT_*` |
| `x, y` | mouse อยู่ตรงไหน หน่วย pixel เป็น (x, y) |
| `flags` | กดปุ่ม mouse หรือปุ่มเสริม (Ctrl, Shift) ตัวไหนค้างอยู่ |
| `param` | ของเพิ่มที่คุณส่งให้ `setMouseCallback` |

> [!compare] เหมือนฝากเบอร์โทรไว้กับร้าน คุณไม่ต้องยืนหน้าเคาน์เตอร์ถามว่า "ของได้หรือยัง" ทุกนาที ร้านโทรหาทันทีที่มีอะไรเกิด และบอกว่าคืออะไร

event ที่ใช้บ่อยที่สุดอยู่ด้านล่าง ลองกับภาพถัดลงไป: ขยับ mouse แล้วคลิกซ้ายขวา และดูว่า callback จะได้รับอะไร

| ค่าคงที่ | เกิดเมื่อ |
|---|---|
| `cv.EVENT_MOUSEMOVE` | mouse ขยับ |
| `cv.EVENT_LBUTTONDOWN` / `LBUTTONUP` | กด / ปล่อยปุ่มซ้าย |
| `cv.EVENT_RBUTTONDOWN` | กดปุ่มขวา |
| `cv.EVENT_MBUTTONDOWN` | กดปุ่มกลาง |
| `cv.EVENT_LBUTTONDBLCLK` | ดับเบิลคลิกซ้าย |

```widget
mouseclick
```

## โปรแกรมคลิกแล้ววาด

สามอย่างต้องเกิดตามลำดับนี้: แสดงหน้าต่าง (ต้องมีก่อน) ผูก callback แล้วเรียก `waitKey` ถ้าไม่มี `waitKey` โปรแกรมจบทันทีและไม่มี event มาถึงเลย

```python
canvas = cv.imread('assets/img.jpg', 1)
WINDOW = 'Click to draw'

def on_mouse(event, x, y, flags, param):
    if event == cv.EVENT_LBUTTONDOWN:                  # left click
        cv.circle(canvas, (x, y), 6, (0, 255, 0), thickness=-1)   # green dot
        cv.imshow(WINDOW, canvas)                      # redraw so it shows
        print(f'click at ({x}, {y})')

cv.imshow(WINDOW, canvas)                # the window must exist first
cv.setMouseCallback(WINDOW, on_mouse)    # then attach the callback
cv.waitKey(0)                            # keeps the window alive for events
cv.destroyAllWindows()
```

> [!more] สรุปสั้น: แบบนี้ใช้ที่ไหนอีก
> ความคิดเดียวกันใช้สร้างแบบฝึกหัดวาดรูปทรงใน folder ของคุณ: สี่เหลี่ยมเริ่มที่ `LBUTTONDOWN` ขยายตอน `MOUSEMOVE` และจบที่ `LBUTTONUP` ตัวดูดสี pixel อ่าน `img[y, x]` ภายใน callback

> [!warn] `x, y` ที่ callback ได้รับเรียงเป็น (x, y) แต่การ index ภาพใช้ (แถว, คอลัมน์) ถ้าจะอ่านสีใต้ mouse ให้เขียน `img[y, x]` ไม่ใช่ `img[x, y]`

## ลองทำดู

1. argument สองตัวไหนใน signature ของ callback ที่มักไม่ได้ใช้ และทำไมยังต้องมี
2. ถ้าผูก callback ก่อนเรียก `cv.imshow` จะเกิดอะไร
3. ร่างว่าต้องฟัง event อะไรเพื่อวาดสี่เหลี่ยมด้วยการลาก mouse
4. mouse อยู่ที่ x = 200, y = 50 เขียน code ที่อ่านสีของ pixel ใต้มัน

## สรุปท้ายบท

| เครื่องมือ | ภาพในชีวิตจริง | ทำอะไร |
|---|---|---|
| Callback | ฝากเบอร์ไว้กับร้าน | function ที่ OpenCV เรียกเมื่อมีอะไรเกิด |
| `setMouseCallback` | ยื่นเบอร์ให้ | ผูก function กับหน้าต่าง |
| `event` | "ของได้แล้ว" กับ "ของล่าช้า" | บอกว่าเกิดการกระทำอะไร |
| `x, y` | พิกัดแผนที่ | mouse อยู่ตรงไหน หน่วย pixel |
| `waitKey` | นั่งเฝ้าโทรศัพท์ | ให้หน้าต่างมีชีวิตเพื่อรับ event |

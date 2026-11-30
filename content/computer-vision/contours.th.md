---
title: เส้นขอบวัตถุ
summary: ต่อ pixel ของ edge เป็นเส้นขอบทั้งเส้น นับรูปทรงในภาพ และวาดมันออกมา
---

> [!aha] edge คือ pixel ขาวที่กระจัดกระจาย **contour** คือ pixel เหล่านั้นที่ต่อกันเป็นเส้นขอบที่นับ วัด และวาดได้ edge บอกว่าอะไรเปลี่ยนตรงไหน contour บอกว่ามีรูปทรงอะไรอยู่

## จาก edge สู่รูปทรง

contour คือเส้นรอบรูปทรง: list ของจุด (x, y) ที่ลากตามจุดที่บริเวณหนึ่งชนกับอีกบริเวณ Canny ให้ภาพของ pixel ขอบ ส่วน `cv.findContours` ต่อจุดให้เป็นรูปทรงที่จัดระเบียบแล้ว ต่อจากบทที่แล้วโดยตรง และ input ตัวแรกต้องเป็นภาพขาวดำ channel เดียว จึงใช้ได้กับ `canny` หรือ `thresh` คืน `contours` ซึ่งเป็น tuple ของ array หนึ่ง array ของจุดต่อหนึ่งรูปทรง และ `hierarchy` ที่บอกว่ารูปไหนอยู่ข้างในรูปไหน

```python
contours, hierarchy = cv.findContours(canny, cv.RETR_EXTERNAL, cv.CHAIN_APPROX_SIMPLE)
print(len(contours), 'shapes found')
```

> [!compare] เหมือนลากเส้นรอบแม่พิมพ์คุกกี้บนกระดาษ แม่พิมพ์แต่ละอันได้เส้นปิดหนึ่งเส้น แม่พิมพ์รูปวงแหวนได้สองเส้น: เส้นรอบนอกกับเส้นรอบรู

## ได้ contour แบบไหน

argument `mode` กำหนดว่าจะคืนอะไร ลองสลับสองแบบกับภาพที่มีวงแหวน argument ตัวที่สาม `method` กำหนดว่าแต่ละ contour เก็บรายละเอียดแค่ไหน

```widget
contourviz
```

| Mode | คืนอะไร |
|---|---|
| `RETR_EXTERNAL` | เฉพาะเส้นนอกสุดของแต่ละรูป |
| `RETR_LIST` | ทุก contour โดยไม่มีข้อมูลแม่ลูก |
| `RETR_TREE` | ทุก contour พร้อมการซ้อนกันครบ (รูในรูปที่อยู่ในอีกรูป) |
| `RETR_CCOMP` | ทุก contour ในลำดับชั้นสองระดับ |

| Method | เก็บอะไร |
|---|---|
| `CHAIN_APPROX_NONE` | ทุกจุดตามขอบ: แม่นสุด ใช้ memory มากสุด |
| `CHAIN_APPROX_SIMPLE` | ช่วงตรงถูกบีบเหลือจุดปลายสองจุด: ปกติดีพอ |

## วาดออกมา

`contourIdx` เลือก contour หนึ่งอันด้วยเลข หรือ `-1` คือทั้งหมด สีเป็น `(B, G, R)` ดังนั้น `(0, 0, 255)` คือแดง และ thickness `cv.FILLED` เติมสีในรูป canvas ต้องมีสาม channel ถึงจะเก็บสีได้ จึงใช้ `img.shape` ไม่ใช่ `img.shape[:2]` ซึ่งได้ canvas channel เดียว

```python
blank = np.zeros(img.shape, dtype='uint8')               # 3-channel black canvas
cv.drawContours(blank, contours, -1, (0, 0, 255), 2)     # -1 = all, red, 2 px
```

> [!warn] เขียน argument โดยมี comma: `(-1, (0, 0, 255), 2)` ถ้าขาด comma เช่น `-1(0, 0, 255)` Python จะพยายาม "เรียก" เลข -1 และเกิด syntax error

## pipeline ทั้งเส้น

ตอนนี้คุณรู้จักทุกขั้นของ pipeline vision แบบดั้งเดิมแล้ว:

| ขั้น | Function | เพราะอะไร |
|---|---|---|
| 1 | `cvtColor` เป็นเทา แล้ว `GaussianBlur` | input สะอาด channel เดียว noise น้อยลง |
| 2 | `threshold` หรือ `Canny` | ขาวดำ หรือเหลือแค่ edge |
| 3 | `dilate` / `erode` | ทำให้ผลหนาขึ้นหรือบางลง |
| 4 | `findContours` | ต่อ pixel เป็นรูปทรง |
| 5 | `drawContours` | แสดงสิ่งที่เจอ |

## ลองทำดู

1. วงแหวนสีขาวบนพื้นดำ: `RETR_EXTERNAL` เจอกี่ contour และ `RETR_LIST` เจอกี่อัน
2. ทำไมต้องส่งภาพขาวดำให้ `findContours` ไม่ใช่ภาพสี
3. `-1` ใน `cv.drawContours(blank, contours, -1, ...)` ทำอะไร
4. ทำไมถึงเลือก `CHAIN_APPROX_SIMPLE` กับภาพสี่เหลี่ยม

## สรุปท้ายบท

| เครื่องมือ | ภาพในชีวิตจริง | ทำอะไร |
|---|---|---|
| Contour | เส้นที่ลากรอบแม่พิมพ์คุกกี้ | list ของจุด (x, y) รอบรูปหนึ่ง |
| `findContours` | ลากเส้นต่อจุด | เปลี่ยน pixel ขอบเป็น list ของรูปทรง |
| `RETR_EXTERNAL` / `RETR_LIST` | แค่ขอบนอก หรือทุกขอบ | เลือกว่าจะคืน contour ไหน |
| `CHAIN_APPROX_SIMPLE` | เก็บแค่มุมของรูปวาด | เก็บแค่จุดปลายของช่วงตรง |
| `drawContours` | ลากทับเส้นด้วยปากกาสี | วาด contour หนึ่งหรือทั้งหมดลง canvas |

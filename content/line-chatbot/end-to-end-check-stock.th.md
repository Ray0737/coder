---
title: ครบวงจร: เช็กสินค้าคงคลัง
summary: ตามคำสั่งหนึ่งผ่านทุกจุดจอด และ checklist ตอน bot ไม่ตอบ
---

> [!aha] เวลา bot พัง ความผิดอยู่ที่จุดจอดใดจุดหนึ่ง เรียนรู้เส้นทางครั้งเดียว แล้วหาจุดได้ด้วยการถามว่าแต่ละจุดได้รับอะไร

## คำสั่งเดียว ห้าจุดจอด

ตาม `Check,P001` คำสั่งที่แสดงสต็อกของ

| จุดจอด | เกิดอะไรขึ้น |
|---|---|
| 1. LINE | ผู้ใช้พิมพ์ `Check,P001` แล้วส่ง |
| 2. Dialogflow | ไม่ตรง intent ไหน **Default Fallback Intent** จึงทำงาน และสวิตช์ webhook ส่งต่อ |
| 3. Apps Script | `doPost` ตัดข้อความเป็น `Check` กับ `P001` แล้วหา P001 ในคอลัมน์ 1 ของ `Inventory` |
| 4. Google Sheets | เจอแถว จึงอ่านชื่อ (คอลัมน์ 2) สต็อก (คอลัมน์ 5) และรูป (คอลัมน์ 6) |
| 5. กลับ LINE | `Result2` สร้างการ์ด Flex, Dialogflow ส่งต่อ และ LINE วาด |

> [!more] สรุปสั้น: ห้าจุด หนึ่งคำตอบ
> แต่ละจุดทำอย่างเดียวและส่งผลต่อให้จุดถัดไป คำตอบกลับมาทางเดิม

## ลองทำ

1. เพิ่มหนึ่งแถวใน `Inventory`: ID `P001`, ชื่อ, จำนวน และ address ของรูป
2. ส่ง `Start` จาก LINE carousel จะมาถึง
3. ส่ง `Check,P001` การ์ดมาพร้อมรูป ชื่อ และสต็อก
4. ส่ง `Equipment booking,P001,2,Ann` สต็อกลด 2 และมีบรรทัดใหม่ใน `Equip Log`
5. ส่ง `Equipment log,Ann` จะเห็นรายการ log ของ Ann

> [!more] สรุปสั้น: ทดสอบตามลำดับนี้
> เมนู แล้วอ่าน แล้วเขียน แล้วอ่าน log ถ้าขั้นไหนพัง จุดจอดด้านบนบอกว่าต้องดูตรงไหน

## เมื่อไม่มีคำตอบ

ดูจุดจอดจากข้างนอกเข้าข้างใน

| สิ่งที่เห็น | สาเหตุที่น่าจะเป็น | ทำยังไง |
|---|---|---|
| ไม่มีอะไร และไม่มี error | **Use webhook** ปิดใน LINE หรือ auto-response ยังเปิด | เช็ก tab Messaging API และ Response settings |
| **Verify** ของ LINE ล้มเหลว | webhook URL ของ Dialogflow สำหรับ LINE ผิด หรือยังไม่ start integration | คัดลอก URL ใหม่จาก LINE integration ของ Dialogflow |
| คำตอบเป็นประโยคของ Dialogflow ไม่ใช่ของเรา | สวิตช์ webhook ของ intent ปิด | เปิด intent แล้วเปิด **Enable webhook call** |
| "webhook call failed" ใน Diagnostic info | script พัง หรือใช้เวลาเกิน 5 วินาที | เปิด **Executions** ใน Apps Script แล้วอ่าน error |
| ทำแบบเก่าหลังแก้โค้ด | ยังไม่ deploy Web App ใหม่ | **Manage deployments** แล้ว **New version** |
| ข้อความ `Error` พร้อมบรรทัดรูปแบบ | คำสั่งขาด field | ส่งใหม่ให้ครบทุก field |

> [!more] สรุปสั้น: log สามที่
> ปุ่ม **Verify** ของ LINE ทดสอบจุดแรก **Diagnostic info** ของ Dialogflow ทดสอบจุดที่สอง และหน้า **Executions** ของ Apps Script ทดสอบจุดที่สาม

## ของที่ไม่มีอยู่

ถ้า ID ไม่อยู่ใน Sheet ทาง `Check` จะหาไม่เจอและไปถึงท้าย `doPost` โดยไม่คืนอะไร Dialogflow ได้คำตอบว่าง ผู้ใช้ไม่ได้คำตอบและไม่มีข้อความ error script ที่ปลอดภัยกว่าจะจบทุกทางด้วยคำตอบอย่าง "Item not found" แบบที่ทาง `Add` และ log ทำอยู่แล้ว

```javascript
// at the end of a branch, after the loop that did not find the ID
return Result3("Item " + command[1] + " was not found.");
```

> [!more] สรุปสั้น: คืนอะไรสักอย่างเสมอ
> ทุกทางใน `doPost` ควรจบด้วยคำตอบ แม้ ID ผิด bot ที่เงียบดูเหมือนพัง

## ไปต่อ

เส้นทางเดียวกันใช้กับ bot ได้หลายแบบ: log กุญแจห้องแล็บ การเช็กชื่อ หรือสต็อกร้านค้า เปลี่ยน Sheet กับคำสั่ง แล้วเก็บส่วนอื่นไว้ ไฟล์บนหน้า Work แสดงว่า script โตจาก prototype จนเป็นเวอร์ชันสุดท้ายทีละขั้นยังไง

> [!more] สรุปสั้น: สิ่งที่เราสร้าง
> หน้าบ้านแบบแชต ชุมสาย webhook และฐานข้อมูล เชื่อมกันด้วย web request ธรรมดา รูปแบบนี้เหมือนกันใน bot จริงส่วนใหญ่

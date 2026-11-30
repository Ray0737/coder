---
title: Webhook และฐานข้อมูล
summary: สร้าง Google Sheet นำ Apps Script ขึ้น online เป็น webhook และอ่านว่า doPost จัดการแต่ละคำสั่งยังไง
---

> [!aha] **webhook** คือ web address ที่รอให้ใครส่งข้อมูลมา Dialogflow ส่งทุกข้อความมาที่ของเรา Apps Script ตัวเล็กอ่าน เปลี่ยน Sheet แล้วตอบด้วยคำตอบที่จะแสดงใน LINE

## ขั้น 1: Sheet

สร้าง Google Sheet ที่มี**สาม tab** ชื่อต้องตรงกับในโค้ดเป๊ะ เพราะ script หา tab ด้วยชื่อ

| Tab | คอลัมน์ | ใช้ทำอะไร |
|---|---|---|
| `Inventory` | ID, Name, Category, Description, Quantity, Image URL | ของและห้อง |
| `Equip Log` | User, Item ID, Qty, Timestamp, Action | ทุกการยืม คืน และเพิ่ม |
| `Room Log` | User, Room ID, Timestamp, Action | ทุกการเข้าและออกห้อง |

แถว 1 คือหัวตาราง ข้อมูลเริ่มแถว 2 ของกับห้องใช้ tab `Inventory` ร่วมกัน: **Quantity** ของสิ่งของเป็นตัวเลข ส่วนของห้องเป็นคำว่า `Occupied` หรือ `Unoccupied`

> [!more] สรุปสั้น: sheet คือฐานข้อมูล
> tab หนึ่งเก็บสถานะปัจจุบัน และ log สองอันที่มีแต่โตขึ้น script อ่านตามตำแหน่งคอลัมน์ จึงต้องเรียงคอลัมน์ตามนี้

## ขั้น 2: นำ script ขึ้น online

1. ใน Sheet เปิด **Extensions** แล้ว **Apps Script**
2. ลบโค้ดตัวอย่าง แล้ววาง script จากหน้า Work ([main.txt](work.html#line-chatbot/main.txt))
3. แทน `YOUR_SPREADSHEET_URL` บรรทัดแรกด้วย address ของ Sheet **ของเรา**
4. กด **Deploy** แล้ว **New deployment** เลือกชนิด **Web app**
5. ตั้ง **Execute as** เป็น **Me** และ **Who has access** เป็น **Anyone**
6. กด **Deploy** แล้วอนุมัติสิทธิ์เมื่อ Google ถาม
7. คัดลอก **Web app URL** แล้ววางในหน้า **Fulfillment** ของ Dialogflow

ถ้าแก้โค้ดภายหลัง address ยังรันเวอร์ชัน**เก่า** ให้เปิด **Deploy** แล้ว **Manage deployments** แก้ deployment แล้วเลือก **New version**

> [!more] สรุปสั้น: แก้ทุกครั้งต้อง deploy ใหม่
> ความผิดพลาดที่พบบ่อยสุดคือแก้ script แล้วทดสอบเลยโดยไม่ deploy version ใหม่ bot จึงตอบด้วยโค้ดของเมื่อวาน

## ขั้น 3: doPost ทำอะไร

`doPost(e)` คือ function ที่ Apps Script เรียกทุก POST request เป็น bot ทั้งตัวในที่เดียว: อ่านข้อความ ตัดตรงจุลภาค แล้วรันทางที่คำแรกตรงกัน

```javascript
function doPost(e) {
  var data = JSON.parse(e.postData.contents);
  var userMsg = data.originalDetectIntentRequest.payload.data.message.text;
  var command = userMsg.split(',');          // "Check,P001"  ->  ["Check", "P001"]

  if (command[0] == "Check") {
    // find the row whose ID is command[1], then reply with its name and stock
  }
}
```

> [!more] สรุปสั้น: ข้อความเข้า คำสั่งออก
> ส่วนแรกของข้อความคือคำสั่ง ที่เหลือคือ field ของมัน ทางที่ขาด field จะคืนข้อความ `Error` ที่บอกรูปแบบที่ถูก

## ขั้น 4: เปลี่ยน Sheet

การยืมแสดงรูปแบบของคำสั่งเขียนข้อมูลทั้งหมด script หาแถว เปลี่ยนหนึ่งช่อง แล้วเพิ่มบรรทัดลง log

```javascript
var Left = sheet.getRange(rowIdx, 5).getValue();      // Quantity, column 5
var Current = parseInt(Left) - parseInt(command[2]);  // take away the amount borrowed
sheet.getRange(rowIdx, 5).setValue(Current);          // update the Inventory
sheet2.appendRow([command[3], command[1], command[2], timestamp, "Book"]);   // log it
```

การคืนทำแบบเดียวกันแต่ใช้เครื่องหมายบวก ส่วนคำสั่งห้องตั้งช่อง Quantity เป็น `Occupied` หรือ `Unoccupied` แทน

> [!more] สรุปสั้น: อัปเดตแล้วบันทึก log
> ทุกการเปลี่ยนคือ `setValue` บน Inventory และ `appendRow` บน log Sheet จึงแสดงทั้งสถานะและประวัติเสมอ

## ขั้น 5: คำตอบ

สิ่งที่ script คืนถูกส่งกลับ Dialogflow เป็น JSON ตัวช่วย `buildReply` ห่อข้อความ LINE ให้อยู่ในรูปที่ Dialogflow เข้าใจ และบท **Rich replies** อธิบายรูปแบบนั้น

> [!more] สรุปสั้น: คืนคำตอบจากทุกทาง
> ถ้าทางหนึ่งจบโดยไม่คืนอะไร Dialogflow จะได้คำตอบว่างและผู้ใช้ไม่เห็นอะไร ดู checklist ในบทสุดท้าย

## จุดอ่อนที่ควรรู้

script ใช้งานได้ แต่มีข้อจำกัดที่คนอ่านละเอียดควรรู้

| จุดอ่อน | ทำไมสำคัญ |
|---|---|
| ตัดคำสั่งด้วยจุลภาค | ชื่อที่มีจุลภาคจะดันทุก field ที่ตามมาเลื่อน |
| `Add` ไม่มีการตรวจจริง | ชื่อ admin เป็นแค่ข้อความ ใครรู้รูปแบบก็เพิ่มของได้ |
| ไม่เช็กสต็อกติดลบ | ยืมเกินที่เหลือทำให้จำนวนต่ำกว่าศูนย์ |
| address ของ sheet อยู่ในโค้ด | อย่าใส่ใน repository สาธารณะ เพราะลิงก์ให้สิทธิ์เข้าถึงข้อมูลของเรา |

> [!more] สรุปสั้น: พอสำหรับในห้อง ไม่พอสำหรับร้านจริง
> ระบบจริงจะตรวจว่าใครกำลังขอ เช็กสต็อกก่อนหยิบ และเก็บ address ของ sheet ไว้ในค่าตั้งส่วนตัว

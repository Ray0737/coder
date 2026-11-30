---
title: การตอบกลับแบบสวยงาม: Flex Messages
summary: ส่งได้มากกว่าข้อความ: เมนู carousel ที่มีปุ่ม และการ์ด Flex ที่มีรูป
---

> [!aha] คำตอบใน LINE เป็นข้อความธรรมดา เมนูมีปุ่ม หรือการ์ดที่ออกแบบเองก็ได้ ทั้งหมดเป็นแค่ JSON ที่ script สร้าง แล้ว LINE วาดให้

## ตัวห่อ

Dialogflow ไม่รู้จักชนิดข้อความของ LINE script จึงห่อแต่ละอันใน **custom payload** ตัวช่วย `buildReply` ทำให้ทุกคำตอบ: ระบุว่าข้อความสำหรับ platform `line` ตั้งชนิดเป็น custom payload (`4`) และใส่ข้อความ LINE ไว้ใต้ `payload.line`

```javascript
function buildReply(linePayload) {
  var result = {
    "fulfillmentMessages": [{
      "platform": "line",
      "type": 4,                         // custom payload
      "payload": { "line": linePayload }
    }]
  };
  return ContentService.createTextOutput(JSON.stringify(result))
                       .setMimeType(ContentService.MimeType.JSON);
}
```

> [!more] สรุปสั้น: ตัวช่วยเดียวสำหรับทุกคำตอบ
> ไม่ว่าข้อความชนิดไหนก็ผ่าน `buildReply` เปลี่ยนแค่ข้อความ LINE อย่างเดียว

## ข้อความ

ข้อความที่ง่ายสุดคือ `text` script ใช้กับการยืนยัน error และ log คำตอบส่วนใหญ่จึงยาวสามบรรทัด

```javascript
buildReply({ "type": "text", "text": "UPDATE SUCCESS\nITEM: Arduino\nSTATUS: 83" })
```

> [!more] สรุปสั้น: text สำหรับคำตอบ
> ใช้ text เมื่อคำตอบมีไม่กี่คำ `\n` ขึ้นบรรทัดใหม่

## เมนู carousel

**carousel** คือแถวการ์ดที่ปัดดูได้ แต่ละใบมีรูป หัวเรื่อง และปุ่มได้ถึงสามปุ่ม แต่ละปุ่มเป็น action แบบ `message`: กดแล้ว**ผู้ใช้**จะส่งข้อความนั้น ปุ่มจึงส่งคำสั่งอย่าง `Equipment booking,ID,QTY,USER` ได้ แล้วผู้ใช้แก้ ID กับจำนวนก่อนส่ง

```javascript
{ "type": "template", "altText": "Inventory Management Menu",
  "template": { "type": "carousel", "columns": [
    { "thumbnailImageUrl": "https://...", "title": "Equipment", "text": "Check, Borrow, or Return gear",
      "actions": [ { "type": "message", "label": "Check Item", "text": "Check,ID" } ] }
  ] } }
```

LINE มีขีดจำกัด: carousel มีได้ถึง **10 การ์ด** การ์ดละไม่เกิน **3 ปุ่ม** และทุกการ์ดต้องมีจำนวนปุ่มเท่ากัน รูปต้องเป็น address แบบ `https`

> [!more] สรุปสั้น: ปุ่มคือทางลัด
> ปุ่มไม่ได้รันโค้ด แค่ส่งข้อความแทนเรา คำสั่งเดียวกันจึงยังผ่าน Dialogflow และ script

## การ์ด Flex

**Flex Message** คือการ์ดที่ออกแบบเอง ประกอบจาก box และแต่ละ box จัดของข้างในเป็นแถว คอลัมน์ หรือบรรทัดข้อความ คำสั่ง `Check` ตอบด้วยการ์ด: รูป (`hero`) ชื่อของตัวหนา และสต็อกด้านล่าง

```javascript
{ "type": "flex", "altText": "Item Status",
  "contents": { "type": "bubble",
    "hero": { "type": "image", "url": Pic, "size": "full", "aspectRatio": "20:13", "aspectMode": "cover" },
    "body": { "type": "box", "layout": "vertical", "contents": [
      { "type": "text", "text": Data, "weight": "bold", "size": "xl" }
    ] } } }
```

> [!more] สรุปสั้น: ออกแบบใน simulator
> LINE มี **Flex Message Simulator** บน website ของ Developers สร้างการ์ดแล้วคัดลอก JSON มา จากนั้นแทนคำตายตัวด้วยตัวแปร

## altText

ทั้ง carousel และการ์ด Flex มี `altText` คือข้อความที่ LINE แสดงในรายการแชตและการแจ้งเตือน ซึ่งวาดการ์ดไม่ได้ ข้อความสั้นชัดอย่าง "Item Status" ก็พอ ถ้าไม่มี ข้อความจะไม่ถูกรับ

> [!more] สรุปสั้น: ใส่ altText เสมอ
> ถ้าไม่มี `altText` LINE จะปฏิเสธข้อความ และผู้ใช้ไม่เห็นอะไร

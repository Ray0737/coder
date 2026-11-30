---
title: LINE OA และ Messaging API
summary: ทีละขั้น: สร้าง LINE Official Account เปิด Messaging API และเชื่อมกับ Dialogflow
---

> [!aha] LINE มีประตูสองบานเข้าสู่ bot ตัวเดียว **Official Account** คือด้านหน้า: ชื่อและห้องแชตที่คนเพิ่มเป็นเพื่อน **Messaging API channel** คือด้านหลัง: key และ web address ที่ให้โปรแกรมส่งและรับข้อความ

## สองครึ่ง

เราจะใช้ website ของ LINE สองแห่ง แต่ละแห่งทำงานต่างกัน

| Website | ทำอะไรที่นั่น |
|---|---|
| LINE Official Account Manager | สร้างบัญชี ตั้ง profile และปิดการตอบอัตโนมัติในตัว |
| LINE Developers Console | เอา key ตั้ง webhook address และทดสอบ |

ตอนนี้ LINE ให้**สร้าง Official Account ก่อน** แล้วจึงเปิด Messaging API ให้บัญชีนั้น การสร้าง Messaging API channel ตรงจาก Developers Console ไม่มีให้แล้ว จึงต้องทำตามลำดับด้านล่าง

> [!more] สรุปสั้น: บัญชีก่อน channel ทีหลัง
> สร้าง Official Account เปิด Messaging API ให้ แล้ว channel พร้อม key จะโผล่ใน Developers Console

## ขั้น 1: สร้าง Official Account

1. login เข้า LINE Official Account Manager ด้วยบัญชี LINE แล้วเลือกสร้างบัญชีใหม่
2. กรอกชื่อบัญชี ประเภทธุรกิจ และคำอธิบายสั้น ๆ
3. สมัครให้จบ บัญชีจะปรากฏในรายการและเปิดหน้าของมันได้

ชื่อคือสิ่งที่ผู้ใช้เห็นในแชต เลือกชื่อที่เพื่อนในห้องจำได้ เช่น `Lab Inventory Bot`

> [!more] สรุปสั้น: login LINE ปกติ
> เรา login ด้วยบัญชี LINE ของตัวเอง แผนฟรีไม่เสียเงิน ซึ่งพอสำหรับใช้ในวิชา

## ขั้น 2: เปิด Messaging API

1. ใน Official Account Manager เปิด **Settings** ของบัญชี
2. เปิด **Messaging API** แล้วกด **Enable Messaging API**
3. เลือก **provider** ซึ่งเป็นแค่ชื่อของเราหรือกลุ่ม หรือสร้างใหม่ แล้วยืนยัน

**provider** ใช้จัดกลุ่ม channel ของเรา เลือกชื่อของห้องหรือทีม ถ้าเป็น project ร่วมกันอย่าใช้ชื่อส่วนตัว

> [!more] สรุปสั้น: ขั้นนี้สร้าง channel
> หลังขั้นนี้ Developers Console จะมี Messaging API channel ชื่อเดียวกับบัญชีของเรา

## ขั้น 3: คัดลอกสามค่า

เปิด **LINE Developers Console** เลือก provider แล้วเลือก channel

| ค่า | หาได้ที่ไหน |
|---|---|
| Channel ID | tab **Basic settings** |
| Channel secret | tab **Basic settings** |
| Channel access token | tab **Messaging API** ด้านล่าง กด **Issue** |

Dialogflow ต้องการสามค่านี้ มันคือ**ความลับ**: ใครมี access token ก็ส่งข้อความในนาม bot ของเราได้ อย่าวางบน website ใน screenshot หรือในไฟล์บน GitHub

> [!warn] เก็บ channel secret และ access token ไว้เป็นความลับ ถ้าหลุด ให้กด **Reissue** ข้าง ๆ แล้วอัปเดตใน Dialogflow

> [!more] สรุปสั้น: สามค่าสำหรับ Dialogflow
> Channel ID, channel secret และ channel access token คัดลอกใส่ Dialogflow ในขั้นถัดไปโดยตรง ไม่ใส่ที่อื่น

## ขั้น 4: เชื่อม LINE กับ Dialogflow

1. ใน Dialogflow กด **Integrations** ที่เมนูซ้าย
2. หา **LINE** แล้วกด
3. วาง Channel ID, Channel secret และ Channel access token ในสามช่อง
4. กด **Start** Dialogflow จะแสดง **Webhook URL** สำหรับ LINE ให้คัดลอก
5. กลับไป Developers Console ที่ tab **Messaging API** วาง address นั้นใน **Webhook URL** แล้วกด **Update**
6. กด **Verify** ข้อความสำเร็จสีเขียวแปลว่า LINE ติดต่อ Dialogflow ได้
7. เปิด **Use webhook**

address ของ Dialogflow สำหรับ LINE ไม่ใช่ address ของ Apps Script LINE คุยกับ Dialogflow และ Dialogflow คุยกับ script ของเรา แต่ละช่วงใช้ URL ของตัวเอง

> [!more] สรุปสั้น: สอง address สองหน้าที่
> webhook URL ของ LINE คืออันที่ Dialogflow ให้มา ส่วน address ของ script ใส่ในหน้า **Fulfillment** ของ Dialogflow

## ขั้น 5: ปิดการตอบอัตโนมัติ

Official Account ใหม่ตอบเองด้วยข้อความทักทายและ auto-reply ถ้าเปิดค้างไว้ ผู้ใช้จะได้ข้อความพวกนั้น**พร้อมกับ**คำตอบของ bot เรา

1. ใน Official Account Manager เปิด **Settings** แล้ว **Response settings**
2. ปิด **Greeting message** และ **Auto-response messages**
3. เช็กว่า **Webhooks** เปิดอยู่

> [!more] สรุปสั้น: สาเหตุปกติของการตอบซ้อน
> ถ้า bot ตอบสองครั้ง หรือตอบข้อความที่เราไม่เคยเขียน แปลว่า auto-response ยังเปิดอยู่

## ขั้น 6: เพิ่ม bot แล้วลอง

ที่ tab **Messaging API** มี **QR code** สแกนด้วยแอป LINE เพื่อเพิ่มเป็นเพื่อน แล้วส่ง `Start` เมนู carousel ควรมาถึง QR code คือกุญแจเข้าแชตของ bot จึงแชร์เฉพาะคนที่ควรใช้

> [!more] สรุปสั้น: เมื่อมันทำงาน
> ได้คำตอบจาก `Start` คือพิสูจน์ทั้งเส้นทาง: LINE, Dialogflow, script และกลับมา ถ้าไม่มีอะไรมา บท **End to end** มี checklist ให้

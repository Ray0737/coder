---
title: intent ใน Dialogflow
summary: ทีละขั้น: สร้าง Dialogflow agent เขียน intent เปิด webhook และทดสอบ
---

> [!aha] Dialogflow คือชุมสายของ bot รับข้อความ ตัดสินว่าเป็น intent ไหน แล้วตอบเองหรือเรียก webhook ของเราให้ตอบ ตั้งค่าทั้งหมดใน web console โดยไม่ต้องเขียนโค้ด

## ก่อนเริ่ม

วิชานี้ใช้ **Dialogflow ES** (Essentials) รุ่นที่ง่ายกว่า ที่ `dialogflow.cloud.google.com` ต้องมีบัญชี Google Dialogflow ES แยกจาก Dialogflow CX ซึ่ง console ต่างกัน ให้เช็กว่าอยู่ที่ ES

| ต้องมี | ใช้ทำอะไร |
|---|---|
| บัญชี Google | login เข้า Dialogflow และ Cloud project |
| URL ของ Apps Script Web App | webhook (สร้างในบท Webhook) |
| ข้อมูล LINE channel | การเชื่อม LINE (สร้างในบท LINE) |

> [!more] สรุปสั้น: ES ไม่ใช่ CX
> เปิด console แล้วดูชื่อ agent ซ้ายบนที่มีไอคอนเฟือง ถ้าเห็น "flows" กับ "pages" แปลว่าเป็น CX ซึ่งวิชานี้ไม่ได้ใช้

## ขั้น 1: สร้าง agent

**agent** คือ chatbot ทั้งตัวใน Dialogflow มี intent และค่าตั้งของตัวเอง

1. ไปที่ Dialogflow ES console แล้ว login
2. กด **Create agent** ที่เมนูซ้าย
3. ตั้งชื่อ เช่น `inventory-bot` เลือกภาษา (English) และ time zone
4. เลือก **Create a new Google project** หรือใช้อันที่มีอยู่
5. กด **Create**

> [!more] สรุปสั้น: bot ละหนึ่ง agent
> agent เก็บทุกอย่าง ค่าตั้งอยู่หลังไอคอนเฟืองข้างชื่อ และตรงนั้นแสดง Google project ด้วย

## ขั้น 2: เขียน intent

intent คือสิ่งหนึ่งที่ผู้ใช้พูดได้ จะดูว่ามันทำงานยังไง ให้ทำอันเล็ก ๆ ก่อน

1. กด **Intents** ที่เมนูซ้าย แล้ว **Create intent**
2. ตั้งชื่อ เช่น `greet`
3. ใต้ **Training phrases** กด **Add training phrases** แล้วพิมพ์ตัวอย่างสองสามอัน เช่น `hello`, `hi` และ `good morning`
4. ใต้ **Responses** กด **Add responses** แล้วพิมพ์คำตอบ เช่น `Hello! Send Start to open the menu.`
5. กด **Save** Dialogflow จะ train agent ไม่กี่วินาที

> [!more] สรุปสั้น: ประโยคเข้า คำตอบออก
> training phrase คือสิ่งที่ผู้ใช้อาจพูด และ response คือสิ่งที่ bot ตอบ ห้าถึงสิบประโยคต่อ intent เป็นจุดเริ่มที่ดี

## ขั้น 3: ส่งคำสั่งไปที่ webhook

คำสั่งของเราอย่าง `Check,P001` ให้ script จัดการ Dialogflow จึงต้องส่งต่อ วิธีง่ายสุดคือใช้ **Default Fallback Intent** ซึ่งรับทุกข้อความที่ไม่ตรง intent อื่น

1. ใน **Intents** กด **Default Fallback Intent**
2. เลื่อนลงไปที่ **Fulfillment**
3. เปิด **Enable webhook call for this intent**
4. กด **Save**

ถ้าคำสั่งถูก intent อื่นดักก่อน เช่น **Default Welcome Intent** ดัก `Start` ให้เปิด intent นั้นแล้วเปิดสวิตช์ webhook ตัวเดียวกัน

```text
User sends:       Check,P001
Matches:          nothing   ->   Default Fallback Intent
Fulfillment:      webhook call is ON   ->   sent to Apps Script
```

> [!more] สรุปสั้น: intent ละหนึ่งสวิตช์
> ทุก intent ที่ต้องไปถึง script ต้องเปิด **Enable webhook call for this intent** ถ้า bot ตอบด้วยคำตอบของ Dialogflow ไม่ใช่ของเรา แปลว่าสวิตช์นี้ปิดอยู่

## ขั้น 4: เชื่อม webhook

1. กด **Fulfillment** ที่เมนูซ้าย
2. เปลี่ยน **Webhook** เป็น **Enabled**
3. วาง **Web App URL** จาก Apps Script ในช่อง **URL** ต้องขึ้นต้นด้วย `https://`
4. กด **Save** ด้านล่าง

ตอนนี้ Dialogflow จะส่ง **POST request** พร้อม JSON ไปที่ address นั้นทุกครั้งที่จับคู่ intent ที่เปิดสวิตช์ webhook script ต้องตอบภายใน **5 วินาที** ไม่งั้น Dialogflow จะเลิกรอ

```json
{
  "queryResult": { "queryText": "Check,P001", "intent": { "displayName": "Default Fallback Intent" } },
  "originalDetectIntentRequest": { "payload": { "data": { "message": { "text": "Check,P001" } } } }
}
```

> [!more] สรุปสั้น: script ได้รับอะไร
> script อ่านข้อความดิบจาก `originalDetectIntentRequest.payload.data.message.text` คือสิ่งที่ผู้ใช้ LINE พิมพ์ ไม่ได้ใช้ชื่อ intent เลย

## ขั้น 5: ทดสอบ

ที่แผงขวา **Try it now** พิมพ์ข้อความแล้วกด Enter Dialogflow แสดงคำตอบ intent ที่จับได้ และใน **Diagnostic info** ใต้คำตอบมี request เต็มกับ response จาก webhook ของเรา สังเกตว่า **Try it now** ไม่ได้มาจาก LINE `originalDetectIntentRequest.payload.data` จึงว่าง และ script ที่อ่านค่านี้จะล้มเหลวในแผงนี้ ให้ทดสอบของจริงจากแอป LINE หลังเชื่อม LINE แล้ว

> [!more] สรุปสั้น: พังแล้วดูตรงไหน
> **Diagnostic info** แสดงคำตอบหรือ error ของ webhook ใน Apps Script หน้า **Executions** แสดงการเรียกครั้งเดียวกันจากอีกฝั่ง

บทถัดไปคือ **LINE OA and Messaging API** ซึ่งเปิดฝั่ง LINE และเชื่อมสองฝั่งเข้าหากัน

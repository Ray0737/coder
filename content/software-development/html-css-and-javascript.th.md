---
title: HTML, CSS และ JavaScript
summary: สามภาษาที่ทุก browser เข้าใจ พร้อมหน้าเว็บเล็กๆ ที่ใช้ครบทั้งสาม
---

> [!aha] HTML คือโครงกระดูก CSS คือเสื้อผ้า JavaScript คือกล้ามเนื้อ

## เว็บจิ๋วหนึ่งเว็บ

```
my-site/
├── index.html      what is on the page
├── style.css       how it looks
└── app.js          what it does
```

`index.html`

```
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Counter</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Counter</h1>
  <button id="add">Clicked 0 times</button>
  <script src="app.js"></script>
</body>
</html>
```

`style.css`

```
body { font-family: sans-serif; text-align: center; }
button { padding: 12px 24px; border-radius: 8px; }
```

`app.js`

```js
const button = document.querySelector('#add');
let count = 0;
button.addEventListener('click', () => {
  count += 1;
  button.textContent = `Clicked ${count} times`;
});
```

เปิด `index.html` ใน browser ได้เลย ไม่ต้องติดตั้งหรือ build

## แต่ละภาษาควรเรียนอะไร

| ภาษา | เรียนก่อน |
|---|---|
| HTML | หัวข้อ link รูป form และใช้ tag ให้ตรงงาน |
| CSS | Box model, Flexbox, Grid, media query สำหรับโทรศัพท์ |
| JavaScript | ตัวแปร function array object event และ `fetch` |

เปิด [MDN Web Docs](https://developer.mozilla.org/) ไว้เป็นเอกสารอ้างอิง

> [!tip] ใช้ element จริง: `<button>` สำหรับการกระทำ `<a>` สำหรับ link ใส่ `alt` ให้รูป และ `<label>` ให้ทุก input คนที่ใช้ keyboard หรือ screen reader จะใช้ได้ทันที

> [!warn] อย่าใส่ข้อความที่ผู้ใช้พิมพ์ลง `innerHTML` อาจมีคนพิมพ์ code ที่ไปรันใน browser ของคนอื่น ให้ใช้ `textContent`

## ลองทำ

1. เพิ่มปุ่ม reset
2. ทำให้ปุ่มใหญ่ขึ้นบนจอแคบด้วย media query
3. เพิ่มช่องพิมพ์ แล้วแสดงคำทักทายพร้อมชื่อ โดยใช้ `textContent`

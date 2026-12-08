---
title: เลือก tech stack
summary: TypeScript, TSX, React, Next.js, Node.js และตัวอื่นๆ มีไว้ทำอะไร และจะเลือกอย่างไรไม่ให้หลง
---

> [!aha] เลือก stack ที่เล็กที่สุดที่ทำงานได้ เพิ่มเครื่องมือเมื่อเจอปัญหาที่มันแก้ได้จริง

**tech stack** คือชุดเครื่องมือที่ใช้สร้างโปรเจกต์

## คำที่มักสับสน

| ชื่อ | คืออะไร |
|---|---|
| JavaScript (`.js`) | ภาษาที่ browser รัน |
| TypeScript (`.ts`) | JavaScript ที่มี type จับข้อผิดพลาดก่อนรัน |
| JSX, TSX (`.jsx`, `.tsx`) | markup คล้าย HTML ที่เขียนใน JavaScript หรือ TypeScript |
| React | library สำหรับสร้างหน้าจากชิ้นส่วนใช้ซ้ำได้ เรียกว่า component |
| Vue, Svelte, Angular | ตัวเลือกอื่นสำหรับงานเดียวกับ React |
| Next.js, Nuxt, SvelteKit | framework ครอบ React, Vue, Svelte: routing, code ฝั่ง server, การ build |
| Node.js | รัน JavaScript นอก browser |
| npm | ติดตั้ง package ของ JavaScript |
| Vite | เปิด dev server ในเครื่องและ build ไฟล์ |
| Tailwind CSS | จัดสไตล์ด้วยชื่อ class เล็กๆ สำเร็จรูป |

component แบบ TSX หน้าตาแบบนี้:

```
function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>;
}
```

browser รัน TSX ตรงๆ ไม่ได้ build tool จะแปลงเป็น JavaScript

## HTML หรือ TypeScript?

ไม่ได้เลือกอันหนึ่ง**แทน**อีกอัน เพราะทำหน้าที่ต่างกัน

| | HTML | CSS | JavaScript | TypeScript |
|---|---|---|---|---|
| ชนิด | ภาษา markup | ภาษาจัดสไตล์ | ภาษาโปรแกรม | ภาษาโปรแกรม |
| หน้าที่ | มีอะไรบนหน้า | หน้าตาอย่างไร | ทำอะไรได้ | เหมือน JavaScript แต่ตรวจ type |
| มี `if` และ loop | ไม่ | ไม่ | มี | มี |
| browser รันตรงๆ | ได้ | ได้ | ได้ | **ไม่ได้** ต้องแปลงเป็น JavaScript ก่อน |
| ไฟล์ | `.html` | `.css` | `.js` | `.ts`, `.tsx` |

ทุกหน้าเว็บสุดท้ายเป็น HTML ใน browser แม้จะเขียนด้วย TSX ตัวเลือกจริงๆ มีสองข้อนี้

## ตัวเลือกที่ 1: JavaScript หรือ TypeScript

```js
// JavaScript: runs, gives the wrong answer
const add = (a, b) => a + b;
add('5', 10);            // '510'
```

```
// TypeScript: the mistake is shown before you run it
const add = (a: number, b: number) => a + b;
add('5', 10);            // error: '5' is a string, not a number
```

| | JavaScript | TypeScript |
|---|---|---|
| การตั้งค่า | ไม่ต้อง | ต้องมี compiler หรือ build tool |
| เจอข้อผิดพลาด | มักตอนรัน | หลายอย่างเจอตั้งแต่ตอนพิมพ์ |
| ตัวช่วยใน editor | ดี | ดีกว่า |
| เลือกเมื่อ | ตอนเรียน script เล็ก | app ใหญ่ ทำเป็นทีม โปรเจกต์ระยะยาว |

TypeScript ตรวจ code ของคุณ ไม่ได้ตรวจข้อมูลที่เข้ามาตอนรัน ข้อมูลจากผู้ใช้และ API ยังต้องตรวจเอง

## ตัวเลือกที่ 2: HTML เปล่าๆ หรือ TSX

| | HTML กับ JavaScript เล็กน้อย | TSX กับ React |
|---|---|---|
| สิ่งที่เขียน | ตัวหน้าเว็บเอง | function ที่สร้างหน้าเว็บ |
| การอัปเดตหน้าจอ | แก้ element เอง | แก้ข้อมูล แล้ว React วาดใหม่ |
| ส่วนที่ซ้ำ | คัดลอก หรือสร้างด้วย JavaScript | component เดียวใช้ได้หลายครั้ง |
| ต้อง build | ไม่ | ใช่ |
| เลือกเมื่อ | เน้นอ่าน: portfolio, โน้ต, landing page | เน้นโต้ตอบ: dashboard, ตะกร้าสินค้า, แชต |

## ควรเรียนอะไรก่อน

1. HTML และ CSS: ทำหน้าที่ดูดีบนโทรศัพท์
2. JavaScript: ทำให้ตอบสนอง
3. TypeScript: เมื่อข้อผิดพลาดเรื่อง type เริ่มกินเวลา
4. React กับ TSX: เมื่อการอัปเดตหน้าจอด้วยมือเริ่มยุ่ง

ข้ามไปข้อ 4 เลยก็ได้ แต่ถ้าไม่ผ่านข้อ 1 และ 2 จะอ่าน error ยากกว่ามาก

## ตัวเลือกฝั่ง front end

| ตัวเลือก | เหมาะเมื่อ | ราคาที่ต้องจ่าย |
|---|---|---|
| HTML, CSS, JS เปล่าๆ | เว็บเล็กหรือเน้นข้อความ และตอนเรียน | โตแล้วต้องเขียนซ้ำ |
| React, Vue หรือ Svelte กับ Vite | มีส่วนโต้ตอบเยอะ | ต้อง build และมีแนวคิดเพิ่ม |
| Next.js, Nuxt, SvelteKit | app หลายหน้า มี code ฝั่ง server และอยากให้ค้นเจอ | ต้องเรียนมากที่สุด |

## ตัวเลือกฝั่ง back end

| ภาษา | framework ยอดนิยม | เลือกเมื่อ |
|---|---|---|
| JavaScript, TypeScript | Express, Fastify, NestJS | อยากใช้ภาษาเดียวทั้งสองฝั่ง |
| Python | Flask, FastAPI, Django | รู้ Python หรือใช้ library AI |
| Go | Standard library, Gin | อยากได้ service เล็กและเร็ว |
| Java, C# | Spring Boot, ASP.NET | ระบบบริษัทขนาดใหญ่ |
| PHP | Laravel | มีเว็บเดิมใช้อยู่มาก |

## จุดเริ่มต้น

| โปรเจกต์ | stack ที่สมเหตุสมผล |
|---|---|
| Portfolio | HTML และ CSS บน static host |
| Dashboard โต้ตอบได้ | React, TypeScript, Vite |
| app งานห้องที่มีบัญชีผู้ใช้ | Next.js กับ database แบบ hosted เช่น Supabase หรือ Firebase |
| API สำหรับ model AI ของคุณ | FastAPI |

เป็นแค่จุดเริ่มต้น ไม่ใช่กฎ

## คำถามที่ควรถาม

1. ต้องทำอะไรได้บ้าง เขียนรายการ feature ก่อน
2. คุณหรือทีมรู้อะไรอยู่แล้ว
3. เอกสารดีไหม และยังมีคนดูแลอยู่ไหม
4. จะรันที่ไหน และเสียค่าใช้จ่ายเท่าไร
5. ทำได้โดยไม่เพิ่มเครื่องมืออีกตัวไหม

## ลองทำ

1. เลือกไอเดียโปรเจกต์ แล้วเขียน stack ในหนึ่งบรรทัด
2. บอกว่าเครื่องมือแต่ละตัว ถ้าไม่มีแล้วอะไรจะทำไม่ได้

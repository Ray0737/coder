---
title: HDMI SSH และ VS Code
summary: ทำงานบน Pi ได้สามทาง: จอที่ต่อกับ port HDMI (High-Definition Multimedia Interface) command line ผ่าน SSH (Secure Shell) หรือ VS Code ผ่านเครือข่าย
---

> [!aha] ไม่จำเป็นต้องนั่งหน้า Pi เสียบจอ หรือ login ผ่านเครือข่ายด้วย **SSH** แล้วใช้ VS Code บน laptop ของตัวเองแก้ไฟล์บน Pi ได้ ติดอย่างเดียวคือเรื่องหน้าต่าง: โปรแกรมที่เปิดภาพต้องมีจอให้เปิด

## สามทางเข้า

| ทาง | ต้องมี | เหมาะกับ |
|---|---|---|
| HDMI (High-Definition Multimedia Interface) | จอ keyboard และ mouse ต่อกับ Pi | ตั้งค่าครั้งแรก และดูหน้าต่าง camera ได้โดยไม่ต้องทำอะไรเพิ่ม |
| SSH (Secure Shell) | Pi อยู่ในเครือข่าย และมี terminal บนคอมพิวเตอร์ | รันคำสั่งจากที่ไหนก็ได้ |
| VS Code Remote | SSH ใช้ได้ และมี VS Code บนคอมพิวเตอร์ | แก้ไฟล์บน Pi ใน editor ที่สบายตา |

### HDMI (High-Definition Multimedia Interface)

ต่อจอเข้า port **micro-HDMI** ด้วยสาย micro-HDMI to HDMI พร้อม keyboard และ mouse เป็นก้าวแรกที่ง่ายที่สุด และเป็นทางเดียวที่หน้าต่าง camera ใช้ได้ทันที

> [!warn] port video ของ Pi 4 เป็นขนาดเล็ก **micro-HDMI** หัว HDMI ธรรมดาเสียบไม่เข้า ต้องมี **สาย micro-HDMI to HDMI** หรือ **adapter** ที่แปลง port micro-HDMI ของ Pi เป็นช่อง HDMI ขนาดเต็มเพื่อใช้สายปกติของจอ ตรวจว่ามีก่อนวันตั้งค่า เพราะมีแค่จออย่างเดียวไม่พอ

### SSH (Secure Shell)

SSH เปิด command line บน Pi จากคอมพิวเตอร์อีกเครื่อง จะถามรหัสผ่านที่ตั้งไว้ตอน flash การ์ด แล้วทุกอย่างที่พิมพ์จะรันบน Pi ไม่ใช่บน laptop ตอนพิมพ์รหัสผ่าน **จะไม่มีอะไรขึ้นบนจอ** แม้แต่จุด เป็นเรื่องปกติ พิมพ์แล้วกด Enter เลย ครั้งแรกที่เชื่อมต่อ SSH จะถามว่าจะเชื่อถือ Pi ไหม ให้พิมพ์ `yes` ถ้าเห็น `Permission denied` แปลว่า username หรือรหัสผ่านผิด และจำไว้ว่า username คือของ Pi ที่ตั้งตอน flash การ์ด ไม่ใช่ของ laptop

```bash
ssh <pi-username>@<pi-ip-or-hostname>.local
```

> [!compare] เหมือนโทรศัพท์หา Pi คุณได้ยินและพูดผ่าน command line เท่านั้น มองไม่เห็นจอของ Pi แต่สั่งให้ทำทุกอย่างที่คนหน้า keyboard ทำได้

### เมื่อ SSH ต่อไม่ติด หรือหลุด

SSH เดินทางผ่านเครือข่าย ปัญหา SSH ส่วนใหญ่จึงเป็นปัญหาเครือข่าย

- **เครือข่ายเดียวกัน:** คอมพิวเตอร์กับ Pi ต้องอยู่ **เครือข่ายเดียวกัน** เช่น Wi-Fi เดียวกันหรือ router เดียวกัน ถ้าเครื่องหนึ่งอยู่ Wi-Fi โรงเรียน อีกเครื่องอยู่ hotspot โทรศัพท์ จะหากันไม่เจอ
- **IP address เปลี่ยนได้:** router เป็นคนแจก address ของ Pi และหลัง restart อาจแจกเลขใหม่ ตรวจบน Pi ด้วย `ifconfig` (หรือ `hostname -I`) และตรวจ address ของคอมพิวเตอร์ตัวเองด้วย `ipconfig` บน Windows หรือ `ifconfig` บน Mac และ Linux เลขสามชุดแรกของทั้งสองควรตรงกัน เช่น `192.168.1.x` ใช้ชื่อ `<hostname>.local` แทนตัวเลขจะไม่ต้องตามหา address ที่เปลี่ยน
- **เครือข่ายคนแน่นอาจทำให้หลุด:** เมื่อมีคนใช้เครือข่ายเดียวกันเยอะ เช่นทั้งห้องเรียน การเชื่อมต่ออาจช้าลงหรือตัด อาจหลุดกลางคัน ให้ต่อใหม่ หรือย้ายไปเครือข่ายที่เงียบกว่าหรือใช้สาย

> [!warn] ถ้าเมื่อวาน SSH ใช้ได้ แต่วันนี้ขึ้น "connection timed out" หรือ "no route to host" ให้ตรวจเครือข่ายก่อน สาเหตุปกติคืออยู่คนละเครือข่ายหรือได้ IP address ใหม่ ไม่ใช่ Pi เสีย

### VS Code Remote

เมื่อใช้ extension **Remote - SSH** VS Code บน laptop จะเชื่อมกับ Pi และแก้ไฟล์ที่อยู่บน Pi editor ดูและใช้เหมือนในเครื่อง แต่ไฟล์ terminal และ code ที่รันอยู่บน Pi ทั้งหมด

> [!more] สรุปสั้น: เมื่อ VS Code เพิ่ม Pi ไม่ได้
> บางคอมพิวเตอร์ VS Code ไม่ยอมให้เพิ่ม Pi จากกล่อง "Add New SSH Host" ให้เขียน host ลงไฟล์ config ของ SSH เอง กด Ctrl+Shift+P รัน **Remote-SSH: Open SSH Configuration File** แล้วเลือกไฟล์ config ของตัวเอง (มักเป็น `.ssh/config` ใน folder ผู้ใช้) จากนั้นเพิ่มรายการแบบนี้ โดย `User` คือ username ของ **Pi** ไม่ใช่ของ laptop:
>
> ```text
> Host pi
>     HostName <pi-ip-or-hostname>.local
>     User <pi-username>
> ```
>
> บันทึก รัน **Remote-SSH: Connect to Host** แล้วเลือก `pi`

## ข้อติด: หน้าต่างต้องมีจอ

โปรแกรมที่เปิดภาพด้วย `cv.imshow()` ต้องมีจอให้วาด และผ่าน SSH จะไม่มี ถ้าไม่แก้จะเจอ error ด้านล่าง ตามด้วย `Aborted (core dumped)` บรรทัด Aborted คือปัญหาเดียวกัน ไม่ใช่ปัญหาที่สอง: Qt หาจอไม่เจอ ทั้ง process จึงหยุด Pi ยังมี virtual desktop ทำงานเป็นจอ `:0` แม้ไม่มีจอจริง และมีสองทางที่จะดู

```text
qt.qpa.xcb: could not connect to display
```

| ทางเลือก | ทำอย่างไร |
|---|---|
| **Raspberry Pi Connect** | sign in ที่ connect.raspberrypi.com เลือก Pi แล้วคลิก "Screen sharing" จากนั้นรัน script โดยใส่ `DISPLAY=:0` ไว้ข้างหน้า |
| **VNC** | `wayvnc` ติดตั้งไว้แล้ว Pi เครื่องนี้ใช้ desktop `labwc` บน Wayland `wayvnc` จึงเป็น VNC ที่ถูกตัว ไม่ใช่ X11 server ของ RealVNC |

```bash
DISPLAY=:0 python3 hand_servo.py
```

> [!more] สรุปสั้น: DISPLAY=:0 ทำอะไร และการรันแบบ headless
> `DISPLAY=:0` บอกโปรแกรมว่าให้ใช้จอไหน ส่วนหน้าต่าง screen share หรือ VNC คือทางที่คุณได้เห็นจริง ถ้าไม่ต้องดูหน้าต่าง ให้ลบ `cv.imshow` และ `cv.waitKey` แล้วรันแบบ headless แทน

## ลองทำดู

1. การเสียบ HDMI ต่างจากการใช้ SSH อย่างไร
2. script รันได้ใน terminal บน desktop ของ Pi แต่พังผ่าน SSH ด้วย error ของ Qt ขาดอะไร
3. คำสั่งไหนทำให้หน้าต่างของ Pi แสดงได้ตอน login ผ่าน SSH และต้องเปิดอะไรไว้ด้วย

## สรุปท้ายบท

| เครื่องมือ | ภาพในชีวิตจริง | ทำอะไร |
|---|---|---|
| micro-HDMI (High-Definition Multimedia Interface) | หน้าต่างตรงสู่จอของ Pi | แสดง desktop ของ Pi เอง |
| SSH (Secure Shell) | โทรศัพท์หา Pi | command line ระยะไกล |
| VS Code Remote | editor อยู่บนโต๊ะเรา ไฟล์อยู่ที่ Pi | แก้ไฟล์บน Pi จาก laptop |
| `DISPLAY=:0` | บอกโปรแกรมว่าใช้จอไหน | ส่งหน้าต่างไป virtual desktop ของ Pi |
| Pi Connect / `wayvnc` | ทีวีที่ฉาย desktop ของ Pi | ดูหน้าต่างได้ตอนไม่มีจอ |

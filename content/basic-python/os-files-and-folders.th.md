---
title: os: ไฟล์และโฟลเดอร์
summary: ให้ Python เดินไปตาม folder สร้าง path ของไฟล์อย่างปลอดภัย และ list ไฟล์ใน dataset
---

> [!aha] project AI ส่วนใหญ่คือไฟล์: รูปเป็นพันใน folder, CSV ผลลัพธ์, model ที่ save ไว้ module `os` ให้ Python ทำแบบที่เราทำใน File Explorer: มองรอบ ๆ เปิด folder สร้างใหม่ และหาไฟล์

## ตอนนี้อยู่ที่ไหน

ตอน script รัน มันมี **current working directory** คือ folder ที่มันถือว่าเป็น "ที่นี่" path แบบ relative ทุกอันเริ่มจากตรงนั้น `.` คือ "folder นี้" และ `..` คือ "folder ชั้นบน" path อย่าง `data/cat.png` เป็นแบบ **relative** เพราะขึ้นกับว่าเราอยู่ไหน ส่วน `C:\Users\me\data\cat.png` เป็นแบบ **absolute** เพราะใช้ได้จากทุกที่

```python
import os

print(os.getcwd())          # the folder the script is running from
print(os.listdir("."))      # the names inside it, as a list of text
```

> [!warn] error ที่มือใหม่เจอบ่อยสุดคือ `FileNotFoundError: [Errno 2] No such file or directory` ไฟล์มักไม่ได้ผิดอะไร แต่ script รันจาก **folder อื่น** จากที่เราคิด พิมพ์ `os.getcwd()` แล้วดู

> [!more] สรุปสั้น: working directory
> script รันจาก folder ปัจจุบัน และ path แบบ relative เริ่มจากตรงนั้น `.` คือ folder นี้ และ `..` คือชั้นบน

## สร้าง path: os.path

อย่าต่อ path ด้วย `+` กับเครื่องหมาย slash เอง Windows ใช้ `\` ส่วน Linux และ Raspberry Pi ใช้ `/` และ `os.path.join` เลือกให้ถูกตามเครื่อง `os.path.join` ต่อส่วนต่าง ๆ ด้วยตัวคั่นที่ถูกของเครื่องนั้น โค้ดเดียวกันจึงใช้ได้ทั้ง Windows และ Pi

```python
import os

path = os.path.join("data", "images", "cat01.png")
print(path)                       # data/images/cat01.png  (data\images\cat01.png on Windows)
```

> [!more] สรุปสั้น: os.path.join
> `os.path.join("data", "cat.png")` ต่อส่วนต่าง ๆ ด้วยตัวคั่นที่เหมาะกับเครื่อง: backslash บน Windows และ slash บน Linux กับ Raspberry Pi การเขียน `"data" + "/" + "cat.png"` เองจะพังเมื่อย้ายโปรแกรมไประบบอื่น ใช้ `join` ทุกครั้งที่สร้าง path

## แยกส่วน path

เครื่องมืออื่นของ `os.path` ใช้แยก path หรือถามเกี่ยวกับมัน ลองพิมพ์ path ดู

```widget
pathviz
```

> [!more] สรุปสั้น: แยกส่วน path
> `os.path.basename` ให้ชื่อไฟล์ และ `os.path.dirname` ให้ folder

## คำถามของ os.path

นี่คือคำสั่งที่แผนภาพใช้ แต่ละตัวตอบคำถามเดียวเกี่ยวกับ path

| คำสั่ง | ตอบว่า |
|---|---|
| `os.path.exists(p)` | มีอะไรอยู่ที่ path นี้ไหม |
| `os.path.isfile(p)` / `isdir(p)` | เป็นไฟล์ / เป็น folder ไหม |
| `os.path.basename(p)` | ส่วนท้ายสุด คือชื่อไฟล์ |
| `os.path.dirname(p)` | ทุกอย่างก่อนหน้านั้น คือ folder |
| `os.path.splitext(p)` | path กับนามสกุล แยกเป็นสองส่วน |
| `os.path.getsize(p)` | ขนาดเป็น byte |

> [!compare] นึกถึงที่อยู่ไปรษณีย์ path แบบ **absolute** คือที่อยู่เต็มพร้อมประเทศและถนน แบบ **relative** คือ "ถัดจากตรงนี้ไปสองบ้าน" ซึ่งใช้ได้เมื่อเรายืนถูกที่ ส่วน `join` เขียนที่อยู่ด้วยตัวคั่นที่ถูกของแต่ละประเทศ

> [!more] สรุปสั้น: คำถามของ os.path
> `exists`, `isfile` และ `isdir` ตอบคำถามใช่หรือไม่ใช่คนละข้อเกี่ยวกับ path

## สร้าง เปลี่ยนชื่อ และลบ

คำสั่งเหล่านี้สร้าง เปลี่ยนชื่อ และลบของจริงบน disk จึงต้องรันอย่างระวัง `makedirs` สร้าง folder ทั้งสาย และ `exist_ok=True` ทำให้ไม่บ่นถ้ามีอยู่แล้ว `rename` เปลี่ยนชื่อ (และย้ายไฟล์ได้) `remove` ลบหนึ่งไฟล์ และ `rmdir` ลบ folder เฉพาะเมื่อว่าง

```python
import os

os.makedirs("results/plots", exist_ok=True)   # makes both folders, no error if they exist
os.rename("old.txt", "new.txt")               # also moves a file
os.remove("temp.txt")                         # deletes a file
os.rmdir("empty_folder")                      # deletes an EMPTY folder
```

> [!warn] `os.remove` ลบ**ถาวร** ไม่มีถังรีไซเคิลและย้อนกลับไม่ได้ พิมพ์ path ออกมาเช็กก่อนว่าใช่อันที่ตั้งใจ ก่อนลบอะไรก็ตาม โดยเฉพาะใน loop

> [!warn] **อันตราย: อย่าสั่งลบที่ชี้ไป folder ของระบบ** บน Windows folder `C:\Windows\System32` เก็บไฟล์ที่ Windows ต้องใช้ตอนเปิดเครื่อง บน Linux และ Pi ก็เช่นกันกับ `/`, `/bin`, `/usr` และ `/etc` การลบข้างในนั้น หรือรันคำสั่งลบหรือ `shutil.rmtree` กับ path ที่ผิดหรือว่าง อาจทำให้เครื่องเปิดไม่ติดจนต้องติดตั้งใหม่ทั้งหมด และย้อนกลับไม่ได้ path ที่สร้างจาก `input()` หรือจากตัวแปรที่กลายเป็นค่าว่างอาจชี้ไปตรงนั้นได้ อย่ารันคำสั่งลบที่คัดลอกจาก internet โดยไม่อ่าน ทดสอบด้วย `print()` ก่อน และลบเฉพาะใน folder ที่โปรแกรมของเราสร้างเองเท่านั้น

> [!more] สรุปสั้น: สร้าง เปลี่ยนชื่อ ลบ
> `makedirs(..., exist_ok=True)` สร้าง folder `rename` เปลี่ยนชื่อหรือย้าย และ `remove` ลบถาวร

## คัดลอกและลบทั้ง folder

module `os` ไม่มีคำสั่งคัดลอกไฟล์ จึงใช้ `shutil` ถ้าจะลบ folder ที่มีไฟล์ข้างใน ใช้ `shutil.rmtree` ซึ่งลบถาวรเหมือน `os.remove`

```python
import shutil
shutil.copy("a.txt", "b.txt")      # copy a file
# shutil.rmtree("folder")         # delete a folder and everything inside it
```

> [!more] สรุปสั้น: shutil
> `os` ไม่มีคำสั่งคัดลอก ใช้ `shutil.copy` ส่วน `shutil.rmtree` ลบทั้ง folder แบบถาวร

## สำรวจ folder ของ dataset

dataset รูปภาพมักเป็นหนึ่ง folder ต่อหนึ่ง class แบบนี้

```
dataset/
    cats/   cat01.jpg  cat02.jpg ...
    dogs/   dog01.jpg  dog02.jpg ...
```

> [!more] สรุปสั้น: folder ของ dataset
> dataset รูปภาพมักมีหนึ่ง folder ต่อ class และชื่อ folder คือ label

## วนดู folder และไฟล์

วนดู folder แล้ววนดูไฟล์ในแต่ละอัน และเก็บเฉพาะรูป ชื่อ folder กลายเป็น **label** และไฟล์กลายเป็น **ตัวอย่าง** ซึ่งเป็นวิธีที่โปรแกรม train หลายตัวอ่านข้อมูล สำหรับแต่ละชื่อใน `dataset` โค้ดสร้าง path เต็ม ข้ามสิ่งที่ไม่ใช่ folder แล้วทำ list ของไฟล์ข้างในที่ชื่อลงท้าย `.jpg` หรือ `.png` (หลัง `lower()` จึงนับ `.JPG` ด้วย) แล้วพิมพ์ชื่อ class พร้อมจำนวนรูป

```python
import os

root = "dataset"
for label in os.listdir(root):                       # "cats", "dogs"
    folder = os.path.join(root, label)
    if not os.path.isdir(folder):
        continue                                     # skip stray files
    files = [f for f in os.listdir(folder) if f.lower().endswith((".jpg", ".png"))]
    print(label, len(files))
```

> [!more] สรุปสั้น: วนดู dataset
> วนดู folder แล้วดูไฟล์ข้างใน เก็บเฉพาะรูป folder คือ label และไฟล์คือตัวอย่าง

## os.walk: ทุก folder ทุกความลึก

ถ้าจะไปทุก folder ทุกความลึกในทีเดียว ใช้ `os.walk`

```python
for folder, subfolders, files in os.walk("dataset"):
    print(folder, len(files))
```

> [!tip] `os.listdir` ให้ชื่อมาโดยไม่รับประกันลำดับ ครอบด้วย `sorted(...)` เมื่อลำดับสำคัญ เช่น frame ของวิดีโอ

> [!more] สรุปสั้น: os.walk
> `os.walk` ไปทุก folder ทุกความลึก และให้ folder, folder ย่อย และไฟล์ของมัน

## Environment variables: เก็บความลับไว้นอกโค้ด

**environment variable** คือค่าตั้งที่อยู่ในเครื่อง นอก script ของเรา เป็นที่ที่ถูกต้องสำหรับรหัสผ่านและ API key มันจะได้ไม่ไปอยู่ในไฟล์ที่เราแชร์ `os.environ.get("API_KEY")` อ่านค่าตั้งและให้ `None` ถ้ายังไม่ได้ตั้ง `if` จึงพิมพ์ข้อความช่วยเหลือแทนการพังได้

```python
import os

key = os.environ.get("API_KEY")        # None if it is not set
if key is None:
    print("Set API_KEY first")
```

> [!warn] อย่าพิมพ์ key หรือรหัสผ่านจริงลงในโค้ดแล้วแชร์หรือ upload ไฟล์ ใครเห็นไฟล์ก็ได้ key ไป ให้อ่านจาก environment แทน

> [!more] สรุปสั้น: environment variables
> environment variable คือค่าตั้งที่อยู่ในเครื่อง นอก script `os.environ.get("API_KEY")` อ่านค่าและให้ `None` ถ้ายังไม่ตั้ง เป็นที่ที่ถูกต้องสำหรับรหัสผ่านและ API key เพราะความลับไม่ปรากฏในไฟล์ที่เราแชร์หรือ upload ขึ้น GitHub

## ทางเลือกสมัยใหม่: pathlib

Python ยังมี `pathlib` ที่มอง path เป็น object และใช้ `/` ต่อกัน โปรแกรมใหม่หลายตัวใช้ เราจึงจะเจอ `Path("data") / "images" / "cat01.png"` ต่อส่วนต่าง ๆ ด้วย `/` object ของ path มีส่วนที่ใช้สะดวก เช่น `.name` คือชื่อไฟล์ `.suffix` คือนามสกุล และ `.exists()` เช็กว่ามีอยู่

```python
from pathlib import Path

p = Path("data") / "images" / "cat01.png"
print(p.name)          # cat01.png
print(p.suffix)        # .png
print(p.exists())
```

> [!more] สรุปสั้น: pathlib
> `Path("data") / "cat.png"` ต่อส่วนด้วย `/` และ object ของ path มี method ให้ใช้สะดวก

## ลองทำดู

1. พิมพ์ folder ปัจจุบันและชื่อต่าง ๆ ข้างใน
2. สร้าง path ไป `images/photo.jpg` ด้วย `os.path.join` แล้วพิมพ์นามสกุล
3. สร้าง folder `output/logs` ด้วยคำสั่งเดียว รันสองครั้ง ทำไมครั้งที่สองไม่พัง
4. นับว่า folder ที่เราเลือกมีไฟล์ `.txt` กี่ไฟล์
5. ทำไม `os.path.join("data", "x.png")` ดีกว่า `"data/" + "x.png"`

## สรุปท้ายบท

| เครื่องมือ | ภาพในชีวิตจริง | ทำอะไร |
|---|---|---|
| `os.getcwd()` | "คุณอยู่ที่นี่" บนแผนที่ | folder ที่ script รันอยู่ |
| `os.listdir(p)` | เปิดลิ้นชักดู | ชื่อต่าง ๆ ใน folder |
| `os.path.join` | เขียนที่อยู่ให้ถูก | สร้าง path ของเครื่องนี้ |
| `os.path.exists` / `isfile` / `isdir` | เคาะประตูก่อนเข้า | เช็กว่ามีอะไรอยู่ |
| `os.makedirs(..., exist_ok=True)` | ต่อชั้นวาง | สร้าง folder อย่างปลอดภัย |
| `os.remove` | เครื่องทำลายเอกสาร | ลบไฟล์ถาวร |
| `os.environ` | ตู้เซฟหลังเคาน์เตอร์ | ค่าตั้งและความลับนอกโค้ด |

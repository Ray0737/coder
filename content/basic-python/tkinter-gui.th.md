---
title: หน้าต่างโปรแกรมด้วย Tkinter
summary: สร้างหน้าต่างที่มีป้ายข้อความและปุ่ม จัดวาง และให้โปรแกรมตอบสนองเมื่อกด
---

> [!aha] ที่ผ่านมาโปรแกรมรันจากบนลงล่างแล้วจบ โปรแกรมหน้าต่างต่างออกไป: เปิดขึ้นมาแล้ว**รอ**ให้เรากดอะไรสักอย่างจึงตอบสนอง แบบนี้เรียกว่า **event-driven** เหมือนพนักงานร้านที่รอลูกค้ากดกระดิ่ง

## Tkinter มากับ Python

**Tkinter** คือชุดเครื่องมือในตัวของ Python สำหรับหน้าต่าง ปุ่ม และช่องพิมพ์ บน Windows และ macOS ไม่ต้องติดตั้งอะไร บน Linux อาจเป็น package แยก: `sudo apt install python3-tk` และต้องมีจอ จึงเปิดไม่ได้บนเครื่องที่ไม่มี display

> [!more] สรุปสั้น: Tkinter
> Tkinter คือชุดเครื่องมือสร้างหน้าต่างในตัว Python ต้องมีจอ จึงเปิดบน terminal เปล่า ๆ ไม่ได้

## หน้าต่างที่เล็กที่สุด

ห้าบรรทัดก็ได้หน้าต่าง และ `mainloop()` คือส่วนที่รอ ต้องอยู่**ท้ายสุด** เพราะอะไรที่อยู่หลังจากนั้นจะไม่รันจนกว่าหน้าต่างจะปิด `tk.Tk()` สร้างหน้าต่าง `title` และ `geometry` ตั้งแถบชื่อ ขนาด และตำแหน่ง ส่วน `configure(bg=...)` ตั้งสีพื้นหลัง

```python
import tkinter as tk

root = tk.Tk()                       # create the window
root.title("HOMEWORK-GUI")           # text in the title bar
root.geometry("400x300+200+200")     # width x height + x + y on the screen
root.configure(bg="#C0BCBD")         # background colour

root.mainloop()                      # stay open until closed
```

> [!more] สรุปสั้น: หน้าต่างที่เล็กที่สุด
> `tk.Tk()` สร้างหน้าต่าง และ `mainloop()` เปิดค้างไว้ `mainloop()` อยู่ท้ายสุดเสมอ

## Widgets: สิ่งที่อยู่ในหน้าต่าง

**widget** คือชิ้นส่วนหนึ่งของหน้าต่าง หน้าต่างคือกำแพง widget คือของที่เราแปะลงไป

| Widget | คืออะไร |
|---|---|
| `tk.Label` | ข้อความ (หรือรูป) ที่ไว้อ่าน |
| `tk.Button` | สิ่งที่ไว้กด |
| `tk.Entry` | ช่องพิมพ์บรรทัดเดียว |
| `tk.Frame` | กล่องล่องหนไว้จัดกลุ่ม widget อื่น |
| `ttk.Treeview` | ตารางที่มีแถว |
| `ttk.Combobox` | รายการแบบเลื่อนลง |

> [!more] สรุปสั้น: widgets
> widget คือชิ้นส่วนหนึ่งของหน้าต่าง เช่น `Label`, `Button` หรือ `Entry`

## สร้าง widget

สร้าง widget แล้วยังไม่แสดง ต้อง**วาง**ด้วย ส่วนถัดไปจะสอนวิธี

```python
label1 = tk.Label(text="Team: Falcons", fg="black", font=("Arial", "10"), bg="#FFC107")
```

> [!more] สรุปสั้น: สร้าง widget
> `tk.Label(root, text=...)` สร้าง widget แต่ยังไม่ปรากฏจนกว่าจะวาง

## วาง widget ได้สามวิธี

มีวิธีจัดวางสามแบบ ตารางบอกว่าแบบไหนเหมาะกับงานไหน

| Method | จัดตำแหน่งยังไง | เหมาะกับ |
|---|---|---|
| `.place(x, y, width, height)` | ตำแหน่ง pixel ตรง ๆ | โปสเตอร์และ layout ตายตัว |
| `.pack()` | เรียงต่อกันทีละอัน | รายการแนวตั้งหรือแนวนอนง่าย ๆ |
| `.grid(row, column)` | แถวและคอลัมน์เหมือนตาราง | ฟอร์มและแผงปุ่ม |

> [!more] สรุปสั้น: วาง widget
> `pack` เรียงต่อกัน `grid` ใช้แถวและคอลัมน์ `place` ใช้ pixel อย่าผสม `pack` กับ `grid` ใน parent เดียวกัน

## วางด้วย place()

สำหรับ `place` มุมบนซ้ายของหน้าต่างคือ (0, 0) และเราระบุขนาดกับตำแหน่งของแต่ละ widget เป็น pixel

```python
label1.place(height=35, width=400, x=0, y=0)       # top-left corner is (0, 0)
label3.place(height=95, width=95, x=0, y=70)
```

> [!warn] อย่าผสม `pack` กับ `grid` ในหน้าต่างหรือ frame เดียวกัน Tkinter ตัดสินไม่ได้ว่าจะฟังตัวไหนและโปรแกรมอาจค้าง เลือกแบบเดียวต่อ container

> [!more] สรุปสั้น: place()
> `place(x=, y=)` วาง widget ที่ pixel ตรง ๆ นับจากมุมบนซ้าย (0, 0)

## ปุ่มและ event

ปุ่มรับ **command** คือ function ที่จะรันเมื่อกด ให้ใส่แค่**ชื่อ** function ไม่ต้องมีวงเล็บ ถ้าใส่วงเล็บ Python จะรันทันที ไม่ใช่ตอนกด `command=hello` ส่งตัว function ให้ปุ่มโดยไม่มีวงเล็บ จึงรันทุกครั้งที่กด ไม่ใช่รันครั้งเดียวตอนเริ่ม

```python
def hello():
    print("clicked")

tk.Button(root, text="Click me", command=hello).pack()
```

> [!more] สรุปสั้น: ปุ่ม
> `command=hello` ให้ตัว function กับปุ่ม และ Tkinter เรียกมันเมื่อกด เขียนชื่อโดยไม่มีวงเล็บ: `command=hello()` จะรัน function ทันทีตอนเริ่ม แล้วส่งผลลัพธ์ให้ปุ่ม function เปลี่ยน widget อื่นได้ เช่น เรียก `label.config(text=...)`

## ส่งค่าให้ปุ่ม

ถ้าจะส่งค่าให้ function ให้ครอบการเรียกด้วย `lambda` ซึ่งหน่วงไว้จนกว่าจะกด

```python
tk.Button(root, text="Matcha", command=lambda: count_order("Matcha")).pack()
```

> [!more] สรุปสั้น: ส่งค่า
> ครอบการเรียกด้วย `lambda: f(value)` เพื่อให้รอการกด

## ประกอบเข้าด้วยกัน: หน้าจอสั่งของคาเฟ่

แบบฝึกหัดในห้องคือหน้าจอสั่งเครื่องดื่ม แต่ละปุ่มเพิ่มตัวนับใน **dictionary** ทีละหนึ่ง และ Submit สร้างใบเสร็จจากนั้น ข้อมูลอยู่ในสอง dictionary คือราคาและจำนวน และทุกการกดเปลี่ยนจำนวน ลองดู

```widget
cafeorder
```

> [!more] สรุปสั้น: หน้าจอคาเฟ่
> dictionary เก็บจำนวน แต่ละการกดเปลี่ยนค่า และปุ่มหนึ่งสร้างใบเสร็จ

## โค้ดคาเฟ่

ตรงนี้บทก่อน ๆ ออกผล: **dictionary** เก็บข้อมูล **loop** บน `.items()` **if** ข้ามของที่ไม่ได้สั่ง และ **function** สำหรับแต่ละการกด สอง dictionary เก็บราคาและจำนวนที่สั่งของแต่ละเครื่องดื่ม `count_order` บวกหนึ่งให้รายการและอัปเดตข้อความบนปุ่ม ส่วน `order_cost` วนบน `count.items()` ข้ามรายการที่จำนวนเป็น 0 สร้างบรรทัดใบเสร็จของแต่ละรายการ รวมยอด และแสดงในหน้าต่าง pop-up

```python
price = {"Thai Tea": 40, "Milk Tea": 35, "Matcha": 60, "Drip Coffee": 30}
count = {"Thai Tea": 0, "Milk Tea": 0, "Matcha": 0, "Drip Coffee": 0}

def count_order(item):
    count[item] += 1                          # one more of this item
    button.config(text=f"{item} ({count[item]})")

def order_cost():
    total = 0
    receipt = "--- Your Order ---\n"
    for item, quantity in count.items():
        if quantity > 0:
            cost = price[item] * quantity
            receipt += f"{item}: {quantity} x {price[item]} THB = {cost} THB\n"
            total += cost
    receipt += f"--- Total: {total} THB ---"
    messagebox.showinfo("Order Receipt", receipt)
```

> [!more] สรุปสั้น: โค้ดคาเฟ่
> dictionary, loop บน `.items()`, `if` และ function ต่อการกด ทั้งหมดมาจากบทก่อน ๆ

## ข้อความ pop-up

`messagebox` แสดงกล่องข้อความเล็ก ๆ ต้อง import แยก สามคำสั่งนี้แสดงข้อความในกล่องเล็ก: `showinfo` สำหรับข้อมูลทั่วไป `showwarning` สำหรับคำเตือน และ `showerror` สำหรับความล้มเหลว ข้อความแรกคือแถบชื่อ ข้อความที่สองคือเนื้อหา

```python
from tkinter import messagebox

messagebox.showinfo("Title", "Everything is fine")
messagebox.showwarning("Careful", "Task field cannot be empty.")
messagebox.showerror("Error", "Failed to save data")
```

> [!more] สรุปสั้น: pop-up
> `messagebox.showinfo`, `showwarning` และ `showerror` เปิดกล่องข้อความเล็ก

## นาฬิกาเดินจริงด้วย after()

`after(milliseconds, function)` ขอให้ Tkinter รัน function ภายหลัง ถ้า function นั้นเรียก `after` อีก มันจะวนซ้ำ กลายเป็นนาฬิกา **อย่า**ใช้ `while True` หรือ `time.sleep` ในโปรแกรมหน้าต่าง เพราะหน้าต่างจะค้าง ในโค้ด `update_clock` อ่านเวลาเป็นข้อความ เขียนลง label แล้วขอ `after(1000, ...)` ให้เรียกตัวเองอีกครั้งในหนึ่งวินาที นาฬิกาจึงเดินต่อโดยไม่ทำให้หน้าต่างค้าง

```python
from datetime import datetime

def update_clock(clock_label):
    now = datetime.now().strftime("%H:%M:%S")
    clock_label.config(text=now)
    clock_label.after(1000, update_clock, clock_label)    # run again in 1 second

clock_label = tk.Label(root)
clock_label.pack()
update_clock(clock_label)
```

> [!more] สรุปสั้น: after()
> `root.after(1000, tick)` ขอให้ Tkinter เรียก `tick` หนึ่งครั้งในอีกหนึ่งวินาที ถ้า `tick` เรียก `after` อีกตอนท้าย มันจะวนซ้ำ นั่นคือวิธีทำงานของนาฬิกาเดินจริง ส่วน `time.sleep()` และ `while True` ทำให้ทั้งหน้าต่างค้าง เพราะหน้าต่างตอบสนองได้ต่อเมื่อโปรแกรมกลับไปที่ main loop

## รูปบนปุ่ม

`PhotoImage` โหลดรูปมาใช้กับปุ่ม ไฟล์รูปต้องอยู่ที่ path นั้น ไม่งั้นโปรแกรมพังด้วย `TclError` ตอนเริ่ม และต้องเก็บรูปในตัวแปรที่ยังอยู่ ไม่งั้น Tkinter อาจทิ้งรูป ในปุ่มด้านล่าง `compound="top"` วางรูปไว้เหนือข้อความ

```python
pic1 = tk.PhotoImage(file="pic/1.png")
button1 = tk.Button(root, text="Thai Tea 40THB", image=pic1, compound="top")
button1.grid(row=3, column=1, padx=10, pady=10)
```

> [!more] สรุปสั้น: รูปภาพ
> `PhotoImage` โหลดรูป ไฟล์ต้องมีอยู่ และต้องเก็บรูปไว้ในตัวแปร

## เคล็ดลับน่าใช้

- **อ่านช่องพิมพ์** `entry.get()` คืนข้อความที่พิมพ์เป็น string ถ้าเป็นตัวเลขให้แปลงด้วย `int(entry.get())` และเช็กก่อน เพราะช่องว่างทำให้ `int()` พัง
- **ล้างและใส่ค่าช่องพิมพ์** `entry.delete(0, tk.END)` ล้าง และ `entry.insert(0, "text")` ใส่ค่า
- **แก้ widget ภายหลัง** `label.config(text="new")` อัปเดตได้ และเปลี่ยน `bg`, `fg` กับ `state="disabled"` ได้ด้วย
- **ล็อกขนาดหน้าต่าง** `root.resizable(False, False)` ห้ามผู้ใช้ลากปรับขนาด ช่วยป้องกัน layout แบบ `place()`
- **ปิดหน้าต่างจากโค้ด** `root.destroy()` หลัง `mainloop()` จบ script ส่วนที่เหลือจะทำต่อ
- **กินหลายคอลัมน์** `grid(row=0, column=0, columnspan=2)` ทำให้ widget กว้าง และ `padx`, `pady` เพิ่มช่องว่างให้หายใจ
- **เก็บ widget ที่ต้องใช้ต่อ** widget ที่สร้างใน function หายเมื่อ function จบ ใช้ `global` หรือเก็บใน class แบบโปรแกรม planner
- **อย่าบล็อกหน้าต่าง** loop ยาว ๆ, `input()` และ `time.sleep()` ทำให้ค้าง ใช้ `after()` สำหรับงานซ้ำ และใช้ช่อง `Entry` แทน `input()`
- **ดักปุ่มคีย์บอร์ด** `root.bind("<Return>", func)` รัน `func` เมื่อกด Enter function จะได้ argument ชื่อ `event`
- **หาสาเหตุที่พัง** ถ้าเจอ `TclError: image "pyimage1" doesn't exist` แปลว่าไฟล์รูปหายหรือไม่ได้เก็บในตัวแปร ส่วน `TclError: can't invoke "grid" command` มักแปลว่าผสม `pack` กับ `grid`

## ลองทำดู

1. เปิดหน้าต่างขนาด 300 x 200 ที่มีชื่อและพื้นหลังสี
2. เพิ่ม label แสดงชื่อเรา และปุ่มที่พิมพ์ "hello" เมื่อกด
3. ใช้ `.grid` ทำแถวปุ่มสามปุ่มติดเลข 1, 2 และ 3
4. เพิ่ม label แสดงตัวนับ และปุ่มที่บวกหนึ่งทุกครั้งที่กด
5. ทำไม `command=hello` ต้องไม่มีวงเล็บ

## สรุปท้ายบท

| เครื่องมือ | ภาพในชีวิตจริง | ทำอะไร |
|---|---|---|
| `tk.Tk()` | กำแพง | สร้างหน้าต่าง |
| `mainloop()` | รออยู่หน้าเคาน์เตอร์ | เปิดหน้าต่างค้างและคอยฟัง |
| `Label` / `Button` / `Entry` | โปสเตอร์ กระดิ่ง สมุดจด | ชิ้นส่วนในหน้าต่าง |
| `place` / `pack` / `grid` | หมุดปัก กองซ้อน ตาราง | ตำแหน่งของแต่ละชิ้น |
| `command=` | สิ่งที่กระดิ่งทำ | function ที่รันเมื่อกด |
| `after(ms, f)` | นาฬิกาปลุก | รัน function ภายหลัง ซ้ำแล้วซ้ำอีกได้ |
| `messagebox` | กระดาษโน้ตเด้ง | แสดงข้อมูลหรือคำเตือน |

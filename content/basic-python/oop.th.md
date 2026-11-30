---
title: การเขียนโปรแกรมเชิงวัตถุ
summary: รวมข้อมูลและการกระทำกับมันไว้ใน object เดียว แล้วสร้าง class ใหม่จากของเดิม
---

> [!aha] ที่ผ่านมาข้อมูลอยู่ในตัวแปร ส่วนการกระทำอยู่ใน function คนละที่กัน **Object-oriented programming** (OOP, การเขียนโปรแกรมเชิงวัตถุ) เอามารวมกัน: สิ่งหนึ่งที่รู้ข้อมูลของตัวเองและรู้ว่าตัวเองทำอะไรได้

## Class และ object: พิมพ์เขียวกับบ้าน

**class** คือพิมพ์เขียว ส่วน **object** (วัตถุ) คือบ้านที่สร้างจากพิมพ์เขียวนั้น พิมพ์เขียวเดียวสร้างบ้านได้หลายหลัง และแต่ละหลังมีสีของตัวเอง ใน Python พิมพ์เขียวบอกว่าแต่ละ object เก็บข้อมูลอะไร (**attribute**) และทำอะไรได้ (**method**) ในโค้ด `class Phone:` เริ่มพิมพ์เขียว `__init__` เก็บยี่ห้อและราคาไว้บน object ใหม่ และ `showdata` พิมพ์ออกมา `Phone("Nova", 12000)` สร้าง object โทรศัพท์หนึ่งเครื่อง และ `phone1.showdata()` สั่งให้ object นั้นพิมพ์ข้อมูลของตัวเอง

```python
class Phone:
    def __init__(self, brand, price):
        self.brand = brand
        self.price = price

    def showdata(self):
        print(f"Brand: {self.brand}")
        print(f"Price: {self.price}")

phone1 = Phone("Nova", 12000)
phone1.showdata()
```

> [!more] สรุปสั้น: class และ object
> class คือพิมพ์เขียว และ object คือของหนึ่งชิ้นที่สร้างจากมัน แต่ละ object เก็บ attribute ของตัวเอง

## อ่าน constructor

ในโค้ดข้างบนมีสามเรื่องที่ควรสังเกต

- `__init__` คือ **constructor** Python เรียกให้อัตโนมัติเมื่อเขียน `Phone(...)` และมันตั้งค่าข้อมูลแรกของ object
- `self` แปลว่า "object ตัวนี้เอง" `self.brand = brand` เก็บยี่ห้อไว้ใน object นี้
- ทุก method รับ `self` เป็น parameter ตัวแรก เราไม่ต้องส่งเอง: `phone1.showdata()` ส่ง `phone1` เข้าไปให้

> [!more] สรุปสั้น: constructor
> Python เรียก `__init__` ทันทีที่เราเขียน `Employee("John", 50000)` หน้าที่ของมันคือให้ข้อมูลเริ่มต้นแก่ object ใหม่ `self` คือ object ที่กำลังสร้าง `self.name = name` จึงเก็บชื่อไว้ใน object นั้น เราไม่ต้องส่ง `self` เอง Python ทำให้ ทุก method รับ `self` ก่อนเพื่อจะเข้าถึง attribute ของ object ได้

## method เปลี่ยน object

method เปลี่ยนข้อมูลที่ object เก็บได้ ตัวอย่างนี้นักธุรกิจมี `hp`, `money` และ `happiness` แต่ละการกระทำเปลี่ยนค่าเหล่านี้ ลองเรียก method แล้วดูตัวเลข

```widget
objectviz
```

> [!more] สรุปสั้น: methods
> method คือ function ที่อยู่ใน class อ่านและแก้ attribute ของ object ผ่าน `self`

## class Businessman

นี่คือ class เบื้องหลังแผนภาพ มี method หนึ่งตัวต่อหนึ่งปุ่ม class เก็บตัวเลขสามตัว: `work` ลด HP และความสุขแต่เพิ่มเงิน `sleep` ทำตรงข้าม และ `showdata` พิมพ์ทั้งสาม object `man1` เริ่มที่ 100 ทุกค่า หลัง `work()` หนึ่งครั้งจะได้ HP 90, Money 110 และ Happiness 80

```python
class Businessman:
    def __init__(self, hp, money, happiness):
        self.hp = hp
        self.money = money
        self.happiness = happiness

    def work(self):
        self.hp -= 10
        self.money += 10
        self.happiness -= 20

    def sleep(self):
        self.hp += 20
        self.money -= 10
        self.happiness += 10

    def showdata(self):
        print(f"HP: {self.hp}, Money: {self.money}, Happiness: {self.happiness}")

man1 = Businessman(100, 100, 100)
man1.work()
man1.showdata()       # HP: 90, Money: 110, Happiness: 80
```

> [!compare] นึกถึงตัวละครในเกม ตัวละครมีค่าสถานะ (HP, ทอง) และความสามารถ (โจมตี, พัก) ค่าสถานะคือ **attribute** ความสามารถคือ **method** และตัวละครของผู้เล่นแต่ละคนคือ **object** แยกกันที่มีตัวเลขของตัวเอง

> [!more] สรุปสั้น: class Businessman
> class เดียวมีตัวเลขสามตัวและ method ต่อการกระทำหนึ่งอย่าง ทุกการเรียกเปลี่ยน object ตัวเดิม

## หลาย object จาก class เดียว

เพราะแต่ละ object เก็บข้อมูลของตัวเอง สอง object จึงไม่กวนกัน `man1` และ `man2` เป็นสอง object แยกกันที่สร้างจาก class เดียวกันด้วยค่าเริ่มต้นต่างกัน การเรียก `work()` บน `man1` เปลี่ยนแค่ `man1` `man2.showdata()` จึงยังแสดงค่าเดิม

```python
man1 = Businessman(100, 100, 100)
man2 = Businessman(50, 500, 10)
man1.work()
man1.showdata()       # changed
man2.showdata()       # untouched
```

> [!more] สรุปสั้น: หลาย object
> แต่ละ object มีข้อมูลของตัวเอง method บน `man1` จึงไม่เปลี่ยน `man2`

## class attribute

**class attribute** คือค่าที่ทุก object ใช้ร่วมกัน เขียนไว้ใน class โดยตรง ไม่ได้อยู่ใน `__init__` `species` เขียนใน class แต่นอก `__init__` `Dog` ทุกตัวจึงใช้ร่วมกัน ส่วน `name` และ `age` ตั้งแยกรายตัวด้วย `self` และ `bark` คือ method ที่คืนประโยคโดยใช้ชื่อของหมาตัวนั้น

```python
class Dog:
    species = "Canis familiaris"       # shared by all dogs

    def __init__(self, name, age):
        self.name = name               # different for each dog
        self.age = age

    def bark(self):
        return f"{self.name} says Woof!"
```

> [!more] สรุปสั้น: class attributes
> attribute ที่เขียนใน class แต่นอก `__init__` ทุก object ใช้ร่วมกัน

## Inheritance (การสืบทอด): class ใหม่จากของเดิม

class ใหม่ **inherit** (สืบทอด) ทุกอย่างจาก class เดิม แล้วเพิ่มหรือเปลี่ยนได้ นึกถึงลูกที่มีหน้าตาเหมือนพ่อแม่แต่เรียนรู้ท่าใหม่ เขียน class ลูกโดยใส่ชื่อ class แม่ในวงเล็บ ในโค้ด `GoldenRetriever(Dog)` สืบทอดจาก `Dog` `__init__` ของมันเรียก `super().__init__` ให้ `Dog` ตั้งชื่อและอายุ แล้วเพิ่ม `color` ของตัวเอง มันเขียนทับ `bark` ด้วยประโยคใหม่ และเพิ่ม method `retrieve` ส่วน `goldie.species` ยังใช้ได้เพราะสืบทอดมา

```python
class GoldenRetriever(Dog):
    def __init__(self, name, age, color):
        super().__init__(name, age)    # let Dog set up name and age
        self.color = color

    def bark(self):                    # overriding: same name, new behaviour
        return f"{self.name} says Yelp!"

    def retrieve(self, item):
        return f"{self.name} retrieved the {item}!"

goldie = GoldenRetriever("Biscuit", 2, "golden")
print(goldie.bark())          # Biscuit says Yelp!   (the new version)
print(goldie.retrieve("ball"))
print(goldie.species)         # inherited from Dog
```

> [!more] สรุปสั้น: inheritance
> `class Child(Parent):` สร้าง class ลูกที่มีทุกอย่างของแม่อยู่แล้ว จากนั้นเพิ่มหรือเปลี่ยน `GoldenRetriever(Dog)` ใช้ attribute และ method ของ `Dog` ได้โดยไม่ต้องคัดลอก เป็นวิธีใช้โค้ดร่วมกันระหว่าง class ที่เกี่ยวข้อง: ใส่สิ่งที่เหมือนกันไว้ใน class แม่ และสิ่งที่พิเศษไว้ใน class ลูก

## super() และการ override

สองแนวคิดที่ทำให้ inheritance ทำงาน

- `super()` แปลว่า "class แม่ของฉัน" `super().__init__(...)` จึงรันการตั้งค่าของแม่ก่อน
- **Override** (เขียนทับ) คือลูกเขียน method ชื่อเดียวกับของแม่ ของลูกจะชนะ การเรียก `bark()` เหมือนกันจึงทำงานต่างกันตาม object ที่ใช้ เรียกว่า **polymorphism** (การพ้องรูป)

> [!more] สรุปสั้น: super และ override
> `super()` เรียกเวอร์ชันของแม่ และ method ชื่อเดียวกันในลูกจะแทนที่ของแม่

## Encapsulation (การห่อหุ้ม): เก็บบางอย่างเป็นส่วนตัว

บางครั้งเราไม่อยากให้โค้ดอื่นแก้ค่าตรง ๆ ขีดล่างสองตัวหน้าชื่อบอกว่าเป็น private แล้วเราให้โลกภายนอกใช้ method แทน ธนาคารไม่ให้เราล้วงเข้าตู้นิรภัย เราต้องบอกพนักงาน (`deposit`) และพนักงานตรวจกฎก่อน เงื่อนไข `amount > 0` จึงอยู่ใน method

```python
class Account:
    def __init__(self, balance):
        self.__balance = balance

    def get_balance(self):
        return self.__balance

    def deposit(self, amount):
        if amount > 0:                 # the rule lives in one place
            self.__balance += amount

acc = Account(100)
acc.deposit(50)
print(acc.get_balance())      # 150
# acc.__balance               # AttributeError: it is hidden
```

> [!more] สรุปสั้น: encapsulation
> ขีดล่างสองตัวหน้าชื่อ เช่น `self.__balance` ทำให้เป็น private โค้ดภายนอกอ่านหรือแก้ตรง ๆ ไม่ได้ ต้องผ่าน method อย่าง `deposit()` ซึ่งตรวจจำนวนเงินก่อนได้ ช่วยกันไม่ให้ object ถูกทำให้อยู่ในสถานะผิด เหมือนธนาคารที่ให้บอกพนักงานแทนการล้วงตู้นิรภัยเอง

## สี่แนวคิดในตารางเดียว

| แนวคิด | ความหมาย | ในตัวอย่าง |
|---|---|---|
| Encapsulation (การห่อหุ้ม) | เก็บข้อมูลกับกฎไว้ด้วยกัน ซ่อนข้างใน | `__balance` และ `deposit()` |
| Inheritance (การสืบทอด) | สร้าง class ใหม่จากของเดิม | `GoldenRetriever(Dog)` |
| Polymorphism (การพ้องรูป) | เรียกเหมือนกันแต่แต่ละ object ทำต่างกัน | `bark()` บน `Dog` และ `GoldenRetriever` |
| Abstraction (นามธรรม) | บอกว่าทำอะไร ซ่อนว่าทำยังไง | เรียก `work()` โดยไม่ต้องรู้การคำนวณข้างใน |

## เคล็ดลับน่าใช้

- **ให้ object พิมพ์ออกมาสวย** เพิ่ม method `__str__` แล้ว `print(obj)` จะแสดงข้อความของเราแทนอะไรอย่าง `<__main__.Phone object at 0x...>` (ดูตัวอย่างด้านล่าง)
- **ชื่อ class ใช้ CapWords** `GoldenRetriever` ไม่ใช่ `golden_retriever` ส่วนตัวแปรและ method ใช้ตัวพิมพ์เล็กคั่นด้วยขีดล่าง
- **ลืม `self`** มีสอง error ที่บอก: `TypeError: showdata() takes 0 positional arguments but 1 was given` แปลว่านิยาม method ขาด `self` และ `NameError: name 'brand' is not defined` แปลว่าเขียน `brand` แทน `self.brand`
- **เช็กว่าของคืออะไร** `isinstance(goldie, Dog)` เป็น `True` กับ class ลูกด้วย
- **การกำหนดค่าไม่ใช่การคัดลอก** `p2 = phone1` คือ object ตัวเดิมในอีกชื่อ สร้างตัวใหม่ด้วย `Phone(...)`
- **ควรใช้ class เมื่อไร** ถ้าต้องส่งตัวแปรสามสี่ตัวชุดเดิมให้หลาย function บ่อย ๆ มันน่าจะควรอยู่ด้วยกันใน class
- **`dir(obj)` แสดงทุกอย่างที่ object ทำได้**

```python
class Phone:
    def __init__(self, brand, price):
        self.brand = brand
        self.price = price

    def __str__(self):                     # what print() shows
        return f"{self.brand}, {self.price} baht"

print(Phone("Nova", 12000))                # Nova, 12000 baht
```

## ลองทำดู

1. เขียน class `Book` ที่มี `title` และ `pages` พร้อม method `showdata()`
2. เพิ่ม method `edit_pages(new_pages)` แล้วใช้กับ object
3. สร้างหนังสือสองเล่ม แก้แค่เล่มเดียว แล้วพิมพ์ทั้งคู่
4. เขียน class `Cat` ที่สืบทอดจาก `Animal` และ override `speak()`
5. ทำไม method ต้องมี `self` เป็น parameter ตัวแรก

## สรุปท้ายบท

| เครื่องมือ | ภาพในชีวิตจริง | ทำอะไร |
|---|---|---|
| `class` | พิมพ์เขียวบ้าน | บอก attribute และ method |
| object | บ้านที่สร้างจากพิมพ์เขียว | ของจริงหนึ่งชิ้นที่มีข้อมูลของตัวเอง |
| `__init__` | กรอกฟอร์มตอนเกิด | ตั้งค่า object ใหม่ |
| `self` | "ตัวนี้" | object ที่ method กำลังทำงานด้วย |
| inheritance | ลูกที่ได้ลักษณะจากพ่อแม่ | ใช้ class ซ้ำและต่อยอด |
| `super()` | ถามพ่อแม่ | เรียกเวอร์ชันของแม่ |
| `__private` | ตู้นิรภัยธนาคาร | ซ่อนค่าไว้หลัง method |

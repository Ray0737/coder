---
title: ฟังก์ชัน
summary: ตั้งชื่อให้โค้ดชุดหนึ่งครั้งเดียว ส่งข้อมูลเข้า รับผลกลับ แล้วใช้ซ้ำที่ไหนก็ได้
---

> [!aha] เราใช้ function กันอยู่แล้ว: `print()`, `input()`, `len()` แต่ละตัวคืองานที่มีชื่อ ตอนนี้เราจะสร้างของตัวเอง เขียนครั้งเดียวแล้วเรียกใช้ได้เป็นร้อยครั้ง

## def: เขียนสูตรครั้งเดียว

function คือการ์ดสูตรอาหาร เขียนขั้นตอนไว้ใต้ชื่อครั้งเดียว แล้วจะ "ปรุง" เมื่อไรก็เรียกชื่อ `def` เริ่มสูตร ชื่อในวงเล็บคือ **parameter** (วัตถุดิบที่ต้องใช้) และบรรทัดที่เยื้องคือขั้นตอน การเขียน `def` **ยังไม่**รันอะไร โค้ดจะรันเมื่อเรียก function เท่านั้น

```python
def print_pet(name, kind, age):
    print(f"{name} is a {kind}, {age} years old")

print_pet("Biscuit", "hamster", 2)      # call it
print_pet("Pepper", "parrot", 5)        # call it again
```

> [!more] สรุปสั้น: def
> `def name(parameters):` เขียนขั้นตอนครั้งเดียว และเรียก `name(...)` เมื่อไรก็รันตอนนั้น

## ข้อมูลเข้า ได้หนึ่งค่าออกมา

ใส่ตัวเลขเข้าไป ได้คำตอบออกมา คำว่า `return` ส่งคำตอบกลับ เพื่อให้เราเก็บหรือใช้ต่อได้

```widget
funcmachine
```

> [!more] สรุปสั้น: ข้อมูลเข้าและผลออก
> ค่าเข้าทาง parameter และหนึ่งค่าออกมาด้วย `return` ถ้าไม่มี `return` คำตอบจะหายไป

## return: คำตอบกลับมา

function ด้านล่างเปลี่ยนน้ำหนักและส่วนสูงเป็น BMI แล้ว return กลับ ผู้เรียกจึงเก็บไว้หรือเอาไปบวกต่อได้ ในโค้ด `bmi_calculator(w, h)` แปลงส่วนสูงจากเซนติเมตรเป็นเมตรก่อน แล้วคืนค่าน้ำหนักหารส่วนสูงยกกำลังสอง การเรียก `bmi_calculator(60, 170)` รันด้วยค่าเหล่านั้น และ `bmi = ...` รับตัวเลขที่คืนมา f-string จึงพิมพ์เป็นทศนิยม 2 ตำแหน่งได้

```python
def bmi_calculator(w, h):
    h = h / 100                 # cm to metres
    return w / (h ** 2)

bmi = bmi_calculator(60, 170)
print(f"Your BMI: {bmi:.2f}")
```

> [!warn] `print` กับ `return` ไม่เหมือนกัน `print` แค่**แสดง**บนหน้าจอ ส่วน `return` ส่งค่า**กลับให้โค้ดของเรา** function ที่แค่ print เอาไปคำนวณต่อไม่ได้ แต่ function ที่ return ทำได้: `bmi_calculator(60, 170) + 1`

> [!more] สรุปสั้น: return
> `return` จบ function ทันทีและส่งค่ากลับไปตรงที่ถูกเรียก เราจึงเก็บได้ (`bmi = calc(w, h)`) หรือใช้ในการคำนวณ function ที่ไม่มี `return` จะคืน `None` การ print ใน function ไม่เหมือนการ return เพราะค่าที่พิมพ์ออกไปส่วนอื่นของโปรแกรมเอาไปใช้ไม่ได้

## เรียกโดยระบุชื่อ

ส่งค่าตามตำแหน่งหรือตามชื่อก็ได้ ถ้าใช้ชื่อ ลำดับไม่สำคัญ การเรียกครั้งแรกส่ง `"Notebook"` และ `30` ตามตำแหน่ง จึงลง `name` และ `price` ตามลำดับ ครั้งที่สองระบุชื่อทุกค่า `price=25` จึงมาก่อนได้และยังไปถูก parameter

```python
def describe_item(name, price):
    print(f"{name} costs {price} baht.")

describe_item("Notebook", 30)             # by position
describe_item(price=25, name="Pencil")    # by name
```

> [!more] สรุปสั้น: เรียกโดยระบุชื่อ
> ส่งค่าตามตำแหน่ง หรือตามชื่อด้วย `name=value` ถ้าใช้ชื่อ ลำดับไม่สำคัญ

## ค่าเริ่มต้น (default)

ให้ parameter มีค่าเริ่มต้นแล้วมันจะไม่บังคับ ถ้าผู้เรียกไม่ส่งมาก็ใช้ค่าเริ่มต้น `name="Guest"` ทำให้ parameter มีค่าแม้ผู้เรียกไม่ให้มา `greet("Falcons")` แทนที่ค่านั้น ส่วน `greet()` กลับไปใช้ "Guest"

```python
def greet(name="Guest"):
    return f"Hello, {name}!"

print(greet("Falcons"))     # Hello, Falcons!
print(greet())          # Hello, Guest!
```

> [!more] สรุปสั้น: ค่าเริ่มต้น
> เขียน `def greet(name="Guest"):` แล้ว `name` จะไม่บังคับ `greet()` ใช้ "Guest" และ `greet("Falcons")` แทนที่ parameter ที่มีค่าเริ่มต้นต้องอยู่หลังตัวที่ไม่มี `def f(a, b=2)` จึงถูก แต่ `def f(a=1, b)` เป็น error อย่าใช้ list เป็นค่าเริ่มต้น เพราะมันถูกใช้ร่วมกันทุกครั้งที่เรียก

## function ที่ตัดสินใจ

function ใส่บันได `if` ทั้งชุดได้ ตัวนี้คือเครื่องคิดเลขสี่ operator จากในห้อง `calculator` รับตัวเลขสองตัวกับ operator แล้วใช้ `if` ต่อกันโดยมี `return` ในแต่ละข้อ ข้อแรกที่ตรงจึงจบ function โค้ดด้านล่างอ่านตัวเลขทั้งสองและ operator จากผู้ใช้ แล้วพิมพ์สิ่งที่ function คืนมา

```python
def calculator(n1, n2, op):
    if op == "+":
        return n1 + n2
    if op == "-":
        return n1 - n2
    if op == "*":
        return n1 * n2
    if op == "/":
        return n1 / n2

num1 = float(input("Enter first number: "))
num2 = float(input("Enter second number: "))
operator = input("Choose operator (+ - * /): ")
print(calculator(num1, num2, operator))
```

> [!more] สรุปสั้น: function ที่ตัดสินใจ
> function ใส่บันได `if` ทั้งชุดได้ โดยมี `return` ในแต่ละทาง ข้อแรกที่ตรงจะจบ function

## ส่ง list เข้าไป

การส่ง **list** เข้า function ก็ทำได้แบบเดียวกัน ตัวนี้หาค่าน้อยสุดและมากสุดใน list โดยใช้ทักษะ list ที่เรียนมา `sorted(nlist)` สร้างสำเนาที่เรียงแล้ว index 0 จึงเล็กสุดและ index -1 ใหญ่สุด การคืน `ordered[0], ordered[-1]` ส่งสองค่ากลับเป็น tuple และ `low, high = ...` แกะออกเป็นสองตัวแปร

```python
def find_max_min(nlist):
    ordered = sorted(nlist)
    return ordered[0], ordered[-1]      # two values come back as a tuple

low, high = find_max_min([4, 9, 1, 7])
print(f"Lowest = {low} | highest = {high}")
```

> [!more] สรุปสั้น: ส่ง list เข้าไป
> list ส่งเข้าได้เหมือนค่าอื่น `sorted(list)` ให้สำเนาที่เรียงแล้ว index 0 คือเล็กสุด และ -1 คือใหญ่สุด

## argument กี่ตัวก็ได้

บางครั้งเราไม่รู้ว่าจะมีค่าเข้ามากี่ค่า ใส่ดาวหนึ่งดวงหน้าชื่อ parameter แล้วมันจะเก็บค่าตามตำแหน่งที่เกินมาทั้งหมดเป็น **tuple** ใส่สองดวงจะเก็บค่าที่ระบุชื่อที่เกินมาเป็น **dictionary** ส่วนชื่อ `args` และ `kwargs` เป็นแค่ความเคยชิน

```python
def sum_all(*args):
    total = 0
    for num in args:
        total += num
    return total

print(sum_all(1, 2, 3, 4))      # 10

def print_info(**kwargs):
    for key, value in kwargs.items():
        print(f"{key}: {value}")

print_info(city="London", population=9000000)
```

> [!more] สรุปสั้น: *args และ **kwargs
> ดาวหนึ่งดวงหน้าชื่อ parameter เก็บค่าตามตำแหน่งที่เกินมาเป็น tuple `def total(*nums)` จึงรับกี่ค่าก็ได้ ดาวสองดวงเก็บค่าที่ระบุชื่อเป็น dictionary `def info(**kw)` จึงรับ `info(name="Ann", age=15)` ได้ ชื่อ `args` และ `kwargs` เป็นแค่ความเคยชิน ที่สำคัญคือดาว

## lambda: function ไม่มีชื่อ

**lambda** คือ function บรรทัดเดียวที่ไม่ต้องตั้งชื่อ เหมาะกับงานสั้น ๆ โดยเฉพาะกับ `map` และ `filter`: `map` ใช้ function กับทุกชิ้น และ `filter` เก็บเฉพาะชิ้นที่ function ตอบ `True` `lambda x: x + 1` เหมือน `def` เล็ก ๆ ที่คืน `x + 1` กับ `map` lambda ถัดไปยกกำลังสองทุกตัว และกับ `filter` เก็บเฉพาะเลขคู่ เพราะ `x % 2 == 0` เป็น True กับเลขคู่ `list(...)` เปลี่ยนผลเป็น list ที่พิมพ์ได้

```python
add_one = lambda x: x + 1
print(add_one(5))                                   # 6

numbers = [1, 2, 3, 4, 5]
print(list(map(lambda x: x * x, numbers)))          # [1, 4, 9, 16, 25]
print(list(filter(lambda x: x % 2 == 0, numbers)))  # [2, 4]
```

> [!tip] ถ้า function ทำมากกว่าหนึ่งอย่าง ให้แยก function ชื่อ `calculate_bmi` ที่ถามผู้ใช้และพิมพ์คำตอบด้วยจะเอาไปใช้ซ้ำยาก ให้ function หนึ่งคำนวณ แล้วให้โค้ดหลักถามและพิมพ์

> [!more] สรุปสั้น: lambda
> `lambda x: x * 2` คือ function บรรทัดเดียว ใช้คู่กับ `map` และ `filter` ได้สะดวก

## เคล็ดลับน่าใช้

- **อธิบาย function ของเรา** ข้อความในเครื่องหมายคำพูดสามตัวบรรทัดแรกคือ **docstring** และ `help(greet)` จะแสดงมัน (ดูตัวอย่างด้านล่าง)
- **คืนหลายค่า** `return low, high` ส่งกลับเป็น tuple และ `low, high = f(...)` แกะออก
- **ตัวแปรข้างในเป็นของส่วนตัว** ตัวแปรที่สร้างใน function เป็น **local** และหายไปเมื่อ function จบ ใช้ `return` เพื่อเอาค่าออกมา เลี่ยง `global` ถ้าไม่จำเป็นจริง ๆ
- **อย่าใช้ list ว่างเป็นค่าเริ่มต้น** `def add(item, items=[])` จะใช้ **list อันเดิม** ข้ามการเรียก ให้ใช้ `items=None` แล้วสร้าง list ใหม่ข้างใน
- **function ที่ไม่คืนอะไรจะได้ `None`** ถ้าพิมพ์ผลแล้วเห็น `None` น่าจะลืม `return`
- **หนึ่งงานต่อหนึ่ง function** ถ้าตั้งชื่อ function โดยไม่ใช้คำว่า "และ" ไม่ได้ ให้แยกเป็นสองตัว
- **ป้องกันโค้ดเริ่มต้น** ครอบส่วนที่สั่งให้โปรแกรมทำงานด้วย `if __name__ == "__main__":` ไฟล์อื่นจะ `import` function ของเราได้โดยโปรแกรมไม่เริ่มเอง

```python
def greet(name):
    """Return a greeting for name."""     # the docstring
    return f"Hello, {name}!"

if __name__ == "__main__":                # runs only when this file is run directly
    print(greet("Falcons"))
```

## ลองทำดู

1. เขียน `double(x)` ที่คืน `x * 2` แล้วพิมพ์ `double(21)`
2. เขียน `greet(name, greeting="Hello")` แล้วเรียกทั้งแบบมีและไม่มีค่าที่สอง
3. เขียน `is_even(n)` ที่คืน `True` หรือ `False`
4. เขียน `average(*numbers)` ที่คืนค่าเฉลี่ยของตัวเลขกี่ตัวก็ได้
5. ทำไม `x = print("hi")` ถึงทำให้ `x` เป็น `None`

## สรุปท้ายบท

| เครื่องมือ | ภาพในชีวิตจริง | ทำอะไร |
|---|---|---|
| `def name(params):` | เขียนการ์ดสูตรอาหาร | นิยามงานที่ใช้ซ้ำได้ |
| เรียก `name(args)` | ปรุงตามสูตร | รันด้วยค่าจริง |
| `return` | ยกจานเสิร์ฟกลับ | ส่งค่ากลับให้ผู้เรียก |
| ค่าเริ่มต้น | ช่องในฟอร์มที่กรอกไว้ให้แล้ว | ทำให้ parameter ไม่บังคับ |
| args และ kwargs | ถุงที่ใส่ได้ไม่จำกัด | เก็บค่าที่เกินมา |
| `lambda` | สูตรบนกระดาษโน้ตแผ่นเล็ก | function สั้น ๆ ไม่มีชื่อ |

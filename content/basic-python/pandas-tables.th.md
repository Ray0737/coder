---
title: Pandas: ตาราง
summary: โหลด spreadsheet เข้า Python ถามคำถามกับมัน ทำความสะอาด แล้วส่งต่อให้ model
---

> [!aha] NumPy เก็บตารางตัวเลขล้วน ข้อมูลจริงมาเป็น**ตาราง**: คอลัมน์มีชื่อ แถวเป็นรายการ มีทั้งข้อความ ตัวเลข และช่องว่าง **Pandas** คือ spreadsheet ที่คุมด้วยโค้ด และเป็นจุดเริ่มของ project machine learning ส่วนใหญ่

## ติดตั้งและ import

```bash
pip install pandas
```

```python
import pandas as pd
```

## DataFrame: ตัวตาราง

**DataFrame** คือตาราง แต่ละคอลัมน์มีชื่อ และแต่ละแถวมีเลขเรียกว่า **index** สร้างจาก dictionary ได้ โดยแต่ละ key คือหนึ่งคอลัมน์ คอลัมน์เดียวคือ **Series** ซึ่งเป็น list ที่มีป้าย และ `NaN` แปลว่า "not a number" เป็นเครื่องหมายของ Pandas สำหรับค่าที่หายไป

```python
import pandas as pd

df = pd.DataFrame({
    "fruit": ["apple", "banana", "cherry", "mango"],
    "price": [12, 5, 40, 25],
    "stock": [50, 120, None, 30],      # None is a missing value
})
print(df)
```

```
    fruit  price  stock
0   apple     12   50.0
1  banana      5  120.0
2  cherry     40    NaN
3   mango     25   30.0
```

> [!more] สรุปสั้น: DataFrame
> DataFrame คือตารางที่คอลัมน์มีชื่อและแถวมี index เป็นตัวเลข สร้างจาก dictionary ได้ โดยแต่ละ key คือชื่อคอลัมน์ และแต่ละ value คือ list ของคอลัมน์นั้น คอลัมน์เดียว เช่น `df["price"]` คือ Series ซึ่งเป็น list ที่มีป้าย แทบทุกอย่างใน Pandas คือการถามคำถามกับ DataFrame

## โหลดไฟล์

ข้อมูลจริงอยู่ในไฟล์ `read_csv` โหลดไฟล์ CSV (ค่าคั่นด้วยจุลภาค) และ `to_csv` บันทึก ส่วน `pd.read_excel("file.xlsx")` อ่านไฟล์ Excel ซึ่งจะมีข้อความบอกให้ติดตั้ง `openpyxl` เพิ่มด้วย

```python
df = pd.read_csv("iris.csv")
df.to_csv("clean.csv", index=False)      # index=False leaves out the row numbers
```

> [!more] สรุปสั้น: โหลดไฟล์
> `pd.read_csv("file.csv")` โหลดตาราง และ `df.to_csv("file.csv")` บันทึก

## ดูครั้งแรกกับตารางใหม่

ทำห้าอย่างนี้ก่อนอย่างอื่น มันตอบว่า "เราเพิ่งโหลดอะไรมา"

| คำสั่ง | แสดง |
|---|---|
| `df.head()` | 5 แถวแรก (`df.tail()` คือแถวท้าย) |
| `df.shape` | `(แถว, คอลัมน์)` เช่น `(4, 3)` |
| `df.info()` | ชื่อ ชนิด และจำนวนค่าที่ไม่หายของแต่ละคอลัมน์ |
| `df.describe()` | จำนวน ค่าเฉลี่ย การกระจาย และ quartile ของคอลัมน์ตัวเลข |
| `df.columns` | ชื่อคอลัมน์ |

> [!more] สรุปสั้น: ดูครั้งแรก
> `head`, `shape`, `info`, `describe` และ `columns` ตอบว่า "เราเพิ่งโหลดอะไรมา"

## ถามคำถามกับตาราง

คำถามชุดเดิมใช้ได้ทุกครั้ง: เลือกคอลัมน์ กรองแถว เรียง จัดกลุ่ม ลองกดแต่ละปุ่ม

```widget
dfviz
```

> [!compare] นึกถึง spreadsheet ที่มีรีโมตวิเศษ การเลือกคอลัมน์คือกดตัวอักษรหัวคอลัมน์ การกรองคือ "แสดงเฉพาะแถวที่..." การเรียงคือกดลูกศรที่หัวตาราง และ groupby คือ pivot table ที่ให้หนึ่งแถวต่อกลุ่ม

> [!more] สรุปสั้น: ถามคำถาม
> เลือกคอลัมน์ กรองแถว เรียง และจัดกลุ่ม: สี่ท่าเดิมใช้ได้กับทุกตาราง

## คำถามที่ใช้บ่อยในโค้ด

เงื่อนไขใช้ได้เพราะเหมือน NumPy `df["price"] > 10` ให้คอลัมน์ของ `True` และ `False` และวงเล็บเหลี่ยมชั้นนอกเก็บแถวที่เป็น `True` คือ mask จากบท NumPy นั่นเอง `df["price"]` คือหนึ่งคอลัมน์ list ของชื่อคอลัมน์ในวงเล็บสองชั้นให้ตารางที่เล็กลง เงื่อนไขเก็บแถวที่ตรง สองเงื่อนไขต่อด้วย `&` หรือ `|` และ `sort_values` เรียงแถว

```python
df["price"]                          # one column (a Series)
df[["fruit", "price"]]               # several columns: note the double brackets
df[df["price"] > 10]                 # only the rows where the condition is True
df[(df["price"] > 10) & (df["stock"] > 40)]    # two conditions: & is and, | is or
df.sort_values("price", ascending=False)       # biggest first
```

> [!warn] ตอนรวมเงื่อนไข ให้ครอบแต่ละอันด้วย**วงเล็บ**ของตัวเองและใช้ `&` กับ `|` ไม่ใช่คำว่า `and` กับ `or` การเขียน `df[df["a"] > 1 and df["b"] > 2]` จะหยุดด้วย `ValueError: The truth value of a Series is ambiguous`

> [!more] สรุปสั้น: คำถามที่ใช้บ่อย
> `df["price"] > 10` ให้ True และ False ของแต่ละแถว ใส่ในวงเล็บเหลี่ยมจะเก็บแถวเหล่านั้น

## หยิบด้วยป้ายหรือตำแหน่ง

`loc` หยิบด้วยชื่อบนตาราง และ `iloc` หยิบโดยนับจาก 0

| คำสั่ง | หยิบด้วย | ตัวอย่าง | ได้ |
|---|---|---|---|
| `df.loc[row, column]` | **ป้าย** (ชื่อและเลข index) | `df.loc[1, "price"]` | `5` |
| `df.iloc[row, column]` | **ตำแหน่ง** (นับจาก 0) | `df.iloc[0, 0]` | `'apple'` |

> [!more] สรุปสั้น: loc และ iloc
> `loc` หยิบด้วยชื่อบนตาราง และ `iloc` หยิบโดยนับจาก 0

## คอลัมน์ใหม่และการคำนวณ

คอลัมน์ใหม่ก็แค่การกำหนดค่า การคำนวณไล่ลงทั้งคอลัมน์พร้อมกันเหมือน NumPy

```python
df["value"] = df["price"] * df["stock"]
print(df["price"].max())          # 40
print(df["price"].mean())         # 20.5
```

> [!more] สรุปสั้น: คอลัมน์ใหม่
> `df["total"] = df["a"] * df["b"]` สร้างคอลัมน์ใหม่ โดยคำนวณลงทั้งคอลัมน์

## ค่าที่หายไป

ข้อมูลจริงมีช่องโหว่เสมอ หาให้เจอแล้วตัดสินใจ: เติมหรือทิ้ง `isna().sum()` นับช่องโหว่ของแต่ละคอลัมน์ จากนั้นเติมด้วยตัวเลขตายตัว (`fillna(0)`) เติมด้วยค่าเฉลี่ยของคอลัมน์ หรือทิ้งทุกแถวที่มีช่องโหว่ด้วย `dropna()`

```python
print(df.isna().sum())            # missing values per column (stock: 1)

df["stock"] = df["stock"].fillna(0)                      # fill gaps with 0
df["stock"] = df["stock"].fillna(df["stock"].mean())     # or fill with the average
df = df.dropna()                                         # or drop rows that have a gap
```

> [!warn] เติมหรือทิ้งให้สมเหตุสมผลกับข้อมูล การเติมราคาที่หายด้วย 0 จะดึงค่าเฉลี่ยลงและทำให้เข้าใจผิดได้ เช็กว่าหายกี่ค่า**ก่อน**ตัดสินใจ

> [!more] สรุปสั้น: ค่าที่หาย
> ข้อมูลจริงมีช่องโหว่ และ Pandas ทำเครื่องหมายเป็น `NaN` `df.isna().sum()` นับช่องโหว่ของแต่ละคอลัมน์ แล้วเราตัดสินใจ: `fillna(0)` หรือ `fillna(df["col"].mean())` คือเติม ส่วน `dropna()` ทิ้งทุกแถวที่มีช่องโหว่ การเติมเก็บแถวไว้แต่เป็นการเดาค่า การทิ้งเก็บเฉพาะค่าจริงแต่เสียข้อมูล

## นับและจัดกลุ่ม

`value_counts` นับจำนวนแถวของแต่ละค่า ส่วน `groupby` แบ่งตารางเป็นกลุ่ม คำนวณในแต่ละกลุ่ม แล้วรวมคำตอบ `df.groupby("species").mean()` จึงคือตารางที่แสดงในแผนภาพด้านบน

```python
df["species"].value_counts()               # how many rows of each value
df.groupby("species")["petal_length"].mean()   # average petal length for each species
```

> [!more] สรุปสั้น: นับและจัดกลุ่ม
> `df["species"].value_counts()` นับแถวของแต่ละค่า ส่วน `groupby` คือสามขั้นในหนึ่งเดียว: แบ่งตารางเป็นกลุ่ม คำนวณแต่ละกลุ่ม แล้วรวมคำตอบ `df.groupby("species").mean()` จึงให้ค่าเฉลี่ยของทุกคอลัมน์ตัวเลขของแต่ละ species มันคือคำถาม "ของแต่ละ... ค่า... คือเท่าไร"

## จากตารางสู่ model

สำหรับ machine learning เราแบ่งตารางเป็น **feature** (input) และ **label** (คำตอบ) ตามในบท Data handling library หลายตัวรับได้ตรง ๆ หรือรับเป็น array ด้วย `X.to_numpy()`

```python
X = df[["sepal_length", "petal_length"]]     # features: a table of inputs
y = df["species"]                            # label: a column of answers
```

> [!more] สรุปสั้น: ตารางสู่ model
> แบ่งตารางเป็น feature (input) และ label (คำตอบ) ก่อนส่งให้ model

## ลองทำดู

1. สร้าง DataFrame ของผลไม้ 4 ชนิดมีชื่อและราคา แล้วพิมพ์อันที่แพงสุด
2. ใช้ `df[df["price"] > 10]` เก็บเฉพาะผลไม้ที่แพงกว่า
3. เพิ่มคอลัมน์ `price_with_tax` คือราคาคูณ 1.07
4. ทำให้ค่า stock หายหนึ่งค่า นับด้วย `isna().sum()` แล้วเติมด้วย 0
5. `df.loc[1, "price"]` กับ `df.iloc[1, 1]` ต่างกันยังไง

## สรุปท้ายบท

| เครื่องมือ | ภาพในชีวิตจริง | ทำอะไร |
|---|---|---|
| `DataFrame` | spreadsheet ในโค้ด | ตารางที่คอลัมน์มีชื่อ |
| `Series` | หนึ่งคอลัมน์ | list ที่มีป้าย |
| `read_csv` / `to_csv` | เปิด / บันทึกไฟล์ | โหลดและบันทึกตาราง |
| `head`, `info`, `describe` | เหลือบดูครั้งแรก | สรุปตารางใหม่ |
| `df[df["x"] > 5]` | "แสดงเฉพาะแถวที่..." | กรองแถว |
| `sort_values` | กดลูกศรที่หัวตาราง | เรียงแถว |
| `groupby` | pivot table | หนึ่งผลต่อกลุ่ม |
| `isna`, `fillna`, `dropna` | เจอและซ่อมช่องโหว่ | จัดการค่าที่หาย |

// Glossary: school and code terms in English and Thai, each linking to its chapter. One line per term: English | Thai | meaning | ความหมาย | class/chapter
const GLOSSARY = `
Set|เซต|a collection of things|กลุ่มของสิ่งต่าง ๆ|math/subsets
Subset|สับเซต|a set whose members all sit in another set|เซตที่สมาชิกทุกตัวอยู่ในอีกเซต|math/subsets
Power set|เพาเวอร์เซต|the set of all subsets|เซตของสับเซตทั้งหมด|math/subsets
Union|ยูเนียน|in either set|อยู่ในเซตใดเซตหนึ่ง|math/set-operations
Intersection|อินเตอร์เซกชัน|in both sets|อยู่ในทั้งสองเซต|math/set-operations
Complement|คอมพลีเมนต์|everything not in the set|ทุกอย่างที่ไม่อยู่ในเซต|math/set-operations
Proposition|ประพจน์|a sentence that is true or false|ประโยคที่เป็นจริงหรือเท็จ|math/truth-tables
Truth table|ตารางค่าความจริง|every true and false case listed|ตารางแจกแจงจริงเท็จทุกกรณี|math/truth-tables
Tautology|สัจนิรันดร์|true in every case|เป็นจริงทุกกรณี|math/truth-tables
Valid argument|การอ้างเหตุผลที่สมเหตุสมผล|the conclusion must follow|ผลสรุปต้องตามมา|math/inference
Polynomial|พหุนาม|sum of powers of a variable with coefficients|ผลบวกของกำลังตัวแปรคูณสัมประสิทธิ์|math/polynomials
Coefficient|สัมประสิทธิ์|the number multiplying a variable|ตัวเลขที่คูณตัวแปร|math/polynomials
Inequality|อสมการ|a comparison with < > ≤ ≥|การเปรียบเทียบด้วย < > ≤ ≥|math/inequalities
Absolute value|ค่าสัมบูรณ์|distance from zero|ระยะจากศูนย์|math/inequalities
Slope|ความชัน|rise over run|ค่าที่ขึ้นต่อค่าที่ไปข้างหน้า|math/points-and-lines
Parabola|พาราโบลา|points as far from a focus as from a line|จุดที่ห่างจุดโฟกัสเท่ากับห่างเส้นตรง|math/circle-and-parabola
Ellipse|วงรี|distances to two foci add to a constant|ผลบวกระยะถึงสองโฟกัสคงที่|math/ellipse-and-hyperbola
Hyperbola|ไฮเพอร์โบลา|distances to two foci differ by a constant|ผลต่างระยะถึงสองโฟกัสคงที่|math/ellipse-and-hyperbola
Focus|โฟกัส|the special point that shapes a conic|จุดพิเศษที่กำหนดรูปภาคตัดกรวย|math/ellipse-and-hyperbola
Domain|โดเมน|the allowed inputs|ค่าที่ใส่เข้าได้|math/domain-and-range
Range|เรนจ์|the outputs produced|ค่าที่ออกมา|math/domain-and-range
Composite function|ฟังก์ชันประกอบ|one function fed into another|ฟังก์ชันหนึ่งป้อนเข้าอีกฟังก์ชัน|math/composite-inverse
Inverse function|ฟังก์ชันผกผัน|undoes the function|ย้อนการทำงานของฟังก์ชัน|math/composite-inverse
One-to-one|หนึ่งต่อหนึ่ง|different inputs give different outputs|ค่าเข้าต่างกันได้ค่าออกต่างกัน|math/types-of-functions
Exponential|เอกซ์โพเนนเชียล|the variable is in the power|ตัวแปรอยู่ที่เลขชี้กำลัง|math/exponentials
Base|ฐาน|the number being raised to a power|จำนวนที่ถูกยกกำลัง|math/exponentials
Logarithm|ลอการิทึม|the power needed to reach a number|เลขชี้กำลังที่ต้องใช้เพื่อได้จำนวนนั้น|math/logarithms
Matrix|เมทริกซ์|numbers in rows and columns|ตัวเลขเรียงเป็นแถวและหลัก|math/matrix-operations
Transpose|ทรานสโพส|swap rows and columns|สลับแถวกับหลัก|math/matrix-operations
Determinant|ดีเทอร์มิแนนต์|one number giving the area or volume scale|ตัวเลขบอกอัตราขยายพื้นที่หรือปริมาตร|math/determinants
Cofactor|ตัวประกอบร่วมเกี่ยว|a minor with its checkerboard sign|ไมเนอร์พร้อมเครื่องหมายแบบตารางหมากรุก|math/adjoint-and-inverse
Adjoint|เมทริกซ์ผูกพัน|transpose of the cofactor matrix|ทรานสโพสของเมทริกซ์โคแฟกเตอร์|math/adjoint-and-inverse
Row operation|การดำเนินการตามแถว|swap, scale or add rows|สลับ คูณ หรือบวกแถว|math/row-operations
Cramer's rule|กฎของคราเมอร์|solve a system with determinants|แก้ระบบสมการด้วยดีเทอร์มิแนนต์|math/linear-systems
Scalar|ปริมาณสเกลาร์|size only|มีแต่ขนาด|math/vector-basics
Vector|เวกเตอร์|size and direction|มีขนาดและทิศทาง|math/vector-basics
Unit vector|เวกเตอร์หนึ่งหน่วย|a vector of length 1|เวกเตอร์ยาว 1|math/vector-basics
Dot product|ผลคูณเชิงสเกลาร์|a number showing how aligned two vectors are|ตัวเลขบอกว่าสองเวกเตอร์ชี้ทางเดียวกันแค่ไหน|math/dot-and-cross-product
Cross product|ผลคูณเชิงเวกเตอร์|a vector at right angles to both|เวกเตอร์ที่ตั้งฉากกับทั้งสอง|math/dot-and-cross-product
Complex number|จำนวนเชิงซ้อน|a + bi with i² = −1|a + bi โดย i² = −1|math/complex-arithmetic
Imaginary part|ส่วนจินตภาพ|the number in front of i|ตัวเลขหน้า i|math/complex-arithmetic
Conjugate|สังยุค|the same number with the sign of i flipped|จำนวนเดิมที่กลับเครื่องหมายของ i|math/complex-arithmetic
Modulus|ค่าสัมบูรณ์ของจำนวนเชิงซ้อน|distance from 0 on the complex plane|ระยะจาก 0 บนระนาบเชิงซ้อน|math/complex-arithmetic
Polar form|รูปเชิงขั้ว|size and angle, r cis θ|ขนาดและมุม r cis θ|math/polar-form-and-roots
Argument|อาร์กิวเมนต์|the angle of a complex number|มุมของจำนวนเชิงซ้อน|math/polar-form-and-roots
Root of an equation|รากของสมการ|a value that makes it true|ค่าที่ทำให้สมการเป็นจริง|math/complex-roots-of-equations
Nominal data|ข้อมูลระดับนามบัญญัติ|names only, no order|มีแต่ชื่อ ไม่มีลำดับ|math/data-and-frequency
Ordinal data|ข้อมูลระดับอันดับ|has an order, gaps unclear|มีลำดับ แต่ช่วงห่างไม่ชัด|math/data-and-frequency
Mean|ค่าเฉลี่ยเลขคณิต|sum divided by the count|ผลรวมหารด้วยจำนวนข้อมูล|math/mean-median-mode
Median|มัธยฐาน|the middle value when sorted|ค่ากลางเมื่อเรียงแล้ว|math/mean-median-mode
Mode|ฐานนิยม|the value that appears most|ค่าที่ซ้ำมากที่สุด|math/mean-median-mode
Quartile|ควอร์ไทล์|a cut that splits sorted data into four equal parts|จุดแบ่งข้อมูลที่เรียงแล้วเป็นสี่ส่วนเท่ากัน|math/quartiles-and-box-plot
Box plot|แผนภาพกล่อง|a drawing of min, Q1, Q2, Q3 and max|รูปแสดงค่าต่ำสุด Q1 Q2 Q3 และค่าสูงสุด|math/quartiles-and-box-plot
Outlier|ค่านอกเกณฑ์|a value beyond the fences, far from the box|ค่าที่เลยรั้ว อยู่ไกลจากกล่อง|math/quartiles-and-box-plot
Fence|รั้ว|Q1 − 1.5 IQR or Q3 + 1.5 IQR|Q1 − 1.5 IQR หรือ Q3 + 1.5 IQR|math/quartiles-and-box-plot
Displacement|การกระจัด|change of position, with direction|การเปลี่ยนตำแหน่ง มีทิศทาง|physics/kinematics
Velocity|ความเร็ว|rate of change of displacement|อัตราการเปลี่ยนการกระจัด|physics/kinematics
Acceleration|ความเร่ง|rate of change of velocity|อัตราการเปลี่ยนความเร็ว|physics/kinematics
Free fall|การตกอย่างเสรี|motion under gravity only|เคลื่อนที่ภายใต้แรงโน้มถ่วงอย่างเดียว|physics/graphs-and-free-fall
Inertia|ความเฉื่อย|resistance to a change in motion|การต้านการเปลี่ยนสภาพการเคลื่อนที่|physics/newton-laws
Normal force|แรงแนวฉาก|the push of a surface, at right angles to it|แรงที่พื้นผิวดันในแนวตั้งฉาก|physics/inclined-planes
Friction|แรงเสียดทาน|force that resists sliding|แรงต้านการไถล|physics/inclined-planes
Projectile|โพรเจกไทล์|an object flying under gravity alone|วัตถุที่ลอยภายใต้แรงโน้มถ่วง|physics/projectile-motion
Centripetal force|แรงสู่ศูนย์กลาง|the net force towards the centre|แรงลัพธ์ที่ชี้เข้าศูนย์กลาง|physics/circular-motion
Moment|โมเมนต์|turning effect: force × distance|ผลการหมุน แรง × ระยะ|physics/moments
Work|งาน|force times distance along it|แรงคูณระยะตามแนวแรง|physics/work-and-energy
Kinetic energy|พลังงานจลน์|energy of motion|พลังงานจากการเคลื่อนที่|physics/work-and-energy
Potential energy|พลังงานศักย์|stored energy of position|พลังงานสะสมจากตำแหน่ง|physics/work-and-energy
Momentum|โมเมนตัม|mass times velocity|มวลคูณความเร็ว|physics/momentum
Impulse|การดล|change of momentum|การเปลี่ยนโมเมนตัม|physics/momentum
Amplitude|แอมพลิจูด|largest distance from the middle|ระยะไกลสุดจากตำแหน่งสมดุล|physics/harmonic-motion
Period|คาบ|time for one cycle|เวลาครบหนึ่งรอบ|physics/harmonic-motion
Frequency|ความถี่|cycles per second|จำนวนรอบต่อวินาที|physics/wave-speed
Wavelength|ความยาวคลื่น|length of one cycle|ความยาวหนึ่งลูกคลื่น|physics/wave-speed
Node|บัพ|a point that never moves|จุดที่ไม่สั่นเลย|physics/standing-waves
Antinode|ปฏิบัพ|a point that moves the most|จุดที่สั่นมากที่สุด|physics/standing-waves
Interference|การแทรกสอด|two waves adding together|คลื่นสองขบวนรวมกัน|physics/interference
Focal length|ความยาวโฟกัส|distance from lens or mirror to focus|ระยะจากเลนส์หรือกระจกถึงจุดโฟกัส|physics/mirrors-and-lenses
Intensity|ความเข้ม|power per area|กำลังต่อพื้นที่|physics/sound-level
Beats|บีตส์|loudness pulsing from two close pitches|เสียงดังค่อยจากความถี่ใกล้กัน|physics/beats-and-doppler
Doppler effect|ปรากฏการณ์ดอปเพลอร์|pitch changes when source or listener moves|ความถี่ที่ได้ยินเปลี่ยนเมื่อมีการเคลื่อนที่|physics/beats-and-doppler
Stress|ความเค้น|force per area|แรงต่อพื้นที่|physics/elasticity
Strain|ความเครียด|stretch compared with length|ส่วนที่ยืดเทียบความยาวเดิม|physics/elasticity
Density|ความหนาแน่น|mass per volume|มวลต่อปริมาตร|physics/density-and-pressure
Pressure|ความดัน|force per area on a surface|แรงต่อพื้นที่บนผิว|physics/density-and-pressure
Isotope|ไอโซโทป|same element, different neutron number|ธาตุเดียวกัน นิวตรอนต่างกัน|chemistry/reading-symbols
Atomic mass|มวลอะตอม|mass of an atom compared with a standard|มวลอะตอมเทียบกับมาตรฐาน|chemistry/atomic-mass
Mole|โมล|6.02 × 10²³ particles|อนุภาค 6.02 × 10²³ ตัว|chemistry/the-mole
Molar mass|มวลต่อโมล|grams in one mole|จำนวนกรัมในหนึ่งโมล|chemistry/the-mole
Empirical formula|สูตรเอมพิริคัล|simplest ratio of atoms|อัตราส่วนอย่างต่ำของอะตอม|chemistry/chemical-formulas
Molecular formula|สูตรโมเลกุล|actual number of atoms|จำนวนอะตอมจริง|chemistry/chemical-formulas
Concentration|ความเข้มข้น|amount of solute in a given amount of solution|ปริมาณตัวถูกละลายในสารละลาย|chemistry/concentration
Molarity|โมลาริตี|moles of solute per litre of solution|โมลตัวถูกละลายต่อลิตรสารละลาย|chemistry/concentration
Solute|ตัวถูกละลาย|what gets dissolved|สารที่ถูกละลาย|chemistry/making-solutions
Solvent|ตัวทำละลาย|what does the dissolving|สารที่ทำหน้าที่ละลาย|chemistry/making-solutions
Dilution|การเจือจาง|adding solvent to lower concentration|เติมตัวทำละลายเพื่อลดความเข้มข้น|chemistry/making-solutions
Solubility|สภาพละลายได้|how much can dissolve|ปริมาณที่ละลายได้|chemistry/solubility
Colligative property|สมบัติคอลลิเกทีฟ|depends on the number of particles, not their kind|ขึ้นกับจำนวนอนุภาค ไม่ขึ้นกับชนิด|chemistry/colligative-effects
Variable|ตัวแปร|a name that holds a value|ชื่อที่ใช้เก็บค่า|basic-python/printing-and-getting-input
String|string (ข้อความ)|text inside quotes|ข้อความในเครื่องหมายคำพูด|basic-python/printing-and-getting-input
Integer|integer (จำนวนเต็ม)|a whole number|จำนวนเต็ม|basic-python/printing-and-getting-input
Float|float (ทศนิยม)|a number with a decimal point|จำนวนที่มีจุดทศนิยม|basic-python/printing-and-getting-input
f-string|f-string|text with values placed inside it|ข้อความที่ใส่ค่าลงไปข้างในได้|basic-python/printing-and-getting-input
List|list (รายการ)|an ordered collection that can change|ข้อมูลหลายตัวเรียงกัน แก้ไขได้|basic-python/lists
Index|index (ตำแหน่ง)|the position of an item, starting at 0|ตำแหน่งของข้อมูล เริ่มจาก 0|basic-python/lists
Slicing|การตัดช่วง (slicing)|taking part of a sequence|ดึงข้อมูลออกมาเป็นช่วง|basic-python/lists
Condition|เงื่อนไข|a test that is True or False|การตรวจที่ได้ True หรือ False|basic-python/conditionals
Boolean|boolean|a value that is True or False|ค่าที่เป็น True หรือ False|basic-python/conditionals
Loop|loop (วนซ้ำ)|code that repeats|code ที่ทำซ้ำ|basic-python/loops
Function|function (ฟังก์ชันในโปรแกรม)|a named block of code you can call|ชุดคำสั่งที่ตั้งชื่อไว้เรียกใช้|basic-python/functions
Parameter|parameter (ตัวรับค่า)|a name in a function that receives a value|ชื่อใน function ที่รับค่าเข้ามา|basic-python/functions
Return value|ค่าที่ส่งกลับ|what a function gives back|ค่าที่ function ส่งคืน|basic-python/functions
Module|module (โมดูล)|a file of code you can import|ไฟล์ code ที่ import มาใช้ได้|basic-python/useful-modules
Import|import (นำเข้า)|bring a module into your program|นำ module เข้ามาในโปรแกรม|basic-python/useful-modules
Tuple|tuple|an ordered collection that cannot change|ข้อมูลเรียงกันที่แก้ไขไม่ได้|basic-python/tuples-and-dicts
Dictionary|dictionary (dict)|values looked up by key|เก็บค่าที่ค้นด้วย key|basic-python/tuples-and-dicts
Class|class (คลาส)|a blueprint for making objects|แบบพิมพ์เขียวสำหรับสร้าง object|basic-python/oop
Object|object (วัตถุในโปรแกรม)|one thing made from a class|สิ่งที่สร้างขึ้นจาก class|basic-python/oop
Method|method (เมธอด)|a function that belongs to an object|function ที่เป็นของ object|basic-python/oop
Inheritance|การสืบทอด|a class taking features from another|class รับความสามารถจากอีก class|basic-python/oop
GUI|ส่วนติดต่อแบบกราฟิก|windows and buttons instead of typed commands|หน้าต่างและปุ่มแทนการพิมพ์คำสั่ง|basic-python/tkinter-gui
Widget|widget|one part of a window, such as a button|ชิ้นส่วนในหน้าต่าง เช่น ปุ่ม|basic-python/tkinter-gui
Command-line argument|ค่าที่ส่งผ่าน command line|a value typed after the script name|ค่าที่พิมพ์ต่อท้ายชื่อ script|basic-python/sys-arguments
Path|path (เส้นทางไฟล์)|the address of a file or folder|ที่อยู่ของไฟล์หรือ folder|basic-python/os-files-and-folders
NumPy array|array ของ NumPy|a grid of numbers processed together|ตารางตัวเลขที่คำนวณพร้อมกัน|basic-python/numpy-arrays
Shape|shape (รูปร่าง array)|the size of each dimension of an array|ขนาดของแต่ละมิติใน array|basic-python/numpy-arrays
Plot|กราฟ (plot)|a drawn chart of data|แผนภาพแสดงข้อมูล|basic-python/matplotlib-plots
DataFrame|DataFrame|a table with named columns in pandas|ตารางมีชื่อคอลัมน์ใน pandas|basic-python/pandas-tables
Voltage|แรงดันไฟฟ้า|the push that moves charge, in volts|แรงผลักประจุ หน่วยโวลต์|circuits-arduino-gpio/voltage-current-and-resistance
Current|กระแสไฟฟ้า|the flow of charge, in amperes|การไหลของประจุ หน่วยแอมแปร์|circuits-arduino-gpio/voltage-current-and-resistance
Resistance|ความต้านทาน|how much a part holds back current, in ohms|การต้านกระแส หน่วยโอห์ม|circuits-arduino-gpio/voltage-current-and-resistance
Ohm's law|กฎของโอห์ม|V = I × R|V = I × R|circuits-arduino-gpio/voltage-current-and-resistance
Series circuit|วงจรอนุกรม|one path, the same current through all parts|ทางเดียว กระแสเท่ากันทุกตัว|circuits-arduino-gpio/series-and-parallel-circuits
Parallel circuit|วงจรขนาน|branches with the same voltage across each|หลายทาง แรงดันคร่อมเท่ากัน|circuits-arduino-gpio/series-and-parallel-circuits
Multimeter|มัลติมิเตอร์|tool that measures voltage, current and resistance|เครื่องวัดแรงดัน กระแส และความต้านทาน|circuits-arduino-gpio/circuit-diagrams-and-measuring
Microcontroller|ไมโครคอนโทรลเลอร์|a small computer on one chip that controls things|คอมจิ๋วบนชิปเดียวสำหรับควบคุมอุปกรณ์|circuits-arduino-gpio/the-arduino-board
Digital pin|ขา digital|reads or writes only HIGH or LOW|อ่านหรือสั่งได้แค่ HIGH หรือ LOW|circuits-arduino-gpio/pins-digital-pwm-and-i2c
PWM|PWM|fast switching that imitates an in-between level|เปิดปิดเร็วเพื่อเลียนแบบค่ากลาง|circuits-arduino-gpio/pins-digital-pwm-and-i2c
I2C|I2C|two wires that talk to several devices by address|สองสายคุยกับหลายอุปกรณ์ด้วย address|circuits-arduino-gpio/pins-digital-pwm-and-i2c
Breadboard|breadboard (โพรโตบอร์ด)|a board for building circuits without solder|แผงต่อวงจรโดยไม่ต้องบัดกรี|circuits-arduino-gpio/breadboard-basics
Sketch|sketch|an Arduino program|โปรแกรมของ Arduino|circuits-arduino-gpio/arduino-ide-and-the-sketch
Voltage divider|วงจรแบ่งแรงดัน|two resistors giving a lower voltage|ตัวต้านทานสองตัวให้แรงดันต่ำลง|circuits-arduino-gpio/the-voltage-divider
LED|LED (ไดโอดเปล่งแสง)|a light that passes current one way|หลอดไฟที่กระแสไหลได้ทางเดียว|circuits-arduino-gpio/led-blink-and-active-levels
Active low|ทำงานเมื่อ LOW|switched on by a LOW signal|ทำงานเมื่อสัญญาณเป็น LOW|circuits-arduino-gpio/led-blink-and-active-levels
Pull-up resistor|ตัวต้านทาน pull-up|holds an input HIGH until something pulls it down|ดึง input ให้เป็น HIGH จนกว่าจะถูกดึงลง|circuits-arduino-gpio/button-pull-up-and-pull-down
LCD|จอ LCD|a small screen for showing text|จอเล็กสำหรับแสดงข้อความ|circuits-arduino-gpio/lcd-wiring-i2c
Ultrasonic sensor|เซนเซอร์อัลตราโซนิก|measures distance by timing an echo|วัดระยะจากเวลาเสียงสะท้อน|circuits-arduino-gpio/ultrasonic-sensor-hc-sr04
Servo motor|มอเตอร์ servo|a motor that turns to a chosen angle|มอเตอร์ที่หมุนไปยังมุมที่สั่ง|circuits-arduino-gpio/servo-motor-with-pwm
Differential drive|ขับเคลื่อนแบบ differential|steering by driving two wheels at different speeds|เลี้ยวด้วยความเร็วล้อสองข้างต่างกัน|physics-in-robotics/differential-drive-speeds
Angular velocity|ความเร็วเชิงมุม|how fast something turns|อัตราการหมุน|physics/circular-motion
ESP32|ESP32|a microcontroller with Wi-Fi and Bluetooth|ไมโครคอนโทรลเลอร์ที่มี Wi-Fi และ Bluetooth|physics-in-robotics/hardware-esp32-and-motors
Dynamixel|Dynamixel|smart motors controlled by data packets|มอเตอร์อัจฉริยะที่สั่งด้วย packet|physics-in-robotics/motor-protocol-dynamixel-2-0
CAD|การออกแบบด้วยคอมพิวเตอร์ (CAD)|drawing parts in 3D on a computer|เขียนแบบชิ้นส่วน 3 มิติในคอม|physics-in-robotics/chassis-design-in-onshape
Chassis|โครงหุ่นยนต์ (chassis)|the frame that holds the parts|โครงที่ยึดชิ้นส่วนทั้งหมด|physics-in-robotics/chassis-design-in-onshape
Chatbot|แชตบอต|a program that answers messages|โปรแกรมที่ตอบข้อความ|line-chatbot/what-a-chatbot-is
NLP|การประมวลผลภาษาธรรมชาติ|computers working with human language|คอมพิวเตอร์ทำงานกับภาษามนุษย์|line-chatbot/rule-based-nlp
Intent|intent (เจตนา)|what the user wants to do|สิ่งที่ผู้ใช้ต้องการทำ|line-chatbot/dialogflow-intents
Messaging API|Messaging API|LINE's way for programs to send and receive messages|ช่องทางให้โปรแกรมรับส่งข้อความ LINE|line-chatbot/line-oa-and-messaging-api
Webhook|webhook|a URL another service calls when something happens|URL ที่บริการอื่นเรียกเมื่อมีเหตุการณ์|line-chatbot/webhook-and-database
Flex Message|Flex Message|a designed LINE reply card|การ์ดตอบกลับใน LINE ที่จัดหน้าได้|line-chatbot/rich-replies-flex-messages
Raspberry Pi|Raspberry Pi|a small computer on one board that runs Linux|คอมบอร์ดเดียวขนาดเล็กที่รัน Linux|raspberry-pi-vision/the-board-and-its-ports
GPIO|ขา GPIO|pins your program can read or control|ขาที่โปรแกรมอ่านหรือสั่งได้|raspberry-pi-vision/what-gpio-connects-to
OS image|OS image|a copy of an operating system written to a card|สำเนาระบบปฏิบัติการที่เขียนลงการ์ด|raspberry-pi-vision/flashing-the-os
SSH|SSH|log in to another computer securely|เข้าใช้คอมอีกเครื่องอย่างปลอดภัย|raspberry-pi-vision/hdmi-ssh-and-vs-code
Terminal|terminal|a window where you type commands|หน้าต่างสำหรับพิมพ์คำสั่ง|raspberry-pi-vision/terminal-cheatsheet
Virtual environment|virtual environment (venv)|a separate set of Python packages for one project|ชุด package แยกของแต่ละโปรเจกต์|raspberry-pi-vision/environment
Vim|vim|a text editor used inside the terminal|โปรแกรมแก้ข้อความใน terminal|raspberry-pi-vision/editing-with-vim-and-nano
Computer vision|คอมพิวเตอร์วิทัศน์|computers getting information from images|คอมพิวเตอร์ดึงข้อมูลจากภาพ|computer-vision/basic-definition
Pixel|พิกเซล|one dot of a picture|จุดหนึ่งของภาพ|computer-vision/reading-and-displaying
OpenCV|OpenCV|a library for working with images and video|library สำหรับภาพและวิดีโอ|computer-vision/reading-and-displaying
Callback|callback|a function run when an event happens|function ที่ถูกเรียกเมื่อเกิดเหตุการณ์|computer-vision/mouse-events
Crop|ครอปภาพ|keep only part of a picture|ตัดเก็บเฉพาะบางส่วนของภาพ|computer-vision/crop-flip-and-resize
Color space|ปริภูมิสี|a way of writing colours as numbers|วิธีแทนสีด้วยตัวเลข|computer-vision/color-spaces
HSV|HSV|colour as hue, saturation and value|สีแบบ เฉดสี ความอิ่ม ความสว่าง|computer-vision/color-spaces
Threshold|ค่าแบ่ง (threshold)|a cut-off that splits pixels into two groups|ค่าตัดแบ่ง pixel เป็นสองกลุ่ม|computer-vision/thresholding-and-edges
Edge detection|การตรวจหาขอบ|finding where brightness changes sharply|หาจุดที่ความสว่างเปลี่ยนเร็ว|computer-vision/thresholding-and-edges
Contour|เส้นขอบรูป (contour)|the outline of a shape|เส้นรอบรูปร่าง|computer-vision/contours
Mask|mask (หน้ากากภาพ)|a picture that chooses which pixels to keep|ภาพที่บอกว่าเก็บ pixel ใด|computer-vision/bitwise-ops-and-masking
Object detection|การตรวจจับวัตถุ|finding what is in a picture and where|หาว่ามีอะไรอยู่ตรงไหนในภาพ|computer-vision/object-detection
Frame difference|ผลต่างระหว่างเฟรม|comparing frames to find movement|เทียบเฟรมเพื่อหาการเคลื่อนไหว|computer-vision/movement-detection
Haar cascade|Haar cascade|a fast classic detector, often for faces|ตัวตรวจจับแบบดั้งเดิมที่เร็ว นิยมใช้กับใบหน้า|computer-vision/haar-cascades
Face recognition|การรู้จำใบหน้า|telling whose face it is|ระบุว่าเป็นใบหน้าของใคร|computer-vision/face-recognition
YOLO|YOLO|a detector that finds objects in one pass|ตัวตรวจจับวัตถุที่ดูภาพรอบเดียว|computer-vision/trained-detection-yolo
Landmark|จุดสำคัญ (landmark)|a key point on a hand, face or body|จุดอ้างอิงบนมือ หน้า หรือร่างกาย|computer-vision/mediapipe
Artificial intelligence|ปัญญาประดิษฐ์|machines doing tasks that need thinking|เครื่องทำงานที่ต้องใช้ความคิด|ai-development/ai-ml-and-dl
Machine learning|การเรียนรู้ของเครื่อง|learning rules from examples|เรียนกฎจากตัวอย่าง|ai-development/ai-ml-and-dl
Deep learning|การเรียนรู้เชิงลึก|machine learning with many-layered networks|machine learning ที่ใช้ network หลายชั้น|ai-development/ai-ml-and-dl
Training set|ชุดข้อมูลฝึก|data the model learns from|ข้อมูลที่ model ใช้เรียน|ai-development/data-handling
Test set|ชุดข้อมูลทดสอบ|unseen data for the final check|ข้อมูลที่ไม่เคยเห็น ใช้วัดผลสุดท้าย|ai-development/data-handling
Learning rate|อัตราการเรียนรู้|how big each update step is|ขนาดของแต่ละก้าวที่ปรับ|ai-development/basic-parameters
Epoch|epoch (รอบการฝึก)|one pass through all the training data|ดูข้อมูลฝึกครบหนึ่งรอบ|ai-development/basic-parameters
Batch size|ขนาด batch|examples used for one update|จำนวนตัวอย่างต่อการปรับหนึ่งครั้ง|ai-development/basic-parameters
Linear regression|การถดถอยเชิงเส้น|fitting a straight line to predict a number|ใช้เส้นตรงทำนายตัวเลข|ai-development/linear-regression
Classification|การจำแนกประเภท|predicting which group something belongs to|ทำนายว่าอยู่กลุ่มใด|ai-development/classification
Ensemble|ensemble (รวมหลาย model)|several models voting together|หลาย model ช่วยกันตัดสิน|ai-development/ensembles
Random forest|random forest|many decision trees that vote|ต้นไม้ตัดสินใจหลายต้นที่โหวตกัน|ai-development/ensembles
Clustering|การจัดกลุ่ม|grouping data without labels|จัดกลุ่มข้อมูลที่ไม่มีป้าย|ai-development/unsupervised-learning
Accuracy|ความแม่นยำรวม (accuracy)|share of all predictions that are right|สัดส่วนที่ทำนายถูกทั้งหมด|ai-development/evaluation
Precision|precision|of the predicted positives, how many are right|ที่ทายว่าใช่ ถูกจริงเท่าไร|ai-development/evaluation
Recall|recall|of the real positives, how many were found|ที่ใช่จริง หาเจอเท่าไร|ai-development/evaluation
Overfitting|การเรียนรู้เกิน (overfitting)|memorising the training data, failing on new data|จำข้อมูลฝึกจนใช้กับข้อมูลใหม่ไม่ได้|ai-development/evaluation
Neuron|นิวรอน|a weighted sum followed by an activation|ผลรวมถ่วงน้ำหนักตามด้วย activation|ai-development/mlp
Weight|weight (น้ำหนักใน network)|a number the network learns for each connection|ตัวเลขที่ network เรียนในแต่ละเส้นเชื่อม|ai-development/mlp
Activation function|ฟังก์ชันกระตุ้น|the bend applied to a neuron's sum|ฟังก์ชันที่ทำให้ผลรวมไม่เป็นเส้นตรง|ai-development/mlp
MLP|multilayer perceptron|layers of neurons, fully connected|นิวรอนหลายชั้นเชื่อมกันครบ|ai-development/mlp
Loss function|ฟังก์ชันความสูญเสีย|a number saying how wrong the model is|ตัวเลขบอกว่า model ผิดแค่ไหน|ai-development/training-a-network
Gradient|gradient (เกรเดียนต์)|the direction in which the loss rises fastest|ทิศที่ loss เพิ่มเร็วที่สุด|ai-development/training-a-network
Gradient descent|การลดตามเกรเดียนต์|stepping against the gradient to lower the loss|ก้าวสวน gradient เพื่อลด loss|ai-development/training-a-network
Backpropagation|การแพร่ย้อนกลับ|working out each weight's share of the error|หาว่า weight แต่ละตัวทำให้ผิดแค่ไหน|ai-development/training-a-network
Optimizer|ตัวปรับค่า (optimizer)|the rule that updates the weights|กฎที่ใช้ปรับ weight|ai-development/training-a-network
SGD|SGD|gradient descent using small random batches|gradient descent ด้วย batch สุ่มเล็กๆ|ai-development/training-a-network
Adam|Adam|optimizer using averages of direction and size|optimizer ที่ใช้ค่าเฉลี่ยทั้งทิศและขนาด|ai-development/training-a-network
Cross-entropy|ครอสเอนโทรปี|a loss for choosing among classes|loss สำหรับงานเลือกประเภท|ai-development/training-a-network
CNN|โครงข่ายคอนโวลูชัน|a network that slides filters over images|network ที่เลื่อน filter บนภาพ|ai-development/cnn
Convolution|คอนโวลูชัน|sliding a small filter to find patterns|เลื่อน filter เล็กเพื่อหาลวดลาย|ai-development/cnn
Pooling|pooling|shrinking a feature map by summarising areas|ย่อ feature map ด้วยการสรุปเป็นช่วง|ai-development/cnn
RNN|โครงข่ายแบบวนซ้ำ|a network that passes memory along a sequence|network ที่ส่งความจำต่อกันตามลำดับ|ai-development/rnn-lstm-and-gru
LSTM|LSTM|an RNN with gates for longer memory|RNN ที่มีประตูช่วยจำได้นานขึ้น|ai-development/rnn-lstm-and-gru
Transformer|Transformer|a network built on attention|network ที่สร้างจาก attention|ai-development/transformer
Attention|กลไก attention|weighing which parts of the input matter|ให้น้ำหนักว่าส่วนใดของ input สำคัญ|ai-development/transformer
Generative model|โมเดลสร้างข้อมูล|a model that makes new data|model ที่สร้างข้อมูลใหม่|ai-development/generative-models
GAN|GAN|a maker and a judge trained against each other|ตัวสร้างกับตัวตัดสินฝึกแข่งกัน|ai-development/generative-models
LLM|โมเดลภาษาขนาดใหญ่|a large model trained to predict text|model ใหญ่ที่ฝึกให้ทำนายข้อความ|ai-development/llm-and-rl
Reinforcement learning|การเรียนรู้แบบเสริมกำลัง|learning by trying and getting rewards|เรียนจากการลองและได้รางวัล|ai-development/llm-and-rl
Turing test|การทดสอบของทัวริง|can a machine pass as human in conversation|เครื่องคุยจนเหมือนคนได้ไหม|ai-now/history-of-ai
Git|Git|a program that records the history of your files|โปรแกรมบันทึกประวัติของไฟล์|git-and-github/what-git-is-and-setup
GitHub|GitHub|a website that stores Git repositories|เว็บเก็บ repository ของ Git|git-and-github/what-git-is-and-setup
Repository|repository (repo)|a project folder that Git tracks|folder โปรเจกต์ที่ Git ติดตาม|git-and-github/what-git-is-and-setup
Commit|commit|one save point with a message|จุด save หนึ่งจุดพร้อมข้อความ|git-and-github/your-first-commits
Staging area|staging area|changes chosen for the next commit|การแก้ที่เลือกไว้สำหรับ commit ถัดไป|git-and-github/your-first-commits
.gitignore|.gitignore|list of files Git should skip|รายชื่อไฟล์ที่ให้ Git ข้าม|git-and-github/your-first-commits
Branch|branch (กิ่งงาน)|a separate line of work|สายงานที่แยกออกไป|git-and-github/branches-and-merging
Merge|merge (รวม branch)|join one line of work into another|รวมสายงานหนึ่งเข้าอีกสาย|git-and-github/branches-and-merging
Merge conflict|merge conflict|two changes to the same lines, you must choose|แก้บรรทัดเดียวกันสองแบบ ต้องเลือกเอง|git-and-github/branches-and-merging
Stash|stash|put unfinished changes aside for later|พักการแก้ที่ยังไม่เสร็จไว้ก่อน|git-and-github/branches-and-merging
Clone|clone|copy a repository to your computer|คัดลอก repository ลงคอม|git-and-github/push-pull-and-clone
Push|push|send your commits to the remote|ส่ง commit ขึ้น remote|git-and-github/push-pull-and-clone
Pull|pull|bring new commits down and merge them|ดึง commit ใหม่ลงมาแล้วรวม|git-and-github/push-pull-and-clone
Fetch|fetch|download news without changing your files|ดาวน์โหลดข้อมูลใหม่โดยไม่เปลี่ยนไฟล์|git-and-github/push-pull-and-clone
Remote|remote|the copy of the repository elsewhere|สำเนา repository ที่อยู่ที่อื่น|git-and-github/push-pull-and-clone
Pull request|pull request (PR)|a request to merge your branch after review|คำขอ merge branch หลังมีคนตรวจ|git-and-github/pull-requests-and-issues
Issue|issue|a note about a bug, task or idea|บันทึกเรื่อง bug งาน หรือไอเดีย|git-and-github/pull-requests-and-issues
Fork|fork|your own copy of someone else's repository|สำเนา repository ของคนอื่นในบัญชีคุณ|git-and-github/pull-requests-and-issues
Revert|revert|a new commit that cancels an old one|commit ใหม่ที่หักล้างอันเก่า|git-and-github/undoing-mistakes
Reset|reset|move a branch back to an earlier commit|เลื่อน branch ถอยไป commit เก่า|git-and-github/undoing-mistakes
UI|ส่วนติดต่อผู้ใช้ (UI)|how an interface looks|หน้าตาของส่วนที่ผู้ใช้เห็น|software-development/ui-and-ux-design
UX|ประสบการณ์ผู้ใช้ (UX)|how it feels to get a task done|ความรู้สึกตอนใช้ทำงานให้สำเร็จ|software-development/ui-and-ux-design
Wireframe|wireframe (โครงร่างหน้า)|a plain sketch of a page layout|ภาพร่างการจัดหน้าแบบเรียบ|software-development/ui-and-ux-design
Accessibility|การเข้าถึงได้|usable by people with different abilities|ใช้ได้ทุกคนแม้ความสามารถต่างกัน|software-development/ui-and-ux-design
HTTP|HTTP|the rules browsers and servers talk by|กติกาที่ browser กับ server คุยกัน|software-development/how-the-web-works
Status code|status code|a number saying how a request went|ตัวเลขบอกผลของ request|software-development/how-the-web-works
Front end|front end|the part that runs in the browser|ส่วนที่ทำงานใน browser|software-development/how-the-web-works
Back end|back end|the part that runs on the server|ส่วนที่ทำงานบน server|software-development/how-the-web-works
HTML|HTML|markup that says what is on a page|ภาษา markup บอกว่าหน้ามีอะไร|software-development/html-css-and-javascript
CSS|CSS|rules that say how a page looks|กฎกำหนดหน้าตาหน้าเว็บ|software-development/html-css-and-javascript
JavaScript|JavaScript|the language that makes pages respond|ภาษาที่ทำให้หน้าเว็บตอบสนอง|software-development/html-css-and-javascript
TypeScript|TypeScript|JavaScript with type checking|JavaScript ที่ตรวจ type ได้|software-development/choosing-a-tech-stack
Framework|framework|a ready structure you build your app inside|โครงสำเร็จรูปสำหรับสร้าง app|software-development/choosing-a-tech-stack
Tech stack|tech stack|the set of tools a project uses|ชุดเครื่องมือของโปรเจกต์|software-development/choosing-a-tech-stack
API|API|the agreed way for programs to ask each other for things|ช่องทางที่ตกลงกันให้โปรแกรมขอข้อมูลกัน|software-development/backend-and-apis
Endpoint|endpoint|one address of an API|ที่อยู่หนึ่งของ API|software-development/backend-and-apis
JSON|JSON|a text format for structured data|รูปแบบข้อความสำหรับข้อมูลมีโครงสร้าง|software-development/backend-and-apis
Environment variable|environment variable|a setting or secret kept outside the code|ค่าตั้งหรือความลับที่เก็บนอก code|software-development/backend-and-apis
Database|ฐานข้อมูล|organised storage that outlives the program|ที่เก็บข้อมูลเป็นระเบียบแม้ปิดโปรแกรม|software-development/databases
SQL|SQL|the language for asking a table database|ภาษาสำหรับสั่งฐานข้อมูลแบบตาราง|software-development/databases
SQL injection|SQL injection|attacker text that becomes part of a query|ข้อความผู้โจมตีกลายเป็นส่วนของคำสั่ง|software-development/databases
Unit test|unit test|an automatic check of one function|การตรวจ function เดียวอัตโนมัติ|software-development/testing-and-ci-cd
CI/CD|CI/CD|automatic testing and releasing|การ test และปล่อยงานอัตโนมัติ|software-development/testing-and-ci-cd
Staging environment|staging|a copy of the live site for testing|สำเนาเว็บจริงสำหรับทดสอบ|software-development/testing-and-ci-cd
Hosting|hosting|a computer service that keeps your site online|บริการเก็บเว็บให้ออนไลน์|software-development/hosting-and-deploying
Deploy|deploy|put your software where users can reach it|นำโปรแกรมขึ้นให้ผู้ใช้เข้าถึง|software-development/hosting-and-deploying
Domain name|ชื่อโดเมน|the readable address of a site|ที่อยู่เว็บที่อ่านได้|software-development/hosting-and-deploying
Authentication|การยืนยันตัวตน|proving who you are|พิสูจน์ว่าคุณคือใคร|software-development/cyber-security-basics
Authorization|การกำหนดสิทธิ์|deciding what you may do|กำหนดว่าทำอะไรได้|software-development/cyber-security-basics
Vulnerability|ช่องโหว่|a weak spot that can be used|จุดอ่อนที่ถูกใช้โจมตีได้|software-development/cyber-security-basics
Exploit|exploit|the method that uses a weak spot|วิธีที่ใช้ช่องโหว่|software-development/cyber-security-basics
Zero-day|zero-day|a hole with no fix available yet|ช่องโหว่ที่ยังไม่มีตัวแก้|software-development/cyber-security-basics
Malware|มัลแวร์|software made to harm|โปรแกรมที่สร้างมาเพื่อทำร้าย|software-development/cyber-security-basics
Social engineering|วิศวกรรมสังคม|tricking people instead of breaking machines|หลอกคนแทนการเจาะเครื่อง|software-development/cyber-security-basics
XSS|XSS|attacker script running on a trusted page|script ของผู้โจมตีรันบนเว็บที่เชื่อถือ|software-development/cyber-security-basics
CSRF|CSRF|another site making your browser send a request|เว็บอื่นสั่ง browser ของคุณส่ง request|software-development/cyber-security-basics
Session cookie|session cookie|a stored token that keeps you signed in|token ที่ทำให้ยังอยู่ในระบบ|software-development/cyber-security-basics
Digital footprint|รอยเท้าดิจิทัล|the traces you leave online|ร่องรอยที่ทิ้งไว้บนโลกออนไลน์|software-development/digital-footprint-and-osint
OSINT|OSINT|gathering facts from public sources|รวบรวมข้อเท็จจริงจากแหล่งสาธารณะ|software-development/digital-footprint-and-osint
EXIF|EXIF|hidden data in a photo, such as time and place|ข้อมูลแฝงในรูป เช่น เวลาและสถานที่|software-development/digital-footprint-and-osint
CPU|หน่วยประมวลผลกลาง|the part that follows instructions|ชิ้นส่วนที่ทำตามคำสั่ง|how-computers-work/inside-a-computer
RAM|หน่วยความจำหลัก|fast memory for what is in use now|ความจำเร็วสำหรับสิ่งที่ใช้อยู่|how-computers-work/inside-a-computer
GPU|หน่วยประมวลผลกราฟิก|does many similar sums at once|คำนวณคล้ายกันจำนวนมากพร้อมกัน|how-computers-work/inside-a-computer
Storage|หน่วยเก็บข้อมูล|keeps files when the power is off|เก็บไฟล์ไว้แม้ปิดเครื่อง|how-computers-work/inside-a-computer
Bit|บิต|one 0 or 1|0 หรือ 1 หนึ่งตัว|how-computers-work/bits-and-data
Byte|ไบต์|8 bits|8 บิต|how-computers-work/bits-and-data
Binary|เลขฐานสอง|counting with only 0 and 1|การนับด้วย 0 กับ 1|how-computers-work/bits-and-data
UTF-8|UTF-8|the usual way to store characters as bytes|วิธีเก็บตัวอักษรเป็น byte ที่ใช้ทั่วไป|how-computers-work/bits-and-data
Compression|การบีบอัด|making a file smaller|ทำให้ไฟล์เล็กลง|how-computers-work/bits-and-data
Operating system|ระบบปฏิบัติการ|software that manages the computer|โปรแกรมจัดการคอมพิวเตอร์|how-computers-work/operating-systems
Process|process (โปรเซส)|a program that is running|โปรแกรมที่กำลังทำงาน|how-computers-work/operating-systems
Driver|ไดรเวอร์|software that talks to a device|โปรแกรมที่คุยกับอุปกรณ์|how-computers-work/operating-systems
Kernel|เคอร์เนล|the core that controls the hardware|แกนกลางที่ควบคุม hardware|how-computers-work/linux-and-the-kernel
Linux distribution|Linux distribution|the Linux kernel plus tools and packages|kernel Linux พร้อมเครื่องมือและ package|how-computers-work/linux-and-the-kernel
Package manager|package manager|a tool that installs and updates software|เครื่องมือติดตั้งและอัปเดตโปรแกรม|how-computers-work/linux-and-the-kernel
Router|เราเตอร์|moves data between networks|ส่งข้อมูลข้ามเครือข่าย|how-computers-work/networks-and-the-internet
Switch|สวิตช์เครือข่าย|connects devices inside one network|ต่ออุปกรณ์ในเครือข่ายเดียว|how-computers-work/networks-and-the-internet
IP address|ที่อยู่ IP|the address of a device on a network|ที่อยู่ของอุปกรณ์ในเครือข่าย|how-computers-work/networks-and-the-internet
MAC address|ที่อยู่ MAC|the hardware address of a network card|ที่อยู่ระดับ hardware ของ network card|how-computers-work/networks-and-the-internet
DNS|DNS|turns a name into an IP address|แปลงชื่อเป็นที่อยู่ IP|how-computers-work/networks-and-the-internet
DHCP|DHCP|hands out IP addresses automatically|แจก IP อัตโนมัติ|how-computers-work/networks-and-the-internet
Port|พอร์ต|which door on a device a service uses|ช่องบนอุปกรณ์ที่บริการใช้|how-computers-work/networks-and-the-internet
Firewall|ไฟร์วอลล์|allows or blocks traffic by rules|อนุญาตหรือบล็อกการสื่อสารตามกฎ|how-computers-work/networks-and-the-internet
TCP|TCP|delivery that checks and keeps order|การส่งที่ตรวจสอบและรักษาลำดับ|how-computers-work/networks-and-the-internet
Subnet|ซับเน็ต|a block of addresses that form one network|ช่วงที่อยู่ที่เป็นเครือข่ายเดียวกัน|how-computers-work/more-on-networking
VPN|VPN|an encrypted tunnel to another network|อุโมงค์เข้ารหัสไปยังอีกเครือข่าย|how-computers-work/more-on-networking
Encryption|การเข้ารหัสลับ|scrambling that a key can undo|ทำให้อ่านไม่ได้ ถอดกลับได้ด้วย key|how-computers-work/encryption-and-hashing
Hashing|การแฮช|a one-way fingerprint of data|ลายนิ้วมือของข้อมูลแบบย้อนกลับไม่ได้|how-computers-work/encryption-and-hashing
Salt|salt|random data added before hashing a password|ค่าสุ่มที่เติมก่อน hash password|how-computers-work/encryption-and-hashing
Public key|กุญแจสาธารณะ|the half of a key pair you may share|key ครึ่งที่แจกได้|how-computers-work/encryption-and-hashing
Private key|กุญแจส่วนตัว|the half of a key pair you keep secret|key ครึ่งที่ต้องเก็บเป็นความลับ|how-computers-work/encryption-and-hashing
Digital signature|ลายเซ็นดิจิทัล|proof of who made data and that it is unchanged|พิสูจน์ว่าใครสร้างและไม่ถูกแก้|how-computers-work/encryption-and-hashing
Phishing|ฟิชชิง|a fake message that steals sign-in details|ข้อความปลอมที่หลอกเอาข้อมูล sign in|how-computers-work/staying-safe-online
2FA|การยืนยันตัวตนสองขั้น|a second proof besides the password|หลักฐานชั้นที่สองนอกจาก password|how-computers-work/staying-safe-online
Backup|การสำรองข้อมูล|a spare copy in case the first is lost|สำเนาสำรองเผื่อของเดิมหาย|how-computers-work/staying-safe-online
`.trim().split('\n').map(l => { const [en, th, den, dth, ch] = l.split('|'); return { en, th, den, dth, ch }; });

// every typed word must be in the term, its Thai name or its meaning
const findTerms = q => { const words = q.toLowerCase().split(/\s+/).filter(Boolean); return GLOSSARY.filter(t => { const all = `${t.en} ${t.th} ${t.den} ${t.dth}`.toLowerCase(); return words.every(w => all.includes(w)); }); };

if (typeof module !== 'undefined') module.exports = { GLOSSARY, findTerms };

if (typeof document !== 'undefined') {
  const thai = window.LANG === 'th', list = document.getElementById('glist');
  const names = {};
  for (const [g, , , ns] of notes) for (const n of ns) names[slug(g) + '/' + slug(n)] = n;
  const paint = q => {
    const hit = findTerms(q).sort((a, b) => a.en.localeCompare(b.en));
    list.innerHTML = hit.length ? hit.map(t => `<a class="grow" href="${pathById(t.ch)}"><span><b>${esc(t.en)}</b>${t.th.toLowerCase() === t.en.toLowerCase() ? '' : `<em>${t.th}</em>`}</span><span>${esc(thai ? t.dth : t.den)}</span><i>${esc(tr(names[t.ch]))}</i></a>`).join('')
      : `<p class="note wide">${tr('No terms match.')}</p>`;
  };
  document.getElementById('gfind').oninput = e => paint(e.target.value);
  paint('');
}

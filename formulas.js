// Formula sheet (formulas.html): the formulas of the Math, Physics and Chemistry chapters on one page.
// Each chapter: [slug, rows]; each row: [English name, Thai name, formula, Thai formula when the formula is written in words].
// {mx:a b;c d} draws a matrix, as in md.js. Check with: node check-formulas.js
(() => {
  const SHEET = {
    math: [
      ['M.4', [
        ['subsets', [
          ['All subsets', 'สับเซตทั้งหมด', '2ⁿ'],
          ['Proper subsets', 'สับเซตแท้', '2ⁿ − 1'],
          ['Non-empty subsets', 'สับเซตที่ไม่ใช่เซตว่าง', '2ⁿ − 1'],
          ['Non-empty proper subsets', 'สับเซตแท้ที่ไม่ใช่เซตว่าง', '2ⁿ − 2'],
          ['Size of the power set', 'จำนวนสมาชิกของเพาเวอร์เซต', 'n(P(A)) = 2ⁿ⁽ᴬ⁾'],
        ]],
        ['set-operations', [
          ['Union of two sets', 'ยูเนียนของสองเซต', 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)'],
          ['Union of three sets', 'ยูเนียนของสามเซต', 'n(A ∪ B ∪ C) = n(A) + n(B) + n(C)\n  − n(A∩B) − n(B∩C) − n(A∩C) + n(A∩B∩C)'],
          ['De Morgan 1', 'เดอมอร์แกน 1', '(A ∪ B)′ = A′ ∩ B′'],
          ['De Morgan 2', 'เดอมอร์แกน 2', '(A ∩ B)′ = A′ ∪ B′'],
          ['Difference', 'ผลต่าง', 'A − B = A ∩ B′'],
          ['Distributive', 'การแจกแจง', 'A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)'],
          ['Complement', 'คอมพลีเมนต์', '(A′)′ = A,  A ∪ A′ = U,  A ∩ A′ = ∅'],
          ['Cartesian product', 'ผลคูณคาร์ทีเซียน', 'n(A × B) = n(A) × n(B)'],
        ]],
        ['truth-tables', [
          ['not, and, or', 'นิเสธ และ หรือ', '¬p,  p ∧ q (both true),  p ∨ q (at least one)', '¬p,  p ∧ q (จริงทั้งคู่),  p ∨ q (จริงอย่างน้อยหนึ่ง)'],
          ['if ... then', 'ถ้า ... แล้ว', 'p → q is false only when T → F', 'p → q เป็นเท็จเมื่อ T → F เท่านั้น'],
          ['if and only if', 'ก็ต่อเมื่อ', 'p ↔ q is true when both match', 'p ↔ q เป็นจริงเมื่อค่าเหมือนกัน'],
          ['Tautology', 'สัจนิรันดร์', 'p ∨ ¬p'],
          ['Rows in a truth table', 'จำนวนแถวของตารางค่าความจริง', '2ⁿ'],
        ]],
        ['inference', [
          ['De Morgan', 'เดอมอร์แกน', '¬(p ∧ q) ≡ ¬p ∨ ¬q\n¬(p ∨ q) ≡ ¬p ∧ ¬q'],
          ['Implication', 'ถ้า แล้ว', 'p → q ≡ ¬p ∨ q'],
          ['Contrapositive', 'ข้อความแย้งสลับที่', 'p → q ≡ ¬q → ¬p'],
          ['Biconditional', 'ก็ต่อเมื่อ', 'p ↔ q ≡ (p → q) ∧ (q → p)'],
          ['Distributive', 'การแจกแจง', 'p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)'],
          ['Absorption', 'การดูดกลืน', 'p ∧ (p ∨ q) ≡ p'],
          ['Exportation', 'การส่งออก', '(p ∧ q) → r ≡ p → (q → r)'],
          ['Modus ponens', 'Modus ponens', 'p → q, p  ⊢  q'],
          ['Modus tollens', 'Modus tollens', 'p → q, ¬q  ⊢  ¬p'],
          ['Hypothetical syllogism', 'Hypothetical syllogism', 'p → q, q → r  ⊢  p → r'],
          ['Disjunctive syllogism', 'Disjunctive syllogism', 'p ∨ q, ¬p  ⊢  q'],
        ]],
        ['polynomials', [
          ['Difference of squares', 'ผลต่างกำลังสอง', 'a² − b² = (a − b)(a + b)'],
          ['Perfect square', 'กำลังสองสมบูรณ์', 'a² ± 2ab + b² = (a ± b)²'],
          ['Difference of cubes', 'ผลต่างกำลังสาม', 'a³ − b³ = (a − b)(a² + ab + b²)'],
          ['Sum of cubes', 'ผลบวกกำลังสาม', 'a³ + b³ = (a + b)(a² − ab + b²)'],
          ['Quadratic formula', 'สูตรกำลังสอง', 'x = (−b ± √(b² − 4ac)) / 2a'],
          ['Discriminant', 'ดิสคริมิแนนต์', 'b² − 4ac:  > 0 two roots,  = 0 one,  < 0 none', 'b² − 4ac:  > 0 สองคำตอบ,  = 0 หนึ่ง,  < 0 ไม่มี'],
          ['Factor theorem', 'ทฤษฎีบทตัวประกอบ', 'P(c) = 0  means  (x − c) is a factor', 'P(c) = 0  แปลว่า  (x − c) เป็นตัวประกอบ'],
        ]],
        ['inequalities', [
          ['Times or divide by a negative', 'คูณหรือหารด้วยจำนวนลบ', 'flip the sign: −2x < 6  gives  x > −3', 'กลับเครื่องหมาย: −2x < 6  ได้  x > −3'],
          ['Absolute value equals', 'ค่าสัมบูรณ์เท่ากับ', '|x| = k   →   x = k or x = −k', '|x| = k   →   x = k หรือ x = −k'],
          ['Absolute value less than', 'ค่าสัมบูรณ์น้อยกว่า', '|x| < k   →   −k < x < k'],
          ['Absolute value greater than', 'ค่าสัมบูรณ์มากกว่า', '|x| > k   →   x < −k or x > k', '|x| > k   →   x < −k หรือ x > k'],
          ['Two absolute values', 'ค่าสัมบูรณ์สองข้าง', '|a| = |b|   →   a = b or a = −b', '|a| = |b|   →   a = b หรือ a = −b'],
        ]],
        ['points-and-lines', [
          ['Distance', 'ระยะทาง', 'd = √((x₂ − x₁)² + (y₂ − y₁)²)'],
          ['Midpoint', 'จุดกึ่งกลาง', 'M = ((x₁ + x₂)/2, (y₁ + y₂)/2)'],
          ['Point dividing in ratio m : n', 'จุดแบ่งในอัตราส่วน m : n', '((nx₁ + mx₂)/(m + n), (ny₁ + my₂)/(m + n))'],
          ['Centroid', 'เซนทรอยด์', '((x₁ + x₂ + x₃)/3, (y₁ + y₂ + y₃)/3)'],
          ['Slope', 'ความชัน', 'm = (y₂ − y₁) / (x₂ − x₁) = tan θ'],
          ['Parallel, perpendicular', 'ขนาน ตั้งฉาก', 'm₁ = m₂,   m₁m₂ = −1'],
          ['Slope and intercept', 'ความชันและจุดตัด', 'y = mx + c'],
          ['Point and slope', 'จุดและความชัน', 'y − y₁ = m(x − x₁)'],
          ['Intercept form', 'รูปจุดตัดแกน', 'x/a + y/b = 1'],
          ['General form', 'รูปทั่วไป', 'Ax + By + C = 0,   m = −A/B'],
          ['Point to line', 'ระยะจากจุดถึงเส้น', 'd = |Ax₀ + By₀ + C| / √(A² + B²)'],
          ['Between parallel lines', 'ระยะระหว่างเส้นขนาน', 'd = |C₁ − C₂| / √(A² + B²)'],
        ]],
        ['circle-and-parabola', [
          ['Circle', 'วงกลม', '(x − h)² + (y − k)² = r²'],
          ['Parabola, up or down', 'พาราโบลาเปิดบนหรือล่าง', '(x − h)² = 4c(y − k),   focus (h, k + c),  directrix y = k − c'],
          ['Parabola, right or left', 'พาราโบลาเปิดขวาหรือซ้าย', '(y − k)² = 4c(x − h),   focus (h + c, k),  directrix x = h − c'],
        ]],
        ['ellipse-and-hyperbola', [
          ['Ellipse, wide', 'วงรีแนวนอน', '(x − h)²/a² + (y − k)²/b² = 1'],
          ['Ellipse, tall', 'วงรีแนวตั้ง', '(x − h)²/b² + (y − k)²/a² = 1'],
          ['Ellipse foci', 'โฟกัสวงรี', 'c² = a² − b²,   PF₁ + PF₂ = 2a'],
          ['Eccentricity', 'ความเยื้องศูนย์กลาง', 'e = c / a'],
          ['Hyperbola, left and right', 'ไฮเพอร์โบลาเปิดซ้ายขวา', '(x − h)²/a² − (y − k)²/b² = 1'],
          ['Hyperbola, up and down', 'ไฮเพอร์โบลาเปิดบนล่าง', '(y − k)²/a² − (x − h)²/b² = 1'],
          ['Hyperbola foci', 'โฟกัสไฮเพอร์โบลา', 'c² = a² + b²,   |PF₁ − PF₂| = 2a'],
        ]],
        ['domain-and-range', [
          ['Fraction', 'เศษส่วน', '1 / g(x)   needs  g(x) ≠ 0', '1 / g(x)   ต้องมี  g(x) ≠ 0'],
          ['Square root', 'รากที่สอง', '√g(x)   needs  g(x) ≥ 0', '√g(x)   ต้องมี  g(x) ≥ 0'],
          ['Root underneath', 'รากอยู่ตัวส่วน', '1 / √g(x)   needs  g(x) > 0', '1 / √g(x)   ต้องมี  g(x) > 0'],
        ]],
        ['composite-inverse', [
          ['Composite', 'ฟังก์ชันประกอบ', '(f ∘ g)(x) = f(g(x))'],
          ['Inverse', 'ฟังก์ชันผกผัน', 'f(f⁻¹(x)) = x'],
          ['Inverse of a chain', 'ผกผันของฟังก์ชันประกอบ', '(f ∘ g)⁻¹ = g⁻¹ ∘ f⁻¹'],
          ['Domain and range swap', 'โดเมนกับเรนจ์สลับกัน', 'domain of f⁻¹ = range of f', 'โดเมนของ f⁻¹ = เรนจ์ของ f'],
        ]],
        ['types-of-functions', [
          ['Linear', 'เชิงเส้น', 'y = mx + c'],
          ['Quadratic, vertex form', 'กำลังสองรูปจุดยอด', 'y = a(x − h)² + k'],
          ['Vertex', 'จุดยอด', 'h = −b/2a,   k = c − b²/4a'],
          ['Absolute value', 'ค่าสัมบูรณ์', 'y = a|x − h| + k'],
          ['Shifts', 'การเลื่อนกราฟ', 'f(x) + k up,   f(x − h) right', 'f(x) + k ขึ้น,   f(x − h) ขวา'],
          ['Flips', 'การสะท้อน', '−f(x) over the x-axis,   f(−x) over the y-axis', '−f(x) ข้ามแกน x,   f(−x) ข้ามแกน y'],
          ['Even, odd', 'คู่ คี่', 'f(−x) = f(x),   f(−x) = −f(x)'],
        ]],
      ]],
      ['M.5', [
        ['exponentials', [
          ['Multiply, divide', 'คูณ หาร', 'aˣ · aʸ = aˣ⁺ʸ,   aˣ / aʸ = aˣ⁻ʸ'],
          ['Power of a power', 'ยกกำลังซ้อน', '(aˣ)ʸ = aˣʸ,   (ab)ˣ = aˣbˣ'],
          ['Zero and negative', 'กำลังศูนย์และลบ', 'a⁰ = 1,   a⁻ˣ = 1/aˣ'],
          ['Fraction power', 'เลขชี้กำลังเศษส่วน', 'aᵐᐟⁿ = ⁿ√(aᵐ)'],
          ['Exponential function', 'ฟังก์ชันเอกซ์โพเนนเชียล', 'y = aˣ,   a > 0, a ≠ 1'],
          ['Same base', 'ฐานเท่ากัน', 'aˣ = aʸ   →   x = y'],
        ]],
        ['logarithms', [
          ['Meaning', 'ความหมาย', 'y = aˣ   ↔   x = logₐ y'],
          ['Product, quotient', 'ผลคูณ ผลหาร', 'logₐ MN = logₐ M + logₐ N\nlogₐ (M/N) = logₐ M − logₐ N'],
          ['Power', 'เลขชี้กำลัง', 'logₐ Mⁿ = n logₐ M'],
          ['Special values', 'ค่าพิเศษ', 'logₐ a = 1,   logₐ 1 = 0,   a^(logₐ x) = x'],
          ['Change of base', 'เปลี่ยนฐาน', 'logₐ x = log x / log a'],
          ['Swap', 'สลับฐาน', 'logₐ b · log_b a = 1'],
          ['Power in the base', 'ฐานยกกำลัง', 'log_(aᵐ) xⁿ = (n/m) logₐ x'],
        ]],
        ['log-equations', [
          ['Log equals a number', 'log เท่ากับจำนวน', 'logₐ P = k   →   P = aᵏ,   P > 0'],
          ['Log on both sides', 'log ทั้งสองข้าง', 'logₐ P = logₐ Q   →   P = Q'],
          ['Bases that will not match', 'ฐานทำให้เท่ากันไม่ได้', 'aˣ = b   →   x = log b / log a'],
          ['pH', 'pH', 'pH = −log [H⁺]'],
        ]],
        ['matrix-operations', [
          ['Add, scale', 'บวก คูณสเกลาร์', '{mx:1 2} + {mx:3 4} = {mx:4 6},   3·{mx:1 2} = {mx:3 6}'],
          ['Can multiply when', 'คูณได้เมื่อ', 'columns of A = rows of B', 'หลักของ A = แถวของ B'],
          ['Size of AB', 'ขนาดของ AB', '(m × n)(n × p) = m × p'],
          ['Entry (i, j)', 'สมาชิกตำแหน่ง (i, j)', 'row i of A  ·  column j of B', 'แถว i ของ A  ·  หลัก j ของ B'],
          ['Identity', 'เมทริกซ์เอกลักษณ์', 'AI = IA = A'],
        ]],
        ['determinants', [
          ['2 × 2', '2 × 2', 'det {mx:a b;c d} = ad − bc'],
          ['3 × 3', '3 × 3', 'Sarrus: sum of ↘ products − sum of ↗ products', 'Sarrus: ผลบวกผลคูณ ↘ − ผลบวกผลคูณ ↗'],
          ['Cofactor', 'โคแฟกเตอร์', 'Cᵢⱼ = (−1)ⁱ⁺ʲ Mᵢⱼ,   det A = Σ aᵢⱼCᵢⱼ'],
          ['Rules', 'สมบัติ', 'det (AB) = det A · det B,   det Aᵀ = det A,   det (kA) = kⁿ det A'],
        ]],
        ['adjoint-and-inverse', [
          ['Inverse', 'อินเวอร์ส', 'A⁻¹ = (1 / det A) · adj A,   det A ≠ 0'],
          ['Key identity', 'เอกลักษณ์หลัก', 'A · adj A = (det A) · I'],
          ['2 × 2 adjoint', 'แอดจอยต์ 2 × 2', 'adj {mx:a b;c d} = {mx:d −b;−c a}'],
          ['det of adj and inverse', 'det ของ adj และอินเวอร์ส', 'det (adj A) = (det A)ⁿ⁻¹,   det A⁻¹ = 1 / det A'],
          ['adj rules', 'สมบัติของ adj', 'adj (kA) = kⁿ⁻¹ adj A,   adj (adj A) = (det A)ⁿ⁻² A'],
          ['Order reverses', 'ลำดับกลับกัน', '(AB)⁻¹ = B⁻¹A⁻¹,   adj (AB) = adj B · adj A'],
          ['Inverse rules', 'สมบัติของอินเวอร์ส', '(A⁻¹)⁻¹ = A,   (kA)⁻¹ = (1/k)A⁻¹,   (Aᵀ)⁻¹ = (A⁻¹)ᵀ'],
        ]],
        ['row-operations', [
          ['Swap', 'สลับแถว', 'R₁ ↔ R₂,   det × (−1)'],
          ['Scale', 'คูณแถว', 'kR₁,   det × k'],
          ['Add a multiple', 'บวกพหุคูณของแถว', 'R₂ + kR₁,   det unchanged', 'R₂ + kR₁,   det ไม่เปลี่ยน'],
          ['Inverse', 'หาอินเวอร์ส', '[ A | I ]  →  [ I | A⁻¹ ]'],
        ]],
        ['linear-systems', [
          ['Matrix form', 'รูปเมทริกซ์', 'AX = B   →   X = A⁻¹B'],
          ['Cramer', 'คราเมอร์', 'x = det Aₓ / det A'],
          ['Augmented', 'เมทริกซ์แต่งเติม', '[ A | B ]  →  [ I | X ]'],
          ['When det A = 0', 'เมื่อ det A = 0', 'no solution, or endlessly many', 'ไม่มีคำตอบ หรือมีไม่จำกัด'],
        ]],
        ['vector-basics', [
          ['From point to point', 'จากจุดถึงจุด', 'AB = (x₂ − x₁)i + (y₂ − y₁)j + (z₂ − z₁)k'],
          ['Size', 'ขนาด', '|v| = √(x² + y² + z²)'],
          ['Direction in 2D', 'ทิศทางใน 2 มิติ', 'tan θ = y / x,   x = r cos θ,   y = r sin θ'],
          ['Unit vector', 'เวกเตอร์หนึ่งหน่วย', 'v̂ = v / |v|'],
          ['Add', 'การบวก', '(ai + bj) + (ci + dj) = (a + c)i + (b + d)j'],
          ['Resultant at angle θ', 'ผลลัพธ์เมื่อทำมุม θ', 'R² = P² + Q² + 2PQ cos θ'],
          ['Direction angles', 'มุมแสดงทิศทาง', 'cos α = x/|v|,   cos² α + cos² β + cos² γ = 1'],
          ['Cramer: w = au + bv', 'คราเมอร์: w = au + bv', 'D = uₓvᵧ − vₓuᵧ,   a = (wₓvᵧ − vₓwᵧ)/D,   b = (uₓwᵧ − wₓuᵧ)/D'],
        ]],
        ['dot-and-cross-product', [
          ['Dot product', 'ผลคูณเชิงสเกลาร์', 'u · v = |u||v| cos θ = x₁x₂ + y₁y₂ + z₁z₂'],
          ['Angle between', 'มุมระหว่างเวกเตอร์', 'cos θ = (u · v) / (|u||v|),   u · v = 0 means ⊥', 'cos θ = (u · v) / (|u||v|),   u · v = 0 คือ ⊥'],
          ['Projection', 'ภาพฉาย', 'length (u · v)/|v|,   vector ((u · v)/|v|²) v', 'ความยาว (u · v)/|v|,   เวกเตอร์ ((u · v)/|v|²) v'],
          ['Size of a sum', 'ขนาดของผลบวก', '|u + v|² = |u|² + |v|² + 2(u · v)'],
          ['Cross product', 'ผลคูณเชิงเวกเตอร์', 'u × v = (y₁z₂ − z₁y₂)i + (z₁x₂ − x₁z₂)j + (x₁y₂ − y₁x₂)k'],
          ['Parallelogram, triangle', 'สี่เหลี่ยมด้านขนาน สามเหลี่ยม', '|u × v|,   ½|u × v|'],
          ['Box, tetrahedron', 'ทรงสี่เหลี่ยมด้านขนาน ทรงสี่หน้า', '|u · (v × w)|,   ⅙|u · (v × w)|'],
        ]],
        ['complex-arithmetic', [
          ['Powers of i', 'กำลังของ i', 'i² = −1,   iⁿ = i^(n mod 4)   (i, −1, −i, 1)'],
          ['Multiply', 'การคูณ', '(a + bi)(c + di) = (ac − bd) + (ad + bc)i'],
          ['Conjugate', 'สังยุค', 'z̄ = a − bi,   z · z̄ = a² + b²'],
          ['Inverse', 'ตัวผกผัน', '1/z = z̄ / (a² + b²)'],
          ['Size', 'ขนาด', '|z| = √(a² + b²),   |z₁z₂| = |z₁||z₂|,   |zⁿ| = |z|ⁿ'],
          ['Circle', 'วงกลม', '|z − c| = r'],
        ]],
        ['polar-form-and-roots', [
          ['Polar form', 'รูปเชิงขั้ว', 'z = r cis θ,   r = √(a² + b²),   check the quadrant', 'z = r cis θ,   r = √(a² + b²),   ตรวจจตุภาค'],
          ['Multiply, divide', 'คูณ หาร', 'multiply sizes, add angles / divide sizes, subtract angles', 'คูณขนาด บวกมุม / หารขนาด ลบมุม'],
          ['De Moivre', 'เดอ มัววร์', '(r cis θ)ⁿ = rⁿ cis nθ'],
          ['nth roots', 'รากที่ n', 'ⁿ√r cis((θ + 2πk)/n),   k = 0 … n − 1'],
          ['Square root', 'รากที่สอง', '±(√((r + a)/2) + s√((r − a)/2) i),   s = sign of b', '±(√((r + a)/2) + s√((r − a)/2) i),   s = เครื่องหมายของ b'],
        ]],
        ['data-and-frequency', [
          ['Range', 'พิสัย', 'max − min'],
          ['Boundaries (whole numbers)', 'ขอบชั้น (จำนวนเต็ม)', 'lower boundary = lower limit − 0.5,   upper boundary = upper limit + 0.5'],
          ['Class width', 'ความกว้างชั้น', 'upper boundary − lower boundary'],
          ['Midpoint of a class', 'จุดกึ่งกลางชั้น', '(lower limit + upper limit) / 2'],
          ['Relative frequency', 'ความถี่สัมพัทธ์', 'f / N'],
        ]],
        ['mean-median-mode', [
          ['Mean', 'ค่าเฉลี่ยเลขคณิต', 'x̄ = Σx / N,   from a table  Σ(f·x) / Σf'],
          ['Grouped median', 'มัธยฐาน (ข้อมูลแจกแจง)', 'L + ((N/2 − F) / f) × I,   L = lower boundary of median class'],
          ['Grouped mode', 'ฐานนิยม (ข้อมูลแจกแจง)', 'L + (d₁ / (d₁ + d₂)) × I'],
          ['Grouped mean', 'ค่าเฉลี่ย (ข้อมูลแจกแจง)', 'Σ(f·m) / N,   m = class midpoint'],
          ['Median position', 'ตำแหน่งมัธยฐาน', '(N + 1) / 2'],
        ]],
        ['quartiles-and-box-plot', [
          ['Quartile position', 'ตำแหน่งควอร์ไทล์', 'Qₖ at k(N + 1) / 4,   go between neighbours if not whole'],
          ['Range, IQR', 'พิสัย พิสัยระหว่างควอร์ไทล์', 'max − min,   Q3 − Q1'],
        ]],
        ['raw-or-grouped-data', [
          ['Raw quartile', 'ควอร์ไทล์ข้อมูลดิบ', 'value at position k(N + 1) / 4'],
          ['Grouped quartile', 'ควอร์ไทล์ข้อมูลแจกแจง', 'L + ((kN/4 − F) / f) × I'],
          ['Fences', 'รั้วค่านอกเกณฑ์', 'Q1 − 1.5 IQR,   Q3 + 1.5 IQR'],
        ]],
        ['complex-roots-of-equations', [
          ['Conjugate roots', 'รากสังยุค', 'real coefficients: a + bi a root ⟹ a − bi a root', 'สัมประสิทธิ์จริง: a + bi เป็นราก ⟹ a − bi เป็นราก'],
          ['Pair to quadratic', 'คู่รากเป็นกำลังสอง', 'x² − 2 Re(p) x + |p|²'],
          ['Sum of roots', 'ผลบวกของราก', '−a₁ / a₀'],
          ['Product of roots', 'ผลคูณของราก', '(−1)ⁿ aₙ / a₀'],
        ]],
      ]],
    ],
    physics: [
      ['M.4', [
        ['kinematics', [
          ['No s', 'ไม่มี s', 'v = u + at'],
          ['No a', 'ไม่มี a', 's = (u + v)t / 2'],
          ['No v', 'ไม่มี v', 's = ut + ½at²'],
          ['No u', 'ไม่มี u', 's = vt − ½at²'],
          ['No t', 'ไม่มี t', 'v² = u² + 2as'],
          ['km/h to m/s', 'km/h เป็น m/s', '÷ 3.6'],
        ]],
        ['graphs-and-free-fall', [
          ['Graph slopes', 'ความชันของกราฟ', 'slope of s–t = v,   slope of v–t = a', 'ความชัน s–t = v,   ความชัน v–t = a'],
          ['Graph areas', 'พื้นที่ใต้กราฟ', 'area of v–t = s,   area of a–t = Δv', 'พื้นที่ v–t = s,   พื้นที่ a–t = Δv'],
          ['Time to the top', 'เวลาถึงจุดสูงสุด', 't = u / g'],
          ['Greatest height', 'ความสูงสูงสุด', 'H = u² / 2g'],
          ['Total time in air', 'เวลาลอยรวม', 'T = 2u / g'],
        ]],
        ['newton-laws', [
          ['Second law', 'กฎข้อที่สอง', 'ΣF = ma'],
          ['Weight', 'น้ำหนัก', 'W = mg'],
          ['Static friction', 'แรงเสียดทานสถิต', 'f ≤ μs N'],
          ['Kinetic friction', 'แรงเสียดทานจลน์', 'f = μk N'],
        ]],
        ['inclined-planes', [
          ['Parts of weight', 'องค์ประกอบของน้ำหนัก', 'along mg sin θ,   into mg cos θ', 'ตามพื้นเอียง mg sin θ,   ตั้งฉาก mg cos θ'],
          ['Smooth slope', 'พื้นเอียงลื่น', 'a = g sin θ'],
          ['Rough, sliding down', 'พื้นฝืด ไถลลง', 'a = g(sin θ − μk cos θ)'],
          ['Rough, sliding up', 'พื้นฝืด ไถลขึ้น', 'a = −g(sin θ + μk cos θ)'],
          ['About to slip', 'เริ่มจะไถล', 'tan θ = μs'],
        ]],
        ['projectile-motion', [
          ['Launch speed parts', 'องค์ประกอบความเร็วต้น', 'uₓ = u cos θ,   uᵧ = u sin θ'],
          ['Time in the air', 'เวลาลอย', 'T = 2u sin θ / g'],
          ['Greatest height', 'ความสูงสูงสุด', 'H = u² sin² θ / 2g'],
          ['Range', 'พิสัย', 'R = u² sin 2θ / g'],
        ]],
        ['circular-motion', [
          ['Period, frequency', 'คาบ ความถี่', 'T = 1/f'],
          ['Angular speed', 'อัตราเร็วเชิงมุม', 'ω = 2π/T = 2πf'],
          ['Speed', 'อัตราเร็ว', 'v = ωr = 2πr/T'],
          ['Centripetal acceleration', 'ความเร่งสู่ศูนย์กลาง', 'a = v²/r = ω²r'],
          ['Centripetal force', 'แรงสู่ศูนย์กลาง', 'F = mv²/r = mω²r'],
          ['Vertical circle', 'วงกลมแนวดิ่ง', 'bottom T − mg = mv²/r,   top T + mg = mv²/r', 'ล่างสุด T − mg = mv²/r,   บนสุด T + mg = mv²/r'],
          ['Slowest speed over the top', 'อัตราเร็วต่ำสุดที่จุดบน', 'v = √(gr)'],
          ['Conical pendulum', 'ลูกตุ้มกรวย', 'tan θ = v² / rg'],
        ]],
        ['moments', [
          ['Moment', 'โมเมนต์', 'M = F × d   (N·m)'],
          ['Balance', 'สมดุล', 'ΣF = 0,   ΣM = 0'],
          ["Lami's theorem", 'ทฤษฎีของลามี', 'F₁ / sin α = F₂ / sin β = F₃ / sin γ'],
        ]],
        ['work-and-energy', [
          ['Work', 'งาน', 'W = Fs cos θ   (J)'],
          ['Kinetic energy', 'พลังงานจลน์', 'KE = ½mv²'],
          ['Potential energy', 'พลังงานศักย์โน้มถ่วง', 'PE = mgh'],
          ['Elastic energy', 'พลังงานศักย์ยืดหยุ่น', 'PE = ½kx²'],
          ['Conservation', 'การอนุรักษ์', 'KE₁ + PE₁ + W_other = KE₂ + PE₂'],
          ['Power', 'กำลัง', 'P = W/t = Fv   (W)'],
          ['Efficiency', 'ประสิทธิภาพ', 'useful out / total in × 100%', 'พลังงานที่ใช้ได้ / พลังงานที่ใส่ × 100%'],
        ]],
        ['momentum', [
          ['Momentum', 'โมเมนตัม', 'p = mv   (kg·m/s)'],
          ['Impulse', 'การดล', 'FΔt = Δp = mv − mu'],
          ['Conservation', 'การอนุรักษ์', 'm₁u₁ + m₂u₂ = m₁v₁ + m₂v₂'],
        ]],
      ]],
      ['M.5', [
        ['harmonic-motion', [
          ['Frequency', 'ความถี่', 'f = 1/T,   ω = 2πf = 2π/T'],
          ['Condition', 'เงื่อนไข', 'a = −ω²x'],
          ['Position', 'การกระจัด', 'x = A sin(ωt + φ)'],
          ['Velocity', 'ความเร็ว', 'v = ωA cos(ωt + φ),   v = ω√(A² − x²)'],
          ['Acceleration', 'ความเร่ง', 'a = −ω²A sin(ωt + φ)'],
        ]],
        ['springs-and-pendulums', [
          ["Hooke's law", 'กฎของฮุก', 'F = −kx'],
          ['Mass on a spring', 'มวลติดสปริง', 'ω = √(k/m),   T = 2π√(m/k)'],
          ['Simple pendulum', 'ลูกตุ้มอย่างง่าย', 'ω = √(g/L),   T = 2π√(L/g)'],
          ['Energy', 'พลังงาน', '½kA² = ½mv² + ½kx²'],
        ]],
        ['wave-speed', [
          ['Wave speed', 'อัตราเร็วคลื่น', 'v = λ/T = fλ'],
          ['On a string', 'คลื่นในเส้นเชือก', 'v = √(T/μ)'],
          ['Phase difference', 'ความต่างเฟส', 'Δφ = 2π × (path gap) / λ', 'Δφ = 2π × (ผลต่างระยะทาง) / λ'],
        ]],
        ['standing-waves', [
          ['Refraction', 'การหักเห', 'sin θ₁ / sin θ₂ = v₁ / v₂ = λ₁ / λ₂'],
          ['String fixed at both ends', 'เชือกตรึงสองปลาย', 'L = nλ/2,   fₙ = nv/2L,   n = 1, 2, 3, …'],
        ]],
        ['interference', [
          ['Double slit, bright', 'สลิตคู่ แถบสว่าง', 'd sin θ = nλ,   n = 0, 1, 2, …'],
          ['Double slit, dark', 'สลิตคู่ แถบมืด', 'd sin θ = (n − ½)λ,   n = 1, 2, 3, …'],
          ['Stripe spacing', 'ระยะห่างแถบสว่าง', 'Δx = λL/d,   sin θ ≈ tan θ = x/L'],
          ['Single slit, dark', 'สลิตเดี่ยว แถบมืด', 'a sin θ = nλ,   central width = 2λL/a', 'a sin θ = nλ,   ความกว้างแถบกลาง = 2λL/a'],
          ['Grating', 'เกรตติง', 'd sin θ = nλ,   d = 1/(lines per metre),   n ≤ d/λ', 'd sin θ = nλ,   d = 1/(จำนวนช่องต่อเมตร),   n ≤ d/λ'],
        ]],
        ['mirrors-and-lenses', [
          ['Index and Snell', 'ดัชนีหักเหและสเนลล์', 'n = c/v,   n₁ sin θ₁ = n₂ sin θ₂'],
          ['Apparent depth', 'ความลึกปรากฏ', 'real depth × (n viewer / n object)', 'ความลึกจริง × (n ฝั่งผู้มอง / n ฝั่งวัตถุ)'],
          ['Critical angle', 'มุมวิกฤต', 'sin θc = n₂/n₁,   n₁ > n₂'],
          ['Mirror and lens', 'กระจกและเลนส์', "1/f = 1/s + 1/s′"],
          ['Magnification', 'กำลังขยาย', "M = −s′/s = h′/h"],
        ]],
        ['sound-level', [
          ['Speed of sound', 'อัตราเร็วเสียง', 'v ≈ 331 + 0.6t'],
          ['Intensity', 'ความเข้มเสียง', 'I = P/A = P/(4πr²)'],
          ['Sound level', 'ระดับเสียง', 'β = 10 log (I/I₀),   I₀ = 10⁻¹² W/m²'],
          ['Difference', 'ผลต่างระดับเสียง', 'β₂ − β₁ = 10 log (I₂/I₁) = 20 log (r₁/r₂)'],
          ['Echo', 'เสียงสะท้อน', 'distance = vt/2', 'ระยะทาง = vt/2'],
        ]],
        ['beats-and-doppler', [
          ['Pipe closed at one end', 'ท่อปลายปิดหนึ่งด้าน', 'L = nλ/4,   fₙ = nv/4L,   n = 1, 3, 5, …'],
          ['Pipe open at both ends', 'ท่อปลายเปิดสองด้าน', 'L = nλ/2,   fₙ = nv/2L,   n = 1, 2, 3, …'],
          ['Beats', 'บีตส์', 'f beat = |f₁ − f₂|,   pitch = (f₁ + f₂)/2', 'f บีตส์ = |f₁ − f₂|,   เสียงที่ได้ยิน = (f₁ + f₂)/2'],
          ['Doppler', 'ดอปเพลอร์', "f′ = f (v ± v listener) / (v ∓ v source)", "f′ = f (v ± v ผู้ฟัง) / (v ∓ v แหล่งกำเนิด)"],
          ['Shock wave', 'คลื่นกระแทก', 'sin θ = v/vₛ,   Mach = vₛ/v'],
        ]],
        ['elasticity', [
          ['Stress, strain', 'ความเค้น ความเครียด', 'σ = F/A (Pa),   ε = ΔL/L₀'],
          ["Young's modulus", 'มอดุลัสของยัง', 'Y = σ/ε = FL₀/(AΔL)'],
          ['Spring constant of a rod', 'ค่านิจสปริงของแท่ง', 'k = YA/L₀'],
          ['Energy stored', 'พลังงานสะสม', '½FΔL,   per volume ½σε', '½FΔL,   ต่อปริมาตร ½σε'],
          ['Safety factor', 'ค่าความปลอดภัย', 'breaking stress / working stress', 'ความเค้นแตกหัก / ความเค้นใช้งาน'],
        ]],
        ['density-and-pressure', [
          ['Density', 'ความหนาแน่น', 'ρ = m/V   (kg/m³)'],
          ['Relative density', 'ความหนาแน่นสัมพัทธ์', 'ρ / ρ water', 'ρ / ρ น้ำ'],
          ['Pressure', 'ความดัน', 'P = F/A   (Pa)'],
          ['In a liquid', 'ความดันในของเหลว', 'gauge ρgh,   absolute P₀ + ρgh', 'เกจ ρgh,   สัมบูรณ์ P₀ + ρgh'],
          ['U-tube', 'หลอดรูปตัวยู', 'ρ₁h₁ = ρ₂h₂'],
          ['Pascal', 'พาสคัล', 'F₁/A₁ = F₂/A₂,   A₁d₁ = A₂d₂'],
          ['Force on a dam', 'แรงดันเขื่อน', 'F = ½ρgH² × width', 'F = ½ρgH² × ความกว้าง'],
        ]],
      ]],
    ],
    chemistry: [
      ['M.5', [
        ['reading-symbols', [
          ['One symbol', 'สัญลักษณ์หนึ่งตัว', 'top = mass number A,  bottom = atomic number Z,  right = charge', 'บน = เลขมวล A,  ล่าง = เลขอะตอม Z,  ขวา = ประจุ'],
          ['Neutrons', 'จำนวนนิวตรอน', 'n = A − Z'],
        ]],
        ['atomic-mass', [
          ['Atomic mass unit', 'หน่วยมวลอะตอม', '1 amu = 1/12 of one ¹²C atom = 1.66 × 10⁻²⁴ g', '1 amu = 1/12 ของอะตอม ¹²C = 1.66 × 10⁻²⁴ g'],
          ['Mass of one atom', 'มวลหนึ่งอะตอม', 'atomic mass (amu) × 1.66 × 10⁻²⁴ g', 'มวลอะตอม (amu) × 1.66 × 10⁻²⁴ g'],
          ['Average atomic mass', 'มวลอะตอมเฉลี่ย', 'Σ (% × isotope mass) ÷ 100', 'Σ (% × มวลไอโซโทป) ÷ 100'],
          ['Molar mass', 'มวลโมเลกุล', 'Σ (number of atoms × mass of that atom)', 'Σ (จำนวนอะตอม × มวลอะตอมนั้น)'],
        ]],
        ['the-mole', [
          ['From grams', 'จากกรัม', 'mol = mass (g) ÷ molar mass (g/mol)', 'โมล = มวล (g) ÷ มวลต่อโมล (g/mol)'],
          ['From particles', 'จากจำนวนอนุภาค', 'mol = particles ÷ 6.02 × 10²³', 'โมล = จำนวนอนุภาค ÷ 6.02 × 10²³'],
          ['From gas volume at STP', 'จากปริมาตรแก๊สที่ STP', 'mol = volume (L) ÷ 22.4', 'โมล = ปริมาตร (L) ÷ 22.4'],
          ['Molar mass of a gas', 'มวลต่อโมลของแก๊ส', 'density at STP (g/L) × 22.4 L/mol', 'ความหนาแน่นที่ STP (g/L) × 22.4 L/mol'],
        ]],
        ['chemical-formulas', [
          ['Percent by mass', 'ร้อยละโดยมวล', 'atoms × atom mass ÷ molar mass × 100', 'จำนวนอะตอม × มวลอะตอม ÷ มวลโมเลกุล × 100'],
          ['Empirical formula', 'สูตรอย่างง่าย', 'moles = mass ÷ atom mass, then ÷ the smallest', 'โมล = มวล ÷ มวลอะตอม แล้ว ÷ ค่าน้อยสุด'],
          ['Molecular formula', 'สูตรโมเลกุล', 'n = molar mass ÷ empirical mass', 'n = มวลโมเลกุล ÷ มวลสูตรอย่างง่าย'],
        ]],
        ['concentration', [
          ['% w/w', '% w/w', 'mass of solute ÷ mass of solution × 100', 'มวลตัวละลาย ÷ มวลสารละลาย × 100'],
          ['% v/v', '% v/v', 'volume of solute ÷ volume of solution × 100', 'ปริมาตรตัวละลาย ÷ ปริมาตรสารละลาย × 100'],
          ['% w/v', '% w/v', 'solute (g) ÷ solution (mL) × 100', 'ตัวละลาย (g) ÷ สารละลาย (mL) × 100'],
          ['ppm, ppb', 'ppm, ppb', 'solute (mg or µg) ÷ solution (L)', 'ตัวละลาย (mg หรือ µg) ÷ สารละลาย (L)'],
          ['Molarity (M)', 'โมลาริตี (M)', 'mol of solute ÷ L of solution', 'โมลตัวละลาย ÷ ลิตรสารละลาย'],
          ['Molality (m)', 'โมแลลิตี (m)', 'mol of solute ÷ kg of solvent', 'โมลตัวละลาย ÷ กิโลกรัมตัวทำละลาย'],
          ['Mole fraction (X)', 'เศษส่วนโมล (X)', 'mol of that part ÷ total mol', 'โมลของส่วนนั้น ÷ โมลรวม'],
          ['Percent to molarity', 'จากร้อยละเป็นโมลาริตี', 'M = 10 × % by mass × density (g/mL) ÷ molar mass', 'M = 10 × % โดยมวล × ความหนาแน่น (g/mL) ÷ มวลต่อโมล'],
        ]],
        ['making-solutions', [
          ['Moles of solute', 'โมลตัวละลาย', 'mol = C (mol/L) × V (L)'],
          ['From a pure substance', 'จากสารบริสุทธิ์', 'g / molar mass = CV', 'กรัม / มวลต่อโมล = CV'],
          ['Dilution', 'การเจือจาง', 'C₁V₁ = C₂V₂'],
          ['Mixing', 'การผสม', 'C₁V₁ + C₂V₂ = CV'],
        ]],
        ['solubility', [
          ['Heat of solution', 'ความร้อนของการละลาย', 'ΔH solution = ΔH₁ + ΔH₂ + ΔH₃', 'ΔH สารละลาย = ΔH₁ + ΔH₂ + ΔH₃'],
          ['Ionic solid in water', 'ของแข็งไอออนิกในน้ำ', 'ΔH solution = lattice energy + hydration energy', 'ΔH สารละลาย = พลังงานแลตทิซ + พลังงานไฮเดรชัน'],
          ["Henry's law", 'กฎของเฮนรี', 'C = kP'],
        ]],
        ['colligative-effects', [
          ['Vapour pressure (Raoult)', 'ความดันไอ (ราอูลต์)', 'P = X solvent × P pure solvent', 'P = X ตัวทำละลาย × P ตัวทำละลายบริสุทธิ์'],
          ['Boiling rise', 'จุดเดือดที่เพิ่ม', 'ΔTb = Kb × m'],
          ['Freezing drop', 'จุดเยือกแข็งที่ลด', 'ΔTf = Kf × m'],
          ['Ionic solute', 'ตัวละลายไอออนิก', 'ΔTf ≈ number of particles × Kf × m', 'ΔTf ≈ จำนวนอนุภาค × Kf × m'],
          ['Unknown molar mass', 'หามวลต่อโมล', 'Kf × solute (g) × 1000 ÷ (water (g) × ΔTf)', 'Kf × ตัวละลาย (g) × 1000 ÷ (น้ำ (g) × ΔTf)'],
        ]],
      ]],
    ],
  };
  if (typeof module !== 'undefined') module.exports = SHEET;
  if (typeof document === 'undefined') return;

  const NAMES = { math: ['Math', 'calculator'], physics: ['Physics', 'atom'], chemistry: ['Chemistry', 'flask'] };
  // a formula is plain text with optional matrices; it is escaped here, not run through the Markdown rules
  const matrix = s => mdEsc(s).replace(/\{mx:([^}]*)\}/g, (_, m) => mdMx(m.split(';').map(r => r.trim().split(/\s+/))));
  // two or more spaces after a comma start a new piece, so a long row wraps between formulas and never starts with a gap
  const draw = f => f.split('\n').map(line => '<span class="fxl">' + line.trim().replace(/(?<!,)\s{2,}/g, ' ').split(/(?<=,)\s{2,}/).map(p => '<span>' + matrix(p) + '</span>').join('') + '</span>').join('');
  function show() {
    const sub = Object.hasOwn(SHEET, location.hash.slice(1)) ? location.hash.slice(1) : 'math';
    $$('.tabs [data-sub]').forEach(a => a.classList.toggle('on', a.dataset.sub === sub));
    $$('#tree a[href^="formulas.html"]').forEach(a => a.classList.toggle('on', a.getAttribute('href') === `formulas.html#${sub}`));
    $('#fcrumb').textContent = tr(`Coder › Academic › Formula › ${NAMES[sub][0]}`);
    $('#fmain').innerHTML = `<h1>${tr(NAMES[sub][0] + ' formula')}</h1><p class="lead">${tr('Formulas from the M.4 and M.5 chapters. A chapter name opens its lesson.')}</p>` + SHEET[sub].map(([yr, chapters]) => `<h3 class="wh">${yr}</h3>` + chapters.map(([ch, rows]) => {
      const x = all.find(a => slug(a.g) === sub && slug(a.n) === ch);
      return `<section class="fxs"><h4><a href="${href(x.g, x.n)}">${esc(x.n)}</a></h4>${rows.map(([en, thai, f, fThai]) => `<div class="fxr" translate="no"><span class="fxn">${mdEsc(LANG === 'th' ? thai : en)}</span><div class="fxf">${draw(LANG === 'th' && fThai ? fThai : f)}</div></div>`).join('')}</section>`;
    }).join('')).join('');
    $('.view').scrollTop = 0;
  }
  addEventListener('hashchange', show);
  show();
})();

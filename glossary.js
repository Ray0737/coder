// Glossary: school terms in English and Thai, each linking to its chapter. One line per term: English | Thai | meaning | ความหมาย | class/chapter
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
    list.innerHTML = hit.length ? hit.map(t => `<a class="grow" href="${pathById(t.ch)}"><span><b>${esc(t.en)}</b><em>${t.th}</em></span><span>${esc(thai ? t.dth : t.den)}</span><i>${esc(tr(names[t.ch]))}</i></a>`).join('')
      : `<p class="note wide">${tr('No terms match.')}</p>`;
  };
  document.getElementById('gfind').oninput = e => paint(e.target.value);
  paint('');
}

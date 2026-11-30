// Thai for Playground, Neural network playground and Neural network comparison. Adds to th.js.
Object.assign(TH, {
  // ---- playground hub
  'Pick something to play with': 'เลือกของมาลองเล่น',
  'Neural network playground': 'ลองเล่น Neural network',
  'Train a small network in your browser and watch it learn': 'train network ตัวเล็กใน browser แล้วดูมันเรียนรู้',
  'Neural network comparison': 'เปรียบเทียบ Neural network',
  'Put two types of model side by side and compare them': 'วาง model สองแบบข้างกันแล้วเปรียบเทียบ',
  'More coming soon': 'จะมีเพิ่มเร็ว ๆ นี้',
  'New things to play with will show up here': 'ของเล่นใหม่จะมาอยู่ตรงนี้',

  // ---- neural network playground
  'Train a small neural network and watch it learn. Orange is negative, blue is positive.': 'train neural network ตัวเล็กแล้วดูมันเรียนรู้ สีส้มคือค่าลบ สีน้ำเงินคือค่าบวก',
  'Play': 'เล่น', 'Pause': 'หยุดชั่วคราว', 'Play or pause': 'เล่นหรือหยุด', 'Step one epoch': 'เดินหน้าหนึ่ง epoch', 'Step': 'ทีละขั้น',
  'Stop at epoch': 'หยุดที่ epoch', 'No limit': 'ไม่จำกัด', 'no limit': 'ไม่จำกัด', 'Speed': 'ความเร็ว',
  'Learning rate': 'Learning rate (อัตราการเรียนรู้)', 'Activation': 'Activation (ฟังก์ชันกระตุ้น)', 'Reg. rate': 'Reg. rate',
  'None': 'ไม่ใช้', 'Data': 'Data (ข้อมูล)', 'Problem': 'โจทย์',
  'Ratio of training to test': 'สัดส่วน training ต่อ test', 'Noise': 'Noise (สัญญาณรบกวน)', 'Regenerate data': 'สุ่มข้อมูลใหม่',
  'Network': 'Network', 'Hidden layers': 'Hidden layers (ชั้นซ่อน)', 'Remove a hidden layer': 'ลบ hidden layer', 'Add a hidden layer': 'เพิ่ม hidden layer',
  'Remove neuron': 'ลบ neuron', 'Add neuron': 'เพิ่ม neuron',
  'negative to positive': 'จากลบไปบวก', 'Thicker line means a larger weight': 'เส้นหนาคือ weight มาก', "Small square is the neuron's bias": 'สี่เหลี่ยมเล็กคือ bias ของ neuron',
  'Output': 'ผลลัพธ์', 'Test loss': 'Test loss', 'Show test data': 'แสดง test data', 'Discretize output': 'แบ่งผลลัพธ์เป็นขั้น', 'Show weight values on lines': 'แสดงค่า weight บนเส้น',
  'Hover a neuron to see what it detects on the big picture. Click a feature to turn it on or off. Click a line to type in a weight. Simulation based on <a href="https://github.com/tensorflow/playground" target="_blank" rel="noopener">TensorFlow Playground</a> by Daniel Smilkov and Shan Carter, Apache 2.0.': 'ชี้ที่ neuron เพื่อดูว่ามันจับอะไรได้บนภาพใหญ่ กดที่ feature เพื่อเปิดหรือปิด กดที่เส้นเพื่อพิมพ์ค่า weight การจำลองอ้างอิงจาก <a href="https://github.com/tensorflow/playground" target="_blank" rel="noopener">TensorFlow Playground</a> โดย Daniel Smilkov และ Shan Carter, Apache 2.0',
  'Circle': 'วงกลม', 'Two clusters': 'สองกลุ่ม', 'Spiral': 'ก้นหอย', 'Plane': 'ระนาบ', 'Six peaks': 'หกยอด',
  'Input layer': 'Input layer (ชั้นรับข้อมูล)', 'Output layer': 'Output layer (ชั้นผลลัพธ์)', 'features': 'features', 'prediction': 'คำทำนาย', 'predicted value': 'ค่าที่ทำนาย',
  'Network output': 'ผลลัพธ์ของ network', 'Test': 'Test', 'Class −1': 'กลุ่ม −1', 'Class +1': 'กลุ่ม +1',

  // ---- comparison page
  'Comparison': 'เปรียบเทียบ',
  'Compare models side by side: same task, different architectures': 'เปรียบเทียบ model แบบเคียงกัน: งานเดียวกัน สถาปัตยกรรมต่างกัน',
  'Key takeaway': 'ประเด็นสำคัญ', 'Head-to-head': 'ตัวต่อตัว', 'About the data': 'เกี่ยวกับข้อมูล',
  'MNIST is the classic test of 70,000 handwritten digits. The figures follow the EASE AI comparison arena. Treat every number as a guide: your own results will differ with the settings you choose.': 'MNIST คือชุดทดสอบคลาสสิกของตัวเลขเขียนมือ 70,000 ภาพ ตัวเลขอ้างอิงจาก EASE AI comparison arena ให้ถือเป็นแนวทางเท่านั้น ผลของคุณจะต่างไปตามค่าที่เลือก',
  'MNIST database on Wikipedia': 'ฐานข้อมูล MNIST บน Wikipedia', 'The original MNIST page (Yann LeCun)': 'หน้า MNIST ต้นฉบับ (Yann LeCun)', 'Digit Recognizer on Kaggle': 'Digit Recognizer บน Kaggle', 'MNIST mirror on GitHub': 'สำเนา MNIST บน GitHub', 'EASE AI comparison arena (source of the figures)': 'EASE AI comparison arena (ที่มาของตัวเลข)',
  'How it works': 'ทำงานยังไง', 'Parameters': 'Parameters', 'Layers': 'Layers', 'Train time': 'เวลา train', 'MNIST accuracy': 'ความแม่นบน MNIST', 'Not a classifier': 'ไม่ใช่ classifier', 'Strengths': 'จุดแข็ง', 'Weaknesses': 'จุดอ่อน', 'Best for': 'เหมาะกับ', 'higher': 'สูงกว่า', 'Equal': 'เท่ากัน', 'Accuracy gap': 'ส่วนต่างความแม่น', 'n/a': 'ไม่มี',
  'Classifiers': 'Classifier (ตัวจำแนก)', 'Sequence Models': 'Sequence model (ข้อมูลลำดับ)', 'Generative Models': 'Generative model (สร้างข้อมูล)',
  'Classifier': 'Classifier', 'Sequence': 'Sequence', 'Generative': 'Generative',
});

TH_RE.push(
  [/^of ([\d,]+)$/, (tr, m, n) => `จาก ${n}`],
  [/^Hidden layer (\d+)$/, (tr, m, n) => `Hidden layer ${n}`],
  [/^(\d+) neurons?$/, (tr, m, n) => `${n} neuron`],
  [/^Turn (on|off) (.*)$/, (tr, m, d, n) => `${d === 'on' ? 'เปิด' : 'ปิด'} ${n}`],
  [/^([\d.]+) points in favour of (.*)$/, (tr, m, p, n) => `${n} นำอยู่ ${p} จุด`],
);

// longer text of the comparison page, laid over compare.js's English by model name
window.TH_COMPARE = {
  same: a => `ทั้งสองฝั่งคือ ${a} เลือก model อื่นในฝั่งหนึ่งเพื่อเปรียบเทียบ`,
  summary: (A, B, a, b) => {
    const acc = a.a === null || b.a === null ? 'ความแม่นบน MNIST ใช้กับ classifier เท่านั้น จึงมีฝั่งที่ไม่มีคะแนน'
      : a.a === b.a ? `${A} และ ${B} ได้คะแนนบน MNIST เท่ากัน (${a.a}%)`
      : a.a > b.a ? `${A} ได้คะแนนบน MNIST สูงกว่า คือ ${a.a}% เทียบกับ ${b.a}%` : `${B} ได้คะแนนบน MNIST สูงกว่า คือ ${b.a}% เทียบกับ ${a.a}%`;
    return `${acc} การ train ใช้ ${a.t} สำหรับ ${A} และ ${b.t} สำหรับ ${B} เลือก ${A} เมื่อต้องการ: ${a.b} เลือก ${B} เมื่อต้องการ: ${b.b}`;
  },
  take: {
    'MLP|CNN': 'CNN ชนะเรื่องรูปภาพ เพราะการใช้ weight ร่วมกันและการมองเฉพาะบริเวณใช้ประโยชน์จากโครงสร้างเชิงพื้นที่ MLP มองทุก pixel แยกกันโดยไม่รู้จักเพื่อนบ้าน แต่กับข้อมูลแบบตาราง MLP อาจดีกว่า เพราะไม่มีโครงสร้างเชิงพื้นที่ให้ใช้',
    'Simple RNN|LSTM': 'LSTM ชนะ RNN ธรรมดาเพราะ gate ช่วยเก็บข้อมูลได้ยาว ขณะที่ RNN ธรรมดาลืม แลกกับ parameter ประมาณสี่เท่าและ train ช้ากว่า',
    'LSTM|Transformer': 'Transformer อ่านทุกตำแหน่งพร้อมกัน จึง train แบบขนานและเก็บบริบทได้ทั้ง input ส่วน LSTM เดินทีละขั้น Transformer ต้องการข้อมูลและหน่วยความจำมากกว่ามากจึงจะคุ้ม งานเล็กอย่าง MNIST ใช้ LSTM มักเพียงพอ',
    'VAE|GAN': 'VAE ให้ผลลื่นและเสถียรแต่ภาพเบลอเล็กน้อย GAN ให้ภาพคมกว่าแต่ train ยากกว่ามาก เพราะ generator กับ discriminator เสียสมดุลได้ GAN ไม่ได้ถูกให้คะแนนแบบ classifier จึงไม่มีแถบความแม่นที่นี่',
    'Logistic Regression|MLP': 'Logistic regression ขีดได้แค่เส้นแบ่งตรง จึงได้สูงสุดราว 92% บน MNIST hidden layer ช่วยให้ MLP ดัดเส้นแบ่งได้และไปถึงราว 97% แลกกับ parameter ประมาณ 30 เท่า',
  },
  models: {
    'Logistic Regression': { how: 'คูณทุก pixel ด้วย weight บวกกันพร้อม bias แล้วบีบผลรวมด้วย sigmoid (หรือ softmax สำหรับตัวเลข 10 ตัว) ให้เป็นความน่าจะเป็น การ train ขยับ weight ทีละนิดให้กลุ่มที่ถูกได้คะแนนสูงขึ้น มีชั้นเดียว เส้นแบ่งระหว่างสองกลุ่มจึงเป็นเส้นตรงเสมอ',
      s: ['train เร็วมาก', 'อธิบายได้ทั้งหมด', 'เป็น baseline ที่ดี'], w: ['แบ่งได้แค่เส้นตรง', 'เรียนรู้ XOR ไม่ได้', 'underfit กับข้อมูลซับซ้อน'], b: 'ข้อมูลที่แบ่งด้วยเส้นตรงได้, baseline, งานที่ต้องอธิบายได้' },
    'SVM': { how: 'หาเส้นที่แยกกลุ่มโดยมีช่องว่างกว้างที่สุด เรียกว่า margin มีแค่จุดที่อยู่ใกล้ช่องว่างที่สุด (support vector) ที่ตัดสินว่าเส้นอยู่ตรงไหน kernel ยกข้อมูลไปมิติสูงขึ้นได้ การตัดแบบแบนในมิตินั้นจึงกลายเป็นเส้นโค้งในพื้นที่เดิม',
      s: ['margin กว้างสุด ทนทาน', 'kernel trick สำหรับข้อมูลไม่เชิงเส้น', 'ใช้ได้กับข้อมูลน้อย'], w: ['ช้ากับข้อมูลใหญ่', 'จูน kernel/C ยาก', 'ปกติไม่ให้ความน่าจะเป็น'], b: 'ข้อมูลน้อย, ข้อมูลมิติสูง, จำแนกข้อความ' },
    'Decision Tree': { how: 'ถามคำถามใช่หรือไม่ต่อกันทีละ feature เช่น pixel หนึ่งมากกว่า 5 ไหม แต่ละคำถามแบ่งข้อมูลเป็นสองส่วน และต้นไม้เลือกคำถามที่ทำให้สองกลุ่มบริสุทธิ์สุด ไล่คำตอบจากบนลงถึงใบจะได้กลุ่ม ต้นไม้ลึกขึ้นจับรายละเอียดได้มากขึ้นแต่เริ่มท่องจำ',
      s: ['อธิบายได้ทั้งหมด (if-then)', 'ไม่ต้อง scale ข้อมูล', 'รับข้อมูลหลายชนิดได้'], w: ['overfit ง่าย', 'ตัดได้แค่ตามแกน', 'ไม่เสถียร (ข้อมูลเปลี่ยนนิดเดียวก็เปลี่ยน)'], b: 'Explainable AI, ข้อมูลตาราง, หาว่า feature ไหนสำคัญ' },
    'KNN': { how: 'ไม่มีการ train แค่เก็บตัวอย่างทั้งหมดไว้ จะจำแนกจุดใหม่ก็วัดระยะไปทุกจุดที่เก็บไว้ เอา K จุดที่ใกล้สุด (ที่นี่ K = 3) มาโหวต กลุ่มเสียงข้างมากชนะ คำตอบจึงขึ้นกับว่าเพื่อนบ้านคือใคร และการทำนายทุกครั้งต้องค้นทั้ง dataset',
      s: ['ไม่ต้อง train', 'ง่ายและเข้าใจได้ทันที', 'เส้นแบ่งโค้งได้'], w: ['ช้าตอนทำนาย', 'ต้องเก็บข้อมูลทั้งหมดในหน่วยความจำ', 'แพ้ข้อมูลมิติสูง (curse of dimensionality)'], b: 'ข้อมูลน้อย, ทำต้นแบบ, ระบบแนะนำ' },
    'MLP': { how: 'ซ้อนชั้นของ neuron โดยทุก neuron ต่อกับทุก neuron ในชั้นถัดไป แต่ละตัวรวมผลคูณของ input แล้วส่งผ่าน activation เช่น ReLU ทำให้ network ดัดเส้นแบ่งได้ จากนั้น backpropagation ปรับ weight ทั้งหมดให้ error เล็กลง ภาพถูกแผ่เป็นรายการยาวก่อน ตำแหน่งของ pixel จึงหายไป',
      s: ['ประมาณฟังก์ชันใด ๆ ได้', 'เรียนรู้เส้นแบ่งโค้ง', 'รากฐานของ deep learning'], w: ['ไม่รู้จักตำแหน่งเชิงพื้นที่', 'parameter เยอะเมื่อใช้กับภาพ', 'ต่อครบทุกเส้น จึงไม่คุ้ม'], b: 'ข้อมูลตาราง, จำแนกแบบไม่เชิงเส้น, ประมาณฟังก์ชัน' },
    'CNN': { how: 'เลื่อน filter ขนาดเล็กไปทั่วภาพ และใช้ weight ของ filter เดิมทุกตำแหน่ง จึงเจอขอบได้ไม่ว่าอยู่ตรงไหน pooling ย่อผลและเก็บสัญญาณที่แรงสุด ชั้นแรกเห็นขอบ ชั้นหลังเห็นชิ้นส่วน และชั้น fully connected สุดท้ายเปลี่ยนเป็นกลุ่ม การใช้ filter ซ้ำคือเหตุที่ใช้ parameter น้อยมาก',
      s: ['รู้จักตำแหน่งเชิงพื้นที่', 'ใช้ weight ร่วมกันจึงคุ้ม', 'วัตถุเลื่อนตำแหน่งก็ยังจำได้'], w: ['ต้องมี input เชิงพื้นที่', 'บริเวณที่มองเห็นมีขนาดตายตัว', 'ไม่ดีกับข้อมูลลำดับ'], b: 'รูปภาพ, ข้อมูลเชิงพื้นที่, frame วิดีโอ' },
    'Simple RNN': { how: 'อ่าน input ทีละขั้นและเก็บ hidden state ที่ป้อนกลับเข้าตัวเอง ทุกขั้นจึงเห็นทั้ง input ใหม่และสรุปของทุกอย่างก่อนหน้า ใช้ weight ชุดเดิมทุกขั้น นั่นคือ loop การเรียนรู้ต้องย้อนผ่านทุกขั้นและสัญญาณจางลงระหว่างทาง จึงลืมสิ่งที่เกิดไกลออกไป',
      s: ['รับความยาวไม่เท่ากันได้', 'ใช้ weight ร่วมตลอดเวลา', 'โครงสร้างง่าย'], w: ['vanishing gradient', 'ลืมข้อมูลระยะไกล', 'ทำทีละขั้น train ช้า'], b: 'ลำดับสั้น, time series ง่าย ๆ' },
    'LSTM': { how: 'RNN ที่มีเลนความจำ cell state วิ่งตลอดลำดับ และ gate สามตัว (forget, input, output) ตัดสินว่าจะลบอะไร เขียนอะไร และแสดงอะไร เพราะ cell state ถูกแก้ทีละนิดในแต่ละขั้น ข้อมูลและสัญญาณการเรียนรู้จึงอยู่รอดได้หลายขั้น ซึ่งแก้อาการลืมของ RNN ธรรมดา',
      s: ['จำระยะยาว', 'gate กัน gradient หาย', 'cell state เป็นทางด่วน'], w: ['parameter มากกว่า RNN 4 เท่า', 'ยังทำทีละขั้น', 'เขียนเองซับซ้อน'], b: 'ลำดับยาว, ข้อความ, เสียงพูด, แต่งดนตรี' },
    'GRU': { how: 'LSTM ที่เบาลง รวมความจำกับ hidden state และใช้ gate แค่สองตัว: update ตัดสินว่าเก็บความจำเก่าแค่ไหน และ reset ตัดสินว่าใช้อดีตแค่ไหนตอนเขียนเนื้อหาใหม่ gate น้อยลงคือ parameter น้อยลงและ train เร็วขึ้น โดยความแม่นมักใกล้ LSTM',
      s: ['ง่ายกว่า LSTM (2 gate)', 'parameter น้อยกว่า', 'ประสิทธิภาพใกล้เคียง'], w: ['ไม่มี cell state แยก', 'อาจด้อยกว่ากับลำดับยาวมาก', 'ยังทำทีละขั้น'], b: 'เมื่อ LSTM ใหญ่เกินจำเป็น, ต้องการ train เร็ว' },
    'Transformer': { how: 'ไม่อ่านทีละขั้น self-attention ให้ทุกตำแหน่งมองทุกตำแหน่งอื่นพร้อมกันและชั่งว่าอันไหนสำคัญ แล้ว feed-forward network (FFN) ตัวเล็กประมวลผลแต่ละตำแหน่ง ซ้อน attention กับ FFN หลายบล็อก และใส่ข้อมูลตำแหน่งเพิ่ม เพราะ attention อย่างเดียวไม่รู้ลำดับ ทุกอย่างรันแบบขนาน จึง train ข้อมูลใหญ่ได้เร็ว',
      s: ['ประมวลผลแบบขนาน', 'attention มองได้ทั้งหมด', 'ไม่มี vanishing gradient'], w: ['ต้นทุน attention O(n²)', 'ต้องมี positional encoding', 'กินข้อมูลมาก'], b: 'NLP, แปลภาษา, งานที่ต้องโยงกันระยะไกล' },
    'Autoencoder': { how: 'encoder บีบ input เป็นรหัสเล็ก ๆ คือ latent vector z แล้ว decoder พยายามสร้างของเดิมกลับจากรหัสนั้นอย่างเดียว network ถูก train ให้ภาพที่สร้างตรงกับ input เพราะรหัสเล็กกว่าภาพมาก จึงเก็บได้แค่สิ่งสำคัญ เหตุนี้จึงใช้บีบอัดและลบ noise ได้',
      s: ['โครงสร้างง่าย', 'เหมาะกับการบีบอัด', 'ผลคงที่ (deterministic)'], w: ['latent space ไม่ลื่น', 'สุ่มสร้างข้อมูลใหม่ไม่ได้', 'ภาพที่สร้างกลับเบลอ'], b: 'ลดมิติ, ลบ noise, หาความผิดปกติ' },
    'VAE': { how: 'เหมือน autoencoder แต่ encoder ให้ค่าเฉลี่ย (μ) กับการกระจาย (σ) แทนจุดเดียว สุ่มรหัส z จากโค้งระฆังนั้น (z ~ N) แล้ว decoder สร้างจากรหัส loss ตัวที่สองคือ KL divergence คุมให้รหัสใกล้โค้งระฆังมาตรฐาน พื้นที่จึงลื่น และสุ่มรหัสใหม่เพื่อสร้างภาพใหม่ได้',
      s: ['latent space ลื่น', 'สุ่มสร้างข้อมูลใหม่ได้', 'มีหลักคณิตรองรับ'], w: ['ผลลัพธ์เบลอ', 'จูน KL divergence ยาก', 'คุณภาพการสร้างกลับต่ำกว่า'], b: 'สร้างแบบควบคุมได้, interpolation, ค้นหายา' },
    'GAN': { how: 'network สองตัวเล่นเกมกัน generator (G) เปลี่ยน noise สุ่มเป็นภาพปลอม และ discriminator (D) พยายามแยกปลอมจากจริง คำตัดสินของ D คือ feedback ที่ train G ให้หลอกได้ ขณะที่ D ก็จับของปลอมเก่งขึ้น เมื่อสองฝั่งสมดุล ของปลอมจาก G จะคมและสมจริง',
      s: ['ผลลัพธ์คมและสมจริง', 'เรียนรู้การกระจายที่ซับซ้อน', 'สร้างภาพได้ระดับแนวหน้า'], w: ['mode collapse', 'train ไม่เสถียร', 'ประเมินผลยาก'], b: 'สังเคราะห์ภาพ, super-resolution, style transfer' },
  },
};

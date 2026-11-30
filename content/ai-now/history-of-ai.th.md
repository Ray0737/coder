---
title: ประวัติของ AI
summary: จาก neuron เทียมตัวแรกปี 1943 ถึง coding agent ปี 2026
---

AI เก่ากว่า ChatGPT มาก ผ่านทั้งความหวังครั้งใหญ่ ปีที่เงียบเหงา และการก้าวกระโดดฉับพลัน

## ทศวรรษ 1940 ถึง 1950: จุดกำเนิดแนวคิด

ก่อนจะมีชื่อเรียก มีคนถามแล้วว่าเครื่องจักรคิดได้ไหม และเลียนแบบสมองด้วยหน่วยเปิดปิดง่าย ๆ ได้หรือเปล่า

| เมื่อไร | เกิดอะไรขึ้น | สำคัญอย่างไร |
|---|---|---|
| 1943 | McCulloch และ Pitts สร้างแบบจำลอง neuron | "neuron เทียม" ตัวแรกในรูปคณิตศาสตร์ |
| 1950 | Alan Turing ถามว่า "เครื่องจักรคิดได้ไหม" | เสนอสิ่งที่เรียกว่า Turing test |
| 1956 | การประชุมฤดูร้อนที่ Dartmouth | ชื่อ "artificial intelligence" เริ่มใช้ |
| 1958 | perceptron ของ Rosenblatt | เครื่องที่เรียนจากตัวอย่าง |

> [!more] เพิ่มเติม: Turing test
> บทความปี 1950 ของ Alan Turing เปลี่ยนคำถามยากอย่าง "เครื่องจักรคิดได้ไหม" ให้เป็นสิ่งที่ลองทำได้ คือ **imitation game** (เกมเลียนแบบ) กรรมการคุยผ่านข้อความกับผู้เล่นสองฝ่ายที่มองไม่เห็น ฝ่ายหนึ่งเป็นคน อีกฝ่ายเป็นเครื่อง ถ้ากรรมการแยกไม่ออกอย่างเชื่อถือได้ว่าใครเป็นใคร เครื่องถือว่าผ่าน
>
> ```
>             text only
> judge <───────────────> A: human?
>       <───────────────> B: machine?
>
> cannot tell them apart = the machine passes
> ```
>
> การทดสอบนี้วัดว่าเครื่อง **พูดเหมือน** คนได้ไหม ไม่ได้วัดว่ามันเข้าใจหรือเปล่า ข้อโต้แย้ง **Chinese room** (ห้องภาษาจีน, 1980) ของนักปรัชญา John Searle ชี้ประเด็นนี้ คนที่ทำตามคู่มือกฎอาจตอบเป็นภาษาจีนได้โดยไม่รู้ภาษาจีนเลย chatbot ทุกวันนี้มักดูเหมือนคนในการคุยสั้น ๆ แต่ยังผิดแบบที่คนไม่ผิด จึงมีการใช้ benchmark อื่นวัดความสามารถ
>
> [Turing test ใน Wikipedia](https://en.wikipedia.org/wiki/Turing_test) และ [Chinese room](https://en.wikipedia.org/wiki/Chinese_room)

```
inputs ──> multiply by weights ──> add up ──> above the line? ──> 1 or 0
```

สูตรเล็ก ๆ นี้ยังอยู่ใน network ทุกวันนี้ เพียงแต่ทำซ้ำหลายพันล้านครั้ง ดูต่อได้ที่บท MLP ในวิชา AI Development

> [!more] TL;DR
> ความฝันและ neuron เทียมตัวแรก

## ทศวรรษ 1960 ถึง 1990: กฎ กระแส และฤดูหนาว

AI ยุคนี้ส่วนใหญ่คือกฎที่คนเขียนเอง คำสัญญาไปเร็วกว่าผลงาน เงินสนับสนุนจึงหายไปสองรอบ ช่วงเงียบแบบนี้เรียกว่า **AI winter**

| เมื่อไร | เกิดอะไรขึ้น | สำคัญอย่างไร |
|---|---|---|
| 1966 | chatbot ชื่อ ELIZA | ใช้แค่กฎจับรูปแบบ แต่คนรู้สึกว่ามันเข้าใจ |
| กลางทศวรรษ 1970 | AI winter รอบแรก | งบถูกตัดหลังคำสัญญาที่ใหญ่เกินไป |
| ทศวรรษ 1980 | expert system (ระบบผู้เชี่ยวชาญ) | กฎ if-then หลายพันข้อถูกใช้ในธุรกิจ |
| 1986 | backpropagation เป็นที่รู้จักแพร่หลาย | วิธี train network หลายชั้นที่ใช้ได้จริง |
| ปลายทศวรรษ 1980 | AI winter รอบที่สอง | ดูแล expert system แพงเกินไป |
| 1997 | IBM Deep Blue ชนะ Garry Kasparov | คอมพิวเตอร์ชนะแชมป์หมากรุกโลก |
| 1998 | LeNet-5 อ่านตัวเลขลายมือ | CNN ยุคแรกที่ใช้งานจริง |

```
rules:     person writes   if "hello" in text: reply "Hi"
learning:  person gives examples, the machine finds the rule
```

> [!more] TL;DR
> กฎที่เขียนด้วยมือไปถึงขีดจำกัด

## ทศวรรษ 2000 ถึง 2020: ข้อมูล GPU และ deep learning

แนวคิดมีมานานแล้ว สิ่งที่เพิ่งมาถึงคือข้อมูลมหาศาลและการ์ดจอที่คำนวณได้เร็ว จากนั้น neural network ก็เริ่มชนะ

| เมื่อไร | เกิดอะไรขึ้น | สำคัญอย่างไร |
|---|---|---|
| 2009 | ชุดข้อมูล ImageNet | ภาพติดป้ายกำกับหลายล้านภาพให้เรียน |
| 2011 | IBM Watson ชนะ Jeopardy! และ Apple ออก Siri | AI ตอบคำถามต่อหน้าสาธารณะ |
| 2012 | AlexNet ชนะการแข่ง ImageNet | จุดเริ่มกระแส deep learning |
| 2014 | GAN | network ที่สร้างภาพใหม่ได้ |
| 2016 | AlphaGo ชนะ Lee Sedol | เคยคิดว่าหมากล้อมต้องรออีกหลายปี |
| 2017 | Transformer ("Attention Is All You Need") | โครงสร้างเบื้องหลัง language model ทุกวันนี้ |
| 2018 | BERT และ GPT รุ่นแรก | pretrain ครั้งเดียว ใช้ได้หลายงาน |
| 2020 | GPT-3 และ AlphaFold 2 | เขียนจาก prompt และทำนายรูปร่างโปรตีน |

```
more data + faster chips (GPU) + better designs
    = deep learning that works
```

> [!more] TL;DR
> แนวคิดเก่าได้เจอข้อมูลและความเร็วที่มากพอ แล้ว Transformer ก็ปูทางให้ทุกอย่างหลังจากนั้น

## สิ่งที่เราเรียนเกิดขึ้นเมื่อไร

หลายอย่างในบท Computer Vision และ AI Development เก่ากว่า chatbot มาก บางอย่างเก่ากว่าคอมพิวเตอร์ด้วยซ้ำ

### วิธีการ

| เมื่อไร | วิธีการ | บทเรียน |
|---|---|---|
| 1805 | least squares (Legendre) | การถดถอยเชิงเส้น |
| 1901 | PCA (Pearson) | การเรียนรู้แบบไม่มีผู้สอน |
| 1944 | Logistic regression (Berkson) | การจำแนกประเภท |
| 1957 | อัลกอริทึม k-means (Lloyd) | การเรียนรู้แบบไม่มีผู้สอน |
| 1963 | support vector machine รุ่นแรก | การจำแนกประเภท |
| 1979 | Otsu thresholding | การแบ่งระดับค่าและการหาขอบ |
| 1984 | decision tree (CART) | การจำแนกประเภท, การรวมหลายแบบจำลอง |
| 1986 | backpropagation เป็นที่นิยม | การฝึกโครงข่ายประสาท |
| 1986 | Canny edge detector | การแบ่งระดับค่าและการหาขอบ |
| 1989 | Q-learning | แบบจำลองภาษาขนาดใหญ่และการเรียนรู้แบบเสริมกำลัง |
| 1995 | random forest (Ho และ Breiman 2001) | การรวมหลายแบบจำลอง |
| 1997 | LSTM | RNN LSTM และ GRU |
| 2001 | Viola-Jones Haar cascades | ตัวตรวจจับ Haar cascades |
| 2010 | ReLU ได้รับความนิยม | MLP |
| 2012 | Dropout | การฝึกโครงข่ายประสาท |
| 2014 | GRU | RNN LSTM และ GRU |
| 2014 | Adam optimiser | การฝึกโครงข่ายประสาท |
| 2015 | YOLO | การตรวจจับด้วยแบบจำลองที่ฝึกแล้ว (YOLO) |

### ชุดข้อมูลสำหรับฝึก

| เมื่อไร | ชุดข้อมูล |
|---|---|
| 1936 | ดอก Iris (Fisher): ดอกไม้ 150 ดอก วัด 4 ค่า |
| 1998 | MNIST ตัวเลขลายมือ ในบทความของ LeCun |
| 2017 | EMNIST: MNIST ที่เพิ่มตัวอักษร |

### ภาษา library และบอร์ด

| เมื่อไร | เครื่องมือ |
|---|---|
| 1991 | Python |
| 2000 | OpenCV รุ่นทดสอบแรก |
| 2003 | Matplotlib |
| 2005 | โครงการ Arduino เริ่มต้น |
| 2006 | NumPy 1.0 (พัฒนาจาก Numeric ปี 1995) |
| 2009 | pandas เปิดเป็น open source |
| 2012 | Raspberry Pi |
| 2014 | API.AI ซึ่งต่อมาเปลี่ยนชื่อเป็น Dialogflow (2017) |
| 2016 | ESP32 |
| 2019 | MediaPipe เปิดเป็น open source |

```python
# 1986 idea, 2000 library, 1991 language, one line today
edges = cv2.Canny(gray, 100, 200)
```

> [!more] TL;DR
> คณิตศาสตร์นั้นเก่า สิ่งที่ใหม่คือข้อมูล ชิปที่เร็ว และ library ที่ย่อบทความเมื่อหลายสิบปีก่อนให้เหลือบรรทัดเดียว

> [!more] แหล่งอ้างอิงของปีเหล่านี้
> ปีหมายถึงบทความแรกหรือการปล่อยครั้งแรก บางแหล่งอาจให้ปีต่างกัน
>
> - [Least squares](https://en.wikipedia.org/wiki/Least_squares)
> - [Principal component analysis](https://en.wikipedia.org/wiki/Principal_component_analysis)
> - [Logistic regression](https://en.wikipedia.org/wiki/Logistic_regression)
> - [K-means clustering](https://en.wikipedia.org/wiki/K-means_clustering)
> - [Support vector machine](https://en.wikipedia.org/wiki/Support_vector_machine)
> - [Otsu's method](https://en.wikipedia.org/wiki/Otsu%27s_method)
> - [Decision tree learning](https://en.wikipedia.org/wiki/Decision_tree_learning)
> - [Backpropagation](https://en.wikipedia.org/wiki/Backpropagation)
> - [Canny edge detector](https://en.wikipedia.org/wiki/Canny_edge_detector)
> - [Q-learning](https://en.wikipedia.org/wiki/Q-learning)
> - [Random forest](https://en.wikipedia.org/wiki/Random_forest)
> - [Long short-term memory](https://en.wikipedia.org/wiki/Long_short-term_memory)
> - [Viola–Jones object detection framework](https://en.wikipedia.org/wiki/Viola%E2%80%93Jones_object_detection_framework)
> - [Rectified linear unit](https://en.wikipedia.org/wiki/Rectified_linear_unit)
> - [Dropout (neural networks)](https://en.wikipedia.org/wiki/Dropout_(neural_networks))
> - [Gated recurrent unit](https://en.wikipedia.org/wiki/Gated_recurrent_unit)
> - [Stochastic gradient descent](https://en.wikipedia.org/wiki/Stochastic_gradient_descent)
> - [You Only Look Once](https://en.wikipedia.org/wiki/You_Only_Look_Once)
> - [Iris flower data set](https://en.wikipedia.org/wiki/Iris_flower_data_set)
> - [MNIST database](https://en.wikipedia.org/wiki/MNIST_database)
> - [Python (programming language)](https://en.wikipedia.org/wiki/Python_(programming_language))
> - [OpenCV](https://en.wikipedia.org/wiki/OpenCV)
> - [Matplotlib](https://en.wikipedia.org/wiki/Matplotlib)
> - [Arduino](https://en.wikipedia.org/wiki/Arduino)
> - [NumPy](https://en.wikipedia.org/wiki/NumPy)
> - [Pandas (software)](https://en.wikipedia.org/wiki/Pandas_(software))
> - [Raspberry Pi](https://en.wikipedia.org/wiki/Raspberry_Pi)
> - [Dialogflow](https://en.wikipedia.org/wiki/Dialogflow)
> - [ESP32](https://en.wikipedia.org/wiki/ESP32)
> - [MediaPipe](https://en.wikipedia.org/wiki/MediaPipe)

## 2021 ถึง 2022: เติม code แล้วก็ chat

เริ่มจาก AI ช่วยเติมบรรทัด code ให้จบ จากนั้นใครก็คุยกับมันได้เลย

| เมื่อไร | อะไรเปิดตัว | สำคัญอย่างไร |
|---|---|---|
| 29 มิ.ย. 2021 | GitHub Copilot รุ่นทดลอง | แนะนำ code ใน editor |
| 21 มิ.ย. 2022 | Copilot เปิดให้นักพัฒนาทุกคน | ผู้ช่วยเขียน code กลายเป็นสินค้าทั่วไป |
| 30 พ.ย. 2022 | ChatGPT | การ chat กับ AI เข้าถึงคนทั่วไป |

## 2023: model มากขึ้น และ tool รุ่นแรก

การแข่งขันเริ่มต้น มี model ให้ดาวน์โหลด และ model เริ่มขอให้โปรแกรมทำสิ่งต่าง ๆ ได้

| เมื่อไร | อะไรเปิดตัว | สำคัญอย่างไร |
|---|---|---|
| 24 ก.พ. 2023 | Meta LLaMA | model เก่งที่นักวิจัยรันเองได้ |
| 14 มี.ค. 2023 | GPT-4 และ Claude รุ่นแรก | ความสามารถก้าวกระโดด และมีคู่แข่ง |
| 13 มิ.ย. 2023 | OpenAI function calling | model ขอใช้ tool ในรูปแบบที่กำหนดได้ |
| 18 ก.ค. 2023 | Llama 2 | model แบบ open-weight แพร่หลาย |
| 6 ธ.ค. 2023 | Gemini 1.0 | ตระกูลใหม่ของ Google |

## 2024: คิดก่อนตอบ ใช้คอมพิวเตอร์ และ MCP

ชิ้นส่วนที่ agent ต้องใช้ทยอยมาทีละอย่าง

| เมื่อไร | อะไรเปิดตัว | สำคัญอย่างไร |
|---|---|---|
| มี.ค. 2024 | เปิดตัว Devin | ขายในฐานะ "AI software engineer" |
| 12 ก.ย. 2024 | OpenAI o1-preview | reasoning model: คิดนานขึ้น แก้โจทย์ยากขึ้น |
| 22 ต.ค. 2024 | Claude computer use | model ควบคุมจอ เมาส์ และคีย์บอร์ด |
| 25 พ.ย. 2024 | Model Context Protocol (MCP) | รูปแบบหัวต่อกลางของ tool |

## 2025: ปีแห่ง coding agent

agent ย้ายเข้ามาใน terminal และ editor และมีคำใหม่เรียกนิสัยปล่อยให้มันเขียน

| เมื่อไร | อะไรเปิดตัว | สำคัญอย่างไร |
|---|---|---|
| 20 ม.ค. 2025 | DeepSeek-R1 | reasoning model ที่เก่งและปล่อยแบบเปิด |
| 2 ก.พ. 2025 | Andrej Karpathy ตั้งคำว่า "vibe coding" | นิสัยนี้มีชื่อเรียก |
| 24 ก.พ. 2025 | Claude Code รุ่นทดลอง | agent ทำงานใน terminal ของเรา |
| 16 เม.ย. 2025 | OpenAI Codex CLI | agent ใน terminal ของ OpenAI |
| 16 พ.ค. 2025 | Codex cloud รุ่นทดลอง | agent ทำงานบนเครื่องระยะไกล |
| 22 พ.ค. 2025 | Claude Code เปิดใช้จริง | พ้นช่วงทดลอง |
| มิ.ย. 2025 | Gemini CLI | Google เข้าสู่ terminal |
| 7 ส.ค. 2025 | GPT-5 | รุ่นใหม่ของ OpenAI |
| 16 ต.ค. 2025 | Agent Skills | คำสั่งใช้ซ้ำที่โหลดเมื่อต้องการ |
| 29 ต.ค. 2025 | Cursor 2.0 | หลาย agent ทำงานขนานใน editor |
| 18 พ.ย. 2025 | Google Antigravity | editor ที่ออกแบบรอบ agent |
| 9 ธ.ค. 2025 | MCP ถูกมอบให้มูลนิธิ | เป็นของกลาง ไม่ใช่ของบริษัทเดียว |
| 18 ธ.ค. 2025 | Agent Skills เป็นมาตรฐานเปิด | แอปอื่นใช้ skill เดียวกันได้ |

## 2026: แอปคุม agent และมาตรฐานกลาง

คำถามเปลี่ยนจาก "agent เขียน code ได้ไหม" เป็น "จะคุมหลายตัวและแบ่งการตั้งค่ากันอย่างไร"

| เมื่อไร | อะไรเปิดตัว | สำคัญอย่างไร |
|---|---|---|
| 2 ก.พ. 2026 | Codex แอป desktop | ห้องควบคุม agent |
| 5 ก.พ. 2026 | GPT-5.3-Codex และ Claude Opus 4.6 | model ที่เน้นงาน code ยาว |
| 19 พ.ค. 2026 | Antigravity 2.0 และ Antigravity CLI | แอป desktop, command line และชุดพัฒนา |
| 28 ก.ค. 2026 | MCP ปรับข้อกำหนดครั้งใหญ่ | มาตรฐานหัวต่อโตเต็มที่ขึ้น |
| 6 ส.ค. 2026 | Agent Plugins 1.0 | แพ็กเกจกลางสำหรับ skill และ MCP |
| 22 ต.ค. 2026 | Agent Skills ถูกมอบให้มูลนิธิเดียวกัน | สองมาตรฐานอยู่ใต้การดูแลที่เป็นกลาง |
| พ.ย. 2026 | model ใหม่: Claude 5.2, GPT-6.2 และ Gemini 4 | ช่วงที่เขียนหน้านี้ |

## แล้ว agentic coding มาเมื่อไร

ไม่มีวันเกิดวันเดียว Devin แสดงแนวคิดนี้เมื่อมีนาคม 2024 แต่ **2025** คือปีที่มันกลายเป็นเครื่องมือประจำวัน Claude Code และ Codex เข้ามาใน terminal ส่วน Cursor และ Antigravity สร้าง editor รอบ agent สิ่งที่เปลี่ยนคือสามอย่างดีพอพร้อมกันในที่สุด ได้แก่ model ที่ให้เหตุผลได้ การเรียก tool ที่เชื่อถือได้ และ harness ที่รันวงรอบอย่างปลอดภัย

```flow
code | 2021: autocomplete | เราเขียน
chat-text | 2022: chat | เราคัดลอก
wrench | 2023: tool use | มันเรียก tool
robot | 2025: coding agent | เราตรวจ
list-checks | 2026: ทีม agent | เราสั่งการ
```

รายการนี้คัดมาแบบสั้น ไม่ใช่ทุกอย่างที่เกิดขึ้น และแนวคิดส่วนใหญ่ปรากฏในงานวิจัยก่อนจะเป็นสินค้า

> [!more] TL;DR
> chat ปี 2022, tool ปี 2023, reasoning ปี 2024, coding agent ปี 2025, หลาย agent และมาตรฐานกลางปี 2026

> [!more] แหล่งอ้างอิงของ timeline
> - [Copilot preview](https://github.blog/2021-06-29-introducing-github-copilot-ai-pair-programmer/)
> - [Copilot for all](https://github.blog/2022-06-21-github-copilot-is-generally-available-to-all-developers/)
> - [ChatGPT](https://openai.com/index/chatgpt/)
> - [GPT-4](https://openai.com/index/gpt-4-research/)
> - [Claude history](https://en.wikipedia.org/wiki/Claude_(AI))
> - [Llama history](https://en.wikipedia.org/wiki/Llama_(language_model))
> - [Function calling](https://openai.com/index/function-calling-and-other-api-updates/)
> - [Gemini history](https://en.wikipedia.org/wiki/Gemini_(language_model))
> - [Devin](https://en.wikipedia.org/wiki/Devin_(AI))
> - [o1-preview](https://openai.com/index/introducing-openai-o1-preview/)
> - [Computer use](https://www.anthropic.com/news/3-5-models-and-computer-use)
> - [MCP history](https://en.wikipedia.org/wiki/Model_Context_Protocol)
> - [DeepSeek](https://en.wikipedia.org/wiki/DeepSeek_(AI))
> - [Vibe coding](https://en.wikipedia.org/wiki/Vibe_coding)
> - [Claude Code preview](https://www.anthropic.com/news/claude-3-7-sonnet)
> - [Claude Code release](https://www.anthropic.com/news/claude-4)
> - [Codex history](https://en.wikipedia.org/wiki/OpenAI_Codex)
> - [GPT-5](https://openai.com/index/introducing-gpt-5/)
> - [Agent Skills launch](https://siliconangle.com/2025/10/16/anthropics-skills-claude-helps-ai-agents-perform-certain-tasks-better/)
> - [Agent Skills standard](https://siliconangle.com/2025/12/18/anthropic-makes-agent-skills-open-standard/)
> - [Cursor 2.0](https://cursor.com/blog/2-0)
> - [Antigravity](https://en.wikipedia.org/wiki/Google_Antigravity)
> - [MCP donation](https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation)
> - [Agent Plugins](https://visualstudiomagazine.com/articles/2026/08/06/vs-code-agent-plugins-go-cross-client-with-new-open-standard.aspx)
> - [Agent Skills donation](https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation)
> - [November 2026 models](https://tecadmin.net/november-2026-ai-model-releases/)
> - [History of AI](https://en.wikipedia.org/wiki/History_of_artificial_intelligence)
> - [Dartmouth workshop](https://en.wikipedia.org/wiki/Dartmouth_workshop)
> - [Perceptron](https://en.wikipedia.org/wiki/Perceptron)
> - [ELIZA](https://en.wikipedia.org/wiki/ELIZA)
> - [AI winter](https://en.wikipedia.org/wiki/AI_winter)
> - [Backpropagation](https://en.wikipedia.org/wiki/Backpropagation)
> - [Deep Blue](https://en.wikipedia.org/wiki/Deep_Blue_(chess_computer))
> - [LeNet](https://en.wikipedia.org/wiki/LeNet)
> - [ImageNet](https://en.wikipedia.org/wiki/ImageNet)
> - [Watson](https://en.wikipedia.org/wiki/IBM_Watson)
> - [AlexNet](https://en.wikipedia.org/wiki/AlexNet)
> - [GAN](https://en.wikipedia.org/wiki/Generative_adversarial_network)
> - [AlphaGo](https://en.wikipedia.org/wiki/AlphaGo)
> - [Transformer paper](https://en.wikipedia.org/wiki/Attention_Is_All_You_Need)
> - [BERT](https://en.wikipedia.org/wiki/BERT_(language_model))
> - [GPT-3](https://en.wikipedia.org/wiki/GPT-3)
> - [AlphaFold](https://en.wikipedia.org/wiki/AlphaFold)

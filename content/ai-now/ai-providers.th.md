---
title: ผู้ให้บริการ AI
summary: ใครเป็นผู้สร้าง model แต่ละตัวเก่งเรื่องอะไร ได้คะแนนเท่าไร และแพ็กเกจราคาเท่าไร
---

> [!warn] ตรวจเมื่อ 30 พฤศจิกายน 2026 model ราคา และโควตาเปลี่ยนบ่อย ราคาอาจต่างกันตามประเทศและภาษี เปิดแหล่งอ้างอิงดูก่อนจ่ายเงิน

## วิธีอ่านหน้านี้

**provider** (ผู้ให้บริการ) คือบริษัทที่ train model และขายสิทธิ์ใช้งาน คะแนนคือ Intelligence Index v5.0.2 จาก [Artificial Analysis](https://artificialanalysis.ai/leaderboards/models) ซึ่งเป็นผู้ทดสอบภายนอกรายเดียว ใช้การตั้งค่า effort สูงสุดที่แสดงไว้ ส่วนช่อง "เก่งเรื่อง" มาจากบริษัทเอง ให้อ่านเป็นโฆษณาที่มีความจริงปนอยู่

```
Score    one mixed exam result     higher is better
Context  tokens seen at once       bigger holds more
Plan     monthly app subscription  separate from API cost
```

> [!more] TL;DR
> คะแนนมาจากข้อสอบชุดเดียวกัน ส่วนจุดเด่นเป็นคำของบริษัท

## Anthropic: Claude

Anthropic ระบุว่าตัวเองเป็น public benefit corporation (บริษัทเพื่อประโยชน์สาธารณะ) ที่ทำวิจัย AI ขาย Claude ทั้งแบบแอป chat และ API และทำ coding agent ชื่อ Claude Code เอกสารของบริษัทแนะนำให้เริ่มที่ Opus สำหรับงานส่วนใหญ่

```
Fable   hardest, longest jobs
Opus    long coding and knowledge work
Sonnet  balance of speed and brains
Haiku   fast and cheap, high volume
```

| model | เก่งเรื่อง (ตามที่บริษัทบอก) | คะแนน | context |
| --- | --- | --- | --- |
| Claude Fable 5.2 | ให้เหตุผลซับซ้อน งาน agent ยาว ๆ | 65 | 1M |
| Claude Opus 5.5 | เขียน code ต่อเนื่องและงานความรู้ | 59 | 1M |
| Claude Sonnet 5.5 | สมดุลความเร็วกับความฉลาดดีที่สุด | 55 | 1M |
| Claude Haiku 5.5 | จัดประเภท ดึงข้อมูล ส่งต่องาน ปริมาณมาก | 37 | 1M |

ผล SWE-bench Pro (ทดสอบการแก้ bug ของซอฟต์แวร์จริง) ที่ Anthropic รายงานเอง: Opus 5.5 ได้ 89.9% Sonnet 5.5 ได้ 81.3% Haiku 5.5 ได้ 64.8%

### แพ็กเกจ

| แพ็กเกจ | ราคาต่อเดือน | ได้อะไร |
| --- | --- | --- |
| Free | $0 | chat ค้นเว็บ และไฟล์แบบจำกัด ไม่มี Claude Code |
| Pro | $20 หรือ $17 เมื่อจ่ายรายปี | ใช้ได้มากขึ้น มี Opus และ Claude Code |
| Max | $100 | ใช้ได้ 5 เท่าของ Pro |
| Ultra | $200 | โควตารายสัปดาห์ 10 เท่าของ Pro |

> [!more] TL;DR
> เด่นเรื่องเขียน code ยาว ๆ และให้เหตุผล ใช้ Claude Code ต้องเสียเงิน

## Google: Gemini

Google DeepMind เป็นผู้สร้าง Gemini เจอได้ในแอป Gemini, Google Search, AI Studio, API และ Antigravity ซึ่งเป็น platform เขียน code ด้วย agent ยังมี model ทำภาพ (Nano Banana) ทำเพลง (Lyria) และตระกูล open model แยกต่างหากชื่อ Gemma

```
Carbon    strongest reasoning
Neon      near the top, finishes fast
Hydrogen  everyday coding, quick
Argon     efficient reasoning
```

| model | เก่งเรื่อง (ตามที่บริษัทบอก) | คะแนน | context |
| --- | --- | --- | --- |
| Gemini 4 Carbon | ซอฟต์แวร์ซับซ้อน วิทยาศาสตร์ ป้องกันไซเบอร์ | 60 | 1M |
| Gemini 4 Neon | ทำงานซอฟต์แวร์และงานความรู้ให้เสร็จเร็ว | 62 | 1M |
| Gemini 4 Hydrogen | เขียน code และงาน agent ทั่วไป | 54 | 1M |
| Gemini 4 Argon | code คณิต วิทยาศาสตร์ โดยใช้ token น้อยลง | 51 | 1M |

Google ระบุว่า Gemini 4 Neon ได้อันดับหนึ่งใน AutomationBench (ทดสอบงานสำนักงานอัตโนมัติ) ที่ 56.3%

### แพ็กเกจ

| แพ็กเกจ | ราคาต่อเดือน | ได้อะไร |
| --- | --- | --- |
| Free | 0 | AI Studio และ Antigravity มีโควตารายสัปดาห์ |
| AI Plus | 189 บาท | Gemini 4 Hydrogen พื้นที่ 400 GB |
| AI Pro | 750 บาท | Gemini 4 Neon, Deep Research, 5 TB |
| AI Ultra | 3,500 หรือ 7,500 บาท | Gemini 4 Carbon โควตาสูงกว่ามาก |

Google มีข้อเสนอสำหรับนักเรียนนักศึกษา เช่น AI Plus ฟรีหนึ่งปี ขึ้นกับประเทศ และบางฟีเจอร์ต้องอายุ 18 ปีขึ้นไป

> [!more] TL;DR
> เหมาะถ้าใช้บริการ Google อยู่แล้ว และมีเครื่องมือเขียน code ให้เริ่มฟรี

## OpenAI: GPT

OpenAI ทำ ChatGPT, coding agent ชื่อ Codex และ API มี model ทำภาพ เสียง และถอดเสียงเป็นข้อความด้วย

```
Astra  hardest projects
Sol    everyday work
Terra  vision, computer use, writing
Luna   cheap, high volume
```

| model | เก่งเรื่อง (ตามที่บริษัทบอก) | คะแนน | context |
| --- | --- | --- | --- |
| GPT-6.2 Astra | ให้เหตุผลซับซ้อนและเขียน code | 62 | 1M |
| GPT-6.2 Sol | งานประจำวัน ตั้งแต่ code ถึง agent | 57 | 1M |
| GPT-6.1 Terra | ตีความภาพ ควบคุมคอมพิวเตอร์ เขียนชัดเจน | 51 | 1M |
| GPT-6 Luna | งานเฉพาะอย่างจำนวนมาก | 28 | 1M |

OpenAI ระบุว่าใน FrontierCode 2.0 (ข้อสอบเขียน code) Sol ตามหลัง Astra ไม่เกิน 0.5 คะแนน ด้วยค่าใช้จ่ายราวหนึ่งในห้า

### แพ็กเกจ

| แพ็กเกจ | ราคาต่อเดือน | ได้อะไร |
| --- | --- | --- |
| Free | $0 | chat และ Codex แบบจำกัด |
| Go | $8 | ข้อความมากขึ้น ใช้ Codex งานเบา |
| Plus | $20 | model เก่งขึ้น ใช้ Codex มากขึ้น |
| Pro | เริ่ม $100 (มีขั้น $200 และ $500) | โควตาสูงกว่ามาก |

> [!more] TL;DR
> แอปที่ทำได้หลากหลาย และลอง Codex ได้ในแพ็กเกจฟรี

## xAI: Grok

xAI ทำ Grok มี API และ model ภาพ วิดีโอ เสียง เอกสารแนะนำ Grok 4.7 สำหรับ chat และ code

| model | เก่งเรื่อง (ตามที่บริษัทบอก) | คะแนน | context |
| --- | --- | --- | --- |
| Grok 4.7 | ตัวเก่งสุดของบริษัท ใช้ chat และ code | 35 | 500k |

อ่านหน้าแพ็กเกจของบริษัทไม่ได้ ดู Cursor ในหัวข้อแพ็กเกจเครื่องมือเขียน code ซึ่งขาย model ของ Grok

## Meta: Muse

Meta มี Muse (แอป agent ส่วนตัว) ผู้ช่วย Meta AI, model API และเครื่องมือเขียน code ชื่อ Muse Code

| model | เก่งเรื่อง (ตามที่บริษัทบอก) | คะแนน | context |
| --- | --- | --- | --- |
| Muse Wonder Full | ตัวบนสุดของชุด สำหรับสมาชิก Muse Code | 50 | 1M |
| Muse Wonder | agent ส่วนตัวและงานอาชีพ | 44 | 1M |
| Muse Spark 1.3 | งาน agent และ code | ไม่มีระบุ | ไม่มีระบุ |

หน้าที่อ่านไม่ได้แสดงราคาแพ็กเกจ

## Mistral

Mistral เป็นบริษัททำ model มี API, console และ Vibe ผู้ช่วยเขียน code ใน terminal และ editor model หลายตัวเป็น open-weight

| model | เก่งเรื่อง (ตามที่บริษัทบอก) | คะแนน | context |
| --- | --- | --- | --- |
| Mistral Large 4 | ให้เหตุผลและ agent งานไซเบอร์ การเงิน การผลิต เป็น open-weight | 26 | 1M |
| Codestral | เติม code อัตโนมัติอย่างเร็ว | ไม่มีระบุ | ไม่มีระบุ |
| Ministral 3 | model เล็กสำหรับรันบนอุปกรณ์ | ไม่มีระบุ | ไม่มีระบุ |

### แพ็กเกจ

| แพ็กเกจ | ราคาต่อเดือน | ได้อะไร |
| --- | --- | --- |
| Free | 0 | chat และเขียน code กับ Vibe แบบจำกัด |
| Pro | $14.99 ยังไม่รวมภาษี | ใช้ Vibe เต็มรูปแบบ |
| Pro นักศึกษา | $5.99 | นักศึกษาอุดมศึกษาที่ยืนยันตัวแล้ว ไม่เกิน 12 เดือน |

## DeepSeek

DeepSeek มี web chat, แอป, harness บน desktop และ API และ API ใช้ในเครื่องมืออย่าง Claude Code กับ Codex ได้

| model | เก่งเรื่อง (ตามที่บริษัทบอก) | คะแนน | context |
| --- | --- | --- | --- |
| DeepSeek V4.1 Flash | open-weight รับข้อความและภาพ ตอบได้ยาว | 32 | 1M |
| DeepSeek V4 Pro | ไม่มีคำอธิบาย ไม่รับภาพ | 23 | 1M |

เว็บของบริษัทไม่ได้แสดงแพ็กเกจรายเดือน

## Moonshot: Kimi

Moonshot AI จากจีน ทำแอป chat ชื่อ Kimi เครื่องมือเขียน code ชื่อ Kimi Code และ API

| model | เก่งเรื่อง (ตามที่บริษัทบอก) | คะแนน | context |
| --- | --- | --- | --- |
| Kimi K3.1 Pro | ตัวเรือธง: code งาน 3D วิจัยการเงิน | 47 | 1M |
| Kimi K3 | เรือธงรุ่นก่อน ปล่อยแบบ open source | ไม่มีระบุ | ไม่มีระบุ |

### แพ็กเกจ

| แพ็กเกจ | ราคาต่อเดือน | ได้อะไร |
| --- | --- | --- |
| Go | ¥49 | ไม่มี Kimi Code |
| Plus | ¥99 | มี Kimi Code |
| Pro / Max / Ultra | ¥199 / ¥699 / ¥1,399 | โควตาและงานขนานมากขึ้น |

ราคานี้เป็นของจีนแผ่นดินใหญ่ หน่วยหยวน

## Alibaba: Qwen

Alibaba ทำตระกูล Qwen ซึ่งขึ้นชื่อเรื่องปล่อย model ให้ดาวน์โหลดจำนวนมาก ควบคู่กับตัวบนสุดที่ปิด

| model | เก่งเรื่อง (ตามที่บริษัทบอก) | คะแนน | context |
| --- | --- | --- | --- |
| Qwen4 Max | model ปิดตัวบนสุด | 43 | 984k |
| Qwen3.8 27B | เล็กพอสำหรับคอมพิวเตอร์ที่บ้านสเปกดี | 20 | 256k |

อ่านหน้าทางการไม่ได้ จึงไม่มีข้อมูลแพ็กเกจ และคำอธิบายเป็นข้อมูลทั่วไป

## Z.ai: GLM

Z.ai ทำ model ตระกูล GLM ผลิตภัณฑ์ภาพและ agent และ GLM Coding Plan ซึ่งนำ model ไปใช้ในเครื่องมืออย่าง Claude Code, Codex, OpenCode และ Cline

| model | เก่งเรื่อง (ตามที่บริษัทบอก) | คะแนน | context |
| --- | --- | --- | --- |
| GLM-5.4 | เรือธงใหม่สุด เน้น code | ไม่มีระบุ | 1M |
| GLM-5.3 | code และงาน agent ยาว ๆ | 32 | 1M |
| GLM-5.3-Flash | อ่านภาพได้ ราคาถูก | 28 | 1M |

### แพ็กเกจ

| แพ็กเกจ | ราคาต่อเดือน | ได้อะไร |
| --- | --- | --- |
| GLM Coding Plan | เริ่ม $18 | มีขนาด Lite, Pro และ Max ไม่มีแบบฟรี |

## แพ็กเกจเครื่องมือเขียน code

บางบริษัทขายเครื่องมือแทนการขาย model และให้เลือก model ข้างในได้

| เครื่องมือ | แพ็กเกจต่อเดือน | หมายเหตุ |
| --- | --- | --- |
| GitHub Copilot | Free $0, Pro $10, Pro+ $39, Max $100 | แบบฟรีใช้ใน editor และ terminal ได้ นักเรียนที่ยืนยันตัวแล้วมี Student plan |
| Cursor | Free $0, Plus $8, Premium $30, Super $100, Ultra $200 | แบบฟรีมีจำกัด Plus ใช้ได้เฉพาะ model ของ Grok |

## เลือกอย่างไร

เริ่มจากแบบฟรี ใช้กับงานจริงของตัวเองสักสัปดาห์ แล้วจ่ายเมื่อโควตาทำให้ติดจริง ๆ ตรวจอายุขั้นต่ำของแต่ละบริการ และถามผู้ปกครองก่อนจ่าย

```
Need                       Look first at
free coding help           Copilot Free, Codex, Antigravity, Vibe
already on Google          Gemini
run it on your own machine open-weight: Qwen, Mistral, DeepSeek
long, hard coding jobs     top model of Claude, GPT or Gemini
```

> [!tip] คะแนนสูงกว่าไม่ได้แปลว่าเก่งกว่าทุกเรื่อง ลองให้ model สองตัวทำงานเดียวกันของคุณแล้วเทียบกัน

> [!more] แหล่งอ้างอิง
> - [Artificial Analysis leaderboard](https://artificialanalysis.ai/leaderboards/models)
> - [Claude models](https://platform.claude.com/docs/en/about-claude/models/overview)
> - [Claude plans](https://claude.com/pricing)
> - [Claude Opus 5.5 system card](https://assets.claude.com/fc1b44717c85dc068bc6ba5024219938094694bd.pdf)
> - [Claude Sonnet 5.5 system card](https://assets.claude.com/870c8f525702625d2c62fc6dd04c857e3250bec1.pdf)
> - [Claude Haiku 5.5 system card](https://assets.claude.com/e1080d6bf5ae2018ea3c2f414064be03232f5be5.pdf)
> - [Gemini models](https://aistudio.google.com/docs/models)
> - [Google AI plans](https://gemini.google/subscriptions/)
> - [Google One AI plans](https://one.google.com/about/google-ai-plans/)
> - [Gemini 4 Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/)
> - [OpenAI models](https://developers.openai.com/api/docs/models)
> - [ChatGPT and Codex plans](https://learn.chatgpt.com/docs/pricing)
> - [GPT-6.2 announcement](https://openai.com/index/introducing-gpt-6-2-astra-sol/)
> - [xAI models](https://docs.x.ai/docs/models)
> - [Meta AI](https://ai.meta.com/)
> - [Mistral models](https://docs.mistral.ai/getting-started/models)
> - [Mistral plans](https://mistral.ai/pricing)
> - [DeepSeek models](https://api-docs.deepseek.com/quick_start/pricing)
> - [Kimi models](https://platform.kimi.ai/)
> - [Kimi plans](https://www.kimi.com/help/membership/membership-pricing)
> - [Z.ai models](https://docs.z.ai/guides/overview/overview)
> - [GLM Coding Plan](https://docs.z.ai/devpack/overview)
> - [GitHub Copilot plans](https://github.com/features/copilot/plans)
> - [Cursor plans](https://cursor.com/pricing)

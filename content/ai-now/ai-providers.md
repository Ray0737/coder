---
title: AI Providers
summary: Who makes the models, what each one is good at, how they score and what the plans cost.
---

> [!warn] Checked on 30 November 2026. Models, prices and limits change often, and prices can differ by country and tax. Open the source before you pay.

## How to read this page

A **provider** is the company that trains a model and sells access to it. The score is the Intelligence Index v5.0.2 from [Artificial Analysis](https://artificialanalysis.ai/leaderboards/models), one outside tester, at the highest effort setting it lists. What each model is good at comes from the company, so read it as advertising with some truth in it.

```
Score    one mixed exam result     higher is better
Context  tokens seen at once       bigger holds more
Plan     monthly app subscription  separate from API cost
```

> [!more] TL;DR
> Same exam for the score, company words for the strengths.

## Anthropic: Claude

Anthropic describes itself as a public benefit corporation that does AI research. It sells Claude as a chat app and an API, and makes the Claude Code coding agent. Its docs suggest starting with Opus for most work.

```
Fable   hardest, longest jobs
Opus    long coding and knowledge work
Sonnet  balance of speed and brains
Haiku   fast and cheap, high volume
```

| Model | Good at (company's description) | Score | context |
| --- | --- | --- | --- |
| Claude Fable 5.2 | Demanding reasoning, long agent tasks | 65 | 1M |
| Claude Opus 5.5 | Long coding runs and knowledge work | 59 | 1M |
| Claude Sonnet 5.5 | Best mix of speed and intelligence | 55 | 1M |
| Claude Haiku 5.5 | Sorting, extracting, routing at volume | 37 | 1M |

On Anthropic's own run of SWE-bench Pro, a test of fixing real software bugs: Opus 5.5 89.9%, Sonnet 5.5 81.3%, Haiku 5.5 64.8%.

### Plans

| Plan | Price per month | What you get |
| --- | --- | --- |
| Free | $0 | Limited chat, web search, files. No Claude Code |
| Pro | $20, or $17 paid yearly | More usage, Opus, Claude Code |
| Max | $100 | 5 times Pro usage |
| Ultra | $200 | 10 times Pro weekly usage |

> [!more] TL;DR
> Strong at long coding and reasoning. Claude Code needs a paid plan.

## Google: Gemini

Google DeepMind builds Gemini. You meet it in the Gemini app, Google Search, AI Studio, the API and Antigravity, its platform for coding with agents. It also makes image (Nano Banana) and music (Lyria) models, and a separate open model family called Gemma.

```
Carbon    strongest reasoning
Neon      near the top, finishes fast
Hydrogen  everyday coding, quick
Argon     efficient reasoning
```

| Model | Good at (company's description) | Score | context |
| --- | --- | --- | --- |
| Gemini 4 Carbon | Complex software, science, cyber defence | 60 | 1M |
| Gemini 4 Neon | Fast completion of software and knowledge work | 62 | 1M |
| Gemini 4 Hydrogen | Everyday coding and agent tasks | 54 | 1M |
| Gemini 4 Argon | Coding, math and science with fewer tokens | 51 | 1M |

Google says Gemini 4 Neon ranks first on AutomationBench, an office automation test, at 56.3%.

### Plans

| Plan | Price per month | What you get |
| --- | --- | --- |
| Free | 0 | AI Studio and Antigravity with weekly limits |
| AI Plus | 189 THB | Gemini 4 Hydrogen, 400 GB storage |
| AI Pro | 750 THB | Gemini 4 Neon, Deep Research, 5 TB |
| AI Ultra | 3,500 or 7,500 THB | Gemini 4 Carbon, much higher limits |

Google advertises student offers, such as AI Plus free for a year. It varies by country, and some features need you to be 18 or older.

> [!more] TL;DR
> Fits well if you already use Google. Has free coding tools to start with.

## OpenAI: GPT

OpenAI makes ChatGPT, the Codex coding agent and an API. Its lineup also includes image, voice and transcription models.

```
Astra  hardest projects
Sol    everyday work
Terra  vision, computer use, writing
Luna   cheap, high volume
```

| Model | Good at (company's description) | Score | context |
| --- | --- | --- | --- |
| GPT-6.2 Astra | Complex reasoning and coding | 62 | 1M |
| GPT-6.2 Sol | Everyday work, from code to agents | 57 | 1M |
| GPT-6.1 Terra | Visual reasoning, using a computer, clear writing | 51 | 1M |
| GPT-6 Luna | Focused tasks in large numbers | 28 | 1M |

OpenAI says that in FrontierCode 2.0, a coding test, Sol comes within 0.5 points of Astra at about one fifth of the cost.

### Plans

| Plan | Price per month | What you get |
| --- | --- | --- |
| Free | $0 | Limited chat and limited Codex |
| Go | $8 | More messages, light Codex use |
| Plus | $20 | Stronger models, more Codex |
| Pro | from $100 ($200 and $500 tiers) | Much higher limits |

> [!more] TL;DR
> The widest all-round app. Codex can be tried on the free plan.

## xAI: Grok

xAI makes Grok, with an API and image, video and voice models. Its docs recommend Grok 4.7 for chat and code.

| Model | Good at (company's description) | Score | context |
| --- | --- | --- | --- |
| Grok 4.7 | The company's most capable; chat and code | 35 | 500k |

Its own plan page could not be read. See Cursor under coding tool plans, which sells Grok models.

## Meta: Muse

Meta offers Muse, a personal AI agent app, the Meta AI assistant, a model API and a coding tool called Muse Code.

| Model | Good at (company's description) | Score | context |
| --- | --- | --- | --- |
| Muse Wonder Full | Top of the series, for Muse Code subscribers | 50 | 1M |
| Muse Wonder | Personal and work agents | 44 | 1M |
| Muse Spark 1.3 | Agent and coding tasks | not listed | not listed |

No subscription price was shown on the pages read.

## Mistral

Mistral is a model company with an API, a console and Vibe, its coding assistant for terminal and editor. Several models are open-weight.

| Model | Good at (company's description) | Score | context |
| --- | --- | --- | --- |
| Mistral Large 4 | Reasoning and agents; cyber, finance, manufacturing. Open-weight | 26 | 1M |
| Codestral | Fast code completion | not listed | not listed |
| Ministral 3 | Small models for your own devices | not listed | not listed |

### Plans

| Plan | Price per month | What you get |
| --- | --- | --- |
| Free | 0 | Limited chat and coding sessions with Vibe |
| Pro | $14.99 before tax | Full Vibe access |
| Student Pro | $5.99 | Verified higher education students, up to 12 months |

## DeepSeek

DeepSeek offers a web chat, an app, a desktop harness and a cheap-to-call API. Its API also works inside tools like Claude Code and Codex.

| Model | Good at (company's description) | Score | context |
| --- | --- | --- | --- |
| DeepSeek V4.1 Flash | Open-weight; text and images, long outputs | 32 | 1M |
| DeepSeek V4 Pro | No description given; no image input | 23 | 1M |

No subscription plan was shown on its site.

## Moonshot: Kimi

Moonshot AI, from China, makes the Kimi chat app, the Kimi Code coding tool and an API.

| Model | Good at (company's description) | Score | context |
| --- | --- | --- | --- |
| Kimi K3.1 Pro | Its flagship: code, 3D creation, finance research | 47 | 1M |
| Kimi K3 | Previous flagship, released as open source | not listed | not listed |

### Plans

| Plan | Price per month | What you get |
| --- | --- | --- |
| Go | ¥49 | No Kimi Code |
| Plus | ¥99 | Includes Kimi Code |
| Pro / Max / Ultra | ¥199 / ¥699 / ¥1,399 | More quota and parallel tasks |

Prices are the mainland China ones, in yuan.

## Alibaba: Qwen

Alibaba makes the Qwen family. It is known for releasing many downloadable models next to its closed top model.

| Model | Good at (company's description) | Score | context |
| --- | --- | --- | --- |
| Qwen4 Max | Top closed model | 43 | 984k |
| Qwen3.8 27B | Small enough for a strong home computer | 20 | 256k |

Its official page could not be read, so no plans are listed and these descriptions are general.

## Z.ai: GLM

Z.ai makes the GLM models, image and agent products, and the GLM Coding Plan, which plugs its models into tools such as Claude Code, Codex, OpenCode and Cline.

| Model | Good at (company's description) | Score | context |
| --- | --- | --- | --- |
| GLM-5.4 | Newest flagship, for coding | not listed | 1M |
| GLM-5.3 | Coding and long agent tasks | 32 | 1M |
| GLM-5.3-Flash | Reads images too, low price | 28 | 1M |

### Plans

| Plan | Price per month | What you get |
| --- | --- | --- |
| GLM Coding Plan | from $18 | Lite, Pro and Max sizes; no free tier shown |

## Coding tool plans

Some companies sell the tool instead of the model, and let you pick models inside it.

| Tool | Plans per month | Note |
| --- | --- | --- |
| GitHub Copilot | Free $0, Pro $10, Pro+ $39, Max $100 | Free includes editor and terminal use. Verified students have a Student plan |
| Cursor | Free $0, Plus $8, Premium $30, Super $100, Ultra $200 | Free is limited. Plus has Grok models only |

## Choosing one

Start free, use it on your own real work for a week, and pay only when a limit actually stops you. Check each service's minimum age and ask a parent before paying.

```
Need                       Look first at
free coding help           Copilot Free, Codex, Antigravity, Vibe
already on Google          Gemini
run it on your own machine open-weight: Qwen, Mistral, DeepSeek
long, hard coding jobs     top model of Claude, GPT or Gemini
```

> [!tip] A higher score is not "better at everything". Give two models the same task of yours and compare.

> [!more] Sources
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

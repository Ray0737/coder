---
title: History of AI
summary: From the first artificial neuron in 1943 to coding agents in 2026.
---

AI is much older than ChatGPT. It has had big hopes, long quiet years and sudden jumps.

## 1940s and 1950s: the idea

Before there was a name, people asked whether a machine could think, and whether the brain could be copied with simple on and off units.

| When | What happened | Why it matters |
|---|---|---|
| 1943 | McCulloch and Pitts model a neuron | The first mathematical "artificial neuron" |
| 1950 | Alan Turing asks "Can machines think?" | Proposes what we call the Turing test |
| 1956 | Dartmouth summer workshop | The name "artificial intelligence" takes hold |
| 1958 | Rosenblatt's perceptron | A machine that learns from examples |

> [!more] More: the Turing test
> Alan Turing's 1950 paper swapped the hard question "can machines think?" for one you can try: the **imitation game**. A judge chats by text with two hidden players, one human and one machine. If the judge cannot reliably tell which is which, the machine passes.
>
> ```
>             text only
> judge <───────────────> A: human?
>       <───────────────> B: machine?
>
> cannot tell them apart = the machine passes
> ```
>
> It tests whether a machine can **sound** human, not whether it understands. Philosopher John Searle's **Chinese room** argument (1980) makes that point: someone following a rule book could answer in Chinese without knowing any Chinese. Today's chatbots can often seem human in a short chat, yet still make mistakes no person would, so people use other benchmarks to measure ability.
>
> [Turing test on Wikipedia](https://en.wikipedia.org/wiki/Turing_test) and [Chinese room](https://en.wikipedia.org/wiki/Chinese_room)

```
inputs ──> multiply by weights ──> add up ──> above the line? ──> 1 or 0
```

That tiny recipe is still inside today's networks, repeated billions of times. See the MLP chapter in AI Development.

> [!more] TL;DR
> The dream and the first artificial neuron.

## 1960s to 1990s: rules, hype and winters

Most AI of this time was rules written by people. Promises ran ahead of results, so money dried up twice. These quiet periods are called **AI winters**.

| When | What happened | Why it matters |
|---|---|---|
| 1966 | ELIZA chatbot | Simple pattern rules, yet people felt understood |
| mid 1970s | First AI winter | Funding cut after big promises |
| 1980s | Expert systems | Thousands of if-then rules used in business |
| 1986 | Backpropagation becomes widely known | A practical way to train layered networks |
| late 1980s | Second AI winter | Expert systems prove costly to maintain |
| 1997 | IBM Deep Blue beats Garry Kasparov | A computer beats the world chess champion |
| 1998 | LeNet-5 reads handwritten digits | An early CNN doing real work |

```
rules:     person writes   if "hello" in text: reply "Hi"
learning:  person gives examples, the machine finds the rule
```

> [!more] TL;DR
> Hand-written rules reached their limit.

## 2000s to 2020: data, GPUs and deep learning

The ideas were old. What arrived was huge amounts of data and graphics cards able to do the maths fast, and then neural networks started winning.

| When | What happened | Why it matters |
|---|---|---|
| 2009 | ImageNet dataset | Millions of labelled pictures to learn from |
| 2011 | IBM Watson wins Jeopardy!; Apple ships Siri | AI answering questions in public |
| 2012 | AlexNet wins the ImageNet contest | The start of the deep learning boom |
| 2014 | GANs | Networks that create new pictures |
| 2016 | AlphaGo beats Lee Sedol | Go was thought to be years away |
| 2017 | The Transformer ("Attention Is All You Need") | The design behind today's language models |
| 2018 | BERT and the first GPT | Pretrain once, reuse for many tasks |
| 2020 | GPT-3 and AlphaFold 2 | Writing from a prompt; protein shapes predicted |

```
more data + faster chips (GPU) + better designs
    = deep learning that works
```

> [!more] TL;DR
> Old ideas met enough data and speed. The Transformer set up everything after.

## When the things you study arrived

Much of what is in your Computer Vision and AI Development chapters is far older than chatbots. Some of it is older than computers.

### Methods

| When | Method | Chapter |
|---|---|---|
| 1805 | Least squares (Legendre) | Linear regression |
| 1901 | PCA (Pearson) | Unsupervised learning |
| 1944 | Logistic regression (Berkson) | Classification |
| 1957 | k-means algorithm (Lloyd) | Unsupervised learning |
| 1963 | Early support vector machine | Classification |
| 1979 | Otsu thresholding | Thresholding and edges |
| 1984 | Decision trees (CART) | Classification, Ensembles |
| 1986 | Backpropagation popularised | Training a network |
| 1986 | Canny edge detector | Thresholding and edges |
| 1989 | Q-learning | LLM and RL |
| 1995 | Random forests (Ho; Breiman 2001) | Ensembles |
| 1997 | LSTM | RNN, LSTM and GRU |
| 2001 | Viola-Jones Haar cascades | Haar cascades |
| 2010 | ReLU becomes popular | MLP |
| 2012 | Dropout | Training a network |
| 2014 | GRU | RNN, LSTM and GRU |
| 2014 | Adam optimiser | Training a network |
| 2015 | YOLO | Trained detection (YOLO) |

### Practice data

| When | Data set |
|---|---|
| 1936 | Iris flowers (Fisher): 150 flowers, 4 measurements |
| 1998 | MNIST handwritten digits, in LeCun's paper |
| 2017 | EMNIST: MNIST extended with letters |

### Languages, libraries and boards

| When | Tool |
|---|---|
| 1991 | Python |
| 2000 | OpenCV first test release |
| 2003 | Matplotlib |
| 2005 | Arduino project starts |
| 2006 | NumPy 1.0 (grew from Numeric, 1995) |
| 2009 | pandas released as open source |
| 2012 | Raspberry Pi |
| 2014 | API.AI, later renamed Dialogflow (2017) |
| 2016 | ESP32 |
| 2019 | MediaPipe released as open source |

```python
# 1986 idea, 2000 library, 1991 language, one line today
edges = cv2.Canny(gray, 100, 200)
```

> [!more] TL;DR
> The maths is old. What is new is data, fast chips and libraries that put a paper from decades ago into one line.

> [!more] Sources for these dates
> Years mark the first paper or release, which sources sometimes date differently.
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

## 2021 and 2022: autocomplete, then chat

First the AI finished your line of code. Then anyone could simply talk to it.

| When | What launched | Why it matters |
|---|---|---|
| 29 Jun 2021 | GitHub Copilot preview | Suggests code inside the editor |
| 21 Jun 2022 | Copilot opens to all developers | AI coding help becomes a normal product |
| 30 Nov 2022 | ChatGPT | Chat with AI reaches the public |

## 2023: more models, and the first tools

Competition starts, downloadable models appear, and models learn to ask a program to do something.

| When | What launched | Why it matters |
|---|---|---|
| 24 Feb 2023 | Meta LLaMA | A strong model researchers could run |
| 14 Mar 2023 | GPT-4 and the first Claude | A big jump in ability, and a rival |
| 13 Jun 2023 | OpenAI function calling | The model can request a tool in a fixed shape |
| 18 Jul 2023 | Llama 2 | Open-weight models spread |
| 6 Dec 2023 | Gemini 1.0 | Google's new family |

## 2024: thinking, using a computer, and MCP

The pieces an agent needs arrive one by one.

| When | What launched | Why it matters |
|---|---|---|
| Mar 2024 | Devin announced | Sold as an "AI software engineer" |
| 12 Sep 2024 | OpenAI o1-preview | Reasoning models: think longer, solve harder |
| 22 Oct 2024 | Claude computer use | A model operates screen, mouse and keyboard |
| 25 Nov 2024 | Model Context Protocol (MCP) | One plug shape for tools |

## 2025: the year of coding agents

Agents move into the terminal and editor, and a new word names the habit of letting them write.

| When | What launched | Why it matters |
|---|---|---|
| 20 Jan 2025 | DeepSeek-R1 | A strong reasoning model, openly released |
| 2 Feb 2025 | "Vibe coding" named by Andrej Karpathy | The habit gets a name |
| 24 Feb 2025 | Claude Code preview | An agent working in your terminal |
| 16 Apr 2025 | OpenAI Codex CLI | OpenAI's terminal agent |
| 16 May 2025 | Codex cloud preview | Agents work on a remote computer |
| 22 May 2025 | Claude Code generally available | Out of preview |
| Jun 2025 | Gemini CLI | Google joins the terminal |
| 7 Aug 2025 | GPT-5 | New OpenAI generation |
| 16 Oct 2025 | Agent Skills | Reusable instructions loaded when needed |
| 29 Oct 2025 | Cursor 2.0 | Several agents in parallel inside an editor |
| 18 Nov 2025 | Google Antigravity | An editor built around agents |
| 9 Dec 2025 | MCP donated to a foundation | Shared by the industry, not one company |
| 18 Dec 2025 | Agent Skills becomes an open standard | Other apps can use the same skills |

## 2026: apps for managing agents, and shared standards

The question changes from "can an agent code?" to "how do I run several, and share their setup?"

| When | What launched | Why it matters |
|---|---|---|
| 2 Feb 2026 | Codex desktop app | A control room for agents |
| 5 Feb 2026 | GPT-5.3-Codex and Claude Opus 4.6 | Models aimed at long coding work |
| 19 May 2026 | Antigravity 2.0 and Antigravity CLI | Desktop app, command line and developer kit |
| 28 Jul 2026 | Major MCP revision | The plug standard matures |
| 6 Aug 2026 | Agent Plugins 1.0 | A shared package for skills and MCP |
| 22 Oct 2026 | Agent Skills donated to the same foundation | Both standards under neutral care |
| Nov 2026 | New Claude 5.2, GPT-6.2 and Gemini 4 models | Where this page was written |

## So when did agentic coding arrive?

There is no single birthday. Devin showed the idea in March 2024, but **2025** is when it became an everyday tool: Claude Code and Codex appeared in the terminal, and Cursor and Antigravity built editors around agents. What changed was that three things were finally good enough together: models that reason, reliable tool calls, and harnesses that run the loop safely.

```flow
code | 2021: Autocomplete | You write
chat-text | 2022: Chat | You copy
wrench | 2023: Tool use | It calls a tool
robot | 2025: Coding agent | You review
list-checks | 2026: Agent teams | You direct
```

This is a short, chosen list, not everything that happened. Most ideas also appeared in research before the product did.

> [!more] TL;DR
> Chat in 2022, tools in 2023, reasoning in 2024, coding agents in 2025, many agents and shared standards in 2026.

> [!more] Timeline sources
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

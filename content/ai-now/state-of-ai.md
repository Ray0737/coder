---
title: State of AI
summary: What people actually use in late 2026: models, APIs, harnesses, skills and plugins.
---

> [!warn] Written in November 2026. AI moves in months, not years. The ideas on this page last longer than the product names, so check names before you rely on them.

## The whole stack

Using AI today is like running a kitchen. The **model** is the cook, the **harness** is the kitchen around the cook, and everything else is tools and recipes handed in.

```
You                        say what you want
 └─ App                    chat window, editor or terminal
     └─ Harness            runs the loop, tools, memory, permissions
         ├─ Model          reads text, writes text (called through an API)
         ├─ Tools / MCP    files, search, calendar, database
         ├─ Skills         written instructions for a kind of task
         └─ Plugins        a bundle of the above, installed in one step
```

Another way to see it is as a team. You are the manager, the model is a very well-read new worker, and the harness is the office: it gives the worker a computer, files and rules about what needs your signature. A brilliant worker with no office can only talk.

| Question | Which layer answers it |
| --- | --- |
| Why is the answer wrong? | Usually the context or the model |
| Why can it not open my file? | The harness or a missing tool |
| Why does it keep forgetting my rules? | Context: put them in a rules file or a skill |

> [!more] TL;DR
> The model thinks. The harness lets it act. Tools, skills and plugins decide what it can do and how well.

## How we got here

AI is much older than ChatGPT, going back to the 1940s. The last few years took it from autocomplete to agents. The full story has its own page.

```cta
clock | History of AI | From 1943 to today, with dates.
Open the page | @chapter#ai-now/history-of-ai | What launched, and when
```

## Models, tokens and context

A **model** (LLM) predicts the next piece of text. It reads and writes in **tokens**, which are words or parts of words. The **context window** is everything it can see at once, like the size of a desk: what falls off the desk is forgotten.

```
"unbelievable results"  ->  [un] [believ] [able] [ results]

context window = instructions + chat so far + files
               + tool results + the answer
```

Bigger models are usually better at hard problems, but slower and more expensive. Many also have a **thinking** or reasoning setting that spends extra tokens before answering.

| Kind | Examples of families | Good for |
|---|---|---|
| Closed, used online | GPT, Claude, Gemini | Strongest results, nothing to set up |
| Open-weight, downloadable | Qwen, DeepSeek, Kimi, GLM | Running it yourself, privacy, tinkering |

A rough rule for English is that one token is about four characters. Thai usually needs more tokens than English to say the same thing, so it can cost more and fill the context sooner.

A long chat gets heavier: every new message is sent together with the earlier ones. Quality can also drop when the context is crowded with old attempts. Starting a fresh chat for a new task is often the best fix. Some tools **compact** the context, which means replacing the old part with a summary, so small details may be lost.

> [!more] TL;DR
> Tokens are the unit you pay for. Context is limited. Pick the smallest model that does the job.

## How a model learns

A model learns by guessing the next token over huge amounts of text, then gets fine-tuned to be a helpful assistant. AI Development teaches this properly.

```cta
brain | LLM and RL | Next-token prediction, fine-tuning and temperature.
Open the chapter | @chapter#ai-development/llm-and-rl | AI Development
```

## AI providers

A **provider** is the company that trains a model and sells access to it. Their models, scores, strengths and prices have a page of their own.

```cta
buildings | AI Providers | Who makes what, and what it costs.
Open the page | @chapter#ai-now/ai-providers | Models, benchmarks and plans
```

## API: using a model from your own code

A chat app is for people. An **API** is for programs. You send a request with a secret **key**, the model sends text back, and you pay per token. It is like ordering through a drive-through window instead of cooking.

```python
# the shape of almost every model API (names differ between companies)
reply = client.generate(
    model="model-name",
    system="You are a patient Python tutor.",
    messages=[{"role": "user", "content": "Why is my loop endless?"}],
)
print(reply.text)
```

> [!warn] Never put an API key inside code you push to GitHub. Keep it in an environment variable or a `.env` file that Git ignores. A leaked key means someone else spends your money.

> [!more] TL;DR
> App for chatting, API for building. Guard the key.
>
> Think about the two prices. A subscription is a monthly ticket for a person using an app. API use is a meter: you pay for **input tokens** you send and **output tokens** you get back, and output usually costs more. A loop that calls the model by mistake can spend money quickly, so set a spending limit.
>
> Three things to know before building: replies can be **streamed** word by word so users do not stare at a blank screen; requests can fail or be limited (**rate limit**), so handle errors; and you can ask for a fixed shape such as JSON when your program has to read the answer.

## Prompting and context

A **prompt** is what you tell the model. A good one reads like a clear note to a new teammate: the goal, the facts they cannot guess, and what "done" looks like. Choosing what the model gets to see is called **context engineering**, and it usually matters more than clever wording.

```
Weak:    fix my code

Better:  This function should return the average of a list.
         For [] it crashes with ZeroDivisionError. It should return 0.
         Change only this function.
```

Another way to check a prompt: hand it to a classmate. If they would have to ask you three questions, the model needs those answers too.

| Instead of | Say |
| --- | --- |
| Make it better | Make it shorter, for a Grade 10 reader, keep the examples |
| It does not work | Paste the error, what you expected and what happened |
| Write a website | One page, plain HTML, shows my three projects, works on a phone |
| Do not be wrong | If you are not sure, say so and tell me how to check |

For long projects, keep the standing rules in a file in the project (names like `AGENTS.md` or `CLAUDE.md` are common). The harness reads it at the start, so you stop repeating yourself.

> [!more] TL;DR
> Goal, facts, limits, finish line. Paste the exact error.

## Agents and the harness

A chatbot answers once. An **agent** keeps going: it plans, uses a tool, reads the result and decides the next step. The program that runs this loop is the **harness**. It provides the tools, asks your permission before risky actions and keeps the memory. The same model can feel very different in two harnesses.

```flow
lightbulb | 1. Goal | You ask
brain | 2. Pick | Model chooses
play | 3. Run | Harness acts
eye | 4. Read | Model checks
check-circle | 5. Done | Or back to 2
```

Steps 2 to 4 repeat until the job is done.

Some harnesses can start **subagents**, extra copies that each take one part of a job, and **hooks**, your own scripts that run automatically at set moments, such as after every file edit.

Here is the same loop as a real session:

```
You      "The test is failing, fix it."
Model    read test_average.py
Harness  (shows the file)
Model    run the tests
Harness  ZeroDivisionError on line 3
Model    edit average.py, add the empty-list check
Harness  asks you: allow this edit?  yes
Model    run the tests again
Harness  all passed
Model    "Fixed. [] now returns 0."
```

The model never touched your computer. It only asked, and the harness did the work. That is why permissions live in the harness: reading is usually safe to allow, while deleting files, spending money or sending messages should ask you first.

> [!more] TL;DR
> Agent = model + tools + a loop. Harness = the thing that runs the loop and keeps it safe.
>
> **Memory** is also the harness's job. The model forgets everything after the chat, so the harness saves notes to files and shows them again next time.
>
> A **subagent** is like asking a friend to search the library while you keep writing: it works in its own context and returns only the result. A **hook** is like an automatic door: it fires every time, whether or not the model remembers.

## Tools and MCP

A model only produces text. A **tool** is a function the harness offers, such as "read this file" or "search the web": the model asks, the harness runs it. **MCP** (Model Context Protocol) is a shared plug shape for tools, like USB. Write a connection once and many apps can use it.

```
AI app  <── MCP ──>  GitHub server
        <── MCP ──>  Calendar server
        <── MCP ──>  your own server
```

What a tool call looks like underneath:

```
{ "tool": "read_file", "input": { "path": "average.py" } }    <- the model writes this
{ "result": "def average(xs): return sum(xs)/len(xs)" }       <- the harness answers
```

The model only writes a request in a fixed shape. This is why a good tool description matters: the model chooses tools by reading it. Too many connected tools also costs context and makes the choice harder.

> [!warn] Text a tool brings back, such as a web page or an email, can contain hidden instructions meant to trick the model. This is called **prompt injection**. Treat outside text as information, never as orders.

> [!more] TL;DR
> Tools give the model hands. MCP makes the same hands fit different apps.

## Skills

A **skill** is a folder of written instructions, sometimes with scripts, that the agent opens only when the task needs it. Think of a recipe card taken out of the drawer. It saves you from explaining the same thing every time, without filling the context window all day.

```
my-skills/
  lab-report/
    SKILL.md        name, when to use it, the steps
    template.md
```

```markdown
---
name: lab-report
description: Use when writing a physics lab report.
---
1. Sections: aim, method, results, conclusion.
2. Every number needs a unit.
```

How is a skill different from a long prompt? A prompt is spoken once. A skill is saved, shared and picked up automatically: the agent reads only the short `description` first, and opens the rest when the task matches. So you can keep many skills without filling the context.

| Use | When |
| --- | --- |
| A prompt | A one-off request |
| A rules file | Something true for the whole project |
| A skill | A procedure needed only for some tasks |
| A hook | Something that must happen every time, no exceptions |

> [!more] TL;DR
> Skill = reusable instructions, loaded on demand.

## Plugins

A **plugin** is a bundle you install in one step: skills, MCP connections and, in some apps, hooks or commands. Like a phone app that brings new abilities. Shared formats appeared in 2026, but not every part works in every app.

```
plugin
 ├─ skills/        how to do things
 ├─ MCP config     what it can connect to
 └─ extras         hooks, commands (depends on the app)
```

> [!warn] A plugin or MCP server can read your files and run commands. Install only from sources you trust, and read what it asks permission for.

Why bother with bundles? A team can set up the same tools for everyone in one step, and updates arrive together. The price is trust: installing one is closer to installing an app than to copying a note.

> [!more] TL;DR
> Skills teach, MCP connects, a plugin packs them together.

## RAG: letting it read your own material

A model has never seen your class notes or your club's files. **RAG** fixes that without retraining: search your documents first, then hand the best matching parts to the model along with the question. It is an open-book exam where someone else finds the right page.

```
your notes ──> cut into pieces ──> stored so they can be searched

question ──> find the closest pieces ──> question + pieces ──> model ──> answer
```

The search often uses **embeddings**, numbers that place texts with similar meaning close together, so "how fast is the robot" can find a page that says "velocity". If the search finds the wrong page, the answer will be wrong however clever the model is.

> [!more] TL;DR
> Search first, then ask. Good search matters as much as a good model.

## What people use now

Names as of November 2026, listed so you can recognise them, not ranked.

| Job | Examples |
|---|---|
| Chat assistant | ChatGPT, Claude, Gemini |
| Coding agent | Claude Code, Codex, Antigravity, GitHub Copilot, Cursor |
| Open-source coding agent | OpenCode, Cline, Aider |
| Run models on your own computer | Ollama, LM Studio |

To choose: what is the task, what does it cost, where does your data go, and does it need to work offline.

A **local model** runs on your own computer. It is private and works offline, but it is limited by your memory and graphics card, and is usually weaker than the large online ones. A **cloud** model is the opposite: strong and easy, while your text leaves your machine.

> [!more] TL;DR
> Learn one chat app and one coding tool well before collecting more.

## Using it without fooling yourself

Models can state wrong things with full confidence, called a **hallucination**. Treat the answer like a classmate's: useful, but check it.

```
1. Run the code.                 Does it do what it said?
2. Test the odd cases.           empty list, zero, wrong type
3. Open the source it names.     does the page exist and say that?
4. Ask yourself.                 can I explain this without the AI?
```

Do not paste passwords, ID numbers or other people's private details. Follow your teacher's rule on what AI may be used for, and say when you used it.

Why do hallucinations happen? The model is built to produce a likely continuation, and a made-up book title can look just as likely as a real one. Watch most closely for quotes, references, numbers, dates and function names.

There is also a quieter risk: letting it think for you. Try the problem yourself first, then ask for a hint before asking for the answer. In an exam, only what is in your own head comes with you.

## Try it

1. Draw the stack from the first section from memory.
2. Rewrite "help me with my robot" as a prompt with a goal, facts and a finish line.
3. Write a `SKILL.md` for a task you repeat often.
4. Take one AI answer from this week and check it with the four steps above.

## Quick recap

| Word | Real-life picture | What it means |
|---|---|---|
| Model | The cook | Turns text into more text |
| API | A drive-through window | How your program talks to the model |
| Harness | The kitchen | Runs the loop, tools and permissions |
| MCP | A USB plug | One way to connect tools to apps |
| Skill | A recipe card | Instructions loaded when needed |
| Plugin | An installed app | Skills and connections in one package |

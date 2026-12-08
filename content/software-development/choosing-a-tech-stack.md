---
title: Choosing a tech stack
summary: What TypeScript, TSX, React, Next.js, Node.js and the rest are for, and how to pick without getting lost.
---

> [!aha] Choose the smallest stack that does the job. Add a tool when you feel the problem it solves.

A **tech stack** is the set of tools a project is built with.

## Words that get mixed up

| Name | What it is |
|---|---|
| JavaScript (`.js`) | The language browsers run |
| TypeScript (`.ts`) | JavaScript with types, catches mistakes before running |
| JSX, TSX (`.jsx`, `.tsx`) | HTML-like markup written inside JavaScript or TypeScript |
| React | Library for building a page from reusable parts called components |
| Vue, Svelte, Angular | Other choices for the same job as React |
| Next.js, Nuxt, SvelteKit | Frameworks around React, Vue and Svelte: routing, server code, building |
| Node.js | Runs JavaScript outside the browser |
| npm | Installs JavaScript packages |
| Vite | Runs a local dev server and builds the files |
| Tailwind CSS | Styling with small ready-made class names |

A TSX component looks like this:

```
function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>;
}
```

Browsers cannot run TSX directly. A build tool turns it into JavaScript.

## HTML or TypeScript?

You do not pick one **instead of** the other. They do different jobs.

| | HTML | CSS | JavaScript | TypeScript |
|---|---|---|---|---|
| Kind | Markup language | Style language | Programming language | Programming language |
| Job | What is on the page | How it looks | What it does | Same as JavaScript, with type checks |
| Has `if` and loops | No | No | Yes | Yes |
| Browser runs it directly | Yes | Yes | Yes | **No**, it is turned into JavaScript first |
| File | `.html` | `.css` | `.js` | `.ts`, `.tsx` |

Every web page ends up as HTML in the browser, even one written in TSX. The real choices are these two.

## Choice 1: JavaScript or TypeScript

```js
// JavaScript: runs, gives the wrong answer
const add = (a, b) => a + b;
add('5', 10);            // '510'
```

```
// TypeScript: the mistake is shown before you run it
const add = (a: number, b: number) => a + b;
add('5', 10);            // error: '5' is a string, not a number
```

| | JavaScript | TypeScript |
|---|---|---|
| Setup | None | A compiler or build tool |
| Mistakes found | Often while running | Many while typing |
| Editor help | Good | Better |
| Choose it when | Learning, small scripts | Bigger apps, teams, long-lived projects |

TypeScript checks your code, not the data that arrives while it runs. Input from users and APIs still needs checking.

## Choice 2: plain HTML or TSX

| | HTML with a little JavaScript | TSX with React |
|---|---|---|
| You write | The page itself | Functions that produce the page |
| Updating the screen | You change elements yourself | You change data, React redraws |
| Repeated parts | Copied, or built in JavaScript | One component used many times |
| Build step | No | Yes |
| Choose it when | Mostly reading: portfolio, notes, landing page | Mostly interacting: dashboard, shop cart, chat |

## Which should I learn first?

1. HTML and CSS: make a page that looks right on a phone.
2. JavaScript: make it respond.
3. TypeScript: when your own mistakes about types start to cost time.
4. React with TSX: when updating the screen by hand gets messy.

Skipping to step 4 is possible, but errors are much harder to understand without steps 1 and 2.

## Front end choices

| Choice | Good when | Cost |
|---|---|---|
| Plain HTML, CSS, JS | Small or mostly text sites, learning | Repeating yourself as it grows |
| React or Vue or Svelte with Vite | Many interactive parts | A build step and more concepts |
| Next.js, Nuxt, SvelteKit | App with pages, server code and search visibility | The most to learn |

## Back end choices

| Language | Popular frameworks | Choose it when |
|---|---|---|
| JavaScript, TypeScript | Express, Fastify, NestJS | You want one language for both sides |
| Python | Flask, FastAPI, Django | You know Python or use AI libraries |
| Go | Standard library, Gin | You want small fast services |
| Java, C# | Spring Boot, ASP.NET | Large company systems |
| PHP | Laravel | Many existing websites |

## Starting points

| Project | A sensible stack |
|---|---|
| Portfolio | HTML and CSS, on a static host |
| Interactive dashboard | React, TypeScript, Vite |
| Class app with accounts | Next.js with a hosted database such as Supabase or Firebase |
| API for your AI model | FastAPI |

These are starting points, not rules.

## Questions to ask

1. What must it do? List the features first.
2. What do you or your team already know?
3. Is the documentation good and is it still maintained?
4. Where will it run, and what does it cost?
5. Can you do it without adding another tool?

## Try it

1. Pick a project idea and write its stack in one line.
2. For each tool in that line, say what would break without it.

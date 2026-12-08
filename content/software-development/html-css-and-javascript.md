---
title: HTML, CSS and JavaScript
summary: The three languages every browser understands, with a tiny page that uses all of them.
---

> [!aha] HTML is the skeleton, CSS is the clothes, JavaScript is the muscles.

## One tiny site

```
my-site/
├── index.html      what is on the page
├── style.css       how it looks
└── app.js          what it does
```

`index.html`

```
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Counter</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Counter</h1>
  <button id="add">Clicked 0 times</button>
  <script src="app.js"></script>
</body>
</html>
```

`style.css`

```
body { font-family: sans-serif; text-align: center; }
button { padding: 12px 24px; border-radius: 8px; }
```

`app.js`

```js
const button = document.querySelector('#add');
let count = 0;
button.addEventListener('click', () => {
  count += 1;
  button.textContent = `Clicked ${count} times`;
});
```

Open `index.html` in a browser. No install, no build.

## What to learn in each

| Language | Learn first |
|---|---|
| HTML | Headings, links, images, forms, using the right tag for the job |
| CSS | Box model, Flexbox, Grid, media queries for phones |
| JavaScript | Variables, functions, arrays, objects, events, `fetch` |

[MDN Web Docs](https://developer.mozilla.org/) is the reference to keep open.

> [!tip] Use real elements: `<button>` for actions, `<a>` for links, `alt` text on images, a `<label>` for each input. Keyboard and screen reader users get these for free.

> [!warn] Do not put text typed by users into `innerHTML`. Someone can type code that then runs in other people's browsers. Use `textContent`.

## Try it

1. Add a reset button.
2. Make the button bigger on narrow screens with a media query.
3. Add a text box and show a greeting with the typed name, using `textContent`.

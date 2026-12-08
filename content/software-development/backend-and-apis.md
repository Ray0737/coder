---
title: Backend and APIs
summary: What the server side does, a small API you can run, and the rules that keep it safe.
---

> [!aha] An API is a menu. It lists what you may ask for and what you will get back.

## What the back end is for

- Keep secrets, such as API keys
- Check who the user is and what they may do
- Read and write the database
- Do work that the browser must not be trusted with, such as prices

## A small API with only Node.js

Save as `server.js`:

```js
const http = require('node:http');

http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/api/hello') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'Hello' }));
    return;
  }
  res.writeHead(404);
  res.end('Not found');
}).listen(3000);
```

```bash
node server.js
```

Open `http://localhost:3000/api/hello`. `localhost` means your own computer, so friends cannot reach it. Press `Ctrl+C` to stop.

The front end asks for it like this:

```js
const res = await fetch('/api/hello');
if (!res.ok) throw new Error(res.status);
const data = await res.json();
```

A relative address like this works when the page comes from the same server.

## Words

| Word | Meaning |
|---|---|
| Endpoint | One address of the API, such as `/api/hello` |
| JSON | The usual text format for data |
| REST | A common style: addresses name things, methods name actions |
| Webhook | Another service calls **your** endpoint when something happens, as LINE does for a chatbot |
| Authentication | Who are you? |
| Authorization | What may you do? |
| Environment variable | A setting or secret kept outside the code |

## Safety rules

> [!warn] Everything from the browser can be faked. Check it again on the server, even if the form already checked it.

| Rule | Why |
|---|---|
| Keys stay on the server, in environment variables | Anything sent to the browser can be read |
| Never store plain passwords | Use a sign-in service or a proven library |
| Check permission on every request | Hiding a button does not stop a request |
| Limit how often one user can call | Stops abuse and surprise bills |

## Try it

1. Add `/api/time` that returns the current time.
2. Request an address you did not define and check the status in the Network tab.

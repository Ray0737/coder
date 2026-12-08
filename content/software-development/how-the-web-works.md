---
title: How the web works
summary: Client, server, request and response, and what front end, back end and database each do.
---

> [!aha] The web is asking and answering. Your browser asks, a server somewhere answers.

## A restaurant

| Restaurant | Web | Job |
|---|---|---|
| Dining table and menu | **Front end** (browser) | What you see and click |
| Waiter | **API** | Carries orders and food |
| Kitchen | **Back end** (server) | Applies the rules and does the work |
| Fridge and storeroom | **Database** | Keeps things for later |

## What happens when you open a page

```
You type https://example.com
   │
   ├─ 1. DNS: turn the name into an IP address
   ├─ 2. Browser sends a request:  GET /
   ├─ 3. Server sends a response:  200 OK + HTML
   └─ 4. Browser draws it, then asks for CSS, JavaScript and images
```

`https` means the conversation is encrypted.

## Methods and status codes

| Method | Meaning |
|---|---|
| `GET` | Read something |
| `POST` | Create or send something |
| `PUT`, `PATCH` | Replace or change something |
| `DELETE` | Remove something |

| Code | Meaning |
|---|---|
| `200` | OK |
| `301`, `302` | Moved, go to another address |
| `400` | Your request is wrong |
| `401`, `403` | Not signed in, or not allowed |
| `404` | Not found |
| `500` | The server broke |

Codes starting with `4` mean look at the request. Codes starting with `5` mean look at the server.

## Static or dynamic

| | Static site | Web app with a back end |
|---|---|---|
| Pages | Files sent as they are | Made or filled with data per request |
| Needs a database | No | Usually |
| Good for | Portfolio, notes, documentation | Accounts, shopping, shared data |
| Difficulty | Low | Higher |

This site is mostly static: lesson files are sent to your browser, and your notes stay in the browser.

## See it yourself

Press `F12`, open the **Network** tab and reload. Each line is one request. Click one to see its method, status and response.

## Try it

1. Open the Network tab on any site and count the requests.
2. Visit an address that does not exist and find the status code.

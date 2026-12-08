---
title: Hosting and deploying
summary: Where a website can live, how a push becomes a live page, and what to check before sharing the link.
---

> [!aha] Hosting is renting a computer that never sleeps, so others can reach your project.

## Choose by what you built

| You built | Hosting type | Examples |
|---|---|---|
| Static files only | Static host | GitHub Pages, Vercel, Netlify, Cloudflare Pages |
| Front end with small server functions | Serverless | Vercel, Netlify, Cloudflare Workers |
| A server that keeps running | App platform | Render, Railway, Fly.io |
| Full control of a machine | Virtual server (VPS) | DigitalOcean, AWS EC2 |
| A database | Managed database | Supabase, Neon, MongoDB Atlas |

Free plans, limits and prices change often. Read the provider's current page before you depend on one.

## From push to live

Most static and serverless hosts follow the same steps:

1. Sign in with GitHub and choose your repository.
2. Set the build command and output folder, if your project has a build.
3. Add environment variables in the host's settings, not in the code.
4. Deploy.

After that, a push to the main branch usually updates the live site. Many hosts also make a **preview** address for each pull request.

## Domain names

| Part | Job |
|---|---|
| Free address from the host | Enough for class projects |
| Your own domain | Bought from a registrar, renewed each year |
| DNS record | Points the name at the host |
| HTTPS certificate | Encrypts the connection, often set up by the host |

## Check before you share

- Opens on a phone
- No keys or passwords in the code or the browser
- A wrong address shows a helpful page
- Database access rules are set
- You know where the logs are and how to roll back
- If it can cost money, a spending limit or alert is set

> [!warn] Putting something online makes it public. Do not publish other people's names, photos or data without permission.

## Where to go next

| Topic | Look up |
|---|---|
| Containers | Docker |
| Sign-in | OAuth |
| Speed | Caching, CDN, Lighthouse |
| Security | OWASP Top 10 |
| Larger systems | System design |

## Try it

1. Put the counter page from this folder on a static host.
2. Change the text, push and watch the live page update.

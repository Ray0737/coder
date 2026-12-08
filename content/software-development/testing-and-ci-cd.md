---
title: Testing and CI/CD
summary: The path from an idea to a live site: plan, write, test, review, stage and deploy.
---

> [!aha] CI/CD is a robot helper. Every time you push, it runs your checks, and ships only if they pass.

## The workflow

```
plan -> branch -> write -> test -> push -> pull request
                                              │
                                   CI runs the checks
                                              │
                              review -> preview or staging
                                              │
                                  merge -> deploy -> watch
                                                      │
                                       a bug? start again
```

| Step | What you do |
|---|---|
| Plan | Write what it should do, often as a GitHub issue |
| Write | Small change on its own branch |
| Test | Prove it works, and that old things still work |
| Review | Someone reads it in a pull request |
| Stage | Try it somewhere that looks like the real site |
| Deploy | Put it where users are |
| Watch | Read logs and error reports |

## Environments

| Name | Who uses it | Data |
|---|---|---|
| Development | You, on your computer | Fake |
| Staging or preview | Team and testers | Test data |
| Production | Real users | Real |

Each has its own settings and keys. Do not test on production data.

## Kinds of test

| Kind | Checks | Speed |
|---|---|---|
| Unit | One function | Fast |
| Integration | Parts together, such as API and database | Medium |
| End to end | A user clicking through the site (Playwright, Cypress) | Slow |

## A test with Node.js

Save as `grade.test.js`:

```js
const test = require('node:test');
const assert = require('node:assert');

const grade = score => score >= 50 ? 'pass' : 'fail';

test('50 passes', () => assert.strictEqual(grade(50), 'pass'));
test('49 fails', () => assert.strictEqual(grade(49), 'fail'));
```

```bash
node --test
```

In a real project the function lives in its own file and the test imports it. Python has `pytest` and `unittest` for the same job.

## CI and CD

| Term | Meaning |
|---|---|
| CI, continuous integration | Every push is built and tested automatically |
| Continuous delivery | Always ready to release, a person presses the button |
| Continuous deployment | Passing changes go live by themselves |

With GitHub Actions, save this as `.github/workflows/test.yml`:

```
name: test
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: node --test
```

A green tick means the checks passed. A red cross means open the log and read it. Version numbers move on, so check the GitHub Actions documentation for current ones.

To stop a red change from being merged or deployed, you must set that rule. A workflow alone only reports.

## When a deploy goes wrong

1. Roll back to the last good version.
2. Then find the cause.
3. Add a test that would have caught it.

## Try it

1. Run the test above, then change `>=` to `>` and see which test fails.
2. Add the workflow to a repo and push.

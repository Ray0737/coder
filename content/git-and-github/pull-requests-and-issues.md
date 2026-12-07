---
title: Pull requests and issues
summary: Report problems as issues, propose changes as pull requests, review and merge them, and work on other people's projects.
---

> [!aha] An issue says "something should change". A pull request says "here is the change, please check it".

## Issues

An issue is a sticky note on the project wall: a bug, a task or an idea. Open the **Issues** tab and press **New issue**.

A useful bug report has four parts:

| Part | Example |
|---|---|
| Title | Robot turns right when told to turn left |
| Steps | Run `main.py`, press `A` |
| Expected | Turns left |
| What happened | Turns right, with the full error text if there is one |

Each issue gets a number such as `#12`. Add labels, assign a person, and close it when done.

## Open a pull request

1. Make a branch, commit and push it.

```bash
git switch -c fix-turn
git add motor.py
git commit -m "Fix left and right motor order"
git push -u origin fix-turn
```

2. Open the repo on GitHub and press **Compare & pull request**.
3. Check that **base** is `main` and **compare** is your branch.
4. Say what you changed and why. Write `Closes #12` so the issue closes when the PR is merged into the default branch.
5. Press **Create pull request**.

Not finished yet? Choose **Create draft pull request** from the arrow beside the button.

## Review

| Reviewer does | Author does |
|---|---|
| Reads **Files changed** | Answers each comment |
| Comments on a line | Fixes the code |
| Approves or requests changes | Commits and pushes to the **same branch** |

The pull request updates by itself after each push. Do not open a new one. Comment on the code, not on the person.

## Merge

Press **Merge pull request**. GitHub offers three ways:

| Button | Result in history | Use when |
|---|---|---|
| Create a merge commit | All your commits, plus a merge commit | You want the full story |
| Squash and merge | One commit | Many small "oops" commits |
| Rebase and merge | Your commits replayed in a straight line | You want no merge commit |

Then delete the branch and update your computer:

```bash
git switch main
git pull
git branch -d fix-turn
```

After **Squash and merge**, `git branch -d` may say the branch is not fully merged. Check that the PR shows **Merged**, then use `git branch -D fix-turn`.

If GitHub says **This branch has conflicts**, bring `main` into your branch, solve them and push:

```bash
git switch main
git pull
git switch fix-turn
git merge main
git push
```

## Someone else's project: fork

You cannot push to a stranger's repo. Press **Fork** to get your own copy, clone it, work on a branch, push, then open a PR back to the original.

```bash
git clone https://github.com/YOU/REPO.git
cd REPO
git remote add upstream https://github.com/OWNER/REPO.git
git pull upstream main     # get the owner's newest work
```

## Protect main in a team

In the repo's Settings, under Branches or Rules, require a pull request before merging into `main`. Then nobody changes it by accident. On the free plan this works for public repos.

## Try it

1. With a friend, open an issue on your repo.
2. Fix it on a branch and open a PR with `Closes` and the issue number.
3. Let your friend comment, push a fix, then merge.

---
title: Your first commits
summary: Turn a folder into a repository, choose what to save, write a good message and read the history.
---

> [!aha] Saving in Git takes two steps: `git add` chooses what goes in, `git commit` takes the picture.

## Three places

Think of posting a parcel. You have things on your desk, you put some into a box, then you seal the box and label it.

| Place | Parcel picture | Command to move on |
|---|---|---|
| Working folder | Things on the desk | `git add` |
| Staging area | Inside the open box | `git commit` |
| Repository | Sealed, labelled box on the shelf | |

## Make a repository

```bash
mkdir my-robot
cd my-robot
git init
```

`git init` adds a hidden `.git` folder. That folder **is** the history. Delete it and the history is gone.

What the commands do to your folders:

```
Documents/              <- start here
└── my-robot/           <- "mkdir my-robot" makes it, "cd my-robot" enters it
    └── .git/           <- "git init" makes this (hidden, "ls -a" shows it)
```

After you add some files, the project might look like this:

```
Documents/my-robot/
├── .git/               Git's own data, do not edit
├── .gitignore          list of files to skip
├── .env                secret keys, listed in .gitignore
├── main.py             tracked
├── motors/
│   └── drive.py        tracked, add it with: git add motors/drive.py
└── venv/               skipped, listed in .gitignore
```

Paths in commands start from the folder you are in. Run `pwd` to see it.

## The everyday loop

```bash
git status                  # what changed?
git add main.py             # put one file in the box
git add .                   # or everything in this folder
git commit -m "Add motor test"
git log --oneline           # list of save points
```

Run `git status` often. It is free, changes none of your files and usually tells you the next command to type.

| `git status` says | Meaning |
|---|---|
| Untracked files | New file Git has never saved |
| Changes not staged for commit | Edited, but not added yet |
| Changes to be committed | In the box, ready |
| nothing to commit, working tree clean | Everything is saved |

## See what changed

```bash
git diff             # edits not added yet
git diff --staged    # what is in the box
git show             # the last commit
```

If the screen shows `:` at the bottom, press `q` to leave.

## Good commit messages

Finish the sentence "This commit will ...".

| Weak | Better |
|---|---|
| `update` | `Fix left motor spinning backwards` |
| `asdf` | `Add ultrasonic distance reading` |
| `final final 2` | `Tune turn speed to 40 percent` |

Commit small and often. One commit, one idea.

## Files that must stay out

Make a file named `.gitignore` in the project folder. Git skips everything listed in it.

```
.env
venv/
__pycache__/
*.pt
node_modules/
```

> [!warn] Never commit passwords, API keys or LINE channel tokens. Deleting the line in a later commit does not remove it from history. If a secret was pushed, treat it as stolen: cancel it and make a new one.

`.gitignore` only affects files Git is not tracking yet. To stop tracking a file and keep it on your disk:

```bash
git rm --cached .env
git commit -m "Stop tracking .env"
```

## Try it

1. Make a repo with one text file and commit it.
2. Edit the file, then run `git diff` before `git add`.
3. Add a `.env` file, list it in `.gitignore` and check that `git status` no longer shows it.

## Quick recap

| Command | What it does |
|---|---|
| `git init` | Start watching this folder |
| `git status` | Show what changed |
| `git add` | Choose what to save |
| `git commit -m` | Save with a message |
| `git log --oneline` | Show the history |
| `git diff` | Show the exact changes |

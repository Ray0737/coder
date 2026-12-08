---
title: Push, pull and clone
summary: Put your repository on GitHub, copy one down, and keep both sides up to date.
---

> [!aha] Your commits do not reach GitHub until you push. A commit alone stays on your computer.

## Step through it

Pick a story, then press `<` and `>` to move one command at a time. The top panel is GitHub, the bottom panel is your computer. A dashed circle is a commit you have fetched but not merged yet.

```widget
gitflow
```

## Two ways to start

| You have | Do this |
|---|---|
| A repo already on GitHub | `git clone` it |
| A folder on your computer | Make an empty repo on GitHub, then connect it |

## Clone

```bash
git clone https://github.com/USER/REPO.git
cd REPO
```

You get the files, the whole history and a remote called `origin`.

Clone **makes a new folder** inside the folder you are standing in. Say you are in `Documents` and clone a repo called `my-robot`:

```
Documents/              <- you run "git clone" here
└── my-robot/           <- new folder made by clone, "cd my-robot" next
    ├── .git/           <- history and the address of origin (hidden)
    ├── .gitignore
    ├── README.md
    ├── main.py
    └── motors/
        └── drive.py
```

| Command | Folder you end up with |
|---|---|
| `git clone URL` | `Documents/my-robot/` |
| `git clone URL robot2` | `Documents/robot2/` |
| `git clone URL .` | Files go straight into the current folder, which must be empty |

Run `pwd` to see where you are before you clone. Do not clone inside another repo.

## Clone, fetch and pull: what is different

All three download from GitHub. They differ in **what changes on your computer**.

| | `git clone` | `git fetch` | `git pull` |
|---|---|---|---|
| When | Once, to get the project | Any time, to look | Any time, to update |
| Need the folder already | No, it makes it | Yes | Yes |
| Downloads new commits | All of them | Yes | Yes |
| Changes your branch | Creates it | **No** | **Yes** |
| Changes your files | Creates them | **No** | **Yes** |
| Can cause a conflict | No | No | Yes |

`git pull` is `git fetch` followed by `git merge`.

### Same story, three commands

A friend adds `sensor.py` on GitHub. Watch your folder.

```
BEFORE                  AFTER git fetch             AFTER git pull
my-robot/               my-robot/                   my-robot/
├── README.md           ├── README.md               ├── README.md
└── main.py             └── main.py                 ├── main.py
                                                    └── sensor.py
                        (sensor.py is downloaded    (now it is in your folder)
                         into .git, not shown yet)
```

After a fetch, look first and merge when you are ready. Run these inside `my-robot/`:

```bash
git fetch
git status                        # "Your branch is behind 'origin/main' by 1 commit"
git log --oneline main..origin/main   # which commits are new?
git diff main origin/main             # which lines are different?
git merge origin/main                 # now take them
```

`main` is your branch. `origin/main` is your computer's note of where GitHub's `main` was at the last fetch.

If you only want to copy the project once, use `clone`. If you already have the folder, **never clone again** to update it: use `pull`.

## Fetch, then pull, then merge?

Not all three. `pull` already contains the other two. Pick **one** way:

| Way | Commands | Choose it when |
|---|---|---|
| Quick | `git pull` | You just want the newest version |
| Careful | `git fetch`, look, then `git merge origin/main` | You want to see the changes first |

## Which one overwrites my local folder?

| Command | Your committed work | Your uncommitted edits |
|---|---|---|
| `git fetch` | Untouched | Untouched |
| `git pull` or `git merge` | Kept and combined with the new work | Kept. Git **stops** if it would have to overwrite them |
| `git restore file` | Kept | **Overwritten** for that file |
| `git reset --hard origin/main` | Your unpushed commits are **removed** from the branch | **Overwritten** |
| `git clean -fd` | Kept | Untracked files and folders are **deleted** |

So a normal `pull` does not wipe your folder. It updates files that GitHub changed, and asks you to solve a conflict if you both changed the same lines.

## Make my folder match GitHub exactly

Only when you want to **throw away** your local changes:

```bash
git fetch
git status                     # read what you are about to lose
git stash -u                   # puts uncommitted edits and new files aside
git switch main
git branch backup              # keeps main's commits before the reset
git reset --hard origin/main   # main now matches GitHub
```

> [!warn] Skip the `backup` and `stash` lines only if you are sure. Files listed in `.gitignore`, such as `.env`, are not saved by either one.

## Which folder to run commands in

```
Documents/              git clone works here
└── my-robot/           all other git commands work here
    └── motors/         and here: Git looks upward for .git
```

| You run it in | Result of `git status` |
|---|---|
| `Documents/` | `fatal: not a git repository` |
| `Documents/my-robot/` | Works |
| `Documents/my-robot/motors/` | Works |

> [!tip] `git add .` means "this folder and below". From `motors/` it skips changes in `main.py`. Use `git add -A` to add everything in the repo.

## Connect your own folder

On GitHub press **New repository**. Do not tick "Add a README", so that it starts empty. Then, in a folder that already has at least one commit:

```bash
git remote add origin https://github.com/USER/REPO.git
git branch -M main
git push -u origin main
```

`-u` remembers where this branch goes. After that, plain `git push` is enough.

## Push and pull

```bash
git push              # send my commits up
git fetch             # download news, change none of my files
git pull              # fetch, then merge into my branch
git remote -v         # where does origin point?
```

| Command | Mail picture |
|---|---|
| `git fetch` | Collect the letters and leave them unopened |
| `git pull` | Collect the letters and file them |
| `git push` | Send your own letters |

## A safe daily routine

```bash
git switch main
git pull                          # 1. start from the newest version
git switch -c add-sensor          # 2. work on a branch
git add .
git commit -m "Add sensor code"   # 3. save as you go
git push -u origin add-sensor     # 4. send the branch
```

Then open a pull request on GitHub (next chapter).

## When push is rejected

If someone pushed before you, GitHub refuses your push so that their work is not lost. Take their commits first:

```bash
git pull
git push
```

Solve any conflict as in the last chapter, then push.

If `git pull` complains that you have divergent branches, choose once how to combine them, then pull again:

```bash
git config --global pull.rebase false    # merge (simplest)
```

> [!warn] Do not "fix" a rejected push with `git push --force`. It overwrites the remote and can delete your teammates' commits.

## Try it

1. Make an empty repo on GitHub and push a folder to it.
2. Edit a file on the website, then `git pull` and find the change on your computer.
3. Run `git log --oneline` and look for where `origin/main` is.

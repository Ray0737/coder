---
title: Git in VS Code
summary: What every part of the Source Control view does, and which command each button runs.
---

> [!aha] The buttons run the same Git commands you type. Learn the commands and the buttons make sense.

## Is it an extension?

Source Control is **built into VS Code**. You install nothing extra, only Git itself. Open it with the branch icon on the left bar or `Ctrl+Shift+G`. The number on the icon counts changed files.

Open the project **folder** (File, Open Folder), not one file, so VS Code can find `.git`.

## The map

```
SOURCE CONTROL
v Changes
  v coder          main*   (sync) (commit) (refresh) ...
    [ Message (Ctrl+Enter to commit) ]
    [        Commit            |v]
    v Changes                          17
        shell.js                        M
        sitemap.xml                     M
        content/git-and-github/new.md   U
v Graph            Auto  (target) (fetch) (pull) (push) (refresh) ...
    o  Merge pull request ...          main
    |  fix: ...
```

| What you see | Meaning |
|---|---|
| Two or more repo names | The opened folder holds several repos. Check which one you are committing to |
| `main` | The branch you are on. It is also at the bottom left, click it to switch or create a branch |
| `*` after the branch | You have changes that are not committed |
| Message box | The commit message. The sparkle icon asks AI to write one, so read it before using it |
| Commit button arrow | More choices: Commit & Push, Commit & Sync, Commit (Amend) |

## Letters beside files

| Letter | Meaning |
|---|---|
| `U` | Untracked: a new file |
| `M` | Modified |
| `A` | Added to staging |
| `D` | Deleted |
| `R` | Renamed |
| `!` | Merge conflict, fix it before committing |

Click a file to see its **diff**: old on the left, new on the right.

## Buttons and their commands

| Button | Command |
|---|---|
| `+` beside a file | `git add file` |
| `−` beside a staged file | `git restore --staged file` |
| Curved arrow (Discard Changes) | `git restore file`, or delete the file if it is new |
| Commit | `git commit` |
| Sync | `git pull` then `git push` |
| Fetch, Pull, Push above the graph | `git fetch`, `git pull`, `git push` |
| Publish Branch | `git push -u origin branch` |

> [!warn] **Discard Changes** throws your work away. For a new file it removes the file itself. Read the box that pops up before you confirm.

If nothing is staged and you press Commit, VS Code may offer to stage **all** changes. Check the list first, so a `.env` or a big model file does not slip in.

## A full round with buttons

1. Click the branch name at the bottom left, choose **Create new branch**.
2. Edit and save your files.
3. Press `+` on the files you want.
4. Type a message and press **Commit**.
5. Press **Publish Branch**.
6. Open a pull request on GitHub.

To clone, press `Ctrl+Shift+P`, run **Git: Clone**, paste the address and choose the parent folder.

## The graph

The graph is `git log` drawn as a picture. Each dot is a commit and each coloured line is a line of work. Lines splitting means a branch, lines joining means a merge. A branch label marks where that branch is now. A cloud mark is the copy on GitHub (`origin`). If the two labels sit on different dots, you have something to push or pull.

## Merge conflicts

VS Code shows links above the conflict: **Accept Current Change**, **Accept Incoming Change**, **Accept Both Changes**. Choose, check the code, save, press `+`, then **Commit**.

## Optional extensions

| Extension | Adds |
|---|---|
| GitHub Pull Requests | Read, review and merge PRs and see issues inside VS Code |
| GitLens | Shows who last changed each line, and more history views |

Install from the Extensions view (`Ctrl+Shift+X`). Check the publisher's name before you install.

## Try it

1. Change a file and find its diff.
2. Stage one of two changed files and commit only that one.
3. Find your commit in the graph, then push and watch the labels move.

---
title: Common Git errors
summary: Find the message on your screen, learn what it means and fix it.
---

> [!aha] Read the whole message. Git often prints the command that fixes the problem a few lines below the word `error` or `fatal`.

## Setup and sign-in

| Message | Why | Fix |
|---|---|---|
| `git: command not found` or `'git' is not recognized` | Git is not installed, or the terminal was open during install | Install Git, then open a new terminal |
| `fatal: not a git repository` | You are in the wrong folder | `cd` into the project. Use `git init` only for a new project |
| `Please tell me who you are` | Name and email are not set | `git config --global user.name` and `user.email` |
| `Authentication failed` or `Support for password authentication was removed` | A password was used, or an old sign-in is saved | `gh auth login`, or remove the saved `github.com` credential and push again |
| `Permission denied (publickey)` | GitHub does not know your SSH key | Add the `.pub` key to GitHub, then test with `ssh -T git@github.com` |
| `The requested URL returned error: 403` | Signed in as an account with no right to push | Check which account is saved, ask to be a collaborator, or fork |
| `detected dubious ownership` | The folder belongs to another user, common on USB drives and shared PCs | If you trust the folder, run the `safe.directory` command Git prints |

## Commit and branch

| Message | Why | Fix |
|---|---|---|
| `nothing to commit, working tree clean` | No changes since the last commit | Save your file in the editor first |
| `nothing added to commit` | You did not `git add` | `git add` the file, then commit |
| `pathspec 'name' did not match any file(s)` | Wrong spelling, or your copy does not know that branch yet | Check the name, run `git fetch`, then try again |
| `Your local changes to the following files would be overwritten` | Switching or pulling would destroy your edits | Commit them, or `git stash`, then repeat |
| `You are in 'detached HEAD' state` | You opened an old commit, not a branch | `git switch main`. To keep new work, first `git switch -c my-branch` |
| `Unable to create '.git/index.lock': File exists` | Another Git is running, or one crashed | Close other Git programs, then delete `.git/index.lock` |

## Push, pull and merge

| Message | Why | Fix |
|---|---|---|
| `src refspec main does not match any` | No commit yet, or the branch is named `master` | Commit first, then check `git branch` |
| `has no upstream branch` | First push of this branch | `git push -u origin branch-name` |
| `rejected ... (fetch first)` or `(non-fast-forward)` | The remote has commits you do not | `git pull`, then `git push` |
| `Need to specify how to reconcile divergent branches` | Both sides moved and no pull rule is set | `git config --global pull.rebase false`, then pull |
| `refusing to merge unrelated histories` | The two repos started separately, often because GitHub added a README | `git pull origin main --allow-unrelated-histories` |
| `remote origin already exists` | `origin` is set already | `git remote set-url origin URL` |
| `Repository not found` | Wrong URL, or a private repo you cannot see | Check `git remote -v` and your account |
| `CONFLICT (content): Merge conflict in file` | Same lines changed twice | Edit the file, `git add`, `git commit` |
| `You have not concluded your merge (MERGE_HEAD exists)` | A merge is half done | Finish it with `git commit`, or `git merge --abort` |
| `exceeds GitHub's file size limit of 100.00 MB` | A big file is in a commit | Remove it from the commit, see below |
| `GH013: Repository rule violations` | A rule blocked the push, often a secret found in your code | Read the reason. If it is a secret, remove it from the commit and replace the key |

## The big file trap

Deleting the file in a new commit is not enough, because the old commit still holds it. If it is only in your **last** commit and not pushed:

```bash
git rm --cached model.pt
git commit --amend --no-edit
git push
```

Then add the file to `.gitignore`. If it is in older commits, ask for help before rewriting history.

## Stuck on something else

1. Run `git status` and read all of it.
2. Copy the exact error text and search for it.
3. Before any command with `--force` or `--hard`, copy the whole project folder somewhere safe.
4. Open an issue or ask a friend. Include the command and the full message, with tokens and passwords removed.

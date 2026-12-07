---
title: Branches and merging
summary: Try an idea on its own branch, bring it back with a merge, and solve a conflict without panic.
---

> [!aha] A branch is a separate timeline where you can break things. `main` stays safe until you merge.

## Why branch

Think of cooking. You do not test a new spice in the whole pot. You take some into a small bowl, and use it in the pot only if it tastes good.

## Make and switch

```bash
git branch                      # list branches, * marks yours
git switch -c line-follower     # make a branch and move to it
git switch main                 # go back
```

Older guides use `git checkout -b name`. It does the same as `git switch -c name`.

## Merge it back

Go to the branch that should **receive** the work, then merge.

```bash
git switch main
git merge line-follower
git branch -d line-follower     # delete the finished branch
```

| Kind of merge | When it happens |
|---|---|
| Fast-forward | `main` did not move, so Git just slides it forward |
| Merge commit | Both branches have new commits, so Git joins them with one more commit |

If Git opens an editor for the merge message, save and close it. In `nano` press `Ctrl+O`, `Enter`, `Ctrl+X`. In `vim` type `:wq` and press `Enter`.

## Merge conflicts

A conflict happens when two branches changed the **same lines**. Git cannot guess which one you want, so it asks you.

```
<<<<<<< HEAD
speed = 40
=======
speed = 60
>>>>>>> line-follower
```

| Part | Meaning |
|---|---|
| Between `<<<<<<<` and `=======` | The version on your current branch |
| Between `=======` and `>>>>>>>` | The version coming in |

To solve it:

1. Run `git status` to see which files conflict.
2. Open each one. Keep what you want and delete all three marker lines.
3. Run your program to check it still works.
4. Save the result:

```bash
git add main.py
git commit
```

To give up and return to how things were before the merge:

```bash
git merge --abort
```

> [!tip] Fewer conflicts: pull before you start, keep branches short, and tell your team who is editing which file.

## Park unfinished work

Git may refuse to switch while you have uncommitted edits. Put them aside, then take them out when you return:

```bash
git stash            # put changes away
git switch main
git switch -         # back to the previous branch
git stash pop        # take them out again
```

A plain `git stash` leaves untracked files behind. Add `-u` to include them.

## Local or remote?

The same name can be three different things.

| Name | Where it lives | What it is |
|---|---|---|
| `fix-turn` | **Local**, your computer | Your branch. Your commits go here |
| `origin/fix-turn` | **Local**, your computer | A read-only note of where GitHub's branch was at the last fetch, pull or push |
| `fix-turn` on `origin` | **Remote**, GitHub | The shared branch that others see |

```bash
git branch              # local branches only
git branch -r           # origin/... notes only
git branch -a           # both
git branch -vv          # which remote branch each one follows, and ahead or behind
```

> [!warn] A new branch is local only. Nobody can see it until you push it. Deleting it on one side does not delete it on the other.

## Quick recap

| Command | Changes local | Changes remote (GitHub) |
|---|---|---|
| `git switch -c name` | Yes | No |
| `git commit` | Yes | No |
| `git merge name` | Yes | No |
| `git branch -d name` | Yes, deletes your branch | No |
| `git fetch` | Only the `origin/...` notes | No |
| `git pull` | Yes | No |
| `git push -u origin name` | Only the notes and tracking | Yes |
| `git push origin --delete name` | Only removes the note | Yes, deletes the branch |
| **Merge pull request** button | No, `git pull` afterwards | Yes |

## Try it

1. Make a branch, change one line and commit.
2. Switch to `main`, change the **same** line differently and commit.
3. Merge the branch and solve the conflict.

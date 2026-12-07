---
title: Undoing mistakes
summary: How to take back an edit, an add, a commit or a push, and which commands can lose work.
---

> [!aha] Work you have committed is very hard to lose. Work you never committed is easy to lose.

## Pick by where the mistake is

| Mistake | Fix | Loses work? |
|---|---|---|
| Edited a file, want the last saved version back | `git restore file` | **Yes**, those edits are gone |
| Added the wrong file | `git restore --staged file` | No |
| Typo in the last message, not pushed | `git commit --amend -m "New message"` | No |
| Forgot a file in the last commit, not pushed | `git add file` then `git commit --amend --no-edit` | No |
| Undo the last commit, keep the edits, not pushed | `git reset --soft HEAD~1` | No |
| Undo a commit that is already pushed | `git revert HASH` then `git push` | No |

`HASH` is the short code in front of each line of `git log --oneline`.

## Revert or reset

| | `git revert` | `git reset` |
|---|---|---|
| How | Adds a new commit that cancels an old one | Moves the branch back |
| History | Kept | Rewritten |
| After pushing | Safe | Causes trouble for everyone else |

> [!warn] `git reset --hard` and `git clean -fd` delete uncommitted work, and there is no recycle bin. Run `git status` first. For `clean`, preview with `git clean -nd`.

## Committed on the wrong branch

You made one commit on `main` but meant to use a new branch, and have not pushed. Check that `git status` shows nothing uncommitted, then:

```bash
git branch my-feature        # keep the commit on a new branch
git reset --hard HEAD~1      # move main back one commit
git switch my-feature
```

This moves back exactly one commit. Check with `git log --oneline` before and after.

## Get a "lost" commit back

Git keeps a diary of where you have been, for some weeks:

```bash
git reflog
git branch rescue HASH
```

This finds commits only. It cannot bring back edits that were never committed or added.

## A secret was pushed

1. Cancel the key or password **first** and make a new one.
2. Remove it from the code and add the file that holds it to `.gitignore`.
3. Cleaning the old history is a further step: see GitHub's guide on [removing sensitive data](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository).

## Try it

1. Make a bad commit, then undo it with `git reset --soft HEAD~1`.
2. Commit and push, then cancel it with `git revert`.
3. Look at `git reflog` and match each line to something you did.

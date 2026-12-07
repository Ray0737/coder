---
title: What Git is and setup
summary: What Git and GitHub each do, how to install Git, and how to sign in once so pushing works.
---

> [!aha] Git is a save system for your whole project. Every save has a message, and you can go back to any of them.

## Git and GitHub are not the same

Think of a video game. **Git** is the save button on your console: it keeps your save points on your own computer. **GitHub** is the cloud where you upload those saves, so friends can see them and add to them.

| | Git | GitHub |
|---|---|---|
| What it is | A program on your computer | A website |
| Needs internet | No | Yes |
| Job | Records the history of your files | Stores a copy online and lets people work together |

## The words you will meet

| Word | Meaning |
|---|---|
| Repository (repo) | A project folder that Git is watching |
| Commit | One save point, with a message |
| Branch | A separate line of work |
| Remote | The copy of the repo somewhere else, usually on GitHub |
| Push | Send your commits to the remote |
| Pull | Bring new commits from the remote |
| Pull request (PR) | Ask for your branch to be merged, so someone can check it first |
| Issue | A note on GitHub about a bug, task or idea |

## Install Git

| System | How |
|---|---|
| Windows | Download from [git-scm.com](https://git-scm.com/downloads) and keep the default choices. You also get **Git Bash** |
| macOS | Run `xcode-select --install` |
| Raspberry Pi, Ubuntu | Run `sudo apt install git` |

Check that it worked:

```bash
git --version
```

## Tell Git who you are

Every commit is signed with a name and an email. Set them once.

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
```

> [!warn] The email is visible to anyone who can see a public repo. GitHub gives you a private `noreply` address under Settings, Emails. Use that one if you do not want your real email shown.

## Sign in to GitHub

Make an account at [github.com](https://github.com). The first time you push, you sign in. Your GitHub password does **not** work in the terminal.

| Way | How it works | Good for |
|---|---|---|
| Browser sign-in | Git for Windows opens a browser window by itself | Your own Windows laptop |
| GitHub CLI | Install `gh`, then run `gh auth login` | Any system |
| SSH key | Make a key, add the public half to GitHub | A Raspberry Pi or a server |

To set up an SSH key:

```bash
ssh-keygen -t ed25519 -C "you@example.com"
cat ~/.ssh/id_ed25519.pub
ssh -T git@github.com
```

Copy the line printed by `cat` into GitHub, Settings, SSH and GPG keys, before you run the last command. Never share the file without `.pub`: that one is the private key. With an SSH key, use the address that starts with `git@github.com:` when you clone.

> [!warn] On a shared school computer, sign out when you finish. Otherwise the next person can push as you. On Windows, remove the `github.com` entry in Credential Manager.

## Try it

1. Run `git --version`.
2. Set your name and email, then run `git config --global --list` to check them.
3. In your own words, what is the difference between Git and GitHub?

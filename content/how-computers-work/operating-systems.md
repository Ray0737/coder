---
title: Operating systems
summary: What an operating system does, how files and paths work, and what a running program is.
---

> [!aha] The operating system is the manager. Programs ask it for memory, files and devices, so they do not fight over them.

## What it does

| Job | Example |
|---|---|
| Runs programs | Starts your editor and browser |
| Shares the CPU and memory | Music plays while you type |
| Looks after files | Folders, names, permissions |
| Talks to hardware | Uses **drivers** for printers, cameras, USB boards |
| Keeps users apart | Accounts and passwords |

## Common ones

| System | Often found on |
|---|---|
| Windows | School and home PCs |
| macOS | Apple computers |
| Linux | Servers, Raspberry Pi. Comes in versions called distributions, such as Ubuntu |
| Android, iOS | Phones and tablets |

## Files and paths

A **path** is the address of a file.

```
Windows:        C:\Users\ann\Documents\robot\main.py
macOS:          /Users/ann/Documents/robot/main.py
Linux:          /home/ann/Documents/robot/main.py
```

```
Documents/
├── robot/
│   ├── main.py          <- you are in robot/
│   └── data/
│       └── log.csv      data/log.csv
└── notes.txt            ../notes.txt
```

| Kind of path | Starts from | Example |
|---|---|---|
| Absolute | The top of the drive or system | `/home/ann/Documents/notes.txt` |
| Relative | The folder you are in | `data/log.csv` |

`.` means this folder and `..` means the folder above. Many "file not found" errors are a relative path run from the wrong folder.

The letters after the dot, such as `.py` or `.jpg`, tell the system which program to open. Turn on "show file name extensions", so that `photo.jpg.exe` cannot pretend to be a picture.

## Processes

A **program** is a file waiting on disk. A **process** is that program running. One program can have several processes.

| To see and stop processes | Where |
|---|---|
| Windows | Task Manager |
| macOS | Activity Monitor |
| Linux | `top`, `ps`, `kill` |

## Permissions

An **administrator** (Windows) or **root** (Linux) can change anything, including breaking the system. Work as a normal user and give higher permission only when you know why it is needed.

## Try it

1. Find the full path of a file you made this week.
2. From `robot/` in the tree above, what is the path to `notes.txt`?

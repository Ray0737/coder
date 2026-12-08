---
title: Linux and the kernel
summary: What the kernel does, how a computer boots, what a Linux distribution is and how to choose one.
---

> [!aha] "Linux" is strictly the kernel. A distribution is the kernel plus tools, a package manager and usually a desktop.

## The kernel

The kernel is the core of the operating system. It is the only part allowed to control the hardware directly.

```
┌──────────────────────────────┐
│ Programs: browser, Python    │  user space
├──────────────────────────────┤
│ Libraries, shell, desktop    │  user space
├──────────────────────────────┤  system calls
│ Kernel                       │  kernel space
├──────────────────────────────┤
│ Hardware: CPU, RAM, disk     │
└──────────────────────────────┘
```

| Kernel job | What it means |
|---|---|
| Scheduling | Decides which process uses the CPU next |
| Memory | Gives each process its own space, so one cannot read another |
| Drivers | Talks to devices |
| File systems | Turns blocks on a disk into files and folders |
| Networking | Sends and receives packets |
| Security | Checks users and permissions |

A program asks the kernel for things through **system calls**, such as "open this file". If a program crashes, usually only that program stops. If the kernel crashes, everything stops: a kernel panic on Linux, a blue screen on Windows.

| Design | Idea | Example |
|---|---|---|
| Monolithic | Most services run inside the kernel | Linux, with loadable modules |
| Microkernel | A tiny kernel, services run outside it | QNX, MINIX |
| Hybrid | A mix | Windows NT, macOS (XNU) |

On Linux, `uname -r` shows the kernel version and `lsmod` lists loaded modules.

## How a computer boots

1. Firmware (UEFI or BIOS) checks the hardware.
2. A bootloader, often GRUB on a PC, loads the kernel.
3. The kernel sets up hardware and starts the first process, usually `systemd`.
4. Services start and you get a login screen.

A Raspberry Pi boots from its own firmware and the SD card, without GRUB.

## Choose a distribution

| Distribution | Good for | Package manager |
|---|---|---|
| Linux Mint | First Linux desktop, familiar layout | `apt` |
| Ubuntu | Beginners and servers, many guides | `apt` |
| Raspberry Pi OS | Raspberry Pi | `apt` |
| Debian | Stable servers, changes slowly | `apt` |
| Fedora | Newer software, developers | `dnf` |
| Arch | Learning by building it up yourself, rolling updates | `pacman` |
| Kali | Security testing with permission. Not for daily use | `apt` |

Ask in this order:

1. What hardware? An old or small machine needs a light desktop.
2. What for? Daily use, server, board, or learning.
3. New features or stability?
4. Is there help? Pick one your teacher or friends use.

For a first try, Ubuntu or Linux Mint is a safe choice.

## Desktop environments

| Desktop | Feels like |
|---|---|
| GNOME | Clean, workspace based |
| KDE Plasma | Very adjustable |
| Cinnamon | Classic taskbar and menu |
| Xfce | Light, for weaker machines |

Many servers have no desktop, only a terminal.

## Try it without wiping your PC

| Way | Risk to your files |
|---|---|
| Virtual machine (VirtualBox) | Lowest |
| WSL on Windows, run `wsl --install` | Low |
| Live USB, "try without installing" | Low, if you do not press Install |
| Dual boot | Real risk of losing data, back up first |

## Packages and permissions

```bash
sudo apt update              # refresh the package list
sudo apt install git         # install
ls -l                        # show permissions
chmod +x run.sh              # allow running a script
```

In `-rwxr-xr--`, the three groups are owner, group and others. `r` is read, `w` is write, `x` is execute.

> [!warn] Read a command before you run it with `sudo`.

## Try it

1. Draw where Python sits in the diagram above.
2. Choose a distribution for an old laptop and for a home server, and say why.

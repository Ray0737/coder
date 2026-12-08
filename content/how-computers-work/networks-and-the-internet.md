---
title: Networks and the internet
summary: Routers, IP addresses, DNS and ports, and how to find why a connection fails.
---

> [!aha] A network is a postal system. Data is cut into small packets, and each carries the address it is going to.

## From your device to a website

```
your laptop ─Wi-Fi─> router ──> internet provider ──> internet ──> server
```

| Word | Meaning |
|---|---|
| Router | Connects your home network to the provider |
| Wi-Fi | Joins devices to the network without a cable. Wi-Fi is not the internet itself |
| LAN | The local network, such as your house or classroom |
| IP address | The address of a device on a network |
| DNS | The phone book: turns a name into an IP address |
| Port | Which door on that device, so one machine can offer several services |

## The boxes in a network

| Device | Job | Uses |
|---|---|---|
| Modem or ONT | Turns the provider's line (cable, phone or fibre) into a network signal | |
| Router | Moves data **between networks**, such as your home and the internet | IP addresses |
| Switch | Connects many devices **inside one network** by cable | MAC addresses |
| Access point | Adds Wi-Fi to a wired network | MAC addresses |
| Firewall | Allows or blocks traffic by rules | |

A home "Wi-Fi router" is usually a router, a switch, an access point and a firewall in one box.

```
internet
   │
 modem / ONT
   │
 router ───────── Wi-Fi ───> phone, laptop
   │
 switch
   ├── PC
   ├── printer
   └── Raspberry Pi
```

## Addresses and who hands them out

| Word | Meaning |
|---|---|
| MAC address | A hardware address of a network card, used inside the local network. Many devices can randomise it |
| IP address | The address used to send data across networks |
| Subnet mask | Says which part of the address is the network. With `255.255.255.0` (written `/24`), `192.168.1.x` is one network |
| Gateway | The router's address, where data for outside goes |
| DHCP | Gives each device an IP address automatically |
| Static IP | An address that is fixed, useful for printers and servers |
| NAT | The router lets many private addresses share one public address |

IPv4 addresses look like `192.168.1.20`. IPv6 addresses are longer, such as `2001:db8::1`, because IPv4 ran short.

## TCP and UDP

| | TCP | UDP |
|---|---|---|
| Checks that data arrived | Yes, and sends again | No |
| Order kept | Yes | No |
| Used for | Web pages, files, SSH | Live video, calls, games, DNS lookups |

## IP addresses

| Kind | Looks like | Reached from |
|---|---|---|
| Private | `192.168.x.x`, `10.x.x.x`, `172.16.x.x` to `172.31.x.x` | Inside the same network |
| Public | Other addresses given by the provider | The internet |
| This computer | `127.0.0.1`, also called `localhost` | Only itself |

To reach a Raspberry Pi with SSH, your laptop and the Pi usually need to be on the same network.

## Common ports

| Port | Used for |
|---|---|
| 22 | SSH |
| 80 | HTTP |
| 443 | HTTPS |

## Speed and delay

| | Meaning | You notice it in |
|---|---|---|
| Bandwidth | How much per second | Downloads, video quality |
| Latency (ping) | How long one trip takes | Games, calls |

## Find the broken step

| Check | Command | If it fails |
|---|---|---|
| Do I have an address? | `ipconfig` on Windows, `ip a` on Linux | Reconnect Wi-Fi or the cable |
| Can I reach the router? | `ping` with the gateway address | Problem inside your network |
| Can I reach the internet? | `ping 1.1.1.1` | Problem at the router or provider |
| Do names work? | `ping example.com` | DNS problem |

Some networks block `ping`, so one failure is a clue and not proof.

> [!warn] Test and scan only networks and devices that are yours or that you have clear permission to test.

## Try it

1. Find your computer's private IP address.
2. Run the checks in order and say what each result tells you.

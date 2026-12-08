---
title: More on networking
summary: Layers, what happens step by step when you connect, subnets, DNS records, Wi-Fi, VPN and diagnostic tools.
---

> [!aha] Networking is built in layers. Each layer does one job and trusts the one below.

## Layers

| Layer (TCP/IP) | Job | Examples |
|---|---|---|
| Application | What the program says | HTTP, DNS, SSH |
| Transport | Which program, and delivery | TCP, UDP, ports |
| Internet | Which machine, across networks | IP, ICMP (used by ping) |
| Link | The next hop on this network | Ethernet, Wi-Fi, MAC addresses |

You may also see the **OSI model** with 7 layers. "Layer 2 switch" and "layer 3 router" use its numbers.

When something breaks, check from the bottom: cable or Wi-Fi, then address, then name, then program.

## From plugging in to seeing a page

| Step | What happens | Protocol |
|---|---|---|
| 1 | Your device asks for an address and gets IP, mask, gateway and DNS server | DHCP |
| 2 | It asks "who has the gateway's IP?" to learn the MAC address | ARP (IPv4) |
| 3 | It asks for the IP address of `example.com` | DNS |
| 4 | It opens a connection to port 443 | TCP, or QUIC over UDP for HTTP/3 |
| 5 | Both sides set up encryption | TLS |
| 6 | The browser asks for the page | HTTP |

## Subnets

A `/24` means the first 24 bits are the network part. The rest number the devices.

| Written | Mask | Addresses | Usable for devices |
|---|---|---|---|
| `/24` | `255.255.255.0` | 256 | 254 |
| `/25` | `255.255.255.128` | 128 | 126 |
| `/26` | `255.255.255.192` | 64 | 62 |
| `/16` | `255.255.0.0` | 65,536 | 65,534 |

The first address names the network and the last is the broadcast address, so two are not used for devices.

```python
import ipaddress
net = ipaddress.ip_network("192.168.1.0/26")
print(net.num_addresses)                                # 64
print(ipaddress.ip_address("192.168.1.70") in net)      # False
```

## DNS records

| Record | Points a name to |
|---|---|
| `A` | An IPv4 address |
| `AAAA` | An IPv6 address |
| `CNAME` | Another name |
| `MX` | The mail server |
| `TXT` | Text, often to prove you own a domain |

Answers are cached for a time (TTL), so a change is not seen everywhere at once.

## Wi-Fi

| Band | Reach | Speed |
|---|---|---|
| 2.4 GHz | Longer, passes walls better | Lower, more crowded |
| 5 GHz | Shorter | Higher |
| 6 GHz (Wi-Fi 6E and later) | Shorter still | Higher, needs newer devices |

Use **WPA3** if your devices support it, otherwise **WPA2**. Change the router's default admin password and keep it updated. Many small boards, such as the ESP32 in common versions, use only 2.4 GHz.

## Getting in from outside

| Tool | What it does | Care |
|---|---|---|
| Port forwarding | Sends outside traffic on a port to one device inside | Exposes that device to the internet |
| VPN | An encrypted tunnel to another network | The VPN provider can see where you go |
| Tunnel service | A public address that leads to your computer | Anyone with the link may reach it |

Some providers share one public address among many homes (CGNAT), so port forwarding does not work there.

## Tools

| Question | Windows | Linux |
|---|---|---|
| My address and gateway | `ipconfig /all` | `ip a`, `ip route` |
| Can I reach it | `ping host` | `ping host` |
| Which path is taken | `tracert host` | `traceroute host` |
| What does the name resolve to | `nslookup name` | `dig name` |
| Which ports are open on my machine | `netstat -ano` | `ss -tulpn` |

Some of these need installing on Linux.

> [!warn] Use these on your own network, or with permission.

## Try it

1. How many devices fit in a `/26`?
2. Look up the `A` record of a site you use.
3. Run a trace to it and count the hops.

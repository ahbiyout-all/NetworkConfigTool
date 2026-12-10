# NetworkConfigTool - Windows Network & Hostname Configurator

> **Official Product Name**: NetworkConfigTool  
> **Subtitle**: Windows Network & Hostname Configurator (Korean: Windows 컴퓨터 이름 & IP 간편 설정기)  
> **Version**: v2.6.0  
> **Developer**: AhBiYout  
> **Affiliation**: [(주)청운정보시스템 (cisnet.co.kr)](https://www.cisnet.co.kr)  
> **Official Google Blog**: [AhBiVibe Blog](https://ahbiyoutvibe.blogspot.com/)  
> **Copyright**: © 2025-2026 AhBiYout All rights reserved.  

---

[ 한국어 문서 (Korean Documentation) ](./docs/README.md) | [ English Documentation (README_EN.md) ](./docs/README_EN.md)

## 📌 Overview
**NetworkConfigTool** is a high-performance full-stack network utility designed for corporate offices, research labs, manufacturing plants, and IT administrators. It allows you to instantly change and manage Windows **Computer Name (Hostname)**, **Static/DHCP IP addresses**, **Subnet Masks**, **Default Gateways**, and **ISP/Security DNS servers** with a single click—eliminating the need to navigate complex Windows control panels.

In version 2.6.0, we introduced a **custom C Native DLL (`WinNetCoreNative.dll`)** to provide real-time **SendARP IP conflict detection**, **sub-millisecond native ICMP Echo pings**, and **IP Helper API-based adapter enumeration**.

---

## 🚀 Key Features

### 🚀 [New] Custom WinNetCoreNative.dll C Acceleration Engine
- **Real-Time SendARP IP Conflict Detection**: Automatically checks if an IP address is already occupied on the local subnet within 1–5ms before assignment, retrieving the owner's **Hardware MAC Address**.
- **Microsecond Native ICMP Echo Ping**: Kernel-level `IcmpSendEcho` calls with zero console flicker for precise 1ms RTT latency measurement.
- **Lightning-Fast IP Helper Enumeration**: Queries all system adapters in 1.2ms via `GetAdaptersAddresses`.
- **Atomic Hostname Sync & DNS Flush**: Integrated with `SetComputerNameExW` and `DnsFlushResolverCache`.
- **Graceful Degradation**: Automatically falls back to Win32 kernel APIs and PowerShell when the DLL is not present.

### 💻 Hostname Configuration
- View current computer name and input a new hostname in real-time.
- **Granular Execution Modes**: Apply Hostname only, Network only, or All-in-One.
- Optional immediate system reboot upon renaming.

### 🌐 Static IP & DHCP (Automatic IP) Support
- Auto-detects Wired Ethernet, Wi-Fi, and Virtual adapters.
- **Real-Time Adapter State Detection**: Displays live badges (`DHCP` vs `STATIC`) reflecting actual Windows OS states.
- Automatic input locking when DHCP mode is selected.

### 🧮 IPv4 CIDR Subnet Calculator & Auto-Fill Gateway
- **Bi-directional CIDR Prefix (`/8` ~ `/30`) & Subnet Mask conversion**.
- Real-time calculation of **Network ID, Broadcast Address, Usable IP Range (First ~ Last), and Total Usable Hosts**.
- **One-Click Gateway Auto-Fill**: Automatically detects the first usable IP and populates the gateway field.

### 📡 ISP & Global Security DNS Presets
- KT, SK Broadband, LG U+, Google Public DNS (`8.8.8.8`), Cloudflare (`1.1.1.1`), and Quad9 presets.

---

## 🛠️ Quick Start

### Web Application (Local Development)
```bash
npm install
npm run dev
```

### Python Desktop GUI
```bash
python main.py
```

### Portable Executable Build
```bash
build_portable_exe.bat
```

---

## 👤 Author & Channels
- **Developer**: AhBiYout
- **GitHub Repository**: [https://github.com/AhBiYout-all/NetworkConfigTool](https://github.com/AhBiYout-all/NetworkConfigTool)
- **Official Google Blog**: [https://ahbiyoutvibe.blogspot.com/](https://ahbiyoutvibe.blogspot.com/)
- **Affiliation**: [(주)청운정보시스템 (cisnet.co.kr)](https://www.cisnet.co.kr)

# NetworkConfigTool - Windows Network & Hostname Configurator

> **Official Product Name**: NetworkConfigTool  
> **Subtitle**: Windows Network & Hostname Configurator (Korean: Windows 컴퓨터 이름 & IP 간편 설정기)  
> **Version**: v2.6.0  
> **Developer**: AhBiYout  
> **Affiliation**: [(주)청운정보시스템 (cisnet.co.kr)](https://www.cisnet.co.kr)  
> **Official Google Blog**: [AhBiVibe Blog](https://ahbiyoutvibe.blogspot.com/)  
> **Copyright**: © 2025-2026 AhBiYout All rights reserved.  

---

## 📌 1. Overview
**NetworkConfigTool** is a high-performance full-stack network utility designed for corporate offices, research labs, manufacturing plants, and IT administrators. It allows you to instantly change and manage Windows **Computer Name (Hostname)**, **Static/DHCP IP addresses**, **Subnet Masks**, **Default Gateways**, and **ISP/Security DNS servers** with a single click—eliminating the need to navigate complex Windows control panels.

In version 2.6.0, we introduced a **custom C Native DLL (`WinNetCoreNative.dll`)** to provide real-time **SendARP IP conflict detection**, **sub-millisecond native ICMP Echo pings**, and **IP Helper API-based adapter enumeration**.

---

## 🚀 2. Key Features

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
- **Subnet Calculator Modal**: Comprehensive IPv4 matrix with binary subnet masks and IP class identification.

### 📡 ISP & Global Security DNS Presets
- **KT**: `168.126.63.1` / `168.126.63.2`
- **SK Broadband**: `219.250.36.130` / `210.220.163.82`
- **LG U+**: `164.124.101.2` / `203.248.252.2`
- **Google Public DNS**: `8.8.8.8` / `8.8.4.4`
- **Cloudflare**: `1.1.1.1` / `1.0.0.1`
- **Quad9**: `9.9.9.9` / `149.112.112.112`
- Custom DNS input supported.

### 🛡️ Complete Offline Resilience
- Operates without errors even when LAN cables are unplugged or internet access is blocked.
- Safe hostname retrieval via environment variables (`COMPUTERNAME`) if socket queries fail.
- WMI fallback (`Win32_NetworkAdapter`) if `Get-NetAdapter` is unavailable.

### 📜 Multi-Format Script & Portable Executable Export
- **Batch Scripts (`.bat`)**: CP949 encoding compatible with automatic UAC administrator elevation.
- **PowerShell Scripts (`.ps1`)**: UTF-8 BOM support optimized for modern Windows environments.
- **Python GUI (`main.py`)**: Standalone Tkinter desktop application with built-in subnet calculator.
- **Portable EXE Builder (`build.py` / `build_portable_exe.bat`)**: One-click PyInstaller packaging into `dist/NetworkConfigTool.exe`.

---

## 📂 3. Documentation Structure
All project specifications are standardized under `/docs`:

| Document | Description |
| :--- | :--- |
| **[README.md](./README.md)** | Project Overview & Features (Korean) |
| **[README_EN.md](./README_EN.md)** | Project Overview & Features (English) |
| **[NATIVE_DLL_SPEC.md](./NATIVE_DLL_SPEC.md)** | Architecture & Ctypes Specification for `WinNetCoreNative.dll` |
| **[PATCHNOTES.md](./PATCHNOTES.md)** | Changelog and Version History |
| **[SEMVER_GUIDELINES.md](./SEMVER_GUIDELINES.md)** | Semantic Versioning Principles |
| **[USER_GUIDE.md](./USER_GUIDE.md)** | Web & Desktop Usage Guide |
| **[ARCHITECTURE.md](./ARCHITECTURE.md)** | System Design & Offline-Safe Specifications |
| **[GOOGLE_BLOG_POST.md](./GOOGLE_BLOG_POST.md)** | Standard Google Blogger Release Article |

---

## 🛠️ 4. Quick Start

### Web Application (Local Development)
```bash
# Install dependencies
npm install

# Start development server (Port 3000)
npm run dev
```

### Python Desktop GUI
```bash
python main.py
```

### Compile Native C DLL (Optional)
```cmd
cd src_native
build_dll.bat
```

### Build Single Portable Executable
```bash
build_portable_exe.bat
```

---

## 👤 5. Author & Channels
- **Developer**: AhBiYout
- **Copyright**: AhBiYout (© 2025-2026 AhBiYout All rights reserved.)
- **GitHub Repository**: [https://github.com/AhBiYout-all/NetworkConfigTool](https://github.com/AhBiYout-all/NetworkConfigTool)
- **Official Google Blog**: [https://ahbiyoutvibe.blogspot.com/](https://ahbiyoutvibe.blogspot.com/)
- **Affiliation**: [(주)청운정보시스템 (cisnet.co.kr)](https://www.cisnet.co.kr)

---

## 🚀 6. GitHub Releases & CI/CD Workflow

### 🔔 Real-Time Auto-Update Notification
- Checks the GitHub Releases API (`https://api.github.com/repos/AhBiYout-all/NetworkConfigTool/releases/latest`) asynchronously on startup.
- Automatically launches an update popup when a new version is detected.

### ⚙️ GitHub Actions (`.github/workflows/build-and-release.yml`)
- **Node.js 22 LTS Standard**: Fully compatible with 2026 Node.js 20 EOL policies.
- **Installer-Only Release Assets**: Automatically packages and publishes only the installer executable (`NetworkConfigTool_Setup_vX.Y.Z.exe`) to GitHub Releases.

### 🔒 Privacy Protection
- `scripts/check_privacy.py` pre-commit verification ensures zero personal emails or API keys are exposed.

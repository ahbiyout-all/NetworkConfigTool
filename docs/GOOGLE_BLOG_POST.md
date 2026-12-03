# 구글 블로그(Google Blogger) 공식 포스팅 원고

---

## 1. 제목 (Title)
**[v2.6.0] NetworkConfigTool - Windows 컴퓨터 이름 & IP 간편 설정기 (순수 C DLL 탑재, Inno Setup 무인 설치 및 방화벽 자동 등록)**

*(영문 표기: NetworkConfigTool v2.6.0 - Windows Network & Hostname Configurator | Native C Engine, Inno Setup Unpacked Installer & Firewall Rules)*

---

## 2. 본문 (Main Body)
안녕하세요, 개발자 **AhBiYout**입니다.

사무실, 연구실, 공장 설비, 전산실 등 다양한 현장에서 여러 대의 PC를 관리하다 보면 **Windows 컴퓨터 이름(Hostname)** 변경과 **고정 IP(Static IP) / DHCP(자동 IP)** 설정 작업은 필수적이면서도 번거로운 과정입니다. 복잡한 Windows 제어판과 어댑터 옵션을 찾아 헤매지 않고, **단 한 번의 클릭**으로 호스트 이름과 네트워크 파라미터를 즉시 전환할 수 있는 고성능 오픈소스 유틸리티 **[NetworkConfigTool (Windows 컴퓨터 이름 & IP 간편 설정기)]**의 최신 메이저 업데이트 **v2.6.0**을 공개합니다.

이번 v2.6.0에서는 PowerShell 스크립트 실행 지연(Cold Start) 문제를 완전히 극복하기 위해 **순수 창작 C 네이티브 라이브러리(`WinNetCoreNative.dll`)**를 독자 개발하여 탑재하였습니다. 마이크로초 단위의 **초고속 SendARP IP 충돌 사전 감지**와 **콘솔창 깜빡임 없는 네이티브 ICMP Echo 핑**, **IP Helper 기반 초고속 어댑터 열거** 기능을 기본 지원합니다. 

또한, 기업 전산 담당자를 위해 **Inno Setup 6 기반의 정식 설치 프로그램(`installer.iss`)**을 전면 개편하였습니다. 불필요한 문서나 포터블 파일 없이 꼭 필요한 실행 바이너리만 배포되는 **폴더 풀림(Unpacked Multi-File)** 구조를 실현하였으며, 대량 배포를 위한 **무인 설치(Silent Install)** 옵션과 설치 시 **Windows 방화벽 인바운드/아웃바운드 규칙 자동 사전 등록**을 완벽하게 지원합니다.

---

## 3. 업데이트 (Update Highlights for v2.6.0)
- **🚀 순수 창작 WinNetCoreNative.dll C 가속 엔진 탑재**:
  - `src_native/win_net_core.c` 독자 개발 및 C99/C11 표준 컴파일
  - IP Helper (`GetAdaptersAddresses`), Winsock2 (`SendARP`), ICMP 커널 API 직접 호출로 1ms 이내 고속 응답 실현
- **🔍 실시간 SendARP 로컬 IP 충돌 사전 감지**:
  - 고정 IP 할당 전 동일 네트워크(LAN) 내에서 대상 IP를 점유 중인 기기를 1~5ms 내에 즉각 감지
  - IP 충돌 시 상대방의 **하드웨어 MAC 주소(`XX:XX:XX:XX:XX:XX`)**를 시각적으로 안내하여 네트워크 마비 사고 원천 차단
- **⚡ 서브프로세스 없는 마이크로초 네이티브 ICMP Echo 핑**:
  - 콘솔창 깜빡임이나 백그라운드 프로세스 부하 없이 게이트웨이 및 DNS RTT 응답 지연을 1ms 정밀도로 측정
- **📦 Inno Setup 6 정식 인스톨러 배포 체계 개편 (`installer.iss`)**:
  - **폴더 풀림(Unpacked Multi-File) 개별파일 설치**: 불필요한 문서 파일(`*.md`, `*.txt`)이나 포터블 EXE를 제외하고 최적화된 필수 바이너리만 설치
  - **기존 버전 설치 감지 및 덮어쓰기 확인**: 이전 버전 감지 시 안전 덮어쓰기 확인 대화상자 지원
  - **무인 설치(Silent/Unattended Install) 완벽 지원**: `/VERYSILENT /SUPPRESSMSGBOXES /NORESTART` 지원
  - **Windows 방화벽 사전 조용히 등록**: 기본 이름(`Windows 컴퓨터 이름 & IP 간편 설정기`)과 버전 표기 이름(`Windows 컴퓨터 이름 & IP 간편 설정기 v2.6.0`)을 인바운드/아웃바운드 규칙으로 조용히 사전 등록 (제거 시 자동 삭제)
- **🔔 GitHub Releases 기반 실시간 자동 업데이트 알림**:
  - 앱 시작 시 백그라운드로 최신 릴리스를 조회하여 새 버전 배포 시 전용 알림 팝업창 자동 실행
- **⚙️ Node.js 22 LTS 환경 기반 GitHub Actions 워크플로 전환**:
  - 2026 Node.js 20 EOL 대응 및 릴리스에 **오직 단일 인스톨러 파일만** 첨부 배포

---

## 4. 앱 그림 (App Screenshots & UI Architecture)

```
+---------------------------------------------------------------------------------------+
|  🌐 Windows 컴퓨터 이름 & IP 간편 설정기 v2.6.0 [관리자]        [⚡ 업데이트 확인] [🌐 GitHub]   |
+---------------------------------------------------------------------------------------+
|  [⚡ 상태 바] 컴퓨터 이름: DESKTOP-OFFICE01 | 어댑터: 이더넷 | 현재 상태: [📌 STATIC 고정 IP] |
+---------------------------------------------------------------------------------------+
|  💻 컴퓨터 이름 (Hostname) 설정                                                       |
|  [ 새 컴퓨터 이름 입력: PC-SALES-001             ]   [💻 컴퓨터 이름만 변경 적용]      |
+---------------------------------------------------------------------------------------+
|  🌐 네트워크 (IP / DNS) 설정                                                          |
|  네트워크 어댑터: [ Intel(R) Ethernet Connection (2) I219-V                      ▼ ]  |
|  IP 할당 방식:    ( ) DHCP (자동 IP 할당)     (●) 고정 IP (Static IP 수동 할당)        |
|                                                                                       |
|  IP 주소:       [ 192.168.1.55     ]   [🔍 IP 충돌 검사 (SendARP) 1ms] -> [✅ 충돌 없음] |
|  서브넷 마스크: [ 255.255.255.0    ]   CIDR 프리픽스: [/24 (256 Hosts) ▼] [🧮 계산기]   |
|  기본 게이트웨이: [ 192.168.1.1      ]   [💡 추천 게이트웨이 자동입력] [⚡ ICMP 핑 1ms]   |
|                                                                                       |
|  기본 DNS 서버: [ 168.126.63.1     ]   (KT 프리셋 선택됨) [⚡ DNS 캐시 플러시]         |
|  보조 DNS 서버: [ 168.126.63.2     ]                                                  |
+---------------------------------------------------------------------------------------+
|  🧮 실시간 서브넷 분석: 네트워크 ID: 192.168.1.0/24 | 가용 IP: 192.168.1.1 ~ 192.168.1.254     |
|  엔진 구동 모드: 🚀 WinNetCoreNative.dll C 가속 활성화 (Win32 IpHlpApi 무중단 폴백 내장)       |
+---------------------------------------------------------------------------------------+
|  [🌐 네트워크만 적용]    [💻 컴퓨터 이름만 적용]    [⚡ 전체 일괄 적용 (권장)]    [📜 스크립트 보기]  |
+---------------------------------------------------------------------------------------+
```

*※ 웹 브라우저(SPA)와 Windows 데스크톱 GUI(`main.py` / `Setup.exe`) 양쪽에서 동일한 고해상도 직관적 UI를 제공합니다.*

---

## 5. 다운로드 (Download)

공식 릴리스 자산에는 불필요한 파일 없이 **Inno Setup 정식 인스톨러 단일 파일**만 배포됩니다.

- **공식 설치 프로그램 (Installer)**:
  - 파일명: `NetworkConfigTool_Setup_v2.6.0.exe`
  - 다운로드 링크: [GitHub Releases 최신 다운로드](https://github.com/AhBiYout-all/NetworkConfigTool/releases/latest)
- **무인 설치 (Silent Install) 명령어**:
  ```cmd
  :: 기업 전산망 완전 무인 자동 설치 (대화상자 전체 억제)
  NetworkConfigTool_Setup_v2.6.0.exe /VERYSILENT /SUPPRESSMSGBOXES /NORESTART
  ```
- **소스 코드 및 스크립트**:
  - GitHub 저장소: [https://github.com/AhBiYout-all/NetworkConfigTool](https://github.com/AhBiYout-all/NetworkConfigTool)
  - 웹 애플리케이션 내 `[📜 스크립트 보기]` 메뉴를 통해 `.bat`, `.ps1`, `installer.iss`, C DLL 소스를 직접 내려받을 수도 있습니다.

---

## 6. 버전정보 (Version Info)
- **소프트웨어 공식 명칭**: NetworkConfigTool (부제: Windows 컴퓨터 이름 & IP 간편 설정기 / Windows Network & Hostname Configurator)
- **현재 버전**: `v2.6.0` (Semantic Versioning 준수)
- **릴리즈 일자**: 2026-10-07
- **패키징 방식**: Inno Setup 6 폴더 풀림(Unpacked Multi-File) 정식 인스톨러 & PyInstaller 단일 포터블 실행 파일
- **주요 엔진**: 순수 창작 `WinNetCoreNative.dll` (C99/C11 Native DLL Engine) & Win32 IpHlpApi Fallback

---

## 7. 시스템 요구 사항 (System Requirements)
- **운영체제(OS)**: Microsoft Windows 10, Windows 11, Windows Server 2016 / 2019 / 2022 / 2025 (32비트 및 64비트)
- **실행 권한**: Windows 관리자 권한 (UAC 승인 필요 - 네트워크 카드 설정 및 레지스트리 수정 권한)
- **런타임 요구사항**:
  - **인스톨러 / 포터블 실행 파일**: 별도의 런타임 설치 불필요 (Python, VC++ 재배포 패키지 없이 단독 구동)
  - **Python 소스 실행 시**: Python 3.8 이상 (표준 라이브러리 `tkinter`, `ctypes` 내장)
- **네트워크 카드**: 유선 이더넷(Ethernet), 무선 Wi-Fi, 가상 네트워크 어댑터(Hyper-V, VMware) 지원

---

## 8. 제작자 및 공식 채널 안내 (Author & Channels)
- **개발자**: AhBiYout
- **저작권**: AhBiYout (© 2025-2026 AhBiYout All rights reserved.)
- **GitHub 저장소**: [https://github.com/AhBiYout-all](https://github.com/AhBiYout-all) ([프로젝트 저장소](https://github.com/AhBiYout-all/NetworkConfigTool))
- **공식 구글 블로그**: [https://ahbiyoutvibe.blogspot.com/](https://ahbiyoutvibe.blogspot.com/)
- **소속**: [https://www.cisnet.co.kr](https://www.cisnet.co.kr)
- **소속회사**: [(주)청운정보시스템 (cisnet.co.kr)](https://www.cisnet.co.kr)

---

## 9. 전체 업데이트(이전 기록 모두) (Full Changelog History)

### [v2.6.0] - 2026-10-07
- **순수 창작 WinNetCoreNative.dll C 가속 라이브러리 개발 및 탑재**:
  - `src_native/win_net_core.c`, `win_net_core.h`, `build_dll.bat` 구축
  - C99/C11 표준 기반 IpHlpApi, Winsock2, AdvApi32 직접 호출
- **실시간 SendARP IP 충돌 사전 감지**: 고정 IP 입력 시 1~5ms 내 충돌 여부 감지 및 상대방 점유 MAC 주소 실시간 출력
- **마이크로초 네이티브 ICMP Echo 핑 (`IcmpSendEcho`)**: 콘솔창 팝업 없는 초정밀 1ms 단위 왕복 지연시간 측정
- **IP Helper API (`GetAdaptersAddresses`) 기반 1.2ms 초고속 어댑터 열거**
- **Inno Setup 6 인스톨러 배포 체계 개편 (`installer.iss`)**:
  - 폴더 풀림(Unpacked Multi-File) 개별파일 설치 (불필요한 문서 및 포터블 파일 배제)
  - 기존 설치 감지 시 덮어쓰기/삭제 확인 대화상자 제공
  - 무인 설치(`/VERYSILENT /SUPPRESSMSGBOXES /NORESTART`) 완벽 지원
  - Windows 방화벽 인바운드/아웃바운드 규칙 사전 조용히 등록 (기본 이름 및 버전 표기 이름 동시 등록)
- **GitHub Releases 기반 실시간 자동 업데이트 알림 팝업 시스템 구축**
- **Node.js 22 LTS 환경 기반 GitHub Actions CI/CD 워크플로 전환 (2026 Node 20 EOL 대응)**
- **개인정보 및 보안 자동 검증기(`scripts/check_privacy.py`, `github_sync.bat`) 탑재**

### [v2.5.3] - 2026-09-12
- **공식 Google 블로그 주소 이전**: `https://ahbiyoutvibe.blogspot.com/` 으로 전면 이전 및 전 시스템 일괄 동기화
- **Single Source of Truth 기반 전 시스템 메타데이터 일괄 업데이트**

### [v2.5.2] - 2026-08-22
- **IPv4 정밀 CIDR 서브넷 계산 엔진 탑재**: 네트워크 ID, 브로드캐스트, 가용 IP 범위, 이진수 마스크, IP 클래스 연산
- **추천 게이트웨이(First Usable IP) 원클릭 자동 입력 기능 추가**
- **실시간 IP 할당 상태 감지 인디케이터(Quick Status Bar)**: DHCP vs 고정 IP 실시간 색상 배지 표시
- **저작권 표기 표준화**: `© 2025-2026 AhBiYout All rights reserved.` 일괄 적용

### [v2.5.1] - 2026-08-22
- **오프라인(Offline) 실행 무오류 강화**: 랜선 분리 및 인터넷 차단 상태에서도 안전한 호스트명 취득 및 PowerShell 타임아웃 방지
- **5대 기술 문서화 체계 (`docs/`) 구축**: README, PATCHNOTES, SEMVER_GUIDELINES, USER_GUIDE, ARCHITECTURE

### [v2.5.0] - 2026-08-22
- **새 컴퓨터 이름 적용 및 네트워크 적용 완전 분리**: 컴퓨터 이름만 단독 적용 / 네트워크만 단독 적용 / 전체 일괄 적용 3단 분리 지원
- **스크립트 생성기 개별 모드 신설**: 맞춤형 배치/파이썬 스크립트 출력 지원

### [v2.4.0] - 2026-08-21
- **PyInstaller 기반 단일 포터블 EXE 빌더 (`build.py`, `build_portable_exe.bat`) 탑재**: 파이썬 미설치 환경 지원

### [v2.3.0] - 2026-08-21
- **통신사 DNS 및 게이트웨이 대상 실시간 핑 진단기 추가**: 타임스탬프 기반 텍스트 로그 파일 자동 저장

### [v2.2.0] - 2026-08-20
- **대화형 서브넷 마스크 및 가용 IP 범위 계산기 모달 추가**

### [v2.1.0] - 2026-08-20
- **네트워크 프로필 관리자 탑재**: 사무실/집/연구실 프로필 로컬 저장 및 JSON 백업/가져오기 지원

### [v2.0.0] - 2026-08-19
- **Tkinter 기반 윈도우 네이티브 GUI 프로그램 (`main.py`) 최초 개발**: UAC 관리자 권한 자동 승격 및 통신사 DNS 프리셋 제공 (MAJOR)

### [v1.0.0] - 2026-08-18
- **최초 릴리즈**: React + TypeScript 기반 웹 구성기 런칭 및 Windows netsh 스크립트 생성기 지원

---

## 10. 추천 태그 (Recommended Tags)
고정IP, DHCP, 컴퓨터이름변경, 네트워크설정, 서브넷계산기, InnoSetup, 방화벽설정, C언어DLL, 무인설치, Windows, StaticIP, Hostname, CIDR, Firewall, Netsh, AhBiYout, 청운정보시스템, cisnet

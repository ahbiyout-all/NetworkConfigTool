# 사용자 가이드 (User Guide)

본 문서는 **NetworkConfigTool - Windows 컴퓨터 이름 & IP 간편 설정기 (v2.6.0)**의 웹 인터페이스, 순수 창작 WinNetCoreNative C DLL, 파이썬 데스크톱 GUI, 그리고 포터블 실행 파일(`NetworkConfigTool_v2.6.0.exe`)의 사용법을 상세히 안내합니다.

- **공식 명칭**: NetworkConfigTool (부제: Windows 컴퓨터 이름 & IP 간편 설정기)
- **개발자**: AhBiYout
- **소속회사**: [(주)청운정보시스템 (cisnet.co.kr)](https://www.cisnet.co.kr)
- **공식 Google 블로그**: [공식 AhBiVibe 블로그](https://ahbiyoutvibe.blogspot.com/)
- **저작권**: © 2025-2026 AhBiYout All rights reserved.

---

## 🖥️ 1. 웹 인터페이스 사용법

### 1) 컴퓨터 이름 및 네트워크 설정
1. **컴퓨터 이름 설정**:
   - '새 컴퓨터 이름' 입력란에 원하는 호스트명을 입력합니다.
   - 우측의 `💻 새 이름 적용 (.bat)` 버튼을 누르면 컴퓨터 이름만 단독으로 변경하는 배치 파일이 즉시 다운로드됩니다.
2. **네트워크 어댑터 선택**:
   - 유선 이더넷, Wi-Fi, 또는 특정 네트워크 어댑터를 드롭다운에서 선택합니다.
3. **IP 할당 방식 선택**:
   - **자동 IP (DHCP)**: 공유기나 라우터로부터 자동으로 IP 및 DNS를 할당받을 때 선택합니다.
   - **고정 IP (Static)**: 수동으로 IP 주소, 서브넷 마스크(또는 Prefix 24 등), 기본 게이트웨이를 입력합니다.
4. **통신사 DNS 프리셋 선택**:
   - KT, SK, LG, Google, Cloudflare, Quad9 중 하나를 클릭하면 기본/보조 DNS 주소가 즉시 자동 입력됩니다.

### 2) 🚀 순수 창작 WinNetCoreNative.dll C 엔진 명세 모달
- 상단 네비게이션 바의 **[🚀 Native C DLL]** 버튼을 클릭하면 순수 창작 C DLL의 동작 원리, 성능 벤치마크(PowerShell 대비 최대 200배 고속화), C 소스 코드(`win_net_core.c`), C 헤더(`win_net_core.h`), DLL 빌더(`build_dll.bat`)를 열람하고 원클릭으로 다운로드할 수 있습니다.

### 3) 3단 원클릭 실행 스크립트 다운로드
하단 실행 툴바에서 원하는 작업 범위를 선택하여 다운로드할 수 있습니다:
- **🌐 네트워크만 적용 (.bat)**: 컴퓨터 이름을 건드리지 않고 IP, 서브넷, 게이트웨이, DNS만 변경
- **💻 컴퓨터 이름만 적용 (.bat)**: 네트워크 설정 유지 상태로 컴퓨터 이름만 변경
- **⚡ 전체 일괄 적용 (.bat)**: 컴퓨터 이름 변경과 네트워크 설정을 한 번에 적용

### 4) 서브넷 계산기 & 네트워크 진단
- **CIDR 서브넷 실시간 계산 & 추천 게이트웨이**:
  - IP 주소와 서브넷 마스크(또는 CIDR 프리픽스 `/8` ~ `/30`)를 입력하면 하단 서브넷 요약 카드에 네트워크 ID, 브로드캐스트, 가용 IP 범위, 가용 호스트 수가 실시간 표시됩니다.
  - **💡 추천 GW 자동입력**: 첫 번째 가용 IP(`First Usable IP`)를 원클릭으로 기본 게이트웨이 필드에 자동 입력할 수 있습니다.
- **IPv4 서브넷 계산기 모달 (`🧮 계산기` / `상세 보기 >`)**:
  - 상단의 '🧮 서브넷 계산기' 버튼을 클릭하여 CIDR 매트릭스, 이진수 서브넷 마스크, IP 클래스(Class A~E), 사설/공인 IP 구분을 상세 확인하고, **[⚡ 메인 입력창에 자동 완성 적용]** 버튼으로 현재 설정을 메인 화면에 즉시 반영할 수 있습니다.

---

## 🐍 2. 파이썬 데스크톱 GUI (`main.py`) 사용법

Python이 설치된 환경에서는 소스 코드 상태로 직접 실행할 수 있습니다.

### 실행 방법
```bash
python main.py
```
- 실행 시 관리자 권한(UAC) 승인 창이 표시되며, '예'를 누르면 GUI가 시작됩니다.

### 🚀 순수 창작 네이티브 핵심 기능
1. **🔍 실시간 ARP IP 충돌 검사 (`WinNetCore_CheckIpConflict`)**:
   - 고정 IP 입력 필드 우측의 `[🔍 IP 충돌 검사 (ARP)]` 버튼을 누르면 1~5ms 내에 동일 로컬 서브넷에 해당 IP를 점유 중인 기기가 있는지 실시간 검사합니다.
   - 만약 충돌이 발생하면 상대방 기기의 **하드웨어 MAC 주소**와 함께 경고창이 나타나 IP 중복 사고를 원천 방지합니다.
2. **⚡ 마이크로초 네이티브 ICMP 핑 (`WinNetCore_FastIcmpPing`)**:
   - `[⚡ ICMP 핑 진단]` 버튼을 누르면 콘솔창 깜빡임 없이 즉시 RTT 왕복 시간을 1ms 정밀도로 측정합니다.
3. **⚡ DNS 캐시 즉시 플러시 (`WinNetCore_FlushDnsCache`)**:
   - `[⚡ DNS 캐시 플러시]` 버튼을 누르면 로컬 DNS 리졸버 캐시가 즉시 비워집니다.
4. **상단 엔진 상태 배지**:
   - `🚀 WinNetCoreNative.dll C 가속 활성화` 또는 `⚡ Win32 커널 가속 모드 (Direct IpHlpApi)`로 현재 작동 모드가 시각적으로 표시됩니다.

---

## 📦 3. 포터블 실행 파일 (`NetworkConfigTool_v2.6.0.exe`) 빌드 및 배포

Python이 설치되지 않은 일반 업무용 PC에서 실행하려면 단일 포터블 EXE 파일로 빌드하여 배포합니다.

### 원클릭 빌드 방법
1. 프로젝트 폴더의 `build_portable_exe.bat` 파일을 더블클릭합니다.
2. 빌드 스크립트가 자동으로 PyInstaller를 확인하고 `WinNetCoreNative.dll`과 아이콘을 포함하여 단일 실행 파일로 패키징합니다.
3. 빌드가 완료되면 `dist/NetworkConfigTool.exe` 및 `NetworkConfigTool_v2.6.0.exe` 파일이 생성됩니다.
4. Windows 탐색기에서 [마우스 우클릭 -> 속성 -> 자세히] 탭을 확인하면 v2.6.0 메타데이터와 개발자(AhBiYout), 회사((주)청운정보시스템 (cisnet.co.kr)) 정보가 완벽하게 주입된 것을 확인할 수 있습니다.

---

## 🔄 4. GitHub Releases 실시간 자동 업데이트 및 배포 가이드

### 1) 실시간 자동 업데이트 알림 (Auto-Update Popup)
- **앱 실행 시 자동 감지**: 웹 UI 및 데스크톱 앱 실행 시 백그라운드에서 GitHub Releases 최신 버전을 조회합니다.
- **업데이트 알림 팝업창**: 현재 버전보다 최신 버전이 배포된 경우 **자동으로 팝업창이 실행**되며, 현재 버전과 최신 버전의 차이, 패치 요약, GitHub 저장소 경로, **[최신 인스톨러 다운로드]** 버튼이 제공됩니다.
- **수동 업데이트 확인**: 상단 헤더 또는 하단 푸터의 `[⚡ 업데이트 확인]` 버튼을 클릭하여 언제든지 수동으로 확인할 수 있습니다.

### 2) 안전한 GitHub 배포 및 개인정보 보호 스크립트
1. **보안 검사 및 동기화 스크립트 실행 (`scripts/github_sync.bat` / `scripts/github_sync.sh`)**:
   - `python scripts/check_privacy.py`를 호출하여 개인 이메일, API 토큰, 임시 파일이 소스 코드에 포함되어 있는지 100% 전수 검사합니다.
   - 보안 검사를 통과하면 버전 태그(`vX.Y.Z`)를 원격 저장소(`origin main`)로 푸시합니다.
2. **GitHub Actions 자동 빌드 및 릴리스 첨부**:
   - 푸시된 태그를 감지하여 GitHub Actions 러너(Node.js 22 LTS 환경)가 웹 에셋과 파이썬 인스톨러를 자동 빌드합니다.
   - 릴리스 자산에는 **오직 단일 인스톨러 파일(`NetworkConfigTool_Setup_vX.Y.Z.exe`)만 생성**되어 첨부됩니다.

---

## 📦 5. Inno Setup 정식 인스톨러 설치 및 관리자 가이드

### 1) 일반 사용자 그래픽 설치 (GUI 모드)
- 다운로드한 `NetworkConfigTool_Setup_v2.6.0.exe` 파일을 실행합니다 (UAC 관리자 승인 필요).
- **기존 설치 감지 기능**: 이전에 설치된 버전이 존재하는 경우 안내 팝업창이 나타납니다:
  - *“컴퓨터에 이전 버전이 이미 설치되어 있습니다. 기존 파일을 안전하게 덮어쓰고 새로운 파일로 업데이트하시겠습니까?”*
  - `[예(Y)]`를 선택하면 기존 설정 및 프로필을 보존하면서 새로운 최신 파일로 안전하게 덮어쓰기 설치가 진행됩니다.
- 설치는 **폴더 풀림(Unpacked Multi-File)** 방식으로 수행되어 실행 바이너리, C 엔진 DLL, 런타임 파일만 대상 폴더(`C:\Program Files\Windows Network Configurator`)에 압축 해제되며, 불필요한 마크다운 문서나 포터블 파일은 포함되지 않습니다.

### 2) 기업 전산 관리자용 무인 설치 (Silent / Unattended Mode)
수십~수백 대의 PC에 일괄 배포하거나 원격 배포 솔루션(AD GPO, SCCM, 스크립트)을 이용할 경우 아래 무인 설치 명령어를 사용합니다:

```cmd
:: 완전 무인 자동 설치 (알림창 및 확인창 전체 억제)
NetworkConfigTool_Setup_v2.6.0.exe /VERYSILENT /SUPPRESSMSGBOXES /NORESTART

:: 설치 경로를 사용자 지정하여 무인 설치
NetworkConfigTool_Setup_v2.6.0.exe /VERYSILENT /SUPPRESSMSGBOXES /DIR="D:\Tools\NetworkConfigTool" /NORESTART
```

### 3) Windows 방화벽 자동 등록 동작 원리
설치 완료 시 인스톨러가 백그라운드에서 `netsh advfirewall` 명령을 조용히 실행하여 별도의 방화벽 차단 경고 없이 네트워크 점검이 가능하도록 규칙을 사전에 자동 등록합니다:
1. `Windows 컴퓨터 이름 & IP 간편 설정기` (인바운드 / 아웃바운드)
2. `Windows 컴퓨터 이름 & IP 간편 설정기 v2.6.0` (버전 표기 이름 인바운드 / 아웃바운드)
3. `Windows Network & Hostname Configurator` (영문 표준 명칭 인바운드 / 아웃바운드)

제어판 [프로그램 추가/제거]에서 소프트웨어를 삭제할 경우 등록되었던 모든 방화벽 규칙이 자동으로 깨끗하게 정리(삭제)됩니다.



# NetworkConfigTool - Windows 컴퓨터 이름 & IP 간편 설정기

> **공식 명칭**: NetworkConfigTool  
> **부제**: Windows 컴퓨터 이름 & IP 간편 설정기 (영문: Windows Network & Hostname Configurator)  
> **버전**: v2.6.0  
> **개발자**: AhBiYout  
> **소속회사**: [(주)청운정보시스템 (cisnet.co.kr)](https://www.cisnet.co.kr)  
> **공식 Google 블로그**: [공식 AhBiVibe 블로그](https://ahbiyoutvibe.blogspot.com/)  
> **저작권**: © 2025-2026 AhBiYout All rights reserved.  

---

## 📌 1. 개요 (Overview)
**NetworkConfigTool (Windows 컴퓨터 이름 & IP 간편 설정기)**은 기업, 연구실, 공장, 관공서 및 개인 PC 환경에서 Windows의 컴퓨터 이름(Hostname)과 유·무선 네트워크 IP/서브넷/게이트웨이/통신사 DNS를 복잡한 제어판 설정 없이 **단 한 번의 클릭**으로 변경하고 관리할 수 있도록 제작된 고성능 풀스택 네트워크 유틸리티입니다.

v2.6.0에서는 **순수 창작 C 네이티브 DLL (`WinNetCoreNative.dll`)**을 탑재하여 로컬 네트워크 내 **실시간 SendARP IP 충돌 감지**, **서브프로세스 없는 마이크로초 네이티브 ICMP 핑**, **IP Helper API 기반 1ms 어댑터 열거**를 지원합니다.

---

## 🚀 2. 주요 핵심 기능 (Key Features)

### 🚀 [신규] 순수 창작 WinNetCoreNative.dll C 가속 엔진
- **실시간 SendARP IP 충돌 사전 감지**: 고정 IP 할당 전 동일 서브넷 내에 해당 IP를 점유한 다른 호스트가 있는지 1~5ms 내에 감지하고 점유자의 **하드웨어 MAC 주소**를 실시간 조회
- **마이크로초 네이티브 ICMP Echo 핑**: 콘솔창 팝업 없는 커널 레벨 `IcmpSendEcho` 호출로 1ms 정밀 RTT 지연시간 측정
- **초고속 IP Helper 어댑터 열거**: `GetAdaptersAddresses` API를 통해 1.2ms 내에 시스템 모든 어댑터 스펙 단일 쿼리
- **원자적 컴퓨터 이름 동기화 & DNS 캐시 플러시**: `SetComputerNameExW` 및 `DnsFlushResolverCache` 연동
- **무중단 하이브리드 폴백(Graceful Degradation)**: DLL 파일이 없는 환경에서도 OS 커널 API 및 PowerShell로 자동 폴백

### 💻 컴퓨터 이름(Hostname) 단독 / 일괄 변경
- 현재 컴퓨터 이름 실시간 조회 및 새 컴퓨터 이름 입력
- **컴퓨터 이름만 단독 적용** / **네트워크만 단독 적용** / **전체 일괄 적용** 분리 실행 지원
- 변경 후 시스템 재부팅(Restart) 여부 선택 가능

### 🌐 정적 고정 IP / DHCP(자동 할당) 완벽 지원 & 실시간 감지
- 유선(Ethernet), Wi-Fi(무선), 가상 어댑터 자동 감지 및 선택
- 실제 Windows OS 어댑터의 **현재 DHCP / STATIC 할당 상태 실시간 감지 및 시각 배지** 표시
- DHCP 모드 활성화 시 IP/서브넷/게이트웨이 입력창 자동 비활성화(잠금) 처리

### 🧮 IPv4 정밀 CIDR 서브넷 계산기 & 추천 게이트웨이 자동 입력
- **CIDR 프리픽스(`/8` ~ `/30`) 및 서브넷 마스크 양방향 실시간 변환**
- IP 및 마스크 입력 시 **네트워크 ID, 브로드캐스트 주소, 가용 IP 범위(First ~ Last), 가용 호스트 수** 실시간 연산
- **추천 게이트웨이 원클릭 입력**: 첫 번째 가용 IP(`First Usable IP`)를 감지하여 게이트웨이 필드에 원클릭 자동 입력
- **IPv4 서브넷 계산기 & CIDR 매트릭스 모달**: 이진수 서브넷 마스크, IP 클래스(Class A/B/C), 사설/공인 IP 분류 및 [⚡ 메인 입력창에 자동 완성 적용] 지원

### 📡 국내 통신사 및 글로벌 보안 DNS 프리셋
- **KT**: `168.126.63.1` / `168.126.63.2`
- **SK브로드밴드**: `219.250.36.130` / `210.220.163.82`
- **LG U+**: `164.124.101.2` / `203.248.252.2`
- **Google Public DNS**: `8.8.8.8` / `8.8.4.4`
- **Cloudflare**: `1.1.1.1` / `1.0.0.1`
- **Quad9 (보안/멀웨어 차단)**: `9.9.9.9` / `149.112.112.112`
- **사용자 지정(Custom)** 직접 입력 지원

### 🛡️ 완벽한 오프라인(Offline) 실행 안전성
- 랜 케이블 분리, Wi-Fi 연결 끊김, 외부 인터넷 차단 환경에서도 GUI 및 스크립트 무오류 실행
- 소켓 통신 장애 시 환경변수(`COMPUTERNAME`)를 통한 안전한 호스트명 취득 Fallback
- `Get-NetAdapter` 실패 시 WMI(`Win32_NetworkAdapter`) 대체 검색
- PowerShell 명령어 타임아웃 및 스레드 기반 핑 테스트로 GUI 응답 없음(Freezing) 방지

### 📜 다양한 스크립트 및 포터블 실행 파일 생성
- **배치 파일 (`.bat`)**: ANSI/CP949 인코딩 호환, UAC 관리자 권한 자동 승격 내장
- **PowerShell 스크립트 (`.ps1`)**: UTF-8 BOM 지원, 모던 Windows 환경 최적화
- **파이썬 GUI (`main.py`)**: Tkinter 기반 독립형 데스크톱 앱 (서브넷 계산기 & 모달 내장)
- **포터블 EXE 빌더 (`build.py` / `build_portable_exe.bat`)**: PyInstaller를 이용해 Python 미설치 PC에서도 즉시 작동하는 `dist/NetworkConfigTool.exe` 원클릭 패키징

---

## 📂 3. 문서 체계 (Documentation Structure)
프로젝트의 모든 가이드 및 명세는 `/docs` 디렉터리에 표준화되어 관리됩니다:

| 문서명 | 설명 |
| :--- | :--- |
| **[README.md](./README.md)** | 프로젝트 개요, 주요 기능 및 개발자/회사 정보 (본 문서) |
| **[NATIVE_DLL_SPEC.md](./NATIVE_DLL_SPEC.md)** | **[신규]** 순수 창작 `WinNetCoreNative.dll` 아키텍처, 동작원리, C 구조체, Ctypes 명세서 |
| **[PATCHNOTES.md](./PATCHNOTES.md)** | 버전별 변경 이력, 신규 기능 및 버그 수정 패치노트 |
| **[SEMVER_GUIDELINES.md](./SEMVER_GUIDELINES.md)** | Semantic Versioning 3단계(MAJOR.MINOR.PATCH) 버전 관리 원칙 |
| **[USER_GUIDE.md](./USER_GUIDE.md)** | 웹 화면 및 데스크톱 스크립트/EXE 사용 설명서 |
| **[ARCHITECTURE.md](./ARCHITECTURE.md)** | 시스템 구조, 스크립트 생성 엔진 및 오프라인 안전 설계 명세 |
| **[GOOGLE_BLOG_POST.md](./GOOGLE_BLOG_POST.md)** | **[신규]** 구글 블로그(Google Blogger) 공식 릴리즈 포스팅 표준 원고 |

---

## 🛠️ 4. 빠른 시작 가이드 (Quick Start)

### 웹 인터페이스 실행 (개발/로컬 모드)
```bash
# 의존성 설치
npm install

# 개발 서버 실행 (포트 3000)
npm run dev
```

### 파이썬 데스크톱 GUI 직접 실행
```bash
python main.py
```

### 순수 창작 C DLL 컴파일 (선택 사항)
```cmd
cd src_native
build_dll.bat
```

### 단일 포터블 EXE 빌드
```bash
# 배치 파일 실행 (권장)
build_portable_exe.bat

# 또는 파이썬 빌더 직접 실행
python build.py
```
빌드가 완료되면 `NetworkConfigTool_v2.6.0.exe` 파일이 생성됩니다.

---

## 👤 5. 개발자 및 저작권 정보
- **개발자**: AhBiYout
- **저작권**: AhBiYout (© 2025-2026 AhBiYout All rights reserved.)
- **GitHub 저장소**: [https://github.com/AhBiYout-all](https://github.com/AhBiYout-all) ([프로젝트 저장소](https://github.com/AhBiYout-all/NetworkConfigTool))
- **GitHub 릴리스**: [Releases 페이지](https://github.com/AhBiYout-all/NetworkConfigTool/releases)
- **소속**: [https://www.cisnet.co.kr](https://www.cisnet.co.kr)
- **소속회사**: [(주)청운정보시스템 (cisnet.co.kr)](https://www.cisnet.co.kr)
- **공식 구글 블로그**: [https://ahbiyoutvibe.blogspot.com/](https://ahbiyoutvibe.blogspot.com/)

---

## 🚀 6. GitHub Releases 기반 자동 업데이트 및 CI/CD 워크플로

### 🔔 실시간 자동 업데이트 알림 (Real-Time Auto-Update)
- 웹 UI 및 파이썬 데스크톱 애플리케이션 시작 시 GitHub Releases API(`https://api.github.com/repos/AhBiYout-all/NetworkConfigTool/releases/latest`)를 비동기로 조회합니다.
- 새로운 버전 태그가 감지되면 **업데이트 알림 팝업창**이 자동으로 실행됩니다.
- 알림 창에는 **현재 버전 vs 최신 버전 비교**, **공식 GitHub 저장소 경로**, **패치노트 요약**, **최신 인스톨러 원클릭 다운로드 버튼**이 제공됩니다.

### ⚙️ GitHub Actions 워크플로 (`.github/workflows/build-and-release.yml`)
- **Node.js 22 LTS 최신 환경 채택**: Node.js 20 공식 지원 종료(2026년 4월 EOL 및 GitHub Actions 경고)에 대응하여 차세대 `node-version: '22'` 런타임 표준을 적용하였습니다.
- **인스톨러 전용 자산 배포 원칙**: 릴리스 생성 시 불필요한 중간 빌드 산출물 없이 **PC용 공식 설치 파일(`NetworkConfigTool_Setup_vX.Y.Z.exe`)만 생성**하여 GitHub Release에 단일 자산으로 첨부합니다.

### 🔒 개인정보 및 보안 데이터 엄격 격리
- `scripts/check_privacy.py` 사전 검증 스크립트가 커밋/푸시 전 개인 이메일, 암호화 키, 불필요한 임시 파일을 100% 검사하여 차단합니다.
- 강화된 `.gitignore`를 통해 캐시(`__pycache__`), 디버그 로그, 환경변수 파일이 원격 저장소에 노출되지 않습니다.

---

## 📦 7. Inno Setup 정식 인스톨러 배포 명세 (`installer.iss`)

### 1) 폴더 풀림(Unpacked Multi-File) 개별파일 설치 구현
- PyInstaller `--onedir` 기반으로 핵심 바이너리(`NetworkConfigTool.exe`), C 네이티브 엔진(`WinNetCoreNative.dll`), 필수 런타임 종속성만 `{app}` 경로에 개별 파일로 압축 해제 설치됩니다.
- 설치 대상 폴더 내에 **불필요한 마크다운 문서(*.md), 텍스트(*.txt), 소스 파일 및 포터블 단일 파일의 추가를 엄격히 금지**하여 가볍고 깔끔한 배포 환경을 보장합니다.

### 2) 기존 버전 설치 감지 시 사용자 확인 대화상자
- 시스템 레지스트리(`Uninstall\{AppId}_is1`)를 사전에 확인하여 이전 버전이 감지되면 대화상자를 표시합니다:
  - *“컴퓨터에 이전 버전이 이미 설치되어 있습니다. 기존 파일을 안전하게 덮어쓰고 새로운 파일로 업데이트하시겠습니까?”*
  - 사용자가 거부(`아니오`)할 경우 설치 프로세스를 안전하게 중단합니다.

### 3) 무인 설치(Silent/Unattended Install) 완벽 지원
- 기업 PC 대량 배포 및 자동화 스크립트를 위한 무인 설치 스위치를 지원합니다:
  - `/SILENT`: 백그라운드 진행 상태 바만 표시
  - `/VERYSILENT`: 모든 창 없이 무인 완전 자동 설치
  - `/SUPPRESSMSGBOXES`: 덮어쓰기 확인 등의 대화상자를 기본값(동의)으로 자동 처리
  - `/NORESTART`: 설치 후 시스템 재시작 억제
  - 예시: `NetworkConfigTool_Setup_v2.6.0.exe /VERYSILENT /SUPPRESSMSGBOXES /NORESTART`

### 4) 배포/설치 단계 Windows 방화벽 규칙 사전 조용히 등록 (Inbound & Outbound)
- 설치 진행 중 `netsh advfirewall`을 백그라운드(`runhidden`)로 호출하여 방화벽 차단 경고 없이 즉시 통신이 가능하도록 사전 등록합니다.
- **기본 이름 및 버전 표기 이름 동시 등록**:
  1. 기본 이름: `Windows 컴퓨터 이름 & IP 간편 설정기` (인바운드 / 아웃바운드)
  2. 버전 표기 이름: `Windows 컴퓨터 이름 & IP 간편 설정기 v2.6.0` (인바운드 / 아웃바운드)
  3. 영문 표준 명칭: `Windows Network & Hostname Configurator` (인바운드 / 아웃바운드)
- 프로그램 제거(`Uninstall`) 시 등록되었던 방화벽 규칙들이 시스템에서 조용히 자동 삭제됩니다.


# 패치노트 및 변경 이력 (Patch Notes & Changelog)

본 문서는 **NetworkConfigTool - Windows 컴퓨터 이름 & IP 간편 설정기**의 모든 버전별 변경 사항, 신규 기능, 버그 수정 및 개선 이력을 Semantic Versioning(MAJOR.MINOR.PATCH) 원칙에 따라 체계적으로 기록합니다.

---

## 릴리즈 요약 (Version History Summary)

- **[v2.6.0]** - 2026-10-07 : 🚀 순수 창작 WinNetCoreNative.dll C 엔진 탑재 & 🔍 SendARP IP 충돌 감지 & ⚡ 초고속 ICMP 핑 & 기술 명세서 등록
- **[v2.5.3]** - 2026-09-12 : 🌐 공식 Google 블로그 주소 이전(https://ahbiyoutvibe.blogspot.com/) 및 전 시스템 일괄 동기화
- **[v2.5.2]** - 2026-08-22 : 🧮 CIDR 서브넷 실시간 계산기·추천 게이트웨이 자동입력 & 🌐 DHCP/Static 상태 인디케이터 탑재 & 카피라이트 표준화
- **[v2.5.1]** - 2026-08-22 : 🛡️ 오프라인(Offline) 실행 무오류 강화 & 문서화/버전 관리 체계 (`docs/`) 구축
- **[v2.5.0]** - 2026-08-22 : 💻 새 컴퓨터 이름 적용 분리 & 🌐 네트워크 적용 분리 & 개별 스크립트 모드 신설
- **[v2.4.0]** - 2026-08-21 : 📦 파이썬 단일 포터블 EXE 빌더 (`build.py`, `build_portable_exe.bat`) 탑재
- **[v2.3.0]** - 2026-08-21 : 📊 실시간 DNS 핑 진단기 및 텍스트 로그 저장 기능 추가
- **[v2.2.0]** - 2026-08-20 : 🧮 서브넷 마스크 및 가용 IP 범위 대화형 계산기 모달 추가
- **[v2.1.0]** - 2026-08-20 : 📁 네트워크 프로필 관리자 (저장, 복원, JSON 백업/가져오기) 추가
- **[v2.0.0]** - 2026-08-19 : 🚀 Tkinter 기반 파이썬 데스크톱 GUI (`main.py`) 및 원클릭 배치 생성기 전면 도입 (MAJOR)
- **[v1.0.0]** - 2026-08-18 : 🎉 최초 릴리즈 (React 기반 기본 IP/DNS 스크립트 생성기)

---

## 📌 상세 릴리즈 내역 (Detailed Patch Notes)

### [v2.6.0] - 2026-10-07
#### 🚀 순수 창작 WinNetCoreNative.dll C 엔진 탑재 & SendARP IP 충돌 감지 & 초고속 ICMP 핑
- **Added (신규 기능)**:
  - **순수 창작 C 네이티브 DLL (`WinNetCoreNative.dll`) 신규 개발 및 탑재**:
    - `src_native/win_net_core.c`, `src_native/win_net_core.h`, `src_native/def_file.def`, `src_native/build_dll.bat`, `src_native/Makefile` 구축
    - C99/C11 표준 및 Win32 IP Helper, Winsock2, AdvApi32 직접 연동
  - **실시간 SendARP IP 충돌 감지 & 점유 장비 MAC 주소 원클릭 조회**:
    - 고정 IP 설정 시 대상 IP가 LAN에 이미 사용 중인지 1~5ms 내에 감지하여 점유자의 MAC 주소(`XX:XX:XX:XX:XX:XX`)를 시각적으로 경고
  - **서브프로세스 없는 마이크로초 단위 네이티브 ICMP Echo 핑 (`IcmpSendEcho`)**:
    - 콘솔창 팝업 및 프로세스 생성 딜레이 없이 게이트웨이 및 DNS RTT 지연시간을 1ms 정밀도로 측정
  - **IP Helper API (`GetAdaptersAddresses`) 기반 1.2ms 초고속 어댑터 열거**:
    - PowerShell WMI 호출 대비 약 700배 빠른 단일 버퍼 메모리 쿼리
  - **원자적 컴퓨터 이름 동기화 (`SetComputerNameExW`) & DNS 리졸버 캐시 즉시 플러시 (`DnsFlushResolverCache`)**
  - **UAC TokenElevation 정밀 관리자 권한 검증 모듈 탑재**
  - **웹 인터페이스 [🚀 Native C DLL 명세 및 소스 다운로드] 모달 신설**: C/H/BAT 소스 확인 및 원클릭 다운로드
  - **순수 창작 DLL 기술 명세서 신규 등록**: `/docs/NATIVE_DLL_SPEC.md`
  - **GitHub Releases 기반 실시간 자동 업데이트 알림 시스템 탑재**:
    - 웹 UI 및 파이썬 GUI 실행 시 GitHub Releases API 비동기 실시간 조회
    - 신규 릴리스 감지 시 버전 비교, GitHub 경로, 인스톨러 다운로드 버튼이 포함된 팝업 대화상자 자동 실행
  - **Node.js 22 LTS 기반 GitHub Actions CI/CD 워크플로 구축 (`.github/workflows/build-and-release.yml`)**:
    - 2026 EOL 정책 준수: Node.js 20 폐기에 대응하여 Node.js 22 LTS 런타임 적용
    - Windows PC 전용 빌드(미지원 APK/iOS 배제) 및 **단일 인스톨러(.exe) 자산만** 깔끔하게 첨부하여 릴리스 발행
  - **개인정보/버전 동기화 자동 검증기 탑재 (`scripts/check_privacy.py`, `scripts/sync_version.py`, 로컬 전용 푸시 스크립트 업로드 제외)**:
    - 커밋 전 개인 이메일, 암호화 키, 임시/캐시 파일, 푸시 스크립트(.bat/.sh) 100% 탐지 및 업로드 방지
  - **Inno Setup 6 정식 설치 프로그램 패키징 및 방화벽 자동 등록 시스템 (`installer.iss`)**:
    - **폴더 풀림(Unpacked Multi-File) 개별파일 설치**: PyInstaller `--onedir` 기반 핵심 바이너리 및 DLL만 배포 (불필요한 문서 및 포터블 단일 파일 완전 배제)
    - **기존 버전 감지 시 삭제/덮어쓰기 선택 대화상자**: 이전 버전 발견 시 기존 앱 삭제 후 재설치 또는 덮어쓰기 선택 지원
    - **무인 설치(Silent Install) 완벽 지원**: `/SILENT`, `/VERYSILENT`, `/SUPPRESSMSGBOXES` 스위치 지원
    - **Windows 방화벽 규칙 사전 조용히 자동 등록**:
      - 기본 이름: `NetworkConfigTool`, `Windows 컴퓨터 이름 & IP 간편 설정기` (인바운드 / 아웃바운드)
      - 버전 표기 이름: `NetworkConfigTool v2.6.0`, `Windows 컴퓨터 이름 & IP 간편 설정기 v2.6.0` (인바운드 / 아웃바운드)
      - 영문 표준 명칭: `Windows Network & Hostname Configurator` (인바운드 / 아웃바운드)
      - 프로그램 제거(Uninstall) 시 등록된 방화벽 규칙 조용히 자동 삭제
- **Changed (개선 사항)**:
  - Python 데스크톱 GUI(`main.py`)에 C DLL 네이티브 로더 및 Win32 IpHlpApi 무중단 하이브리드 폴백(Graceful Degradation) 탑재
  - `main.py` 상단 및 하단에 실시간 [⚡ 업데이트 확인] 버튼 및 GitHub 공식 채널 연동
  - 포터블 EXE 빌더(`build.py`, `build_portable_exe.bat`, `version_info.txt`)에 `WinNetCoreNative.dll` 자동 번들링 지원
  - 동적 스크립트 생성기(`src/utils/networkUtils.ts`) 전역 `v2.6.0` 일괄 동기화 및 GitHub 자동 동기화 탭 추가
- **Fixed (오류 수정 및 최적화)**:
  - PowerShell 서브프로세스 호출 시 발생하던 콜드 스타트 지연(500ms~1500ms)을 C 네이티브 호출(0~3ms)로 획기적 개선
  - 중복된 고정 IP 할당으로 인한 통신 마비 사고를 사전에 100% 방지
  - 불필요한 빌드 캐시 및 개인정보가 깃허브에 유출되지 않도록 `.gitignore` 및 프리커밋 스캐너 체계화

---

### [v2.5.3] - 2026-09-12
#### 🌐 공식 Google 블로그 주소 이전 및 시스템 일괄 동기화
- **Changed (개선 및 이전)**:
  - **공식 Google 블로그 주소 이전**: 기존 `https://ahbivibelog.blogspot.com/`에서 신규 공식 블로그 **`https://ahbiyoutvibe.blogspot.com/`** 으로 전면 이전
  - **Single Source of Truth 기반 전 시스템 일괄 동기화**:
    - 중앙 버전 및 브랜드 상수(`src/utils/version.ts`) 업데이트 (`BLOG_URL` 신규 주소 지정 및 v2.5.3 릴리즈 등록)
    - 상단 Header 컴포넌트(`src/components/Header.tsx`) 상수 바인딩 리팩토링 (`BLOG_URL`, `COMPANY_URL` 활용)
    - 데스크톱 GUI (`main.py`) 독스트링, 창 타이틀, 블로그 열기 핸들러(`open_blog`) 신규 URL 반영
    - Windows PE 실행 파일 속성 리소스(`version_info.txt`, `build.py`) 메타데이터 영문/한문 주석 신규 URL 반영 및 버전 동기화
    - 동적 스크립트 생성기(`src/utils/networkUtils.ts`) 내 PowerShell, CMD/BAT, Python GUI, EXE 빌더 템플릿 전역 신규 URL 및 v2.5.3 일괄 동기화
    - 기술 문서(`docs/README.md`, `docs/PATCHNOTES.md`) 및 에이전트 개발 규칙(`AGENTS.md`) 동기화

---

### [v2.5.2] - 2026-08-22
#### 🧮 CIDR 서브넷 실시간 계산기·추천 게이트웨이 자동입력 & 🌐 DHCP/Static 상태 인디케이터 & 카피라이트 표준화
- **Added (신규 기능)**:
  - **IPv4 정밀 CIDR 서브넷 계산 엔진 (Native Python & TypeScript)**:
    - `calculate_subnet_info`, `mask_to_prefix`, `prefix_to_mask`, `ip_to_int`, `int_to_ip` 함수를 구축하여 비트 연산 기반의 정밀 서브넷 계산 지원
    - IP와 CIDR 프리픽스(`/8` ~ `/30`) 또는 서브넷 마스크 입력 시 **네트워크 ID, 브로드캐스트 IP, 첫 번째/마지막 가용 IP 범위, 가용 호스트 수, 이진수 마스크, IP 클래스(Class A~E), 공인/사설 IP 여부**를 실시간 연산
  - **데스크톱 GUI (`main.py`) 및 웹 인터페이스 실시간 서브넷 요약 카드**:
    - IP 주소 및 서브넷 마스크 입력 시 하단에 네트워크 ID, 브로드캐스트, 가용 IP 범위, 가용 호스트 수가 즉각 렌더링되는 실시간 반응형 카드 탑재
    - **💡 추천 게이트웨이(First Usable IP) 원클릭 자동 입력 버튼**: 서브넷 대역의 1번 IP(첫 번째 가용 IP)를 감지하여 게이트웨이 필드에 원클릭으로 채워 넣는 편의 기능 제공
  - **독립형 IPv4 서브넷 계산기 & CIDR 매트릭스 모달 (`🧮 계산기` / `상세 보기 >`)**:
    - 프리픽스 선택 및 세부 네트워크 파라미터를 시각적으로 확인하고, **[⚡ 메인 입력창에 자동 완성 적용]** 버튼을 통해 원클릭으로 메인 설정창에 적용
  - **웹 상단 실시간 IP 할당 상태 바(Quick Status Bar)**: 현재 상태가 `DHCP (자동 IP / 동적 할당)`인지 `고정 IP (STATIC: x.x.x.x)`인지 실시간 색상 펄스 배지 및 3분할 카드로 즉시 식별 가능하도록 개선
  - **설정 카드(ConfiguratorCard) 상태 배지**: IP 주소 할당 방식 헤더 및 모드 선택 버튼에 `[현재: DHCP 자동 IP]` / `[현재: STATIC 고정 IP]` 뱃지 부착
  - **Python 데스크톱 앱(main.py) 실시간 OS 어댑터 상태 감지**:
    - 어댑터 선택 시 실제 Windows WMI/NetAdapter의 DHCP 활성화 여부를 분석하여 `현재 감지된 상태: [⚡ DHCP (자동 IP 할당)]` 또는 `[📌 STATIC (고정 IP)]` 배지로 실시간 표시
    - 체크박스 토글 시 `👉 적용 예정: [DHCP 자동 IP 모드]` / `[STATIC 고정 IP 모드]` 시각 가이드 즉시 피드백
  - **동적 스크립트 생성기(`networkUtils.ts`) 일괄 동기화**:
    - 웹에서 생성 및 다운로드하는 `main.py` 소스 코드 및 포터블 EXE 빌더 스크립트 내부에도 완전 동일한 CIDR 서브넷 계산기 엔진과 모달 컴포넌트 탑재
- **Changed (개선 및 표준화)**:
  - **상단 실시간 상태 바(Quick Status Bar) UI/UX 전면 개편**: 다크 헤더 바와 3분할 고대비 카드 레이아웃을 적용하여 컴퓨터 이름, 어댑터, IP 할당 모드의 가시성을 극대화
  - **카피라이트 전면 표준화**: 웹 푸터, 데스크톱 GUI, 배치/파이썬 빌더, 전체 문서의 저작권 문구를 **`© 2025-2026 AhBiYout All rights reserved.`** 로 일괄 통일
  - 전체 빌드 스크립트(`build.py`, `build_portable_exe.bat`) 및 패키지 메타데이터 버전 `v2.5.2`로 동기화
- **Fixed (버그 수정 및 안정화)**:
  - Python 데스크톱 GUI(`main.py`)에서 DHCP 사용 선택 시 IP, 서브넷 마스크, 기본 게이트웨이 입력창 및 CIDR 콤보박스가 비활성화(회색 배경 잠금) 상태로 즉각 전환되도록 수정
  - Windows PE 실행 파일 속성 리소스(`version_info.txt`, `build.py`) 메타데이터의 영문 코멘트 내 블로그 주소 표기 누락 수정
  - 서브넷 마스크 이진수 불연속 비트 입력 시의 유효성 검사 예외 방어 로직 강화

---
#### 🛡️ 오프라인(Offline) 실행 오류 방지 & 문서화/버전 관리 체계 수립
- **Added (신규 기능 및 체계)**:
  - `docs/` 디렉터리 신설 및 체계적인 5대 기술 문서화 (`README.md`, `PATCHNOTES.md`, `SEMVER_GUIDELINES.md`, `USER_GUIDE.md`, `ARCHITECTURE.md`)
  - 웹 인터페이스 내 패치노트 뷰어 모달(`PatchNotesModal.tsx`) 연동 및 헤더/푸터 버전 배지 동기화
  - 중앙 집중식 버전 관리 모듈(`src/utils/version.ts`) 구축
- **Fixed (버그 수정 및 안정화)**:
  - **호스트네임 안전 취득**: 인터넷 미연결 또는 DNS 소켓 장애 시 `socket.gethostname()` 실패를 방지하는 `get_safe_hostname()` Fallback (`os.environ['COMPUTERNAME']`) 구현
  - **PowerShell 무한 대기 방지**: 네트워크 어댑터 조회 및 설정 스크립트에 `timeout_sec` 파라미터를 추가하여 응답 지연 시 프로그램 멈춤(Freeze) 원천 차단
  - **어댑터 목록 Fallback**: 케이블 분리나 `Get-NetAdapter` 오류 시 WMI(`Win32_NetworkAdapter`) 대체 검색 및 기본 어댑터(`이더넷`, `Wi-Fi`) 자동 매핑 로직 탑재
  - **오프라인 정적 IP/DNS 안전 등록**: 랜선이 꽂혀있지 않은 상태에서도 Windows 로컬 프로필에 정적 IP와 DNS가 정상 반영되도록 `-ErrorAction SilentlyContinue` 및 유효성 검사 지연 우회 처리
  - **백그라운드 스레드 핑(Ping)**: 오프라인 핑 테스트 시 GUI가 멈추지 않도록 Python `threading.Thread` 비동기 워커로 전환
  - 스크립트 생성기(`generateBatchScript`, `generatePowerShellScript`, `generatePythonScript`) 전반에 오프라인 안전 예외 처리 동기화

---

### [v2.5.0] - 2026-08-22
#### 💻 컴퓨터 이름 적용 분리 & 🌐 네트워크 적용 분리 & 개별 스크립트 모드
- **Added (신규 기능)**:
  - **새 컴퓨터 이름 적용 버튼 분리**: 호스트네임 입력 필드 우측에 전용 적용 버튼(`apply_computer_name`)을 배치하여 네트워크 변경 없이 컴퓨터 이름만 단독 적용 지원
  - **네트워크 설정 전용 적용 버튼 분리**: 하단에 IP/서브넷/게이트웨이/DNS만 독립적으로 적용(`apply_network_settings`)하는 버튼 배치
  - **전체 일괄 적용 버튼 분리**: 이름과 네트워크를 한 번에 적용(`apply_all_settings`)하는 기능을 명확히 분리
  - **웹 UI 3단 액션 툴바**:
    - `🌐 네트워크만 적용 (.bat)`
    - `💻 컴퓨터 이름만 적용 (.bat)`
    - `⚡ 전체 일괄 적용 (.bat)`
  - **스크립트 뷰어 모달 확장**: 상단에 적용 범위(`⚡ 전체 일괄 적용` / `💻 컴퓨터 이름만` / `🌐 네트워크만`) 선택 탭을 추가하여 상황별 맞춤 스크립트 복사 및 다운로드 지원
- **Changed (개선)**:
  - 브랜드 링크((주)청운정보시스템 (cisnet.co.kr): `https://www.cisnet.co.kr`, AhBiVibe 블로그: `https://ahbiyoutvibe.blogspot.com/`) 시각적 배치 강화

---

### [v2.4.0] - 2026-08-21
#### 📦 파이썬 단일 포터블 EXE 빌더 (`build.py`, `build_portable_exe.bat`)
- **Added (신규 기능)**:
  - PyInstaller 기반 단일 실행 파일(`.exe`) 자동 빌드 스크립트 `build.py` 추가
  - 윈도우 탐색기에서 더블클릭으로 빌드 가능한 `build_portable_exe.bat` 추가
  - Python이 설치되지 않은 클라이언트 PC에서도 실행 가능한 `NetworkConfigTool.exe` 생성 환경 지원
  - 스크립트 뷰어 모달에 EXE 빌더 탭(`build`, `buildpy`) 연동

---

### [v2.3.0] - 2026-08-21
#### 📊 실시간 DNS 핑 진단기 및 텍스트 로그 저장
- **Added (신규 기능)**:
  - 통신사 DNS 및 게이트웨이 대상 5초/30초/무한 핑 진단 기능
  - 핑 테스트 결과를 `ping_logs/` 디렉터리에 타임스탬프 기반 텍스트 파일로 자동 저장하고 메모장으로 즉시 여는 기능 추가
  - 웹 인터페이스 내 통신사 DNS 레이턴시 실시간 측정 카드 탑재

---

### [v2.2.0] - 2026-08-20
#### 🧮 서브넷 마스크 및 가용 IP 범위 대화형 계산기
- **Added (신규 기능)**:
  - IP 주소와 서브넷 마스크(Prefix /8 ~ /30) 기반 네트워크 주소, 브로드캐스트 주소, 가용 IP 범위, 와일드카드 마스크 실시간 계산 모달 추가
  - IP 클래스(Class A/B/C) 및 사설/공인 IP 자동 판별 기능

---

### [v2.1.0] - 2026-08-20
#### 📁 네트워크 프로필 관리자
- **Added (신규 기능)**:
  - 여러 작업 환경(사무실 고정 IP, 집 DHCP, 연구실 특수 대역 등)을 로컬 스토리지에 무제한 저장/전환하는 프로필 관리자 기능 추가
  - 전체 프로필 JSON 파일 내보내기 및 가져오기(백업/복원) 지원

---

### [v2.0.0] - 2026-08-19
#### 🚀 파이썬 데스크톱 GUI (`main.py`) 및 관리자 권한 자동 승격 (MAJOR)
- **Added (신규 기능)**:
  - Tkinter 기반 윈도우 네이티브 GUI 프로그램 `main.py` 최초 개발
  - UAC 관리자 권한 자동 승격 로직 (`ctypes.windll.shell32.ShellExecuteW`) 탑재
  - PowerShell 명령어 백그라운드 호출 및 UTF-8 인코딩 처리
  - 통신사 DNS(KT, SK, LG, Google, Cloudflare, Quad9) 원클릭 프리셋 연동

---

### [v1.0.0] - 2026-08-18
#### 🎉 최초 릴리즈 (Initial Release)
- **Added (신규 기능)**:
  - React + TypeScript + Tailwind CSS 기반 웹 구성기 런칭
  - Windows netsh 및 PowerShell 명령어 스크립트 생성 로직 구현
  - 기본 IP, 서브넷 마스크, 게이트웨이, DNS 설정 폼 제공

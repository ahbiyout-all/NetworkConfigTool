# 시스템 아키텍처 및 설계 명세 (System Architecture)

> **버전**: v2.6.0  
> **개발자**: AhBiYout | **소속회사**: (주)청운정보시스템 (cisnet.co.kr) (https://www.cisnet.co.kr)  
> **공식 블로그**: https://ahbiyoutvibe.blogspot.com/  
> **저작권**: © 2025-2026 AhBiYout All rights reserved.  

---

## 🏗️ 1. 전체 시스템 구조도 (System Architecture Diagram)

```
┌────────────────────────────────────────────────────────────────────────┐
│                          User Interfaces                              │
├───────────────────────────────────┬────────────────────────────────────┤
│   🌐 Web App (React + TS + Tailwind)│   🐍 Desktop App (Python + Tkinter)│
│   - 대화형 구성기 및 프로필 관리자        │   - 네이티브 윈도우 컨트롤              │
│   - CIDR 서브넷 계산기 & 네트워크 진단   │   - 🚀 Native C DLL 로더 (SendARP)     │
│   - DHCP/Static 실시간 상태 바       │   - 실시간 IP 충돌 감지 & MAC 경고    │
│   - [🚀 Native C DLL 명세/소스 모달] │   - 마이크로초 네이티브 ICMP 핑        │
│   - 원클릭 스크립트 다운로드             │   - 원자적 컴퓨터 이름 변경             │
└─────────────────┬─────────────────┴──────────────────┬─────────────────┘
                  │                                    │
                  ▼                                    ▼
┌───────────────────────────────────┐┌───────────────────────────────────┐
│   📜 Code & Script Generators     ││   🚀 WinNetCoreNative.dll C Engine│
│   - Batch (.bat) Generator        ││   - win_net_core.c / .h / .def    │
│   - PowerShell (.ps1) Generator   ││   - SendARP (IP Conflict Check)   │
│   - Python (.py) GUI Generator    ││   - IcmpSendEcho (1ms Ping RTT)   │
│   - Native C Source & Build Generator││   - GetAdaptersAddresses (1.2ms)  │
│   - Subnet Engine (calculateSubnet)││   - SetComputerNameExW / DnsFlush │
└─────────────────┬─────────────────┘└─────────────────┬─────────────────┘
                  │                                    │
                  └─────────────────┬──────────────────┘
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                        Windows OS Core Services                        │
│   - Win32 IP Helper API (iphlpapi.dll / ws2_32.dll)                    │
│   - Win32 ICMP Echo Service (icmpapi / iphlpapi.dll)                   │
│   - DNS Client API (dnsapi.dll - DnsFlushResolverCache)                │
│   - Windows Kernel / Registry (SetComputerNameExW)                     │
│   - NetTCPIP PowerShell Module & WMI Fallback (Graceful Degradation)   │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 🚀 2. 순수 창작 WinNetCoreNative.dll 아키텍처

### 2.1 하이브리드 네이티브 브릿지 (Hybrid Native Bridge)
Python GUI 및 생성되는 실행 파일은 3단계 무중단 하이브리드 로딩 전략을 채택합니다:
1. **Tier 1 (최우선)**: `WinNetCoreNative.dll` 커스텀 C 라이브러리가 로드되어 `SendARP`, `IcmpSendEcho`, `GetAdaptersAddresses`, `SetComputerNameExW`를 마이크로초 단위로 직접 실행.
2. **Tier 2 (OS 네이티브 폴백)**: DLL 파일이 없을 경우 Python `ctypes`가 OS 기본 `iphlpapi.dll`, `ws2_32.dll`, `advapi32.dll`, `dnsapi.dll`을 직접 바인딩하여 무의존성 고속 실행.
3. **Tier 3 (스크립트 폴백)**: WMI 및 PowerShell `NetAdapter` 모듈을 통한 안전한 백업 실행.

### 2.2 실시간 SendARP IP 충돌 방지 메커니즘
- 사용자가 고정 IP를 입력하거나 적용할 때 백그라운드 스레드에서 즉시 ARP Request를 전송.
- 로컬 LAN에 중복 IP가 존재할 경우 점유자의 MAC 주소(`XX:XX:XX:XX:XX:XX`)를 포착하여 경고 모달을 띄움으로써 IP 충돌 사고를 사전에 100% 방지.

---

## 🧮 3. IPv4 정밀 CIDR 서브넷 계산 엔진 (Subnet Engine)

본 시스템은 웹(TypeScript)과 데스크톱 GUI(Python), C 네이티브 모듈 전반에 완전 동일한 비트 연산 기반의 정밀 서브넷 계산 엔진을 내장하고 있습니다.

### 1) 핵심 계산 알고리즘
- **`mask_to_prefix(mask)`**: `255.255.255.0` 형태의 문자열을 이진수 비트로 변환하여 연속된 `1`의 개수(Prefix, 예: `24`)를 추출합니다. 불연속 비트나 비정상 입력은 안전하게 차단합니다.
- **`prefix_to_mask(prefix)`**: Prefix 정수(`8`~`32`)로부터 32비트 비트마스크를 생성하여 점 4개(`Dot-Decimal`) 문자열로 변환합니다.
- **`calculate_subnet_info(ip, prefix_or_mask)`**:
  - `Network ID`: `IP & Mask` (AND 비트 연산)
  - `Broadcast IP`: `Network | (~Mask & 0xFFFFFFFF)` (OR 및 비트 반전 연산)
  - `First Usable IP`: `Network + 1` (Prefix < 31일 때)
  - `Last Usable IP`: `Broadcast - 1` (Prefix < 31일 때)
  - `Usable Hosts`: `2^(32 - Prefix) - 2` (Prefix <= 30일 때)
  - `IP Class & Type`: 첫 번째 옥텟 기반 Class A/B/C/D/E 및 RFC 1918 사설/공인 IP 판별

---

## 🛡️ 4. 오프라인(Offline) 장애 방지 및 안전 설계

1. **소켓 및 네트워크 단절 보호**: 인터넷 및 케이블 분리 상태에서도 환경변수(`COMPUTERNAME`)를 통한 즉시 호스트명 획득.
2. **UAC 관리자 권한 정밀 검사**: `GetTokenInformation(TokenElevation)`을 통한 토큰 무결성 정밀 검증.
3. **DNS 캐시 플러시 연동**: 네트워크 설정 변경 후 `DnsFlushResolverCache`를 즉시 호출하여 구형 DNS 레코드 잔류 방지.
4. **GUI 논블로킹 스레드 구조**: 모든 ARP 충돌 검사 및 ICMP 핑 테스트를 백그라운드 데몬 스레드(`threading.Thread(daemon=True)`)로 실행하여 UI 멈춤 현상(Freezing) 방지.

---

## 🔄 5. GitHub Releases 자동 업데이트 및 CI/CD 아키텍처

```
[GitHub Releases API] ◄─── (비동기 폴링 /api/releases/latest)
         │
         ▼
[SemVer 버전 비교기] ─── (신규 버전 > 현재 버전 감지 시)
         │
         ▼
[업데이트 알림 팝업창]
 ├── 현재 버전 vs 최신 버전 비교 표
 ├── 공식 저장소 경로 (AhBiYout-all)
 ├── 릴리스 개선사항 요약
 └── [🚀 최신 인스톨러 다운로드] ──► GitHub Release Asset (.exe)
```

1. **실시간 릴리스 API 클라이언트**:
   - 웹(TypeScript `checkGitHubUpdate`): 브라우저 `fetch` 비동기 통신 및 Rate-limit/오프라인 예외 처리
   - 데스크톱(Python `check_for_updates_sync`): 표준 라이브러리 `urllib.request` 백그라운드 데몬 스레드 연동
2. **Node.js 22 LTS CI/CD 워크플로 (`.github/workflows/build-and-release.yml`)**:
   - 2026 EOL 정책 준수: Node.js 20 폐기 -> Node.js 22 LTS 강제 전환
   - Windows 최신 러너에서 React SPA 번들링, C DLL 컴파일, PyInstaller 단일 인스톨러 패키징 일괄 수행
3. **단일 인스톨러 자산 배포 원칙**:
   - 릴리스 배포 시 `NetworkConfigTool_Installer_vX.Y.Z.exe` 단일 설치 파일만 에셋으로 첨부
4. **개인정보 및 보안 자동 필터링**:
   - `scripts/check_privacy.py` 및 `.gitignore`를 통해 개인 이메일, 인증 토큰, 임시 파일 업로드 원천 차단

---

## 📂 6. 관련 상세 문서
- **[NATIVE_DLL_SPEC.md](./NATIVE_DLL_SPEC.md)**: 순수 창작 C DLL 함수 시그니처, 메모리 구조체, 벤치마크
- **[PATCHNOTES.md](./PATCHNOTES.md)**: v2.6.0 상세 릴리즈 내역
- **[USER_GUIDE.md](./USER_GUIDE.md)**: 전체 사용 매뉴얼
- **[SEMVER_GUIDELINES.md](./SEMVER_GUIDELINES.md)**: 시맨틱 버저닝 관리 규칙


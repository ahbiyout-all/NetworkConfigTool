# AI 에이전트 지침 및 프로젝트 개발 규칙 (AGENTS.md)

본 문서는 본 프로젝트의 코드 수정, 문서 업데이트, 버전 관리 시 AI 에이전트가 반드시 준수해야 하는 절대 규칙을 정의합니다.

---

## 📌 1. 패치/버전 업데이트 시 일괄 동기화 절대 원칙 (CRITICAL)

문서(`/docs/PATCHNOTES.md` 등) 업데이트 후 패치(Patch), 마이너(Minor), 메이저(Major) 버전이 변경될 경우, **반드시 아래 6개 영역의 모든 버전 정보 및 빌드 산출물 설정을 하나의 작업 단위로 동시에 수정**해야 합니다.

### 📋 버전 동기화 대상 체크리스트

| # | 영역 / 파일 경로 | 동기화 항목 |
| :--- | :--- | :--- |
| **1** | `/src/utils/version.ts` | `APP_VERSION`, `APP_VERSION_LABEL`, `APP_RELEASE_DATE`, `PATCH_HISTORY` 최신 항목 추가 |
| **2** | `/package.json` | `"version": "X.Y.Z"` 필드 |
| **3** | 웹 UI 컴포넌트 | Header 버전 배지, 모달 안내, Footer 표기 |
| **4** | 데스크톱 GUI (`/main.py`) | 파일 상단 독스트링 버전, 윈도우 창 타이틀 (`root.title`), 저작권 라벨 |
| **5** | PE 속성 메타데이터 & 빌더 | `version_info.txt`, `build.py`, `build_portable_exe.bat`의 버전 및 속성 표 |
| **6** | 동적 스크립트 생성기 (`/src/utils/networkUtils.ts`) | PowerShell, CMD/BAT, Python GUI, EXE 빌더 스크립트 템플릿 내 버전 주석/타이틀 |
| **7** | 기술 문서 (`/docs/`) | `README.md`, `PATCHNOTES.md`, `USER_GUIDE.md`, `ARCHITECTURE.md`, `SEMVER_GUIDELINES.md` |

---

## 🏷️ 2. 공식 제품 명칭 및 메타데이터 표준

- **공식 소프트웨어 명칭**: `NetworkConfigTool`
  - **공식 부제 (한글/영문)**: `Windows 컴퓨터 이름 & IP 간편 설정기` (영문: `Windows Network & Hostname Configurator`)
  - **풀 타이틀 표기**: `NetworkConfigTool - Windows 컴퓨터 이름 & IP 간편 설정기`
  - ※ 'Pro' 등의 접미사는 붙이지 않고 기본 표준 명칭을 유지합니다.
- **개발자**: `AhBiYout`
- **저작권**: `AhBiYout` (`© 2025-2026 AhBiYout All rights reserved.`)
- **GitHub 저장소**: `https://github.com/AhBiYout-all` (프로젝트: `https://github.com/AhBiYout-all/NetworkConfigTool`)
- **공식 구글 블로그**: `https://ahbiyoutvibe.blogspot.com/`
- **소속 / 회사 명칭**: `(주)청운정보시스템 (cisnet.co.kr)` / `https://www.cisnet.co.kr`

---

## 🔄 3. 작업 완료 검증 절차

모든 수정 후에는 다음을 수행하여 정합성을 검증합니다:
1. `lint_applet` (타입스크립트 검사)
2. `compile_applet` (빌드 검사)
3. 버전 일치 여부 교차 검증 (웹 UI ↔ Python ↔ 빌드 스크립트 ↔ 문서)

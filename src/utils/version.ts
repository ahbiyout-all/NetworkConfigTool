export interface PatchRelease {
  version: string;
  date: string;
  title: string;
  type: 'MAJOR' | 'MINOR' | 'PATCH';
  badgeColor: string;
  highlights: string[];
  changes: {
    added?: string[];
    changed?: string[];
    fixed?: string[];
  };
}

export const APP_VERSION = '2.6.0';
export const APP_VERSION_LABEL = `v${APP_VERSION}`;
export const APP_RELEASE_DATE = '2026-10-07';
export const APP_NAME = 'NetworkConfigTool';
export const APP_NAME_SUBTITLE = 'Windows 컴퓨터 이름 & IP 간편 설정기';
export const APP_NAME_SUBTITLE_EN = 'Windows Network & Hostname Configurator';
export const APP_FULL_NAME = `${APP_NAME} - ${APP_NAME_SUBTITLE}`;
export const DEVELOPER_NAME = 'AhBiYout';
export const COMPANY_NAME = '(주)청운정보시스템 (cisnet.co.kr)';
export const COMPANY_SHORT_NAME = '(주)청운정보시스템';
export const COMPANY_URL = 'https://www.cisnet.co.kr';
export const BLOG_URL = 'https://ahbiyoutvibe.blogspot.com/';
export const COPYRIGHT_TEXT = '© 2025-2026 AhBiYout All rights reserved.';

// 깃허브 공식 채널 및 저장소 메타데이터
export const GITHUB_USERNAME = 'AhBiYout-all';
export const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;
export const GITHUB_REPO_NAME = 'NetworkConfigTool';
export const GITHUB_REPO_URL = `https://github.com/${GITHUB_USERNAME}/${GITHUB_REPO_NAME}`;
export const GITHUB_RELEASES_URL = `${GITHUB_REPO_URL}/releases`;
export const GITHUB_LATEST_RELEASE_API = `https://api.github.com/repos/${GITHUB_USERNAME}/${GITHUB_REPO_NAME}/releases/latest`;

export interface UpdateCheckResult {
  hasUpdate: boolean;
  latestVersion: string;
  currentVersion: string;
  releaseTitle: string;
  releaseNotes: string;
  releaseUrl: string;
  downloadUrl?: string;
  publishedAt?: string;
  error?: string;
}

/**
 * 시맨틱 버저닝(SemVer) 비교 함수 (v1 > v2 이면 양수, 같으면 0, 작으면 음수)
 */
export function compareSemVer(v1: string, v2: string): number {
  const clean1 = v1.replace(/^v/, '').split('.').map(num => parseInt(num, 10) || 0);
  const clean2 = v2.replace(/^v/, '').split('.').map(num => parseInt(num, 10) || 0);
  
  for (let i = 0; i < Math.max(clean1.length, clean2.length); i++) {
    const num1 = clean1[i] || 0;
    const num2 = clean2[i] || 0;
    if (num1 > num2) return 1;
    if (num1 < num2) return -1;
  }
  return 0;
}

/**
 * GitHub Releases API를 통한 실시간 자동 업데이트 확인
 */
export async function checkGitHubUpdate(currentVersion: string = APP_VERSION): Promise<UpdateCheckResult> {
  try {
    const res = await fetch(GITHUB_LATEST_RELEASE_API, {
      headers: {
        'Accept': 'application/vnd.github.v3+json'
      }
    });

    if (!res.ok) {
      if (res.status === 404) {
        // 아직 릴리스가 생성되지 않은 초기 저장소 상태
        return {
          hasUpdate: false,
          latestVersion: currentVersion,
          currentVersion,
          releaseTitle: '최신 버전 유지 중',
          releaseNotes: '현재 설치된 버전이 최신 공식 빌드입니다.',
          releaseUrl: GITHUB_RELEASES_URL
        };
      }
      throw new Error(`GitHub API HTTP ${res.status}`);
    }

    const data = await res.json();
    const rawTag: string = data.tag_name || data.name || '';
    const latestVersion = rawTag.replace(/^v/, '').trim();
    const hasUpdate = compareSemVer(latestVersion, currentVersion) > 0;

    // 인스톨러(*Setup*.exe) 우선 검색, 없으면 일반 .exe 자산 검색
    let downloadUrl: string | undefined = undefined;
    if (Array.isArray(data.assets) && data.assets.length > 0) {
      const setupAsset = data.assets.find((a: any) =>
        typeof a.name === 'string' && a.name.toLowerCase().includes('setup') && a.name.toLowerCase().endsWith('.exe')
      );
      const exeAsset = setupAsset || data.assets.find((a: any) =>
        typeof a.name === 'string' && a.name.toLowerCase().endsWith('.exe')
      );
      if (exeAsset && exeAsset.browser_download_url) {
        downloadUrl = exeAsset.browser_download_url;
      }
    }

    return {
      hasUpdate,
      latestVersion,
      currentVersion,
      releaseTitle: data.name || `v${latestVersion}`,
      releaseNotes: data.body || '새로운 개선 사항 및 버그 패치가 적용되었습니다.',
      releaseUrl: data.html_url || GITHUB_RELEASES_URL,
      downloadUrl: downloadUrl || data.html_url || GITHUB_RELEASES_URL,
      publishedAt: data.published_at ? data.published_at.substring(0, 10) : undefined
    };
  } catch (err: any) {
    return {
      hasUpdate: false,
      latestVersion: currentVersion,
      currentVersion,
      releaseTitle: '네트워크 확인 불가',
      releaseNotes: 'GitHub 서버 연결 상태를 확인하지 못했습니다.',
      releaseUrl: GITHUB_RELEASES_URL,
      error: err?.message || 'Update check failed'
    };
  }
}

export const PATCH_HISTORY: PatchRelease[] = [
  {
    version: '2.6.0',
    date: '2026-10-07',
    title: '순수 창작 WinNetCoreNative.dll C 엔진 탑재 & 실시간 SendARP IP 충돌 감지 & 초고속 ICMP 핑',
    type: 'MINOR',
    badgeColor: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
    highlights: [
      '🚀 순수 창작 초고속 네이티브 C DLL(WinNetCoreNative.dll) 개발 및 시스템 전역 탑재',
      '🔍 SendARP 기반 실시간 로컬 IP 충돌 감지 & 점유 장비 MAC 주소 원클릭 조회',
      '⚡ 프로세스 없는 마이크로초 단위 네이티브 ICMP Echo 핑 & RTT 정밀 측정',
      '📚 순수 창작 DLL 기술 명세서(docs/NATIVE_DLL_SPEC.md) 및 무중단 폴백(Graceful Degradation) 구축'
    ],
    changes: {
      added: [
        '순수 C99 기반 고성능 WinNetCoreNative.dll C 소스(win_net_core.c, win_net_core.h, Makefile, build_dll.bat) 신규 개발 및 등록',
        '고정 IP 설정 전 로컬 네트워크 IP 중복 점유 여부를 1~5ms 내에 감지하는 SendARP IP 충돌 검사 엔진',
        '서브프로세스 생성 없이 1ms 정밀도로 게이트웨이 및 DNS 왕복 시간을 측정하는 네이티브 ICMP Echo 핑 엔진',
        'Win32 SetComputerNameExW 기반 컴퓨터 이름 원자적 커널 동기화 및 DnsFlushResolverCache 즉시 플러시',
        'UAC TokenElevation 정밀 관리자 권한 검증 모듈 (구형 IsUserAnAdmin 한계 극복)',
        '웹 UI 내 [🚀 Native C DLL 엔진 명세 및 소스 뷰어] 모달 및 C/H/BAT 원클릭 다운로드 기능',
        '상세 기술 명세서 등록: docs/NATIVE_DLL_SPEC.md'
      ],
      changed: [
        'Python 데스크톱 GUI(main.py)에 C DLL 네이티브 로더 및 Win32 IpHlpApi 무중단 하이브리드 폴백 바인딩',
        '메인 설정창에 [🔍 IP 충돌 검사 (ARP)] 버튼 및 충돌 시 MAC 주소 경고 모달 연동',
        '포터블 EXE 빌더(build.py, build_portable_exe.bat, version_info.txt)에 WinNetCoreNative.dll 자동 번들링 지원'
      ],
      fixed: [
        'PowerShell 서브프로세스 호출 지연(500ms~1500ms)을 C 네이티브 호출(0~3ms)로 개선 (최대 200배 고속화)',
        '고정 IP 설정 시 기존 장비와의 IP 충돌로 인한 네트워크 두절 사고 원천 방지',
        '전 시스템(웹 UI, 파이썬, 빌더, 메타데이터, 문서) v2.6.0 버전 정합성 일괄 동기화'
      ]
    }
  },
  {
    version: '2.5.3',
    date: '2026-09-12',
    title: '공식 Google 블로그 주소 갱신(ahbiyoutvibe) & 브랜드 메타데이터 일괄 동기화',
    type: 'PATCH',
    badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    highlights: [
      '📝 공식 Google 블로그 URL을 최신 주소(https://ahbiyoutvibe.blogspot.com/)로 전면 갱신',
      '🌐 웹 UI 헤더 및 푸터, 데스크톱 GUI(main.py), 자동 생성 스크립트(.bat/.ps1), PE 리소스 메타데이터 일괄 동기화',
      '📚 프로젝트 기술 문서(README.md, PATCHNOTES.md, USER_GUIDE.md) 및 AGENTS.md 버전 v2.5.3 반영'
    ],
    changes: {
      added: [
        '최신 공식 Google 블로그(https://ahbiyoutvibe.blogspot.com/) 원클릭 바로가기 링크 및 메타데이터 지원'
      ],
      changed: [
        '웹 UI 헤더, 푸터, 패치노트 모달의 공식 블로그 링크를 https://ahbiyoutvibe.blogspot.com/ 로 갱신',
        'Python 데스크톱 GUI(main.py)의 블로그 열기 핸들러(open_blog) 및 안내 팝업 메시지 최신화',
        '동적 생성 스크립트(PowerShell, Batch, Python, build.bat, build.py, version_info.txt)의 블로그 주소 템플릿 일괄 교체',
        'PE 리소스 메타데이터(Comments 필드)의 공식 블로그 링크 최신화'
      ],
      fixed: [
        '헤더 컴포넌트(Header.tsx)의 블로그 링크를 공통 상수(BLOG_URL)로 바인딩하여 단일 진실 공급원(SSOT) 확립',
        '전체 패키지 버전(package.json, version.ts, version_info.txt, build.py, main.py, docs) v2.5.3 정합성 일치'
      ]
    }
  },
  {
    version: '2.5.2',
    date: '2026-08-22',
    title: 'CIDR 서브넷 실시간 계산기·추천 게이트웨이 자동입력 & DHCP/Static 상태 인디케이터 탑재',
    type: 'PATCH',
    badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    highlights: [
      '🧮 IPv4 정밀 CIDR 서브넷 실시간 계산기 및 첫 번째 가용 IP(추천 게이트웨이) 원클릭 자동 입력 탑재',
      '🌐 현재 네트워크가 DHCP(자동할당)인지 Static(고정IP)인지 한눈에 확인 가능한 실시간 상태 감지 바 및 배지 연동',
      '⚖️ 전체 웹 앱, 데스크톱 GUI, 빌드 스크립트, 문서의 카피라이트를 "© 2025-2026 AhBiYout All rights reserved."로 통일'
    ],
    changes: {
      added: [
        'Python 데스크톱 앱(main.py) 및 웹 앱에 IPv4 정밀 CIDR 서브넷 계산 엔진(네트워크/브로드캐스트/가용IP/호스트수) 탑재',
        '서브넷 대역의 1번 가용 IP를 기본 게이트웨이에 원클릭으로 자동 채워 넣는 [💡 추천 게이트웨이 자동입력] 버튼 신설',
        '독립형 [IPv4 서브넷 계산기 & CIDR 매트릭스] 모달 창 및 메인 입력창 자동 완성 적용 기능',
        '웹 상단 상태 바(Quick Status Bar)에 DHCP vs Static 고유 컬러 상태 배지 및 세부 IP 정보 표시',
        '설정 카드(ConfiguratorCard) 헤더 및 IP 섹션에 실시간 [현재: DHCP 자동 IP] / [현재: STATIC 고정 IP] 상태 뱃지 부착',
        'Python 데스크톱 앱(main.py)에 실제 OS 어댑터의 DHCP 활성화 여부를 실시간 감지하여 표시하는 상태 바(Status Indicator)'
      ],
      changed: [
        '푸터, 모달, 배치 스크립트, 파이썬 스크립트의 카피라이트 문구를 "© 2025-2026 AhBiYout All rights reserved."로 통일',
        '서브넷 및 네트워크 요약 정보에서 현재 IP 할당 모드(DHCP/Static) 직관성 강화',
        '상단 실시간 상태 바(Quick Status Bar)의 가시성을 위해 다크 헤더 바와 3분할 고대비 카드 레이아웃으로 업그레이드'
      ],
      fixed: [
        'Python 데스크톱 앱(main.py)에서 DHCP 토글 시 IP/서브넷/게이트웨이 입력창 및 CIDR 콤보박스가 비활성화(회색 잠금)되지 않던 문제 해결',
        'Windows PE 실행 파일 메타데이터(version_info.txt)의 파일 설명, 제품 버전 및 블로그 URL 정합성 동기화',
        '서브넷 마스크 불연속 비트 입력 시의 예외 처리 강화'
      ]
    }
  },
  {
    version: '2.5.1',
    date: '2026-08-22',
    title: '오프라인(Offline) 실행 오류 방지 & 문서화/버전 관리(SemVer) 체계 수립',
    type: 'PATCH',
    badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    highlights: [
      '🛡️ 오프라인(인터넷/케이블 분리) 환경 무오류 실행 안전성 강화',
      '📚 docs 폴더 신설 및 SemVer 3단계 가이드, 아키텍처, 패치노트 문서 구축',
      '🔄 앱 화면, 빌드 스크립트, 파이썬 패키징 버전 자동 동기화 체계 확립'
    ],
    changes: {
      added: [
        'docs/ 디렉터리 내 5대 기술 문서화 (README.md, PATCHNOTES.md, SEMVER_GUIDELINES.md, USER_GUIDE.md, ARCHITECTURE.md)',
        '웹 인터페이스 패치노트 모달(PatchNotesModal) 및 버전 뷰어 연동',
        '중앙 집중식 버전 관리 모듈(src/utils/version.ts)'
      ],
      fixed: [
        '호스트네임 안전 취득(get_safe_hostname): 소켓 장애 시 COMPUTERNAME 환경변수 Fallback',
        'PowerShell 실행 타임아웃(timeout_sec=15) 적용으로 오프라인 응답 대기 프리징 방지',
        'WMI(Win32_NetworkAdapter) 백업 검색을 통한 케이블 분리 상태 어댑터 인식 유지',
        '오프라인 상태에서 정적 IP/DNS 설정 시 Windows 로컬 프로필 안전 등록',
        '백그라운드 스레드 기반 DNS 핑(Ping) 테스트로 UI 멈춤 현상 원천 차단'
      ]
    }
  },
  {
    version: '2.5.0',
    date: '2026-08-22',
    title: '새 컴퓨터 이름 적용 분리 & 네트워크 적용 분리 & 개별 스크립트 모드',
    type: 'MINOR',
    badgeColor: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    highlights: [
      '💻 새 컴퓨터 이름만 단독 적용 버튼 신설',
      '🌐 네트워크(IP/DNS)만 단독 적용 버튼 분리',
      '⚡ 3단 스크립트 모드(전체/이름만/네트워크만) 지원'
    ],
    changes: {
      added: [
        '파이썬 GUI 호스트네임 우측 [새 이름 적용] 단독 실행 버튼',
        '웹 인터페이스 3단 액션 툴바 (네트워크만 / 이름만 / 전체 일괄)',
        '스크립트 뷰어 모달 내 적용 범위 선택 탭'
      ],
      changed: [
        '(주)청운정보시스템 (cisnet.co.kr) 및 AhBiVibe 블로그 링크 브랜드 시각 디자인 강화'
      ]
    }
  },
  {
    version: '2.4.0',
    date: '2026-08-21',
    title: '파이썬 단일 포터블 EXE 빌더 (build.py & build_portable_exe.bat)',
    type: 'MINOR',
    badgeColor: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
    highlights: [
      '📦 Python 미설치 PC에서도 작동하는 NetworkConfigTool.exe 빌더 탑재',
      '🖱️ build_portable_exe.bat 원클릭 빌드 지원'
    ],
    changes: {
      added: [
        'PyInstaller 기반 빌드 자동화 스크립트 build.py',
        '윈도우 탐색기 원클릭 배치 파일 build_portable_exe.bat',
        '웹 UI 스크립트 모달 내 EXE 빌더 안내 탭'
      ]
    }
  },
  {
    version: '2.3.0',
    date: '2026-08-21',
    title: '실시간 DNS 핑 진단기 및 텍스트 로그 저장',
    type: 'MINOR',
    badgeColor: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    highlights: [
      '📊 통신사 DNS 및 게이트웨이 실시간 레이턴시 측정',
      '📝 ping_logs/ 타임스탬프 텍스트 파일 저장 및 메모장 자동 실행'
    ],
    changes: {
      added: [
        '파이썬 GUI 5초/30초/무한 핑 진단기',
        '웹 진단 카드 실시간 통신사 DNS 핑 측정'
      ]
    }
  },
  {
    version: '2.2.0',
    date: '2026-08-20',
    title: '서브넷 마스크 및 가용 IP 범위 대화형 계산기',
    type: 'MINOR',
    badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
    highlights: [
      '🧮 IP / CIDR Prefix별 네트워크/브로드캐스트/가용 IP 범위 계산',
      '🏷️ 사설/공인 IP 및 클래스 자동 판별'
    ],
    changes: {
      added: [
        'SubnetCalculatorModal 대화형 서브넷 계산기 모달'
      ]
    }
  },
  {
    version: '2.1.0',
    date: '2026-08-20',
    title: '네트워크 프로필 관리자 (저장/복원/JSON 백업)',
    type: 'MINOR',
    badgeColor: 'bg-teal-500/20 text-teal-300 border-teal-500/30',
    highlights: [
      '📁 사무실/집/서버실 등 다중 네트워크 프로필 저장',
      '💾 JSON 내보내기 및 가져오기 지원'
    ],
    changes: {
      added: [
        'ProfileManager 컴포넌트 및 로컬스토리지 동기화'
      ]
    }
  },
  {
    version: '2.0.0',
    date: '2026-08-19',
    title: '파이썬 데스크톱 GUI (main.py) 및 UAC 관리자 자동 승격 (MAJOR)',
    type: 'MAJOR',
    badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
    highlights: [
      '🚀 Tkinter 기반 Windows 네이티브 GUI 프로그램 main.py 도입',
      '🛡️ UAC 관리자 권한 자동 승격',
      '📡 통신사 DNS 원클릭 프리셋'
    ],
    changes: {
      added: [
        'main.py 파이썬 애플리케이션',
        '관리자 권한 자동 승격(ctypes ShellExecuteW)',
        'UTF-8 기반 PowerShell 백그라운드 연동'
      ]
    }
  },
  {
    version: '1.0.0',
    date: '2026-08-18',
    title: '최초 릴리즈 (Initial Release)',
    type: 'MAJOR',
    badgeColor: 'bg-slate-500/20 text-slate-300 border-slate-500/30',
    highlights: [
      '🎉 React + TypeScript 기반 웹 네트워크 구성기 최초 출시'
    ],
    changes: {
      added: [
        '기본 IP, 서브넷, 게이트웨이, DNS 설정 폼',
        '배치 및 PowerShell 스크립트 다운로드'
      ]
    }
  }
];

import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'ko' | 'en';

export interface Translations {
  // App & Header
  appTitle: string;
  appTitleEn: string;
  appSubtitle: string;
  byDeveloper: string;
  patchNotesDocs: string;
  nativeDllBtn: string;
  updateBtn: string;
  githubRepoBtn: string;
  cmdGuide: string;
  userGuide: string;
  companySite: string;
  officialBlog: string;
  switchLang: string;
  langLabel: string;

  // Quick Status Bar
  quickStatusBarTitle: string;
  browserIpLabel: string;
  hostnameLabel: string;
  hostnameRequired: string;
  keepCurrentName: string;
  targetAdapterLabel: string;
  ipModeLabel: string;
  dhcpModeDesc: string;
  staticModeDesc: string;
  currentlyDetected: string;

  // ConfiguratorCard - Section 1
  sec1Title: string;
  sec1Subtitle: string;
  sec1ChangeNameToggle: string;
  sec1InputLabel: string;
  sec1InputPlaceholder: string;
  sec1RestartCheckbox: string;
  sec1CopyPsCmd: string;
  sec1Copied: string;
  sec1NameRules: string;
  sec1ApplyNameOnly: string;

  // ConfiguratorCard - Section 2
  sec2Title: string;
  sec2Subtitle: string;
  sec2PresetEthernet: string;
  sec2PresetWifi: string;
  sec2PresetVirtual: string;
  sec2ManualInputLabel: string;
  sec2ManualInputPlaceholder: string;
  sec2Tip: string;

  // ConfiguratorCard - Section 3
  sec3Title: string;
  sec3Subtitle: string;
  sec3DhcpBtn: string;
  sec3StaticBtn: string;
  sec3IpLabel: string;
  sec3SubnetMaskLabel: string;
  sec3CidrLabel: string;
  sec3GatewayLabel: string;
  sec3AutoGwBtn: string;
  sec3SubnetDetailBtn: string;
  sec3SubnetSummaryTitle: string;
  sec3NetworkId: string;
  sec3Broadcast: string;
  sec3UsableRange: string;
  sec3UsableHosts: string;
  sec3HostsUnit: string;
  sec3ApplyNetOnly: string;
  sec3ApplyAll: string;

  // ConfiguratorCard - Section 4
  sec4Title: string;
  sec4Subtitle: string;
  sec4PrimaryDns: string;
  sec4SecondaryDns: string;
  sec4PresetCustom: string;

  // ConfiguratorCard - Action Buttons & Output
  actionApplyNameOnlyBat: string;
  actionApplyNetOnlyBat: string;
  actionApplyAllBat: string;
  actionDownloadPs1: string;
  actionDownloadPy: string;
  actionBuildExe: string;
  actionSaveProfile: string;
  actionPreviewScript: string;

  // Profile Manager
  profileTitle: string;
  profileSubtitle: string;
  profileActiveBadge: string;
  profileApplyBtn: string;
  profileDeleteBtn: string;
  profileSaveCurrent: string;
  profileNewNamePlaceholder: string;
  profileExportBtn: string;
  profileImportBtn: string;
  profileDefaultHome: string;
  profileDefaultOffice: string;
  profileDefaultStatic: string;

  // Subnet Calculator Modal
  subModalTitle: string;
  subModalSubtitle: string;
  subModalIpLabel: string;
  subModalCidrLabel: string;
  subModalNetwork: string;
  subModalBroadcast: string;
  subModalFirstUsable: string;
  subModalLastUsable: string;
  subModalUsableHosts: string;
  subModalBinaryMask: string;
  subModalIpClass: string;
  subModalApplyBtn: string;
  subModalCloseBtn: string;

  // Diagnostics
  diagTitle: string;
  diagSubtitle: string;
  diagTargetLabel: string;
  diagTargetCustom: string;
  diag5Pings: string;
  diag30Pings: string;
  diagInfinitePings: string;
  diagStartBtn: string;
  diagStopBtn: string;
  diagRecordLog: string;
  diagExportLog: string;
  diagStatSent: string;
  diagStatReceived: string;
  diagStatLoss: string;
  diagStatMin: string;
  diagStatAvg: string;
  diagStatMax: string;

  // Guide Modal
  guideTitle: string;
  guideSubtitle: string;
  guideStep1Title: string;
  guideStep1Desc: string;
  guideStep2Title: string;
  guideStep2Desc: string;
  guideStep3Title: string;
  guideStep3Desc: string;
  guideStep4Title: string;
  guideStep4Desc: string;

  // Cmd Helper Modal
  cmdTitle: string;
  cmdSubtitle: string;

  // Footer
  footerVersion: string;
  footerDeveloper: string;
  footerPatchNotes: string;
  footerCompany: string;
  footerBlog: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  ko: {
    appTitle: 'Windows 컴퓨터 이름 & IP 간편 설정기',
    appTitleEn: 'Windows Network & Hostname Configurator',
    appSubtitle: '호스트네임 변경 · 유/무선 고정 IP/DHCP · 통신사 DNS 원클릭 · 스크립트(.bat/.ps1) 자동 생성',
    byDeveloper: 'By',
    patchNotesDocs: '패치노트 & Docs',
    nativeDllBtn: '🚀 Native C DLL',
    updateBtn: '⚡ 업데이트 확인',
    githubRepoBtn: 'GitHub',
    cmdGuide: '명령어 가이드',
    userGuide: '사용 가이드',
    companySite: '(주)청운정보시스템 (cisnet.co.kr)',
    officialBlog: 'AhBiVibe 블로그',
    switchLang: 'English',
    langLabel: '언어 (Language)',

    quickStatusBarTitle: '실시간 네트워크 설정 상태 요약 (Quick Status Bar)',
    browserIpLabel: '현재 접속 브라우저 IP:',
    hostnameLabel: '컴퓨터 호스트네임',
    hostnameRequired: '(이름 입력 필요)',
    keepCurrentName: '현재 이름 유지',
    targetAdapterLabel: '대상 네트워크 어댑터',
    ipModeLabel: 'IP 주소 할당 모드',
    dhcpModeDesc: '⚡ 자동 IP (DHCP 동적 할당)',
    staticModeDesc: '📌 고정:',
    currentlyDetected: '현재 감지된 상태:',

    sec1Title: '1. 컴퓨터 이름(호스트네임) 설정',
    sec1Subtitle: 'Windows PC의 식별 이름을 변경합니다. (NetBIOS/DNS 호스트네임)',
    sec1ChangeNameToggle: '컴퓨터 이름 변경 적용',
    sec1InputLabel: '새 컴퓨터 이름',
    sec1InputPlaceholder: '예: OFFICE-PC-01',
    sec1RestartCheckbox: '설정 적용 후 즉시 시스템 재부팅 (권장: 이름 적용을 위해 재부팅 필요)',
    sec1CopyPsCmd: 'PowerShell 명령 복사',
    sec1Copied: '복사됨!',
    sec1NameRules: '영문 대소문자, 숫자, 하이픈(-) 조합 15자 이내 (특수문자/한글 사용 불가)',
    sec1ApplyNameOnly: '💻 새 이름만 적용 (.bat)',

    sec2Title: '2. 대상 네트워크 어댑터 선택',
    sec2Subtitle: '설정을 적용할 유선/무선 네트워크 카드를 지정합니다.',
    sec2PresetEthernet: '이더넷 (기본 유선)',
    sec2PresetWifi: 'Wi-Fi (무선 랜)',
    sec2PresetVirtual: '가상 / 기타 어댑터',
    sec2ManualInputLabel: '어댑터 직접 입력:',
    sec2ManualInputPlaceholder: '예: 이더넷 2 또는 Ethernet',
    sec2Tip: "Windows '네트워크 연결'에 표시되는 정확한 인터페이스 이름을 입력하세요.",

    sec3Title: '3. IPv4 주소 및 게이트웨이 설정',
    sec3Subtitle: '공유기 자동 할당(DHCP) 또는 고정 IP를 지정합니다.',
    sec3DhcpBtn: '⚡ DHCP (자동 IP 할당)',
    sec3StaticBtn: '📌 STATIC (고정 IP 직접 입력)',
    sec3IpLabel: 'IP 주소 (IPv4)',
    sec3SubnetMaskLabel: '서브넷 마스크',
    sec3CidrLabel: 'CIDR 프리픽스',
    sec3GatewayLabel: '기본 게이트웨이 (Gateway)',
    sec3AutoGwBtn: '💡 추천 GW ({ip}) 자동입력',
    sec3SubnetDetailBtn: '상세 보기 >',
    sec3SubnetSummaryTitle: '🧮 CIDR 서브넷 계산 결과',
    sec3NetworkId: '네트워크 ID',
    sec3Broadcast: '브로드캐스트',
    sec3UsableRange: '가용 IP 범위',
    sec3UsableHosts: '가용 호스트',
    sec3HostsUnit: '개',
    sec3ApplyNetOnly: '🌐 네트워크만 적용 (.bat)',
    sec3ApplyAll: '⚡ 전체 일괄 적용 (.bat)',

    sec4Title: '4. DNS (도메인 네임 서버) 설정',
    sec4Subtitle: '통신사 또는 보안 공용 DNS 프리셋을 원클릭으로 지정합니다.',
    sec4PrimaryDns: '기본 설정 DNS (1차)',
    sec4SecondaryDns: '보조 DNS (2차)',
    sec4PresetCustom: '직접 입력 (Custom)',

    actionApplyNameOnlyBat: '💻 새 이름만 적용 (.bat)',
    actionApplyNetOnlyBat: '🌐 네트워크만 적용 (.bat)',
    actionApplyAllBat: '⚡ 전체 일괄 적용 (.bat)',
    actionDownloadPs1: 'PowerShell 스크립트 (.ps1) 다운로드',
    actionDownloadPy: '파이썬 GUI (.py) 다운로드',
    actionBuildExe: '포터블 EXE 빌더',
    actionSaveProfile: '현재 설정을 프로필로 저장',
    actionPreviewScript: '스크립트 코드 미리보기',

    profileTitle: '네트워크 프로필 관리자',
    profileSubtitle: '자주 사용하는 사무실, 집, 고정 IP 환경을 저장하고 전환하세요.',
    profileActiveBadge: '적용 중',
    profileApplyBtn: '적용하기',
    profileDeleteBtn: '삭제',
    profileSaveCurrent: '새 프로필 저장',
    profileNewNamePlaceholder: '새 프로필 이름 입력...',
    profileExportBtn: '프로필 내보내기 (JSON)',
    profileImportBtn: '프로필 가져오기',
    profileDefaultHome: '재택근무 (DHCP 자동할당)',
    profileDefaultOffice: '사무실 고정 IP (Class C)',
    profileDefaultStatic: '전산실 서버망 (Class B)',

    subModalTitle: 'IPv4 서브넷 계산기 & CIDR 매트릭스',
    subModalSubtitle: '네트워크 ID, 브로드캐스트, 가용 호스트 범위 정밀 계산',
    subModalIpLabel: 'IP 주소',
    subModalCidrLabel: '서브넷 비트수 (CIDR Prefix)',
    subModalNetwork: '네트워크 ID (Network)',
    subModalBroadcast: '브로드캐스트 주소',
    subModalFirstUsable: '첫 번째 가용 IP',
    subModalLastUsable: '마지막 가용 IP',
    subModalUsableHosts: '가용 호스트 수',
    subModalBinaryMask: '이진수 서브넷 마스크 (Binary)',
    subModalIpClass: 'IP 클래스 & 유형',
    subModalApplyBtn: '⚡ 메인 입력창에 자동 완성 적용',
    subModalCloseBtn: '닫기',

    diagTitle: '실시간 네트워크 핑(Ping) 진단 및 DNS 응답 테스트',
    diagSubtitle: '게이트웨이 및 국내외 주요 DNS 서버와의 왕복 지연 시간(RTT)을 측정합니다.',
    diagTargetLabel: '진단 대상 주소',
    diagTargetCustom: '직접 입력...',
    diag5Pings: '5회 빠른 테스트',
    diag30Pings: '30회 정밀 테스트',
    diagInfinitePings: '연속 테스트 (무한)',
    diagStartBtn: '진단 시작',
    diagStopBtn: '진단 중지',
    diagRecordLog: '결과 로그 자동 기록',
    diagExportLog: '진단 로그 다운로드 (.txt)',
    diagStatSent: '전송',
    diagStatReceived: '수신',
    diagStatLoss: '손실',
    diagStatMin: '최소',
    diagStatAvg: '평균',
    diagStatMax: '최대',

    guideTitle: '컴퓨터 이름 및 IP 변경 사용 가이드',
    guideSubtitle: 'Windows 환경에서의 안전한 설정 적용 및 실행 요령',
    guideStep1Title: '설정값 입력 및 프리셋 선택',
    guideStep1Desc: '컴퓨터 이름(호스트네임), IP 할당 모드(DHCP vs 고정 IP), DNS 서버를 지정합니다.',
    guideStep2Title: '배치파일(.bat) 또는 PowerShell(.ps1) 다운로드',
    guideStep2Desc: '원하는 모드(이름만/네트워크만/전체)를 선택하여 원클릭 실행 스크립트를 다운로드합니다.',
    guideStep3Title: '관리자 권한으로 실행',
    guideStep3Desc: '다운로드한 파일을 마우스 우클릭한 후 [관리자 권한으로 실행]을 클릭합니다.',
    guideStep4Title: '단일 포터블 EXE 빌드',
    guideStep4Desc: 'Python이 설치되지 않은 환경을 위해 build_portable_exe.bat로 NetworkConfigTool.exe를 생성할 수 있습니다.',

    cmdTitle: 'Windows 네트워크 & 호스트네임 핵심 명령어 가이드',
    cmdSubtitle: 'CMD(명령 프롬프트) 및 PowerShell 환경에서 자주 사용하는 네트워크 진단 및 설정 명령어',

    footerVersion: '버전:',
    footerDeveloper: '개발자:',
    footerPatchNotes: '패치노트 (/docs)',
    footerCompany: '회사 홈페이지',
    footerBlog: '공식 Google 블로그 (AhBiVibe)'
  },
  en: {
    appTitle: 'Windows Network & Hostname Configurator',
    appTitleEn: 'Windows Network & Hostname Configurator',
    appSubtitle: 'Rename Hostname · Wired/Wi-Fi Static IP/DHCP · ISP DNS Presets · One-Click Script Generator',
    byDeveloper: 'By',
    patchNotesDocs: 'Patch Notes & Docs',
    nativeDllBtn: '🚀 Native C DLL',
    updateBtn: '⚡ Check Updates',
    githubRepoBtn: 'GitHub',
    cmdGuide: 'Command Guide',
    userGuide: 'User Guide',
    companySite: '(주)청운정보시스템 (cisnet.co.kr)',
    officialBlog: 'AhBiVibe Blog',
    switchLang: '한국어',
    langLabel: 'Language',

    quickStatusBarTitle: 'Real-Time Network & Hostname Status (Quick Status Bar)',
    browserIpLabel: 'Current Browser IP:',
    hostnameLabel: 'Computer Hostname',
    hostnameRequired: '(Name required)',
    keepCurrentName: 'Keep Current Name',
    targetAdapterLabel: 'Target Network Adapter',
    ipModeLabel: 'IP Assignment Mode',
    dhcpModeDesc: '⚡ Automatic IP (DHCP Dynamic)',
    staticModeDesc: '📌 Static:',
    currentlyDetected: 'Currently Detected:',

    sec1Title: '1. Computer Hostname Configuration',
    sec1Subtitle: 'Change the identification name of this Windows PC (NetBIOS/DNS Hostname)',
    sec1ChangeNameToggle: 'Apply Computer Name Change',
    sec1InputLabel: 'New Computer Name',
    sec1InputPlaceholder: 'e.g. OFFICE-PC-01',
    sec1RestartCheckbox: 'Restart immediately after applying (Recommended: Reboot required for rename)',
    sec1CopyPsCmd: 'Copy PowerShell Cmd',
    sec1Copied: 'Copied!',
    sec1NameRules: 'Alphanumeric and hyphens (-) up to 15 chars (no special characters or spaces)',
    sec1ApplyNameOnly: '💻 Apply Name Only (.bat)',

    sec2Title: '2. Select Target Network Adapter',
    sec2Subtitle: 'Specify the wired or wireless network interface to configure.',
    sec2PresetEthernet: 'Ethernet (Default Wired)',
    sec2PresetWifi: 'Wi-Fi (Wireless LAN)',
    sec2PresetVirtual: 'Virtual / Other Adapter',
    sec2ManualInputLabel: 'Manual Interface Name:',
    sec2ManualInputPlaceholder: 'e.g. Ethernet or Wi-Fi',
    sec2Tip: 'Enter the exact interface name displayed in Windows Network Connections.',

    sec3Title: '3. IPv4 Address & Gateway Configuration',
    sec3Subtitle: 'Choose automatic DHCP assignment or configure a manual static IP.',
    sec3DhcpBtn: '⚡ DHCP (Automatic IP)',
    sec3StaticBtn: '📌 STATIC (Manual Static IP)',
    sec3IpLabel: 'IP Address (IPv4)',
    sec3SubnetMaskLabel: 'Subnet Mask',
    sec3CidrLabel: 'CIDR Prefix',
    sec3GatewayLabel: 'Default Gateway',
    sec3AutoGwBtn: '💡 Auto-Fill Recommended GW ({ip})',
    sec3SubnetDetailBtn: 'Details >',
    sec3SubnetSummaryTitle: '🧮 CIDR Subnet Calculation Result',
    sec3NetworkId: 'Network ID',
    sec3Broadcast: 'Broadcast',
    sec3UsableRange: 'Usable IP Range',
    sec3UsableHosts: 'Usable Hosts',
    sec3HostsUnit: 'hosts',
    sec3ApplyNetOnly: '🌐 Apply Network Only (.bat)',
    sec3ApplyAll: '⚡ Apply All in One (.bat)',

    sec4Title: '4. DNS (Domain Name Server) Settings',
    sec4Subtitle: 'Select ISP or secure public DNS presets with one click.',
    sec4PrimaryDns: 'Preferred DNS (Primary)',
    sec4SecondaryDns: 'Alternate DNS (Secondary)',
    sec4PresetCustom: 'Manual Input (Custom)',

    actionApplyNameOnlyBat: '💻 Apply Name Only (.bat)',
    actionApplyNetOnlyBat: '🌐 Apply Network Only (.bat)',
    actionApplyAllBat: '⚡ Apply All in One (.bat)',
    actionDownloadPs1: 'Download PowerShell (.ps1)',
    actionDownloadPy: 'Download Python GUI (.py)',
    actionBuildExe: 'Portable EXE Builder',
    actionSaveProfile: 'Save Current as Profile',
    actionPreviewScript: 'Preview Script Code',

    profileTitle: 'Network Profile Manager',
    profileSubtitle: 'Save and switch between home, office, and static IP profiles.',
    profileActiveBadge: 'Active',
    profileApplyBtn: 'Apply',
    profileDeleteBtn: 'Delete',
    profileSaveCurrent: 'Save New Profile',
    profileNewNamePlaceholder: 'Enter new profile name...',
    profileExportBtn: 'Export Profiles (JSON)',
    profileImportBtn: 'Import Profiles',
    profileDefaultHome: 'Home Work (DHCP Auto)',
    profileDefaultOffice: 'Office Static IP (Class C)',
    profileDefaultStatic: 'Server Room Network (Class B)',

    subModalTitle: 'IPv4 Subnet Calculator & CIDR Matrix',
    subModalSubtitle: 'Precise calculation of Network ID, Broadcast, and Usable Host Range',
    subModalIpLabel: 'IP Address',
    subModalCidrLabel: 'Subnet Bits (CIDR Prefix)',
    subModalNetwork: 'Network ID (Network)',
    subModalBroadcast: 'Broadcast Address',
    subModalFirstUsable: 'First Usable IP',
    subModalLastUsable: 'Last Usable IP',
    subModalUsableHosts: 'Usable Hosts Count',
    subModalBinaryMask: 'Binary Subnet Mask',
    subModalIpClass: 'IP Class & Scope',
    subModalApplyBtn: '⚡ Apply to Main Configurator',
    subModalCloseBtn: 'Close',

    diagTitle: 'Real-Time Ping Diagnostics & DNS Latency Test',
    diagSubtitle: 'Measure round-trip time (RTT) to gateway and major public DNS servers.',
    diagTargetLabel: 'Target Address',
    diagTargetCustom: 'Custom Address...',
    diag5Pings: '5 Quick Pings',
    diag30Pings: '30 Extended Pings',
    diagInfinitePings: 'Continuous (Infinite)',
    diagStartBtn: 'Start Ping',
    diagStopBtn: 'Stop Ping',
    diagRecordLog: 'Auto-Record Log',
    diagExportLog: 'Export Diagnostic Log (.txt)',
    diagStatSent: 'Sent',
    diagStatReceived: 'Received',
    diagStatLoss: 'Loss',
    diagStatMin: 'Min',
    diagStatAvg: 'Avg',
    diagStatMax: 'Max',

    guideTitle: 'Computer Name & Network Configuration Guide',
    guideSubtitle: 'Safe deployment and execution guide for Windows environments',
    guideStep1Title: 'Input Values and Select Presets',
    guideStep1Desc: 'Enter hostname, choose IP mode (DHCP vs Static IP), and set DNS servers.',
    guideStep2Title: 'Download Batch (.bat) or PowerShell (.ps1)',
    guideStep2Desc: 'Select desired mode (Name only, Network only, All-in-one) and download.',
    guideStep3Title: 'Run as Administrator',
    guideStep3Desc: 'Right-click the downloaded script and click [Run as administrator].',
    guideStep4Title: 'Build Standalone Portable EXE',
    guideStep4Desc: 'Generate NetworkConfigTool.exe using build_portable_exe.bat for Python-free machines.',

    cmdTitle: 'Windows Network & Hostname Command Reference',
    cmdSubtitle: 'Frequently used network diagnostics and configuration commands for CMD and PowerShell',

    footerVersion: 'Version:',
    footerDeveloper: 'Developer:',
    footerPatchNotes: 'Patch Notes (/docs)',
    footerCompany: 'Company Website',
    footerBlog: 'Official Google Blog (AhBiVibe)'
  }
};

const STORAGE_KEY_LANG = 'net_config_language';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LANG);
      if (saved === 'ko' || saved === 'en') return saved;
      const navLang = navigator.language.toLowerCase();
      if (navLang.startsWith('en')) return 'en';
    } catch {
      // fallback
    }
    return 'ko';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEY_LANG, lang);
    } catch {}
  };

  const toggleLanguage = () => {
    setLanguage(language === 'ko' ? 'en' : 'ko');
  };

  const value: LanguageContextType = {
    language,
    setLanguage,
    toggleLanguage,
    t: TRANSLATIONS[language]
  };

  return React.createElement(LanguageContext.Provider, { value }, children);
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

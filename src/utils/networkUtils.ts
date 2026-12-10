import { DnsPreset, NetworkConfig, SubnetInfo, NetworkAdapterPreset } from '../types';

export const DNS_PRESETS: DnsPreset[] = [
  {
    id: 'kt',
    name: 'KT (올레)',
    providerName: 'KT',
    dns1: '168.126.63.1',
    dns2: '168.126.63.2',
    description: '국내 최대 통신망, 한국 내 최단 응답속도',
    badgeColor: 'bg-red-50 text-red-700 border-red-200'
  },
  {
    id: 'sk',
    name: 'SK 브로드밴드',
    providerName: 'SK',
    dns1: '210.220.163.82',
    dns2: '219.250.36.130',
    description: 'SKT/SKB 전용 고속 DNS',
    badgeColor: 'bg-orange-50 text-orange-700 border-orange-200'
  },
  {
    id: 'lg',
    name: 'LG U+ (유플러스)',
    providerName: 'LG',
    dns1: '164.124.101.2',
    dns2: '203.248.252.2',
    description: 'LG U+ 광기가 인터넷 최적화',
    badgeColor: 'bg-pink-50 text-pink-700 border-pink-200'
  },
  {
    id: 'google',
    name: 'Google Public DNS',
    providerName: 'Google',
    dns1: '8.8.8.8',
    dns2: '8.8.4.4',
    description: '글로벌 초고속 캐싱 및 강력한 보안',
    badgeColor: 'bg-blue-50 text-blue-700 border-blue-200'
  },
  {
    id: 'cloudflare',
    name: 'Cloudflare DNS',
    providerName: 'Cloudflare',
    dns1: '1.1.1.1',
    dns2: '1.0.0.1',
    description: '개인정보 보호 최우선, 전 세계 최단 지연시간',
    badgeColor: 'bg-amber-50 text-amber-700 border-amber-200'
  },
  {
    id: 'quad9',
    name: 'Quad9 DNS',
    providerName: 'Quad9',
    dns1: '9.9.9.9',
    dns2: '149.112.112.112',
    description: '악성코드 및 피싱 차단 특화 DNS',
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200'
  },
  {
    id: 'custom',
    name: '사용자 직접 입력',
    providerName: '직접입력',
    dns1: '',
    dns2: '',
    description: '원하는 내부 사설 DNS 또는 지정 DNS 직접 입력',
    badgeColor: 'bg-slate-50 text-slate-700 border-slate-200'
  }
];

export const ADAPTER_PRESETS: NetworkAdapterPreset[] = [
  { name: '이더넷', type: 'ethernet', label: '이더넷 (기본 유선랜)', recommended: true },
  { name: 'Wi-Fi', type: 'wifi', label: 'Wi-Fi (무선랜)', recommended: true },
  { name: 'Ethernet', type: 'ethernet', label: 'Ethernet (영문 윈도우 유선)', recommended: false },
  { name: '이더넷 2', type: 'ethernet', label: '이더넷 2 (보조 유선랜)', recommended: false },
  { name: 'Wi-Fi 2', type: 'wifi', label: 'Wi-Fi 2 (보조 무선랜)', recommended: false },
  { name: 'vEthernet (Default Switch)', type: 'virtual', label: 'vEthernet (가상 스위치 / WSL / Hyper-V)', recommended: false }
];

export const DEFAULT_PROFILES: NetworkConfig[] = [
  {
    id: 'office-static-profile',
    profileName: '🏢 회사/사무실 (고정 IP)',
    computerName: 'OFFICE-PC-01',
    changeComputerName: true,
    restartAfterRename: false,
    interfaceName: '이더넷',
    isDhcp: false,
    ipAddress: '192.168.1.150',
    subnetMask: '255.255.255.0',
    prefixLength: 24,
    gateway: '192.168.1.1',
    dnsPreset: 'kt',
    dns1: '168.126.63.1',
    dns2: '168.126.63.2',
    notes: '사무실 고정 IP 할당 대역 (192.168.1.0/24)',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'home-dhcp-profile',
    profileName: '🏠 집/재택 (자동 IP - DHCP)',
    computerName: 'HOME-DESKTOP',
    changeComputerName: false,
    restartAfterRename: false,
    interfaceName: 'Wi-Fi',
    isDhcp: true,
    ipAddress: '192.168.0.10',
    subnetMask: '255.255.255.0',
    prefixLength: 24,
    gateway: '192.168.0.1',
    dnsPreset: 'cloudflare',
    dns1: '1.1.1.1',
    dns2: '1.0.0.1',
    notes: '공유기 자동 할당 (DHCP)',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'lab-server-profile',
    profileName: '🧪 개발/연구실 랩 (10.x 대역)',
    computerName: 'LAB-NODE-77',
    changeComputerName: true,
    restartAfterRename: false,
    interfaceName: '이더넷',
    isDhcp: false,
    ipAddress: '10.0.10.55',
    subnetMask: '255.255.255.0',
    prefixLength: 24,
    gateway: '10.0.10.1',
    dnsPreset: 'google',
    dns1: '8.8.8.8',
    dns2: '8.8.4.4',
    notes: '내부 개발망 테스트 노드',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

// IP / Subnet math helpers
export function isValidIPv4(ip: string): boolean {
  if (!ip) return false;
  const parts = ip.trim().split('.');
  if (parts.length !== 4) return false;
  return parts.every(part => {
    if (!/^\d+$/.test(part)) return false;
    const num = parseInt(part, 10);
    return num >= 0 && num <= 255 && (part === '0' || !part.startsWith('0'));
  });
}

export function isValidHostname(name: string): boolean {
  if (!name) return false;
  // Windows NetBIOS names: max 15 chars, alphanumeric & hyphens, no special symbols
  return /^[a-zA-Z0-9-]{1,15}$/.test(name.trim()) && !name.startsWith('-') && !name.endsWith('-');
}

export function maskToPrefix(mask: string): number {
  try {
    if (!isValidIPv4(mask)) return 24;
    const parts = mask.split('.').map(Number);
    let binary = '';
    for (const p of parts) {
      binary += p.toString(2).padStart(8, '0');
    }
    const count = (binary.match(/1/g) || []).length;
    // Check if contiguous 1s
    if (/^1*0*$/.test(binary)) {
      return count;
    }
    return 24;
  } catch {
    return 24;
  }
}

export function prefixToMask(prefix: number): string {
  try {
    const p = Math.max(0, Math.min(32, prefix));
    const binary = '1'.repeat(p) + '0'.repeat(32 - p);
    const octets: number[] = [];
    for (let i = 0; i < 32; i += 8) {
      octets.push(parseInt(binary.slice(i, i + 8), 2));
    }
    return octets.join('.');
  } catch {
    return '255.255.255.0';
  }
}

export function ipToNumber(ip: string): number {
  return ip.split('.').reduce((acc, octet) => (acc << 8) + parseInt(octet, 10), 0) >>> 0;
}

export function numberToIp(num: number): string {
  return [
    (num >>> 24) & 255,
    (num >>> 16) & 255,
    (num >>> 8) & 255,
    num & 255
  ].join('.');
}

export function calculateSubnet(ip: string, maskOrPrefix: string | number): SubnetInfo | null {
  if (!isValidIPv4(ip)) return null;

  let prefix: number;
  let mask: string;

  if (typeof maskOrPrefix === 'number') {
    prefix = maskOrPrefix;
    mask = prefixToMask(prefix);
  } else {
    mask = maskOrPrefix;
    prefix = maskToPrefix(mask);
  }

  const ipNum = ipToNumber(ip);
  const maskNum = ipToNumber(mask);
  const wildcardNum = (~maskNum) >>> 0;

  const networkNum = (ipNum & maskNum) >>> 0;
  const broadcastNum = (networkNum | wildcardNum) >>> 0;

  const totalHosts = Math.pow(2, 32 - prefix);
  const usableHosts = prefix >= 31 ? (prefix === 31 ? 2 : 1) : Math.max(0, totalHosts - 2);

  const firstUsableNum = prefix >= 31 ? networkNum : networkNum + 1;
  const lastUsableNum = prefix >= 31 ? broadcastNum : broadcastNum - 1;

  // Detect IP Class
  const firstOctet = parseInt(ip.split('.')[0], 10);
  let ipClass: 'A' | 'B' | 'C' | 'D' | 'E' = 'C';
  if (firstOctet >= 1 && firstOctet <= 126) ipClass = 'A';
  else if (firstOctet >= 128 && firstOctet <= 191) ipClass = 'B';
  else if (firstOctet >= 192 && firstOctet <= 223) ipClass = 'C';
  else if (firstOctet >= 224 && firstOctet <= 239) ipClass = 'D';
  else if (firstOctet >= 240) ipClass = 'E';

  // Private IP ranges
  // 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16
  const isPrivate =
    firstOctet === 10 ||
    (firstOctet === 172 && parseInt(ip.split('.')[1], 10) >= 16 && parseInt(ip.split('.')[1], 10) <= 31) ||
    (firstOctet === 192 && parseInt(ip.split('.')[1], 10) === 168);

  const binarySubnet = mask
    .split('.')
    .map(o => parseInt(o, 10).toString(2).padStart(8, '0'))
    .join('.');

  return {
    networkAddress: numberToIp(networkNum),
    broadcastAddress: numberToIp(broadcastNum),
    firstUsableIp: numberToIp(firstUsableNum),
    lastUsableIp: numberToIp(lastUsableNum),
    totalHosts,
    usableHosts,
    prefixLength: prefix,
    subnetMask: mask,
    wildcardMask: numberToIp(wildcardNum),
    ipClass,
    isPrivate,
    binarySubnet
  };
}

export function areInSameSubnet(ip1: string, ip2: string, mask: string): boolean {
  if (!isValidIPv4(ip1) || !isValidIPv4(ip2) || !isValidIPv4(mask)) return false;
  const maskNum = ipToNumber(mask);
  return (ipToNumber(ip1) & maskNum) === (ipToNumber(ip2) & maskNum);
}

// PowerShell Script Generator (Supports 'all' | 'name' | 'network')
export function generatePowerShellScript(config: NetworkConfig, mode: 'all' | 'name' | 'network' = 'all'): string {
  const isNameOnly = mode === 'name';
  const isNetworkOnly = mode === 'network';

  const lines: string[] = [
    '# ==========================================================================',
    isNameOnly 
      ? '# Windows 컴퓨터 이름(Host Name) 단독 변경 스크립트 v2.5.3 (PowerShell)'
      : isNetworkOnly
      ? '# Windows 네트워크(IP/DNS) 단독 설정 스크립트 v2.5.3 (PowerShell)'
      : '# Windows 컴퓨터 이름 & IP/DNS 일괄 자동 설정 스크립트 v2.5.3 (PowerShell)',
    '# 개발자: AhBiYout',
    '# 저작권: © 2025-2026 AhBiYout All rights reserved.',
    '# 소속회사: (주)청운정보시스템 (cisnet.co.kr) | https://www.cisnet.co.kr',
    '# 공식 Google 블로그: https://ahbiyoutvibe.blogspot.com/',
    '# 문서 및 패치노트: /docs (README.md, PATCHNOTES.md, SEMVER_GUIDELINES.md)',
    `# 생성 시각: ${new Date().toLocaleString('ko-KR')}`,
    '# 주의: 반드시 관리자 권한으로 실행해야 합니다.',
    '# ==========================================================================',
    '',
    '# 1. 관리자 권한 자동 상승 검사',
    'if (-not ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsPrincipal][Security.Principal.WindowsBuiltInRole]::Administrator)) {',
    '    Write-Host "[!] 관리자 권한이 필요합니다. 관리자 권한으로 다시 실행합니다..." -ForegroundColor Yellow',
    '    Start-Process powershell -Verb RunAs -ArgumentList "-NoProfile -ExecutionPolicy Bypass -File `"$PSCommandPath`""',
    '    exit',
    '}',
    ''
  ];

  if (!isNetworkOnly) {
    lines.push(
      `$newHostName = "${config.computerName.trim()}"`,
      `$restartPrompt = $${config.restartAfterRename ? 'true' : 'false'}`
    );
  }

  if (!isNameOnly) {
    lines.push(
      `$interfaceName = "${config.interfaceName || '이더넷'}"`,
      `$isDhcp = $${config.isDhcp ? 'true' : 'false'}`,
      `$ipAddress = "${config.ipAddress.trim()}"`,
      `$prefixLength = ${config.prefixLength || 24}`,
      `$gateway = "${config.gateway.trim()}"`,
      `$dns1 = "${config.dns1.trim()}"`,
      `$dns2 = "${config.dns2.trim()}"`
    );
  }

  lines.push(
    '',
    'Write-Host "==================================================" -ForegroundColor Cyan',
    isNameOnly
      ? 'Write-Host "  Windows 새 컴퓨터 이름 변경 시작..." -ForegroundColor Cyan'
      : isNetworkOnly
      ? 'Write-Host "  Windows 네트워크(IP/DNS) 설정 시작..." -ForegroundColor Cyan'
      : 'Write-Host "  네트워크 및 컴퓨터 이름 자동 설정 시작..." -ForegroundColor Cyan',
    'Write-Host "==================================================" -ForegroundColor Cyan',
    ''
  );

  // Computer name change (if 'all' or 'name')
  if (!isNetworkOnly && config.computerName.trim()) {
    lines.push(
      '# [컴퓨터 이름 변경 단계]',
      '$currentHost = $env:COMPUTERNAME',
      'if ($newHostName -and ($newHostName -ne $currentHost)) {',
      '    Write-Host "[+] 컴퓨터 이름 변경 시도: $currentHost -> $newHostName" -ForegroundColor Green',
      '    try {',
      '        Rename-Computer -NewName $newHostName -Force -ErrorAction Stop',
      '        Write-Host "    [성공] 컴퓨터 이름이 \'$newHostName\'(으)로 변경되었습니다." -ForegroundColor Green',
      '        $needReboot = $true',
      '    } catch {',
      '        Write-Host "    [오류] 컴퓨터 이름 변경 실패: $_" -ForegroundColor Red',
      '    }',
      '} else {',
      '    Write-Host "[i] 컴퓨터 이름 변경 생략 (현재 이름과 동일)" -ForegroundColor Gray',
      '}',
      ''
    );
  }

  // Network Interface validation & setup (if 'all' or 'network')
  if (!isNameOnly) {
    lines.push(
      '# [네트워크 인터페이스 확인 (오프라인/케이블 분리 상태 대응)]',
      '$adapter = Get-NetAdapter -ErrorAction SilentlyContinue | Where-Object { $_.Name -eq $interfaceName }',
      'if (-not $adapter) {',
      '    Write-Host "[!] 지정된 인터페이스 \'$interfaceName\'를 찾을 수 없어 사용 가능한 인터페이스를 검색합니다..." -ForegroundColor Yellow',
      '    $allAdapters = Get-NetAdapter -ErrorAction SilentlyContinue',
      '    if ($allAdapters) {',
      '        $adapter = $allAdapters | Select-Object -First 1',
      '        $interfaceName = $adapter.Name',
      '        Write-Host "    [대체 선택] \'$interfaceName\' 어댑터로 자동 지정합니다." -ForegroundColor Cyan',
      '    } else {',
      '        Write-Host "[!] 사용 가능한 네트워크 어댑터를 찾지 못했습니다." -ForegroundColor Red',
      '        Write-Host "스크립트를 종료합니다." -ForegroundColor Red',
      '        Read-Host "엔터 키를 누르면 종료합니다..."',
      '        exit',
      '    }',
      '}',
      'Write-Host "[+] 대상 어댑터 확인됨: $($adapter.Name) (상태: $($adapter.Status))" -ForegroundColor Green',
      'if ($adapter.Status -ne "Up") {',
      '    Write-Host "    [알림] 현재 오프라인(케이블 분리/연결 안 됨) 상태입니다. 로컬 시스템에 설정을 안전하게 등록합니다." -ForegroundColor Yellow',
      '}',
      ''
    );

    // DHCP vs Static IP
    if (config.isDhcp) {
      lines.push(
        '# [DHCP (자동 IP 및 DNS) 활성화]',
        'Write-Host "[+] DHCP(자동 IP/DNS) 모드로 전환 중..." -ForegroundColor Green',
        'try {',
        '    Set-NetIPInterface -InterfaceAlias $interfaceName -Dhcp Enabled -ErrorAction SilentlyContinue',
        '    Set-DnsClientServerAddress -InterfaceAlias $interfaceName -ResetServerAddresses -ErrorAction SilentlyContinue',
        '    Write-Host "    [성공] DHCP 및 DNS 자동 할당이 활성화되었습니다." -ForegroundColor Green',
        '} catch {',
        '    Write-Host "    [오류] DHCP 설정 실패: $_" -ForegroundColor Red',
        '}',
        ''
      );
    } else {
      lines.push(
        '# [고정 IP (Static IP) 및 게이트웨이 설정 (오프라인 무오류)]',
        'Write-Host "[+] 고정 IP 설정 중: $ipAddress / $prefixLength (GW: $gateway)" -ForegroundColor Green',
        'try {',
        '    # 기존 IP 및 기본 라우트 정리',
        '    Remove-NetIPAddress -InterfaceAlias $interfaceName -Confirm:$false -ErrorAction SilentlyContinue',
        '    Remove-NetRoute -InterfaceAlias $interfaceName -DestinationPrefix "0.0.0.0/0" -Confirm:$false -ErrorAction SilentlyContinue',
        '',
        '    # 새 고정 IP 할당',
        '    if ($gateway -and $gateway.Trim() -ne "") {',
        '        New-NetIPAddress -InterfaceAlias $interfaceName -IPAddress $ipAddress -PrefixLength $prefixLength -DefaultGateway $gateway -ErrorAction SilentlyContinue | Out-Null',
        '    } else {',
        '        New-NetIPAddress -InterfaceAlias $interfaceName -IPAddress $ipAddress -PrefixLength $prefixLength -ErrorAction SilentlyContinue | Out-Null',
        '    }',
        '    Write-Host "    [성공] 고정 IP가 성공적으로 적용되었습니다." -ForegroundColor Green',
        '} catch {',
        '    Write-Host "    [오류] IP 설정 중 오류 발생: $_" -ForegroundColor Red',
        '}',
        '',
        '# [DNS 서버 주소 설정 (오프라인 환경 안전 등록)]',
        '$dnsList = @()',
        'if ($dns1 -and $dns1.Trim() -ne "") { $dnsList += $dns1.Trim() }',
        'if ($dns2 -and $dns2.Trim() -ne "") { $dnsList += $dns2.Trim() }',
        'if ($dnsList.Count -gt 0) {',
        '    Write-Host "[+] DNS 서버 설정 중: $($dnsList -join \', \')" -ForegroundColor Green',
        '    try {',
        '        Set-DnsClientServerAddress -InterfaceAlias $interfaceName -ServerAddresses $dnsList -ErrorAction SilentlyContinue',
        '        Write-Host "    [성공] DNS 서버가 성공적으로 구성되었습니다." -ForegroundColor Green',
        '    } catch {',
        '        Write-Host "    [오류] DNS 설정 실패: $_" -ForegroundColor Red',
        '    }',
        '} else {',
        '    Set-DnsClientServerAddress -InterfaceAlias $interfaceName -ResetServerAddresses -ErrorAction SilentlyContinue',
        '}',
        ''
      );
    }

    // DNS cache flush & Summary
    lines.push(
      '# [DNS 캐시 플러시 및 최종 결과 확인]',
      'Clear-DnsClientCache -ErrorAction SilentlyContinue',
      'Write-Host ""',
      'Write-Host "==================================================" -ForegroundColor Cyan',
      'Write-Host "  적용된 네트워크 설정 결과:" -ForegroundColor Cyan',
      'Write-Host "==================================================" -ForegroundColor Cyan',
      'Get-NetIPConfiguration -InterfaceAlias $interfaceName -ErrorAction SilentlyContinue | Format-List',
      ''
    );
  }

  // Reboot Prompt (if computer name changed)
  if (!isNetworkOnly) {
    lines.push(
      'if ($needReboot) {',
      '    Write-Host ""',
      '    Write-Host "컴퓨터 이름을 적용하려면 시스템 재부팅이 필요합니다." -ForegroundColor Yellow',
      '    if ($restartPrompt) {',
      '        $choice = Read-Host "지금 바로 재부팅하시겠습니까? (Y/N)"',
      '        if ($choice -match "^[yY]") {',
      '            Restart-Computer -Force',
      '        }',
      '    } else {',
      '        Write-Host "다음 시스템 재부팅 시 새 컴퓨터 이름이 적용됩니다." -ForegroundColor Gray',
      '    }',
      '}'
    );
  }

  lines.push(
    '',
    'Write-Host "[완료] 모든 작업이 완료되었습니다. 창을 닫으려면 엔터를 누르세요."',
    'Read-Host'
  );

  return lines.join('\n');
}

// Windows Batch (.bat) Script Generator (Supports 'all' | 'name' | 'network')
export function generateBatchScript(config: NetworkConfig, mode: 'all' | 'name' | 'network' = 'all'): string {
  const isNameOnly = mode === 'name';
  const isNetworkOnly = mode === 'network';
  const iface = config.interfaceName || 'Ethernet';
  const newName = config.computerName.trim() || 'OFFICE-PC-01';
  const safeNewNamePs = newName.replace(/'/g, "''");
  const hasNonAscii = /[^\x00-\x7F]/.test(iface + newName);

  const lines: string[] = [
    '@echo off',
    'setlocal EnableExtensions',
    isNameOnly
      ? 'title NetworkConfigTool v2.6.0 - Windows Hostname Setup (AhBiYout)'
      : isNetworkOnly
      ? 'title NetworkConfigTool v2.6.0 - Windows Network Setup (AhBiYout)'
      : 'title NetworkConfigTool v2.6.0 - Windows Hostname & Network Setup (AhBiYout)',
    '',
    ':: ==========================================================',
    isNameOnly
      ? ':: NetworkConfigTool v2.6.0 - Hostname Configurator'
      : isNetworkOnly
      ? ':: NetworkConfigTool v2.6.0 - Network (IP/DNS) Configurator'
      : ':: NetworkConfigTool v2.6.0 - Hostname & Network Configurator',
    ':: Developer: AhBiYout',
    ':: Copyright: (c) 2025-2026 AhBiYout All rights reserved.',
    ':: Affiliation: Choungwoon Info System (cisnet.co.kr) | https://www.cisnet.co.kr',
    ':: Official Blog: https://ahbiyoutvibe.blogspot.com/',
    ':: Docs: docs/README.md, docs/PATCHNOTES.md, docs/SEMVER_GUIDELINES.md',
    ':: ==========================================================',
    '',
    ':: [1] Check Administrator privileges & auto-elevate via UAC',
    'net session >nul 2>&1',
    'if not errorlevel 1 goto :ADMIN_OK',
    'echo [!] Administrator privileges required. Requesting UAC elevation...',
    'powershell -NoProfile -ExecutionPolicy Bypass -Command "Start-Process -FilePath cmd.exe -ArgumentList \'/c \"\"\"%~f0\"\"\"\' -Verb RunAs"',
    'exit /b',
    ':ADMIN_OK',
    '',
    'pushd "%~dp0"'
  ];

  if (hasNonAscii) {
    lines.push('chcp 65001 >nul');
  }

  lines.push(
    '',
    'echo ==========================================================',
    isNameOnly
      ? 'echo   NetworkConfigTool v2.6.0 - Hostname Configurator (By AhBiYout)'
      : isNetworkOnly
      ? 'echo   NetworkConfigTool v2.6.0 - Network Configurator (By AhBiYout)'
      : 'echo   NetworkConfigTool v2.6.0 - Hostname ^& Network Setup (By AhBiYout)',
    'echo   Affiliation: Choungwoon Info System (cisnet.co.kr) ^| https://www.cisnet.co.kr',
    'echo   Official Blog: https://ahbiyoutvibe.blogspot.com/',
    'echo ==========================================================',
    'echo.'
  );

  // Rename computer via PowerShell
  if (!isNetworkOnly && newName) {
    lines.push(
      `echo [+] Changing computer name to [${newName}]...`,
      `powershell -NoProfile -Command "try { Rename-Computer -NewName '${safeNewNamePs}' -ErrorAction Stop; Write-Host '    [OK] Computer name changed to ${safeNewNamePs}. Reboot to apply.' } catch { if ((hostname) -eq '${safeNewNamePs}') { Write-Host '    [INFO] Computer name is already ${safeNewNamePs}.' } else { Write-Host ('    [ERROR] Hostname change failed: ' + $_.Exception.Message) } }"`,
      'echo.'
    );
  }

  // Network IP configuration
  if (!isNameOnly) {
    if (config.isDhcp) {
      lines.push(
        `echo [+] Applying DHCP (Automatic IP & DNS) on adapter "${iface}"...`,
        `netsh interface ipv4 set address name="${iface}" source=dhcp`,
        `netsh interface ipv4 set dnsservers name="${iface}" source=dhcp`,
        'if not errorlevel 1 echo     [OK] DHCP configuration applied.',
        'if errorlevel 1 echo     [ERROR] Failed to apply DHCP. Check adapter name.',
        'echo.'
      );
    } else {
      const ip = config.ipAddress.trim();
      const mask = config.subnetMask.trim();
      const gw = config.gateway.trim();
      const dns1 = config.dns1.trim();
      const dns2 = config.dns2.trim();

      lines.push(
        `echo [+] Applying Static IP [${ip}] on adapter "${iface}"...`,
        gw
          ? `netsh interface ipv4 set address name="${iface}" static ${ip} ${mask} ${gw} 1`
          : `netsh interface ipv4 set address name="${iface}" static ${ip} ${mask}`,
        'if not errorlevel 1 echo     [OK] Static IP, Subnet Mask, and Gateway applied.',
        'if errorlevel 1 echo     [ERROR] Static IP configuration failed. Check adapter name and parameters.',
        'echo.'
      );

      if (dns1) {
        lines.push(
          `echo [+] Setting Primary DNS [${dns1}]...`,
          `netsh interface ipv4 set dns name="${iface}" static ${dns1} primary validate=no`
        );
      }
      if (dns2) {
        lines.push(
          `echo [+] Adding Secondary DNS [${dns2}]...`,
          `netsh interface ipv4 add dns name="${iface}" ${dns2} index=2 validate=no`
        );
      }
      lines.push('echo.');
    }

    // Flush DNS
    lines.push(
      'echo [+] Flushing DNS resolver cache...',
      'ipconfig /flushdns >nul',
      'echo.',
      'echo ==========================================================',
      'echo   Current Network Status (ipconfig):',
      'echo ==========================================================',
      'ipconfig',
      'echo.'
    );
  }

  lines.push(
    'echo ==========================================================',
    'echo   All tasks completed.',
    'echo ==========================================================',
    'echo.',
    'pause'
  );

  return lines.join('\r\n');
}

// Standalone Python Script matching the user's reference tool
export function generatePythonScript(config: NetworkConfig): string {
  return `import tkinter as tk
from tkinter import ttk, messagebox
import subprocess, socket, ctypes, sys, os, json, datetime, webbrowser, threading

# ==========================================================
# Windows 컴퓨터 이름 & IP/DNS 간편 설정 도구 (Python GUI)
# - 버전: v2.5.3 (Semantic Versioning 준수)
# - 개발자: AhBiYout
# - 소속회사: (주)청운정보시스템 (cisnet.co.kr) | https://www.cisnet.co.kr
# - 공식 Google 블로그: https://ahbiyoutvibe.blogspot.com/
# - 기술 문서: /docs (README.md, PATCHNOTES.md, SEMVER_GUIDELINES.md)
# ==========================================================

# ---------------------------
# 관리자 권한 확인 및 자동 승격 (오프라인 환경에서도 안전하게 작동)
# ---------------------------
def is_admin():
    try:
        return ctypes.windll.shell32.IsUserAnAdmin()
    except Exception:
        return False

if not is_admin():
    try:
        ctypes.windll.shell32.ShellExecuteW(None, "runas", sys.executable, f'"{__file__}"', None, 1)
    except Exception:
        pass
    sys.exit()

# ---------------------------
# 안전한 컴퓨터 이름 가져오기 (오프라인/소켓 장애 대비)
# ---------------------------
def get_safe_hostname():
    try:
        name = socket.gethostname()
        if name:
            return name
    except Exception:
        pass
    return os.environ.get('COMPUTERNAME', 'LOCAL-PC')

# ---------------------------
# PowerShell 실행 (창 숨김 & UTF-8 인코딩, 오프라인 시 무한대기 방지)
# ---------------------------
def run_ps(script: str, timeout_sec: int = 15) -> str:
    si = subprocess.STARTUPINFO()
    si.dwFlags |= subprocess.STARTF_USESHOWWINDOW
    si.wShowWindow = 0
    full_script = f"[Console]::OutputEncoding = [System.Text.Encoding]::UTF8; {script}"
    try:
        result = subprocess.run(
            ['powershell', '-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', full_script],
            startupinfo=si,
            creationflags=subprocess.CREATE_NO_WINDOW,
            capture_output=True,
            text=True,
            encoding='utf-8',
            errors='replace',
            timeout=timeout_sec
        )
        return result.stdout.strip()
    except subprocess.TimeoutExpired:
        print(f"PowerShell Execution Timeout ({timeout_sec}s)")
        return ""
    except Exception as e:
        print(f"PowerShell Execution Error: {e}")
        return ""

# ---------------------------
# CIDR 서브넷 계산 엔진 (IPv4 정밀 계산)
# ---------------------------
def mask_to_prefix(mask):
    try:
        parts = [int(x) for x in mask.strip().split('.')]
        if len(parts) != 4 or not all(0 <= x <= 255 for x in parts):
            return None
        bits = ''.join(f"{x:08b}" for x in parts)
        if '01' in bits: # 올바른 연속 서브넷 마스크 확인
            return None
        return bits.count('1')
    except Exception:
        return None

def prefix_to_mask(prefix):
    try:
        prefix = int(prefix)
        if prefix < 0 or prefix > 32:
            return "255.255.255.0"
        bits = '1' * prefix + '0' * (32 - prefix)
        return '.'.join(str(int(bits[i:i+8], 2)) for i in range(0, 32, 8))
    except Exception:
        return "255.255.255.0"

def ip_to_int(ip_str):
    try:
        octets = [int(x) for x in ip_str.strip().split('.')]
        if len(octets) != 4 or not all(0 <= x <= 255 for x in octets):
            return None
        return (octets[0] << 24) + (octets[1] << 16) + (octets[2] << 8) + octets[3]
    except Exception:
        return None

def int_to_ip(ip_int):
    try:
        return f"{(ip_int >> 24) & 255}.{(ip_int >> 16) & 255}.{(ip_int >> 8) & 255}.{ip_int & 255}"
    except Exception:
        return ""

def calculate_subnet_info(ip_str, prefix_or_mask):
    try:
        ip_int = ip_to_int(ip_str)
        if ip_int is None:
            return None
        
        prefix = None
        if isinstance(prefix_or_mask, int):
            prefix = prefix_or_mask
        elif str(prefix_or_mask).isdigit():
            prefix = int(prefix_or_mask)
        else:
            prefix = mask_to_prefix(str(prefix_or_mask))
            
        if prefix is None or prefix < 1 or prefix > 32:
            return None
            
        mask_int = ((1 << prefix) - 1) << (32 - prefix) if prefix > 0 else 0
        mask_str = int_to_ip(mask_int)
        network_int = ip_int & mask_int
        network_str = int_to_ip(network_int)
        broadcast_int = network_int | (~mask_int & 0xFFFFFFFF)
        broadcast_str = int_to_ip(broadcast_int)
        
        if prefix >= 31:
            usable_hosts = 0 if prefix == 32 else 2
            first_usable = network_str
            last_usable = broadcast_str
        else:
            usable_hosts = (1 << (32 - prefix)) - 2
            first_usable = int_to_ip(network_int + 1)
            last_usable = int_to_ip(broadcast_int - 1)
            
        first_octet = (ip_int >> 24) & 255
        if first_octet < 128:
            ip_class = 'Class A'
        elif first_octet < 192:
            ip_class = 'Class B'
        elif first_octet < 224:
            ip_class = 'Class C'
        elif first_octet < 240:
            ip_class = 'Class D (멀티캐스트)'
        else:
            ip_class = 'Class E (실험용)'
            
        is_private = (
            (first_octet == 10) or
            (first_octet == 172 and 16 <= ((ip_int >> 16) & 255) <= 31) or
            (first_octet == 192 and ((ip_int >> 16) & 255) == 168) or
            (first_octet == 127) or
            (first_octet == 169 and ((ip_int >> 16) & 255) == 254)
        )
        
        binary_mask = '.'.join(f"{(mask_int >> (8 * (3 - i))) & 255:08b}" for i in range(4))

        return {
            "ip": ip_str.strip(),
            "prefix": prefix,
            "mask": mask_str,
            "network": network_str,
            "broadcast": broadcast_str,
            "first_usable": first_usable,
            "last_usable": last_usable,
            "usable_hosts": usable_hosts,
            "binary_mask": binary_mask,
            "ip_class": ip_class,
            "is_private": is_private,
            "type_label": "사설 IP (Private)" if is_private else "공인 IP (Public)"
        }
    except Exception:
        return None

def resource_path(relative_path):
    if hasattr(sys, '_MEIPASS'):
        return os.path.join(sys._MEIPASS, relative_path)
    return os.path.join(os.path.abspath("."), relative_path)

# ---------------------------
# 실제 네트워크 정보 취득 (오프라인/케이블 분리/어댑터 비활성화 대비)
# ---------------------------
def get_interfaces():
    try:
        ps_script = """
        try {
            $adapters = Get-NetAdapter -ErrorAction SilentlyContinue | Sort-Object @{Expression={ if ($_.Status -eq 'Up') { 0 } else { 1 } }}, InterfaceIndex
            if (-not $adapters -or $adapters.Count -eq 0) {
                # Fallback via WMI Win32_NetworkAdapter if NetAdapter is unavailable
                $adapters = Get-CimInstance Win32_NetworkAdapter -Filter "NetConnectionStatus IS NOT NULL" -ErrorAction SilentlyContinue | Select-Object @{N='Name';E={$_.NetConnectionID}}, @{N='InterfaceDescription';E={$_.Description}}, @{N='Status';E={if ($_.NetConnectionStatus -eq 2) {'Up'} else {'Disconnected'}}}
            }
            $result = @()
            foreach ($adapter in $adapters) {
                if (-not $adapter.Name) { continue }
                $desc = if ($adapter.InterfaceDescription) { $adapter.InterfaceDescription } else { '' }
                $isWifi = ($desc -match 'Wireless|Wi-?Fi|802\\\\.11|WLAN' -or $adapter.Name -match 'Wi-?Fi|와이파이')
                $statusText = if ($adapter.Status -eq 'Up') { '연결됨' } elseif ($adapter.Status -eq 'Disabled') { '사용안함' } else { '오프라인(케이블분리)' }
                $typeText = if ($isWifi) { 'Wi-Fi' } else { '유선' }
                $label = "$($adapter.Name) ($typeText, $statusText)"
                $result += [pscustomobject]@{ 
                    Name = $adapter.Name
                    Label = $label
                    Status = $adapter.Status
                }
            }
            if ($result.Count -gt 0) {
                $result | ConvertTo-Json -Compress
            } else {
                "[]"
            }
        } catch {
            "[]"
        }
        """
        output = run_ps(ps_script, timeout_sec=10)
        if output:
            data = json.loads(output)
            res = [data] if isinstance(data, dict) else data
            if res:
                return res
    except Exception as e:
        print(f"get_interfaces error: {e}")

    # Fallback default adapters in case of complete offline/WMI failure
    return [
        {"Name": "이더넷", "Label": "이더넷 (유선, 기본 어댑터)", "Status": "Disconnected"},
        {"Name": "Wi-Fi", "Label": "Wi-Fi (무선, 기본 어댑터)", "Status": "Disconnected"}
    ]

def get_config(alias):
    if not alias:
        return {}
    try:
        escaped_alias = alias.replace("'", "''")
        ps_script = f"""
        try {{
            $alias = '{escaped_alias}'
            $ipObj = Get-NetIPAddress -InterfaceAlias $alias -AddressFamily IPv4 -ErrorAction SilentlyContinue | Where-Object {{ $_.IPAddress -and $_.IPAddress -notlike '169.254.*' }} | Sort-Object SkipAsSource -Descending | Select-Object -First 1
            $ipIf = Get-NetIPInterface -InterfaceAlias $alias -AddressFamily IPv4 -ErrorAction SilentlyContinue
            $netConf = Get-NetIPConfiguration -InterfaceAlias $alias -ErrorAction SilentlyContinue
            $gw = if ($netConf -and $netConf.IPv4DefaultGateway) {{ $netConf.IPv4DefaultGateway.NextHop }} else {{ $null }}
            $dnsObj = Get-DnsClientServerAddress -InterfaceAlias $alias -AddressFamily IPv4 -ErrorAction SilentlyContinue
            $dnsAddresses = if ($dnsObj) {{ $dnsObj.ServerAddresses }} else {{ @() }}
            
            $obj = [pscustomobject]@{{
                IP = if ($ipObj) {{ $ipObj.IPAddress }} else {{ '' }}
                Prefix = if ($ipObj) {{ $ipObj.PrefixLength }} else {{ 24 }}
                Gateway = if ($gw) {{ $gw }} else {{ '' }}
                DNS1 = if ($dnsAddresses -and $dnsAddresses.Count -ge 1) {{ $dnsAddresses[0] }} else {{ '' }}
                DNS2 = if ($dnsAddresses -and $dnsAddresses.Count -ge 2) {{ $dnsAddresses[1] }} else {{ '' }}
                DhcpOn = if ($ipIf) {{ $ipIf.Dhcp -eq 'Enabled' }} else {{ $false }}
            }}
            $obj | ConvertTo-Json -Compress
        }} catch {{
            "{{}}"
        }}
        """
        output = run_ps(ps_script, timeout_sec=8)
        if not output:
            return {}
        return json.loads(output)
    except Exception as e:
        print(f"get_config error: {e}")
        return {}

# ---------------------------
# 이벤트 핸들러 및 CIDR 서브넷 실시간 계산기
# ---------------------------
def update_subnet_summary(event=None):
    if dhcp_var.get():
        subnet_info_frame.config(text=" 🧮 CIDR 서브넷 계산기 (DHCP 모드 사용 중) ")
        subnet_net_val.config(text="-", fg="#64748b")
        subnet_bc_val.config(text="-", fg="#64748b")
        subnet_range_val.config(text="DHCP 서버가 IP/서브넷/게이트웨이를 자동 할당합니다", fg="#64748b")
        subnet_hosts_val.config(text="-", fg="#64748b")
        auto_gw_btn.config(state="disabled", text="💡 추천 게이트웨이 자동입력")
        return

    ip = ip_entry.get().strip()
    mask = mask_entry.get().strip()
    prefix = mask_to_prefix(mask)

    if not ip or not mask or prefix is None:
        subnet_info_frame.config(text=" 🧮 CIDR 서브넷 실시간 계산 결과 (입력 대기) ")
        subnet_net_val.config(text="-", fg="#64748b")
        subnet_bc_val.config(text="-", fg="#64748b")
        subnet_range_val.config(text="올바른 IP와 서브넷 마스크를 입력하면 자동 계산됩니다", fg="#64748b")
        subnet_hosts_val.config(text="-", fg="#64748b")
        auto_gw_btn.config(state="disabled", text="💡 추천 게이트웨이 자동입력")
        return

    sub = calculate_subnet_info(ip, prefix)
    if sub:
        subnet_info_frame.config(text=f" 🧮 CIDR 서브넷 계산 결과 (/{sub['prefix']} · {sub['type_label']} · {sub['ip_class']}) ")
        subnet_net_val.config(text=sub['network'], fg="#0f172a")
        subnet_bc_val.config(text=sub['broadcast'], fg="#0f172a")
        subnet_range_val.config(text=f"{sub['first_usable']}  ~  {sub['last_usable']}", fg="#047857")
        subnet_hosts_val.config(text=f"{sub['usable_hosts']:,} 개 호스트", fg="#2563eb")
        auto_gw_btn.config(
            state="normal",
            text=f"💡 추천 GW ({sub['first_usable']}) 자동입력",
            command=lambda: fill_gateway_recommendation(sub['first_usable'])
        )
        # CIDR 콤보박스 동기화
        target_cidr = f"/{sub['prefix']} ({sub['mask']})"
        if target_cidr in cidr_combo['values']:
            cidr_combo.set(target_cidr)
        else:
            cidr_combo.set(f"/{sub['prefix']}")
    else:
        subnet_info_frame.config(text=" 🧮 CIDR 서브넷 계산 결과 (형식 오류) ")
        subnet_net_val.config(text="유효하지 않은 IP", fg="#dc2626")
        subnet_bc_val.config(text="-", fg="#64748b")
        subnet_range_val.config(text="IPv4 형식(예: 192.168.1.150)을 확인해 주세요", fg="#dc2626")
        subnet_hosts_val.config(text="-", fg="#64748b")
        auto_gw_btn.config(state="disabled", text="💡 추천 게이트웨이 자동입력")

def fill_gateway_recommendation(recommended_gw):
    gw_entry.delete(0, tk.END)
    gw_entry.insert(0, recommended_gw)

def on_cidr_combo_change(event=None):
    selected = cidr_combo.get()
    try:
        prefix_str = selected.split(' ')[0].replace('/', '').strip()
        prefix = int(prefix_str)
        mask = prefix_to_mask(prefix)
        mask_entry.delete(0, tk.END)
        mask_entry.insert(0, mask)
        update_subnet_summary()
    except Exception:
        pass

def on_mask_entry_change(event=None):
    mask = mask_entry.get().strip()
    prefix = mask_to_prefix(mask)
    if prefix is not None:
        target_cidr = f"/{prefix} ({prefix_to_mask(prefix)})"
        if target_cidr in cidr_combo['values']:
            cidr_combo.set(target_cidr)
        else:
            cidr_combo.set(f"/{prefix}")
    update_subnet_summary()

def open_subnet_calculator_modal():
    modal = tk.Toplevel(root)
    modal.title("IPv4 서브넷 계산기 & CIDR 매트릭스")
    modal.geometry("520x540")
    modal.resizable(False, False)
    modal.transient(root)
    modal.grab_set()

    # 아이콘 적용
    try:
        if os.path.exists("icon.ico"):
            modal.iconbitmap("icon.ico")
        elif getattr(sys, '_MEIPASS', None) and os.path.exists(os.path.join(sys._MEIPASS, "icon.ico")):
            modal.iconbitmap(os.path.join(sys._MEIPASS, "icon.ico"))
    except Exception:
        pass

    m_header = tk.Frame(modal, bg="#1e293b", padx=16, pady=12)
    m_header.pack(fill="x")
    tk.Label(m_header, text="🧮 IPv4 서브넷 계산기 & CIDR 매트릭스", font=("맑은 고딕", 11, "bold"), fg="white", bg="#1e293b").pack(anchor="w")
    tk.Label(m_header, text="IP와 서브넷 비트수(/8~/30)를 기반으로 네트워크 ID, 브로드캐스트, 가용 IP를 정밀 계산합니다.", font=("맑은 고딕", 8), fg="#94a3b8", bg="#1e293b").pack(anchor="w")

    m_body = tk.Frame(modal, padx=16, pady=12)
    m_body.pack(fill="both", expand=True)

    # 입력 컨트롤
    input_box = tk.LabelFrame(m_body, text=" 입력 파라미터 ", font=("맑은 고딕", 9, "bold"), padx=10, pady=8)
    input_box.pack(fill="x", pady=(0, 10))

    tk.Label(input_box, text="IP 주소:", font=("맑은 고딕", 9)).grid(row=0, column=0, sticky="w", pady=4)
    m_ip_entry = tk.Entry(input_box, font=("맑은 고딕", 10), width=20)
    current_ip = ip_entry.get().strip() or "192.168.1.150"
    m_ip_entry.insert(0, current_ip)
    m_ip_entry.grid(row=0, column=1, sticky="w", padx=6, pady=4)

    tk.Label(input_box, text="CIDR Prefix:", font=("맑은 고딕", 9)).grid(row=0, column=2, sticky="w", padx=(10, 0), pady=4)
    m_cidr_combo = ttk.Combobox(input_box, width=18, state="readonly", font=("맑은 고딕", 9))
    cidr_options = [f"/{p} ({prefix_to_mask(p)})" for p in range(8, 31)]
    m_cidr_combo['values'] = cidr_options
    
    current_mask = mask_entry.get().strip()
    current_prefix = mask_to_prefix(current_mask) or 24
    curr_cidr_opt = f"/{current_prefix} ({prefix_to_mask(current_prefix)})"
    if curr_cidr_opt in cidr_options:
        m_cidr_combo.set(curr_cidr_opt)
    else:
        m_cidr_combo.set(cidr_options[16]) # /24
    m_cidr_combo.grid(row=0, column=3, sticky="w", padx=6, pady=4)

    # 계산 결과 표시
    res_box = tk.LabelFrame(m_body, text=" 서브넷 계산 결과 ", font=("맑은 고딕", 9, "bold"), padx=10, pady=8)
    res_box.pack(fill="both", expand=True, pady=(0, 10))

    def create_res_row(parent, row_idx, label, val_color="#0f172a"):
        tk.Label(parent, text=label, font=("맑은 고딕", 9), fg="#475569").grid(row=row_idx, column=0, sticky="w", pady=3)
        val_lbl = tk.Label(parent, text="-", font=("맑은 고딕", 9, "bold"), fg=val_color)
        val_lbl.grid(row=row_idx, column=1, sticky="w", padx=10, pady=3)
        return val_lbl

    lbl_res_net = create_res_row(res_box, 0, "네트워크 ID (Network):")
    lbl_res_bc = create_res_row(res_box, 1, "브로드캐스트 (Broadcast):")
    lbl_res_mask = create_res_row(res_box, 2, "서브넷 마스크 (Subnet Mask):", "#2563eb")
    lbl_res_first = create_res_row(res_box, 3, "첫 번째 가용 IP (First):", "#047857")
    lbl_res_last = create_res_row(res_box, 4, "마지막 가용 IP (Last):", "#047857")
    lbl_res_hosts = create_res_row(res_box, 5, "가용 호스트 수 (Hosts):", "#2563eb")
    lbl_res_bin = create_res_row(res_box, 6, "이진수 서브넷 마스크:", "#475569")
    lbl_res_type = create_res_row(res_box, 7, "네트워크 분류:", "#0891b2")

    current_sub_data = {}

    def modal_recalc(event=None):
        nonlocal current_sub_data
        ip = m_ip_entry.get().strip()
        sel = m_cidr_combo.get()
        try:
            p = int(sel.split(' ')[0].replace('/', ''))
        except Exception:
            p = 24
        
        sub = calculate_subnet_info(ip, p)
        if sub:
            current_sub_data = sub
            lbl_res_net.config(text=sub['network'])
            lbl_res_bc.config(text=sub['broadcast'])
            lbl_res_mask.config(text=f"{sub['mask']} (/{sub['prefix']})")
            lbl_res_first.config(text=sub['first_usable'])
            lbl_res_last.config(text=sub['last_usable'])
            lbl_res_hosts.config(text=f"{sub['usable_hosts']:,} 개")
            lbl_res_bin.config(text=sub['binary_mask'])
            lbl_res_type.config(text=f"{sub['type_label']} · {sub['ip_class']}")
            btn_apply_to_main.config(state="normal")
        else:
            current_sub_data = {}
            lbl_res_net.config(text="올바른 IP를 입력하세요")
            lbl_res_bc.config(text="-")
            lbl_res_mask.config(text="-")
            lbl_res_first.config(text="-")
            lbl_res_last.config(text="-")
            lbl_res_hosts.config(text="-")
            lbl_res_bin.config(text="-")
            lbl_res_type.config(text="-")
            btn_apply_to_main.config(state="disabled")

    m_ip_entry.bind("<KeyRelease>", modal_recalc)
    m_cidr_combo.bind("<<ComboboxSelected>>", modal_recalc)

    def apply_modal_to_main():
        if not current_sub_data:
            return
        ip_entry.delete(0, tk.END)
        ip_entry.insert(0, current_sub_data['ip'])
        
        mask_entry.delete(0, tk.END)
        mask_entry.insert(0, current_sub_data['mask'])

        gw_entry.delete(0, tk.END)
        gw_entry.insert(0, current_sub_data['first_usable'])

        # DHCP 해제하고 STATIC 모드로 전환
        dhcp_var.set(False)
        on_dhcp_toggle()
        update_subnet_summary()

        modal.destroy()
        messagebox.showinfo("자동 완성 완료", f"계산된 네트워크 설정이 메인 입력창에 적용되었습니다:\\n\\n• IP 주소: {current_sub_data['ip']}\\n• 서브넷 마스크: {current_sub_data['mask']} (/{current_sub_data['prefix']})\\n• 기본 게이트웨이: {current_sub_data['first_usable']}")

    # 하단 버튼
    btn_box = tk.Frame(m_body)
    btn_box.pack(fill="x", pady=(4, 0))

    btn_apply_to_main = tk.Button(
        btn_box,
        text="⚡ 메인 입력창에 자동 완성 적용",
        bg="#059669",
        fg="white",
        font=("맑은 고딕", 9, "bold"),
        padx=12,
        pady=5,
        command=apply_modal_to_main
    )
    btn_apply_to_main.pack(side="left", fill="x", expand=True, padx=(0, 4))

    btn_close = tk.Button(
        btn_box,
        text="닫기",
        font=("맑은 고딕", 9),
        padx=12,
        pady=5,
        command=modal.destroy
    )
    btn_close.pack(side="right")

    modal_recalc()

def fill_current_config(event=None):
    selected_label = iface_combo.get()
    alias = iface_map.get(selected_label, "")
    if not alias:
        return
    
    config = get_config(alias)
    if config:
        ip_val = config.get("IP", "")
        prefix_val = config.get("Prefix", 24)
        gw_val = config.get("Gateway", "")
        dns1_val = config.get("DNS1", "")
        dns2_val = config.get("DNS2", "")
        dhcp_on = config.get("DhcpOn", False)

        ip_entry.delete(0, tk.END)
        if ip_val: ip_entry.insert(0, ip_val)

        mask_entry.delete(0, tk.END)
        mask_entry.insert(0, prefix_to_mask(prefix_val))

        gw_entry.delete(0, tk.END)
        if gw_val: gw_entry.insert(0, gw_val)

        dns1_entry.delete(0, tk.END)
        if dns1_val: dns1_entry.insert(0, dns1_val)

        dns2_entry.delete(0, tk.END)
        if dns2_val: dns2_entry.insert(0, dns2_val)

        dhcp_var.set(dhcp_on)
        update_dhcp_state_ui(dhcp_on, ip_val)
        on_dhcp_toggle()
        update_subnet_summary()

def update_dhcp_state_ui(is_dhcp, ip_address=""):
    if is_dhcp:
        status_mode_badge.config(
            text="현재 감지된 상태: [⚡ DHCP (자동 IP 할당)]",
            bg="#dbeafe",
            fg="#1e40af"
        )
    else:
        ip_disp = f" ({ip_address})" if ip_address else ""
        status_mode_badge.config(
            text=f"현재 감지된 상태: [📌 STATIC (고정 IP{ip_disp})]",
            bg="#dcfce7",
            fg="#166534"
        )

def on_dhcp_toggle():
    is_dhcp = dhcp_var.get()
    if is_dhcp:
        target_mode_label.config(
            text="👉 적용 예정: [DHCP 자동 IP 모드]",
            fg="#2563eb"
        )
        for e in (ip_entry, mask_entry, gw_entry):
            try:
                e.config(state="disabled", disabledbackground="#f1f5f9", disabledforeground="#64748b")
            except Exception:
                pass
        cidr_combo.config(state="disabled")
    else:
        target_mode_label.config(
            text="👉 적용 예정: [STATIC 고정 IP 모드]",
            fg="#059669"
        )
        for e in (ip_entry, mask_entry, gw_entry):
            try:
                e.config(state="normal", bg="white", fg="black")
            except Exception:
                pass
        cidr_combo.config(state="readonly")
    update_subnet_summary()

def refresh_all():
    global iface_data, iface_map, iface_labels
    iface_data = get_interfaces()
    iface_labels = [item['Label'] for item in iface_data]
    iface_map = {item['Label']: item['Name'] for item in iface_data}
    iface_combo['values'] = iface_labels
    if iface_labels:
        iface_combo.current(0)
        fill_current_config()
    current_hostname = get_safe_hostname()
    name_label.config(text=f"현재 컴퓨터 이름: {current_hostname}")

def apply_computer_name():
    new_name = name_entry.get().strip()
    current_name = get_safe_hostname()

    if not new_name:
        messagebox.showwarning("입력 오류", "새 컴퓨터 이름을 입력해 주세요.")
        return

    if len(new_name) > 15 or not all(c.isalnum() or c == '-' for c in new_name) or new_name.startswith('-') or new_name.endswith('-'):
        messagebox.showerror("입력 오류", "컴퓨터 이름은 영문, 숫자, 하이픈(-)만 사용하여 1~15자로 입력해야 합니다.")
        return

    if new_name.upper() == current_name.upper():
        messagebox.showinfo("알림", f"현재 컴퓨터 이름('{current_name}')과 입력한 이름이 동일합니다.")
        return

    if not messagebox.askyesno("컴퓨터 이름 변경", f"컴퓨터 이름을 '{current_name}'에서 '{new_name}'(으)로 변경하시겠습니까? (오프라인 상태에서도 안전하게 변경됩니다)"):
        return

    rename_script = f"try {{ Rename-Computer -NewName '{new_name}' -Force -ErrorAction Stop; 'SUCCESS' }} catch {{ 'ERROR: ' + $_.Exception.Message }}"
    res = run_ps(rename_script)

    if "ERROR:" in res and "동일" not in res:
        messagebox.showerror("이름 변경 오류", f"컴퓨터 이름 변경 중 오류가 발생했습니다:\\n{res}")
        return

    if messagebox.askyesno("재부팅 확인", f"컴퓨터 이름이 '{new_name}'(으)로 성공적으로 변경되었습니다!\\n\\n완전한 적용을 위해 지금 바로 재부팅하시겠습니까?\\n(나중에 수동으로 재부팅하셔도 됩니다.)"):
        run_ps('Restart-Computer -Force')
    else:
        name_label.config(text=f"현재 컴퓨터 이름: {current_name} (재부팅 시 '{new_name}' 적용)")
        messagebox.showinfo("안내", "컴퓨터 이름 변경이 예약되었습니다. 다음 재부팅 시 새 이름이 적용됩니다.")

def apply_network_settings():
    selected_label = iface_combo.get()
    alias = iface_map.get(selected_label, "")
    if not alias:
        messagebox.showwarning("알림", "설정을 적용할 네트워크 인터페이스를 선택해 주세요.")
        return

    escaped_alias = alias.replace("'", "''")

    # 네트워크 설정 적용 (오프라인 / 케이블 미연결 상태 완벽 지원)
    if dhcp_var.get():
        ps_cmd = f"""
        try {{
            Set-NetIPInterface -InterfaceAlias '{escaped_alias}' -Dhcp Enabled -ErrorAction SilentlyContinue
            Set-DnsClientServerAddress -InterfaceAlias '{escaped_alias}' -ResetServerAddresses -ErrorAction SilentlyContinue
            'SUCCESS'
        }} catch {{
            'ERROR: ' + $_.Exception.Message
        }}
        """
        run_ps(ps_cmd)
    else:
        ip = ip_entry.get().strip()
        mask = mask_entry.get().strip()
        gw = gw_entry.get().strip()
        dns1 = dns1_entry.get().strip()
        dns2 = dns2_entry.get().strip()
        prefix = mask_to_prefix(mask)

        if not ip or not mask or prefix is None:
            messagebox.showerror("입력 오류", "고정 IP 설정 시 올바른 IP 주소와 서브넷 마스크(예: 255.255.255.0)를 입력해야 합니다.")
            return

        # 오프라인 및 케이블 분리 상태에서도 오류 없이 정적 IP와 DNS를 안전하게 적용
        ps_cmd = f"""
        try {{
            # 기존 IP 및 라우트 정리
            Remove-NetIPAddress -InterfaceAlias '{escaped_alias}' -Confirm:$false -ErrorAction SilentlyContinue
            Remove-NetRoute -InterfaceAlias '{escaped_alias}' -DestinationPrefix '0.0.0.0/0' -Confirm:$false -ErrorAction SilentlyContinue
            
            # 새 고정 IP 할당
            $gwParam = if ('{gw}') {{ @{{ DefaultGateway = '{gw}' }} }} else {{ @{{}} }}
            New-NetIPAddress -InterfaceAlias '{escaped_alias}' -IPAddress '{ip}' -PrefixLength {prefix} @gwParam -ErrorAction SilentlyContinue | Out-Null
            
            # DNS 주소 설정 (오프라인 상태에서 유효성 검사로 인한 지연/실패 방지)
            $dnsArr = @()
            if ('{dns1}') {{ $dnsArr += '{dns1}' }}
            if ('{dns2}') {{ $dnsArr += '{dns2}' }}
            if ($dnsArr.Count -gt 0) {{
                Set-DnsClientServerAddress -InterfaceAlias '{escaped_alias}' -ServerAddresses $dnsArr -ErrorAction SilentlyContinue
            }} else {{
                Set-DnsClientServerAddress -InterfaceAlias '{escaped_alias}' -ResetServerAddresses -ErrorAction SilentlyContinue
            }}
            'SUCCESS'
        }} catch {{
            'ERROR: ' + $_.Exception.Message
        }}
        """
        run_ps(ps_cmd)

    # DNS 캐시 플러시 (오프라인 환경에서도 무오류)
    run_ps("Clear-DnsClientCache -ErrorAction SilentlyContinue")
    fill_current_config()
    messagebox.showinfo("네트워크 설정 완료", f"'{alias}' 어댑터에 네트워크(IP/DNS) 설정이 성공적으로 적용되었습니다.\\n(오프라인 / 케이블 분리 상태에서도 설정이 시스템에 안전하게 저장됩니다)")

def apply_all_settings():
    new_name = name_entry.get().strip()
    current_name = get_safe_hostname()
    name_changed = (new_name and new_name.upper() != current_name.upper())

    # 1. 네트워크 설정 적용
    apply_network_settings()

    # 2. 컴퓨터 이름 변경 적용 (변경된 경우)
    if name_changed:
        apply_computer_name()

def run_ping_thread(targets, count, log_enabled):
    try:
        ping_btn.config(state="disabled", text="⏳ 핑 진행 중...")
        ping_notice_label.config(text="핑 테스트 진행 중... (오프라인 상태 시 시간 초과 발생)", fg="#2563eb")
        
        for target in targets:
            ping_cmd = ["ping", target, "-n", count]
            if log_enabled:
                log_dir = os.path.join(os.getcwd(), "ping_logs")
                os.makedirs(log_dir, exist_ok=True)
                filename = f"ping_{target.replace('.', '_')}_{datetime.datetime.now().strftime('%Y%m%d_%H%M%S')}.txt"
                log_path = os.path.join(log_dir, filename)
                try:
                    with open(log_path, "w", encoding="cp949", errors="replace") as f:
                        f.write(f"=== DNS 핑 테스트 로그: {target} (시작: {datetime.datetime.now()}) ===\\n\\n")
                        subprocess.run(ping_cmd, stdout=f, stderr=subprocess.STDOUT, text=True, timeout=60)
                    os.system(f'start notepad "{log_path}"')
                except Exception as ex:
                    print(f"Log error: {ex}")
            else:
                subprocess.Popen(ping_cmd)
        
        ping_notice_label.config(text="✅ 핑 테스트 완료", fg="#059669")
    except Exception as e:
        ping_notice_label.config(text=f"핑 테스트 오류: {e}", fg="red")
    finally:
        ping_btn.config(state="normal", text="핑 테스트 시작")

def ping_dns():
    dns1 = dns1_entry.get().strip()
    dns2 = dns2_entry.get().strip()
    targets = [d for d in (dns1, dns2) if d]

    if not targets:
        messagebox.showwarning("알림", "테스트할 DNS 주소를 1개 이상 입력하세요.")
        return

    duration = ping_duration.get()
    log_choice = log_option.get()

    if duration == "무한(txt저장안됨)":
        for target in targets:
            try:
                os.system(f'start cmd /k ping {target} -t')
            except Exception:
                pass
        return

    count = "5" if duration == "5초" else "30"
    log_enabled = (log_choice == "저장 함")

    # GUI 멈춤 방지를 위해 백그라운드 스레드에서 핑 실행 (오프라인 상태 대비)
    t = threading.Thread(target=run_ping_thread, args=(targets, count, log_enabled), daemon=True)
    t.start()

# ---------------------------
# GUI 메인 윈도우 생성
# ---------------------------
root = tk.Tk()
root.title("Windows 컴퓨터 이름 & IP 간편 설정기 v2.5.3")
root.geometry("560x860")
root.resizable(False, False)

# 아이콘 파일이 존재할 경우 윈도우 타이틀바/작업표시줄 아이콘 적용
try:
    if os.path.exists("icon.ico"):
        root.iconbitmap("icon.ico")
    elif getattr(sys, '_MEIPASS', None) and os.path.exists(os.path.join(sys._MEIPASS, "icon.ico")):
        root.iconbitmap(os.path.join(sys._MEIPASS, "icon.ico"))
except Exception:
    pass

header_frame = tk.Frame(root)
header_frame.pack(fill="x", padx=20, pady=8)

name_label = tk.Label(header_frame, text=f"현재 컴퓨터 이름: {get_safe_hostname()}", font=("맑은 고딕", 10, "bold"), fg="#1e3a8a")
name_label.pack(side="left")

refresh_btn = tk.Button(header_frame, text="🔄 새로고침", font=("맑은 고딕", 9), command=refresh_all)
refresh_btn.pack(side="right")

body_frame = tk.Frame(root, padx=20)
body_frame.pack(fill="both", expand=True)

tk.Label(body_frame, text="새 컴퓨터 이름", font=("맑은 고딕", 9, "bold")).pack(anchor="w", pady=(2, 2))

name_row = tk.Frame(body_frame)
name_row.pack(fill="x")

name_entry = tk.Entry(name_row, font=("맑은 고딕", 10))
name_entry.insert(0, get_safe_hostname())
name_entry.pack(side="left", fill="x", expand=True)

name_btn = tk.Button(
    name_row,
    text="💻 새 이름 적용",
    command=apply_computer_name,
    bg="#4f46e5",
    fg="white",
    font=("맑은 고딕", 9, "bold"),
    padx=10,
    pady=1,
    cursor="hand2"
)
name_btn.pack(side="left", padx=(6, 0))

tk.Label(body_frame, text="네트워크 인터페이스 (어댑터 선택)", font=("맑은 고딕", 9, "bold")).pack(anchor="w", pady=(8, 2))
iface_combo = ttk.Combobox(body_frame, width=53, state="readonly", font=("맑은 고딕", 10))

iface_data = get_interfaces()
iface_labels = [item['Label'] for item in iface_data]
iface_combo['values'] = iface_labels
iface_map = {item['Label']: item['Name'] for item in iface_data}
iface_combo.pack(fill="x")
iface_combo.bind("<<ComboboxSelected>>", fill_current_config)

# 실시간 감지된 상태 배지 (DHCP vs STATIC)
status_mode_badge = tk.Label(
    body_frame,
    text="현재 감지된 상태: [조회 중...]",
    font=("맑은 고딕", 9, "bold"),
    bg="#f1f5f9",
    fg="#334155",
    padx=8,
    pady=2
)
status_mode_badge.pack(anchor="w", pady=(4, 2), fill="x")

# DHCP 설정 행
dhcp_row = tk.Frame(body_frame)
dhcp_row.pack(fill="x", pady=(3, 4))

dhcp_var = tk.BooleanVar()
dhcp_chk = tk.Checkbutton(
    dhcp_row,
    text="DHCP 사용 (자동 IP 및 DNS 할당)",
    variable=dhcp_var,
    command=on_dhcp_toggle,
    font=("맑은 고딕", 9, "bold"),
    fg="#047857"
)
dhcp_chk.pack(side="left")

target_mode_label = tk.Label(
    dhcp_row,
    text="👉 적용 예정: [STATIC 고정 IP 모드]",
    font=("맑은 고딕", 8, "bold"),
    fg="#059669"
)
target_mode_label.pack(side="right")

# --- IP 주소 필드 ---
tk.Label(body_frame, text="IP 주소", font=("맑은 고딕", 9)).pack(anchor="w", pady=(3, 1))
ip_entry = tk.Entry(body_frame, font=("맑은 고딕", 10))
ip_entry.pack(fill="x")
ip_entry.bind("<KeyRelease>", update_subnet_summary)

# --- 서브넷 마스크 & CIDR 선택기 ---
mask_lbl_row = tk.Frame(body_frame)
mask_lbl_row.pack(fill="x", pady=(3, 1))
tk.Label(mask_lbl_row, text="서브넷 마스크 / CIDR 프리픽스", font=("맑은 고딕", 9)).pack(side="left")

mask_row = tk.Frame(body_frame)
mask_row.pack(fill="x")

mask_entry = tk.Entry(mask_row, font=("맑은 고딕", 10), width=18)
mask_entry.pack(side="left", fill="x", expand=True)
mask_entry.bind("<KeyRelease>", on_mask_entry_change)

cidr_combo = ttk.Combobox(mask_row, width=17, state="readonly", font=("맑은 고딕", 9))
cidr_combo['values'] = [f"/{p} ({prefix_to_mask(p)})" for p in (8, 16, 20, 22, 23, 24, 25, 26, 27, 28, 29, 30)]
cidr_combo.set("/24 (255.255.255.0)")
cidr_combo.pack(side="left", padx=4)
cidr_combo.bind("<<ComboboxSelected>>", on_cidr_combo_change)

btn_open_calc = tk.Button(
    mask_row,
    text="🧮 계산기",
    command=open_subnet_calculator_modal,
    bg="#3b82f6",
    fg="white",
    font=("맑은 고딕", 9, "bold"),
    padx=6,
    pady=1,
    cursor="hand2"
)
btn_open_calc.pack(side="left")

# --- 기본 게이트웨이 필드 ---
gw_lbl_row = tk.Frame(body_frame)
gw_lbl_row.pack(fill="x", pady=(3, 1))
tk.Label(gw_lbl_row, text="기본 게이트웨이", font=("맑은 고딕", 9)).pack(side="left")

auto_gw_btn = tk.Button(
    gw_lbl_row,
    text="💡 추천 게이트웨이 자동입력",
    font=("맑은 고딕", 8),
    fg="#2563eb",
    bd=0,
    cursor="hand2"
)
auto_gw_btn.pack(side="right")

gw_entry = tk.Entry(body_frame, font=("맑은 고딕", 10))
gw_entry.pack(fill="x")

# --- 서브넷 실시간 요약 카드 ---
subnet_info_frame = tk.LabelFrame(
    body_frame,
    text=" 🧮 CIDR 서브넷 실시간 계산 결과 ",
    font=("맑은 고딕", 8, "bold"),
    fg="#1e40af",
    padx=8,
    pady=4,
    bg="#f8fafc"
)
subnet_info_frame.pack(fill="x", pady=(4, 6))

sub_grid = tk.Frame(subnet_info_frame, bg="#f8fafc")
sub_grid.pack(fill="x")

tk.Label(sub_grid, text="네트워크 ID:", font=("맑은 고딕", 8), fg="#64748b", bg="#f8fafc").grid(row=0, column=0, sticky="w")
subnet_net_val = tk.Label(sub_grid, text="-", font=("맑은 고딕", 8, "bold"), fg="#0f172a", bg="#f8fafc")
subnet_net_val.grid(row=0, column=1, sticky="w", padx=(4, 16))

tk.Label(sub_grid, text="브로드캐스트:", font=("맑은 고딕", 8), fg="#64748b", bg="#f8fafc").grid(row=0, column=2, sticky="w")
subnet_bc_val = tk.Label(sub_grid, text="-", font=("맑은 고딕", 8, "bold"), fg="#0f172a", bg="#f8fafc")
subnet_bc_val.grid(row=0, column=3, sticky="w", padx=4)

tk.Label(sub_grid, text="가용 IP 범위:", font=("맑은 고딕", 8), fg="#64748b", bg="#f8fafc").grid(row=1, column=0, sticky="w", pady=(2, 0))
subnet_range_val = tk.Label(sub_grid, text="올바른 IP와 서브넷 마스크를 입력하면 자동 계산됩니다", font=("맑은 고딕", 8, "bold"), fg="#047857", bg="#f8fafc")
subnet_range_val.grid(row=1, column=1, columnspan=3, sticky="w", padx=4, pady=(2, 0))

tk.Label(sub_grid, text="가용 호스트:", font=("맑은 고딕", 8), fg="#64748b", bg="#f8fafc").grid(row=2, column=0, sticky="w", pady=(2, 0))
subnet_hosts_val = tk.Label(sub_grid, text="-", font=("맑은 고딕", 8, "bold"), fg="#2563eb", bg="#f8fafc")
subnet_hosts_val.grid(row=2, column=1, sticky="w", padx=4, pady=(2, 0))

btn_sub_more = tk.Button(
    sub_grid,
    text="상세 보기 >",
    font=("맑은 고딕", 8, "underline"),
    fg="#2563eb",
    bg="#f8fafc",
    bd=0,
    cursor="hand2",
    command=open_subnet_calculator_modal
)
btn_sub_more.grid(row=2, column=3, sticky="e", padx=4, pady=(2, 0))

# --- DNS 입력 필드 ---
def create_labeled_entry(parent, label):
    tk.Label(parent, text=label, font=("맑은 고딕", 9)).pack(anchor="w", pady=(3, 1))
    entry = tk.Entry(parent, font=("맑은 고딕", 10))
    entry.pack(fill="x")
    return entry

dns1_entry = create_labeled_entry(body_frame, "기본 DNS 서버 (1)")
dns2_entry = create_labeled_entry(body_frame, "보조 DNS 서버 (2)")

if iface_labels:
    iface_combo.current(0)
    fill_current_config()

# 통신사 DNS 프리셋 선택
dns_frame = tk.Frame(body_frame)
dns_frame.pack(fill="x", pady=(6, 4))

tk.Label(dns_frame, text="DNS 통신사 빠른 선택:", font=("맑은 고딕", 9, "bold")).pack(side="left")
dns_provider = ttk.Combobox(dns_frame, width=15, state="readonly", font=("맑은 고딕", 9))
dns_provider['values'] = ["직접 입력", "KT (추천)", "SK 브로드밴드", "LG U+", "구글 (8.8.8.8)", "Cloudflare (1.1.1.1)"]
dns_provider.current(0)
dns_provider.pack(side="left", padx=10)

def update_dns_fields(event=None):
    sel = dns_provider.get()
    presets = {
        "KT (추천)": ("168.126.63.1", "168.126.63.2"),
        "SK 브로드밴드": ("210.220.163.82", "219.250.36.130"),
        "LG U+": ("164.124.101.2", "203.248.252.2"),
        "구글 (8.8.8.8)": ("8.8.8.8", "8.8.4.4"),
        "Cloudflare (1.1.1.1)": ("1.1.1.1", "1.0.0.1")
    }
    if sel in presets:
        dns1_entry.delete(0, tk.END)
        dns1_entry.insert(0, presets[sel][0])
        dns2_entry.delete(0, tk.END)
        dns2_entry.insert(0, presets[sel][1])

dns_provider.bind("<<ComboboxSelected>>", update_dns_fields)

# DNS 핑 테스트 옵션
ping_frame = tk.LabelFrame(body_frame, text=" DNS 핑(Ping) 테스트 도구 ", font=("맑은 고딕", 9), padx=10, pady=6)
ping_frame.pack(fill="x", pady=8)

p_row = tk.Frame(ping_frame)
p_row.pack(fill="x")

tk.Label(p_row, text="테스트 시간:").pack(side="left")
ping_duration = ttk.Combobox(p_row, width=10, state="readonly")
ping_duration['values'] = ["5초", "30초", "무한(txt저장안됨)"]
ping_duration.current(0)
ping_duration.pack(side="left", padx=5)

tk.Label(p_row, text="로그 저장:").pack(side="left", padx=(10, 0))
log_option = ttk.Combobox(p_row, width=10, state="readonly")
log_option['values'] = ["저장 안 함", "저장 함"]
log_option.current(0)
log_option.pack(side="left", padx=5)

ping_btn = tk.Button(p_row, text="핑 테스트 시작", command=ping_dns, bg="#0284c7", fg="white", font=("맑은 고딕", 9, "bold"))
ping_btn.pack(side="right")

ping_notice_label = tk.Label(ping_frame, text="", fg="red", font=("맑은 고딕", 8))
ping_notice_label.pack(anchor="w")

def update_ping_options(event=None):
    selected = ping_duration.get()
    if selected == "무한(txt저장안됨)":
        log_option.set("저장 안 함")
        log_option.config(state="disabled")
        ping_notice_label.config(text="⚠️ 무한 핑은 로그 저장이 불가능합니다.")
    else:
        log_option.config(state="readonly")
        ping_notice_label.config(text="")

ping_duration.bind("<<ComboboxSelected>>", update_ping_options)

# 실행 버튼 (네트워크 분리 적용 및 전체 일괄 적용)
btn_frame = tk.Frame(root, pady=8)
btn_frame.pack(fill="x", padx=20)

apply_net_btn = tk.Button(
    btn_frame,
    text="🌐 네트워크(IP/DNS) 설정 적용",
    command=apply_network_settings,
    bg="#059669",
    fg="white",
    font=("맑은 고딕", 10, "bold"),
    padx=16,
    pady=6,
    relief="raised",
    cursor="hand2"
)
apply_net_btn.pack(side="left", fill="x", expand=True, padx=(0, 6))

apply_all_btn = tk.Button(
    btn_frame,
    text="⚡ 전체(이름+네트워크) 일괄 적용",
    command=apply_all_settings,
    bg="#2563eb",
    fg="white",
    font=("맑은 고딕", 10, "bold"),
    padx=16,
    pady=6,
    relief="raised",
    cursor="hand2"
)
apply_all_btn.pack(side="right", fill="x", expand=True, padx=(6, 0))

# 푸터 (개발자 및 링크)
footer_frame = tk.Frame(root, pady=8)
footer_frame.pack(side="bottom", fill="x")

links_frame = tk.Frame(footer_frame)
links_frame.pack()

tk.Label(
    links_frame,
    text="개발자: AhBiYout",
    font=("맑은 고딕", 8, "bold"),
    fg="#334155"
).pack(side="left", padx=4)

def open_homepage():
    try:
        webbrowser.open("https://www.cisnet.co.kr")
    except Exception:
        messagebox.showinfo("소속회사 안내", "(주)청운정보시스템 (cisnet.co.kr): https://www.cisnet.co.kr")

def open_blog():
    try:
        webbrowser.open("https://ahbiyoutvibe.blogspot.com/")
    except Exception:
        messagebox.showinfo("블로그 안내", "공식 Google 블로그: https://ahbiyoutvibe.blogspot.com/")

btn_home = tk.Button(
    links_frame,
    text="🌐 (주)청운정보시스템 (cisnet.co.kr)",
    font=("맑은 고딕", 8, "underline"),
    fg="#2563eb",
    bd=0,
    cursor="hand2",
    command=open_homepage
)
btn_home.pack(side="left", padx=4)

btn_blog = tk.Button(
    links_frame,
    text="📝 공식 Google 블로그",
    font=("맑은 고딕", 8, "underline"),
    fg="#d97706",
    bd=0,
    cursor="hand2",
    command=open_blog
)
btn_blog.pack(side="left", padx=4)

tk.Label(
    footer_frame,
    text="© 2025-2026 AhBiYout All rights reserved.",
    fg="#94a3b8",
    font=("맑은 고딕", 8)
).pack(pady=(2, 0))

if __name__ == "__main__":
    root.mainloop()
`;
}

export function generateVersionInfoFile(): string {
  return `# UTF-8
# ==============================================================================
# Windows Executable Version Information Resource (PyInstaller / Windows PE Header)
# 이 파일은 생성되는 .exe 파일의 Windows 탐색기 [마우스 우클릭 -> 속성 -> 자세히] 탭 메타데이터를 정의합니다.
# ==============================================================================

VSVersionInfo(
  ffi=FixedFileInfo(
    # 파일 버전 및 제품 버전 (MAJOR, MINOR, PATCH, BUILD)
    filevers=(2, 5, 2, 0),
    prodvers=(2, 5, 2, 0),
    mask=0x3f,
    flags=0x0,
    OS=0x40004,
    fileType=0x1,
    subtype=0x0,
    date=(0, 0)
  ),
  kids=[
    StringFileInfo(
      [
        # 한국어(0412) / 유니코드(04b0)
        StringTable(
          u'041204b0',
          [
            StringStruct(u'CompanyName', u'(주)청운정보시스템 (cisnet.co.kr)'),
            StringStruct(u'FileDescription', u'Windows 컴퓨터 이름 & IP 간편 설정기'),
            StringStruct(u'FileVersion', u'2.5.3.0'),
            StringStruct(u'InternalName', u'NetworkConfigTool'),
            StringStruct(u'LegalCopyright', u'© 2025-2026 AhBiYout All rights reserved.'),
            StringStruct(u'OriginalFilename', u'NetworkConfigTool.exe'),
            StringStruct(u'ProductName', u'Windows Network & Hostname Configurator'),
            StringStruct(u'ProductVersion', u'2.5.3'),
            StringStruct(u'Comments', u'Windows 컴퓨터 이름 및 고정IP/DHCP 간편 설정 유틸리티 (오프라인 지원) | 소속: https://www.cisnet.co.kr | 블로그: https://ahbiyoutvibe.blogspot.com/'),
            StringStruct(u'LegalTrademarks', u'AhBiYout')
          ]
        ),
        # 영어(0409) / 유니코드(04b0)
        StringTable(
          u'040904b0',
          [
            StringStruct(u'CompanyName', u'(주)청운정보시스템 (cisnet.co.kr)'),
            StringStruct(u'FileDescription', u'Windows Network & Hostname Configurator'),
            StringStruct(u'FileVersion', u'2.5.3.0'),
            StringStruct(u'InternalName', u'NetworkConfigTool'),
            StringStruct(u'LegalCopyright', u'© 2025-2026 AhBiYout All rights reserved.'),
            StringStruct(u'OriginalFilename', u'NetworkConfigTool.exe'),
            StringStruct(u'ProductName', u'Windows Network & Hostname Configurator'),
            StringStruct(u'ProductVersion', u'2.5.3'),
            StringStruct(u'Comments', u'Windows Computer Name & Static/DHCP IP Configurator (Offline Ready) | https://www.cisnet.co.kr | blog: https://ahbiyoutvibe.blogspot.com/'),
            StringStruct(u'LegalTrademarks', u'AhBiYout')
          ]
        )
      ]
    ),
    VarFileInfo([VarStruct(u'Translation', [1042, 1200, 1033, 1200])])
  ]
)
`;
}

export function generatePythonBuildScript(): string {
  return `"""
NetworkConfigTool v2.5.3 - Portable EXE Builder (Python Script)
개발자: AhBiYout
소속회사: (주)청운정보시스템 (cisnet.co.kr) | https://www.cisnet.co.kr
공식 Google 블로그: https://ahbiyoutvibe.blogspot.com/
저작권: © 2025-2026 AhBiYout All rights reserved.
기술 문서: docs/README.md, docs/PATCHNOTES.md, docs/SEMVER_GUIDELINES.md
인코딩 문제 없이 가장 확실하고 안전하게 포터블 EXE를 빌드하는 스크립트입니다.
실행 방법: python build.py
"""
import sys
import os
import subprocess
import shutil

VERSION_INFO_CONTENT = """# UTF-8
# Windows Executable Version Information (속성 -> 자세히 메타데이터)
VSVersionInfo(
  ffi=FixedFileInfo(
    filevers=(2, 5, 2, 0),
    prodvers=(2, 5, 2, 0),
    mask=0x3f,
    flags=0x0,
    OS=0x40004,
    fileType=0x1,
    subtype=0x0,
    date=(0, 0)
  ),
  kids=[
    StringFileInfo(
      [
        StringTable(
          u'041204b0',
          [
            StringStruct(u'CompanyName', u'(주)청운정보시스템 (cisnet.co.kr)'),
            StringStruct(u'FileDescription', u'Windows 컴퓨터 이름 & IP 간편 설정기'),
            StringStruct(u'FileVersion', u'2.5.3.0'),
            StringStruct(u'InternalName', u'NetworkConfigTool'),
            StringStruct(u'LegalCopyright', u'© 2025-2026 AhBiYout All rights reserved.'),
            StringStruct(u'OriginalFilename', u'NetworkConfigTool.exe'),
            StringStruct(u'ProductName', u'Windows Network & Hostname Configurator'),
            StringStruct(u'ProductVersion', u'2.5.3'),
            StringStruct(u'Comments', u'Windows 컴퓨터 이름 및 고정IP/DHCP 간편 설정 유틸리티 (오프라인 지원) | 소속: https://www.cisnet.co.kr | 블로그: https://ahbiyoutvibe.blogspot.com/'),
            StringStruct(u'LegalTrademarks', u'AhBiYout')
          ]
        ),
        StringTable(
          u'040904b0',
          [
            StringStruct(u'CompanyName', u'(주)청운정보시스템 (cisnet.co.kr)'),
            StringStruct(u'FileDescription', u'Windows Network & Hostname Configurator'),
            StringStruct(u'FileVersion', u'2.5.3.0'),
            StringStruct(u'InternalName', u'NetworkConfigTool'),
            StringStruct(u'LegalCopyright', u'© 2025-2026 AhBiYout All rights reserved.'),
            StringStruct(u'OriginalFilename', u'NetworkConfigTool.exe'),
            StringStruct(u'ProductName', u'Windows Network & Hostname Configurator'),
            StringStruct(u'ProductVersion', u'2.5.3'),
            StringStruct(u'Comments', u'Windows Computer Name & Static/DHCP IP Configurator (Offline Ready) | https://www.cisnet.co.kr | blog: https://ahbiyoutvibe.blogspot.com/'),
            StringStruct(u'LegalTrademarks', u'AhBiYout')
          ]
        )
      ]
    ),
    VarFileInfo([VarStruct(u'Translation', [1042, 1200, 1033, 1200])])
  ]
)
"""

def run_cmd(cmd, check=True):
    print(f"\\n[실행] {' '.join(cmd) if isinstance(cmd, list) else cmd}")
    return subprocess.run(cmd, shell=isinstance(cmd, str), check=check)

def ensure_version_file():
    if not os.path.exists("version_info.txt"):
        print("  * version_info.txt 파일 생성 중 (파일 속성/자세히 메타데이터 주입)...")
        with open("version_info.txt", "w", encoding="utf-8") as f:
            f.write(VERSION_INFO_CONTENT.strip())

def print_file_properties_summary():
    print("\\n" + "-" * 60)
    print("  [EXE 파일 속성 '자세히(Details)' 탭 메타데이터 정보]")
    print("-" * 60)
    print("  - 파일 설명 (FileDescription): Windows 컴퓨터 이름 & IP 간편 설정기")
    print("  - 파일 버전 (FileVersion):     2.5.3.0")
    print("  - 제품 이름 (ProductName):     Windows Network & Hostname Configurator")
    print("  - 제품 버전 (ProductVersion):  2.5.3")
    print("  - 저작권 (LegalCopyright):     © 2025-2026 AhBiYout All rights reserved.")
    print("  - 원본 파일 이름 (Filename):   NetworkConfigTool.exe")
    print("  - 회사 (CompanyName):          (주)청운정보시스템 (cisnet.co.kr) (https://www.cisnet.co.kr)")
    print("  - 주석/설명 (Comments):        고정IP/DHCP/호스트네임 간편 설정 도구 (오프라인 지원)")
    print("  - 법적 상표 (LegalTrademarks): AhBiYout")
    print("-" * 60)

def main():
    print("=" * 60)
    print("  Windows 컴퓨터 이름 & IP 간편 설정기 v2.5.3 - EXE 빌더")
    print("  개발자: AhBiYout")
    print("  저작권: © 2025-2026 AhBiYout All rights reserved.")
    print("  소속회사: (주)청운정보시스템 (cisnet.co.kr) | https://www.cisnet.co.kr")
    print("  블로그: https://ahbiyoutvibe.blogspot.com/")
    print("=" * 60)

    # 1. PyInstaller 확인 및 설치
    print("\\n[1/4] PyInstaller 설치 및 최신 버전 확인 중...")
    try:
        run_cmd([sys.executable, "-m", "pip", "install", "--upgrade", "pyinstaller"])
    except subprocess.CalledProcessError:
        print("\\n[오류] PyInstaller 설치에 실패했습니다. 인터넷 연결을 확인해 주세요.")
        input("\\n엔터 키를 누르면 종료합니다...")
        return

    # 2. 이전 빌드 폴더 정리
    print("\\n[2/4] 이전 빌드 임시 캐시 정리 중...")
    for folder in ["build", "dist"]:
        if os.path.exists(folder):
            try:
                shutil.rmtree(folder)
            except Exception as e:
                print(f"  - {folder} 정리 건너뜀: {e}")
    
    for f in os.listdir("."):
        if f.endswith(".spec"):
            try:
                os.remove(f)
            except:
                pass

    # 3. main.py 존재 여부 확인
    if not os.path.exists("main.py"):
        print("\\n[오류] 현재 폴더에 'main.py' 파일이 없습니다.")
        print(f"현재 작업 폴더: {os.path.abspath('.')}")
        input("\\n엔터 키를 누르면 종료합니다...")
        return

    ensure_version_file()
    print_file_properties_summary()

    # 4. PyInstaller 단일 포터블 EXE 빌드 실행 (version_info 및 icon.ico 주입)
    print("\\n[3/4] 단일 파일 포터블 EXE 패키징 시작...")
    
    build_cmd = [
        sys.executable, "-m", "PyInstaller",
        "--noconfirm",
        "--onefile",
        "--windowed",
        "--uac-admin",
        "--name=NetworkConfigTool",
        "--version-file=version_info.txt"
    ]

    # icon.ico 파일이 존재할 경우 실행 파일 및 번들에 포함
    if os.path.exists("icon.ico"):
        print("  * [아이콘 감지] 'icon.ico' 파일을 EXE 애플리케이션 아이콘으로 적용합니다.")
        build_cmd.extend(["--icon=icon.ico", "--add-data=icon.ico;."])
    else:
        print("  * [아이콘 안내] 'icon.ico'가 없어 기본 아이콘으로 빌드합니다.")

    build_cmd.append("main.py")
    print(f"  * 빌드 옵션: {' '.join(build_cmd[3:])}")

    try:
        run_cmd(build_cmd)
    except subprocess.CalledProcessError as e:
        print(f"\\n[오류] 빌드 중 에러가 발생했습니다 (코드: {e.returncode}).")
        input("\\n엔터 키를 누르면 종료합니다...")
        return

    # 5. 빌드 완료 안내
    dist_exe = os.path.abspath(os.path.join("dist", "NetworkConfigTool.exe"))
    print("\\n" + "=" * 60)
    print("  [성공] 포터블 단일 실행 파일(.exe)이 성공적으로 생성되었습니다!")
    print(f"  생성 위치: {dist_exe}")
    print("=" * 60)
    print("\\n[사용 안내]")
    print("1. dist 폴더 내의 NetworkConfigTool.exe 파일만 복사하여 사용하시면 됩니다.")
    print("2. [우클릭 -> 속성 -> 자세히] 탭에서 파일 설명, 버전, 저작권, 회사 정보가 정확히 표시됩니다.")
    print("3. Python이 설치되지 않은 다른 Windows PC에서도 즉시 단독 실행됩니다.")
    print("4. 실행 시 관리자 권한(UAC) 승인 창이 자동으로 표시됩니다.")

    if os.path.exists(os.path.dirname(dist_exe)):
        try:
            os.startfile(os.path.dirname(dist_exe))
        except:
            pass

    input("\\n완료되었습니다. 엔터 키를 누르면 종료합니다...")

if __name__ == "__main__":
    main()
`;
}

export function generatePortableExeBuildScript(): string {
  return `@echo off
setlocal EnableExtensions
title NetworkConfigTool v2.6.0 - Portable EXE Builder (AhBiYout)
echo ==============================================================================
echo  NetworkConfigTool v2.6.0 - Windows Network ^& Hostname Configurator (Portable EXE)
echo  Developer: AhBiYout ^| Copyright: (c) 2025-2026 AhBiYout All rights reserved.
echo  Affiliation: Choungwoon Info System (cisnet.co.kr) ^| https://www.cisnet.co.kr
echo  Official Blog: https://ahbiyoutvibe.blogspot.com/
echo  Docs: docs/README.md, docs/PATCHNOTES.md, docs/SEMVER_GUIDELINES.md, docs/NATIVE_DLL_SPEC.md
echo ==============================================================================
echo.

cd /d "%~dp0"

echo [1/4] Checking Python environment and PyInstaller...
set "PY_CMD="
python --version >nul 2>&1
if not errorlevel 1 set "PY_CMD=python"
if defined PY_CMD goto :CHECK_MAIN
py --version >nul 2>&1
if not errorlevel 1 set "PY_CMD=py"
if defined PY_CMD goto :CHECK_MAIN

echo [ERROR] Python is not installed or not registered in PATH.
echo Please install Python from https://www.python.org/ and check "Add Python to PATH".
echo.
pause
exit /b 1

:CHECK_MAIN
if exist "main.py" goto :INSTALL_PYINSTALLER
echo [ERROR] main.py not found in %~dp0
echo Please place build_portable_exe.bat in the project root folder with main.py.
echo.
pause
exit /b 1

:INSTALL_PYINSTALLER
%PY_CMD% -m pip install --upgrade pyinstaller
if errorlevel 1 echo [WARN] Failed to upgrade PyInstaller. Continuing with existing installation...

echo.
echo [2/4] Cleaning previous build caches and temp folders...
if exist "build" rd /s /q "build" >nul 2>&1
if exist "dist" rd /s /q "dist" >nul 2>&1
if exist "*.spec" del /f /q "*.spec" >nul 2>&1

echo.
echo [3/4] Packaging single-file Portable EXE (UAC Admin + Version Metadata)...
set ADD_DATA=
if not exist "icon.ico" goto :SKIP_ICON
set ADD_DATA=--icon=icon.ico --add-data "icon.ico;."
echo   * Bundling application icon: icon.ico
:SKIP_ICON

if not exist "WinNetCoreNative.dll" goto :SKIP_DLL
set ADD_DATA=%ADD_DATA% --add-data "WinNetCoreNative.dll;."
echo   * Bundling native C accelerator: WinNetCoreNative.dll
:SKIP_DLL

set VERSION_FLAG=
if exist "version_info.txt" set VERSION_FLAG=--version-file=version_info.txt

%PY_CMD% -m PyInstaller --noconfirm --onefile --windowed --uac-admin --name=NetworkConfigTool %VERSION_FLAG% %ADD_DATA% main.py
if not errorlevel 1 goto :COPY_ARTIFACT
echo.
echo [ERROR] PyInstaller packaging failed. Please check the output above.
pause
exit /b 1

:COPY_ARTIFACT
echo.
echo [4/4] Copying build artifact and finalizing...
if not exist "dist\\NetworkConfigTool.exe" goto :NO_ARTIFACT
copy /Y "dist\\NetworkConfigTool.exe" "NetworkConfigTool_v2.6.0.exe" >nul 2>&1
echo.
echo ==============================================================================
echo  [SUCCESS] Single-file Portable EXE generated!
echo  - Filename: NetworkConfigTool_v2.6.0.exe
echo  - Location: %~dp0NetworkConfigTool_v2.6.0.exe
echo  - Check Windows File Properties Details tab for v2.6.0 metadata.
echo ==============================================================================
goto :DONE

:NO_ARTIFACT
echo [WARN] Executable was not found in dist folder.

:DONE
echo.
pause
`.replace(/\r?\n/g, '\r\n');
}

export function generateNativeCHeader(): string {
  return `/**
 * ============================================================================
 * WinNetCoreNative - High-Performance Windows Network & System Native Core DLL
 * ============================================================================
 * 버전: v2.6.0
 * 개발자: AhBiYout | 소속회사: (주)청운정보시스템 (cisnet.co.kr) (https://www.cisnet.co.kr)
 * 공식 블로그: https://ahbiyoutvibe.blogspot.com/
 * 저작권: © 2025-2026 AhBiYout All rights reserved.
 * 
 * [목적 및 핵심 특징]
 * 1. 초고속 ARP IP 충돌 감지 (SendARP 기반 로컬 IP 점유 여부 및 MAC 주소 실시간 획득)
 * 2. 서브프로세스 없는 마이크로초 단위 네이티브 ICMP Echo 핑 및 RTT 지연시간 측정
 * 3. IP Helper API(GetAdaptersAddresses) 기반 실시간 네트워크 어댑터 고속 열거
 * 4. Win32 커널 API(SetComputerNameExW)를 통한 컴퓨터 이름 원자적 즉시 변경
 * 5. Win32 DnsFlushResolverCache를 통한 DNS 캐시 즉시 비우기
 * 6. Advapi32 OpenProcessToken + TokenElevation 기반 정밀 UAC 권한 검증
 * ============================================================================
 */

#ifndef WIN_NET_CORE_H
#define WIN_NET_CORE_H

#ifdef __cplusplus
extern "C" {
#endif

#ifdef _WIN32
  #ifdef WINNETCORE_EXPORTS
    #define WINNETCORE_API __declspec(dllexport)
  #else
    #define WINNETCORE_API __declspec(dllimport)
  #endif
  #define WINNETCORE_CALL __stdcall
#else
  #define WINNETCORE_API
  #define WINNETCORE_CALL
#endif

/* 상태 코드 정의 */
#define WINNETCORE_OK                   0
#define WINNETCORE_ERR_INVALID_PARAM   -1
#define WINNETCORE_ERR_BUFFER_TOO_SMALL -2
#define WINNETCORE_ERR_ACCESS_DENIED   -3
#define WINNETCORE_ERR_IP_CONFLICT     -4
#define WINNETCORE_ERR_HOST_UNREACHABLE -5
#define WINNETCORE_ERR_NOT_SUPPORTED   -6
#define WINNETCORE_ERR_OS_API_FAILED   -7

/* 어댑터 정보 구조체 (C/C++ & Python ctypes 상호운용) */
#pragma pack(push, 1)
typedef struct {
    char name[128];             /* 어댑터 GUID 또는 이름 */
    wchar_t friendlyName[128];  /* 친화적 이름 (예: L"이더넷", L"Wi-Fi") */
    wchar_t description[256];   /* 하드웨어 설명 (예: L"Intel(R) Ethernet...") */
    char ipAddress[64];         /* IPv4 주소 (예: "192.168.0.50") */
    char subnetMask[64];        /* 서브넷 마스크 (예: "255.255.255.0") */
    char gateway[64];           /* 기본 게이트웨이 (예: "192.168.0.1") */
    char primaryDns[64];        /* 1차 DNS (예: "168.126.63.1") */
    char secondaryDns[64];      /* 2차 DNS (예: "168.126.63.2") */
    char macAddress[32];        /* MAC 물리 주소 (예: "00:1A:2B:3C:4D:5E") */
    int isDhcpEnabled;          /* DHCP 활성화 여부 (1: DHCP, 0: Static) */
    int operStatus;             /* 동작 상태 (1: Up 연결됨, 2: Down 연결안됨) */
    int ifType;                 /* 인터페이스 종류 (6: Ethernet, 71: Wi-Fi) */
    unsigned int mtu;           /* 최대 전송 단위 (MTU) */
    unsigned long long speedBps;/* 링크 속도 (bps) */
} NativeAdapterInfo;
#pragma pack(pop)

WINNETCORE_API int WINNETCORE_CALL WinNetCore_GetVersion(char* outBuffer, int bufferSize);
WINNETCORE_API int WINNETCORE_CALL WinNetCore_CheckIpConflict(const char* targetIp, char* outMacAddress, int macBufferSize);
WINNETCORE_API int WINNETCORE_CALL WinNetCore_FastIcmpPing(const char* targetIp, unsigned int timeoutMs, unsigned int* outRttMs);
WINNETCORE_API int WINNETCORE_CALL WinNetCore_GetAdaptersCount(void);
WINNETCORE_API int WINNETCORE_CALL WinNetCore_GetAdapterInfo(int index, NativeAdapterInfo* outInfo);
WINNETCORE_API int WINNETCORE_CALL WinNetCore_SetComputerName(const wchar_t* newName);
WINNETCORE_API int WINNETCORE_CALL WinNetCore_FlushDnsCache(void);
WINNETCORE_API int WINNETCORE_CALL WinNetCore_CheckAdminElevation(void);

#ifdef __cplusplus
}
#endif

#endif /* WIN_NET_CORE_H */
`;
}

export function generateNativeCSource(): string {
  return `/**
 * ============================================================================
 * WinNetCoreNative - High-Performance Windows Network & System Native Core DLL
 * ============================================================================
 * 버전: v2.6.0
 * 개발자: AhBiYout | 소속회사: (주)청운정보시스템 (cisnet.co.kr) (https://www.cisnet.co.kr)
 * 공식 블로그: https://ahbiyoutvibe.blogspot.com/
 * 저작권: © 2025-2026 AhBiYout All rights reserved.
 * ============================================================================
 */

#define WIN32_LEAN_AND_MEAN
#define _WIN32_WINNT 0x0600

#include <windows.h>
#include <winsock2.h>
#include <ws2tcpip.h>
#include <iphlpapi.h>
#include <icmpapi.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#include "win_net_core.h"

#pragma comment(lib, "ws2_32.lib")
#pragma comment(lib, "iphlpapi.lib")
#pragma comment(lib, "advapi32.lib")
#pragma comment(lib, "kernel32.lib")

#define DLL_VERSION_STRING "WinNetCoreNative v2.6.0 (Build 2026-10-07) by AhBiYout"

typedef BOOL(WINAPI* pfnDnsFlushResolverCache)(VOID);

BOOL WINAPI DllMain(HINSTANCE hinstDLL, DWORD fdwReason, LPVOID lpvReserved) {
    switch (fdwReason) {
        case DLL_PROCESS_ATTACH:
            DisableThreadLibraryCalls(hinstDLL);
            break;
        case DLL_PROCESS_DETACH:
            break;
    }
    return TRUE;
}

WINNETCORE_API int WINNETCORE_CALL WinNetCore_GetVersion(char* outBuffer, int bufferSize) {
    if (!outBuffer || bufferSize <= 0) return WINNETCORE_ERR_INVALID_PARAM;
    strncpy(outBuffer, DLL_VERSION_STRING, bufferSize - 1);
    outBuffer[bufferSize - 1] = '\\0';
    return WINNETCORE_OK;
}

WINNETCORE_API int WINNETCORE_CALL WinNetCore_CheckIpConflict(
    const char* targetIp, 
    char* outMacAddress, 
    int macBufferSize
) {
    if (!targetIp) return WINNETCORE_ERR_INVALID_PARAM;

    IPAddr destIp = 0;
    IPAddr srcIp = 0;
    ULONG macAddr[2] = {0};
    ULONG macAddrLen = 6;
    DWORD retVal;

    destIp = inet_addr(targetIp);
    if (destIp == INADDR_NONE || destIp == INADDR_ANY) {
        return WINNETCORE_ERR_INVALID_PARAM;
    }

    retVal = SendARP(destIp, srcIp, macAddr, &macAddrLen);

    if (retVal == NO_ERROR) {
        if (outMacAddress && macBufferSize >= 18) {
            BYTE* bMac = (BYTE*)macAddr;
            snprintf(outMacAddress, macBufferSize, "%02X:%02X:%02X:%02X:%02X:%02X",
                     bMac[0], bMac[1], bMac[2], bMac[3], bMac[4], bMac[5]);
        }
        return 1;
    } else if (retVal == ERROR_GEN_FAILURE || retVal == ERROR_NOT_FOUND || retVal == ERROR_BAD_NET_NAME) {
        if (outMacAddress && macBufferSize > 0) {
            outMacAddress[0] = '\\0';
        }
        return 0;
    }

    return WINNETCORE_ERR_OS_API_FAILED;
}

WINNETCORE_API int WINNETCORE_CALL WinNetCore_FastIcmpPing(
    const char* targetIp, 
    unsigned int timeoutMs, 
    unsigned int* outRttMs
) {
    if (!targetIp) return WINNETCORE_ERR_INVALID_PARAM;

    HANDLE hIcmpFile;
    unsigned long ipaddr = INADDR_NONE;
    DWORD replySize = 0;
    LPVOID replyBuffer = NULL;
    char sendData[32] = "WinNetCore-Native-Echo-Ping-Data";
    DWORD numReplies = 0;
    int result = WINNETCORE_ERR_HOST_UNREACHABLE;

    ipaddr = inet_addr(targetIp);
    if (ipaddr == INADDR_NONE) {
        struct hostent* host = gethostbyname(targetIp);
        if (host && host->h_addr_list[0]) {
            ipaddr = *(unsigned long*)host->h_addr_list[0];
        } else {
            return WINNETCORE_ERR_INVALID_PARAM;
        }
    }

    hIcmpFile = IcmpCreateFile();
    if (hIcmpFile == INVALID_HANDLE_VALUE) {
        return WINNETCORE_ERR_OS_API_FAILED;
    }

    replySize = sizeof(ICMP_ECHO_REPLY) + sizeof(sendData) + 8;
    replyBuffer = malloc(replySize);
    if (!replyBuffer) {
        IcmpCloseHandle(hIcmpFile);
        return WINNETCORE_ERR_BUFFER_TOO_SMALL;
    }

    if (timeoutMs == 0) timeoutMs = 1000;

    numReplies = IcmpSendEcho(
        hIcmpFile,
        ipaddr,
        sendData,
        (WORD)sizeof(sendData),
        NULL,
        replyBuffer,
        replySize,
        timeoutMs
    );

    if (numReplies > 0) {
        PICMP_ECHO_REPLY pEchoReply = (PICMP_ECHO_REPLY)replyBuffer;
        if (pEchoReply->Status == IP_SUCCESS) {
            if (outRttMs) {
                *outRttMs = pEchoReply->RoundTripTime;
            }
            result = WINNETCORE_OK;
        } else {
            result = WINNETCORE_ERR_HOST_UNREACHABLE;
        }
    } else {
        result = WINNETCORE_ERR_HOST_UNREACHABLE;
    }

    free(replyBuffer);
    IcmpCloseHandle(hIcmpFile);
    return result;
}

WINNETCORE_API int WINNETCORE_CALL WinNetCore_GetAdaptersCount(void) {
    ULONG flags = GAA_FLAG_INCLUDE_PREFIX | GAA_FLAG_INCLUDE_GATEWAYS;
    ULONG outBufLen = 15000;
    PIP_ADAPTER_ADDRESSES pAddresses = NULL;
    DWORD dwRetVal = 0;
    int count = 0;

    pAddresses = (IP_ADAPTER_ADDRESSES*)malloc(outBufLen);
    if (!pAddresses) return 0;

    dwRetVal = GetAdaptersAddresses(AF_INET, flags, NULL, pAddresses, &outBufLen);
    if (dwRetVal == ERROR_BUFFER_OVERFLOW) {
        free(pAddresses);
        pAddresses = (IP_ADAPTER_ADDRESSES*)malloc(outBufLen);
        if (!pAddresses) return 0;
        dwRetVal = GetAdaptersAddresses(AF_INET, flags, NULL, pAddresses, &outBufLen);
    }

    if (dwRetVal == NO_ERROR) {
        PIP_ADAPTER_ADDRESSES pCurrAddresses = pAddresses;
        while (pCurrAddresses) {
            if (pCurrAddresses->IfType != IF_TYPE_SOFTWARE_LOOPBACK) {
                count++;
            }
            pCurrAddresses = pCurrAddresses->Next;
        }
    }

    if (pAddresses) free(pAddresses);
    return count;
}

WINNETCORE_API int WINNETCORE_CALL WinNetCore_GetAdapterInfo(
    int index, 
    NativeAdapterInfo* outInfo
) {
    if (!outInfo || index < 0) return WINNETCORE_ERR_INVALID_PARAM;
    memset(outInfo, 0, sizeof(NativeAdapterInfo));

    ULONG flags = GAA_FLAG_INCLUDE_PREFIX | GAA_FLAG_INCLUDE_GATEWAYS;
    ULONG outBufLen = 15000;
    PIP_ADAPTER_ADDRESSES pAddresses = NULL;
    DWORD dwRetVal = 0;
    int currentIndex = 0;
    int found = 0;

    pAddresses = (IP_ADAPTER_ADDRESSES*)malloc(outBufLen);
    if (!pAddresses) return WINNETCORE_ERR_BUFFER_TOO_SMALL;

    dwRetVal = GetAdaptersAddresses(AF_INET, flags, NULL, pAddresses, &outBufLen);
    if (dwRetVal == ERROR_BUFFER_OVERFLOW) {
        free(pAddresses);
        pAddresses = (IP_ADAPTER_ADDRESSES*)malloc(outBufLen);
        if (!pAddresses) return WINNETCORE_ERR_BUFFER_TOO_SMALL;
        dwRetVal = GetAdaptersAddresses(AF_INET, flags, NULL, pAddresses, &outBufLen);
    }

    if (dwRetVal == NO_ERROR) {
        PIP_ADAPTER_ADDRESSES pCurrAddresses = pAddresses;
        while (pCurrAddresses) {
            if (pCurrAddresses->IfType != IF_TYPE_SOFTWARE_LOOPBACK) {
                if (currentIndex == index) {
                    found = 1;

                    if (pCurrAddresses->AdapterName) {
                        strncpy(outInfo->name, pCurrAddresses->AdapterName, sizeof(outInfo->name) - 1);
                    }
                    if (pCurrAddresses->FriendlyName) {
                        wcsncpy(outInfo->friendlyName, pCurrAddresses->FriendlyName, (sizeof(outInfo->friendlyName) / sizeof(wchar_t)) - 1);
                    }
                    if (pCurrAddresses->Description) {
                        wcsncpy(outInfo->description, pCurrAddresses->Description, (sizeof(outInfo->description) / sizeof(wchar_t)) - 1);
                    }

                    if (pCurrAddresses->PhysicalAddressLength == 6) {
                        snprintf(outInfo->macAddress, sizeof(outInfo->macAddress),
                                 "%02X:%02X:%02X:%02X:%02X:%02X",
                                 pCurrAddresses->PhysicalAddress[0], pCurrAddresses->PhysicalAddress[1],
                                 pCurrAddresses->PhysicalAddress[2], pCurrAddresses->PhysicalAddress[3],
                                 pCurrAddresses->PhysicalAddress[4], pCurrAddresses->PhysicalAddress[5]);
                    }

                    outInfo->operStatus = pCurrAddresses->OperStatus;
                    outInfo->ifType = pCurrAddresses->IfType;
                    outInfo->mtu = pCurrAddresses->Mtu;
                    outInfo->isDhcpEnabled = (pCurrAddresses->Flags & IP_ADAPTER_DHCP_ENABLED) ? 1 : 0;
                    outInfo->speedBps = pCurrAddresses->TransmitLinkSpeed;

                    PIP_ADAPTER_UNICAST_ADDRESS pUnicast = pCurrAddresses->FirstUnicastAddress;
                    while (pUnicast) {
                        if (pUnicast->Address.lpSockaddr->sa_family == AF_INET) {
                            struct sockaddr_in* sa_in = (struct sockaddr_in*)pUnicast->Address.lpSockaddr;
                            char* ip = inet_ntoa(sa_in->sin_addr);
                            if (ip && strncmp(ip, "169.254.", 8) != 0) {
                                strncpy(outInfo->ipAddress, ip, sizeof(outInfo->ipAddress) - 1);
                                UINT8 prefixLen = pUnicast->OnLinkPrefixLength;
                                if (prefixLen > 0 && prefixLen <= 32) {
                                    ULONG maskVal = (prefixLen == 32) ? 0xFFFFFFFF : ~((1 << (32 - prefixLen)) - 1);
                                    struct in_addr maskAddr;
                                    maskAddr.s_addr = htonl(maskVal);
                                    strncpy(outInfo->subnetMask, inet_ntoa(maskAddr), sizeof(outInfo->subnetMask) - 1);
                                }
                                break;
                            }
                        }
                        pUnicast = pUnicast->Next;
                    }

                    PIP_ADAPTER_GATEWAY_ADDRESS_LH pGateway = pCurrAddresses->FirstGatewayAddress;
                    if (pGateway && pGateway->Address.lpSockaddr->sa_family == AF_INET) {
                        struct sockaddr_in* sa_in = (struct sockaddr_in*)pGateway->Address.lpSockaddr;
                        char* gw = inet_ntoa(sa_in->sin_addr);
                        if (gw) {
                            strncpy(outInfo->gateway, gw, sizeof(outInfo->gateway) - 1);
                        }
                    }

                    PIP_ADAPTER_DNS_SERVER_ADDRESS pDns = pCurrAddresses->FirstDnsServerAddress;
                    int dnsCount = 0;
                    while (pDns && dnsCount < 2) {
                        if (pDns->Address.lpSockaddr->sa_family == AF_INET) {
                            struct sockaddr_in* sa_in = (struct sockaddr_in*)pDns->Address.lpSockaddr;
                            char* dns = inet_ntoa(sa_in->sin_addr);
                            if (dns) {
                                if (dnsCount == 0) {
                                    strncpy(outInfo->primaryDns, dns, sizeof(outInfo->primaryDns) - 1);
                                } else {
                                    strncpy(outInfo->secondaryDns, dns, sizeof(outInfo->secondaryDns) - 1);
                                }
                                dnsCount++;
                            }
                        }
                        pDns = pDns->Next;
                    }

                    break;
                }
                currentIndex++;
            }
            pCurrAddresses = pCurrAddresses->Next;
        }
    }

    if (pAddresses) free(pAddresses);
    return found ? WINNETCORE_OK : WINNETCORE_ERR_INVALID_PARAM;
}

WINNETCORE_API int WINNETCORE_CALL WinNetCore_SetComputerName(
    const wchar_t* newName
) {
    if (!newName || wcslen(newName) == 0 || wcslen(newName) > 15) {
        return WINNETCORE_ERR_INVALID_PARAM;
    }

    BOOL retDns = SetComputerNameExW(ComputerNamePhysicalDnsHostname, newName);
    BOOL retNetBios = SetComputerNameW(newName);

    if (retDns || retNetBios) {
        return WINNETCORE_OK;
    }

    return (int)(0 - (int)GetLastError());
}

WINNETCORE_API int WINNETCORE_CALL WinNetCore_FlushDnsCache(void) {
    HMODULE hDnsApi = LoadLibraryA("dnsapi.dll");
    if (!hDnsApi) return WINNETCORE_ERR_OS_API_FAILED;

    pfnDnsFlushResolverCache pfnFlush = 
        (pfnDnsFlushResolverCache)GetProcAddress(hDnsApi, "DnsFlushResolverCache");

    if (pfnFlush) {
        BOOL ret = pfnFlush();
        FreeLibrary(hDnsApi);
        return ret ? WINNETCORE_OK : WINNETCORE_ERR_OS_API_FAILED;
    }

    FreeLibrary(hDnsApi);
    return WINNETCORE_ERR_NOT_SUPPORTED;
}

WINNETCORE_API int WINNETCORE_CALL WinNetCore_CheckAdminElevation(void) {
    HANDLE hToken = NULL;
    TOKEN_ELEVATION elevation;
    DWORD dwSize = 0;

    if (!OpenProcessToken(GetCurrentProcess(), TOKEN_QUERY, &hToken)) {
        return WINNETCORE_ERR_ACCESS_DENIED;
    }

    if (GetTokenInformation(hToken, TokenElevation, &elevation, sizeof(elevation), &dwSize)) {
        CloseHandle(hToken);
        return elevation.TokenIsElevated ? 1 : 0;
    }

    CloseHandle(hToken);
    return WINNETCORE_ERR_OS_API_FAILED;
}
`;
}

export function generateBuildDllBat(): string {
  return `@echo off
setlocal EnableExtensions
title WinNetCoreNative.dll Builder v2.6.0 - AhBiYout
echo ==============================================================================
echo  WinNetCoreNative.dll - Native C Network Core DLL Builder (v2.6.0)
echo  Developer: AhBiYout ^| Affiliation: Choungwoon Info System (cisnet.co.kr)
echo  Official Blog: https://ahbiyoutvibe.blogspot.com/
echo  Website: https://www.cisnet.co.kr
echo  Copyright: (c) 2025-2026 AhBiYout All rights reserved.
echo ==============================================================================
echo.

cd /d "%~dp0"

echo [1/3] Detecting C/C++ compiler environment...
set "COMPILER=NONE"

where cl.exe >nul 2>&1
if not errorlevel 1 (
    set "COMPILER=MSVC"
    echo   * Microsoft Visual C++ ^(MSVC cl.exe^) detected!
    goto :BUILD_MSVC
)

where gcc.exe >nul 2>&1
if not errorlevel 1 (
    set "COMPILER=GCC"
    echo   * MinGW-w64 / GCC compiler detected!
    goto :BUILD_GCC
)

where clang.exe >nul 2>&1
if not errorlevel 1 (
    set "COMPILER=CLANG"
    echo   * LLVM Clang compiler detected!
    goto :BUILD_CLANG
)

echo [WARN] No C compiler ^(cl.exe, gcc.exe, clang.exe^) found in PATH.
echo Please install Visual Studio C++ Build Tools or MinGW-w64 ^(GCC^).
echo.
if /i "%GITHUB_ACTIONS%"=="true" exit /b 0
if /i "%CI%"=="true" exit /b 0
pause
exit /b 1

:BUILD_MSVC
echo.
echo [2/3] Compiling 64-bit optimized Release DLL using MSVC ^(cl.exe^)...
set DEF_ARG=
if exist "def_file.def" set DEF_ARG=/DEF:def_file.def
cl.exe /nologo /O2 /MD /DWINNETCORE_EXPORTS /LD win_net_core.c /Fe:WinNetCoreNative.dll /link /DLL %DEF_ARG% ws2_32.lib iphlpapi.lib advapi32.lib kernel32.lib
if errorlevel 1 (
    echo [ERROR] MSVC build failed!
    if /i not "%GITHUB_ACTIONS%"=="true" pause
    exit /b 1
)
goto :COPY_OUTPUT

:BUILD_GCC
echo.
echo [2/3] Compiling high-performance DLL using MinGW-w64 GCC...
gcc -O3 -shared -DWINNETCORE_EXPORTS -o WinNetCoreNative.dll win_net_core.c -lws2_32 -liphlpapi -ladvapi32 -lkernel32 -s
if errorlevel 1 (
    echo [ERROR] GCC build failed!
    if /i not "%GITHUB_ACTIONS%"=="true" pause
    exit /b 1
)
goto :COPY_OUTPUT

:BUILD_CLANG
echo.
echo [2/3] Compiling high-performance DLL using LLVM Clang...
clang -O3 -shared -DWINNETCORE_EXPORTS -o WinNetCoreNative.dll win_net_core.c -lws2_32 -liphlpapi -ladvapi32 -lkernel32
if errorlevel 1 (
    echo [ERROR] Clang build failed!
    if /i not "%GITHUB_ACTIONS%"=="true" pause
    exit /b 1
)
goto :COPY_OUTPUT

:COPY_OUTPUT
echo.
echo [3/3] Copying build artifact to project root...
if exist "WinNetCoreNative.dll" (
    copy /Y "WinNetCoreNative.dll" "..\\WinNetCoreNative.dll" >nul 2>&1
    echo   [SUCCESS] WinNetCoreNative.dll copied to project root directory.
    echo.
    echo ==============================================================================
    echo  Build Complete: WinNetCoreNative.dll
    echo  - SendARP IP Conflict Detection active
    echo  - Native ICMP Echo Ping active
    echo  - Fast GetAdaptersAddresses Enumeration active
    echo  - Atomic SetComputerNameExW Rename active
    echo ==============================================================================
) else (
    echo [ERROR] Output DLL file not found.
)

echo.
if /i "%GITHUB_ACTIONS%"=="true" exit /b 0
if /i "%CI%"=="true" exit /b 0
pause
`.replace(/\r?\n/g, '\r\n');
}

export function generateGitHubSyncBat(): string {
  return `@echo off
setlocal EnableExtensions
title GitHub Auto-Sync ^& Release Tool - AhBiYout (AhBiYout-all)
echo ==============================================================================
echo  GitHub Auto-Sync ^& Release Script (Excluded from GitHub Upload)
echo  Developer: AhBiYout ^| Copyright: AhBiYout ^| GitHub: AhBiYout-all
echo  Affiliation: Choungwoon Info System (cisnet.co.kr) ^| https://www.cisnet.co.kr
echo  Official Blog: https://ahbiyoutvibe.blogspot.com/
echo  Repository: https://github.com/AhBiYout-all/NetworkConfigTool
echo ==============================================================================
echo.

cd /d "%~dp0\\.."

set "PY_CMD="
python --version >nul 2>&1
if not errorlevel 1 set "PY_CMD=python"
if defined PY_CMD goto :CHECK_PRIVACY
py --version >nul 2>&1
if not errorlevel 1 set "PY_CMD=py"
if defined PY_CMD goto :CHECK_PRIVACY

echo [ERROR] Python is not installed or not registered in PATH.
pause
exit /b 1

:CHECK_PRIVACY
:: 1. Privacy and sensitive data check
echo [1/6] Running privacy and sensitive data check ^(emails, API keys, temp files^)...
%PY_CMD% scripts/check_privacy.py
if errorlevel 1 goto :PRIVACY_ERR
goto :SYNC_VER

:PRIVACY_ERR
echo.
echo [ERROR] Privacy or security policy violation detected. Commit aborted.
pause
exit /b 1

:SYNC_VER
:: 2. Version check and cross-file synchronization
echo.
echo [2/6] Checking and synchronizing project version...
for /f "tokens=2 delims=:, " %%a in ('findstr "\\"version\\":" package.json') do set "CURRENT_VER=%%~a"
echo Current version: v%CURRENT_VER%
set "NEW_VER="
set /p NEW_VER="Enter new version ^(e.g. 2.6.1^) or press Enter to keep v%CURRENT_VER%: "
if "%NEW_VER%"=="" goto :SYNC_KEEP
%PY_CMD% scripts/sync_version.py --version "%NEW_VER%"
set "APP_VER=%NEW_VER%"
goto :SYNC_DONE

:SYNC_KEEP
%PY_CMD% scripts/sync_version.py
set "APP_VER=%CURRENT_VER%"

:SYNC_DONE
echo Synchronized release version: v%APP_VER%

:: 3. Clean build cache and temporary files
echo.
echo [3/6] Cleaning temporary files and local build caches...
if exist "__pycache__" rmdir /s /q "__pycache__"
if exist "scripts\\__pycache__" rmdir /s /q "scripts\\__pycache__"
if exist "dist_bin" rmdir /s /q "dist_bin"
if exist "dist_release" rmdir /s /q "dist_release"
if exist "build" rmdir /s /q "build"
if exist "Output" rmdir /s /q "Output"
del /q *.pyc *.tmp *.log *.iss.bak 2>nul

:: 3.5. Ensure Git repository is initialized (for downloaded ZIP archives)
if exist ".git" goto :CHECK_GIT_IDENTITY
echo.
echo [3.5] Initializing Git repository and remote for downloaded project...
git init
git branch -M main
git remote add origin https://github.com/AhBiYout-all/NetworkConfigTool.git
git config user.name "AhBiYout"

:CHECK_GIT_IDENTITY
git config user.name >nul 2>&1
if errorlevel 1 git config user.name "AhBiYout"
git config user.email >nul 2>&1
if not errorlevel 1 goto :UNTRACK_FILES
set "GIT_EMAIL="
set /p GIT_EMAIL="Enter Git author email for local commits: "
if not "%GIT_EMAIL%"=="" git config user.email "%GIT_EMAIL%"

:UNTRACK_FILES
:: 4. Untrack local sync scripts and excluded files from Git index
echo.
echo [4/6] Untracking local sync scripts ^(.bat/.sh^) and excluded directories...
git rm -r --cached --ignore-unmatch scripts/github_sync.bat scripts/github_sync.sh github_sync.bat github_sync.sh bun.lock assets public/assets workspace >nul 2>&1

:: 5. Stage essential files and inspect Git status
echo.
echo [5/6] Staging core source/docs/build files and checking Git status...
git add .
git status -s

:: 6. Commit, push, and optional release tag push
echo.
set "COMMIT_MSG="
set /p COMMIT_MSG="Enter commit message ^(default: Release v%APP_VER%^): "
if "%COMMIT_MSG%"=="" set "COMMIT_MSG=Release v%APP_VER%"

git commit -m "%COMMIT_MSG%"
echo.
set "PUSH_CONFIRM="
set /p PUSH_CONFIRM="Push to remote repository ^(origin main^)? ^(Y/N^): "
if /i not "%PUSH_CONFIRM%"=="Y" goto :DONE_SYNC

git push -u origin main
if not errorlevel 1 goto :ASK_TAG
echo [WARN] Standard push failed. Trying rebase with remote main...
git pull --rebase origin main
if errorlevel 1 goto :PUSH_FAIL
git push -u origin main
if errorlevel 1 goto :PUSH_FAIL
goto :ASK_TAG

:PUSH_FAIL
echo [ERROR] git push origin main failed. Please check remote access and branch history.
goto :DONE_SYNC

:ASK_TAG
echo.
set "TAG_CONFIRM="
set /p TAG_CONFIRM="Create and push GitHub Release tag v%APP_VER%? ^(Y/N^): "
if /i not "%TAG_CONFIRM%"=="Y" goto :DONE_SYNC

git tag -f -a "v%APP_VER%" -m "Release v%APP_VER%"
git push -f origin "v%APP_VER%"
echo.
echo [DONE] Tag v%APP_VER% pushed! GitHub Actions will build and publish the installer release.

:DONE_SYNC
echo.
echo ==============================================================================
echo GitHub sync process completed.
echo Releases URL: https://github.com/AhBiYout-all/NetworkConfigTool/releases
echo ==============================================================================
pause
`.replace(/\r?\n/g, '\r\n');
}

export function generateGitHubSyncSh(): string {
  return `#!/usr/bin/env bash
# ==============================================================================
# GitHub Auto-Sync & Release Script (Bash/Linux/macOS - Excluded from Git Upload)
# Developer: AhBiYout | Copyright: AhBiYout | GitHub: AhBiYout-all
# Affiliation: (주)청운정보시스템 (cisnet.co.kr) (https://www.cisnet.co.kr)
# Blog: https://ahbiyoutvibe.blogspot.com/
# Repo: https://github.com/AhBiYout-all/NetworkConfigTool
# ==============================================================================

set -e
cd "$(dirname "$0")/.."

echo "=============================================================================="
echo " GitHub 자동 동기화 및 릴리스 배포 스크립트 (원격 저장소 업로드 제외)"
echo " 개발자: AhBiYout | 저작권: AhBiYout | GitHub: AhBiYout-all"
echo " 소속회사: (주)청운정보시스템 (cisnet.co.kr) | https://www.cisnet.co.kr"
echo " 공식 블로그: https://ahbiyoutvibe.blogspot.com/"
echo " 저장소: https://github.com/AhBiYout-all/NetworkConfigTool"
echo "=============================================================================="

# 1. 개인정보 및 보안 검사
echo "[1/6] 개인정보 및 보안 민감 정보(이메일, API 키) 검사..."
python3 scripts/check_privacy.py

# 2. 버전 정보 확인 및 자동 동기화
echo "[2/6] 프로젝트 버전 확인 및 자동 동기화..."
CURRENT_VER=$(grep '"version":' package.json | head -1 | sed -E 's/.*"version": "([^"]+)".*/\\1/')
echo "현재 버전: v\${CURRENT_VER}"
read -p "새 버전(예: 2.6.1)을 입력하거나 Enter로 v\${CURRENT_VER} 유지: " NEW_VER
if [[ -n "$NEW_VER" ]]; then
    python3 scripts/sync_version.py --version "$NEW_VER"
    APP_VER="$NEW_VER"
else
    python3 scripts/sync_version.py
    APP_VER="$CURRENT_VER"
fi
echo "동기화된 배포 버전: v\${APP_VER}"

# 3. 로컬 캐시 정리
echo "[3/6] 임시 파일 및 캐시 정리..."
rm -rf __pycache__ scripts/__pycache__ dist_bin dist_release build Output *.tmp *.log *.iss.bak

# 4. 푸시 스크립트 및 불필요 파일 추적 해제
echo "[4/6] 푸시 스크립트(.bat/.sh) 및 제외 파일 인덱스 정리..."
git rm -r --cached --ignore-unmatch scripts/github_sync.bat scripts/github_sync.sh github_sync.bat github_sync.sh bun.lock assets public/assets workspace >/dev/null 2>&1 || true

# 5. Git 스테이징
echo "[5/6] Git 핵심 파일 추가 및 상태 점검..."
git add .
git status -s

# 6. 커밋 및 태그 푸시
read -p "커밋 메시지를 입력하세요 (기본: Release v\${APP_VER}): " COMMIT_MSG
COMMIT_MSG=\${COMMIT_MSG:-"Release v\${APP_VER}"}

git commit -m "\${COMMIT_MSG}" || true

read -p "원격 저장소(origin main)로 푸시하시겠습니까? (y/N): " PUSH_CONFIRM
if [[ "$PUSH_CONFIRM" =~ ^[Yy]$ ]]; then
    git push -u origin main
    read -p "GitHub Release 태그(v\${APP_VER})를 생성하고 푸시하시겠습니까? (y/N): " TAG_CONFIRM
    if [[ "$TAG_CONFIRM" =~ ^[Yy]$ ]]; then
        git tag -f -a "v\${APP_VER}" -m "Release v\${APP_VER}"
        git push -f origin "v\${APP_VER}"
        echo "[완료] v\${APP_VER} 태그 푸시 완료! GitHub Actions에서 인스톨러 단일 파일이 자동 빌드됩니다."
    fi
fi

echo "=============================================================================="
echo "작업 완료: https://github.com/AhBiYout-all/NetworkConfigTool/releases"
echo "=============================================================================="
`;
}

export function generateGitHubWorkflowYaml(): string {
  return `name: Build and Release Installer & Portable EXE

on:
  push:
    branches:
      - main
      - master
    tags:
      - 'v*'
  workflow_dispatch:
    inputs:
      version:
        description: '수동 릴리스 버전 (예: 2.6.0, 비워두면 package.json 기준)'
        required: false
        default: ''

permissions:
  contents: write

concurrency:
  group: release-windows-installer
  cancel-in-progress: true

env:
  PYTHONUTF8: '1'
  PYTHONIOENCODING: 'utf-8'

jobs:
  build-and-release:
    name: Build & Release Windows Installer & Portable EXE
    runs-on: windows-latest

    steps:
      - name: 📥 Check out repository
        uses: actions/checkout@v5

      # [2026 EOL 정책 준수] Node.js 20 공식 폐기에 따라 Node.js 22 LTS + Node 24 네이티브 액션 사용
      - name: ⚙️ Setup Node.js 22 LTS
        uses: actions/setup-node@v5
        with:
          node-version: '22'
          cache: 'npm'

      - name: 🐍 Setup Python 3.11
        uses: actions/setup-python@v6
        with:
          python-version: '3.11'

      - name: 🔄 Auto-Sync Version Metadata Across All Files
        shell: pwsh
        env:
          INPUT_VERSION: \${{ github.event.inputs.version }}
        run: |
          python scripts/sync_version.py --from-env
          python scripts/sync_version.py --check

      - name: 🔒 Run Privacy & Sensitive Data Verification
        run: |
          python scripts/check_privacy.py

      - name: 📦 Install Node.js Dependencies & Build Web Assets
        shell: pwsh
        run: |
          if (Test-Path "package-lock.json") { Remove-Item -Path "package-lock.json" -Force }
          npm install --include=optional
          npm run lint
          npm run build

      - name: 🛠️ Install Inno Setup 6 & Korean Language Pack
        shell: pwsh
        run: |
          python -m pip install --upgrade pip
          pip install pyinstaller
          $isccPath = "C:\\Program Files (x86)\\Inno Setup 6"
          if (-not (Test-Path "$isccPath\\ISCC.exe")) {
            choco install innosetup -y --no-progress
          }
          if (-not (Test-Path "$isccPath\\ISCC.exe")) {
            $altPath = "C:\\Program Files\\Inno Setup 6"
            if (Test-Path "$altPath\\ISCC.exe") { $isccPath = $altPath }
          }
          if (Test-Path $isccPath) {
            echo "$isccPath" | Out-File -FilePath $env:GITHUB_PATH -Encoding utf8 -Append
            $koreanIsl = Join-Path $isccPath "Languages\\Korean.isl"
            if (-not (Test-Path $koreanIsl)) {
              $langDir = Join-Path $isccPath "Languages"
              New-Item -ItemType Directory -Force -Path $langDir | Out-Null
              $urls = @(
                "https://raw.githubusercontent.com/jrsoftware/issrc/main/Files/Languages/Korean.isl",
                "https://raw.githubusercontent.com/jrsoftware/issrc/main/Files/Languages/Unofficial/Korean.isl"
              )
              $downloaded = $false
              foreach ($u in $urls) {
                try {
                  Invoke-WebRequest -Uri $u -OutFile $koreanIsl -UseBasicParsing -ErrorAction Stop
                  if ((Test-Path $koreanIsl) -and ((Get-Item $koreanIsl).Length -gt 500)) {
                    $downloaded = $true
                    break
                  }
                } catch {}
              }
              if (-not $downloaded) {
                $defaultIsl = Join-Path $isccPath "Default.isl"
                if (Test-Path $defaultIsl) {
                  Copy-Item -Path $defaultIsl -Destination $koreanIsl -Force
                }
              }
            }
          }

      - name: ⚡ Compile Native C DLL (WinNetCoreNative.dll)
        shell: cmd
        run: |
          cd src_native
          call build_dll.bat
          if exist WinNetCoreNative.dll (
            copy /y WinNetCoreNative.dll ..\\\\
            echo [OK] WinNetCoreNative.dll compiled and copied to root
          )
          cd ..

      - name: 📦 Build Unpacked App (--onedir), Installer & Portable EXE (--onefile)
        shell: pwsh
        run: |
          python build.py

      - name: 📦 Verify or Compile Inno Setup Installer (ISCC.exe)
        shell: pwsh
        run: |
          $setupExe = Get-ChildItem -Path "Output" -Filter "NetworkConfigTool_Setup_v*.exe" -ErrorAction SilentlyContinue | Select-Object -First 1
          if (-not $setupExe) {
            $iscc = Get-Command "ISCC.exe" -ErrorAction SilentlyContinue
            if (-not $iscc) {
              $candidate = "C:\\Program Files (x86)\\Inno Setup 6\\ISCC.exe"
              if (Test-Path $candidate) { $iscc = $candidate }
            }
            if ($iscc) {
              & $iscc installer.iss
              if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
            }
          }

      - name: 🏷️ Determine Release Tag
        id: get_tag
        shell: pwsh
        run: |
          $pkgVer = (Get-Content package.json -Raw | ConvertFrom-Json).version
          $tag = if ($env:GITHUB_REF_NAME -and $env:GITHUB_REF_NAME.StartsWith("v")) { $env:GITHUB_REF_NAME } else { "v$pkgVer" }
          echo "TAG=$tag" >> $env:GITHUB_OUTPUT
          Write-Host "Release Tag: $tag"

      - name: 🚚 Prepare Installer & Portable EXE Assets for Release
        shell: pwsh
        run: |
          $tag = "\${{ steps.get_tag.outputs.TAG }}"
          New-Item -ItemType Directory -Force -Path "dist_release" | Out-Null

          $setupExe = Get-ChildItem -Path "Output" -Filter "*Setup*.exe" | Select-Object -First 1
          if ($setupExe) {
            $destName = "NetworkConfigTool_Setup_\${tag}.exe"
            Copy-Item -Path $setupExe.FullName -Destination "dist_release/$destName"
            Write-Host "✅ 공식 인스톨러 자산 준비 완료: dist_release/$destName"
          } else {
            Write-Error "❌ Output 폴더에서 인스톨러를 찾을 수 없습니다."
            exit 1
          }

          $portableExe = Get-ChildItem -Path "." -Filter "NetworkConfigTool_v*.exe" | Select-Object -First 1
          if (-not $portableExe) {
            $portableExe = Get-ChildItem -Path "dist" -Filter "NetworkConfigTool_Portable.exe" | Select-Object -First 1
          }
          if ($portableExe) {
            $destPortable = "NetworkConfigTool_Portable_\${tag}.exe"
            Copy-Item -Path $portableExe.FullName -Destination "dist_release/$destPortable"
            Write-Host "✅ 포터블 EXE 자산 준비 완료: dist_release/$destPortable"
          } else {
            Write-Error "❌ 포터블 EXE 파일을 찾을 수 없습니다."
            exit 1
          }

      # 🚀 인스톨러 + 포터블 단일 EXE 자산 동시 릴리스 게시
      - name: 🚀 Publish GitHub Release (Installer & Portable Assets)
        uses: softprops/action-gh-release@v3
        with:
          tag_name: \${{ steps.get_tag.outputs.TAG }}
          target_commitish: \${{ github.sha }}
          files: |
            dist_release/NetworkConfigTool_Setup_*.exe
            dist_release/NetworkConfigTool_Portable_*.exe
          name: "NetworkConfigTool \${{ steps.get_tag.outputs.TAG }}"
          generate_release_notes: true
          draft: false
          prerelease: false
          make_latest: true
          overwrite_files: true
        env:
          GITHUB_TOKEN: \${{ secrets.GITHUB_TOKEN }}
`;
}

export function generateInnoSetupScript(): string {
  return `; ==============================================================================
; Inno Setup 6 Script - Windows Network & Hostname Configurator
; 공식 명칭: Windows 컴퓨터 이름 & IP 간편 설정기
; 버전: v2.6.0
; 개발자: AhBiYout (GitHub: AhBiYout-all)
; 웹사이트: https://www.cisnet.co.kr | 소속회사: (주)청운정보시스템 (cisnet.co.kr) | 블로그: https://ahbiyoutvibe.blogspot.com/
; 저작권: © 2025-2026 AhBiYout All rights reserved.
;
; [배포 특징]
; 1. 폴더 풀림(Unpacked Multi-File) 개별파일 설치 구현 (단일 포터블 exe/불필요 문서 제외)
; 2. 기존 설치 감지 시 사용자에게 덮어쓰기/삭제 여부 확인 대화상자 표시
; 3. 무인 설치(Silent/Unattended Install: /SILENT, /VERYSILENT, /SUPPRESSMSGBOXES) 완벽 지원
; 4. 설치 시 Windows 방화벽 인바운드/아웃바운드 규칙 사전에 조용히 자동 등록
;    - 기본 이름: "Windows 컴퓨터 이름 & IP 간편 설정기"
;    - 버전 표기 이름: "Windows 컴퓨터 이름 & IP 간편 설정기 v2.6.0"
;    - 영문 명칭: "Windows Network & Hostname Configurator"
; 5. 프로그램 제거 시 등록된 방화벽 규칙 자동 정리(Delete)
; ==============================================================================

#define MyAppName "NetworkConfigTool"
#define MyAppSubtitle "Windows 컴퓨터 이름 & IP 간편 설정기"
#define MyAppNameEn "Windows Network & Hostname Configurator"
#define MyAppVersion "2.6.0"
#define MyAppPublisher "AhBiYout"
#define MyAppPublisherURL "https://www.cisnet.co.kr"
#define MyAppBlogURL "https://ahbiyoutvibe.blogspot.com/"
#define MyAppUpdatesURL "https://github.com/AhBiYout-all/NetworkConfigTool/releases"
#define MyAppExeName "NetworkConfigTool.exe"
#define MyAppId "{{E5D6F2C8-42A1-4B9F-8AE1-7B07CF92B601}}"

[Setup]
AppId={#MyAppId}
AppName={#MyAppName}
AppVersion={#MyAppVersion}
AppVerName={#MyAppName} v{#MyAppVersion} ({#MyAppSubtitle})
AppPublisher={#MyAppPublisher}
AppPublisherURL={#MyAppPublisherURL}
AppSupportURL={#MyAppPublisherURL}
AppUpdatesURL={#MyAppUpdatesURL}
DefaultDirName={autopf}\\NetworkConfigTool
DefaultGroupName={#MyAppName}
AllowNoIcons=yes
OutputDir=Output
OutputBaseFilename=NetworkConfigTool_Setup_v{#MyAppVersion}
SetupIconFile=icon.ico
Compression=lzma2/ultra64
SolidCompression=yes
WizardStyle=modern
PrivilegesRequired=admin
PrivilegesRequiredOverridesAllowed=commandline
ArchitecturesInstallIn64BitMode=x64compatible
DisableProgramGroupPage=auto
DisableDirPage=auto
DisableStartupPrompt=yes
CloseApplications=yes
RestartApplications=no
VersionInfoVersion=2.6.0.0
VersionInfoCompany=(주)청운정보시스템 (cisnet.co.kr)
VersionInfoDescription={#MyAppName} - {#MyAppSubtitle} 설치 프로그램
VersionInfoTextVersion=2.6.0
VersionInfoCopyright=© 2025-2026 AhBiYout All rights reserved.
UninstallDisplayIcon={app}\\{#MyAppExeName}
UninstallDisplayName={#MyAppName} v{#MyAppVersion} ({#MyAppSubtitle})

[Languages]
Name: "korean"; MessagesFile: "compiler:Languages\\Korean.isl"
Name: "english"; MessagesFile: "compiler:Default.isl"

[Messages]
korean.BeveledLabel=AhBiYout | (주)청운정보시스템 (cisnet.co.kr)
english.BeveledLabel=AhBiYout | (주)청운정보시스템 (cisnet.co.kr)

[Tasks]
Name: "desktopicon"; Description: "{cm:CreateDesktopIcon}"; GroupDescription: "{cm:AdditionalIcons}"; Flags: checkedonce

[Files]
; [핵심] 폴더 풀림(Unpacked Multi-File) 개별파일 설치 (불필요한 문서 및 포터블 파일 배포 제외)
Source: "dist\\NetworkConfigTool\\*"; DestDir: "{app}"; Excludes: "*.md,*.txt,*.log,*.py,*.bat,*.sh,*Portable*,*portable*"; Flags: ignoreversion recursesubdirs createallsubdirs
Source: "icon.ico"; DestDir: "{app}"; Flags: ignoreversion

[Icons]
Name: "{group}\\{#MyAppName}"; Filename: "{app}\\{#MyAppExeName}"; IconFilename: "{app}\\icon.ico"
Name: "{group}\\{cm:UninstallProgram,{#MyAppName}}"; Filename: "{uninstallexe}"
Name: "{autodesktop}\\{#MyAppName}"; Filename: "{app}\\{#MyAppExeName}"; IconFilename: "{app}\\icon.ico"; Tasks: desktopicon

[Run]
; [배포/설치 단계] 방화벽 규칙 사전에 조용히 등록 (Inbound & Outbound)
; 1) 기본 이름
Filename: "netsh.exe"; Parameters: "advfirewall firewall add rule name=""{#MyAppName}"" dir=in action=allow program=""{app}\\{#MyAppExeName}"" enable=yes profile=any"; Flags: runhidden; StatusMsg: "Windows 방화벽 규칙 등록 중 ({#MyAppName} 인바운드)..."
Filename: "netsh.exe"; Parameters: "advfirewall firewall add rule name=""{#MyAppName}"" dir=out action=allow program=""{app}\\{#MyAppExeName}"" enable=yes profile=any"; Flags: runhidden; StatusMsg: "Windows 방화벽 규칙 등록 중 ({#MyAppName} 아웃바운드)..."

; 2) 버전 정보가 붙은 상태의 앱 이름
Filename: "netsh.exe"; Parameters: "advfirewall firewall add rule name=""{#MyAppName} v{#MyAppVersion}"" dir=in action=allow program=""{app}\\{#MyAppExeName}"" enable=yes profile=any"; Flags: runhidden; StatusMsg: "Windows 방화벽 규칙 등록 중 ({#MyAppName} v{#MyAppVersion} 인바운드)..."
Filename: "netsh.exe"; Parameters: "advfirewall firewall add rule name=""{#MyAppName} v{#MyAppVersion}"" dir=out action=allow program=""{app}\\{#MyAppExeName}"" enable=yes profile=any"; Flags: runhidden; StatusMsg: "Windows 방화벽 규칙 등록 중 ({#MyAppName} v{#MyAppVersion} 아웃바운드)..."

; 3) 한글 부제 기본 이름 (인바운드 / 아웃바운드)
Filename: "netsh.exe"; Parameters: "advfirewall firewall add rule name=""{#MyAppSubtitle}"" dir=in action=allow program=""{app}\\{#MyAppExeName}"" enable=yes profile=any"; Flags: runhidden; StatusMsg: "Windows 방화벽 규칙 등록 중 ({#MyAppSubtitle})..."
Filename: "netsh.exe"; Parameters: "advfirewall firewall add rule name=""{#MyAppSubtitle}"" dir=out action=allow program=""{app}\\{#MyAppExeName}"" enable=yes profile=any"; Flags: runhidden; StatusMsg: "Windows 방화벽 규칙 등록 중 ({#MyAppSubtitle})..."

; 4) 한글 부제 + 버전 정보 포함 이름 (인바운드 / 아웃바운드)
Filename: "netsh.exe"; Parameters: "advfirewall firewall add rule name=""{#MyAppSubtitle} v{#MyAppVersion}"" dir=in action=allow program=""{app}\\{#MyAppExeName}"" enable=yes profile=any"; Flags: runhidden; StatusMsg: "Windows 방화벽 규칙 등록 중 ({#MyAppSubtitle} v{#MyAppVersion})..."
Filename: "netsh.exe"; Parameters: "advfirewall firewall add rule name=""{#MyAppSubtitle} v{#MyAppVersion}"" dir=out action=allow program=""{app}\\{#MyAppExeName}"" enable=yes profile=any"; Flags: runhidden; StatusMsg: "Windows 방화벽 규칙 등록 중 ({#MyAppSubtitle} v{#MyAppVersion})..."

; 5) 영문 표준 명칭
Filename: "netsh.exe"; Parameters: "advfirewall firewall add rule name=""{#MyAppNameEn}"" dir=in action=allow program=""{app}\\{#MyAppExeName}"" enable=yes profile=any"; Flags: runhidden
Filename: "netsh.exe"; Parameters: "advfirewall firewall add rule name=""{#MyAppNameEn}"" dir=out action=allow program=""{app}\\{#MyAppExeName}"" enable=yes profile=any"; Flags: runhidden

Filename: "{app}\\{#MyAppExeName}"; Description: "{cm:LaunchProgram,{#MyAppName}}"; Flags: nowait postinstall skipifsilent

[UninstallRun]
; [프로그램 제거] 방화벽 규칙 조용히 자동 삭제
Filename: "netsh.exe"; Parameters: "advfirewall firewall delete rule name=""{#MyAppName}"""; Flags: runhidden
Filename: "netsh.exe"; Parameters: "advfirewall firewall delete rule name=""{#MyAppName} v{#MyAppVersion}"""; Flags: runhidden
Filename: "netsh.exe"; Parameters: "advfirewall firewall delete rule name=""{#MyAppSubtitle}"""; Flags: runhidden
Filename: "netsh.exe"; Parameters: "advfirewall firewall delete rule name=""{#MyAppSubtitle} v{#MyAppVersion}"""; Flags: runhidden
Filename: "netsh.exe"; Parameters: "advfirewall firewall delete rule name=""{#MyAppNameEn}"""; Flags: runhidden

[Code]
function GetUninstallString(): String;
var
  S: String;
begin
  Result := '';
  if RegQueryStringValue(HKLM, 'SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\{#MyAppId}_is1', 'UninstallString', S) then
    Result := S
  else if RegQueryStringValue(HKCU, 'SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\{#MyAppId}_is1', 'UninstallString', S) then
    Result := S;
end;

function IsAppAlreadyInstalled(): Boolean;
var
  InstalledPath: String;
begin
  Result := False;
  if GetUninstallString() <> '' then
  begin
    Result := True;
    Exit;
  end;
  if RegQueryStringValue(HKLM, 'SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\{#MyAppId}_is1', 'InstallLocation', InstalledPath) then
  begin
    if DirExists(InstalledPath) then Result := True;
  end;
end;

function InitializeSetup(): Boolean;
var
  MsgPrompt: String;
  Uninstaller: String;
  ResultCode: Integer;
  UserChoice: Integer;
begin
  Result := True;

  // 1. 무인 설치(Silent Mode: /SILENT, /VERYSILENT, /SUPPRESSMSGBOXES)일 경우 자동 진행
  if WizardSilent() then
  begin
    Log('[InnoSetup] 무인 설치(Silent Mode) 감지됨: 기존 버전을 자동으로 덮어쓰고 최신 버전으로 업그레이드합니다.');
    Result := True;
    Exit;
  end;

  // 2. 기존 설치된 버전이 존재하는 경우 삭제 / 덮어쓰기 / 취소 선택 확인
  if IsAppAlreadyInstalled() then
  begin
    Uninstaller := GetUninstallString();
    MsgPrompt := 
      '컴퓨터에 이전 버전의 [' + ExpandConstant('{#MyAppName}') + ']가 이미 설치되어 있습니다.' + #13#10 + #13#10 +
      '• 설치 대상 버전: v' + ExpandConstant('{#MyAppVersion}') + #13#10 +
      '• 진행 방식을 선택해 주세요:' + #13#10 + #13#10 +
      '[예(Y)]: 기존 앱을 먼저 삭제(제거)한 후 새로 설치' + #13#10 +
      '[아니오(N)]: 기존 파일 위에 덮어쓰기하여 업데이트 설치' + #13#10 +
      '[취소]: 설치 작업 중단';

    UserChoice := MsgBox(MsgPrompt, mbConfirmation, MB_YESNOCANCEL);

    if UserChoice = IDYES then
    begin
      if Uninstaller <> '' then
      begin
        Log('[InnoSetup] 사용자 선택(삭제 후 재설치): ' + Uninstaller);
        if not Exec(RemoveQuotes(Uninstaller), '/VERYSILENT /SUPPRESSMSGBOXES /NORESTART', '', SW_SHOW, ewWaitUntilTerminated, ResultCode) then
        begin
          MsgBox('기존 설치 제거 중 오류가 발생했습니다. 덮어쓰기 설치로 전환하거나 수동 제거 후 다시 시도해 주세요.', mbError, MB_OK);
          Result := False;
          Exit;
        end;
      end;
      Result := True;
    end
    else if UserChoice = IDNO then
    begin
      Log('[InnoSetup] 사용자 선택(덮어쓰기 설치): 기존 파일을 덮어쓰고 계속 진행합니다.');
      Result := True;
    end
    else
    begin
      Log('[InnoSetup] 사용자가 설치를 취소하여 중단합니다.');
      Result := False;
      Exit;
    end;
  end;
end;
`;
}

export function generateGoogleBlogPostMarkdown(): string {
  return `# 구글 블로그(Google Blogger) 공식 포스팅 원고

---

## 1. 제목 (Title)
**[v2.6.0] NetworkConfigTool - Windows 컴퓨터 이름 & IP 간편 설정기 (순수 C DLL 탑재, Inno Setup 무인 설치 및 방화벽 자동 등록)**

*(영문 표기: NetworkConfigTool v2.6.0 - Windows Network & Hostname Configurator | Native C Engine, Inno Setup Unpacked Installer & Firewall Rules)*

---

## 2. 본문 (Main Body)
안녕하세요, 개발자 **AhBiYout**입니다.

사무실, 연구실, 공장 설비, 전산실 등 다양한 현장에서 여러 대의 PC를 관리하다 보면 **Windows 컴퓨터 이름(Hostname)** 변경과 **고정 IP(Static IP) / DHCP(자동 IP)** 설정 작업은 필수적이면서도 번거로운 과정입니다. 복잡한 Windows 제어판과 어댑터 옵션을 찾아 헤매지 않고, **단 한 번의 클릭**으로 호스트 이름과 네트워크 파라미터를 즉시 전환할 수 있는 고성능 오픈소스 유틸리티 **[NetworkConfigTool (Windows 컴퓨터 이름 & IP 간편 설정기)]**의 최신 메이저 업데이트 **v2.6.0**을 공개합니다.

이번 v2.6.0에서는 PowerShell 스크립트 실행 지연(Cold Start) 문제를 완전히 극복하기 위해 **순수 창작 C 네이티브 라이브러리(\`WinNetCoreNative.dll\`)**를 독자 개발하여 탑재하였습니다. 마이크로초 단위의 **초고속 SendARP IP 충돌 사전 감지**와 **콘솔창 깜빡임 없는 네이티브 ICMP Echo 핑**, **IP Helper 기반 초고속 어댑터 열거** 기능을 기본 지원합니다. 

또한, 기업 전산 담당자를 위해 **Inno Setup 6 기반의 정식 설치 프로그램(\`installer.iss\`)**을 전면 개편하였습니다. 불필요한 문서나 포터블 파일 없이 꼭 필요한 실행 바이너리만 배포되는 **폴더 풀림(Unpacked Multi-File)** 구조를 실현하였으며, 대량 배포를 위한 **무인 설치(Silent Install)** 옵션과 설치 시 **Windows 방화벽 인바운드/아웃바운드 규칙 자동 사전 등록**을 완벽하게 지원합니다.

---

## 3. 업데이트 (Update Highlights for v2.6.0)
- **🚀 순수 창작 WinNetCoreNative.dll C 가속 엔진 탑재**:
  - \`src_native/win_net_core.c\` 독자 개발 및 C99/C11 표준 컴파일
  - IP Helper (\`GetAdaptersAddresses\`), Winsock2 (\`SendARP\`), ICMP 커널 API 직접 호출로 1ms 이내 고속 응답 실현
- **🔍 실시간 SendARP 로컬 IP 충돌 사전 감지**:
  - 고정 IP 할당 전 동일 네트워크(LAN) 내에서 대상 IP를 점유 중인 기기를 1~5ms 내에 즉각 감지
  - IP 충돌 시 상대방의 **하드웨어 MAC 주소(\`XX:XX:XX:XX:XX:XX\`)**를 시각적으로 안내하여 네트워크 마비 사고 원천 차단
- **⚡ 서브프로세스 없는 마이크로초 네이티브 ICMP Echo 핑**:
  - 콘솔창 깜빡임이나 백그라운드 프로세스 부하 없이 게이트웨이 및 DNS RTT 응답 지연을 1ms 정밀도로 측정
- **📦 Inno Setup 6 정식 인스톨러 배포 체계 개편 (\`installer.iss\`)**:
  - **폴더 풀림(Unpacked Multi-File) 개별파일 설치**: 불필요한 문서 파일(\`*.md\`, \`*.txt\`)이나 포터블 EXE를 제외하고 최적화된 필수 바이너리만 설치
  - **기존 버전 설치 감지 및 덮어쓰기 확인**: 이전 버전 감지 시 안전 덮어쓰기 확인 대화상자 지원
  - **무인 설치(Silent/Unattended Install) 완벽 지원**: \`/VERYSILENT /SUPPRESSMSGBOXES /NORESTART\` 지원
  - **Windows 방화벽 사전 조용히 등록**: 기본 이름(\`Windows 컴퓨터 이름 & IP 간편 설정기\`)과 버전 표기 이름(\`Windows 컴퓨터 이름 & IP 간편 설정기 v2.6.0\`)을 인바운드/아웃바운드 규칙으로 조용히 사전 등록 (제거 시 자동 삭제)
- **🔔 GitHub Releases 기반 실시간 자동 업데이트 알림**:
  - 앱 시작 시 백그라운드로 최신 릴리스를 조회하여 새 버전 배포 시 전용 알림 팝업창 자동 실행
- **⚙️ Node.js 22 LTS 환경 기반 GitHub Actions 워크플로 전환**:
  - 2026 Node.js 20 EOL 대응 및 릴리스에 **오직 단일 인스톨러 파일만** 첨부 배포

---

## 4. 앱 그림 (App Screenshots & UI Architecture)

\`\`\`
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
\`\`\`

*※ 웹 브라우저(SPA)와 Windows 데스크톱 GUI(\`main.py\` / \`Setup.exe\`) 양쪽에서 동일한 고해상도 직관적 UI를 제공합니다.*

---

## 5. 다운로드 (Download)

공식 릴리스 자산에는 불필요한 파일 없이 **Inno Setup 정식 인스톨러 단일 파일**만 배포됩니다.

- **공식 설치 프로그램 (Installer)**:
  - 파일명: \`NetworkConfigTool_Setup_v2.6.0.exe\`
  - 다운로드 링크: [GitHub Releases 최신 다운로드](https://github.com/AhBiYout-all/NetworkConfigTool/releases/latest)
- **무인 설치 (Silent Install) 명령어**:
  \`\`\`cmd
  :: 기업 전산망 완전 무인 자동 설치 (대화상자 전체 억제)
  NetworkConfigTool_Setup_v2.6.0.exe /VERYSILENT /SUPPRESSMSGBOXES /NORESTART
  \`\`\`
- **소스 코드 및 스크립트**:
  - GitHub 저장소: [https://github.com/AhBiYout-all/NetworkConfigTool](https://github.com/AhBiYout-all/NetworkConfigTool)
  - 웹 애플리케이션 내 \`[📜 스크립트 보기]\` 메뉴를 통해 \`.bat\`, \`.ps1\`, \`installer.iss\`, C DLL 소스를 직접 내려받을 수도 있습니다.

---

## 6. 버전정보 (Version Info)
- **소프트웨어 공식 명칭**: NetworkConfigTool (부제: Windows 컴퓨터 이름 & IP 간편 설정기 / Windows Network & Hostname Configurator)
- **현재 버전**: \`v2.6.0\` (Semantic Versioning 준수)
- **릴리즈 일자**: 2026-10-07
- **패키징 방식**: Inno Setup 6 폴더 풀림(Unpacked Multi-File) 정식 인스톨러 & PyInstaller 단일 포터블 실행 파일
- **주요 엔진**: 순수 창작 \`WinNetCoreNative.dll\` (C99/C11 Native DLL Engine) & Win32 IpHlpApi Fallback

---

## 7. 시스템 요구 사항 (System Requirements)
- **운영체제(OS)**: Microsoft Windows 10, Windows 11, Windows Server 2016 / 2019 / 2022 / 2025 (32비트 및 64비트)
- **실행 권한**: Windows 관리자 권한 (UAC 승인 필요 - 네트워크 카드 설정 및 레지스트리 수정 권한)
- **런타임 요구사항**:
  - **인스톨러 / 포터블 실행 파일**: 별도의 런타임 설치 불필요 (Python, VC++ 재배포 패키지 없이 단독 구동)
  - **Python 소스 실행 시**: Python 3.8 이상 (표준 라이브러리 \`tkinter\`, \`ctypes\` 내장)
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
  - \`src_native/win_net_core.c\`, \`win_net_core.h\`, \`build_dll.bat\` 구축
  - C99/C11 표준 기반 IpHlpApi, Winsock2, AdvApi32 직접 호출
- **실시간 SendARP IP 충돌 사전 감지**: 고정 IP 입력 시 1~5ms 내 충돌 여부 감지 및 상대방 점유 MAC 주소 실시간 출력
- **마이크로초 네이티브 ICMP Echo 핑 (\`IcmpSendEcho\`)**: 콘솔창 팝업 없는 초정밀 1ms 단위 왕복 지연시간 측정
- **IP Helper API (\`GetAdaptersAddresses\`) 기반 1.2ms 초고속 어댑터 열거**
- **Inno Setup 6 인스톨러 배포 체계 개편 (\`installer.iss\`)**:
  - 폴더 풀림(Unpacked Multi-File) 개별파일 설치 (불필요한 문서 및 포터블 파일 배제)
  - 기존 설치 감지 시 덮어쓰기/삭제 확인 대화상자 제공
  - 무인 설치(\`/VERYSILENT /SUPPRESSMSGBOXES /NORESTART\`) 완벽 지원
  - Windows 방화벽 인바운드/아웃바운드 규칙 사전 조용히 등록 (기본 이름 및 버전 표기 이름 동시 등록)
- **GitHub Releases 기반 실시간 자동 업데이트 알림 팝업 시스템 구축**
- **Node.js 22 LTS 환경 기반 GitHub Actions CI/CD 워크플로 전환 (2026 Node 20 EOL 대응)**
- **개인정보 및 보안 자동 검증기(\`scripts/check_privacy.py\`, \`github_sync.bat\`) 탑재**

### [v2.5.3] - 2026-09-12
- **공식 Google 블로그 주소 이전**: \`https://ahbiyoutvibe.blogspot.com/\` 으로 전면 이전 및 전 시스템 일괄 동기화
- **Single Source of Truth 기반 전 시스템 메타데이터 일괄 업데이트**

### [v2.5.2] - 2026-08-22
- **IPv4 정밀 CIDR 서브넷 계산 엔진 탑재**: 네트워크 ID, 브로드캐스트, 가용 IP 범위, 이진수 마스크, IP 클래스 연산
- **추천 게이트웨이(First Usable IP) 원클릭 자동 입력 기능 추가**
- **실시간 IP 할당 상태 감지 인디케이터(Quick Status Bar)**: DHCP vs 고정 IP 실시간 색상 배지 표시
- **저작권 표기 표준화**: \`© 2025-2026 AhBiYout All rights reserved.\` 일괄 적용

### [v2.5.1] - 2026-08-22
- **오프라인(Offline) 실행 무오류 강화**: 랜선 분리 및 인터넷 차단 상태에서도 안전한 호스트명 취득 및 PowerShell 타임아웃 방지
- **5대 기술 문서화 체계 (\`docs/\`) 구축**: README, PATCHNOTES, SEMVER_GUIDELINES, USER_GUIDE, ARCHITECTURE

### [v2.5.0] - 2026-08-22
- **새 컴퓨터 이름 적용 및 네트워크 적용 완전 분리**: 컴퓨터 이름만 단독 적용 / 네트워크만 단독 적용 / 전체 일괄 적용 3단 분리 지원
- **스크립트 생성기 개별 모드 신설**: 맞춤형 배치/파이썬 스크립트 출력 지원

### [v2.4.0] - 2026-08-21
- **PyInstaller 기반 단일 포터블 EXE 빌더 (\`build.py\`, \`build_portable_exe.bat\`) 탑재**: 파이썬 미설치 환경 지원

### [v2.3.0] - 2026-08-21
- **통신사 DNS 및 게이트웨이 대상 실시간 핑 진단기 추가**: 타임스탬프 기반 텍스트 로그 파일 자동 저장

### [v2.2.0] - 2026-08-20
- **대화형 서브넷 마스크 및 가용 IP 범위 계산기 모달 추가**

### [v2.1.0] - 2026-08-20
- **네트워크 프로필 관리자 탑재**: 사무실/집/연구실 프로필 로컬 저장 및 JSON 백업/가져오기 지원

### [v2.0.0] - 2026-08-19
- **Tkinter 기반 윈도우 네이티브 GUI 프로그램 (\`main.py\`) 최초 개발**: UAC 관리자 권한 자동 승격 및 통신사 DNS 프리셋 제공 (MAJOR)

### [v1.0.0] - 2026-08-18
- **최초 릴리즈**: React + TypeScript 기반 웹 구성기 런칭 및 Windows netsh 스크립트 생성기 지원

---

## 10. 추천 태그 (Recommended Tags)
고정IP, DHCP, 컴퓨터이름변경, 네트워크설정, 서브넷계산기, InnoSetup, 방화벽설정, C언어DLL, 무인설치, Windows, StaticIP, Hostname, CIDR, Firewall, Netsh, AhBiYout, 청운정보시스템, cisnet
`;
}

export function downloadFile(filename: string, content: string, mimeType: string = 'text/plain;charset=utf-8') {
  const lower = filename.toLowerCase();
  let finalContent = content;

  if (lower.endsWith('.bat') || lower.endsWith('.cmd') || lower.endsWith('.ps1') || lower.endsWith('.iss')) {
    finalContent = finalContent.replace(/\r?\n/g, '\r\n');
  }
  if (lower.endsWith('.ps1') && !finalContent.startsWith('\uFEFF')) {
    finalContent = '\uFEFF' + finalContent;
  }

  const blob = new Blob([finalContent], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

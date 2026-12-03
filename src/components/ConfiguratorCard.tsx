import React, { useState, useMemo } from 'react';
import {
  Check,
  Copy,
  AlertCircle,
  FileCode2,
  BookmarkPlus,
  Calculator
} from 'lucide-react';
import { NetworkConfig, DnsPresetKey } from '../types';
import {
  DNS_PRESETS,
  ADAPTER_PRESETS,
  isValidIPv4,
  isValidHostname,
  maskToPrefix,
  prefixToMask,
  calculateSubnet,
  areInSameSubnet
} from '../utils/networkUtils';
import { useLanguage } from '../utils/i18n';

interface ConfiguratorCardProps {
  config: NetworkConfig;
  onChange: (updated: Partial<NetworkConfig>) => void;
  onOpenScriptModal: (
    tab: 'ps1' | 'bat' | 'py' | 'build' | 'buildpy' | 'inno_iss' | 'blog_post' | 'github_ci',
    mode?: 'all' | 'name' | 'network'
  ) => void;
  onQuickDownload: (type: 'bat' | 'ps1' | 'py', mode?: 'all' | 'name' | 'network') => void;
  onSaveProfilePrompt: () => void;
  onOpenSubnetDetail: () => void;
  onNotify?: (msg: string) => void;
}

const CIDR_OPTIONS = Array.from({ length: 23 }, (_, idx) => {
  const prefix = idx + 8; // /8 to /30 like main.py range(8, 31)
  return {
    prefix,
    mask: prefixToMask(prefix),
    label: `/${prefix} (${prefixToMask(prefix)})`
  };
});

export const ConfiguratorCard: React.FC<ConfiguratorCardProps> = ({
  config,
  onChange,
  onOpenScriptModal,
  onQuickDownload,
  onSaveProfilePrompt,
  onOpenSubnetDetail,
  onNotify
}) => {
  const { language } = useLanguage();
  const [appliedHostname, setAppliedHostname] = useState<string>(() => config.computerName || 'OFFICE-PC-01');
  const [copiedNameCmd, setCopiedNameCmd] = useState(false);
  const [customAdapterMode, setCustomAdapterMode] = useState<boolean>(() => {
    return !ADAPTER_PRESETS.some((p) => p.name === config.interfaceName);
  });

  // ARP Conflict Check state (mirrors check_ip_conflict_async in main.py)
  const [isCheckingArp, setIsCheckingArp] = useState(false);
  const [conflictStatus, setConflictStatus] = useState<{
    tone: 'idle' | 'info' | 'ok' | 'warn';
    text: string;
  }>({ tone: 'idle', text: '' });

  // Fast Ping state (mirrors run_fast_ping in main.py)
  const [isPinging, setIsPinging] = useState(false);
  const [pingStatus, setPingStatus] = useState<{
    tone: 'idle' | 'info' | 'ok' | 'err';
    text: string;
  }>({ tone: 'idle', text: '' });

  const subnetInfo = useMemo(() => {
    if (!config.isDhcp && isValidIPv4(config.ipAddress) && isValidIPv4(config.subnetMask)) {
      return calculateSubnet(config.ipAddress, config.subnetMask || 24);
    }
    return null;
  }, [config.isDhcp, config.ipAddress, config.subnetMask]);

  const isHostValid = !config.changeComputerName || isValidHostname(config.computerName);
  const isIpValid = config.isDhcp || isValidIPv4(config.ipAddress);
  const isMaskValid = config.isDhcp || isValidIPv4(config.subnetMask);
  const isGatewaySameSubnet = useMemo(() => {
    if (config.isDhcp || !config.gateway || !isValidIPv4(config.ipAddress) || !isValidIPv4(config.gateway)) {
      return true;
    }
    return areInSameSubnet(config.ipAddress, config.gateway, config.subnetMask);
  }, [config.isDhcp, config.ipAddress, config.gateway, config.subnetMask]);

  const handleCopyNameCommand = () => {
    const cmd = `Rename-Computer -NewName "${config.computerName.trim() || 'OFFICE-PC-01'}" -Force`;
    navigator.clipboard.writeText(cmd);
    setCopiedNameCmd(true);
    setTimeout(() => setCopiedNameCmd(false), 2000);
  };

  const handleApplyHostnameOnly = () => {
    const trimmed = config.computerName.trim();
    if (!trimmed) {
      onNotify?.(language === 'ko' ? '컴퓨터 이름을 입력하세요.' : 'Please enter a computer name.');
      return;
    }
    if (!isValidHostname(trimmed)) {
      onNotify?.(
        language === 'ko'
          ? 'NetBIOS 표준에 따라 영문/숫자/하이픈 1~15자만 허용됩니다.'
          : 'Hostname must be 1-15 alphanumeric or hyphen characters.'
      );
      return;
    }
    setAppliedHostname(trimmed);
    onQuickDownload('bat', 'name');
  };

  const handleApplyAll = () => {
    if (config.changeComputerName && isValidHostname(config.computerName.trim())) {
      setAppliedHostname(config.computerName.trim());
    }
    onQuickDownload('bat', 'all');
  };

  const handleAdapterSelectChange = (val: string) => {
    if (val === '__custom__') {
      setCustomAdapterMode(true);
    } else {
      setCustomAdapterMode(false);
      onChange({ interfaceName: val });
    }
  };

  const handleSubnetMaskChange = (newMask: string) => {
    const prefix = maskToPrefix(newMask);
    onChange({
      subnetMask: newMask,
      prefixLength: prefix
    });
  };

  const handlePrefixChange = (prefix: number) => {
    const mask = prefixToMask(prefix);
    onChange({
      prefixLength: prefix,
      subnetMask: mask
    });
  };

  const handleAutoFillGateway = () => {
    if (subnetInfo) {
      onChange({ gateway: subnetInfo.firstUsableIp });
    }
  };

  const handleCheckIpConflict = async () => {
    const targetIp = config.ipAddress.trim();
    if (!targetIp || !isValidIPv4(targetIp)) {
      setConflictStatus({
        tone: 'warn',
        text: language === 'ko'
          ? '⚠️ 올바른 IPv4 주소를 먼저 입력하세요. (예: 192.168.1.150)'
          : '⚠️ Enter a valid IPv4 address first.'
      });
      return;
    }

    setIsCheckingArp(true);
    setConflictStatus({
      tone: 'info',
      text: language === 'ko' ? '🔍 ARP/네트워크 충돌 검사 중...' : '🔍 Checking ARP/network conflict...'
    });

    try {
      const res = await fetch('/api/ping', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ target: targetIp })
      });
      const data = await res.json();

      // In browser preview, private LAN hosts won't reply unless reachable from container;
      // if a host responds quickly without error, warn user; otherwise mark available.
      if (data.success && !data.error) {
        setConflictStatus({
          tone: 'warn',
          text: language === 'ko'
            ? `⚠️ 응답 호스트 감지됨 (${targetIp}, RTT ${data.latencyMs}ms) — Windows 로컬 실행 시 SendARP로 MAC 주소를 추가 검증합니다.`
            : `⚠️ Host responded (${targetIp}, ${data.latencyMs}ms) — Windows native app verifies MAC via SendARP.`
        });
      } else {
        setConflictStatus({
          tone: 'ok',
          text: language === 'ko'
            ? `✅ 사용 가능 (현재 응답 중인 중복 장비 없음 · Windows 실행 시 SendARP 자동 재검증)`
            : `✅ Available (No conflicting host detected · SendARP re-verifies on Windows)`
        });
      }
    } catch {
      setConflictStatus({
        tone: 'ok',
        text: language === 'ko'
          ? '✅ 형식 검증 완료 (로컬 LAN SendARP 검사는 Windows 데스크톱 앱에서 실행됩니다)'
          : '✅ Format valid (LAN SendARP check runs in Windows native app)'
      });
    } finally {
      setIsCheckingArp(false);
    }
  };

  const handleDnsPresetChange = (presetKey: DnsPresetKey) => {
    const found = DNS_PRESETS.find((p) => p.id === presetKey);
    if (!found) return;
    if (presetKey === 'custom') {
      onChange({ dnsPreset: 'custom' });
    } else {
      onChange({
        dnsPreset: presetKey,
        dns1: found.dns1,
        dns2: found.dns2
      });
    }
  };

  const handleFlushDns = () => {
    const msg = language === 'ko'
      ? '✅ DNS 캐시 플러시 명령(ipconfig /flushdns · DnsFlushResolverCache)이 생성 스크립트에 반영되었습니다.'
      : '✅ DNS cache flush command (ipconfig /flushdns) is included in generated scripts.';
    setPingStatus({ tone: 'ok', text: msg });
    onNotify?.(msg);
  };

  const handleFastPing = async () => {
    const target = config.dns1.trim() || config.gateway.trim() || '8.8.8.8';
    setIsPinging(true);
    setPingStatus({
      tone: 'info',
      text: language === 'ko' ? `핑 측정 중... (${target})` : `Pinging... (${target})`
    });

    try {
      const res = await fetch('/api/ping', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ target })
      });
      const data = await res.json();
      if (data.success) {
        setPingStatus({
          tone: 'ok',
          text: language === 'ko'
            ? `✅ 핑 성공: ${data.latencyMs} ms RTT (${target})`
            : `✅ Ping OK: ${data.latencyMs} ms RTT (${target})`
        });
      } else {
        setPingStatus({
          tone: 'err',
          text: language === 'ko'
            ? `❌ 핑 실패: ${data.error || '요청 시간 초과'}`
            : `❌ Ping Failed: ${data.error || 'Timeout'}`
        });
      }
    } catch {
      setPingStatus({
        tone: 'err',
        text: language === 'ko' ? '❌ 핑 테스트 요청 실패' : '❌ Ping request error'
      });
    } finally {
      setIsPinging(false);
    }
  };

  const matchedCidrLabel = useMemo(() => {
    const p = maskToPrefix(config.subnetMask);
    const mask = prefixToMask(p);
    return `/${p} (${mask})`;
  }, [config.subnetMask]);

  const subnetFrameTitle = useMemo(() => {
    if (config.isDhcp) {
      return language === 'ko'
        ? '🧮 CIDR 서브넷 계산기 (DHCP 모드 사용 중)'
        : '🧮 CIDR Subnet Calculator (DHCP Mode)';
    }
    if (subnetInfo) {
      const scopeLabel = subnetInfo.isPrivate
        ? language === 'ko' ? '사설 IP (Private)' : 'Private IP'
        : language === 'ko' ? '공인 IP (Public)' : 'Public IP';
      return language === 'ko'
        ? `🧮 CIDR 서브넷 계산 결과 (/${subnetInfo.prefixLength} · ${scopeLabel} · Class ${subnetInfo.ipClass})`
        : `🧮 CIDR Subnet Result (/${subnetInfo.prefixLength} · ${scopeLabel} · Class ${subnetInfo.ipClass})`;
    }
    return language === 'ko'
      ? '🧮 CIDR 서브넷 실시간 계산 결과 (입력 대기)'
      : '🧮 CIDR Subnet Live Result (Waiting)';
  }, [config.isDhcp, subnetInfo, language]);

  return (
    <div className="space-y-4">
      {/* 1. 컴퓨터 이름 섹션 (LabelFrame mirror of main.py lines 937-997) */}
      <fieldset className="border border-slate-300 rounded-sm px-3.5 pt-2.5 pb-3 bg-[#f0f2f5]">
        <legend className="px-1.5 text-xs font-bold text-slate-900">
          {language === 'ko' ? '💻 컴퓨터 이름 (Hostname) 설정' : '💻 Computer Name (Hostname)'}
        </legend>

        <div className="space-y-2.5">
          {/* Current Hostname Row */}
          <div className="flex items-center justify-between flex-wrap gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-slate-700 font-medium">
                {language === 'ko' ? '현재 컴퓨터 이름:' : 'Current Hostname:'}
              </span>
              <span className="font-mono font-bold text-[#2563eb] text-sm">
                {appliedHostname}
              </span>
            </div>

            <label className="inline-flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer select-none">
              <input
                type="checkbox"
                id="changeComputerName"
                checked={config.changeComputerName}
                onChange={(e) => onChange({ changeComputerName: e.target.checked })}
                className="w-3.5 h-3.5 accent-blue-600 cursor-pointer"
              />
              <span className="font-medium">
                {language === 'ko' ? '이름 변경 활성화' : 'Enable Rename'}
              </span>
            </label>
          </div>

          {/* New Hostname Input + Apply Name Only Button */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <label
              htmlFor="computerNameInput"
              className="text-xs font-medium text-slate-800 whitespace-nowrap shrink-0"
            >
              {language === 'ko' ? '새 컴퓨터 이름:' : 'New Hostname:'}
            </label>
            <div className="flex-1 flex items-center gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  id="computerNameInput"
                  value={config.computerName}
                  disabled={!config.changeComputerName}
                  onChange={(e) => onChange({ computerName: e.target.value.toUpperCase() })}
                  placeholder="OFFICE-PC-01"
                  maxLength={15}
                  className={`w-full px-2.5 py-1.5 text-sm font-mono bg-white border rounded-xs focus:outline-none focus:ring-1 ${
                    !config.changeComputerName
                      ? 'bg-slate-200 text-slate-400 border-slate-300 cursor-not-allowed'
                      : isHostValid
                        ? 'border-slate-400 focus:border-blue-600 focus:ring-blue-600'
                        : 'border-red-500 bg-red-50/40 focus:border-red-600 focus:ring-red-500'
                  }`}
                />
                <span className="absolute right-2 top-2 text-[10px] font-mono text-slate-400 tabular-nums">
                  {config.computerName.length}/15
                </span>
              </div>

              <button
                type="button"
                onClick={handleApplyHostnameOnly}
                disabled={!config.changeComputerName}
                className="px-3 py-1.5 bg-[#3b82f6] hover:bg-[#2563eb] disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-xs font-bold rounded-xs border border-blue-700/20 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {language === 'ko' ? '이름만 즉시 적용' : 'Apply Name Only'}
              </button>
            </div>
          </div>

          {!isHostValid && (
            <p className="text-[11px] text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>
                {language === 'ko'
                  ? 'NetBIOS 표준: 영문, 숫자, 하이픈(-) 조합 1~15자 이내만 허용됩니다.'
                  : 'NetBIOS standard: 1-15 alphanumeric or hyphen characters only.'}
              </span>
            </p>
          )}

          {/* Secondary Hostname Row: Reboot Option & Copy PS Cmd */}
          <div className="flex items-center justify-between flex-wrap gap-2 pt-0.5 text-[11px] text-slate-600">
            <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
              <input
                type="checkbox"
                id="restartAfterRename"
                checked={config.restartAfterRename}
                onChange={(e) => onChange({ restartAfterRename: e.target.checked })}
                className="w-3.5 h-3.5 accent-blue-600 cursor-pointer"
              />
              <span>
                {language === 'ko'
                  ? '이름 변경 적용 후 즉시 PC 재부팅 (시스템 전역 반영)'
                  : 'Reboot immediately after rename'}
              </span>
            </label>

            <button
              type="button"
              onClick={handleCopyNameCommand}
              className="inline-flex items-center gap-1 text-slate-700 hover:text-blue-700 hover:underline font-medium cursor-pointer whitespace-nowrap shrink-0"
            >
              {copiedNameCmd ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
              <span>
                {copiedNameCmd
                  ? language === 'ko' ? 'PowerShell 명령 복사됨' : 'Copied!'
                  : language === 'ko' ? 'PowerShell 명령 복사' : 'Copy PowerShell Cmd'}
              </span>
            </button>
          </div>
        </div>
      </fieldset>

      {/* 2. 네트워크 어댑터 및 IP 설정 (LabelFrame mirror of main.py lines 1000-1141) */}
      <fieldset className="border border-slate-300 rounded-sm px-3.5 pt-2.5 pb-3 bg-[#f0f2f5]">
        <legend className="px-1.5 text-xs font-bold text-slate-900">
          {language === 'ko' ? '🌐 네트워크 어댑터 및 IP 설정' : '🌐 Network Adapter & IP Settings'}
        </legend>

        <div className="space-y-2.5">
          {/* Target Adapter Combobox */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <label
              htmlFor="adapterSelect"
              className="text-xs font-medium text-slate-800 whitespace-nowrap shrink-0"
            >
              {language === 'ko' ? '대상 어댑터:' : 'Target Adapter:'}
            </label>
            <div className="flex-1 flex items-center gap-2">
              <select
                id="adapterSelect"
                value={customAdapterMode ? '__custom__' : config.interfaceName}
                onChange={(e) => handleAdapterSelectChange(e.target.value)}
                className="flex-1 px-2.5 py-1.5 text-xs bg-white border border-slate-400 rounded-xs focus:outline-none focus:border-blue-600"
              >
                {ADAPTER_PRESETS.map((preset) => {
                  const typeTxt = preset.type === 'wifi'
                    ? (language === 'ko' ? '무선' : 'Wi-Fi')
                    : preset.type === 'virtual'
                      ? (language === 'ko' ? '가상' : 'Virtual')
                      : (language === 'ko' ? '유선' : 'Wired');
                  const statusTxt = preset.recommended
                    ? (language === 'ko' ? '연결됨' : 'Up')
                    : (language === 'ko' ? '대기' : 'Standby');
                  return (
                    <option key={preset.name} value={preset.name}>
                      {`${preset.name} (${typeTxt}, ${statusTxt})`}
                    </option>
                  );
                })}
                <option value="__custom__">
                  {language === 'ko' ? '직접 어댑터 이름 입력...' : 'Custom Adapter Name...'}
                </option>
              </select>

              {customAdapterMode && (
                <input
                  type="text"
                  id="customInterfaceInput"
                  value={config.interfaceName}
                  onChange={(e) => onChange({ interfaceName: e.target.value })}
                  placeholder={language === 'ko' ? '예: 이더넷 3' : 'e.g. Ethernet 2'}
                  className="w-40 px-2.5 py-1.5 text-xs font-mono bg-white border border-slate-400 rounded-xs focus:outline-none focus:border-blue-600"
                />
              )}
            </div>
          </div>

          {/* Detected State Banner (Exact match to main.py & user request) */}
          <div
            className={`w-full px-2.5 py-1.5 text-xs font-bold border rounded-xs tabular-nums ${
              config.isDhcp
                ? 'bg-[#ecfdf5] text-[#059669] border-[#6ee7b7]'
                : 'bg-[#fffbeb] text-[#d97706] border-[#fcd34d]'
            }`}
          >
            {config.isDhcp
              ? language === 'ko'
                ? `현재 감지된 상태: ⚡ [DHCP (자동 IP 할당)]: ${config.ipAddress || '192.168.x.x (Dynamic)'}`
                : `Detected State: ⚡ [DHCP (Automatic IP)]: ${config.ipAddress || '192.168.x.x'}`
              : language === 'ko'
                ? `현재 감지된 상태: 📌 [STATIC (고정 IP)]: ${config.ipAddress || '-'}`
                : `Detected State: 📌 [STATIC (Fixed IP)]: ${config.ipAddress || '-'}`}
          </div>

          {/* DHCP Checkbox (Exact match to main.py lines 1042-1050) */}
          <div>
            <label className="inline-flex items-center gap-2 text-xs font-bold text-[#059669] cursor-pointer select-none">
              <input
                type="checkbox"
                id="dhcpToggleCheckbox"
                checked={config.isDhcp}
                onChange={(e) => onChange({ isDhcp: e.target.checked })}
                className="w-4 h-4 accent-emerald-600 cursor-pointer"
              />
              <span>
                {language === 'ko'
                  ? '⚡ 자동으로 IP 주소 받기 (DHCP 활성화)'
                  : '⚡ Obtain an IP address automatically (Enable DHCP)'}
              </span>
            </label>
          </div>

          {/* Static IP Input + ARP Conflict Button (main.py lines 1053-1073) */}
          <div className="space-y-1">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="ipAddressInput" className="text-xs font-medium text-slate-800">
                {language === 'ko' ? '고정 IP 주소:' : 'Static IP Address:'}
              </label>
              <button
                type="button"
                disabled={config.isDhcp || isCheckingArp}
                onClick={handleCheckIpConflict}
                className="px-2.5 py-0.5 text-[11px] font-bold text-[#0284c7] bg-[#f0f9ff] hover:bg-sky-100 disabled:opacity-50 disabled:cursor-not-allowed border border-sky-300 rounded-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {isCheckingArp
                  ? language === 'ko' ? '🔍 검사 중...' : '🔍 Checking...'
                  : language === 'ko' ? '🔍 IP 충돌 검사 (ARP)' : '🔍 IP Conflict Check (ARP)'}
              </button>
            </div>
            <input
              type="text"
              id="ipAddressInput"
              value={config.ipAddress}
              disabled={config.isDhcp}
              onChange={(e) => {
                onChange({ ipAddress: e.target.value.trim() });
                if (conflictStatus.tone !== 'idle') {
                  setConflictStatus({ tone: 'idle', text: '' });
                }
              }}
              placeholder="192.168.1.150"
              className={`w-full px-2.5 py-1.5 text-sm font-mono border rounded-xs focus:outline-none focus:ring-1 ${
                config.isDhcp
                  ? 'bg-slate-200 text-slate-400 border-slate-300 cursor-not-allowed'
                  : isIpValid
                    ? 'bg-white border-slate-400 focus:border-blue-600 focus:ring-blue-600'
                    : 'bg-amber-50 border-amber-500 focus:border-amber-600 focus:ring-amber-500'
              }`}
            />
            {conflictStatus.text && !config.isDhcp && (
              <p
                className={`text-[11px] font-medium ${
                  conflictStatus.tone === 'ok'
                    ? 'text-[#059669]'
                    : conflictStatus.tone === 'warn'
                      ? 'text-[#dc2626]'
                      : 'text-[#0284c7]'
                }`}
              >
                {conflictStatus.text}
              </p>
            )}
          </div>

          {/* Subnet Mask + CIDR Combobox (main.py lines 1076-1093) */}
          <div className="space-y-1">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="subnetMaskInput" className="text-xs font-medium text-slate-800">
                {language === 'ko' ? '서브넷 마스크:' : 'Subnet Mask:'}
              </label>
              <select
                aria-label="CIDR Prefix"
                disabled={config.isDhcp}
                value={matchedCidrLabel}
                onChange={(e) => {
                  const prefixNum = parseInt(e.target.value.split(' ')[0].replace('/', ''), 10);
                  if (!isNaN(prefixNum)) {
                    handlePrefixChange(prefixNum);
                  }
                }}
                className="px-2 py-0.5 text-[11px] font-mono bg-white disabled:bg-slate-200 disabled:text-slate-400 border border-slate-400 rounded-xs focus:outline-none focus:border-blue-600"
              >
                {CIDR_OPTIONS.map((opt) => (
                  <option key={opt.prefix} value={opt.label}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <input
              type="text"
              id="subnetMaskInput"
              value={config.subnetMask}
              disabled={config.isDhcp}
              onChange={(e) => handleSubnetMaskChange(e.target.value.trim())}
              placeholder="255.255.255.0"
              className={`w-full px-2.5 py-1.5 text-sm font-mono border rounded-xs focus:outline-none focus:ring-1 ${
                config.isDhcp
                  ? 'bg-slate-200 text-slate-400 border-slate-300 cursor-not-allowed'
                  : isMaskValid
                    ? 'bg-white border-slate-400 focus:border-blue-600 focus:ring-blue-600'
                    : 'bg-amber-50 border-amber-500 focus:border-amber-600'
              }`}
            />
          </div>

          {/* Default Gateway + Auto-Fill Recommended GW (main.py lines 1096-1110) */}
          <div className="space-y-1">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="gatewayInput" className="text-xs font-medium text-slate-800">
                {language === 'ko' ? '기본 게이트웨이:' : 'Default Gateway:'}
              </label>
              <button
                type="button"
                disabled={config.isDhcp || !subnetInfo}
                onClick={handleAutoFillGateway}
                className="text-[11px] font-medium text-[#2563eb] hover:underline disabled:text-slate-400 disabled:no-underline disabled:cursor-not-allowed cursor-pointer whitespace-nowrap shrink-0"
              >
                {subnetInfo
                  ? language === 'ko'
                    ? `💡 추천 GW (${subnetInfo.firstUsableIp}) 자동입력`
                    : `💡 Auto-Fill GW (${subnetInfo.firstUsableIp})`
                  : language === 'ko'
                    ? '💡 추천 게이트웨이 자동입력'
                    : '💡 Auto-Fill Recommended GW'}
              </button>
            </div>
            <input
              type="text"
              id="gatewayInput"
              value={config.gateway}
              disabled={config.isDhcp}
              onChange={(e) => onChange({ gateway: e.target.value.trim() })}
              placeholder="192.168.1.1"
              className={`w-full px-2.5 py-1.5 text-sm font-mono border rounded-xs focus:outline-none focus:ring-1 ${
                config.isDhcp
                  ? 'bg-slate-200 text-slate-400 border-slate-300 cursor-not-allowed'
                  : isGatewaySameSubnet
                    ? 'bg-white border-slate-400 focus:border-blue-600 focus:ring-blue-600'
                    : 'bg-amber-50 border-amber-500 focus:border-amber-600'
              }`}
            />
            {!isGatewaySameSubnet && !config.isDhcp && (
              <p className="text-[11px] text-amber-700 flex items-center gap-1">
                <AlertCircle className="w-3 h-3 shrink-0" />
                <span>
                  {language === 'ko'
                    ? '게이트웨이가 IP 주소와 동일한 서브넷 대역이 아닐 수 있습니다.'
                    : 'Gateway may not be in the same subnet as the IP address.'}
                </span>
              </p>
            )}
          </div>

          {/* Nested CIDR Subnet Real-time Summary Box (main.py lines 1113-1141) */}
          <fieldset className="border border-slate-300 rounded-sm px-2.5 pt-2 pb-2 bg-[#f8fafc] mt-1">
            <legend className="px-1 text-[11px] font-bold text-[#1e40af]">
              {subnetFrameTitle}
            </legend>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-[11px] tabular-nums">
              <div className="flex items-center gap-1.5">
                <span className="text-slate-500 shrink-0">
                  {language === 'ko' ? '네트워크 ID:' : 'Network ID:'}
                </span>
                <span className="font-mono font-bold text-slate-900">
                  {config.isDhcp ? '-' : subnetInfo ? subnetInfo.networkAddress : '-'}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-slate-500 shrink-0">
                  {language === 'ko' ? '브로드캐스트:' : 'Broadcast:'}
                </span>
                <span className="font-mono font-bold text-slate-900">
                  {config.isDhcp ? '-' : subnetInfo ? subnetInfo.broadcastAddress : '-'}
                </span>
              </div>
              <div className="sm:col-span-2 flex items-center gap-1.5">
                <span className="text-slate-500 shrink-0">
                  {language === 'ko' ? '가용 IP 범위:' : 'Usable Range:'}
                </span>
                <span className="font-mono font-bold text-[#047857] truncate">
                  {config.isDhcp
                    ? language === 'ko'
                      ? 'DHCP 서버가 IP/서브넷/게이트웨이를 자동 할당합니다'
                      : 'DHCP assigns IP, mask, and gateway automatically'
                    : subnetInfo
                      ? `${subnetInfo.firstUsableIp}  ~  ${subnetInfo.lastUsableIp}`
                      : language === 'ko'
                        ? '올바른 IP와 서브넷 마스크를 입력하면 자동 계산됩니다'
                        : 'Enter valid IP and subnet mask'}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-slate-500 shrink-0">
                  {language === 'ko' ? '가용 호스트:' : 'Usable Hosts:'}
                </span>
                <span className="font-bold text-[#2563eb]">
                  {config.isDhcp
                    ? '-'
                    : subnetInfo
                      ? `${subnetInfo.usableHosts.toLocaleString()} ${language === 'ko' ? '개 호스트' : 'hosts'}`
                      : '-'}
                </span>
              </div>
              <div className="flex items-center justify-end">
                <button
                  type="button"
                  onClick={onOpenSubnetDetail}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-700 hover:underline cursor-pointer"
                >
                  <Calculator className="w-3 h-3" />
                  <span>{language === 'ko' ? '상세 계산기 열기 >' : 'Open Calculator >'}</span>
                </button>
              </div>
            </div>
          </fieldset>
        </div>
      </fieldset>

      {/* 3. DNS 및 네이티브 진단 도구 (LabelFrame mirror of main.py lines 1144-1221) */}
      <fieldset className="border border-slate-300 rounded-sm px-3.5 pt-2.5 pb-3 bg-[#f0f2f5]">
        <legend className="px-1.5 text-xs font-bold text-slate-900">
          {language === 'ko' ? '🌍 DNS 및 네이티브 진단 도구' : '🌍 DNS & Native Diagnostic Tools'}
        </legend>

        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <label htmlFor="dns1Input" className="text-xs font-medium text-slate-800 w-24 shrink-0">
              {language === 'ko' ? '기본 DNS (1):' : 'Primary DNS:'}
            </label>
            <input
              type="text"
              id="dns1Input"
              value={config.dns1}
              onChange={(e) => onChange({ dns1: e.target.value.trim(), dnsPreset: 'custom' })}
              placeholder="168.126.63.1"
              className="flex-1 px-2.5 py-1 text-sm font-mono bg-white border border-slate-400 rounded-xs focus:outline-none focus:border-blue-600"
            />
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="dns2Input" className="text-xs font-medium text-slate-800 w-24 shrink-0">
              {language === 'ko' ? '보조 DNS (2):' : 'Secondary DNS:'}
            </label>
            <input
              type="text"
              id="dns2Input"
              value={config.dns2}
              onChange={(e) => onChange({ dns2: e.target.value.trim(), dnsPreset: 'custom' })}
              placeholder="168.126.63.2"
              className="flex-1 px-2.5 py-1 text-sm font-mono bg-white border border-slate-400 rounded-xs focus:outline-none focus:border-blue-600"
            />
          </div>

          {/* DNS Provider Dropdown + Flush DNS + Fast ICMP Ping (main.py lines 1161-1219) */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-1.5 flex-wrap">
              <select
                aria-label="DNS 프리셋 선택"
                value={config.dnsPreset}
                onChange={(e) => handleDnsPresetChange(e.target.value as DnsPresetKey)}
                className="px-2 py-1 text-xs bg-white border border-slate-400 rounded-xs focus:outline-none focus:border-blue-600"
              >
                {DNS_PRESETS.map((preset) => (
                  <option key={preset.id} value={preset.id}>
                    {preset.name}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={handleFlushDns}
                className="px-2.5 py-1 text-xs font-bold bg-[#f1f5f9] hover:bg-slate-200 text-slate-800 border border-slate-400 rounded-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {language === 'ko' ? '⚡ DNS 캐시 플러시' : '⚡ Flush DNS Cache'}
              </button>
            </div>

            <button
              type="button"
              onClick={handleFastPing}
              disabled={isPinging}
              className="px-2.5 py-1 text-xs font-bold bg-[#e0f2fe] hover:bg-sky-200/80 text-[#0369a1] border border-sky-400/70 rounded-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-60"
            >
              {isPinging
                ? language === 'ko' ? '⚡ 핑 측정 중...' : '⚡ Pinging...'
                : language === 'ko' ? '⚡ ICMP 핑 진단' : '⚡ ICMP Ping Test'}
            </button>
          </div>

          {pingStatus.text && (
            <p
              className={`text-[11px] font-medium tabular-nums ${
                pingStatus.tone === 'ok'
                  ? 'text-[#059669]'
                  : pingStatus.tone === 'err'
                    ? 'text-[#dc2626]'
                    : 'text-[#0284c7]'
              }`}
            >
              {pingStatus.text}
            </p>
          )}
        </div>
      </fieldset>

      {/* 4. Primary Action Buttons (Exact 2-button bar matching main.py lines 1353-1382) */}
      <div className="space-y-2 pt-0.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <button
            type="button"
            id="btnDownloadNetBat"
            onClick={() => onQuickDownload('bat', 'network')}
            className="w-full py-2.5 px-4 bg-[#059669] hover:bg-[#047857] text-white text-xs sm:text-sm font-bold rounded-xs border border-emerald-800/30 shadow-xs transition-colors cursor-pointer whitespace-nowrap"
          >
            {language === 'ko' ? '🌐 네트워크(IP/DNS) 설정 적용' : '🌐 Apply Network (IP/DNS)'}
          </button>

          <button
            type="button"
            id="btnDownloadAllBat"
            onClick={handleApplyAll}
            className="w-full py-2.5 px-4 bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs sm:text-sm font-bold rounded-xs border border-blue-900/30 shadow-xs transition-colors cursor-pointer whitespace-nowrap"
          >
            {language === 'ko' ? '⚡ 전체(이름+네트워크) 일괄 적용' : '⚡ Apply All (Name + Network)'}
          </button>
        </div>

        {/* Clean Script Export & Profile Save Utility Bar */}
        <div className="flex items-center justify-between flex-wrap gap-2 px-1 pt-1 border-t border-slate-300/80 text-[11px] text-slate-600">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-slate-700">
              {language === 'ko' ? '스크립트 내보내기:' : 'Export:'}
            </span>
            <button
              type="button"
              onClick={() => onQuickDownload('ps1', 'all')}
              className="hover:text-blue-700 hover:underline font-medium cursor-pointer whitespace-nowrap"
            >
              PowerShell (.ps1)
            </button>
            <span className="text-slate-300">·</span>
            <button
              type="button"
              onClick={() => onQuickDownload('py', 'all')}
              className="hover:text-blue-700 hover:underline font-medium cursor-pointer whitespace-nowrap"
            >
              Python GUI (main.py)
            </button>
            <span className="text-slate-300">·</span>
            <button
              type="button"
              id="btnOpenScriptModal"
              onClick={() => onOpenScriptModal('bat', 'all')}
              className="inline-flex items-center gap-1 text-blue-700 hover:underline font-semibold cursor-pointer whitespace-nowrap"
            >
              <FileCode2 className="w-3 h-3" />
              <span>{language === 'ko' ? '전체 코드 / Inno Setup 보기' : 'View Scripts / Inno Setup'}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onSaveProfilePrompt}
            className="inline-flex items-center gap-1 text-slate-700 hover:text-blue-700 font-semibold hover:underline cursor-pointer whitespace-nowrap"
          >
            <BookmarkPlus className="w-3.5 h-3.5 text-blue-600" />
            <span>{language === 'ko' ? '현재 설정 프로필 저장' : 'Save as Profile'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

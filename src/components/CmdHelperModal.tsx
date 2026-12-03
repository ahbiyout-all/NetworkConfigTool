import React, { useState } from 'react';
import { X, Terminal, Copy, Check, BookOpen, ExternalLink } from 'lucide-react';
import { useLanguage } from '../utils/i18n';

interface CmdHelperModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CmdHelperModal: React.FC<CmdHelperModalProps> = ({ isOpen, onClose }) => {
  const { language } = useLanguage();
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  if (!isOpen) return null;

  const commands = language === 'ko' ? [
    {
      title: '현재 IP 및 DNS 구성 확인',
      cmd: 'ipconfig /all',
      desc: '모든 네트워크 어댑터의 IP, MAC 주소, DNS, DHCP 서버 확인'
    },
    {
      title: 'DNS 캐시 초기화 (DNS 플러시)',
      cmd: 'ipconfig /flushdns',
      desc: '잘못된 DNS 캐시 정보를 지우고 최신 레코드로 갱신'
    },
    {
      title: 'DHCP IP 갱신 (IP 재할당)',
      cmd: 'ipconfig /release && ipconfig /renew',
      desc: '기존 IP를 반환하고 공유기/DHCP 서버로부터 새 IP 수신'
    },
    {
      title: 'PowerShell: 고정 IP 설정 (예시)',
      cmd: 'New-NetIPAddress -InterfaceAlias "이더넷" -IPAddress "192.168.1.150" -PrefixLength 24 -DefaultGateway "192.168.1.1"',
      desc: '지정 인터페이스에 고정 IP와 게이트웨이 즉시 할당'
    },
    {
      title: 'PowerShell: DNS 서버 설정 (KT)',
      cmd: 'Set-DnsClientServerAddress -InterfaceAlias "이더넷" -ServerAddresses ("168.126.63.1","168.126.63.2")',
      desc: '지정 어댑터에 1차/2차 DNS 서버 등록'
    },
    {
      title: 'PowerShell: DHCP 자동 IP로 원복',
      cmd: 'Set-NetIPInterface -InterfaceAlias "이더넷" -Dhcp Enabled; Set-DnsClientServerAddress -InterfaceAlias "이더넷" -ResetServerAddresses',
      desc: '고정 IP를 해제하고 공유기 자동 IP/DNS 수신 모드로 전환'
    },
    {
      title: 'PowerShell: 컴퓨터 이름(호스트네임) 변경',
      cmd: 'Rename-Computer -NewName "MY-NEW-PC" -Force -Restart',
      desc: '컴퓨터 이름을 즉시 변경하고 자동 재부팅 수행'
    },
    {
      title: '연결 확인 및 연속 핑 테스트',
      cmd: 'ping 168.126.63.1 -t',
      desc: 'Ctrl+C를 누를 때까지 지속적으로 패킷 응답 시간과 패킷 로스 확인'
    }
  ] : [
    {
      title: 'Check Current IP & DNS Configuration',
      cmd: 'ipconfig /all',
      desc: 'View IPv4/v6 addresses, MAC physical address, gateway, and DNS servers.'
    },
    {
      title: 'Flush DNS Resolver Cache',
      cmd: 'ipconfig /flushdns',
      desc: 'Clear outdated DNS records and refresh DNS cache from nameservers.'
    },
    {
      title: 'Release & Renew DHCP IP Address',
      cmd: 'ipconfig /release && ipconfig /renew',
      desc: 'Release existing IP lease and request fresh IP parameters from router.'
    },
    {
      title: 'PowerShell: Assign Static IPv4 Address',
      cmd: 'New-NetIPAddress -InterfaceAlias "Ethernet" -IPAddress "192.168.1.150" -PrefixLength 24 -DefaultGateway "192.168.1.1"',
      desc: 'Configure static IP and default gateway on specified network adapter.'
    },
    {
      title: 'PowerShell: Set DNS Name Servers (Google DNS)',
      cmd: 'Set-DnsClientServerAddress -InterfaceAlias "Ethernet" -ServerAddresses ("8.8.8.8","8.8.4.4")',
      desc: 'Register primary and secondary DNS servers on the specified adapter.'
    },
    {
      title: 'PowerShell: Reset to DHCP Automatic IP & DNS',
      cmd: 'Set-NetIPInterface -InterfaceAlias "Ethernet" -Dhcp Enabled; Set-DnsClientServerAddress -InterfaceAlias "Ethernet" -ResetServerAddresses',
      desc: 'Clear static IP configurations and restore automatic DHCP IP allocation.'
    },
    {
      title: 'PowerShell: Rename Computer & Reboot',
      cmd: 'Rename-Computer -NewName "MY-NEW-PC" -Force -Restart',
      desc: 'Immediately change computer hostname and perform computer reboot.'
    },
    {
      title: 'Continuous Ping Connectivity Test',
      cmd: 'ping 8.8.8.8 -t',
      desc: 'Test network reachability and packet loss until terminated with Ctrl+C.'
    }
  ];

  const handleCopy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Terminal className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-base font-bold">
                {language === 'ko' ? 'Windows 네트워크 & 호스트네임 명령어 사전' : 'Windows Network & Hostname Command Reference'}
              </h3>
              <p className="text-xs text-slate-400">
                {language === 'ko' ? 'CMD 및 PowerShell 필수 관리자 명령어 치트시트' : 'Essential Administrator CMD & PowerShell Command Cheatsheet'}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 overflow-y-auto">
          {commands.map((item, idx) => (
            <div key={idx} className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">{item.title}</span>
                <button
                  type="button"
                  onClick={() => handleCopy(item.cmd, idx)}
                  className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded transition-colors cursor-pointer ${
                    copiedIndex === idx
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-white hover:bg-slate-200 text-slate-700 border border-slate-300'
                  }`}
                >
                  {copiedIndex === idx ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  {copiedIndex === idx 
                    ? (language === 'ko' ? '복사됨' : 'Copied') 
                    : (language === 'ko' ? '명령어 복사' : 'Copy')}
                </button>
              </div>
              <p className="text-[11px] text-slate-500">{item.desc}</p>
              <pre className="p-2 bg-slate-900 text-blue-300 font-mono text-xs rounded-lg overflow-x-auto select-all">
                {item.cmd}
              </pre>
            </div>
          ))}
        </div>

        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
          >
            {language === 'ko' ? '닫기' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { X, Calculator, Hash, Network, Layers, Copy, Check } from 'lucide-react';
import { calculateSubnet, isValidIPv4, prefixToMask, maskToPrefix } from '../utils/networkUtils';
import { useLanguage } from '../utils/i18n';

interface SubnetCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialIp?: string;
  initialMask?: string;
}

export const SubnetCalculatorModal: React.FC<SubnetCalculatorModalProps> = ({
  isOpen,
  onClose,
  initialIp = '192.168.1.150',
  initialMask = '255.255.255.0'
}) => {
  const { language } = useLanguage();
  const [ip, setIp] = useState(initialIp);
  const [prefix, setPrefix] = useState(maskToPrefix(initialMask) || 24);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const subnet = calculateSubnet(ip, prefix);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Calculator className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-base font-bold">
                {language === 'ko' ? 'IPv4 서브넷 계산기 & CIDR 매트릭스' : 'IPv4 Subnet Calculator & CIDR Matrix'}
              </h3>
              <p className="text-xs text-slate-400">
                {language === 'ko' ? '네트워크 ID, 브로드캐스트, 가용 호스트 범위 정밀 계산' : 'Calculate Network ID, Broadcast, and Usable Host IP Ranges'}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Controls */}
        <div className="p-6 space-y-5 overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">
                {language === 'ko' ? 'IP 주소' : 'IP Address'}
              </label>
              <input
                type="text"
                value={ip}
                onChange={(e) => setIp(e.target.value.trim())}
                placeholder="192.168.1.150"
                className="w-full px-3 py-2 text-xs font-mono bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">
                {language === 'ko' ? '서브넷 비트수 (CIDR Prefix)' : 'Subnet Prefix Length (CIDR)'}
              </label>
              <div className="flex items-center gap-2">
                <select
                  value={prefix}
                  onChange={(e) => setPrefix(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs font-mono bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
                >
                  {Array.from({ length: 32 }, (_, i) => 32 - i).map((p) => (
                    <option key={p} value={p}>
                      /{p} ({prefixToMask(p)})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {subnet ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[11px] text-slate-500 block">
                    {language === 'ko' ? '네트워크 ID (Network)' : 'Network ID'}
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-900">{subnet.networkAddress}</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[11px] text-slate-500 block">
                    {language === 'ko' ? '브로드캐스트 (Broadcast)' : 'Broadcast Address'}
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-900">{subnet.broadcastAddress}</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[11px] text-slate-500 block">
                    {language === 'ko' ? '서브넷 마스크' : 'Subnet Mask'}
                  </span>
                  <span className="text-xs font-mono font-bold text-blue-600">{subnet.subnetMask}</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[11px] text-slate-500 block">
                    {language === 'ko' ? '첫 번째 가용 IP' : 'First Usable IP'}
                  </span>
                  <span className="text-xs font-mono font-bold text-emerald-700">{subnet.firstUsableIp}</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[11px] text-slate-500 block">
                    {language === 'ko' ? '마지막 가용 IP' : 'Last Usable IP'}
                  </span>
                  <span className="text-xs font-mono font-bold text-emerald-700">{subnet.lastUsableIp}</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[11px] text-slate-500 block">
                    {language === 'ko' ? '가용 호스트 수' : 'Usable Hosts'}
                  </span>
                  <span className="text-xs font-bold text-blue-700">
                    {subnet.usableHosts.toLocaleString()} {language === 'ko' ? '개' : 'hosts'}
                  </span>
                </div>
              </div>

              {/* Binary View */}
              <div className="bg-slate-900 text-slate-200 p-3.5 rounded-xl text-xs font-mono space-y-1">
                <div className="text-slate-400 text-[10px]">
                  {language === 'ko' ? '이진수 마스크 비트 (Binary Subnet):' : 'Binary Subnet Mask Bits:'}
                </div>
                <div className="text-emerald-400">{subnet.binarySubnet}</div>
                <div className="text-slate-400 text-[10px] pt-1">
                  {language === 'ko' ? '구분: ' : 'Type: '}
                  {subnet.isPrivate 
                    ? (language === 'ko' ? '사설 IP 대역 (Private Network)' : 'Private Network') 
                    : (language === 'ko' ? '공인 IP 대역 (Public Network)' : 'Public Network')} · Class {subnet.ipClass}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-6 text-center text-slate-400 text-xs">
              {language === 'ko'
                ? '올바른 IPv4 주소를 입력하면 상세 서브넷 계산 결과가 표시됩니다.'
                : 'Enter a valid IPv4 address to calculate subnet ranges.'}
            </div>
          )}
        </div>

        {/* Footer */}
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

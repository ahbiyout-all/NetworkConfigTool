import React from 'react';
import { X, ShieldCheck, CheckCircle2, AlertTriangle, Monitor, FileCode2, Terminal, Lightbulb } from 'lucide-react';
import { useLanguage } from '../utils/i18n';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GuideModal: React.FC<GuideModalProps> = ({ isOpen, onClose }) => {
  const { language } = useLanguage();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-blue-600 rounded-lg">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-base font-bold">
                {language === 'ko' ? '컴퓨터 이름 및 IP 변경 사용 가이드' : 'Computer Name & Network Configuration Guide'}
              </h3>
              <p className="text-xs text-slate-400">
                {language === 'ko' ? 'Windows 환경에서의 안전한 설정 적용 및 실행 요령' : 'Safe execution tips and step-by-step instructions for Windows'}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 overflow-y-auto text-xs text-slate-700 leading-relaxed">
          {/* Step 1 */}
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center shrink-0 text-xs">
              1
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-sm text-slate-900">
                {language === 'ko' ? '설정값 입력 및 프리셋 선택' : 'Step 1: Configure Settings & Select Presets'}
              </h4>
              <p className="text-slate-600">
                {language === 'ko' ? (
                  <>
                    - <strong>컴퓨터 이름:</strong> 영문, 숫자, 하이픈(-) 조합 15자 이내로 입력하세요. (특수문자 및 공백 불가)<br />
                    - <strong>IP 주소 방식:</strong> DHCP(공유기 자동 할당) 또는 고정 IP를 선택하세요.<br />
                    - <strong>통신사 DNS:</strong> KT, SK, LG, 구글, 클라우드플레어 등 원하는 DNS 버튼을 클릭하면 1차/2차 서버가 자동 입력됩니다.
                  </>
                ) : (
                  <>
                    - <strong>Hostname:</strong> Use 1-15 characters with alphanumeric and hyphens without spaces.<br />
                    - <strong>IP Allocation:</strong> Select DHCP (Automatic) or Static IP.<br />
                    - <strong>DNS Presets:</strong> Click Google, Cloudflare, Quad9, or local ISP buttons to automatically fill Primary and Secondary DNS addresses.
                  </>
                )}
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center shrink-0 text-xs">
              2
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-sm text-slate-900">
                {language === 'ko' ? '배치파일(.bat) 또는 PowerShell(.ps1) 다운로드' : 'Step 2: Download Batch (.bat) or PowerShell (.ps1)'}
              </h4>
              <p className="text-slate-600">
                {language === 'ko' ? (
                  <>하단의 <strong>[원클릭 스크립트 다운로드]</strong> 버튼을 누르면 Windows에서 즉시 실행 가능한 배치 스크립트 파일이 다운로드됩니다.</>
                ) : (
                  <>Click the one-click download buttons at the bottom to save your configured <code className="bg-slate-100 text-blue-700 px-1 py-0.5 rounded font-mono">.bat</code> or <code className="bg-slate-100 text-blue-700 px-1 py-0.5 rounded font-mono">.ps1</code> script.</>
                )}
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center shrink-0 text-xs">
              3
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-sm text-slate-900">
                {language === 'ko' ? '관리자 권한으로 실행' : 'Step 3: Run as Administrator'}
              </h4>
              <p className="text-slate-600">
                {language === 'ko' ? (
                  <>다운로드한 <code className="bg-slate-100 text-blue-700 px-1 py-0.5 rounded font-mono">.bat</code> 파일을 마우스 <strong>우클릭</strong> 후 <strong>[관리자 권한으로 실행]</strong>을 클릭하세요.</>
                ) : (
                  <>Right-click the downloaded script file and select <strong>[Run as administrator]</strong>.</>
                )}
              </p>
              <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-lg text-amber-800 flex items-start gap-2 mt-1">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  <strong>{language === 'ko' ? '주의:' : 'Important:'}</strong>{' '}
                  {language === 'ko' 
                    ? '컴퓨터 이름 변경이 완전히 적용되려면 실행 후 Windows를 반드시 1회 재부팅해야 합니다.'
                    : 'A system reboot is required for Windows to finalize the computer hostname change.'}
                </span>
              </div>
            </div>
          </div>

          {/* Python App Notice */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
            <div className="flex items-center gap-2 font-bold text-slate-900">
              <Lightbulb className="w-4 h-4 text-amber-500" />
              <span>{language === 'ko' ? 'Python 데스크톱 GUI 버전 사용을 원하시나요?' : 'Looking for Python Tkinter Desktop App?'}</span>
            </div>
            <p className="text-slate-600">
              {language === 'ko'
                ? '[스크립트 전체 보기] 팝업에서 Python Tkinter GUI (.py) 탭을 누르면 별도의 독립 실행형 파이썬 스크립트나 PyInstaller EXE 빌더를 다운로드하여 사용할 수 있습니다.'
                : 'In the [View Scripts] popup, switch to the Python Tkinter GUI (.py) tab to download standalone Python scripts or the one-click PyInstaller EXE builder.'}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
          >
            {language === 'ko' ? '확인 및 닫기' : 'Got it'}
          </button>
        </div>
      </div>
    </div>
  );
};

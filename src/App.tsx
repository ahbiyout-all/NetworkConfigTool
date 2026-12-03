import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { ConfiguratorCard } from './components/ConfiguratorCard';
import { ProfileManager } from './components/ProfileManager';
import { NetworkDiagnostics } from './components/NetworkDiagnostics';
import { ScriptViewerModal } from './components/ScriptViewerModal';
import { SubnetCalculatorModal } from './components/SubnetCalculatorModal';
import { CmdHelperModal } from './components/CmdHelperModal';
import { GuideModal } from './components/GuideModal';
import { PatchNotesModal } from './components/PatchNotesModal';
import { NativeDllModal } from './components/NativeDllModal';
import { UpdateNotificationModal } from './components/UpdateNotificationModal';
import { NetworkConfig } from './types';
import {
  DEFAULT_PROFILES,
  generateBatchScript,
  generatePowerShellScript,
  generatePythonScript,
  downloadFile
} from './utils/networkUtils';
import {
  DEVELOPER_NAME,
  COMPANY_URL,
  BLOG_URL,
  COPYRIGHT_TEXT,
  GITHUB_REPO_URL,
  checkGitHubUpdate,
  UpdateCheckResult
} from './utils/version';
import { useLanguage } from './utils/i18n';
import { Check, FileCode2, ShieldCheck } from 'lucide-react';

const STORAGE_KEY_PROFILES = 'net_config_profiles_v2';
const STORAGE_KEY_CURRENT = 'net_config_current_v2';

type ScriptTabType =
  | 'bat'
  | 'ps1'
  | 'py'
  | 'build'
  | 'buildpy'
  | 'version'
  | 'c_source'
  | 'c_header'
  | 'build_dll'
  | 'github_sync'
  | 'github_ci'
  | 'inno_iss'
  | 'blog_post';

export default function App() {
  const { language } = useLanguage();

  // Profiles state
  const [profiles, setProfiles] = useState<NetworkConfig[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PROFILES);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error(e);
    }
    return DEFAULT_PROFILES;
  });

  // Current active configuration
  const [currentConfig, setCurrentConfig] = useState<NetworkConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CURRENT);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return DEFAULT_PROFILES[0];
  });

  const [activeProfileId, setActiveProfileId] = useState<string>(currentConfig.id);

  // Native window view toggle (false = full desktop workspace, true = 540px native compact frame)
  const [isCompactWindow, setIsCompactWindow] = useState(false);

  // Inline save-profile prompt state (avoids window.prompt)
  const [isSaveProfileDialogOpen, setIsSaveProfileDialogOpen] = useState(false);
  const [inlineProfileName, setInlineProfileName] = useState('');

  // Modals
  const [isScriptModalOpen, setIsScriptModalOpen] = useState(false);
  const [scriptModalTab, setScriptModalTab] = useState<ScriptTabType>('bat');
  const [scriptModalMode, setScriptModalMode] = useState<'all' | 'name' | 'network'>('all');
  const [isSubnetModalOpen, setIsSubnetModalOpen] = useState(false);
  const [isCmdModalOpen, setIsCmdModalOpen] = useState(false);
  const [isGuideModalOpen, setIsGuideModalOpen] = useState(false);
  const [isPatchModalOpen, setIsPatchModalOpen] = useState(false);
  const [isNativeDllModalOpen, setIsNativeDllModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [updateInfo, setUpdateInfo] = useState<UpdateCheckResult | null>(null);
  const [isCheckingUpdate, setIsCheckingUpdate] = useState(false);

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Client IP lookup
  const [clientInfo, setClientInfo] = useState<{ ip?: string; timestamp?: string } | null>(null);

  // GitHub Releases real-time update check on startup
  useEffect(() => {
    checkGitHubUpdate()
      .then((result) => {
        setUpdateInfo(result);
        if (result.hasUpdate) {
          setIsUpdateModalOpen(true);
        }
      })
      .catch(() => {});
  }, []);

  const handleManualCheckUpdate = async () => {
    setIsCheckingUpdate(true);
    try {
      const res = await checkGitHubUpdate();
      setUpdateInfo(res);
      setIsUpdateModalOpen(true);
    } finally {
      setIsCheckingUpdate(false);
    }
  };

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_CURRENT, JSON.stringify(currentConfig));
  }, [currentConfig]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PROFILES, JSON.stringify(profiles));
  }, [profiles]);

  useEffect(() => {
    fetch('/api/my-ip')
      .then((res) => res.json())
      .then((data) => setClientInfo(data))
      .catch(() => {});
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const handleConfigChange = (updated: Partial<NetworkConfig>) => {
    setCurrentConfig((prev) => ({
      ...prev,
      ...updated,
      updatedAt: new Date().toISOString()
    }));
  };

  const handleSelectProfile = (profile: NetworkConfig) => {
    setCurrentConfig(profile);
    setActiveProfileId(profile.id);
    showToast(
      language === 'ko'
        ? `'${profile.profileName}' 프로필이 적용되었습니다.`
        : `Profile '${profile.profileName}' applied.`
    );
  };

  const handleSaveCurrentAsProfile = (profileName: string) => {
    const newId = `profile-${Date.now()}`;
    const newProfile: NetworkConfig = {
      ...currentConfig,
      id: newId,
      profileName,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setProfiles((prev) => [newProfile, ...prev]);
    setActiveProfileId(newId);
    showToast(
      language === 'ko'
        ? `'${profileName}' 프로필로 저장되었습니다.`
        : `Profile '${profileName}' saved.`
    );
  };

  const handleDeleteProfile = (id: string) => {
    setProfiles((prev) => prev.filter((p) => p.id !== id));
    showToast(language === 'ko' ? '프로필이 삭제되었습니다.' : 'Profile deleted.');
  };

  const handleImportProfiles = (newProfiles: NetworkConfig[]) => {
    setProfiles(newProfiles);
    if (newProfiles.length > 0) {
      setCurrentConfig(newProfiles[0]);
      setActiveProfileId(newProfiles[0].id);
    }
    showToast(
      language === 'ko'
        ? `${newProfiles.length}개의 프로필을 가져왔습니다.`
        : `Imported ${newProfiles.length} profiles.`
    );
  };

  const handleQuickDownload = (type: 'bat' | 'ps1' | 'py', mode: 'all' | 'name' | 'network' = 'all') => {
    const hostSuffix = currentConfig.computerName ? `_${currentConfig.computerName}` : '';
    const modeSuffix = mode === 'name' ? '_name_only' : mode === 'network' ? '_network_only' : '';
    const modeLabel =
      language === 'ko'
        ? mode === 'name'
          ? '컴퓨터 이름 전용'
          : mode === 'network'
            ? '네트워크 전용'
            : '전체 일괄'
        : mode === 'name'
          ? 'Hostname Only'
          : mode === 'network'
            ? 'Network Only'
            : 'All in One';

    if (type === 'bat') {
      const code = generateBatchScript(currentConfig, mode);
      downloadFile(`set_network${hostSuffix}${modeSuffix}.bat`, code);
      showToast(
        language === 'ko'
          ? `'set_network${hostSuffix}${modeSuffix}.bat' (${modeLabel}) 실행 파일이 준비되었습니다.`
          : `'set_network${hostSuffix}${modeSuffix}.bat' (${modeLabel}) downloaded.`
      );
    } else if (type === 'ps1') {
      const code = generatePowerShellScript(currentConfig, mode);
      downloadFile(`set_network${hostSuffix}${modeSuffix}.ps1`, code);
      showToast(
        language === 'ko'
          ? `'set_network${hostSuffix}${modeSuffix}.ps1' (${modeLabel}) PowerShell 스크립트가 다운로드되었습니다.`
          : `'set_network${hostSuffix}${modeSuffix}.ps1' (${modeLabel}) downloaded.`
      );
    } else {
      const code = generatePythonScript(currentConfig);
      downloadFile(`main.py`, code);
      showToast(
        language === 'ko'
          ? `'main.py' 파이썬 네이티브 GUI 스크립트가 다운로드되었습니다.`
          : `'main.py' Python GUI script downloaded.`
      );
    }
  };

  const handleOpenSaveProfileDialog = () => {
    setInlineProfileName(
      currentConfig.profileName || (language === 'ko' ? '새 네트워크 프로필' : 'New Network Profile')
    );
    setIsSaveProfileDialogOpen(true);
  };

  const handleConfirmSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inlineProfileName.trim()) return;
    handleSaveCurrentAsProfile(inlineProfileName.trim());
    setIsSaveProfileDialogOpen(false);
  };

  const handleOpenScriptModal = (
    tab: ScriptTabType = 'bat',
    mode: 'all' | 'name' | 'network' = 'all'
  ) => {
    setScriptModalTab(tab);
    setScriptModalMode(mode);
    setIsScriptModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#dce3ec] text-slate-900 py-3 sm:py-5 px-2 sm:px-4 flex flex-col items-center justify-start antialiased selection:bg-blue-600 selection:text-white">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#0f172a] text-white px-4 py-2.5 rounded-xs shadow-lg border border-slate-700 flex items-center gap-2 text-xs font-semibold">
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Windows Native Desktop Application Window Frame */}
      <div
        className={`w-full bg-[#f0f2f5] border border-slate-400/90 shadow-2xl rounded-sm overflow-hidden transition-[max-width] duration-200 ${
          isCompactWindow ? 'max-w-[560px]' : 'max-w-[1160px]'
        }`}
      >
        {/* Native Title Bar + Menu Bar + Dark Header Banner */}
        <Header
          onOpenGuide={() => setIsGuideModalOpen(true)}
          onOpenCmdHelper={() => setIsCmdModalOpen(true)}
          onOpenPatchNotes={() => setIsPatchModalOpen(true)}
          onOpenNativeDll={() => setIsNativeDllModalOpen(true)}
          onOpenScriptModal={(tab) => handleOpenScriptModal(tab || 'bat', 'all')}
          onOpenUpdateModal={() => setIsUpdateModalOpen(true)}
          hasUpdate={updateInfo?.hasUpdate ?? false}
          isCheckingUpdate={isCheckingUpdate}
          isCompactWindow={isCompactWindow}
          onToggleCompactWindow={() => setIsCompactWindow((prev) => !prev)}
          clientIp={clientInfo?.ip}
        />

        {/* Inline Save Profile Bar (Non-blocking replacement for window.prompt) */}
        {isSaveProfileDialogOpen && (
          <form
            onSubmit={handleConfirmSaveProfile}
            className="bg-blue-50 border-b border-blue-300 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
          >
            <div className="flex items-center gap-2 flex-1 min-w-[220px]">
              <span className="font-bold text-blue-900 whitespace-nowrap">
                {language === 'ko' ? '새 프로필 이름:' : 'Profile Name:'}
              </span>
              <input
                type="text"
                value={inlineProfileName}
                onChange={(e) => setInlineProfileName(e.target.value)}
                placeholder={language === 'ko' ? '예: 사무실 고정 IP' : 'e.g. Office Static'}
                className="flex-1 px-2.5 py-1 bg-white border border-blue-400 rounded-xs focus:outline-none focus:border-blue-600"
                autoFocus
              />
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="submit"
                className="px-3 py-1 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold rounded-xs cursor-pointer"
              >
                {language === 'ko' ? '프로필 저장' : 'Save'}
              </button>
              <button
                type="button"
                onClick={() => setIsSaveProfileDialogOpen(false)}
                className="px-2.5 py-1 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded-xs cursor-pointer"
              >
                {language === 'ko' ? '취소' : 'Cancel'}
              </button>
            </div>
          </form>
        )}

        {/* Main Desktop Application Body */}
        <main className="p-4">
          <div
            className={`grid grid-cols-1 gap-4 items-start ${
              isCompactWindow ? '' : 'lg:grid-cols-12'
            }`}
          >
            {/* Primary Native GUI Column (1:1 mirror of main.py) */}
            <div className={isCompactWindow ? '' : 'lg:col-span-7'}>
              <ConfiguratorCard
                config={currentConfig}
                onChange={handleConfigChange}
                onOpenScriptModal={handleOpenScriptModal}
                onQuickDownload={handleQuickDownload}
                onSaveProfilePrompt={handleOpenSaveProfileDialog}
                onOpenSubnetDetail={() => setIsSubnetModalOpen(true)}
                onNotify={showToast}
              />
            </div>

            {/* Companion Native Tools Column (Hidden in 540px Compact Native mode) */}
            {!isCompactWindow && (
              <div className="lg:col-span-5 space-y-4">
                <ProfileManager
                  profiles={profiles}
                  activeProfileId={activeProfileId}
                  onSelectProfile={handleSelectProfile}
                  onSaveCurrentAsProfile={handleSaveCurrentAsProfile}
                  onDeleteProfile={handleDeleteProfile}
                  onImportProfiles={handleImportProfiles}
                  onNotify={showToast}
                />

                <NetworkDiagnostics
                  currentGateway={currentConfig.gateway}
                  currentDns1={currentConfig.dns1}
                  currentDns2={currentConfig.dns2}
                />

                {/* Execution & Memo GroupBox */}
                <fieldset className="border border-slate-300 rounded-sm px-3.5 pt-2.5 pb-3 bg-[#f0f2f5]">
                  <legend className="px-1.5 text-xs font-bold text-slate-900">
                    {language === 'ko' ? '📝 프로필 메모 & 실행 안내' : '📝 Memo & Execution Guide'}
                  </legend>
                  <div className="space-y-2.5">
                    <input
                      type="text"
                      id="profileNotesInput"
                      value={currentConfig.notes || ''}
                      onChange={(e) => handleConfigChange({ notes: e.target.value })}
                      placeholder={
                        language === 'ko'
                          ? '메모 입력 (예: 본사 4층 개발팀 고정 IP)'
                          : 'Notes (e.g. HQ 4F Dev Team Static IP)'
                      }
                      className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-400 rounded-xs focus:outline-none focus:border-blue-600"
                    />
                    <div className="flex items-start gap-2 text-[11px] text-slate-700 bg-white border border-slate-300 rounded-xs p-2.5 leading-relaxed">
                      <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-900">
                          {language === 'ko' ? 'Windows 즉시 적용 안내: ' : 'Windows Execution: '}
                        </span>
                        {language === 'ko'
                          ? '하단의 적용 버튼을 누르면 현재 설정이 반영된 관리자 실행용 .bat 스크립트가 즉시 생성·다운로드됩니다.'
                          : 'Clicking an Apply button downloads a ready-to-run administrator .bat script with your exact parameters.'}
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <button
                        type="button"
                        onClick={() => handleOpenScriptModal('inno_iss')}
                        className="inline-flex items-center gap-1 text-slate-700 hover:text-blue-700 hover:underline font-medium cursor-pointer"
                      >
                        <FileCode2 className="w-3.5 h-3.5 text-purple-700" />
                        <span>{language === 'ko' ? 'Inno Setup 인스톨러 스크립트' : 'Inno Setup Script'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleOpenScriptModal('blog_post')}
                        className="inline-flex items-center gap-1 text-slate-700 hover:text-amber-700 hover:underline font-medium cursor-pointer"
                      >
                        <span>{language === 'ko' ? '구글 블로그 공식 원고' : 'Google Blog Post'}</span>
                      </button>
                    </div>
                  </div>
                </fieldset>
              </div>
            )}
          </div>
        </main>

        {/* Native Footer (Exact match to main.py lines 1385-1420) */}
        <footer className="bg-[#f0f2f5] border-t border-slate-300 px-4 py-2.5 text-center text-[11px] space-y-1">
          <div className="flex items-center justify-center flex-wrap gap-x-3 gap-y-1">
            <span className="font-bold text-[#334155]">
              {language === 'ko' ? `개발자: ${DEVELOPER_NAME}` : `Developer: ${DEVELOPER_NAME}`}
            </span>
            <a
              href={COMPANY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#2563eb] underline hover:text-blue-800"
            >
              {language === 'ko' ? '🌐 (주)청운정보시스템 (cisnet.co.kr)' : '🌐 (주)청운정보시스템 (cisnet.co.kr)'}
            </a>
            <a
              href={BLOG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#d97706] underline hover:text-amber-800"
            >
              {language === 'ko' ? '📝 공식 Google 블로그' : '📝 Official Google Blog'}
            </a>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#6366f1] underline hover:text-indigo-800"
            >
              📂 GitHub (AhBiYout-all)
            </a>
            <button
              type="button"
              onClick={() => setIsPatchModalOpen(true)}
              className="text-[#059669] underline hover:text-emerald-800 cursor-pointer"
            >
              {language === 'ko' ? '패치노트 (/docs)' : 'Patch Notes (/docs)'}
            </button>
          </div>
          <p className="text-[#64748b] text-[11px]">{COPYRIGHT_TEXT}</p>
        </footer>
      </div>

      {/* Modals */}
      <ScriptViewerModal
        isOpen={isScriptModalOpen}
        onClose={() => setIsScriptModalOpen(false)}
        config={currentConfig}
        initialTab={scriptModalTab}
        initialMode={scriptModalMode}
      />

      <SubnetCalculatorModal
        isOpen={isSubnetModalOpen}
        onClose={() => setIsSubnetModalOpen(false)}
        initialIp={currentConfig.ipAddress}
        initialMask={currentConfig.subnetMask}
      />

      <CmdHelperModal
        isOpen={isCmdModalOpen}
        onClose={() => setIsCmdModalOpen(false)}
      />

      <GuideModal
        isOpen={isGuideModalOpen}
        onClose={() => setIsGuideModalOpen(false)}
      />

      <PatchNotesModal
        isOpen={isPatchModalOpen}
        onClose={() => setIsPatchModalOpen(false)}
      />

      <NativeDllModal
        isOpen={isNativeDllModalOpen}
        onClose={() => setIsNativeDllModalOpen(false)}
        onOpenPatchNotes={() => {
          setIsNativeDllModalOpen(false);
          setIsPatchModalOpen(true);
        }}
      />

      <UpdateNotificationModal
        isOpen={isUpdateModalOpen}
        onClose={() => setIsUpdateModalOpen(false)}
        updateInfo={updateInfo}
        onManualCheck={handleManualCheckUpdate}
        isChecking={isCheckingUpdate}
      />
    </div>
  );
}

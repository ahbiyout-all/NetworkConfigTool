import React, { useState } from 'react';
import {
  Plus,
  Trash2,
  Download,
  Upload,
  Check,
  ArrowRight
} from 'lucide-react';
import { NetworkConfig } from '../types';
import { downloadFile } from '../utils/networkUtils';
import { useLanguage } from '../utils/i18n';

interface ProfileManagerProps {
  profiles: NetworkConfig[];
  activeProfileId: string;
  onSelectProfile: (profile: NetworkConfig) => void;
  onSaveCurrentAsProfile: (profileName: string) => void;
  onDeleteProfile: (id: string) => void;
  onImportProfiles: (profiles: NetworkConfig[]) => void;
  onNotify?: (msg: string) => void;
  isAddingExternal?: boolean;
  onCloseAddingExternal?: () => void;
}

export const ProfileManager: React.FC<ProfileManagerProps> = ({
  profiles,
  activeProfileId,
  onSelectProfile,
  onSaveCurrentAsProfile,
  onDeleteProfile,
  onImportProfiles,
  onNotify,
  isAddingExternal = false,
  onCloseAddingExternal
}) => {
  const { language, t } = useLanguage();
  const [newProfileName, setNewProfileName] = useState('');
  const [isAddingLocal, setIsAddingLocal] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const showAddForm = isAddingLocal || isAddingExternal;

  const handleCreateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProfileName.trim()) return;
    onSaveCurrentAsProfile(newProfileName.trim());
    setNewProfileName('');
    setIsAddingLocal(false);
    onCloseAddingExternal?.();
  };

  const handleCancelAdd = () => {
    setIsAddingLocal(false);
    onCloseAddingExternal?.();
  };

  const handleExportProfiles = () => {
    const json = JSON.stringify(profiles, null, 2);
    downloadFile(
      `network_profiles_backup_${new Date().toISOString().slice(0, 10)}.json`,
      json,
      'application/json'
    );
    onNotify?.(
      language === 'ko'
        ? '프로필 JSON 백업 파일이 다운로드되었습니다.'
        : 'Profile JSON backup downloaded.'
    );
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (Array.isArray(parsed)) {
          onImportProfiles(parsed);
        } else {
          onNotify?.(
            language === 'ko'
              ? '올바른 프로필 JSON 파일 형식이 아닙니다.'
              : 'Invalid profile JSON format.'
          );
        }
      } catch {
        onNotify?.(
          language === 'ko'
            ? 'JSON 파싱 오류가 발생했습니다.'
            : 'JSON parsing error occurred.'
        );
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <fieldset className="border border-slate-300 rounded-sm px-3.5 pt-2.5 pb-3 bg-[#f0f2f5]">
      <legend className="px-1.5 text-xs font-bold text-slate-900">
        {language === 'ko' ? '💾 네트워크 프로필 관리자' : '💾 Network Profile Manager'}
      </legend>

      {/* Toolbar Row */}
      <div className="flex items-center justify-between flex-wrap gap-2 mb-2.5">
        <span className="text-[11px] text-slate-600">
          {language === 'ko'
            ? '저장된 프로필을 선택해 즉시 불러오거나 백업합니다.'
            : 'Load saved presets or backup as JSON.'}
        </span>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleExportProfiles}
            className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-xs transition-colors cursor-pointer whitespace-nowrap"
            title="프로필 JSON 백업 다운로드"
          >
            <Download className="w-3 h-3" />
            <span>{language === 'ko' ? '내보내기' : 'Export'}</span>
          </button>

          <label className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-xs transition-colors cursor-pointer whitespace-nowrap">
            <Upload className="w-3 h-3" />
            <span>{language === 'ko' ? '가져오기' : 'Import'}</span>
            <input
              type="file"
              accept=".json"
              onChange={handleImportFile}
              className="hidden"
            />
          </label>

          <button
            type="button"
            onClick={() => {
              if (showAddForm) {
                handleCancelAdd();
              } else {
                setIsAddingLocal(true);
              }
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold text-white bg-[#2563eb] hover:bg-[#1d4ed8] rounded-xs transition-colors cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-3 h-3" />
            <span>{language === 'ko' ? '새 프로필 추가' : 'Add Profile'}</span>
          </button>
        </div>
      </div>

      {/* Add Profile Inline Form */}
      {showAddForm && (
        <form
          onSubmit={handleCreateProfile}
          className="mb-3 p-2.5 bg-white border border-blue-300 rounded-xs flex flex-wrap items-center gap-2"
        >
          <input
            type="text"
            value={newProfileName}
            onChange={(e) => setNewProfileName(e.target.value)}
            placeholder={t.profileNewNamePlaceholder}
            className="flex-1 min-w-[160px] px-2.5 py-1 text-xs bg-slate-50 border border-slate-300 rounded-xs focus:outline-none focus:border-blue-600"
            autoFocus
          />
          <button
            type="submit"
            className="px-2.5 py-1 bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-bold rounded-xs cursor-pointer whitespace-nowrap"
          >
            {language === 'ko' ? '저장' : 'Save'}
          </button>
          <button
            type="button"
            onClick={handleCancelAdd}
            className="px-2 py-1 text-xs text-slate-600 hover:bg-slate-100 border border-slate-300 rounded-xs cursor-pointer whitespace-nowrap"
          >
            {language === 'ko' ? '취소' : 'Cancel'}
          </button>
        </form>
      )}

      {/* Compact Profile List */}
      <div className="space-y-2">
        {profiles.map((p) => {
          const isActive = p.id === activeProfileId;
          const isConfirmingDelete = pendingDeleteId === p.id;
          return (
            <div
              key={p.id}
              className={`p-2.5 rounded-xs border transition-colors ${
                isActive
                  ? 'bg-blue-50/90 border-blue-500'
                  : 'bg-white border-slate-300 hover:border-slate-400'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-bold text-slate-900 truncate">
                      {p.profileName}
                    </h4>
                    {isActive && (
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-blue-700 shrink-0">
                        <Check className="w-3 h-3" />
                        <span>{t.profileActiveBadge}</span>
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-slate-600 font-mono tabular-nums mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span>{p.interfaceName || '이더넷'}</span>
                    <span className="text-slate-300">·</span>
                    <span className={p.isDhcp ? 'text-[#059669] font-semibold' : 'text-slate-800 font-semibold'}>
                      {p.isDhcp ? 'DHCP (자동)' : `STATIC ${p.ipAddress}`}
                    </span>
                    {p.changeComputerName && p.computerName && (
                      <>
                        <span className="text-slate-300">·</span>
                        <span>{p.computerName}</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {!isActive && (
                    <button
                      type="button"
                      onClick={() => onSelectProfile(p)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold bg-[#f1f5f9] hover:bg-blue-600 hover:text-white text-slate-800 border border-slate-300 rounded-xs transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>{language === 'ko' ? '불러오기' : 'Apply'}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}

                  {profiles.length > 1 && (
                    isConfirmingDelete ? (
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteProfile(p.id);
                            setPendingDeleteId(null);
                          }}
                          className="px-2 py-1 text-[10px] font-bold bg-red-600 text-white rounded-xs cursor-pointer"
                        >
                          {language === 'ko' ? '삭제 확인' : 'Confirm'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setPendingDeleteId(null)}
                          className="px-1.5 py-1 text-[10px] bg-slate-200 text-slate-700 rounded-xs cursor-pointer"
                        >
                          {language === 'ko' ? '취소' : 'No'}
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPendingDeleteId(p.id)}
                        className="p-1 text-slate-400 hover:text-red-600 rounded-xs hover:bg-slate-100 cursor-pointer"
                        title={t.profileDeleteBtn}
                        aria-label={`${p.profileName} 삭제`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
};

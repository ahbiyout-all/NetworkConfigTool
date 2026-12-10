import React, { useState } from 'react';
import { 
  X, 
  Download, 
  ExternalLink, 
  Sparkles, 
  Copy, 
  Check, 
  FolderGit2, 
  ShieldCheck, 
  ArrowRight,
  RefreshCw,
  BellRing
} from 'lucide-react';
import { 
  UpdateCheckResult, 
  GITHUB_REPO_URL, 
  GITHUB_RELEASES_URL,
  APP_VERSION 
} from '../utils/version';

interface UpdateNotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  updateInfo: UpdateCheckResult | null;
  onManualCheck?: () => void;
  isChecking?: boolean;
}

export const UpdateNotificationModal: React.FC<UpdateNotificationModalProps> = ({
  isOpen,
  onClose,
  updateInfo,
  onManualCheck,
  isChecking = false
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const currentVer = updateInfo?.currentVersion || APP_VERSION;
  const latestVer = updateInfo?.latestVersion || currentVer;
  const hasUpdate = updateInfo?.hasUpdate ?? false;
  const targetDownloadUrl = updateInfo?.downloadUrl || updateInfo?.releaseUrl || GITHUB_RELEASES_URL;

  const handleCopyRepoUrl = () => {
    navigator.clipboard.writeText(GITHUB_REPO_URL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-2xl shadow-2xl border-2 border-slate-300 w-full max-w-xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="update-modal-title"
      >
        {/* Header */}
        <div className={`px-6 py-4.5 text-white flex items-center justify-between border-b ${
          hasUpdate 
            ? 'bg-gradient-to-r from-blue-700 via-indigo-700 to-indigo-900 border-indigo-600' 
            : 'bg-gradient-to-r from-slate-800 to-slate-900 border-slate-700'
        }`}>
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-xl flex items-center justify-center ${
              hasUpdate ? 'bg-white/20 text-yellow-300 shadow-inner' : 'bg-slate-700 text-slate-300'
            }`}>
              {hasUpdate ? <BellRing className="w-5 h-5 animate-bounce" /> : <ShieldCheck className="w-5 h-5" />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 id="update-modal-title" className="text-base font-bold tracking-tight">
                  {hasUpdate ? '새로운 버전 업데이트 알림' : '버전 상태 확인'}
                </h3>
                {hasUpdate && (
                  <span className="px-2 py-0.5 text-[10px] font-black uppercase tracking-wider rounded-full bg-amber-400 text-slate-900 shadow-sm">
                    NEW UPDATE
                  </span>
                )}
              </div>
              <p className="text-xs text-blue-100/80 mt-0.5">
                GitHub Releases 기반 실시간 자동 업데이트 알림 시스템
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto space-y-5 text-sm">
          {/* Version Comparison Card */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="bg-slate-200/80 rounded-lg px-3 py-2 text-center shrink-0">
                <span className="text-[10px] font-bold text-slate-500 uppercase block">현재 버전</span>
                <span className="text-sm font-extrabold text-slate-700">v{currentVer}</span>
              </div>

              <ArrowRight className="w-5 h-5 text-slate-400 shrink-0" />

              <div className={`rounded-lg px-3.5 py-2 text-center shrink-0 border ${
                hasUpdate 
                  ? 'bg-blue-600 text-white border-blue-500 shadow-sm' 
                  : 'bg-emerald-50 text-emerald-800 border-emerald-300'
              }`}>
                <span className={`text-[10px] font-bold uppercase block ${hasUpdate ? 'text-blue-100' : 'text-emerald-600'}`}>
                  {hasUpdate ? '최신 버전' : '최신 유지'}
                </span>
                <span className="text-sm font-extrabold">v{latestVer}</span>
              </div>
            </div>

            {hasUpdate ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300 self-start sm:self-center">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                업데이트 권장
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 self-start sm:self-center">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                최신 상태 유지 중
              </span>
            )}
          </div>

          {/* GitHub Repository Path Info */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <FolderGit2 className="w-3.5 h-3.5 text-indigo-600" />
                공식 GitHub 저장소 경로
              </span>
              <span className="text-[11px] text-slate-400 font-normal">AhBiYout-all 공식 채널</span>
            </label>
            <div className="flex items-center gap-2 bg-slate-900 text-slate-200 px-3.5 py-2.5 rounded-xl font-mono text-xs border border-slate-700">
              <span className="truncate flex-1 select-all">{GITHUB_REPO_URL}</span>
              <button
                type="button"
                onClick={handleCopyRepoUrl}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors shrink-0 text-[11px] font-sans font-semibold cursor-pointer border border-slate-600"
                title="GitHub 저장소 URL 복사"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? '복사됨' : '복사'}</span>
              </button>
            </div>
          </div>

          {/* Release Notes / Details */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700">
                {hasUpdate ? '최신 릴리스 패치 내역' : '현재 버전 정보 및 배포 내역'}
              </label>
              {updateInfo?.publishedAt && (
                <span className="text-[11px] text-slate-400 font-medium">
                  배포일: {updateInfo.publishedAt}
                </span>
              )}
            </div>
            <div className="bg-slate-100/80 rounded-xl p-3.5 border border-slate-200 text-xs text-slate-700 max-h-40 overflow-y-auto whitespace-pre-line leading-relaxed font-sans">
              <div className="font-bold text-slate-900 mb-1">
                {updateInfo?.releaseTitle || `v${latestVer} Release`}
              </div>
              {updateInfo?.releaseNotes || 'GitHub Releases에 등록된 최신 설치 파일 및 개선 사항입니다.'}
            </div>
          </div>

          {/* Installer Notice */}
          <div className="p-3 bg-blue-50 rounded-xl border border-blue-200 text-xs text-blue-900 flex items-start gap-2.5">
            <Download className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <strong className="font-bold block text-blue-950">공식 설치 파일 & 포터블 실행 파일 배포 안내</strong>
              GitHub 릴리스에는 <strong>PC용 공식 인스톨러(Setup .exe)</strong>와 <strong>무설치 포터블 실행 파일(Portable .exe)</strong>이 함께 생성되어 첨부됩니다.
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-slate-100 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {onManualCheck && (
              <button
                onClick={onManualCheck}
                disabled={isChecking}
                className="px-3 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50 transition-colors shadow-sm"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isChecking ? 'animate-spin text-blue-600' : ''}`} />
                <span>{isChecking ? '확인 중...' : '지금 다시 확인'}</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={updateInfo?.releaseUrl || GITHUB_RELEASES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg inline-flex items-center gap-1.5 cursor-pointer transition-colors shadow-sm"
            >
              <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
              <span>GitHub 릴리스 보기</span>
            </a>

            {hasUpdate ? (
              <a
                href={targetDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg inline-flex items-center gap-1.5 cursor-pointer transition-all shadow-md hover:shadow-lg active:scale-95"
              >
                <Download className="w-4 h-4" />
                <span>업데이트 다운로드</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-bold text-white bg-slate-800 hover:bg-slate-900 rounded-lg inline-flex items-center gap-1.5 cursor-pointer transition-colors shadow-sm"
              >
                <span>확인</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

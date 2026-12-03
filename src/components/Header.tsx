import React from 'react';
import {
  Network,
  Languages,
  Maximize2,
  Minimize2,
  RefreshCw,
  Minus,
  Square,
  X,
  ExternalLink
} from 'lucide-react';
import { APP_VERSION, BLOG_URL, COMPANY_NAME, COMPANY_URL, GITHUB_REPO_URL } from '../utils/version';
import { useLanguage } from '../utils/i18n';

interface HeaderProps {
  onOpenGuide: () => void;
  onOpenCmdHelper: () => void;
  onOpenPatchNotes: () => void;
  onOpenNativeDll: () => void;
  onOpenScriptModal: (tab?: 'bat' | 'ps1' | 'py' | 'build' | 'buildpy' | 'inno_iss' | 'blog_post' | 'github_ci') => void;
  onOpenUpdateModal?: () => void;
  hasUpdate?: boolean;
  isCheckingUpdate?: boolean;
  isCompactWindow: boolean;
  onToggleCompactWindow: () => void;
  clientIp?: string;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenGuide,
  onOpenCmdHelper,
  onOpenPatchNotes,
  onOpenNativeDll,
  onOpenScriptModal,
  onOpenUpdateModal,
  hasUpdate = false,
  isCheckingUpdate = false,
  isCompactWindow,
  onToggleCompactWindow,
  clientIp
}) => {
  const { language, toggleLanguage } = useLanguage();

  return (
    <header className="select-none">
      {/* 1. Windows Native Application Title Bar */}
      <div className="bg-white border-b border-slate-300 px-3 py-1.5 flex items-center justify-between gap-3 text-xs text-slate-800">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-5 h-5 rounded-xs bg-[#0f172a] text-[#38bdf8] flex items-center justify-center shrink-0">
            <Network className="w-3.5 h-3.5" />
          </span>
          <span className="font-semibold text-slate-900 truncate">
            {language === 'ko'
              ? `NetworkConfigTool v${APP_VERSION} - Windows 컴퓨터 이름 & IP 간편 설정기`
              : `NetworkConfigTool v${APP_VERSION} - Windows Network & Hostname Configurator`}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {clientIp && (
            <span className="hidden md:inline-block text-[11px] font-mono text-slate-500 mr-2 tabular-nums">
              {language === 'ko' ? `접속 IP: ${clientIp}` : `Client IP: ${clientIp}`}
            </span>
          )}

          <button
            type="button"
            onClick={toggleLanguage}
            className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-100 rounded-xs border border-slate-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            title={language === 'ko' ? 'Switch to English' : '한국어로 전환'}
          >
            <Languages className="w-3 h-3 text-blue-600" />
            <span>{language === 'ko' ? '한국어 / EN' : 'EN / 한국어'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleCompactWindow}
            className="hidden lg:inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-100 rounded-xs border border-slate-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            title={
              isCompactWindow
                ? '프로필/핑 모니터가 포함된 전체 워크스페이스로 확장'
                : '원본 Python GUI(540px) 단일 창 크기로 보기'
            }
          >
            {isCompactWindow ? (
              <>
                <Maximize2 className="w-3 h-3 text-blue-600" />
                <span>{language === 'ko' ? '전체 워크스페이스' : 'Full Workspace'}</span>
              </>
            ) : (
              <>
                <Minimize2 className="w-3 h-3 text-slate-600" />
                <span>{language === 'ko' ? '네이티브 단일 창' : 'Native Compact'}</span>
              </>
            )}
          </button>

          {/* Windows Caption Controls */}
          <div className="hidden sm:flex items-center ml-1 border-l border-slate-200 pl-1.5 text-slate-500">
            <button
              type="button"
              onClick={onToggleCompactWindow}
              className="p-1.5 hover:bg-slate-200/80 rounded-xs transition-colors cursor-pointer"
              aria-label="창 크기 전환"
              title={isCompactWindow ? '확장' : '축소'}
            >
              <Minus className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={onToggleCompactWindow}
              className="p-1.5 hover:bg-slate-200/80 rounded-xs transition-colors cursor-pointer"
              aria-label="창 최대화/복원"
              title={isCompactWindow ? '전체 워크스페이스' : '네이티브 단일 창'}
            >
              <Square className="w-2.5 h-2.5" />
            </button>
            <span
              className="p-1.5 text-slate-400 rounded-xs cursor-default"
              aria-hidden="true"
            >
              <X className="w-3 h-3" />
            </span>
          </div>
        </div>
      </div>

      {/* 2. Windows Native Menu Strip */}
      <nav
        aria-label="애플리케이션 메뉴"
        className="bg-[#f8fafc] border-b border-slate-300 px-2 py-1 flex items-center justify-between gap-4 overflow-x-auto text-xs text-slate-700"
      >
        <div className="flex items-center gap-0.5 shrink-0">
          <button
            type="button"
            onClick={() => onOpenScriptModal('bat')}
            className="px-2.5 py-1 hover:bg-blue-50 hover:text-blue-700 rounded-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {language === 'ko' ? '스크립트(.bat/.ps1/.py)' : 'Scripts (.bat/.ps1/.py)'}
          </button>
          <button
            type="button"
            onClick={() => onOpenScriptModal('inno_iss')}
            className="px-2.5 py-1 hover:bg-blue-50 hover:text-blue-700 rounded-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {language === 'ko' ? '인스톨러(installer.iss)' : 'Installer (.iss)'}
          </button>
          <button
            type="button"
            onClick={onOpenNativeDll}
            className="px-2.5 py-1 hover:bg-blue-50 hover:text-blue-700 rounded-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {language === 'ko' ? 'C 네이티브 DLL 엔진' : 'Native C DLL'}
          </button>
          <button
            type="button"
            onClick={onOpenCmdHelper}
            className="px-2.5 py-1 hover:bg-blue-50 hover:text-blue-700 rounded-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {language === 'ko' ? '명령어 가이드' : 'CMD Guide'}
          </button>
          <button
            type="button"
            onClick={onOpenGuide}
            className="px-2.5 py-1 hover:bg-blue-50 hover:text-blue-700 rounded-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {language === 'ko' ? '사용 가이드' : 'User Guide'}
          </button>
          <button
            type="button"
            onClick={onOpenPatchNotes}
            className="px-2.5 py-1 hover:bg-blue-50 hover:text-blue-700 rounded-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {language === 'ko' ? '패치노트 (/docs)' : 'Patch Notes'}
          </button>
        </div>

        <div className="hidden md:flex items-center gap-3 pr-1 text-[11px] text-slate-600 shrink-0">
          <a
            href={COMPANY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-700 hover:underline inline-flex items-center gap-0.5 whitespace-nowrap shrink-0"
          >
            <span>{COMPANY_NAME}</span>
            <ExternalLink className="w-2.5 h-2.5" />
          </a>
          <span className="text-slate-300">|</span>
          <a
            href={BLOG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-amber-700 hover:underline inline-flex items-center gap-0.5 whitespace-nowrap shrink-0"
          >
            <span>{language === 'ko' ? '공식 블로그' : 'Blog'}</span>
            <ExternalLink className="w-2.5 h-2.5" />
          </a>
          <span className="text-slate-300">|</span>
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-700 hover:underline inline-flex items-center gap-0.5 whitespace-nowrap shrink-0"
          >
            <span>GitHub</span>
            <ExternalLink className="w-2.5 h-2.5" />
          </a>
        </div>
      </nav>

      {/* 3. Native Dark Slate Header Banner (Exact match to main.py lines 871-930) */}
      <div className="bg-[#0f172a] text-white px-4 py-3 border-b border-slate-800">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <h1 className="text-[17px] font-extrabold tracking-tight text-[#38bdf8] whitespace-nowrap">
              NetworkConfigTool
            </h1>
            <span className="text-[11px] font-bold font-mono bg-[#1e293b] text-white px-2 py-0.5 rounded-xs border border-slate-700 whitespace-nowrap shrink-0">
              v{APP_VERSION}
            </span>
          </div>

          {onOpenUpdateModal && (
            <button
              type="button"
              onClick={onOpenUpdateModal}
              disabled={isCheckingUpdate}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold rounded-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                hasUpdate
                  ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                  : 'bg-[#2563eb] hover:bg-[#1d4ed8] text-white'
              }`}
              title="GitHub Releases 기반 실시간 자동 업데이트 확인"
            >
              <RefreshCw className={`w-3 h-3 ${isCheckingUpdate ? 'animate-spin' : ''}`} />
              <span>
                {isCheckingUpdate
                  ? language === 'ko' ? '확인 중...' : 'Checking...'
                  : hasUpdate
                    ? language === 'ko' ? '⚡ 새 버전 업데이트!' : '⚡ Update Available!'
                    : language === 'ko' ? '⚡ 업데이트 확인' : '⚡ Check Updates'}
              </span>
            </button>
          )}
        </div>

        <p className="text-xs font-bold text-[#cbd5e1] mt-1">
          {language === 'ko'
            ? 'Windows 컴퓨터 이름 & IP 간편 설정기'
            : 'Windows Network & Hostname Configurator'}
        </p>
        <p className="text-[11px] text-[#a7f3d0] mt-0.5 font-medium">
          {language === 'ko'
            ? '🚀 WinNetCoreNative.dll C 가속 활성화 (Web Preview Bridge · Win32 IpHlpApi 무중단 폴백)'
            : '🚀 WinNetCoreNative.dll C Engine Active (Web Preview Bridge · Win32 IpHlpApi Fallback)'}
        </p>
      </div>
    </header>
  );
};

import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  GitCommit, 
  Calendar, 
  Tag, 
  ShieldCheck, 
  FileText, 
  BookOpen, 
  ExternalLink, 
  Layers, 
  CheckCircle2, 
  AlertCircle,
  HelpCircle,
  FolderGit2
} from 'lucide-react';
import { 
  APP_VERSION, 
  APP_VERSION_LABEL, 
  APP_RELEASE_DATE, 
  DEVELOPER_NAME, 
  COMPANY_NAME, 
  COMPANY_URL, 
  BLOG_URL, 
  PATCH_HISTORY 
} from '../utils/version';
import { useLanguage } from '../utils/i18n';

interface PatchNotesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PatchNotesModal: React.FC<PatchNotesModalProps> = ({ isOpen, onClose }) => {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<'notes' | 'semver' | 'docs'>('notes');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-xl text-white shadow-md shadow-blue-500/20">
              <FolderGit2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white">
                  {language === 'ko' ? '버전 히스토리 & 패치노트 (Docs)' : 'Version History & Release Notes (Docs)'}
                </h2>
                <span className="bg-blue-900/60 text-blue-300 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-blue-700">
                  {APP_VERSION_LABEL}
                </span>
                <span className="bg-emerald-950/60 text-emerald-300 text-[11px] font-semibold px-2 py-0.5 rounded-md border border-emerald-800/80">
                  SemVer 2.0.0
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {language === 'ko'
                  ? '소프트웨어 변경 내역, 시맨틱 버저닝(MAJOR.MINOR.PATCH) 가이드 및 시스템 기술 문서'
                  : 'Software release notes, Semantic Versioning standards, and technical specifications'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 bg-slate-50 px-6 pt-2 gap-2 text-xs font-medium">
          <button
            onClick={() => setActiveTab('notes')}
            className={`pb-2.5 px-3 border-b-2 font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'notes'
                ? 'border-blue-600 text-blue-700 bg-white rounded-t-lg -mb-px'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <GitCommit className="w-4 h-4 text-blue-600" />
            <span>{language === 'ko' ? '패치노트 (Changelog)' : 'Changelog'}</span>
            <span className="bg-blue-100 text-blue-800 px-1.5 py-0.2 rounded-full text-[10px]">
              {PATCH_HISTORY.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('semver')}
            className={`pb-2.5 px-3 border-b-2 font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'semver'
                ? 'border-blue-600 text-blue-700 bg-white rounded-t-lg -mb-px'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="w-4 h-4 text-indigo-600" />
            <span>{language === 'ko' ? 'SemVer 3단계 원칙' : 'SemVer Principles'}</span>
          </button>

          <button
            onClick={() => setActiveTab('docs')}
            className={`pb-2.5 px-3 border-b-2 font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
              activeTab === 'docs'
                ? 'border-blue-600 text-blue-700 bg-white rounded-t-lg -mb-px'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileText className="w-4 h-4 text-emerald-600" />
            <span>{language === 'ko' ? '/docs 기술 문서 목록' : '/docs Technical Documents'}</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 text-slate-700 text-sm">
          {activeTab === 'notes' && (
            <div className="space-y-6">
              {PATCH_HISTORY.map((patch, idx) => (
                <div 
                  key={patch.version}
                  className={`p-5 rounded-xl border transition-all ${
                    idx === 0 
                      ? 'bg-blue-50/40 border-blue-200 ring-1 ring-blue-500/20' 
                      : 'bg-white border-slate-200 shadow-2xs'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-base font-bold text-slate-900">
                        v{patch.version}
                      </span>
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
                        patch.type === 'MAJOR' ? 'bg-rose-100 text-rose-800 border-rose-300' :
                        patch.type === 'MINOR' ? 'bg-blue-100 text-blue-800 border-blue-300' :
                        'bg-emerald-100 text-emerald-800 border-emerald-300'
                      }`}>
                        {patch.type}
                      </span>
                      {idx === 0 && (
                        <span className="bg-amber-100 text-amber-900 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-300">
                          {language === 'ko' ? '최신 버전' : 'Latest'}
                        </span>
                      )}
                      <h3 className="font-semibold text-slate-800 text-sm">
                        {patch.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{patch.date}</span>
                    </div>
                  </div>

                  {/* Highlights */}
                  {patch.highlights && patch.highlights.length > 0 && (
                    <div className="mb-3.5 bg-slate-50 p-3 rounded-lg border border-slate-200/80 text-xs space-y-1">
                      <div className="font-bold text-slate-800 flex items-center gap-1.5 mb-1 text-[11px]">
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                        {language === 'ko' ? '주요 핵심 변경사항:' : 'Key Highlights:'}
                      </div>
                      {patch.highlights.map((h, i) => (
                        <div key={i} className="text-slate-700 pl-1">
                          {h}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Detailed Added / Fixed lists */}
                  <div className="space-y-2 text-xs">
                    {patch.changes.added && patch.changes.added.length > 0 && (
                      <div>
                        <span className="font-bold text-emerald-700 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Added ({language === 'ko' ? '신규 기능' : 'New Features'}):
                        </span>
                        <ul className="list-disc list-inside ml-2 mt-1 space-y-0.5 text-slate-600">
                          {patch.changes.added.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {patch.changes.changed && patch.changes.changed.length > 0 && (
                      <div>
                        <span className="font-bold text-blue-700 flex items-center gap-1">
                          <Layers className="w-3.5 h-3.5" /> Changed ({language === 'ko' ? '개선 사항' : 'Improvements'}):
                        </span>
                        <ul className="list-disc list-inside ml-2 mt-1 space-y-0.5 text-slate-600">
                          {patch.changes.changed.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {patch.changes.fixed && patch.changes.fixed.length > 0 && (
                      <div>
                        <span className="font-bold text-amber-700 flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5" /> Fixed ({language === 'ko' ? '버그 수정 및 안정화' : 'Bug Fixes & Hardening'}):
                        </span>
                        <ul className="list-disc list-inside ml-2 mt-1 space-y-0.5 text-slate-600">
                          {patch.changes.fixed.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'semver' && (
            <div className="space-y-5">
              <div className="bg-slate-900 text-white p-5 rounded-xl border border-slate-800">
                <div className="flex items-center gap-2 mb-2">
                  <Tag className="w-5 h-5 text-amber-400" />
                  <h3 className="font-bold text-base text-white">Semantic Versioning 2.0.0 (MAJOR.MINOR.PATCH)</h3>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {language === 'ko'
                    ? '본 프로젝트는 변경 규모와 시스템 영향도에 따라 3단계로 엄격히 분리하여 버전을 부여합니다.'
                    : 'This project strictly adheres to Semantic Versioning 2.0.0 standards across all components.'}
                </p>
                <div className="mt-4 font-mono text-center text-xl bg-slate-950/80 p-3 rounded-lg border border-slate-800 text-amber-300">
                  v <span className="text-rose-400">MAJOR</span> . <span className="text-blue-400">MINOR</span> . <span className="text-emerald-400">PATCH</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/50">
                  <div className="flex items-center gap-1.5 font-bold text-rose-900 text-sm mb-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span>
                    1. MAJOR (주 버전)
                  </div>
                  <div className="text-xs text-rose-800 font-mono font-semibold mb-2">X.0.0</div>
                  <p className="text-xs text-rose-950/80 leading-relaxed">
                    {language === 'ko'
                      ? '하위 호환성이 유지되지 않는 대규모 아키텍처 전환, 핵심 프레임워크 전면 개편, 프로필 스키마의 파괴적 변경 시 증가합니다.'
                      : 'Incremented when making incompatible API changes, schema overhauls, or breaking legacy workflows.'}
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/50">
                  <div className="flex items-center gap-1.5 font-bold text-blue-900 text-sm mb-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
                    2. MINOR (부 버전)
                  </div>
                  <div className="text-xs text-blue-800 font-mono font-semibold mb-2">x.Y.0</div>
                  <p className="text-xs text-blue-950/80 leading-relaxed">
                    {language === 'ko'
                      ? '기존 하위 호환성을 완벽히 유지하면서 새로운 기능, 도구(예: 컴퓨터 이름 단독 적용 분리, EXE 빌더)가 추가될 때 증가합니다.'
                      : 'Incremented when adding functionality in a backwards compatible manner (e.g. Subnet calculator, i18n support).'}
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/50">
                  <div className="flex items-center gap-1.5 font-bold text-emerald-900 text-sm mb-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
                    3. PATCH (수정 버전)
                  </div>
                  <div className="text-xs text-emerald-800 font-mono font-semibold mb-2">x.y.Z</div>
                  <p className="text-xs text-emerald-950/80 leading-relaxed">
                    {language === 'ko'
                      ? '기능 추가 없이 버그 수정, 오프라인 예외 처리, 성능 최적화, 문서화(docs) 갱신 시 증가합니다.'
                      : 'Incremented when making backwards compatible bug fixes, performance improvements, or documentation syncs.'}
                  </p>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs space-y-2">
                <h4 className="font-bold text-slate-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  {language === 'ko' ? '코드 수정 특이점 발생 시 자동 동기화 체크리스트' : 'All-in-One Version Synchronization Checklist'}
                </h4>
                <ul className="list-disc list-inside space-y-1 text-slate-700 ml-2">
                  <li><strong>/docs/PATCHNOTES.md</strong>: {language === 'ko' ? '변경 내역(Added/Changed/Fixed) 및 버전 즉시 기록' : 'Log Added/Changed/Fixed release notes'}</li>
                  <li><strong>package.json</strong> & <strong>metadata.json</strong>: {language === 'ko' ? '버전 업데이트' : 'Sync version string'}</li>
                  <li><strong>src/utils/version.ts</strong>: <code>APP_VERSION</code> & <code>PATCH_HISTORY</code> {language === 'ko' ? '상수 갱신' : 'constants update'}</li>
                  <li>{language === 'ko' ? '웹 화면 상단 Header 배지 및 Footer 카피라이트 표기 동기화' : 'Header badge & footer copyright label sync'}</li>
                  <li><strong>main.py</strong>, <strong>build.py</strong>, <strong>version_info.txt</strong> {language === 'ko' ? '스크립트 헤더 주석 동기화' : 'Desktop GUI & PE metadata synchronization'}</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'docs' && (
            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-xl border border-blue-200 text-xs text-blue-900 flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-blue-950 mb-1">
                    {language === 'ko' ? '프로젝트 기술 문서 체계 (/docs)' : 'Project Technical Documentation (/docs)'}
                  </h4>
                  <p>
                    {language === 'ko'
                      ? '모든 기술 문서, 패치노트, 시스템 설계 명세, 사용자 매뉴얼은 루트 디렉터리의 /docs 폴더에 체계적으로 보관 및 최신화됩니다.'
                      : 'All technical documentation, patch notes, architecture designs, and user manuals are maintained under the /docs directory.'}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-2xs flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="font-bold text-slate-900 text-xs flex items-center gap-1.5 font-mono">
                      <FileText className="w-4 h-4 text-blue-600" />
                      docs/README.md
                    </div>
                    <p className="text-xs text-slate-500">
                      {language === 'ko' ? '프로젝트 종합 개요, 주요 핵심 기능 목록 및 개발자/회사 정보' : 'Project overview, key features, developer & company specifications'}
                    </p>
                  </div>
                  <span className="text-[11px] font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md">Overview</span>
                </div>

                <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-2xs flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="font-bold text-slate-900 text-xs flex items-center gap-1.5 font-mono">
                      <FileText className="w-4 h-4 text-emerald-600" />
                      docs/PATCHNOTES.md
                    </div>
                    <p className="text-xs text-slate-500">
                      {language === 'ko' ? 'v1.0.0부터 최신 릴리즈까지의 전체 내역 및 상세 변경 기록' : 'Complete release history from v1.0.0 with full changelogs'}
                    </p>
                  </div>
                  <span className="text-[11px] font-semibold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md">Changelog</span>
                </div>

                <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-2xs flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="font-bold text-slate-900 text-xs flex items-center gap-1.5 font-mono">
                      <FileText className="w-4 h-4 text-indigo-600" />
                      docs/SEMVER_GUIDELINES.md
                    </div>
                    <p className="text-xs text-slate-500">
                      {language === 'ko' ? 'Semantic Versioning 3단계 원칙 및 버전 동기화 워크플로우' : 'Semantic Versioning rules and multi-file synchronization workflows'}
                    </p>
                  </div>
                  <span className="text-[11px] font-semibold bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-md">Standards</span>
                </div>

                <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-2xs flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="font-bold text-slate-900 text-xs flex items-center gap-1.5 font-mono">
                      <FileText className="w-4 h-4 text-amber-600" />
                      docs/USER_GUIDE.md
                    </div>
                    <p className="text-xs text-slate-500">
                      {language === 'ko' ? '웹 구성기, 파이썬 데스크톱 GUI 및 단일 EXE 빌더 사용자 매뉴얼' : 'User guide for Web Configurator, Python Desktop GUI, and portable EXE builder'}
                    </p>
                  </div>
                  <span className="text-[11px] font-semibold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-md">User Guide</span>
                </div>

                <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-2xs flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="font-bold text-slate-900 text-xs flex items-center gap-1.5 font-mono">
                      <FileText className="w-4 h-4 text-purple-600" />
                      docs/ARCHITECTURE.md
                    </div>
                    <p className="text-xs text-slate-500">
                      {language === 'ko' ? '시스템 설계도, 스크립트 엔진 구조 및 오프라인 장애 방지 설계 명세' : 'System architecture, offline script generation engine, and safety design'}
                    </p>
                  </div>
                  <span className="text-[11px] font-semibold bg-purple-100 text-purple-800 px-2 py-0.5 rounded-md">Architecture</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-slate-50 border-t border-slate-200 px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3 text-slate-500 flex-wrap">
            <span>{language === 'ko' ? '개발자:' : 'Author:'} <strong className="text-slate-800">{DEVELOPER_NAME}</strong></span>
            <span>·</span>
            <a
              href={COMPANY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline flex items-center gap-0.5"
            >
              {COMPANY_NAME}
              <ExternalLink className="w-3 h-3" />
            </a>
            <span>·</span>
            <a
              href={BLOG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-600 hover:underline flex items-center gap-0.5"
            >
              AhBiVibe Blog
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-lg text-xs transition-colors cursor-pointer"
          >
            {language === 'ko' ? '닫기' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};

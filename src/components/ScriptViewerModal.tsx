import React, { useState } from 'react';
import { 
  X, 
  Copy, 
  Check, 
  Download, 
  Terminal, 
  FileCode, 
  ShieldAlert, 
  Code2,
  Sparkles,
  PackageCheck,
  FileSpreadsheet,
  Info,
  Cpu,
  Layers,
  FolderGit2,
  Newspaper
} from 'lucide-react';
import { NetworkConfig } from '../types';
import { 
  generateBatchScript, 
  generatePowerShellScript, 
  generatePythonScript, 
  generatePortableExeBuildScript,
  generatePythonBuildScript,
  generateVersionInfoFile,
  generateNativeCSource,
  generateNativeCHeader,
  generateBuildDllBat,
  generateGitHubSyncBat,
  generateGitHubWorkflowYaml,
  generateInnoSetupScript,
  generateGoogleBlogPostMarkdown,
  downloadFile 
} from '../utils/networkUtils';
import { useLanguage } from '../utils/i18n';

interface ScriptViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: NetworkConfig;
  initialTab?: 'bat' | 'ps1' | 'py' | 'build' | 'buildpy' | 'version' | 'c_source' | 'c_header' | 'build_dll' | 'github_sync' | 'github_ci' | 'inno_iss' | 'blog_post';
  initialMode?: 'all' | 'name' | 'network';
}

export const ScriptViewerModal: React.FC<ScriptViewerModalProps> = ({
  isOpen,
  onClose,
  config,
  initialTab = 'bat',
  initialMode = 'all'
}) => {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<'bat' | 'ps1' | 'py' | 'build' | 'buildpy' | 'version' | 'c_source' | 'c_header' | 'build_dll' | 'github_sync' | 'github_ci' | 'inno_iss' | 'blog_post'>(initialTab);
  const [scriptMode, setScriptMode] = useState<'all' | 'name' | 'network'>(initialMode);
  const [copied, setCopied] = useState(false);

  React.useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  React.useEffect(() => {
    setScriptMode(initialMode);
  }, [initialMode]);

  if (!isOpen) return null;

  const batchCode = generateBatchScript(config, scriptMode);
  const ps1Code = generatePowerShellScript(config, scriptMode);
  const pyCode = generatePythonScript(config);
  const buildCode = generatePortableExeBuildScript();
  const buildPyCode = generatePythonBuildScript();
  const versionInfoCode = generateVersionInfoFile();
  const cSourceCode = generateNativeCSource();
  const cHeaderCode = generateNativeCHeader();
  const buildDllCode = generateBuildDllBat();
  const githubSyncCode = generateGitHubSyncBat();
  const githubCiCode = generateGitHubWorkflowYaml();
  const innoScriptCode = generateInnoSetupScript();
  const blogPostCode = generateGoogleBlogPostMarkdown();

  const currentCode = 
    activeTab === 'bat' 
      ? batchCode 
      : activeTab === 'ps1' 
      ? ps1Code 
      : activeTab === 'py' 
      ? pyCode 
      : activeTab === 'build'
      ? buildCode
      : activeTab === 'buildpy'
      ? buildPyCode
      : activeTab === 'version'
      ? versionInfoCode
      : activeTab === 'c_source'
      ? cSourceCode
      : activeTab === 'c_header'
      ? cHeaderCode
      : activeTab === 'build_dll'
      ? buildDllCode
      : activeTab === 'github_sync'
      ? githubSyncCode
      : activeTab === 'github_ci'
      ? githubCiCode
      : activeTab === 'inno_iss'
      ? innoScriptCode
      : blogPostCode;

  const modeSuffix = scriptMode === 'name' ? '_name_only' : scriptMode === 'network' ? '_network_only' : '';
  const currentFilename = 
    activeTab === 'bat' 
      ? `set_network_${config.computerName || 'config'}${modeSuffix}.bat`
      : activeTab === 'ps1'
      ? `set_network_${config.computerName || 'config'}${modeSuffix}.ps1`
      : activeTab === 'py'
      ? `main.py`
      : activeTab === 'build'
      ? `build_portable_exe.bat`
      : activeTab === 'buildpy'
      ? `build.py`
      : activeTab === 'version'
      ? `version_info.txt`
      : activeTab === 'c_source'
      ? `win_net_core.c`
      : activeTab === 'c_header'
      ? `win_net_core.h`
      : activeTab === 'build_dll'
      ? `build_dll.bat`
      : activeTab === 'github_sync'
      ? `github_sync.bat`
      : activeTab === 'github_ci'
      ? `release.yml`
      : activeTab === 'inno_iss'
      ? `installer.iss`
      : `GOOGLE_BLOG_POST.md`;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    downloadFile(currentFilename, currentCode);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-slate-900 text-slate-100 w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-800 flex flex-col max-h-[90vh] overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600/20 text-blue-400 rounded-lg border border-blue-500/30">
              <FileCode className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                {language === 'ko' ? '자동화 실행 스크립트 & 포터블 패키징 도구' : 'Automated Scripts & Portable Packaging Tools'}
              </h3>
              <p className="text-xs text-slate-400">
                {language === 'ko'
                  ? '원하는 스크립트 형식을 선택하여 복사하거나 파일로 바로 다운로드하세요.'
                  : 'Select your preferred script format to copy or download directly.'}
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

        {/* Tab Selection */}
        <div className="px-6 pt-3 bg-slate-950/60 border-b border-slate-800 flex items-center justify-between flex-wrap gap-2">
          <div className="flex space-x-1 overflow-x-auto">
            <button
              onClick={() => setActiveTab('bat')}
              className={`px-3.5 py-2 text-xs font-bold rounded-t-lg transition-all flex items-center gap-1.5 border-b-2 shrink-0 cursor-pointer ${
                activeTab === 'bat'
                  ? 'bg-slate-900 text-blue-400 border-blue-500'
                  : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-slate-900/50'
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              {language === 'ko' ? '배치 파일 (.bat)' : 'Batch (.bat)'}
              <span className="text-[10px] bg-blue-900/80 text-blue-300 px-1.5 py-0.2 rounded font-normal">
                {language === 'ko' ? '추천' : 'Rec'}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('ps1')}
              className={`px-3.5 py-2 text-xs font-bold rounded-t-lg transition-all flex items-center gap-1.5 border-b-2 shrink-0 cursor-pointer ${
                activeTab === 'ps1'
                  ? 'bg-slate-900 text-indigo-400 border-indigo-500'
                  : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-slate-900/50'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              PowerShell (.ps1)
            </button>

            <button
              onClick={() => setActiveTab('py')}
              className={`px-3.5 py-2 text-xs font-bold rounded-t-lg transition-all flex items-center gap-1.5 border-b-2 shrink-0 cursor-pointer ${
                activeTab === 'py'
                  ? 'bg-slate-900 text-emerald-400 border-emerald-500'
                  : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-slate-900/50'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Python GUI (main.py)
            </button>

            <button
              onClick={() => setActiveTab('buildpy')}
              className={`px-3.5 py-2 text-xs font-bold rounded-t-lg transition-all flex items-center gap-1.5 border-b-2 shrink-0 cursor-pointer ${
                activeTab === 'buildpy'
                  ? 'bg-slate-900 text-teal-400 border-teal-500'
                  : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-slate-900/50'
              }`}
            >
              <FileCode className="w-3.5 h-3.5" />
              {language === 'ko' ? 'Python 빌더 (build.py)' : 'Python Builder (build.py)'}
            </button>

            <button
              onClick={() => setActiveTab('build')}
              className={`px-3.5 py-2 text-xs font-bold rounded-t-lg transition-all flex items-center gap-1.5 border-b-2 shrink-0 cursor-pointer ${
                activeTab === 'build'
                  ? 'bg-slate-900 text-amber-400 border-amber-500'
                  : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-slate-900/50'
              }`}
            >
              <PackageCheck className="w-3.5 h-3.5" />
              {language === 'ko' ? '배치 빌더 (build.bat)' : 'Batch Builder (build.bat)'}
            </button>

            <button
              onClick={() => setActiveTab('version')}
              className={`px-3.5 py-2 text-xs font-bold rounded-t-lg transition-all flex items-center gap-1.5 border-b-2 shrink-0 cursor-pointer ${
                activeTab === 'version'
                  ? 'bg-slate-900 text-pink-400 border-pink-500'
                  : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-slate-900/50'
              }`}
            >
              <Info className="w-3.5 h-3.5" />
              {language === 'ko' ? '속성 메타데이터 (version_info.txt)' : 'PE Info (version_info.txt)'}
            </button>

            <button
              onClick={() => setActiveTab('c_source')}
              className={`px-3.5 py-2 text-xs font-bold rounded-t-lg transition-all flex items-center gap-1.5 border-b-2 shrink-0 cursor-pointer ${
                activeTab === 'c_source'
                  ? 'bg-slate-900 text-indigo-400 border-indigo-500'
                  : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-slate-900/50'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>C 소스 (win_net_core.c)</span>
            </button>

            <button
              onClick={() => setActiveTab('c_header')}
              className={`px-3.5 py-2 text-xs font-bold rounded-t-lg transition-all flex items-center gap-1.5 border-b-2 shrink-0 cursor-pointer ${
                activeTab === 'c_header'
                  ? 'bg-slate-900 text-cyan-400 border-cyan-500'
                  : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-slate-900/50'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>C 헤더 (win_net_core.h)</span>
            </button>

            <button
              onClick={() => setActiveTab('build_dll')}
              className={`px-3.5 py-2 text-xs font-bold rounded-t-lg transition-all flex items-center gap-1.5 border-b-2 shrink-0 cursor-pointer ${
                activeTab === 'build_dll'
                  ? 'bg-slate-900 text-amber-400 border-amber-500'
                  : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-slate-900/50'
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>DLL 빌더 (build_dll.bat)</span>
            </button>

            <button
              onClick={() => setActiveTab('github_sync')}
              className={`px-3.5 py-2 text-xs font-bold rounded-t-lg transition-all flex items-center gap-1.5 border-b-2 shrink-0 cursor-pointer ${
                activeTab === 'github_sync'
                  ? 'bg-slate-900 text-emerald-400 border-emerald-500'
                  : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-slate-900/50'
              }`}
            >
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>GitHub 동기화 (github_sync.bat)</span>
            </button>

            <button
              onClick={() => setActiveTab('github_ci')}
              className={`px-3.5 py-2 text-xs font-bold rounded-t-lg transition-all flex items-center gap-1.5 border-b-2 shrink-0 cursor-pointer ${
                activeTab === 'github_ci'
                  ? 'bg-slate-900 text-blue-400 border-blue-500'
                  : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-slate-900/50'
              }`}
            >
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>GitHub Actions (release.yml)</span>
            </button>

            <button
              onClick={() => setActiveTab('inno_iss')}
              className={`px-3.5 py-2 text-xs font-bold rounded-t-lg transition-all flex items-center gap-1.5 border-b-2 shrink-0 cursor-pointer ${
                activeTab === 'inno_iss'
                  ? 'bg-slate-900 text-purple-400 border-purple-500'
                  : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-slate-900/50'
              }`}
            >
              <PackageCheck className="w-3.5 h-3.5" />
              <span>Inno Setup (installer.iss)</span>
              <span className="text-[10px] bg-purple-900/80 text-purple-300 px-1.5 py-0.2 rounded font-normal">
                {language === 'ko' ? '인스톨러' : 'Setup'}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('blog_post')}
              className={`px-3.5 py-2 text-xs font-bold rounded-t-lg transition-all flex items-center gap-1.5 border-b-2 shrink-0 cursor-pointer ${
                activeTab === 'blog_post'
                  ? 'bg-slate-900 text-amber-400 border-amber-500'
                  : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-slate-900/50'
              }`}
            >
              <Newspaper className="w-3.5 h-3.5" />
              <span>{language === 'ko' ? '구글 블로그 공식 원고' : 'Google Blog Post'}</span>
              <span className="text-[10px] bg-amber-900/80 text-amber-300 px-1.5 py-0.2 rounded font-normal">
                Blogger
              </span>
            </button>
          </div>

          <div className="flex items-center gap-2 pb-2">
            <button
              onClick={handleCopy}
              className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                copied
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
              }`}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? (language === 'ko' ? '복사 완료!' : 'Copied!') : (language === 'ko' ? '전체 복사' : 'Copy All')}
            </button>

            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white rounded-lg shadow-sm transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              {currentFilename} {language === 'ko' ? '다운로드' : 'Download'}
            </button>
          </div>
        </div>

        {/* Scope selector bar for BAT & PS1 */}
        {(activeTab === 'bat' || activeTab === 'ps1') && (
          <div className="px-6 py-2 bg-slate-950/40 border-b border-slate-800/80 flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-slate-400 font-medium">
                {language === 'ko' ? '적용 범위 선택:' : 'Target Scope:'}
              </span>
              <div className="inline-flex rounded-lg bg-slate-900 p-0.5 border border-slate-800">
                <button
                  type="button"
                  onClick={() => setScriptMode('all')}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all cursor-pointer ${
                    scriptMode === 'all'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  ⚡ {language === 'ko' ? '전체 일괄 적용' : 'All (Both)'}
                </button>
                <button
                  type="button"
                  onClick={() => setScriptMode('name')}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all cursor-pointer ${
                    scriptMode === 'name'
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  💻 {language === 'ko' ? '컴퓨터 이름만' : 'Hostname Only'}
                </button>
                <button
                  type="button"
                  onClick={() => setScriptMode('network')}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all cursor-pointer ${
                    scriptMode === 'network'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  🌐 {language === 'ko' ? '네트워크(IP/DNS)만' : 'Network (IP/DNS) Only'}
                </button>
              </div>
            </div>
            <span className="text-[11px] text-slate-500 hidden sm:inline">
              {language === 'ko' ? '선택한 범위에 맞게 스크립트 코드가 실시간 갱신됩니다.' : 'Script code refreshes instantly for your chosen scope.'}
            </span>
          </div>
        )}

        {/* Version Info Header Summary when in version tab */}
        {activeTab === 'version' && (
          <div className="px-6 py-2.5 bg-slate-950/70 border-b border-slate-800 text-xs flex items-center justify-between gap-2 text-pink-300">
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-pink-400" />
              <span>
                {language === 'ko'
                  ? 'Windows 탐색기 [속성 → 자세히(Details)] 탭에 주입되는 PE 리소스 메타데이터 파일입니다.'
                  : 'PE resource metadata structure injected into Windows File Properties -> Details tab.'}
              </span>
            </div>
            <span className="text-[11px] text-slate-400 hidden sm:inline">PyInstaller --version-file</span>
          </div>
        )}

        {/* Code Content */}
        <div className="flex-1 overflow-auto p-4 bg-slate-900 font-mono text-xs text-slate-300 leading-relaxed select-text">
          <pre className="p-4 bg-slate-950 rounded-xl border border-slate-800 overflow-x-auto whitespace-pre-wrap">
            {currentCode}
          </pre>
        </div>

        {/* Execution Guidance Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 text-xs space-y-2">
          <div className="flex items-start gap-2 text-slate-300">
            <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-amber-300">
                {language === 'ko' ? '사용 및 패키징 가이드: ' : 'Usage & Packaging Guide: '}
              </span>
              {activeTab === 'bat' && (
                <span>
                  {language === 'ko' ? (
                    <>다운로드한 <code className="bg-slate-800 px-1 py-0.5 rounded text-blue-300">.bat</code> 파일을 마우스 우클릭한 뒤 <strong className="text-white">[관리자 권한으로 실행]</strong>을 클릭하세요. 자동으로 UAC 승격 및 네트워크 설정이 반영됩니다.</>
                  ) : (
                    <>Right-click the downloaded <code className="bg-slate-800 px-1 py-0.5 rounded text-blue-300">.bat</code> file and select <strong className="text-white">[Run as administrator]</strong>. UAC elevation and network settings will apply automatically.</>
                  )}
                </span>
              )}
              {activeTab === 'ps1' && (
                <span>
                  {language === 'ko' ? (
                    <>PowerShell 관리자 콘솔에서 <code className="bg-slate-800 px-1 py-0.5 rounded text-blue-300">Set-ExecutionPolicy RemoteSigned -Scope CurrentUser</code> 후 <code className="bg-slate-800 px-1 py-0.5 rounded text-blue-300">.\set_network.ps1</code>을 실행하세요.</>
                  ) : (
                    <>In PowerShell Administrator console, execute <code className="bg-slate-800 px-1 py-0.5 rounded text-blue-300">Set-ExecutionPolicy RemoteSigned -Scope CurrentUser</code> and then run <code className="bg-slate-800 px-1 py-0.5 rounded text-blue-300">.\set_network.ps1</code>.</>
                  )}
                </span>
              )}
              {activeTab === 'py' && (
                <span>
                  {language === 'ko' ? (
                    <>Python 3이 설치된 Windows에서 더블클릭하거나 <code className="bg-slate-800 px-1 py-0.5 rounded text-blue-300">python main.py</code>로 실행 시 데스크톱 GUI 창이 실행됩니다.</>
                  ) : (
                    <>Double-click or run <code className="bg-slate-800 px-1 py-0.5 rounded text-blue-300">python main.py</code> on any Windows system with Python 3 installed.</>
                  )}
                </span>
              )}
              {activeTab === 'build' && (
                <span>
                  {language === 'ko' ? (
                    <><code className="bg-slate-800 px-1 py-0.5 rounded text-amber-300">main.py</code>와 같은 폴더에 <code className="bg-slate-800 px-1 py-0.5 rounded text-amber-300">build_portable_exe.bat</code>를 저장하고 더블클릭하면, PyInstaller를 통해 <strong className="text-white">dist\NetworkConfigTool.exe</strong> 포터블 단일 실행 파일이 생성됩니다.</>
                  ) : (
                    <>Save <code className="bg-slate-800 px-1 py-0.5 rounded text-amber-300">build_portable_exe.bat</code> in the same folder as <code className="bg-slate-800 px-1 py-0.5 rounded text-amber-300">main.py</code> and double-click it. PyInstaller will compile <strong className="text-white">dist\NetworkConfigTool.exe</strong>.</>
                  )}
                </span>
              )}
              {activeTab === 'buildpy' && (
                <span>
                  {language === 'ko' ? (
                    <>터미널(CMD/PowerShell)에서 <code className="bg-slate-800 px-1 py-0.5 rounded text-teal-300">python build.py</code>를 실행하면 파일 속성(자세히 탭) 메타데이터 주입 및 단일 포터블 EXE 빌드가 완벽히 수행됩니다.</>
                  ) : (
                    <>Run <code className="bg-slate-800 px-1 py-0.5 rounded text-teal-300">python build.py</code> in CMD/PowerShell to inject PE metadata and build a standalone portable EXE with clean terminal logs.</>
                  )}
                </span>
              )}
              {activeTab === 'version' && (
                <span>
                  {language === 'ko' ? (
                    <>빌드된 <code className="bg-slate-800 px-1 py-0.5 rounded text-pink-300">NetworkConfigTool.exe</code> 마우스 우클릭 → [속성] → [자세히] 탭에 표시되는 파일 설명, 제품 버전, 저작권, 회사명, 원본 파일명 등의 구조체 정의 파일입니다.</>
                  ) : (
                    <>Defines the Windows PE metadata structure (File Description, Product Version, Copyright, Company Name) visible under executable Properties → Details tab.</>
                  )}
                </span>
              )}
              {activeTab === 'inno_iss' && (
                <span>
                  {language === 'ko' ? (
                    <>Inno Setup 6 스크립트입니다. <strong className="text-white">폴더 풀림(Unpacked Multi-File)</strong> 설치, 기존 앱 감지 시 <strong className="text-white">삭제/덮어쓰기 확인</strong>, <strong className="text-white">무인 설치(/VERYSILENT /SUPPRESSMSGBOXES)</strong>, 설치 시 <strong className="text-white">방화벽 규칙(기본 이름 및 버전 표기 이름) 사전 조용히 등록</strong>을 완벽히 수행합니다.</>
                  ) : (
                    <>Inno Setup 6 script. Features <strong className="text-white">unpacked multi-file</strong> installation, <strong className="text-white">overwrite/upgrade prompt</strong> for existing installs, <strong className="text-white">silent install switches</strong>, and silent <strong className="text-white">firewall rules registration</strong> (both base and versioned names).</>
                  )}
                </span>
              )}
              {activeTab === 'github_sync' && (
                <span>
                  {language === 'ko' ? (
                    <>개인정보/이메일 누출 사전 검증 후 변경사항을 안전하게 Git 스테이징하고 SemVer 태그를 생성하여 푸시하는 자동화 툴입니다.</>
                  ) : (
                    <>Automates privacy pre-checks, commits safe changes, creates SemVer tags, and pushes to GitHub repository.</>
                  )}
                </span>
              )}
              {activeTab === 'github_ci' && (
                <span>
                  {language === 'ko' ? (
                    <>Node.js 22 LTS 환경 기반 GitHub Actions 워크플로입니다. Inno Setup을 통해 인스톨러를 자동 컴파일하고 릴리스에 오직 인스톨 파일만 자산으로 첨부합니다.</>
                  ) : (
                    <>GitHub Actions workflow on Node.js 22 LTS runner. Compiles Inno Setup installer and attaches installer asset only to releases.</>
                  )}
                </span>
              )}
              {activeTab === 'blog_post' && (
                <span>
                  {language === 'ko' ? (
                    <>공식 Google Blogger 릴리즈 포스팅 원고입니다. <strong className="text-white">'제목-본문-업데이트-앱 그림-다운로드-버전정보-시스템 요구 사항-제작자 및 공식 채널 안내-전체 업데이트-추천 태그'</strong> 10단계 표준 구조로 작성되었으며, 전체 복사 후 블로그에 바로 게시할 수 있습니다.</>
                  ) : (
                    <>Official Google Blogger release post manuscript following the 10-step standardized structure: Title, Body, Updates, UI Diagram, Download, Version Info, System Requirements, Author & Channels, Full Changelog, and Recommended Tags.</>
                  )}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

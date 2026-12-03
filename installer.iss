; ==============================================================================
; Inno Setup 6 Script - Windows Network & Hostname Configurator
; 공식 명칭: Windows 컴퓨터 이름 & IP 간편 설정기
; 버전: v2.6.0
; 개발자: AhBiYout (GitHub: AhBiYout-all)
; 웹사이트: https://www.cisnet.co.kr | 소속회사: (주)청운정보시스템 (cisnet.co.kr) | 블로그: https://ahbiyoutvibe.blogspot.com/
; 저작권: © 2025-2026 AhBiYout All rights reserved.
;
; [배포 특징]
; 1. 폴더 풀림(Unpacked Multi-File) 개별파일 설치 구현 (단일 포터블 exe/불필요 문서 제외)
; 2. 기존 설치 감지 시 사용자에게 덮어쓰기/삭제 여부 확인 대화상자 표시
; 3. 무인 설치(Silent/Unattended Install: /SILENT, /VERYSILENT, /SUPPRESSMSGBOXES) 완벽 지원
; 4. 설치 시 Windows 방화벽 인바운드/아웃바운드 규칙 사전에 조용히 자동 등록
;    - 기본 이름: "Windows 컴퓨터 이름 & IP 간편 설정기"
;    - 버전 표기 이름: "Windows 컴퓨터 이름 & IP 간편 설정기 v2.6.0"
;    - 영문 명칭: "Windows Network & Hostname Configurator"
; 5. 프로그램 제거 시 등록된 방화벽 규칙 자동 정리(Delete)
; ==============================================================================

#define MyAppName "NetworkConfigTool"
#define MyAppSubtitle "Windows 컴퓨터 이름 & IP 간편 설정기"
#define MyAppNameEn "Windows Network & Hostname Configurator"
#define MyAppVersion "2.6.0"
#define MyAppPublisher "AhBiYout"
#define MyAppPublisherURL "https://www.cisnet.co.kr"
#define MyAppBlogURL "https://ahbiyoutvibe.blogspot.com/"
#define MyAppUpdatesURL "https://github.com/AhBiYout-all/NetworkConfigTool/releases"
#define MyAppExeName "NetworkConfigTool.exe"
#define MyAppId "{{E5D6F2C8-42A1-4B9F-8AE1-7B07CF92B601}}"

[Setup]
; 고유 애플리케이션 ID
AppId={#MyAppId}
AppName={#MyAppName}
AppVersion={#MyAppVersion}
AppVerName={#MyAppName} v{#MyAppVersion} ({#MyAppSubtitle})
AppPublisher={#MyAppPublisher}
AppPublisherURL={#MyAppPublisherURL}
AppSupportURL={#MyAppPublisherURL}
AppUpdatesURL={#MyAppUpdatesURL}
DefaultDirName={autopf}\NetworkConfigTool
DefaultGroupName={#MyAppName}
AllowNoIcons=yes
LicenseFile=
OutputDir=Output
OutputBaseFilename=NetworkConfigTool_Setup_v{#MyAppVersion}
SetupIconFile=icon.ico
Compression=lzma2/ultra64
SolidCompression=yes
WizardStyle=modern
PrivilegesRequired=admin
PrivilegesRequiredOverridesAllowed=commandline
ArchitecturesInstallIn64BitMode=x64compatible
DisableProgramGroupPage=auto
DisableDirPage=auto
DisableStartupPrompt=yes
CloseApplications=yes
RestartApplications=no
VersionInfoVersion=2.6.0.0
VersionInfoCompany=(주)청운정보시스템 (cisnet.co.kr)
VersionInfoDescription={#MyAppName} - {#MyAppSubtitle} 설치 프로그램
VersionInfoTextVersion=2.6.0
VersionInfoCopyright=© 2025-2026 AhBiYout All rights reserved.
UninstallDisplayIcon={app}\{#MyAppExeName}
UninstallDisplayName={#MyAppName} v{#MyAppVersion} ({#MyAppSubtitle})

[Languages]
Name: "korean"; MessagesFile: "compiler:Languages\Korean.isl"
Name: "english"; MessagesFile: "compiler:Default.isl"

[Messages]
korean.BeveledLabel=AhBiYout | (주)청운정보시스템 (cisnet.co.kr)
english.BeveledLabel=AhBiYout | (주)청운정보시스템 (cisnet.co.kr)

[Tasks]
Name: "desktopicon"; Description: "{cm:CreateDesktopIcon}"; GroupDescription: "{cm:AdditionalIcons}"; Flags: checkedonce
Name: "quicklaunchicon"; Description: "빠른 실행 아이콘 생성"; GroupDescription: "{cm:AdditionalIcons}"; Flags: unchecked; OnlyBelowVersion: 6.1; Languages: korean

[Files]
; ------------------------------------------------------------------------------
; [핵심] 폴더 풀림(Unpacked Multi-File) 개별파일 설치 구현
; PyInstaller --onedir 산출물(dist\NetworkConfigTool) 내의 개별 바이너리, DLL, 런타임 파일만 설치합니다.
; 불필요한 마크다운 문서(*.md), 텍스트(*.txt), 소스 파일, 포터블 단일 실행 파일은 절대 포함하지 않습니다.
; ------------------------------------------------------------------------------
Source: "dist\NetworkConfigTool\*"; DestDir: "{app}"; Excludes: "*.md,*.txt,*.log,*.py,*.bat,*.sh,*Portable*,*portable*"; Flags: ignoreversion recursesubdirs createallsubdirs
; 아이콘 파일 배포
Source: "icon.ico"; DestDir: "{app}"; Flags: ignoreversion

[Icons]
Name: "{group}\{#MyAppName}"; Filename: "{app}\{#MyAppExeName}"; IconFilename: "{app}\icon.ico"
Name: "{group}\{cm:UninstallProgram,{#MyAppName}}"; Filename: "{uninstallexe}"
Name: "{autodesktop}\{#MyAppName}"; Filename: "{app}\{#MyAppExeName}"; IconFilename: "{app}\icon.ico"; Tasks: desktopicon

[Run]
; ------------------------------------------------------------------------------
; [배포/설치 단계] 방화벽 규칙 사전에 조용히 등록 (Inbound & Outbound)
; 1. 기본 이름 등록
; 2. 버전 정보 포함 이름 등록
; 3. 영문 표준 명칭 등록
; ------------------------------------------------------------------------------
; 1) 기본 이름 (인바운드 / 아웃바운드)
Filename: "netsh.exe"; Parameters: "advfirewall firewall add rule name=""{#MyAppName}"" dir=in action=allow program=""{app}\{#MyAppExeName}"" enable=yes profile=any"; Flags: runhidden; StatusMsg: "Windows 방화벽 규칙 등록 중 ({#MyAppName} 인바운드)..."
Filename: "netsh.exe"; Parameters: "advfirewall firewall add rule name=""{#MyAppName}"" dir=out action=allow program=""{app}\{#MyAppExeName}"" enable=yes profile=any"; Flags: runhidden; StatusMsg: "Windows 방화벽 규칙 등록 중 ({#MyAppName} 아웃바운드)..."

; 2) 버전 정보가 붙은 상태의 앱 이름 (인바운드 / 아웃바운드)
Filename: "netsh.exe"; Parameters: "advfirewall firewall add rule name=""{#MyAppName} v{#MyAppVersion}"" dir=in action=allow program=""{app}\{#MyAppExeName}"" enable=yes profile=any"; Flags: runhidden; StatusMsg: "Windows 방화벽 규칙 등록 중 ({#MyAppName} v{#MyAppVersion} 인바운드)..."
Filename: "netsh.exe"; Parameters: "advfirewall firewall add rule name=""{#MyAppName} v{#MyAppVersion}"" dir=out action=allow program=""{app}\{#MyAppExeName}"" enable=yes profile=any"; Flags: runhidden; StatusMsg: "Windows 방화벽 규칙 등록 중 ({#MyAppName} v{#MyAppVersion} 아웃바운드)..."

; 3) 한글 부제 기본 이름 (인바운드 / 아웃바운드)
Filename: "netsh.exe"; Parameters: "advfirewall firewall add rule name=""{#MyAppSubtitle}"" dir=in action=allow program=""{app}\{#MyAppExeName}"" enable=yes profile=any"; Flags: runhidden; StatusMsg: "Windows 방화벽 규칙 등록 중 ({#MyAppSubtitle})..."
Filename: "netsh.exe"; Parameters: "advfirewall firewall add rule name=""{#MyAppSubtitle}"" dir=out action=allow program=""{app}\{#MyAppExeName}"" enable=yes profile=any"; Flags: runhidden; StatusMsg: "Windows 방화벽 규칙 등록 중 ({#MyAppSubtitle})..."

; 4) 한글 부제 + 버전 정보 포함 이름 (인바운드 / 아웃바운드)
Filename: "netsh.exe"; Parameters: "advfirewall firewall add rule name=""{#MyAppSubtitle} v{#MyAppVersion}"" dir=in action=allow program=""{app}\{#MyAppExeName}"" enable=yes profile=any"; Flags: runhidden; StatusMsg: "Windows 방화벽 규칙 등록 중 ({#MyAppSubtitle} v{#MyAppVersion})..."
Filename: "netsh.exe"; Parameters: "advfirewall firewall add rule name=""{#MyAppSubtitle} v{#MyAppVersion}"" dir=out action=allow program=""{app}\{#MyAppExeName}"" enable=yes profile=any"; Flags: runhidden; StatusMsg: "Windows 방화벽 규칙 등록 중 ({#MyAppSubtitle} v{#MyAppVersion})..."

; 5) 영문 표준 명칭 (인바운드 / 아웃바운드)
Filename: "netsh.exe"; Parameters: "advfirewall firewall add rule name=""{#MyAppNameEn}"" dir=in action=allow program=""{app}\{#MyAppExeName}"" enable=yes profile=any"; Flags: runhidden
Filename: "netsh.exe"; Parameters: "advfirewall firewall add rule name=""{#MyAppNameEn}"" dir=out action=allow program=""{app}\{#MyAppExeName}"" enable=yes profile=any"; Flags: runhidden

; 설치 완료 후 앱 자동 실행 옵션 (사용자 선택)
Filename: "{app}\\{#MyAppExeName}"; Description: "{cm:LaunchProgram,{#MyAppName}}"; Flags: nowait postinstall skipifsilent

[UninstallRun]
; ------------------------------------------------------------------------------
; [프로그램 제거 단계] 등록했던 방화벽 규칙 조용히 자동 삭제
; ------------------------------------------------------------------------------
Filename: "netsh.exe"; Parameters: "advfirewall firewall delete rule name=""{#MyAppName}"""; Flags: runhidden
Filename: "netsh.exe"; Parameters: "advfirewall firewall delete rule name=""{#MyAppName} v{#MyAppVersion}"""; Flags: runhidden
Filename: "netsh.exe"; Parameters: "advfirewall firewall delete rule name=""{#MyAppSubtitle}"""; Flags: runhidden
Filename: "netsh.exe"; Parameters: "advfirewall firewall delete rule name=""{#MyAppSubtitle} v{#MyAppVersion}"""; Flags: runhidden
Filename: "netsh.exe"; Parameters: "advfirewall firewall delete rule name=""{#MyAppNameEn}"""; Flags: runhidden

[Code]
// ==============================================================================
// 기존 앱 설치 감지 시 삭제/덮어쓰기 확인 및 무인 설치(Silent) 처리
// ==============================================================================

function GetUninstallString(): String;
var
  S: String;
begin
  Result := '';
  // 64비트 및 32비트 레지스트리 Uninstall 키 확인
  if RegQueryStringValue(HKLM, 'SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\{#MyAppId}_is1', 'UninstallString', S) then
    Result := S
  else if RegQueryStringValue(HKCU, 'SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\{#MyAppId}_is1', 'UninstallString', S) then
    Result := S;
end;

function IsAppAlreadyInstalled(): Boolean;
var
  InstalledPath: String;
begin
  Result := False;
  if GetUninstallString() <> '' then
  begin
    Result := True;
    Exit;
  end;
  
  if RegQueryStringValue(HKLM, 'SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\{#MyAppId}_is1', 'InstallLocation', InstalledPath) then
  begin
    if DirExists(InstalledPath) then
      Result := True;
  end;
end;

function InitializeSetup(): Boolean;
var
  MsgPrompt: String;
  Uninstaller: String;
  ResultCode: Integer;
  UserChoice: Integer;
begin
  Result := True;

  // 1. 무인 설치(Silent Mode: /SILENT, /VERYSILENT, /SUPPRESSMSGBOXES)일 경우
  // 대화상자 없이 바로 덮어쓰기/업그레이드 설치를 진행합니다.
  if WizardSilent() then
  begin
    Log('[InnoSetup] 무인 설치(Silent Mode) 감지됨: 기존 버전을 자동으로 덮어쓰고 최신 버전으로 업그레이드합니다.');
    Result := True;
    Exit;
  end;

  // 2. 기존 설치된 버전이 존재하는지 확인 후 삭제 / 덮어쓰기 / 취소 선택 제공
  if IsAppAlreadyInstalled() then
  begin
    Uninstaller := GetUninstallString();
    MsgPrompt := 
      '컴퓨터에 이전 버전의 [' + ExpandConstant('{#MyAppName}') + ']가 이미 설치되어 있습니다.' + #13#10 + #13#10 +
      '• 설치 대상 버전: v' + ExpandConstant('{#MyAppVersion}') + #13#10 +
      '• 진행 방식을 선택해 주세요:' + #13#10 + #13#10 +
      '[예(Y)]: 기존 앱을 먼저 삭제(제거)한 후 새로 설치' + #13#10 +
      '[아니오(N)]: 기존 파일 위에 덮어쓰기하여 업데이트 설치' + #13#10 +
      '[취소]: 설치 작업 중단';

    UserChoice := MsgBox(MsgPrompt, mbConfirmation, MB_YESNOCANCEL);

    if UserChoice = IDYES then
    begin
      if Uninstaller <> '' then
      begin
        Log('[InnoSetup] 사용자 선택(삭제 후 재설치): 기존 제거 프로그램 실행 -> ' + Uninstaller);
        if not Exec(RemoveQuotes(Uninstaller), '/VERYSILENT /SUPPRESSMSGBOXES /NORESTART', '', SW_SHOW, ewWaitUntilTerminated, ResultCode) then
        begin
          MsgBox('기존 설치 제거 중 오류가 발생했습니다. 덮어쓰기 설치로 전환하거나 수동 제거 후 다시 시도해 주세요.', mbError, MB_OK);
          Result := False;
          Exit;
        end;
      end;
      Result := True;
    end
    else if UserChoice = IDNO then
    begin
      Log('[InnoSetup] 사용자 선택(덮어쓰기 설치): 기존 파일을 덮어쓰고 계속 진행합니다.');
      Result := True;
    end
    else
    begin
      Log('[InnoSetup] 사용자가 설치를 취소하여 중단합니다.');
      Result := False;
      Exit;
    end;
  end;
end;

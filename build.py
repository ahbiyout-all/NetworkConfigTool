"""
NetworkConfigTool v2.6.0 - App & Installer Builder (Python Script)
개발자: AhBiYout
소속회사: (주)청운정보시스템 (cisnet.co.kr) | https://www.cisnet.co.kr
공식 Google 블로그: https://ahbiyoutvibe.blogspot.com/
저작권: © 2025-2026 AhBiYout All rights reserved.
기술 문서: docs/README.md, docs/PATCHNOTES.md, docs/SEMVER_GUIDELINES.md, docs/NATIVE_DLL_SPEC.md

기능:
1. Inno Setup 전용 폴더 풀림(Unpacked Multi-File, --onedir) 개별파일 패키징
   - 불필요한 문서(*.md, *.txt), 개발 파일, 포터블 파일 배포 폴더 제외 원칙 준수
2. Inno Setup 6 (ISCC.exe) 감지 시 정식 설치 인스톨러(NetworkConfigTool_Setup_v2.6.0.exe) 원클릭 자동 빌드
3. 독립 실행형 포터블 단일 EXE(NetworkConfigTool_v2.6.0.exe, --onefile) 빌드 지원
"""
import sys
import os
import subprocess
import shutil
import argparse

if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
if hasattr(sys.stderr, 'reconfigure'):
    sys.stderr.reconfigure(encoding='utf-8', errors='replace')

APP_VERSION = "2.6.0"
VERSION_INFO_CONTENT = """# UTF-8
# ==============================================================================
# Windows Executable Version Information Resource (PyInstaller / Windows PE Header)
# 이 파일은 생성되는 .exe 파일의 Windows 탐색기 [마우스 우클릭 -> 속성 -> 자세히] 탭 메타데이터를 정의합니다.
# ==============================================================================

VSVersionInfo(
  ffi=FixedFileInfo(
    # 파일 버전 및 제품 버전 (MAJOR, MINOR, PATCH, BUILD)
    filevers=(2, 6, 0, 0),
    prodvers=(2, 6, 0, 0),
    mask=0x3f,
    flags=0x0,
    OS=0x40004,
    fileType=0x1,
    subtype=0x0,
    date=(0, 0)
  ),
  kids=[
    StringFileInfo(
      [
        # 한국어(0412) / 유니코드(04b0)
        StringTable(
          u'041204b0',
          [
            StringStruct(u'CompanyName', u'(주)청운정보시스템 (cisnet.co.kr)'),
            StringStruct(u'FileDescription', u'NetworkConfigTool - Windows 컴퓨터 이름 & IP 간편 설정기'),
            StringStruct(u'FileVersion', u'2.6.0.0'),
            StringStruct(u'InternalName', u'NetworkConfigTool'),
            StringStruct(u'LegalCopyright', u'© 2025-2026 AhBiYout All rights reserved.'),
            StringStruct(u'OriginalFilename', u'NetworkConfigTool.exe'),
            StringStruct(u'ProductName', u'NetworkConfigTool'),
            StringStruct(u'ProductVersion', u'2.6.0'),
            StringStruct(u'Comments', u'Windows 컴퓨터 이름 및 고정IP/DHCP 간편 설정 유틸리티 (순수 창작 WinNetCoreNative.dll C엔진 & ARP IP 충돌 감지) | 소속: https://www.cisnet.co.kr | 블로그: https://ahbiyoutvibe.blogspot.com/'),
            StringStruct(u'LegalTrademarks', u'AhBiYout')
          ]
        ),
        # 영어(0409) / 유니코드(04b0)
        StringTable(
          u'040904b0',
          [
            StringStruct(u'CompanyName', u'(주)청운정보시스템 (cisnet.co.kr)'),
            StringStruct(u'FileDescription', u'NetworkConfigTool - Windows Network & Hostname Configurator'),
            StringStruct(u'FileVersion', u'2.6.0.0'),
            StringStruct(u'InternalName', u'NetworkConfigTool'),
            StringStruct(u'LegalCopyright', u'© 2025-2026 AhBiYout All rights reserved.'),
            StringStruct(u'OriginalFilename', u'NetworkConfigTool.exe'),
            StringStruct(u'ProductName', u'NetworkConfigTool'),
            StringStruct(u'ProductVersion', u'2.6.0'),
            StringStruct(u'Comments', u'Windows Computer Name & Static/DHCP IP Configurator (Native C Engine & ARP IP Conflict Detection) | https://www.cisnet.co.kr | blog: https://ahbiyoutvibe.blogspot.com/'),
            StringStruct(u'LegalTrademarks', u'AhBiYout')
          ]
        )
      ]
    ),
    VarFileInfo([VarStruct(u'Translation', [1042, 1200, 1033, 1200])])
  ]
)
"""

def run_cmd(cmd, check=True):
    print(f"\n[실행] {' '.join(cmd) if isinstance(cmd, list) else cmd}")
    return subprocess.run(cmd, shell=isinstance(cmd, str), check=check)

def ensure_version_file():
    """파일 속성 '자세히' 탭에 들어갈 version_info.txt 파일 확인 및 생성"""
    print("  * version_info.txt 파일 갱신 중 (v2.6.0 메타데이터 주입)...")
    with open("version_info.txt", "w", encoding="utf-8") as f:
        f.write(VERSION_INFO_CONTENT.strip())

def print_file_properties_summary():
    """Windows 파일 속성 '자세히' 탭에 주입되는 메타데이터 요약 출력"""
    print("\n" + "-" * 60)
    print("  [EXE 파일 속성 '자세히(Details)' 탭 메타데이터 정보]")
    print("-" * 60)
    print("  - 파일 설명 (FileDescription): Windows 컴퓨터 이름 & IP 간편 설정기")
    print("  - 파일 버전 (FileVersion):     2.6.0.0")
    print("  - 제품 이름 (ProductName):     Windows Network & Hostname Configurator")
    print("  - 제품 버전 (ProductVersion):  2.6.0")
    print("  - 저작권 (LegalCopyright):     © 2025-2026 AhBiYout All rights reserved.")
    print("  - 원본 파일 이름 (Filename):   NetworkConfigTool.exe")
    print("  - 회사 (CompanyName):          (주)청운정보시스템 (cisnet.co.kr) (https://www.cisnet.co.kr)")
    print("  - 주석/설명 (Comments):        고정IP/DHCP/호스트네임 간편 설정 도구 (WinNetCoreNative C 가속)")
    print("  - 법적 상표 (LegalTrademarks): AhBiYout")
    print("-" * 60)

def find_inno_setup_compiler():
    """시스템에 설치된 Inno Setup ISCC.exe 컴파일러 경로 탐색"""
    possible_paths = [
        shutil.which("iscc"),
        shutil.which("ISCC"),
        r"C:\Program Files (x86)\Inno Setup 6\ISCC.exe",
        r"C:\Program Files\Inno Setup 6\ISCC.exe",
        r"C:\Program Files (x86)\Inno Setup 5\ISCC.exe",
        r"C:\Program Files\Inno Setup 5\ISCC.exe",
        os.path.expandvars(r"%LOCALAPPDATA%\Programs\Inno Setup 6\ISCC.exe")
    ]
    for p in possible_paths:
        if p and os.path.exists(p):
            return p
    return None

def clean_unpacked_dir(target_dir):
    """폴더 풀림(Unpacked) 폴더 내에 불필요한 문서나 포터블 파일이 포함되지 않도록 정리"""
    if not os.path.exists(target_dir):
        return
    forbidden_extensions = ('.md', '.txt', '.log', '.git', '.py', '.bat', '.sh')
    for root, dirs, files in os.walk(target_dir):
        for f in files:
            name_lower = f.lower()
            if name_lower.endswith(forbidden_extensions) and not name_lower.startswith('license'):
                try:
                    os.remove(os.path.join(root, f))
                except Exception:
                    pass
            # 포터블 단일 실행 파일이 폴더 안에 포함되는 것 방지
            if 'portable' in name_lower:
                try:
                    os.remove(os.path.join(root, f))
                except Exception:
                    pass

def main():
    parser = argparse.ArgumentParser(description="NetworkConfigTool Builder")
    parser.add_argument(
        "--installer-only",
        action="store_true",
        help="폴더 풀림(--onedir) 및 Inno Setup 인스톨러만 생성 (포터블 EXE 제외)"
    )
    args = parser.parse_args()
    installer_only = args.installer_only or (os.environ.get("GITHUB_ACTIONS", "").lower() == "true")

    print("=" * 65)
    print("  NetworkConfigTool v2.6.0 - 빌더")
    print("  부제: Windows 컴퓨터 이름 & IP 간편 설정기")
    print("  개발자: AhBiYout (GitHub: AhBiYout-all)")
    print("  저작권: © 2025-2026 AhBiYout All rights reserved.")
    print("  소속회사: (주)청운정보시스템 (cisnet.co.kr) | https://www.cisnet.co.kr")
    print("  블로그: https://ahbiyoutvibe.blogspot.com/")
    print("=" * 65)

    # 1. PyInstaller 확인 및 설치
    print("\n[1/5] PyInstaller 설치 및 최신 버전 확인 중...")
    try:
        run_cmd([sys.executable, "-m", "pip", "install", "--upgrade", "pyinstaller"])
    except subprocess.CalledProcessError:
        print("\n[경고] PyInstaller 최신화 실패. 기존 버전을 사용하여 빌드를 계속합니다.")

    # 2. 이전 빌드 캐시 정리
    print("\n[2/5] 이전 빌드 임시 캐시 및 산출물 정리 중...")
    for folder in ["build", "dist", "Output"]:
        if os.path.exists(folder):
            try:
                shutil.rmtree(folder)
            except Exception as e:
                print(f"  - {folder} 정리 건너뜀: {e}")
    
    for f in os.listdir("."):
        if f.endswith(".spec"):
            try:
                os.remove(f)
            except Exception:
                pass

    if not os.path.exists("main.py"):
        print("\n[오류] 현재 폴더에 'main.py' 파일이 없습니다.")
        return

    ensure_version_file()
    print_file_properties_summary()

    # 3. Inno Setup용 폴더 풀림(Unpacked Multi-File, --onedir) 빌드
    print("\n[3/5] Inno Setup용 폴더 풀림(Unpacked Multi-File, --onedir) 빌드 실행...")
    onedir_cmd = [
        sys.executable, "-m", "PyInstaller",
        "--noconfirm",
        "--onedir",
        "--windowed",
        "--uac-admin",
        "--name=NetworkConfigTool",
        "--version-file=version_info.txt"
    ]
    if os.path.exists("icon.ico"):
        onedir_cmd.append("--icon=icon.ico")
        onedir_cmd.append("--add-data=icon.ico;.")
    if os.path.exists("WinNetCoreNative.dll"):
        onedir_cmd.append("--add-data=WinNetCoreNative.dll;.")

    onedir_cmd.append("main.py")

    try:
        run_cmd(onedir_cmd)
        unpacked_dir = os.path.join("dist", "NetworkConfigTool")
        clean_unpacked_dir(unpacked_dir)
        print(f"  ✅ 폴더 풀림 바이너리 생성 완료: {os.path.abspath(unpacked_dir)}")
        print("  ✅ 불필요한 문서(*.md) 및 포터블 단일 파일 제외 완료")
    except subprocess.CalledProcessError as e:
        print(f"\n[오류] PyInstaller --onedir 빌드 실패 (코드: {e.returncode})")
        return

    # 4. Inno Setup 컴파일러(ISCC.exe)를 통한 정식 인스톨러 생성
    print("\n[4/5] Inno Setup 6 설치 프로그램(Installer) 패키징 확인...")
    iscc_path = find_inno_setup_compiler()
    installer_built = False

    if iscc_path and os.path.exists("installer.iss"):
        print(f"  * Inno Setup 컴파일러 감지: {iscc_path}")
        try:
            run_cmd([iscc_path, "installer.iss"])
            installer_path = os.path.join("Output", f"NetworkConfigTool_Setup_v{APP_VERSION}.exe")
            if os.path.exists(installer_path):
                installer_built = True
                print(f"\n🎉 [성공] Inno Setup 공식 설치 프로그램 생성 완료!")
                print(f"  👉 인스톨러: {os.path.abspath(installer_path)}")
                print(f"  👉 크기: {os.path.getsize(installer_path) / (1024*1024):.2f} MB")
                print(f"  👉 무인 설치 지원: {os.path.basename(installer_path)} /VERYSILENT /SUPPRESSMSGBOXES")
                print("  👉 방화벽 규칙 사전 등록(기본이름 & v2.6.0 버전이름) 포함 완료")
        except subprocess.CalledProcessError as e:
            print(f"  [경고] Inno Setup 컴파일 실패: {e}")
    else:
        print("  * Inno Setup(ISCC.exe) 미설치 환경: installer.iss 스크립트가 준비되었습니다.")
        print("    (Inno Setup 6 설치 후 'iscc installer.iss'를 실행하여 빌드할 수 있습니다)")

    # 5. 독립 실행형 포터블 단일 EXE(--onefile) 병행 빌드 (인스톨러 전용 모드에서는 제외)
    if installer_only:
        print("\n[5/5] 인스톨러 전용 모드(--installer-only): 포터블 단일 EXE 빌드를 건너뜁니다.")
    else:
        print("\n[5/5] 단일 포터블 실행 파일(--onefile) 패키징 실행...")
        onefile_cmd = [
            sys.executable, "-m", "PyInstaller",
            "--noconfirm",
            "--onefile",
            "--windowed",
            "--uac-admin",
            "--name=NetworkConfigTool_Portable",
            "--version-file=version_info.txt"
        ]
        if os.path.exists("icon.ico"):
            onefile_cmd.append("--icon=icon.ico")
            onefile_cmd.append("--add-data=icon.ico;.")
        if os.path.exists("WinNetCoreNative.dll"):
            onefile_cmd.append("--add-data=WinNetCoreNative.dll;.")
        onefile_cmd.append("main.py")

        try:
            run_cmd(onefile_cmd)
            portable_src = os.path.join("dist", "NetworkConfigTool_Portable.exe")
            portable_dst = f"NetworkConfigTool_v{APP_VERSION}.exe"
            if os.path.exists(portable_src):
                shutil.copy2(portable_src, portable_dst)
                print(f"\n🎉 [성공] 단일 포터블 실행 파일 생성 완료: {os.path.abspath(portable_dst)}")
        except Exception as e:
            print(f"  - 포터블 빌드 알림: {e}")

    print("\n" + "=" * 65)
    print("  모든 빌드 및 패키징 작업이 성공적으로 완료되었습니다!")
    print("=" * 65)

if __name__ == "__main__":
    main()

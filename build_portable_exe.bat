@echo off
setlocal EnableExtensions
title NetworkConfigTool v2.6.0 - Portable EXE Builder (AhBiYout)
echo ==============================================================================
echo  NetworkConfigTool v2.6.0 - Windows Network ^& Hostname Configurator (Portable EXE)
echo  Developer: AhBiYout ^| Copyright: (c) 2025-2026 AhBiYout All rights reserved.
echo  Affiliation: Choungwoon Info System (cisnet.co.kr) ^| https://www.cisnet.co.kr
echo  Official Blog: https://ahbiyoutvibe.blogspot.com/
echo  Docs: docs/README.md, docs/PATCHNOTES.md, docs/SEMVER_GUIDELINES.md, docs/NATIVE_DLL_SPEC.md
echo ==============================================================================
echo.

cd /d "%~dp0"

echo [1/4] Checking Python environment and PyInstaller...
set "PY_CMD="
python --version >nul 2>&1
if not errorlevel 1 set "PY_CMD=python"
if defined PY_CMD goto :CHECK_MAIN
py --version >nul 2>&1
if not errorlevel 1 set "PY_CMD=py"
if defined PY_CMD goto :CHECK_MAIN

echo [ERROR] Python is not installed or not registered in PATH.
echo Please install Python from https://www.python.org/ and check "Add Python to PATH".
echo.
pause
exit /b 1

:CHECK_MAIN
if exist "main.py" goto :INSTALL_PYINSTALLER
echo [ERROR] main.py not found in %~dp0
echo Please place build_portable_exe.bat in the project root folder with main.py.
echo.
pause
exit /b 1

:INSTALL_PYINSTALLER
%PY_CMD% -m pip install --upgrade pyinstaller
if errorlevel 1 echo [WARN] Failed to upgrade PyInstaller. Continuing with existing installation...

echo.
echo [2/4] Cleaning previous build caches and temp folders...
if exist "build" rd /s /q "build" >nul 2>&1
if exist "dist" rd /s /q "dist" >nul 2>&1
if exist "*.spec" del /f /q "*.spec" >nul 2>&1

echo.
echo [3/4] Packaging single-file Portable EXE (UAC Admin + Version Metadata)...
set ADD_DATA=
if not exist "icon.ico" goto :SKIP_ICON
set ADD_DATA=--icon=icon.ico --add-data "icon.ico;."
echo   * Bundling application icon: icon.ico
:SKIP_ICON

if not exist "WinNetCoreNative.dll" goto :SKIP_DLL
set ADD_DATA=%ADD_DATA% --add-data "WinNetCoreNative.dll;."
echo   * Bundling native C accelerator: WinNetCoreNative.dll
:SKIP_DLL

set VERSION_FLAG=
if exist "version_info.txt" set VERSION_FLAG=--version-file=version_info.txt

%PY_CMD% -m PyInstaller --noconfirm --onefile --windowed --uac-admin --name=NetworkConfigTool %VERSION_FLAG% %ADD_DATA% main.py
if not errorlevel 1 goto :COPY_ARTIFACT
echo.
echo [ERROR] PyInstaller packaging failed. Please check the output above.
pause
exit /b 1

:COPY_ARTIFACT
echo.
echo [4/4] Copying build artifact and finalizing...
if not exist "dist\NetworkConfigTool.exe" goto :NO_ARTIFACT
copy /Y "dist\NetworkConfigTool.exe" "NetworkConfigTool_v2.6.0.exe" >nul 2>&1
echo.
echo ==============================================================================
echo  [SUCCESS] Single-file Portable EXE generated!
echo  - Filename: NetworkConfigTool_v2.6.0.exe
echo  - Location: %~dp0NetworkConfigTool_v2.6.0.exe
echo  - Check Windows File Properties Details tab for v2.6.0 metadata.
echo ==============================================================================
goto :DONE

:NO_ARTIFACT
echo [WARN] Executable was not found in dist folder.

:DONE
echo.
pause

@echo off
setlocal EnableExtensions
title WinNetCoreNative.dll Builder v2.6.0 - AhBiYout
echo ==============================================================================
echo  WinNetCoreNative.dll - Native C Network Core DLL Builder (v2.6.0)
echo  Developer: AhBiYout ^| Affiliation: Choungwoon Info System (cisnet.co.kr)
echo  Official Blog: https://ahbiyoutvibe.blogspot.com/
echo  Website: https://www.cisnet.co.kr
echo  Copyright: (c) 2025-2026 AhBiYout All rights reserved.
echo ==============================================================================
echo.

cd /d "%~dp0"

echo [1/3] Detecting C/C++ compiler environment...
set "COMPILER=NONE"

where cl.exe >nul 2>&1
if not errorlevel 1 (
    set "COMPILER=MSVC"
    echo   * Microsoft Visual C++ ^(MSVC cl.exe^) detected!
    goto :BUILD_MSVC
)

where gcc.exe >nul 2>&1
if not errorlevel 1 (
    set "COMPILER=GCC"
    echo   * MinGW-w64 / GCC compiler detected!
    goto :BUILD_GCC
)

where clang.exe >nul 2>&1
if not errorlevel 1 (
    set "COMPILER=CLANG"
    echo   * LLVM Clang compiler detected!
    goto :BUILD_CLANG
)

echo [WARN] No C compiler ^(cl.exe, gcc.exe, clang.exe^) found in PATH.
echo Please install Visual Studio C++ Build Tools or MinGW-w64 ^(GCC^).
echo.
if /i "%GITHUB_ACTIONS%"=="true" exit /b 0
if /i "%CI%"=="true" exit /b 0
pause
exit /b 1

:BUILD_MSVC
echo.
echo [2/3] Compiling 64-bit optimized Release DLL using MSVC ^(cl.exe^)...
set DEF_ARG=
if exist "def_file.def" set DEF_ARG=/DEF:def_file.def
cl.exe /nologo /O2 /MD /DWINNETCORE_EXPORTS /LD win_net_core.c /Fe:WinNetCoreNative.dll /link /DLL %DEF_ARG% ws2_32.lib iphlpapi.lib advapi32.lib kernel32.lib
if errorlevel 1 (
    echo [ERROR] MSVC build failed!
    if /i not "%GITHUB_ACTIONS%"=="true" pause
    exit /b 1
)
goto :COPY_OUTPUT

:BUILD_GCC
echo.
echo [2/3] Compiling high-performance DLL using MinGW-w64 GCC...
gcc -O3 -shared -DWINNETCORE_EXPORTS -o WinNetCoreNative.dll win_net_core.c -lws2_32 -liphlpapi -ladvapi32 -lkernel32 -s
if errorlevel 1 (
    echo [ERROR] GCC build failed!
    if /i not "%GITHUB_ACTIONS%"=="true" pause
    exit /b 1
)
goto :COPY_OUTPUT

:BUILD_CLANG
echo.
echo [2/3] Compiling high-performance DLL using LLVM Clang...
clang -O3 -shared -DWINNETCORE_EXPORTS -o WinNetCoreNative.dll win_net_core.c -lws2_32 -liphlpapi -ladvapi32 -lkernel32
if errorlevel 1 (
    echo [ERROR] Clang build failed!
    if /i not "%GITHUB_ACTIONS%"=="true" pause
    exit /b 1
)
goto :COPY_OUTPUT

:COPY_OUTPUT
echo.
echo [3/3] Copying build artifact to project root...
if exist "WinNetCoreNative.dll" (
    copy /Y "WinNetCoreNative.dll" "..\WinNetCoreNative.dll" >nul 2>&1
    echo   [SUCCESS] WinNetCoreNative.dll copied to project root directory.
    echo.
    echo ==============================================================================
    echo  Build Complete: WinNetCoreNative.dll
    echo  - SendARP IP Conflict Detection active
    echo  - Native ICMP Echo Ping active
    echo  - Fast GetAdaptersAddresses Enumeration active
    echo  - Atomic SetComputerNameExW Rename active
    echo ==============================================================================
) else (
    echo [ERROR] Output DLL file not found.
)

echo.
if /i "%GITHUB_ACTIONS%"=="true" exit /b 0
if /i "%CI%"=="true" exit /b 0
pause

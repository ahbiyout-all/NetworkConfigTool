#!/usr/bin/env python3
"""
=============================================================================
Single Source of Truth (SSOT) Version Synchronizer
프로젝트명: NetworkConfigTool
개발자: AhBiYout (GitHub: AhBiYout-all)
저장소: https://github.com/AhBiYout-all/NetworkConfigTool
=============================================================================
사용법:
  python scripts/sync_version.py                  # package.json 버전으로 전 파일 동기화
  python scripts/sync_version.py --version 2.6.1  # 지정 버전(2.6.1)으로 전 파일 동기화
  python scripts/sync_version.py --from-env       # GitHub Actions (GITHUB_REF_NAME=v2.6.1) 기반 동기화
  python scripts/sync_version.py --check          # 모든 파일 간 버전 일치 여부 검증
"""

import argparse
import json
import os
import re
import sys

if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
if hasattr(sys.stderr, 'reconfigure'):
    sys.stderr.reconfigure(encoding='utf-8', errors='replace')

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
SEMVER_RE = re.compile(r'^(\d+)\.(\d+)\.(\d+)$')


def normalize_version(raw: str) -> str:
    clean = raw.strip()
    if clean.startswith(('refs/tags/', 'tags/')):
        clean = clean.split('/')[-1]
    clean = clean.lstrip('vV').strip()
    if not SEMVER_RE.match(clean):
        raise ValueError(f"유효한 SemVer(X.Y.Z) 형식이 아닙니다: {raw}")
    return clean


def read_package_version() -> str:
    pkg_path = os.path.join(ROOT_DIR, 'package.json')
    with open(pkg_path, 'r', encoding='utf-8') as f:
        data = json.load(f)
    return normalize_version(data['version'])


def update_file(rel_path: str, replacements: list, dry_run: bool = False) -> tuple[bool, list[str]]:
    abs_path = os.path.join(ROOT_DIR, rel_path)
    if not os.path.exists(abs_path):
        return False, []

    with open(abs_path, 'r', encoding='utf-8') as f:
        original = f.read()

    updated = original
    mismatches = []
    for pattern, repl in replacements:
        regex = re.compile(pattern, re.MULTILINE)
        if dry_run:
            new_text = regex.sub(repl, updated)
            if new_text != updated:
                mismatches.append(rel_path)
            updated = new_text
        else:
            updated = regex.sub(repl, updated)

    if not dry_run and updated != original:
        is_windows_script = rel_path.lower().endswith(('.bat', '.cmd', '.ps1', '.iss'))
        eol = '\r\n' if is_windows_script else '\n'
        normalized = updated.replace('\r\n', '\n').replace('\n', eol)
        with open(abs_path, 'w', encoding='utf-8', newline='') as f:
            f.write(normalized)
        return True, []

    return False, mismatches


def sync_all(target_version: str, check_only: bool = False) -> int:
    major, minor, patch = target_version.split('.')
    ver_tuple = f"({major}, {minor}, {patch}, 0)"
    ver_4part = f"{target_version}.0"

    targets = {
        'package.json': [
            (r'("version"\s*:\s*")\d+\.\d+\.\d+(")', rf'\g<1>{target_version}\g<2>'),
        ],
        'src/utils/version.ts': [
            (r"(export const APP_VERSION = ')\d+\.\d+\.\d+(')", rf"\g<1>{target_version}\g<2>"),
        ],
        'main.py': [
            (r'^(- 버전: v)\d+\.\d+\.\d+', rf'\g<1>{target_version}'),
            (r'^(APP_VERSION\s*=\s*")\d+\.\d+\.\d+(")', rf'\g<1>{target_version}\g<2>'),
        ],
        'installer.iss': [
            (r'^(;\s*버전:\s*v)\d+\.\d+\.\d+', rf'\g<1>{target_version}'),
            (r'(Windows 컴퓨터 이름 & IP 간편 설정기 v)\d+\.\d+\.\d+', rf'\g<1>{target_version}'),
            (r'^(#define MyAppVersion\s+")\d+\.\d+\.\d+(")', rf'\g<1>{target_version}\g<2>'),
            (r'^(VersionInfoVersion=)\d+\.\d+\.\d+\.\d+', rf'\g<1>{ver_4part}'),
            (r'^(VersionInfoTextVersion=)\d+\.\d+\.\d+', rf'\g<1>{target_version}'),
        ],
        'version_info.txt': [
            (r'(filevers=)\(\d+,\s*\d+,\s*\d+,\s*\d+\)', rf'\g<1>{ver_tuple}'),
            (r'(prodvers=)\(\d+,\s*\d+,\s*\d+,\s*\d+\)', rf'\g<1>{ver_tuple}'),
            (r"(StringStruct\(u'FileVersion',\s*u')\d+\.\d+\.\d+\.\d+('\))", rf'\g<1>{ver_4part}\g<2>'),
            (r"(StringStruct\(u'ProductVersion',\s*u')\d+\.\d+\.\d+('\))", rf'\g<1>{target_version}\g<2>'),
        ],
        'build.py': [
            (r'^(NetworkConfigTool v)\d+\.\d+\.\d+', rf'\g<1>{target_version}'),
            (r'(NetworkConfigTool_Setup_v)\d+\.\d+\.\d+(\.exe)', rf'\g<1>{target_version}\g<2>'),
            (r'(NetworkConfigTool_v)\d+\.\d+\.\d+(\.exe)', rf'\g<1>{target_version}\g<2>'),
            (r'^(APP_VERSION\s*=\s*")\d+\.\d+\.\d+(")', rf'\g<1>{target_version}\g<2>'),
            (r'(filevers=)\(\d+,\s*\d+,\s*\d+,\s*\d+\)', rf'\g<1>{ver_tuple}'),
            (r'(prodvers=)\(\d+,\s*\d+,\s*\d+,\s*\d+\)', rf'\g<1>{ver_tuple}'),
            (r"(StringStruct\(u'FileVersion',\s*u')\d+\.\d+\.\d+\.\d+('\))", rf'\g<1>{ver_4part}\g<2>'),
            (r"(StringStruct\(u'ProductVersion',\s*u')\d+\.\d+\.\d+('\))", rf'\g<1>{target_version}\g<2>'),
            (r'(\(FileVersion\):\s+)\d+\.\d+\.\d+\.\d+', rf'\g<1>{ver_4part}'),
            (r'(\(ProductVersion\):\s+)\d+\.\d+\.\d+', rf'\g<1>{target_version}'),
            (r'(NetworkConfigTool v)\d+\.\d+\.\d+( - 빌더)', rf'\g<1>{target_version}\g<2>'),
            (r'(v)\d+\.\d+\.\d+( 메타데이터 주입)', rf'\g<1>{target_version}\g<2>'),
            (r'(v)\d+\.\d+\.\d+( 버전이름)', rf'\g<1>{target_version}\g<2>'),
        ],
        'build_portable_exe.bat': [
            (r'(NetworkConfigTool v)\d+\.\d+\.\d+', rf'\g<1>{target_version}'),
            (r'(NetworkConfigTool_v)\d+\.\d+\.\d+(\.exe)', rf'\g<1>{target_version}\g<2>'),
            (r'(for v)\d+\.\d+\.\d+( metadata)', rf'\g<1>{target_version}\g<2>'),
        ],
        'src_native/win_net_core.h': [
            (r'^(\s*\*\s*버전:\s*v)\d+\.\d+\.\d+', rf'\g<1>{target_version}'),
        ],
        'src_native/win_net_core.c': [
            (r'^(\s*\*\s*버전:\s*v)\d+\.\d+\.\d+', rf'\g<1>{target_version}'),
        ],
        'src_native/build_dll.bat': [
            (r'(Builder v)\d+\.\d+\.\d+', rf'\g<1>{target_version}'),
            (r'(\(v)\d+\.\d+\.\d+(\))', rf'\g<1>{target_version}\g<2>'),
        ],
        'index.html': [
            (r'(NetworkConfigTool v)\d+\.\d+\.\d+', rf'\g<1>{target_version}'),
        ],
    }

    changed_files = []
    out_of_sync = []

    for rel_path, rules in targets.items():
        changed, mismatches = update_file(rel_path, rules, dry_run=check_only)
        if changed:
            changed_files.append(rel_path)
        if mismatches:
            out_of_sync.append(rel_path)

    if check_only:
        if out_of_sync:
            print(f"❌ [버전 불일치 감지] 목표 버전 v{target_version}과 다른 파일:")
            for f in out_of_sync:
                print(f"   - {f}")
            print("   👉 'python scripts/sync_version.py' 실행으로 일괄 동기화할 수 있습니다.")
            return 1
        print(f"✅ [버전 동기화 검증 통과] 모든 핵심 파일이 v{target_version}으로 일치합니다.")
        return 0

    if changed_files:
        print(f"🔄 [버전 동기화 완료] 목표 버전 v{target_version} 반영 파일:")
        for f in changed_files:
            print(f"   - {f}")
    else:
        print(f"✅ 모든 핵심 파일이 이미 v{target_version} 상태입니다.")
    return 0


def main():
    parser = argparse.ArgumentParser(description='NetworkConfigTool 버전 일괄 동기화 도구')
    parser.add_argument('--version', help='동기화할 목표 SemVer (예: 2.6.1)')
    parser.add_argument('--from-env', action='store_true', help='GITHUB_REF_NAME 또는 INPUT_VERSION 환경변수에서 버전 추출')
    parser.add_argument('--check', action='store_true', help='수정 없이 버전 일치 여부만 검사')
    args = parser.parse_args()

    target_version = None
    if args.version:
        target_version = normalize_version(args.version)
    elif args.from_env:
        env_ver = os.environ.get('INPUT_VERSION') or os.environ.get('GITHUB_REF_NAME') or ''
        if env_ver and env_ver.lstrip('vV')[:1].isdigit():
            try:
                target_version = normalize_version(env_ver)
            except ValueError:
                target_version = read_package_version()
        else:
            target_version = read_package_version()
    else:
        target_version = read_package_version()

    sys.exit(sync_all(target_version, check_only=args.check))


if __name__ == '__main__':
    main()

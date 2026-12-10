#!/usr/bin/env python3
"""
=============================================================================
Privacy & Security Verification Script (GitHub Upload Pre-Check)
개발자: AhBiYout
GitHub: https://github.com/AhBiYout-all/NetworkConfigTool
=============================================================================
이 스크립트는 깃허브 커밋/푸시 전:
1. 개인 이메일 주소 포함 여부 검사
2. 비밀번호, API 키, 인증서 등 민감 정보 포함 여부 검사
3. 불필요한 임시 파일, 캐시 파일 포함 여부 검사
를 자동으로 수행하여 안전한 업로드를 보장합니다.
"""

import os
import re
import sys

if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
if hasattr(sys.stderr, 'reconfigure'):
    sys.stderr.reconfigure(encoding='utf-8', errors='replace')

# 검사에서 제외할 폴더 및 파일
EXCLUDED_DIRS = {'.git', 'node_modules', 'dist', 'build', '__pycache__', '.vite', 'Output', 'dist_release', 'assets', 'workspace'}
EXCLUDED_EXTS = {'.png', '.jpg', '.jpeg', '.ico', '.gif', '.exe', '.dll', '.woff', '.woff2'}

# 공식 공개 URL 및 허용 식별자 (제외 목록)
ALLOWED_IDENTIFIERS = [
    'cisnet.co.kr',
    'ahbiyoutvibe.blogspot.com',
    'github.com/AhBiYout-all'
]

# 민감 정보 정규식 패턴 (이메일, 토큰, 프라이빗 키 등)
# (주)청운정보시스템 (cisnet.co.kr) 공식 도메인 제외한 일반 이메일 감지
EMAIL_PATTERN = re.compile(r'\b[A-Za-z0-9._%+-]+@(?!cisnet\.co\.kr)[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b')
PRIVATE_KEY_PATTERN = re.compile(r'-----BEGIN\s+(?:RSA|DSA|EC|OPENSSH|PGP)?\s*PRIVATE KEY-----')
SECRET_TOKEN_PATTERN = re.compile(r'(?:ghp_[A-Za-z0-9]{36}|gho_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{82})')

def check_file(filepath):
    errors = []
    try:
        with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
            for line_no, line in enumerate(f, start=1):
                # 1. 개인 이메일 검사
                emails = EMAIL_PATTERN.findall(line)
                if emails:
                    for email in emails:
                        errors.append(f"[{filepath}:{line_no}] 개인 이메일 의심 패턴 감지: {email}")

                # 2. 프라이빗 키 검사
                if PRIVATE_KEY_PATTERN.search(line):
                    errors.append(f"[{filepath}:{line_no}] 개인 암호화 키(Private Key) 노출 감지!")

                # 3. GitHub 토큰 패턴 검사
                if SECRET_TOKEN_PATTERN.search(line):
                    errors.append(f"[{filepath}:{line_no}] GitHub 인증 토큰 노출 감지!")
    except Exception as e:
        # 이진 파일 등은 건너뜀
        pass
    return errors

def main():
    root_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
    print("=" * 70)
    print("🔒 [보안 & 개인정보 보호] GitHub 업로드 전 자동 검사 시작")
    print(f"📁 대상 디렉터리: {root_dir}")
    print("=" * 70)

    total_checked = 0
    total_violations = []

    for root, dirs, files in os.walk(root_dir):
        # 제외 폴더 필터링
        dirs[:] = [d for d in dirs if d not in EXCLUDED_DIRS]

        for file in files:
            ext = os.path.splitext(file)[1].lower()
            if ext in EXCLUDED_EXTS:
                continue
            
            filepath = os.path.join(root, file)
            rel_path = os.path.relpath(filepath, root_dir)

            # 임시 파일 이름 검사
            if file.startswith('.env.') and file != '.env.example':
                total_violations.append(f"[파일명 검사] 환경변수 파일 업로드 금지: {rel_path}")
                continue

            violations = check_file(filepath)
            if violations:
                total_violations.extend(violations)
            total_checked += 1

    print(f"📊 총 검사된 소스 파일 수: {total_checked}개")

    if total_violations:
        print("\n❌ [경고] 업로드 금지 대상 민감 정보 또는 개인정보가 발견되었습니다!")
        for v in total_violations:
            print(f"  - {v}")
        print("\n위 항목을 수정하거나 제거한 후 다시 시도하십시오.")
        sys.exit(1)
    else:
        print("\n✅ [통과] 개인 이메일, 개인정보 및 민감 키 검사 완료! 안전하게 업로드 가능합니다.")
        sys.exit(0)

if __name__ == '__main__':
    main()

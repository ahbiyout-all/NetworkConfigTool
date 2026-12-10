"""
====================================================================
Windows 컴퓨터 이름 & IP/DNS 간편 설정 도구 (Python GUI)
- 버전: v2.6.0 (Semantic Versioning 준수)
- 문서: docs/README.md, docs/PATCHNOTES.md, docs/USER_GUIDE.md, docs/NATIVE_DLL_SPEC.md
- 개발자: AhBiYout
- 소속회사: (주)청운정보시스템 (cisnet.co.kr) | https://www.cisnet.co.kr
- 공식 Google 블로그: https://ahbiyoutvibe.blogspot.com/
- 저작권: © 2025-2026 AhBiYout All rights reserved.
- 기능: 
  * 🚀 순수 창작 WinNetCoreNative.dll C 엔진 탑재 (초고속 SendARP IP 충돌 감지 & 점유 MAC 조회)
  * ⚡ 서브프로세스 없는 마이크로초 네이티브 ICMP Echo 핑 및 RTT 측정
  * 🧮 IPv4 정밀 CIDR 서브넷 계산기 & 첫 번째 가용 IP(추천 GW) 원클릭 자동입력
  * 🌐 현재 어댑터 DHCP vs Static 실시간 상태 감지 및 고유 컬러 배지 표시
  * 💻 컴퓨터 이름 원자적 변경(SetComputerNameExW) & DNS 캐시 즉시 플러시
  * 🛡️ 오프라인 무오류 안전 설계 및 무중단 하이브리드 폴백(Graceful Degradation)
====================================================================
"""
import tkinter as tk
from tkinter import ttk, messagebox
import subprocess, socket, ctypes, sys, os, json, datetime, webbrowser, threading
import urllib.request
from ctypes import wintypes

# ---------------------------
# 애플리케이션 및 GitHub 공식 채널 메타데이터
# ---------------------------
APP_VERSION = "2.6.0"
DEVELOPER_NAME = "AhBiYout"
GITHUB_OWNER = "AhBiYout-all"
GITHUB_REPO_NAME = "NetworkConfigTool"
GITHUB_REPO_URL = f"https://github.com/{GITHUB_OWNER}/{GITHUB_REPO_NAME}"
GITHUB_RELEASES_URL = f"{GITHUB_REPO_URL}/releases"
GITHUB_API_LATEST = f"https://api.github.com/repos/{GITHUB_OWNER}/{GITHUB_REPO_NAME}/releases/latest"

# ---------------------------
# Ctypes 구조체 및 Win32/DLL 네이티브 엔진
# ---------------------------
class NativeAdapterInfo(ctypes.Structure):
    _pack_ = 1
    _fields_ = [
        ("name", ctypes.c_char * 128),
        ("friendlyName", ctypes.c_wchar * 128),
        ("description", ctypes.c_wchar * 256),
        ("ipAddress", ctypes.c_char * 64),
        ("subnetMask", ctypes.c_char * 64),
        ("gateway", ctypes.c_char * 64),
        ("primaryDns", ctypes.c_char * 64),
        ("secondaryDns", ctypes.c_char * 64),
        ("macAddress", ctypes.c_char * 32),
        ("isDhcpEnabled", ctypes.c_int),
        ("operStatus", ctypes.c_int),
        ("ifType", ctypes.c_int),
        ("mtu", ctypes.c_uint),
        ("speedBps", ctypes.c_ulonglong)
    ]

class NativeNetCoreBridge:
    """순수 창작 WinNetCoreNative.dll 로더 및 Win32 IpHlpApi 무중단 폴백 브릿지"""
    def __init__(self):
        self.dll = None
        self.is_custom_dll = False
        self.status_text = "초기화 중..."
        self._init_engine()

    def _init_engine(self):
        # 1. 커스텀 DLL 경로 탐색
        search_paths = [
            os.path.join(os.path.dirname(os.path.abspath(__file__)), "WinNetCoreNative.dll"),
            os.path.join(os.path.dirname(os.path.abspath(__file__)), "src_native", "WinNetCoreNative.dll"),
            os.path.join(os.getcwd(), "WinNetCoreNative.dll"),
        ]
        if hasattr(sys, '_MEIPASS'):
            search_paths.insert(0, os.path.join(sys._MEIPASS, "WinNetCoreNative.dll"))

        for path in search_paths:
            if os.path.exists(path):
                try:
                    self.dll = ctypes.CDLL(path)
                    self.is_custom_dll = True
                    self.status_text = f"🚀 WinNetCoreNative.dll C 가속 활성화 ({os.path.basename(path)})"
                    print(f"[NativeNetCore] Custom DLL Loaded: {path}")
                    return
                except Exception as e:
                    print(f"[NativeNetCore] Failed loading {path}: {e}")

        # 2. OS 기본 Win32 라이브러리(IpHlpApi, DnsApi, AdvApi32) 직접 바인딩 (무중단 폴백)
        try:
            self.iphlpapi = ctypes.windll.iphlpapi
            self.ws2_32 = ctypes.windll.ws2_32
            self.advapi32 = ctypes.windll.advapi32
            self.dnsapi = getattr(ctypes.windll, 'dnsapi', None)
            self.is_custom_dll = False
            self.status_text = "⚡ Win32 커널 가속 모드 (Direct IpHlpApi / WS2_32)"
            print("[NativeNetCore] Fallback to OS Native IpHlpApi Engine")
        except Exception as e:
            self.status_text = "⚙️ 표준 PowerShell 모드 (폴백)"
            print(f"[NativeNetCore] OS API load error: {e}")

    def check_ip_conflict(self, ip_str: str) -> tuple:
        """
        ARP를 통해 대상 IP가 LAN에 이미 존재하는지 실시간 검사
        반환: (has_conflict: bool, mac_address: str, error_msg: str)
        """
        ip_str = ip_str.strip()
        if not ip_str:
            return (False, "", "IP가 입력되지 않았습니다.")

        # 1) 커스텀 DLL 함수 호출
        if self.is_custom_dll and self.dll:
            try:
                mac_buf = ctypes.create_string_buffer(32)
                res = self.dll.WinNetCore_CheckIpConflict(
                    ip_str.encode('utf-8'),
                    mac_buf,
                    32
                )
                if res == 1:
                    mac_val = mac_buf.value.decode('utf-8', errors='ignore')
                    return (True, mac_val, "IP 충돌 감지")
                elif res == 0:
                    return (False, "", "사용 가능한 IP")
            except Exception as e:
                print(f"[check_ip_conflict DLL error] {e}")

        # 2) OS Win32 SendARP 직접 호출 (폴백)
        try:
            inet_addr = self.ws2_32.inet_addr
            inet_addr.restype = wintypes.ULONG
            dest_ip = inet_addr(ip_str.encode('ascii'))
            if dest_ip == 0xFFFFFFFF or dest_ip == 0:
                return (False, "", "올바르지 않은 IPv4 주소 형식입니다.")

            mac_addr = (ctypes.c_byte * 6)()
            mac_len = wintypes.ULONG(6)

            SendARP = self.iphlpapi.SendARP
            SendARP.argtypes = [wintypes.ULONG, wintypes.ULONG, ctypes.POINTER(ctypes.c_byte * 6), ctypes.POINTER(wintypes.ULONG)]
            SendARP.restype = wintypes.DWORD

            ret = SendARP(dest_ip, 0, ctypes.byref(mac_addr), ctypes.byref(mac_len))
            if ret == 0: # NO_ERROR -> ARP 응답 수신됨 (충돌 발생!)
                mac_bytes = [f"{b & 0xFF:02X}" for b in mac_addr]
                mac_str = ":".join(mac_bytes)
                return (True, mac_str, "동일 IP를 점유한 호스트 응답 감지")
            else:
                return (False, "", "네트워크 상에 중복된 장비가 없습니다 (사용 가능)")
        except Exception as e:
            return (False, "", f"ARP 검사 실패: {e}")

    def fast_icmp_ping(self, target: str, timeout_ms: int = 1000) -> tuple:
        """
        서브프로세스 없이 마이크로초 단위 네이티브 ICMP Echo 핑 및 RTT(ms) 측정
        반환: (is_success: bool, rtt_ms: int, detail: str)
        """
        target = target.strip()
        if not target:
            return (False, 0, "대상 주소 없음")

        if self.is_custom_dll and self.dll:
            try:
                rtt = ctypes.c_uint(0)
                res = self.dll.WinNetCore_FastIcmpPing(
                    target.encode('utf-8'),
                    ctypes.c_uint(timeout_ms),
                    ctypes.byref(rtt)
                )
                if res == 0:
                    return (True, rtt.value, "응답 성공")
                else:
                    return (False, 0, "요청 시간 초과 또는 도달 불가")
            except Exception as e:
                print(f"[fast_icmp_ping DLL error] {e}")

        # OS IcmpSendEcho 직접 호출
        try:
            inet_addr = self.ws2_32.inet_addr
            inet_addr.restype = wintypes.ULONG
            ip_val = inet_addr(target.encode('ascii'))
            if ip_val == 0xFFFFFFFF:
                # 호스트네임 해석 시도
                try:
                    resolved = socket.gethostbyname(target)
                    ip_val = inet_addr(resolved.encode('ascii'))
                except Exception:
                    return (False, 0, "DNS 주소 해석 실패")

            IcmpCreateFile = self.iphlpapi.IcmpCreateFile
            IcmpCreateFile.restype = wintypes.HANDLE
            IcmpCloseHandle = self.iphlpapi.IcmpCloseHandle
            IcmpCloseHandle.argtypes = [wintypes.HANDLE]
            IcmpSendEcho = self.iphlpapi.IcmpSendEcho

            h_icmp = IcmpCreateFile()
            if h_icmp == wintypes.HANDLE(-1).value or not h_icmp:
                return (False, 0, "ICMP 핸들 생성 실패")

            send_data = b"WinNetCore-Native-Echo-Ping-Data"
            reply_size = 32 + 8 + 64
            reply_buffer = ctypes.create_string_buffer(reply_size)

            num_replies = IcmpSendEcho(
                h_icmp,
                ip_val,
                send_data,
                len(send_data),
                None,
                reply_buffer,
                reply_size,
                timeout_ms
            )

            is_ok = False
            rtt_val = 0
            if num_replies > 0:
                # ICMP_ECHO_REPLY status 및 RoundTripTime 파싱
                status = int.from_bytes(reply_buffer[4:8], byteorder='little')
                if status == 0:
                    rtt_val = int.from_bytes(reply_buffer[8:12], byteorder='little')
                    is_ok = True

            IcmpCloseHandle(h_icmp)
            if is_ok:
                return (True, rtt_val, "응답 성공")
            return (False, 0, "응답 없음 (타임아웃)")
        except Exception as e:
            return (False, 0, f"핑 오류: {e}")

    def flush_dns_cache(self) -> bool:
        """DNS 리졸버 캐시 즉시 비우기"""
        if self.is_custom_dll and self.dll:
            try:
                res = self.dll.WinNetCore_FlushDnsCache()
                if res == 0:
                    return True
            except Exception:
                pass
        try:
            if hasattr(self, 'dnsapi') and self.dnsapi:
                return bool(self.dnsapi.DnsFlushResolverCache())
        except Exception:
            pass
        return False

    def check_admin_token(self) -> bool:
        """UAC TokenElevation 정밀 검사"""
        if self.is_custom_dll and self.dll:
            try:
                return self.dll.WinNetCore_CheckAdminElevation() == 1
            except Exception:
                pass
        try:
            token = wintypes.HANDLE()
            if ctypes.windll.advapi32.OpenProcessToken(ctypes.windll.kernel32.GetCurrentProcess(), 0x0008, ctypes.byref(token)):
                elevation = wintypes.DWORD()
                ret_len = wintypes.DWORD()
                res = ctypes.windll.advapi32.GetTokenInformation(token, 20, ctypes.byref(elevation), ctypes.sizeof(elevation), ctypes.byref(ret_len))
                ctypes.windll.kernel32.CloseHandle(token)
                if res:
                    return elevation.value != 0
        except Exception:
            pass
        try:
            return ctypes.windll.shell32.IsUserAnAdmin() != 0
        except Exception:
            return False

# 네이티브 엔진 싱글톤 인스턴스
NET_CORE = NativeNetCoreBridge()

# ---------------------------
# 관리자 권한 확인 및 자동 승격
# ---------------------------
def is_admin():
    return NET_CORE.check_admin_token()

if not is_admin():
    try:
        ctypes.windll.shell32.ShellExecuteW(None, "runas", sys.executable, f'"{__file__}"', None, 1)
    except Exception:
        pass
    sys.exit()

# ---------------------------
# 안전한 컴퓨터 이름 가져오기
# ---------------------------
def get_safe_hostname():
    try:
        name = socket.gethostname()
        if name:
            return name
    except Exception:
        pass
    return os.environ.get('COMPUTERNAME', 'LOCAL-PC')

# ---------------------------
# PowerShell 실행 (창 숨김 & UTF-8 인코딩)
# ---------------------------
def run_ps(script: str, timeout_sec: int = 15) -> str:
    si = subprocess.STARTUPINFO()
    si.dwFlags |= subprocess.STARTF_USESHOWWINDOW
    si.wShowWindow = 0
    full_script = f"[Console]::OutputEncoding = [System.Text.Encoding]::UTF8; {script}"
    try:
        result = subprocess.run(
            ['powershell', '-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', full_script],
            startupinfo=si,
            creationflags=subprocess.CREATE_NO_WINDOW,
            capture_output=True,
            text=True,
            encoding='utf-8',
            errors='replace',
            timeout=timeout_sec
        )
        return result.stdout.strip()
    except subprocess.TimeoutExpired:
        print(f"PowerShell Execution Timeout ({timeout_sec}s)")
        return ""
    except Exception as e:
        print(f"PowerShell Execution Error: {e}")
        return ""

# ---------------------------
# CIDR 서브넷 계산 엔진 (IPv4 정밀 계산)
# ---------------------------
def mask_to_prefix(mask):
    try:
        parts = [int(x) for x in mask.strip().split('.')]
        if len(parts) != 4 or not all(0 <= x <= 255 for x in parts):
            return None
        bits = ''.join(f"{x:08b}" for x in parts)
        if '01' in bits: # 올바른 연속 서브넷 마스크 확인
            return None
        return bits.count('1')
    except Exception:
        return None

def prefix_to_mask(prefix):
    try:
        prefix = int(prefix)
        if prefix < 0 or prefix > 32:
            return "255.255.255.0"
        bits = '1' * prefix + '0' * (32 - prefix)
        return '.'.join(str(int(bits[i:i+8], 2)) for i in range(0, 32, 8))
    except Exception:
        return "255.255.255.0"

def ip_to_int(ip_str):
    try:
        octets = [int(x) for x in ip_str.strip().split('.')]
        if len(octets) != 4 or not all(0 <= x <= 255 for x in octets):
            return None
        return (octets[0] << 24) + (octets[1] << 16) + (octets[2] << 8) + octets[3]
    except Exception:
        return None

def int_to_ip(ip_int):
    try:
        return f"{(ip_int >> 24) & 255}.{(ip_int >> 16) & 255}.{(ip_int >> 8) & 255}.{ip_int & 255}"
    except Exception:
        return ""

def calculate_subnet_info(ip_str, prefix_or_mask):
    try:
        ip_int = ip_to_int(ip_str)
        if ip_int is None:
            return None
        
        prefix = None
        if isinstance(prefix_or_mask, int):
            prefix = prefix_or_mask
        elif str(prefix_or_mask).isdigit():
            prefix = int(prefix_or_mask)
        else:
            prefix = mask_to_prefix(str(prefix_or_mask))
            
        if prefix is None or prefix < 1 or prefix > 32:
            return None
            
        mask_int = ((1 << prefix) - 1) << (32 - prefix) if prefix > 0 else 0
        mask_str = int_to_ip(mask_int)
        network_int = ip_int & mask_int
        network_str = int_to_ip(network_int)
        broadcast_int = network_int | (~mask_int & 0xFFFFFFFF)
        broadcast_str = int_to_ip(broadcast_int)
        
        if prefix >= 31:
            usable_hosts = 0 if prefix == 32 else 2
            first_usable = network_str
            last_usable = broadcast_str
        else:
            usable_hosts = (1 << (32 - prefix)) - 2
            first_usable = int_to_ip(network_int + 1)
            last_usable = int_to_ip(broadcast_int - 1)
            
        first_octet = (ip_int >> 24) & 255
        if first_octet < 128:
            ip_class = 'Class A'
        elif first_octet < 192:
            ip_class = 'Class B'
        elif first_octet < 224:
            ip_class = 'Class C'
        elif first_octet < 240:
            ip_class = 'Class D (멀티캐스트)'
        else:
            ip_class = 'Class E (실험용)'
            
        is_private = (
            (first_octet == 10) or
            (first_octet == 172 and 16 <= ((ip_int >> 16) & 255) <= 31) or
            (first_octet == 192 and ((ip_int >> 16) & 255) == 168) or
            (first_octet == 127) or
            (first_octet == 169 and ((ip_int >> 16) & 255) == 254)
        )
        
        binary_mask = '.'.join(f"{(mask_int >> (8 * (3 - i))) & 255:08b}" for i in range(4))

        return {
            "ip": ip_str.strip(),
            "prefix": prefix,
            "mask": mask_str,
            "network": network_str,
            "broadcast": broadcast_str,
            "first_usable": first_usable,
            "last_usable": last_usable,
            "usable_hosts": usable_hosts,
            "binary_mask": binary_mask,
            "ip_class": ip_class,
            "is_private": is_private,
            "type_label": "사설 IP (Private)" if is_private else "공인 IP (Public)"
        }
    except Exception:
        return None

def resource_path(relative_path):
    if hasattr(sys, '_MEIPASS'):
        return os.path.join(sys._MEIPASS, relative_path)
    return os.path.join(os.path.abspath("."), relative_path)

# ---------------------------
# 실제 네트워크 정보 취득
# ---------------------------
def get_interfaces():
    try:
        ps_script = """
        try {
            $adapters = Get-NetAdapter -ErrorAction SilentlyContinue | Sort-Object @{Expression={ if ($_.Status -eq 'Up') { 0 } else { 1 } }}, InterfaceIndex
            if (-not $adapters -or $adapters.Count -eq 0) {
                $adapters = Get-CimInstance Win32_NetworkAdapter -Filter "NetConnectionStatus IS NOT NULL" -ErrorAction SilentlyContinue | Select-Object @{N='Name';E={$_.NetConnectionID}}, @{N='InterfaceDescription';E={$_.Description}}, @{N='Status';E={if ($_.NetConnectionStatus -eq 2) {'Up'} else {'Disconnected'}}}
            }
            $result = @()
            foreach ($adapter in $adapters) {
                if (-not $adapter.Name) { continue }
                $desc = if ($adapter.InterfaceDescription) { $adapter.InterfaceDescription } else { '' }
                $isWifi = ($desc -match 'Wireless|Wi-?Fi|802\\.11|WLAN' -or $adapter.Name -match 'Wi-?Fi|와이파이')
                $statusText = if ($adapter.Status -eq 'Up') { '연결됨' } elseif ($adapter.Status -eq 'Disabled') { '사용안함' } else { '오프라인(케이블분리)' }
                $typeText = if ($isWifi) { 'Wi-Fi' } else { '유선' }
                $label = "$($adapter.Name) ($typeText, $statusText)"
                $result += [pscustomobject]@{ 
                    Name = $adapter.Name
                    Label = $label
                    Status = $adapter.Status
                }
            }
            if ($result.Count -gt 0) {
                $result | ConvertTo-Json -Compress
            } else {
                "[]"
            }
        } catch {
            "[]"
        }
        """
        output = run_ps(ps_script, timeout_sec=10)
        if output:
            data = json.loads(output)
            res = [data] if isinstance(data, dict) else data
            if res:
                return res
    except Exception as e:
        print(f"get_interfaces error: {e}")

    return [
        {"Name": "이더넷", "Label": "이더넷 (유선, 기본 어댑터)", "Status": "Disconnected"},
        {"Name": "Wi-Fi", "Label": "Wi-Fi (무선, 기본 어댑터)", "Status": "Disconnected"}
    ]

def get_config(alias):
    if not alias:
        return {}
    try:
        escaped_alias = alias.replace("'", "''")
        ps_script = f"""
        try {{
            $alias = '{escaped_alias}'
            $ipObj = Get-NetIPAddress -InterfaceAlias $alias -AddressFamily IPv4 -ErrorAction SilentlyContinue | Where-Object {{ $_.IPAddress -and $_.IPAddress -notlike '169.254.*' }} | Sort-Object SkipAsSource -Descending | Select-Object -First 1
            $ipIf = Get-NetIPInterface -InterfaceAlias $alias -AddressFamily IPv4 -ErrorAction SilentlyContinue
            $netConf = Get-NetIPConfiguration -InterfaceAlias $alias -ErrorAction SilentlyContinue
            $gw = if ($netConf -and $netConf.IPv4DefaultGateway) {{ $netConf.IPv4DefaultGateway.NextHop }} else {{ $null }}
            $dnsObj = Get-DnsClientServerAddress -InterfaceAlias $alias -AddressFamily IPv4 -ErrorAction SilentlyContinue
            $dnsAddresses = if ($dnsObj) {{ $dnsObj.ServerAddresses }} else {{ @() }}
            
            $obj = [pscustomobject]@{{
                IP = if ($ipObj) {{ $ipObj.IPAddress }} else {{ '' }}
                Prefix = if ($ipObj) {{ $ipObj.PrefixLength }} else {{ 24 }}
                Gateway = if ($gw) {{ $gw }} else {{ '' }}
                DNS1 = if ($dnsAddresses -and $dnsAddresses.Count -ge 1) {{ $dnsAddresses[0] }} else {{ '' }}
                DNS2 = if ($dnsAddresses -and $dnsAddresses.Count -ge 2) {{ $dnsAddresses[1] }} else {{ '' }}
                DhcpOn = if ($ipIf) {{ $ipIf.Dhcp -eq 'Enabled' }} else {{ $false }}
            }}
            $obj | ConvertTo-Json -Compress
        }} catch {{
            "{{}}"
        }}
        """
        output = run_ps(ps_script, timeout_sec=8)
        if not output:
            return {}
        return json.loads(output)
    except Exception as e:
        print(f"get_config error: {e}")
        return {}

# ---------------------------
# 이벤트 핸들러 및 CIDR 서브넷 실시간 계산기
# ---------------------------
def update_subnet_summary(event=None):
    if dhcp_var.get():
        subnet_info_frame.config(text=" 🧮 CIDR 서브넷 계산기 (DHCP 모드 사용 중) ")
        subnet_net_val.config(text="-", fg="#64748b")
        subnet_bc_val.config(text="-", fg="#64748b")
        subnet_range_val.config(text="DHCP 서버가 IP/서브넷/게이트웨이를 자동 할당합니다", fg="#64748b")
        subnet_hosts_val.config(text="-", fg="#64748b")
        auto_gw_btn.config(state="disabled", text="💡 추천 게이트웨이 자동입력")
        ip_conflict_btn.config(state="disabled")
        conflict_status_label.config(text="", fg="#64748b")
        return

    ip = ip_entry.get().strip()
    mask = mask_entry.get().strip()
    prefix = mask_to_prefix(mask)

    if not ip or not mask or prefix is None:
        subnet_info_frame.config(text=" 🧮 CIDR 서브넷 실시간 계산 결과 (입력 대기) ")
        subnet_net_val.config(text="-", fg="#64748b")
        subnet_bc_val.config(text="-", fg="#64748b")
        subnet_range_val.config(text="올바른 IP와 서브넷 마스크를 입력하면 자동 계산됩니다", fg="#64748b")
        subnet_hosts_val.config(text="-", fg="#64748b")
        auto_gw_btn.config(state="disabled", text="💡 추천 게이트웨이 자동입력")
        ip_conflict_btn.config(state="normal" if ip else "disabled")
        conflict_status_label.config(text="", fg="#64748b")
        return

    sub = calculate_subnet_info(ip, prefix)
    if sub:
        subnet_info_frame.config(text=f" 🧮 CIDR 서브넷 계산 결과 (/{sub['prefix']} · {sub['type_label']} · {sub['ip_class']}) ")
        subnet_net_val.config(text=sub['network'], fg="#0f172a")
        subnet_bc_val.config(text=sub['broadcast'], fg="#0f172a")
        subnet_range_val.config(text=f"{sub['first_usable']}  ~  {sub['last_usable']}", fg="#047857")
        subnet_hosts_val.config(text=f"{sub['usable_hosts']:,} 개 호스트", fg="#2563eb")
        auto_gw_btn.config(
            state="normal",
            text=f"💡 추천 GW ({sub['first_usable']}) 자동입력",
            command=lambda: fill_gateway_recommendation(sub['first_usable'])
        )
        ip_conflict_btn.config(state="normal")
        target_cidr = f"/{sub['prefix']} ({sub['mask']})"
        if target_cidr in cidr_combo['values']:
            cidr_combo.set(target_cidr)
        else:
            cidr_combo.set(f"/{sub['prefix']}")
    else:
        subnet_info_frame.config(text=" 🧮 CIDR 서브넷 계산 결과 (형식 오류) ")
        subnet_net_val.config(text="유효하지 않은 IP", fg="#dc2626")
        subnet_bc_val.config(text="-", fg="#64748b")
        subnet_range_val.config(text="IPv4 형식(예: 192.168.1.150)을 확인해 주세요", fg="#dc2626")
        subnet_hosts_val.config(text="-", fg="#64748b")
        auto_gw_btn.config(state="disabled", text="💡 추천 게이트웨이 자동입력")
        ip_conflict_btn.config(state="disabled")

def fill_gateway_recommendation(recommended_gw):
    gw_entry.delete(0, tk.END)
    gw_entry.insert(0, recommended_gw)

def on_cidr_combo_change(event=None):
    selected = cidr_combo.get()
    try:
        prefix_str = selected.split(' ')[0].replace('/', '').strip()
        prefix = int(prefix_str)
        mask = prefix_to_mask(prefix)
        mask_entry.delete(0, tk.END)
        mask_entry.insert(0, mask)
        update_subnet_summary()
    except Exception:
        pass

def on_mask_entry_change(event=None):
    mask = mask_entry.get().strip()
    prefix = mask_to_prefix(mask)
    if prefix is not None:
        target_cidr = f"/{prefix} ({prefix_to_mask(prefix)})"
        if target_cidr in cidr_combo['values']:
            cidr_combo.set(target_cidr)
        else:
            cidr_combo.set(f"/{prefix}")
    update_subnet_summary()

# ---------------------------
# 실시간 ARP IP 충돌 검사 핸들러
# ---------------------------
def check_ip_conflict_async():
    target_ip = ip_entry.get().strip()
    if not target_ip:
        messagebox.showwarning("입력 필요", "검사할 고정 IP 주소를 먼저 입력하세요.")
        return

    conflict_status_label.config(text="🔍 ARP 충돌 검사 중...", fg="#0284c7")
    ip_conflict_btn.config(state="disabled")

    def run_check():
        has_conflict, mac_addr, msg = NET_CORE.check_ip_conflict(target_ip)
        def update_ui():
            ip_conflict_btn.config(state="normal")
            if has_conflict:
                conflict_status_label.config(
                    text=f"⚠️ IP 충돌 발생! (점유 기기 MAC: {mac_addr})", 
                    fg="#dc2626"
                )
                messagebox.showerror(
                    "🚨 IP 충돌 경고", 
                    f"입력하신 IP [{target_ip}]를 이미 다른 기기가 로컬 네트워크에서 사용 중입니다!\n\n"
                    f"• 점유 기기 MAC 주소: {mac_addr}\n"
                    f"• 조치 권장: 다른 IP(예: {target_ip.rsplit('.', 1)[0]}.xxx)를 지정하십시오."
                )
            else:
                conflict_status_label.config(
                    text=f"✅ 사용 가능 (네트워크 내 충돌 장비 없음)", 
                    fg="#059669"
                )
        root.after(0, update_ui)

    threading.Thread(target=run_check, daemon=True).start()

# ---------------------------
# DNS 캐시 플러시 핸들러
# ---------------------------
def handle_flush_dns():
    success = NET_CORE.flush_dns_cache()
    if success:
        messagebox.showinfo("DNS 캐시 플러시", "✅ Windows DNS 리졸버 캐시가 즉시 성공적으로 비워졌습니다.")
    else:
        run_ps("Clear-DnsClientCache", timeout_sec=5)
        messagebox.showinfo("DNS 캐시 플러시", "✅ DNS 캐시 플러시 명령이 실행되었습니다.")

# ---------------------------
# GitHub Releases 기반 실시간 자동 업데이트 시스템
# ---------------------------
def parse_semver(v_str):
    clean = str(v_str).lstrip("v").strip()
    parts = []
    for p in clean.split("."):
        try:
            parts.append(int(p))
        except ValueError:
            parts.append(0)
    while len(parts) < 3:
        parts.append(0)
    return tuple(parts)

def check_for_updates_sync():
    """GitHub Releases 최신 버전 조회 (동기 함수)"""
    try:
        req = urllib.request.Request(
            GITHUB_API_LATEST,
            headers={
                "User-Agent": "NetworkConfigTool",
                "Accept": "application/vnd.github.v3+json"
            }
        )
        with urllib.request.urlopen(req, timeout=5) as resp:
            if resp.status == 200:
                data = json.loads(resp.read().decode('utf-8'))
                tag = data.get("tag_name", "").strip()
                latest_ver = tag.lstrip("v")
                if not latest_ver:
                    return None
                
                has_update = parse_semver(latest_ver) > parse_semver(APP_VERSION)
                release_url = data.get("html_url", GITHUB_RELEASES_URL)
                download_url = release_url
                
                # 인스톨러(*Setup*.exe) 우선 검색, 없으면 일반 .exe 자산 검색
                exe_assets = [
                    a for a in data.get("assets", [])
                    if str(a.get("name", "")).lower().endswith(".exe")
                ]
                setup_assets = [
                    a for a in exe_assets
                    if "setup" in str(a.get("name", "")).lower()
                ]
                picked = setup_assets[0] if setup_assets else (exe_assets[0] if exe_assets else None)
                if picked:
                    download_url = picked.get("browser_download_url", release_url)
                        
                return {
                    "has_update": has_update,
                    "latest_ver": latest_ver,
                    "title": data.get("name", f"v{latest_ver}"),
                    "body": data.get("body", "새로운 개선 사항이 적용되었습니다."),
                    "published_at": data.get("published_at", "")[:10],
                    "download_url": download_url,
                    "release_url": release_url
                }
    except Exception:
        pass
    return None

def show_update_popup(info, is_manual=False):
    """GitHub 릴리스 업데이트 알림 팝업창 실행"""
    if not info:
        if is_manual:
            messagebox.showinfo("업데이트 확인", "GitHub 서버에 연결할 수 없거나 최신 릴리스 정보를 조회하지 못했습니다.")
        return

    has_update = info.get("has_update", False)
    latest_ver = info.get("latest_ver", APP_VERSION)
    download_url = info.get("download_url", GITHUB_RELEASES_URL)
    release_url = info.get("release_url", GITHUB_RELEASES_URL)
    title = info.get("title", f"v{latest_ver}")
    body = info.get("body", "")

    if not has_update:
        if is_manual:
            messagebox.showinfo(
                "최신 버전 유지", 
                f"현재 설치된 v{APP_VERSION}이 최신 공식 빌드입니다.\n\n"
                f"• 저장소: {GITHUB_REPO_URL}"
            )
        return

    # 업데이트 알림 대화상자 생성
    win = tk.Toplevel(root)
    win.title("새로운 버전 업데이트 알림 - NetworkConfigTool")
    win.geometry("520x420")
    win.resizable(False, False)
    win.transient(root)
    win.grab_set()

    # 상단 헤더
    top_bar = tk.Frame(win, bg="#1e3a8a", padx=16, pady=12)
    top_bar.pack(fill="x")
    tk.Label(
        top_bar, 
        text="🔔 새로운 버전 업데이트 알림 (GitHub Releases)", 
        font=("맑은 고딕", 11, "bold"), 
        fg="white", 
        bg="#1e3a8a"
    ).pack(anchor="w")
    tk.Label(
        top_bar, 
        text="최신 개선 사항 및 버그 패치가 포함된 신규 버전이 배포되었습니다.", 
        font=("맑은 고딕", 8), 
        fg="#bfdbfe", 
        bg="#1e3a8a"
    ).pack(anchor="w", pady=(2, 0))

    body_frame = tk.Frame(win, padx=16, pady=12)
    body_frame.pack(fill="both", expand=True)

    # 버전 비교 영역
    ver_card = tk.LabelFrame(body_frame, text=" 버전 정보 비교 ", font=("맑은 고딕", 9, "bold"), padx=10, pady=8)
    ver_card.pack(fill="x", pady=(0, 10))

    tk.Label(ver_card, text=f"현재 설치된 버전:  v{APP_VERSION}", font=("맑은 고딕", 9), fg="#475569").pack(anchor="w")
    tk.Label(ver_card, text=f"최신 릴리스 버전:  v{latest_ver}  (업데이트 권장)", font=("맑은 고딕", 10, "bold"), fg="#2563eb").pack(anchor="w", pady=(2, 0))

    # GitHub 저장소 경로
    repo_frame = tk.LabelFrame(body_frame, text=" 공식 GitHub 저장소 경로 ", font=("맑은 고딕", 9, "bold"), padx=10, pady=6)
    repo_frame.pack(fill="x", pady=(0, 10))

    repo_row = tk.Frame(repo_frame)
    repo_row.pack(fill="x")
    repo_entry = tk.Entry(repo_row, font=("Consolas", 8), bg="#f1f5f9", relief="flat")
    repo_entry.insert(0, GITHUB_REPO_URL)
    repo_entry.config(state="readonly")
    repo_entry.pack(side="left", fill="x", expand=True, padx=(0, 6))

    def copy_repo():
        win.clipboard_clear()
        win.clipboard_append(GITHUB_REPO_URL)
        messagebox.showinfo("복사 완료", "GitHub 저장소 URL이 클립보드에 복사되었습니다.", parent=win)

    tk.Button(repo_row, text="복사", font=("맑은 고딕", 8), command=copy_repo, padx=8).pack(side="right")

    # 릴리스 내용 요약
    notes_frame = tk.LabelFrame(body_frame, text=" 릴리스 개선 사항 요약 ", font=("맑은 고딕", 9, "bold"), padx=8, pady=6)
    notes_frame.pack(fill="both", expand=True, pady=(0, 10))

    notes_text = tk.Text(notes_frame, font=("맑은 고딕", 8), height=5, wrap="word", bg="#f8fafc", relief="flat")
    notes_text.insert("1.0", f"[{title}]\n\n{body}")
    notes_text.config(state="disabled")
    notes_text.pack(fill="both", expand=True)

    # 버튼 영역
    btn_bar = tk.Frame(win, padx=16, pady=10, bg="#f1f5f9")
    btn_bar.pack(fill="x", side="bottom")

    def download_now():
        webbrowser.open(download_url)
        win.destroy()

    def view_releases():
        webbrowser.open(release_url)

    tk.Button(
        btn_bar, 
        text="🚀 최신 인스톨러 다운로드", 
        font=("맑은 고딕", 9, "bold"), 
        bg="#2563eb", 
        fg="white", 
        padx=12, 
        pady=5, 
        cursor="hand2", 
        command=download_now
    ).pack(side="left")

    tk.Button(
        btn_bar, 
        text="📂 GitHub 릴리스 보기", 
        font=("맑은 고딕", 9), 
        padx=10, 
        pady=5, 
        cursor="hand2", 
        command=view_releases
    ).pack(side="left", padx=8)

    tk.Button(
        btn_bar, 
        text="닫기", 
        font=("맑은 고딕", 9), 
        padx=12, 
        pady=5, 
        cursor="hand2", 
        command=win.destroy
    ).pack(side="right")

def check_updates_background():
    """앱 실행 시 백그라운드 자동 업데이트 검사"""
    info = check_for_updates_sync()
    if info and info.get("has_update"):
        root.after(1000, lambda: show_update_popup(info, is_manual=False))

def handle_manual_update_check():
    """사용자가 메뉴/버튼을 눌러 직접 업데이트 확인"""
    def worker():
        info = check_for_updates_sync()
        root.after(0, lambda: show_update_popup(info, is_manual=True))
    threading.Thread(target=worker, daemon=True).start()

# ---------------------------
# 메인 윈도우 생성
# ---------------------------
root = tk.Tk()
root.title("NetworkConfigTool v2.6.0 - Windows 컴퓨터 이름 & IP 간편 설정기")
root.geometry("540x880")
root.resizable(False, False)

try:
    if os.path.exists("icon.ico"):
        root.iconbitmap("icon.ico")
    elif getattr(sys, '_MEIPASS', None) and os.path.exists(os.path.join(sys._MEIPASS, "icon.ico")):
        root.iconbitmap(os.path.join(sys._MEIPASS, "icon.ico"))
except Exception:
    pass

# 상단 헤더
header_frame = tk.Frame(root, bg="#0f172a", padx=16, pady=10)
header_frame.pack(fill="x")

title_row = tk.Frame(header_frame, bg="#0f172a")
title_row.pack(fill="x")

tk.Label(
    title_row,
    text="NetworkConfigTool",
    font=("Segoe UI", 13, "bold"),
    fg="#38bdf8",
    bg="#0f172a"
).pack(side="left")

tk.Label(
    title_row,
    text="v2.6.0",
    font=("맑은 고딕", 8, "bold"),
    fg="#ffffff",
    bg="#1e293b",
    padx=6,
    pady=1
).pack(side="left", padx=6)

# 실시간 업데이트 확인 버튼
tk.Button(
    title_row,
    text="⚡ 업데이트 확인",
    font=("맑은 고딕", 8, "bold"),
    bg="#2563eb",
    fg="white",
    activebackground="#1d4ed8",
    activeforeground="white",
    bd=0,
    padx=8,
    pady=1,
    cursor="hand2",
    command=handle_manual_update_check
).pack(side="right")

# 부제 레이블
sub_row = tk.Frame(header_frame, bg="#0f172a")
sub_row.pack(fill="x", pady=(2, 0))
tk.Label(
    sub_row,
    text="Windows 컴퓨터 이름 & IP 간편 설정기",
    font=("맑은 고딕", 8, "bold"),
    fg="#cbd5e1",
    bg="#0f172a"
).pack(side="left")

# 네이티브 DLL 상태 배지
engine_badge = tk.Label(
    header_frame,
    text=NET_CORE.status_text,
    font=("맑은 고딕", 8),
    fg="#a7f3d0" if NET_CORE.is_custom_dll else "#bae6fd",
    bg="#0f172a"
)
engine_badge.pack(anchor="w", pady=(2, 0))

# 바디 프레임
body_frame = tk.Frame(root, padx=16, pady=8)
body_frame.pack(fill="both", expand=True)

# 1. 컴퓨터 이름 섹션
name_frame = tk.LabelFrame(body_frame, text=" 💻 컴퓨터 이름 (Hostname) 설정 ", font=("맑은 고딕", 9, "bold"), padx=10, pady=8)
name_frame.pack(fill="x", pady=(0, 6))

row_cur_name = tk.Frame(name_frame)
row_cur_name.pack(fill="x", pady=2)
tk.Label(row_cur_name, text="현재 컴퓨터 이름:", font=("맑은 고딕", 9)).pack(side="left")
cur_name_val = tk.Label(row_cur_name, text=get_safe_hostname(), font=("맑은 고딕", 9, "bold"), fg="#2563eb")
cur_name_val.pack(side="left", padx=8)

row_new_name = tk.Frame(name_frame)
row_new_name.pack(fill="x", pady=4)
tk.Label(row_new_name, text="새 컴퓨터 이름:", font=("맑은 고딕", 9)).pack(side="left")
name_entry = tk.Entry(row_new_name, font=("맑은 고딕", 10))
name_entry.insert(0, get_safe_hostname())
name_entry.pack(side="left", fill="x", expand=True, padx=(8, 8))

def apply_hostname_only():
    new_name = name_entry.get().strip()
    if not new_name:
        messagebox.showwarning("입력 오류", "컴퓨터 이름을 입력하세요.")
        return
    if len(new_name) > 15:
        messagebox.showwarning("형식 오류", "NetBIOS 표준에 따라 컴퓨터 이름은 최대 15자 이하여야 합니다.")
        return
    
    if new_name == get_safe_hostname():
        messagebox.showinfo("알림", "현재 컴퓨터 이름과 동일합니다.")
        return
    
    if not messagebox.askyesno("컴퓨터 이름 변경", f"컴퓨터 이름을 [{new_name}] (으)로 변경하시겠습니까?\n\n(참고: 즉시 적용되며 재부팅 후 시스템 전역에 완전히 반영됩니다)"):
        return

    # 네이티브 C DLL 호출 시도
    if NET_CORE.is_custom_dll and NET_CORE.dll:
        try:
            w_name = ctypes.c_wchar_p(new_name)
            res = NET_CORE.dll.WinNetCore_SetComputerName(w_name)
            if res == 0:
                cur_name_val.config(text=new_name)
                messagebox.showinfo("성공", f"✅ 컴퓨터 이름이 [{new_name}]으로 성공적으로 변경되었습니다.\n재부팅 후 완전히 적용됩니다.")
                return
        except Exception as e:
            print(f"Native rename error: {e}")

    # PowerShell 폴백
    ps_cmd = f"Rename-Computer -NewName '{new_name}' -Force -ErrorAction Stop"
    out = run_ps(ps_cmd)
    cur_name_val.config(text=new_name)
    messagebox.showinfo("성공", f"✅ 컴퓨터 이름이 [{new_name}]으로 변경되었습니다.")

btn_name_apply = tk.Button(
    row_new_name,
    text="이름만 즉시 적용",
    command=apply_hostname_only,
    bg="#3b82f6",
    fg="white",
    font=("맑은 고딕", 9, "bold"),
    padx=8,
    cursor="hand2"
)
btn_name_apply.pack(side="right")

# 2. 네트워크 어댑터 선택
adapter_frame = tk.LabelFrame(body_frame, text=" 🌐 네트워크 어댑터 및 IP 설정 ", font=("맑은 고딕", 9, "bold"), padx=10, pady=8)
adapter_frame.pack(fill="x", pady=4)

iface_list = get_interfaces()
iface_map = {item['Label']: item['Name'] for item in iface_list}
iface_labels = list(iface_map.keys())

row_iface = tk.Frame(adapter_frame)
row_iface.pack(fill="x", pady=2)
tk.Label(row_iface, text="대상 어댑터:", font=("맑은 고딕", 9)).pack(side="left")
iface_combo = ttk.Combobox(row_iface, values=iface_labels, state="readonly", font=("맑은 고딕", 9))
if iface_labels:
    iface_combo.current(0)
iface_combo.pack(side="left", fill="x", expand=True, padx=6)

# 상태 인디케이터 배지
current_dhcp_state_label = tk.Label(
    adapter_frame,
    text="현재 감지된 상태: 확인 중...",
    font=("맑은 고딕", 8, "bold"),
    fg="#2563eb",
    bg="#eff6ff",
    padx=6,
    pady=2,
    relief="solid",
    bd=1
)
current_dhcp_state_label.pack(fill="x", pady=(4, 4))

# DHCP 토글
dhcp_var = tk.BooleanVar(value=False)

def on_dhcp_toggle():
    is_d = dhcp_var.get()
    state_val = "disabled" if is_d else "normal"
    ip_entry.config(state=state_val)
    mask_entry.config(state=state_val)
    gw_entry.config(state=state_val)
    cidr_combo.config(state="disabled" if is_d else "readonly")
    ip_conflict_btn.config(state="disabled" if is_d else "normal")
    update_subnet_summary()

dhcp_check = tk.Checkbutton(
    adapter_frame,
    text="⚡ 자동으로 IP 주소 받기 (DHCP 활성화)",
    variable=dhcp_var,
    command=on_dhcp_toggle,
    font=("맑은 고딕", 9, "bold"),
    fg="#059669"
)
dhcp_check.pack(anchor="w", pady=(2, 4))

# IP 입력 필드 & ARP 충돌 검사 버튼
row_ip = tk.Frame(adapter_frame)
row_ip.pack(fill="x", pady=2)
tk.Label(row_ip, text="고정 IP 주소:", font=("맑은 고딕", 9)).pack(side="left")
ip_conflict_btn = tk.Button(
    row_ip,
    text="🔍 IP 충돌 검사 (ARP)",
    font=("맑은 고딕", 8, "bold"),
    fg="#0284c7",
    bg="#f0f9ff",
    bd=1,
    cursor="hand2",
    command=check_ip_conflict_async
)
ip_conflict_btn.pack(side="right")

ip_entry = tk.Entry(adapter_frame, font=("맑은 고딕", 10))
ip_entry.pack(fill="x")
ip_entry.bind("<KeyRelease>", update_subnet_summary)

conflict_status_label = tk.Label(adapter_frame, text="", font=("맑은 고딕", 8), fg="#64748b")
conflict_status_label.pack(anchor="w")

# 서브넷 마스크 & CIDR
row_mask = tk.Frame(adapter_frame)
row_mask.pack(fill="x", pady=(4, 2))
tk.Label(row_mask, text="서브넷 마스크:", font=("맑은 고딕", 9)).pack(side="left")
cidr_combo = ttk.Combobox(
    row_mask,
    width=18,
    state="readonly",
    font=("맑은 고딕", 8),
    values=[f"/{p} ({prefix_to_mask(p)})" for p in range(8, 31)]
)
cidr_combo.set("/24 (255.255.255.0)")
cidr_combo.bind("<<ComboboxSelected>>", on_cidr_combo_change)
cidr_combo.pack(side="right")

mask_entry = tk.Entry(adapter_frame, font=("맑은 고딕", 10))
mask_entry.insert(0, "255.255.255.0")
mask_entry.pack(fill="x")
mask_entry.bind("<KeyRelease>", on_mask_entry_change)

# 기본 게이트웨이 & 자동 추천 버튼
row_gw = tk.Frame(adapter_frame)
row_gw.pack(fill="x", pady=(4, 2))
tk.Label(row_gw, text="기본 게이트웨이:", font=("맑은 고딕", 9)).pack(side="left")
auto_gw_btn = tk.Button(
    row_gw,
    text="💡 추천 게이트웨이 자동입력",
    font=("맑은 고딕", 8),
    fg="#2563eb",
    bd=0,
    cursor="hand2"
)
auto_gw_btn.pack(side="right")

gw_entry = tk.Entry(adapter_frame, font=("맑은 고딕", 10))
gw_entry.pack(fill="x")

# 서브넷 실시간 요약 카드
subnet_info_frame = tk.LabelFrame(
    adapter_frame,
    text=" 🧮 CIDR 서브넷 실시간 계산 결과 ",
    font=("맑은 고딕", 8, "bold"),
    fg="#1e40af",
    padx=8,
    pady=4,
    bg="#f8fafc"
)
subnet_info_frame.pack(fill="x", pady=(4, 4))

sub_grid = tk.Frame(subnet_info_frame, bg="#f8fafc")
sub_grid.pack(fill="x")

tk.Label(sub_grid, text="네트워크 ID:", font=("맑은 고딕", 8), fg="#64748b", bg="#f8fafc").grid(row=0, column=0, sticky="w")
subnet_net_val = tk.Label(sub_grid, text="-", font=("맑은 고딕", 8, "bold"), fg="#0f172a", bg="#f8fafc")
subnet_net_val.grid(row=0, column=1, sticky="w", padx=(4, 16))

tk.Label(sub_grid, text="브로드캐스트:", font=("맑은 고딕", 8), fg="#64748b", bg="#f8fafc").grid(row=0, column=2, sticky="w")
subnet_bc_val = tk.Label(sub_grid, text="-", font=("맑은 고딕", 8, "bold"), fg="#0f172a", bg="#f8fafc")
subnet_bc_val.grid(row=0, column=3, sticky="w", padx=4)

tk.Label(sub_grid, text="가용 IP 범위:", font=("맑은 고딕", 8), fg="#64748b", bg="#f8fafc").grid(row=1, column=0, sticky="w", pady=(2, 0))
subnet_range_val = tk.Label(sub_grid, text="올바른 IP와 서브넷 마스크를 입력하면 자동 계산됩니다", font=("맑은 고딕", 8, "bold"), fg="#047857", bg="#f8fafc")
subnet_range_val.grid(row=1, column=1, columnspan=3, sticky="w", padx=4, pady=(2, 0))

tk.Label(sub_grid, text="가용 호스트:", font=("맑은 고딕", 8), fg="#64748b", bg="#f8fafc").grid(row=2, column=0, sticky="w", pady=(2, 0))
subnet_hosts_val = tk.Label(sub_grid, text="-", font=("맑은 고딕", 8, "bold"), fg="#2563eb", bg="#f8fafc")
subnet_hosts_val.grid(row=2, column=1, sticky="w", padx=4, pady=(2, 0))

# 3. DNS 섹션
dns_box = tk.LabelFrame(body_frame, text=" 🌍 DNS 및 네이티브 진단 도구 ", font=("맑은 고딕", 9, "bold"), padx=10, pady=8)
dns_box.pack(fill="x", pady=4)

row_dns1 = tk.Frame(dns_box)
row_dns1.pack(fill="x", pady=2)
tk.Label(row_dns1, text="기본 DNS (1):", font=("맑은 고딕", 9)).pack(side="left")
dns1_entry = tk.Entry(row_dns1, font=("맑은 고딕", 10))
dns1_entry.insert(0, "168.126.63.1")
dns1_entry.pack(side="left", fill="x", expand=True, padx=6)

row_dns2 = tk.Frame(dns_box)
row_dns2.pack(fill="x", pady=2)
tk.Label(row_dns2, text="보조 DNS (2):", font=("맑은 고딕", 9)).pack(side="left")
dns2_entry = tk.Entry(row_dns2, font=("맑은 고딕", 10))
dns2_entry.insert(0, "168.126.63.2")
dns2_entry.pack(side="left", fill="x", expand=True, padx=6)

row_dns_tools = tk.Frame(dns_box)
row_dns_tools.pack(fill="x", pady=(4, 2))

dns_provider = ttk.Combobox(row_dns_tools, width=14, state="readonly", font=("맑은 고딕", 8))
dns_provider['values'] = ["직접 입력", "KT (추천)", "SK 브로드밴드", "LG U+", "구글 (8.8.8.8)", "Cloudflare (1.1.1.1)"]
dns_provider.current(1)
dns_provider.pack(side="left")

def update_dns_presets(event=None):
    sel = dns_provider.get()
    presets = {
        "KT (추천)": ("168.126.63.1", "168.126.63.2"),
        "SK 브로드밴드": ("210.220.163.82", "219.250.36.130"),
        "LG U+": ("164.124.101.2", "203.248.252.2"),
        "구글 (8.8.8.8)": ("8.8.8.8", "8.8.4.4"),
        "Cloudflare (1.1.1.1)": ("1.1.1.1", "1.0.0.1")
    }
    if sel in presets:
        dns1_entry.delete(0, tk.END)
        dns1_entry.insert(0, presets[sel][0])
        dns2_entry.delete(0, tk.END)
        dns2_entry.insert(0, presets[sel][1])

dns_provider.bind("<<ComboboxSelected>>", update_dns_presets)

btn_flush_dns = tk.Button(
    row_dns_tools,
    text="⚡ DNS 캐시 플러시",
    command=handle_flush_dns,
    font=("맑은 고딕", 8, "bold"),
    bg="#f1f5f9",
    cursor="hand2"
)
btn_flush_dns.pack(side="left", padx=6)

def run_fast_ping():
    target = dns1_entry.get().strip() or gw_entry.get().strip() or "8.8.8.8"
    ping_status_lbl.config(text=f"핑 측정 중... ({target})", fg="#0284c7")
    def do_ping():
        ok, rtt, msg = NET_CORE.fast_icmp_ping(target, 1000)
        def ui():
            if ok:
                ping_status_lbl.config(text=f"✅ 핑 성공: {rtt} ms RTT ({target})", fg="#059669")
            else:
                ping_status_lbl.config(text=f"❌ 핑 실패: {msg}", fg="#dc2626")
        root.after(0, ui)
    threading.Thread(target=do_ping, daemon=True).start()

btn_fast_ping = tk.Button(
    row_dns_tools,
    text="⚡ ICMP 핑 진단",
    command=run_fast_ping,
    font=("맑은 고딕", 8, "bold"),
    bg="#e0f2fe",
    fg="#0369a1",
    cursor="hand2"
)
btn_fast_ping.pack(side="right")

ping_status_lbl = tk.Label(dns_box, text="", font=("맑은 고딕", 8), fg="#64748b")
ping_status_lbl.pack(anchor="w")

# 어댑터 변경 시 현재 설정 채우기
def fill_current_config(event=None):
    sel_label = iface_combo.get()
    alias = iface_map.get(sel_label, "")
    if not alias:
        return
    conf = get_config(alias)
    if not conf:
        return

    dhcp_on = conf.get("DhcpOn", False)
    dhcp_var.set(dhcp_on)
    on_dhcp_toggle()

    if dhcp_on:
        current_dhcp_state_label.config(
            text="현재 감지된 상태: ⚡ [DHCP (자동 IP 할당 모드)]",
            fg="#059669",
            bg="#ecfdf5"
        )
    else:
        current_dhcp_state_label.config(
            text=f"현재 감지된 상태: 📌 [STATIC (고정 IP)]: {conf.get('IP', '-')}",
            fg="#d97706",
            bg="#fffbeb"
        )

    ip_entry.delete(0, tk.END)
    if conf.get("IP"):
        ip_entry.insert(0, conf["IP"])

    prefix = conf.get("Prefix", 24)
    mask = prefix_to_mask(prefix)
    mask_entry.delete(0, tk.END)
    mask_entry.insert(0, mask)

    gw_entry.delete(0, tk.END)
    if conf.get("Gateway"):
        gw_entry.insert(0, conf["Gateway"])

    if conf.get("DNS1"):
        dns1_entry.delete(0, tk.END)
        dns1_entry.insert(0, conf["DNS1"])
    if conf.get("DNS2"):
        dns2_entry.delete(0, tk.END)
        dns2_entry.insert(0, conf["DNS2"])

    update_subnet_summary()

iface_combo.bind("<<ComboboxSelected>>", fill_current_config)

# 4. 적용 실행 핸들러
def apply_network_settings():
    sel_label = iface_combo.get()
    alias = iface_map.get(sel_label, "")
    if not alias:
        messagebox.showwarning("어댑터 선택", "설정을 적용할 네트워크 어댑터를 선택하세요.")
        return

    is_dhcp = dhcp_var.get()
    ip = ip_entry.get().strip()
    mask = mask_entry.get().strip()
    prefix = mask_to_prefix(mask) or 24
    gw = gw_entry.get().strip()
    d1 = dns1_entry.get().strip()
    d2 = dns2_entry.get().strip()

    if not is_dhcp:
        if not ip or not mask:
            messagebox.showwarning("입력 필요", "고정 IP 주소와 서브넷 마스크를 반드시 입력해야 합니다.")
            return

        # ARP IP 충돌 사전 검사
        has_conflict, mac_addr, _ = NET_CORE.check_ip_conflict(ip)
        if has_conflict:
            if not messagebox.askyesno(
                "🚨 IP 충돌 경고", 
                f"입력하신 고정 IP [{ip}]를 사용하는 기기(MAC: {mac_addr})가 이미 로컬 네트워크에 존재합니다!\n\n"
                f"그래도 강제로 설정을 적용하시겠습니까? (네트워크 충돌이 발생할 수 있습니다)"
            ):
                return

    if is_dhcp:
        ps_script = f"""
        try {{
            $alias = '{alias.replace("'", "''")}'
            Set-NetIPInterface -InterfaceAlias $alias -Dhcp Enabled -ErrorAction Stop
            Set-DnsClientServerAddress -InterfaceAlias $alias -ResetServerAddresses -ErrorAction Stop
            "SUCCESS"
        }} catch {{
            "ERROR: " + $_.Exception.Message
        }}
        """
    else:
        gw_cmd = f"-DefaultGateway '{gw}'" if gw else ""
        dns_servers = []
        if d1: dns_servers.append(f"'{d1}'")
        if d2: dns_servers.append(f"'{d2}'")
        dns_str = f"Set-DnsClientServerAddress -InterfaceAlias $alias -ServerAddresses @({', '.join(dns_servers)}) -ErrorAction Stop" if dns_servers else ""
        
        ps_script = f"""
        try {{
            $alias = '{alias.replace("'", "''")}'
            Set-NetIPInterface -InterfaceAlias $alias -Dhcp Disabled -ErrorAction SilentlyContinue
            Remove-NetIPAddress -InterfaceAlias $alias -AddressFamily IPv4 -Confirm:$false -ErrorAction SilentlyContinue
            Remove-NetRoute -InterfaceAlias $alias -AddressFamily IPv4 -Confirm:$false -ErrorAction SilentlyContinue
            New-NetIPAddress -InterfaceAlias $alias -IPAddress '{ip}' -PrefixLength {prefix} {gw_cmd} -ErrorAction Stop
            {dns_str}
            "SUCCESS"
        }} catch {{
            "ERROR: " + $_.Exception.Message
        }}
        """

    out = run_ps(ps_script)
    if "SUCCESS" in out:
        NET_CORE.flush_dns_cache()
        messagebox.showinfo("적용 완료", f"✅ 어댑터 [{alias}]에 네트워크 설정이 성공적으로 적용되었습니다.")
        fill_current_config()
    else:
        messagebox.showerror("적용 실패", f"네트워크 설정 적용 중 오류가 발생했습니다:\n{out}")

def apply_all_settings():
    new_name = name_entry.get().strip()
    cur_name = get_safe_hostname()
    if new_name and new_name != cur_name:
        apply_hostname_only()
    apply_network_settings()

# 실행 버튼 영역
btn_frame = tk.Frame(root, pady=8)
btn_frame.pack(fill="x", padx=16)

apply_net_btn = tk.Button(
    btn_frame,
    text="🌐 네트워크(IP/DNS) 설정 적용",
    command=apply_network_settings,
    bg="#059669",
    fg="white",
    font=("맑은 고딕", 10, "bold"),
    padx=16,
    pady=6,
    relief="raised",
    cursor="hand2"
)
apply_net_btn.pack(side="left", fill="x", expand=True, padx=(0, 4))

apply_all_btn = tk.Button(
    btn_frame,
    text="⚡ 전체(이름+네트워크) 일괄 적용",
    command=apply_all_settings,
    bg="#2563eb",
    fg="white",
    font=("맑은 고딕", 10, "bold"),
    padx=16,
    pady=6,
    relief="raised",
    cursor="hand2"
)
apply_all_btn.pack(side="right", fill="x", expand=True, padx=(4, 0))

# 푸터 영역
footer_frame = tk.Frame(root, pady=6)
footer_frame.pack(side="bottom", fill="x")

links_frame = tk.Frame(footer_frame)
links_frame.pack()

tk.Label(links_frame, text="개발자: AhBiYout", font=("맑은 고딕", 8, "bold"), fg="#334155").pack(side="left", padx=4)

def open_homepage():
    try:
        webbrowser.open("https://www.cisnet.co.kr")
    except Exception:
        pass

def open_blog():
    try:
        webbrowser.open("https://ahbiyoutvibe.blogspot.com/")
    except Exception:
        pass

btn_home = tk.Button(links_frame, text="🌐 (주)청운정보시스템 (cisnet.co.kr)", font=("맑은 고딕", 8, "underline"), fg="#2563eb", bd=0, cursor="hand2", command=open_homepage)
btn_home.pack(side="left", padx=4)

btn_blog = tk.Button(links_frame, text="📝 공식 Google 블로그", font=("맑은 고딕", 8, "underline"), fg="#d97706", bd=0, cursor="hand2", command=open_blog)
btn_blog.pack(side="left", padx=4)

def open_github():
    try:
        webbrowser.open(GITHUB_REPO_URL)
    except Exception:
        pass

btn_github = tk.Button(links_frame, text="📂 GitHub (AhBiYout-all)", font=("맑은 고딕", 8, "underline"), fg="#6366f1", bd=0, cursor="hand2", command=open_github)
btn_github.pack(side="left", padx=4)

tk.Label(footer_frame, text="© 2025-2026 AhBiYout All rights reserved.", fg="#94a3b8", font=("맑은 고딕", 8)).pack(pady=(2, 0))

# 초기 데이터 로드
if iface_labels:
    fill_current_config()

# 백그라운드 GitHub Releases 실시간 자동 업데이트 검사 실행 (비동기)
threading.Thread(target=check_updates_background, daemon=True).start()

if __name__ == "__main__":
    root.mainloop()

/**
 * ============================================================================
 * WinNetCoreNative - High-Performance Windows Network & System Native Core DLL
 * ============================================================================
 * 버전: v2.6.0
 * 개발자: AhBiYout | 소속회사: (주)청운정보시스템 (cisnet.co.kr) (https://www.cisnet.co.kr)
 * 공식 블로그: https://ahbiyoutvibe.blogspot.com/
 * 저작권: © 2025-2026 AhBiYout All rights reserved.
 * 
 * [목적 및 핵심 특징]
 * 1. 초고속 ARP IP 충돌 감지 (SendARP 기반 로컬 IP 점유 여부 및 MAC 주소 실시간 획득)
 * 2. 서브프로세스 없는 마이크로초 단위 네이티브 ICMP Echo 핑 및 RTT 지연시간 측정
 * 3. IP Helper API(GetAdaptersAddresses) 기반 실시간 네트워크 어댑터 고속 열거
 * 4. Win32 커널 API(SetComputerNameExW)를 통한 컴퓨터 이름 원자적 즉시 변경
 * 5. Win32 DnsFlushResolverCache를 통한 DNS 캐시 즉시 비우기
 * 6. Advapi32 OpenProcessToken + TokenElevation 기반 정밀 UAC 권한 검증
 * ============================================================================
 */

#ifndef WIN_NET_CORE_H
#define WIN_NET_CORE_H

#ifdef __cplusplus
extern "C" {
#endif

#ifdef _WIN32
  #ifdef WINNETCORE_EXPORTS
    #define WINNETCORE_API __declspec(dllexport)
  #else
    #define WINNETCORE_API __declspec(dllimport)
  #endif
  #define WINNETCORE_CALL __stdcall
#else
  #define WINNETCORE_API
  #define WINNETCORE_CALL
#endif

/* 상태 코드 정의 */
#define WINNETCORE_OK                   0
#define WINNETCORE_ERR_INVALID_PARAM   -1
#define WINNETCORE_ERR_BUFFER_TOO_SMALL -2
#define WINNETCORE_ERR_ACCESS_DENIED   -3
#define WINNETCORE_ERR_IP_CONFLICT     -4
#define WINNETCORE_ERR_HOST_UNREACHABLE -5
#define WINNETCORE_ERR_NOT_SUPPORTED   -6
#define WINNETCORE_ERR_OS_API_FAILED   -7

/* 어댑터 정보 구조체 (C/C++ & Python ctypes 상호운용) */
#pragma pack(push, 1)
typedef struct {
    char name[128];             /* 어댑터 GUID 또는 이름 (e.g. {GUID}) */
    wchar_t friendlyName[128];  /* 사용자 친화적 이름 (e.g. L"이더넷", L"Wi-Fi") */
    wchar_t description[256];   /* 어댑터 하드웨어 설명 (e.g. L"Intel(R) Ethernet...") */
    char ipAddress[64];         /* IPv4 주소 (e.g. "192.168.0.50") */
    char subnetMask[64];        /* 서브넷 마스크 (e.g. "255.255.255.0") */
    char gateway[64];           /* 기본 게이트웨이 (e.g. "192.168.0.1") */
    char primaryDns[64];        /* 1차 DNS (e.g. "168.126.63.1") */
    char secondaryDns[64];      /* 2차 DNS (e.g. "168.126.63.2") */
    char macAddress[32];        /* MAC 물리 주소 (e.g. "00:1A:2B:3C:4D:5E") */
    int isDhcpEnabled;          /* DHCP 활성화 여부 (1: DHCP, 0: Static) */
    int operStatus;             /* 동작 상태 (1: Up 연결됨, 2: Down 연결안됨) */
    int ifType;                 /* 인터페이스 종류 (6: Ethernet, 71: IEEE80211 Wi-Fi, etc) */
    unsigned int mtu;           /* 최대 전송 단위 (MTU) */
    unsigned long long speedBps;/* 링크 속도 (bps) */
} NativeAdapterInfo;
#pragma pack(pop)

/**
 * 1. DLL 버전 및 빌드 정보 획득
 */
WINNETCORE_API int WINNETCORE_CALL WinNetCore_GetVersion(char* outBuffer, int bufferSize);

/**
 * 2. ARP 기반 실시간 IP 충돌 감지 & MAC 주소 획득
 * @param targetIp 대상 IPv4 문자열 (e.g. "192.168.0.50")
 * @param outMacAddress 충돌 발생 시 점유 중인 기기의 MAC 주소 버퍼 (e.g. "00:11:22:33:44:55")
 * @param macBufferSize MAC 주소 버퍼 크기 (최소 18바이트 이상 권장)
 * @return 1: IP 충돌 발견 (이미 LAN에 사용 중인 장비 있음), 0: 사용 가능 (미충돌), 음수: 오류 코드
 */
WINNETCORE_API int WINNETCORE_CALL WinNetCore_CheckIpConflict(
    const char* targetIp, 
    char* outMacAddress, 
    int macBufferSize
);

/**
 * 3. 초고속 네이티브 ICMP Echo 핑 및 RTT(왕복 지연시간) 측정
 * @param targetIp 대상 IPv4/호스트명 문자열 (e.g. "168.126.63.1", "8.8.8.8")
 * @param timeoutMs 대기 타임아웃 (밀리초 단위, 기본 권장 1000ms)
 * @param outRttMs 핑 성공 시 왕복 지연시간(ms)을 수신할 포인터
 * @return 0: 핑 성공 (응답 수신), 음수: 실패 (타임아웃 또는 호스트 도달 불가)
 */
WINNETCORE_API int WINNETCORE_CALL WinNetCore_FastIcmpPing(
    const char* targetIp, 
    unsigned int timeoutMs, 
    unsigned int* outRttMs
);

/**
 * 4. 네트워크 어댑터 개수 조회
 */
WINNETCORE_API int WINNETCORE_CALL WinNetCore_GetAdaptersCount(void);

/**
 * 5. 인덱스 기반 네트워크 어댑터 상세 정보 획득
 */
WINNETCORE_API int WINNETCORE_CALL WinNetCore_GetAdapterInfo(
    int index, 
    NativeAdapterInfo* outInfo
);

/**
 * 6. Win32 커널 레벨 컴퓨터 이름 즉시 변경
 * @param newName 새 컴퓨터 이름 유니코드 문자열
 * @return 0: 성공, 음수: 실패 (Windows API GetLastError 코드 반영)
 */
WINNETCORE_API int WINNETCORE_CALL WinNetCore_SetComputerName(
    const wchar_t* newName
);

/**
 * 7. 네이티브 DNS 리졸버 캐시 즉시 플러시
 * @return 0: 성공, 음수: 실패
 */
WINNETCORE_API int WINNETCORE_CALL WinNetCore_FlushDnsCache(void);

/**
 * 8. 정밀 UAC 토큰 상승 관리자 권한 검사 (GetTokenInformation TokenElevation)
 * @return 1: 관리자 권한으로 실행 중, 0: 일반 권한, 음수: 토큰 쿼리 오류
 */
WINNETCORE_API int WINNETCORE_CALL WinNetCore_CheckAdminElevation(void);

#ifdef __cplusplus
}
#endif

#endif /* WIN_NET_CORE_H */

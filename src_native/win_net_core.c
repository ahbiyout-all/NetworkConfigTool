/**
 * ============================================================================
 * WinNetCoreNative - High-Performance Windows Network & System Native Core DLL
 * ============================================================================
 * 버전: v2.6.0
 * 개발자: AhBiYout | 소속회사: (주)청운정보시스템 (cisnet.co.kr) (https://www.cisnet.co.kr)
 * 공식 블로그: https://ahbiyoutvibe.blogspot.com/
 * 저작권: © 2025-2026 AhBiYout All rights reserved.
 * ============================================================================
 */

#define WIN32_LEAN_AND_MEAN
#define _WIN32_WINNT 0x0600

#include <windows.h>
#include <winsock2.h>
#include <ws2tcpip.h>
#include <iphlpapi.h>
#include <icmpapi.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#include "win_net_core.h"

#pragma comment(lib, "ws2_32.lib")
#pragma comment(lib, "iphlpapi.lib")
#pragma comment(lib, "advapi32.lib")
#pragma comment(lib, "kernel32.lib")

#define DLL_VERSION_STRING "WinNetCoreNative v2.6.0 (Build 2026-10-07) by AhBiYout"

/* DNS 리졸버 캐시 플러시 함수 포인터 타입 정의 */
typedef BOOL(WINAPI* pfnDnsFlushResolverCache)(VOID);

/* DLL 진입점 */
BOOL WINAPI DllMain(HINSTANCE hinstDLL, DWORD fdwReason, LPVOID lpvReserved) {
    switch (fdwReason) {
        case DLL_PROCESS_ATTACH:
            DisableThreadLibraryCalls(hinstDLL);
            break;
        case DLL_PROCESS_DETACH:
            break;
    }
    return TRUE;
}

/**
 * 1. DLL 버전 정보 반환
 */
WINNETCORE_API int WINNETCORE_CALL WinNetCore_GetVersion(char* outBuffer, int bufferSize) {
    if (!outBuffer || bufferSize <= 0) return WINNETCORE_ERR_INVALID_PARAM;
    strncpy(outBuffer, DLL_VERSION_STRING, bufferSize - 1);
    outBuffer[bufferSize - 1] = '\0';
    return WINNETCORE_OK;
}

/**
 * 2. ARP 기반 실시간 IP 충돌 감지 & MAC 주소 획득
 * SendARP API를 통해 로컬 서브넷에 ARP Request 프레임을 전송하여 대상 IP가 이미 점유되었는지 검사합니다.
 */
WINNETCORE_API int WINNETCORE_CALL WinNetCore_CheckIpConflict(
    const char* targetIp, 
    char* outMacAddress, 
    int macBufferSize
) {
    if (!targetIp) return WINNETCORE_ERR_INVALID_PARAM;

    IPAddr destIp = 0;
    IPAddr srcIp = 0; // 0 = OS 기본 인터페이스에서 자동 라우팅
    ULONG macAddr[2] = {0};
    ULONG macAddrLen = 6;
    DWORD retVal;

    /* IPv4 문자열을 네트워크 바이트 오더 정수로 변환 */
    destIp = inet_addr(targetIp);
    if (destIp == INADDR_NONE || destIp == INADDR_ANY) {
        return WINNETCORE_ERR_INVALID_PARAM;
    }

    /* SendARP 호출 */
    retVal = SendARP(destIp, srcIp, macAddr, &macAddrLen);

    if (retVal == NO_ERROR) {
        /* 대상 IP를 사용하는 호스트가 ARP Reply를 응답함 -> IP 충돌 발생! */
        if (outMacAddress && macBufferSize >= 18) {
            BYTE* bMac = (BYTE*)macAddr;
            snprintf(outMacAddress, macBufferSize, "%02X:%02X:%02X:%02X:%02X:%02X",
                     bMac[0], bMac[1], bMac[2], bMac[3], bMac[4], bMac[5]);
        }
        return 1; /* 1 = IP 충돌 (이미 사용 중) */
    } else if (retVal == ERROR_GEN_FAILURE || retVal == ERROR_NOT_FOUND || retVal == ERROR_BAD_NET_NAME) {
        /* ARP 응답 없음 -> IP가 사용 중이지 않음 (안전하게 사용 가능) */
        if (outMacAddress && macBufferSize > 0) {
            outMacAddress[0] = '\0';
        }
        return 0; /* 0 = 사용 가능 */
    }

    /* 네트워크 인터페이스 비활성화 또는 기타 시스템 오류 */
    return WINNETCORE_ERR_OS_API_FAILED;
}

/**
 * 3. 초고속 네이티브 ICMP Echo 핑 및 RTT 지연시간 측정
 */
WINNETCORE_API int WINNETCORE_CALL WinNetCore_FastIcmpPing(
    const char* targetIp, 
    unsigned int timeoutMs, 
    unsigned int* outRttMs
) {
    if (!targetIp) return WINNETCORE_ERR_INVALID_PARAM;

    HANDLE hIcmpFile;
    unsigned long ipaddr = INADDR_NONE;
    DWORD replySize = 0;
    LPVOID replyBuffer = NULL;
    char sendData[32] = "WinNetCore-Native-Echo-Ping-Data";
    DWORD numReplies = 0;
    int result = WINNETCORE_ERR_HOST_UNREACHABLE;

    ipaddr = inet_addr(targetIp);
    if (ipaddr == INADDR_NONE) {
        /* DNS 이름 해석 시도 (간이 gethostbyname) */
        struct hostent* host = gethostbyname(targetIp);
        if (host && host->h_addr_list[0]) {
            ipaddr = *(unsigned long*)host->h_addr_list[0];
        } else {
            return WINNETCORE_ERR_INVALID_PARAM;
        }
    }

    hIcmpFile = IcmpCreateFile();
    if (hIcmpFile == INVALID_HANDLE_VALUE) {
        return WINNETCORE_ERR_OS_API_FAILED;
    }

    replySize = sizeof(ICMP_ECHO_REPLY) + sizeof(sendData) + 8;
    replyBuffer = malloc(replySize);
    if (!replyBuffer) {
        IcmpCloseHandle(hIcmpFile);
        return WINNETCORE_ERR_BUFFER_TOO_SMALL;
    }

    if (timeoutMs == 0) timeoutMs = 1000;

    numReplies = IcmpSendEcho(
        hIcmpFile,
        ipaddr,
        sendData,
        (WORD)sizeof(sendData),
        NULL,
        replyBuffer,
        replySize,
        timeoutMs
    );

    if (numReplies > 0) {
        PICMP_ECHO_REPLY pEchoReply = (PICMP_ECHO_REPLY)replyBuffer;
        if (pEchoReply->Status == IP_SUCCESS) {
            if (outRttMs) {
                *outRttMs = pEchoReply->RoundTripTime;
            }
            result = WINNETCORE_OK;
        } else {
            result = WINNETCORE_ERR_HOST_UNREACHABLE;
        }
    } else {
        result = WINNETCORE_ERR_HOST_UNREACHABLE;
    }

    free(replyBuffer);
    IcmpCloseHandle(hIcmpFile);
    return result;
}

/**
 * 4. 네트워크 어댑터 개수 조회
 */
WINNETCORE_API int WINNETCORE_CALL WinNetCore_GetAdaptersCount(void) {
    ULONG flags = GAA_FLAG_INCLUDE_PREFIX | GAA_FLAG_INCLUDE_GATEWAYS;
    ULONG outBufLen = 15000;
    PIP_ADAPTER_ADDRESSES pAddresses = NULL;
    DWORD dwRetVal = 0;
    int count = 0;

    pAddresses = (IP_ADAPTER_ADDRESSES*)malloc(outBufLen);
    if (!pAddresses) return 0;

    dwRetVal = GetAdaptersAddresses(AF_INET, flags, NULL, pAddresses, &outBufLen);
    if (dwRetVal == ERROR_BUFFER_OVERFLOW) {
        free(pAddresses);
        pAddresses = (IP_ADAPTER_ADDRESSES*)malloc(outBufLen);
        if (!pAddresses) return 0;
        dwRetVal = GetAdaptersAddresses(AF_INET, flags, NULL, pAddresses, &outBufLen);
    }

    if (dwRetVal == NO_ERROR) {
        PIP_ADAPTER_ADDRESSES pCurrAddresses = pAddresses;
        while (pCurrAddresses) {
            // 루프백 어댑터 제외
            if (pCurrAddresses->IfType != IF_TYPE_SOFTWARE_LOOPBACK) {
                count++;
            }
            pCurrAddresses = pCurrAddresses->Next;
        }
    }

    if (pAddresses) free(pAddresses);
    return count;
}

/**
 * 5. 인덱스 기반 네트워크 어댑터 상세 정보 획득
 */
WINNETCORE_API int WINNETCORE_CALL WinNetCore_GetAdapterInfo(
    int index, 
    NativeAdapterInfo* outInfo
) {
    if (!outInfo || index < 0) return WINNETCORE_ERR_INVALID_PARAM;

    memset(outInfo, 0, sizeof(NativeAdapterInfo));

    ULONG flags = GAA_FLAG_INCLUDE_PREFIX | GAA_FLAG_INCLUDE_GATEWAYS;
    ULONG outBufLen = 15000;
    PIP_ADAPTER_ADDRESSES pAddresses = NULL;
    DWORD dwRetVal = 0;
    int currentIndex = 0;
    int found = 0;

    pAddresses = (IP_ADAPTER_ADDRESSES*)malloc(outBufLen);
    if (!pAddresses) return WINNETCORE_ERR_BUFFER_TOO_SMALL;

    dwRetVal = GetAdaptersAddresses(AF_INET, flags, NULL, pAddresses, &outBufLen);
    if (dwRetVal == ERROR_BUFFER_OVERFLOW) {
        free(pAddresses);
        pAddresses = (IP_ADAPTER_ADDRESSES*)malloc(outBufLen);
        if (!pAddresses) return WINNETCORE_ERR_BUFFER_TOO_SMALL;
        dwRetVal = GetAdaptersAddresses(AF_INET, flags, NULL, pAddresses, &outBufLen);
    }

    if (dwRetVal == NO_ERROR) {
        PIP_ADAPTER_ADDRESSES pCurrAddresses = pAddresses;
        while (pCurrAddresses) {
            if (pCurrAddresses->IfType != IF_TYPE_SOFTWARE_LOOPBACK) {
                if (currentIndex == index) {
                    found = 1;

                    // 어댑터 이름 & 친화적 이름 & 설명
                    if (pCurrAddresses->AdapterName) {
                        strncpy(outInfo->name, pCurrAddresses->AdapterName, sizeof(outInfo->name) - 1);
                    }
                    if (pCurrAddresses->FriendlyName) {
                        wcsncpy(outInfo->friendlyName, pCurrAddresses->FriendlyName, (sizeof(outInfo->friendlyName) / sizeof(wchar_t)) - 1);
                    }
                    if (pCurrAddresses->Description) {
                        wcsncpy(outInfo->description, pCurrAddresses->Description, (sizeof(outInfo->description) / sizeof(wchar_t)) - 1);
                    }

                    // MAC 주소
                    if (pCurrAddresses->PhysicalAddressLength == 6) {
                        snprintf(outInfo->macAddress, sizeof(outInfo->macAddress),
                                 "%02X:%02X:%02X:%02X:%02X:%02X",
                                 pCurrAddresses->PhysicalAddress[0], pCurrAddresses->PhysicalAddress[1],
                                 pCurrAddresses->PhysicalAddress[2], pCurrAddresses->PhysicalAddress[3],
                                 pCurrAddresses->PhysicalAddress[4], pCurrAddresses->PhysicalAddress[5]);
                    }

                    // 상태 및 인터페이스 속성
                    outInfo->operStatus = pCurrAddresses->OperStatus;
                    outInfo->ifType = pCurrAddresses->IfType;
                    outInfo->mtu = pCurrAddresses->Mtu;
                    outInfo->isDhcpEnabled = (pCurrAddresses->Flags & IP_ADAPTER_DHCP_ENABLED) ? 1 : 0;
                    outInfo->speedBps = pCurrAddresses->TransmitLinkSpeed;

                    // IPv4 주소 및 서브넷 마스크
                    PIP_ADAPTER_UNICAST_ADDRESS pUnicast = pCurrAddresses->FirstUnicastAddress;
                    while (pUnicast) {
                        if (pUnicast->Address.lpSockaddr->sa_family == AF_INET) {
                            struct sockaddr_in* sa_in = (struct sockaddr_in*)pUnicast->Address.lpSockaddr;
                            char* ip = inet_ntoa(sa_in->sin_addr);
                            if (ip && strncmp(ip, "169.254.", 8) != 0) {
                                strncpy(outInfo->ipAddress, ip, sizeof(outInfo->ipAddress) - 1);
                                
                                // 서브넷 마스크 계산 (OnLinkPrefixLength)
                                UINT8 prefixLen = pUnicast->OnLinkPrefixLength;
                                if (prefixLen > 0 && prefixLen <= 32) {
                                    ULONG maskVal = (prefixLen == 32) ? 0xFFFFFFFF : ~((1 << (32 - prefixLen)) - 1);
                                    struct in_addr maskAddr;
                                    maskAddr.s_addr = htonl(maskVal);
                                    strncpy(outInfo->subnetMask, inet_ntoa(maskAddr), sizeof(outInfo->subnetMask) - 1);
                                }
                                break;
                            }
                        }
                        pUnicast = pUnicast->Next;
                    }

                    // 기본 게이트웨이
                    PIP_ADAPTER_GATEWAY_ADDRESS_LH pGateway = pCurrAddresses->FirstGatewayAddress;
                    if (pGateway && pGateway->Address.lpSockaddr->sa_family == AF_INET) {
                        struct sockaddr_in* sa_in = (struct sockaddr_in*)pGateway->Address.lpSockaddr;
                        char* gw = inet_ntoa(sa_in->sin_addr);
                        if (gw) {
                            strncpy(outInfo->gateway, gw, sizeof(outInfo->gateway) - 1);
                        }
                    }

                    // DNS 서버 목록 (1차, 2차)
                    PIP_ADAPTER_DNS_SERVER_ADDRESS pDns = pCurrAddresses->FirstDnsServerAddress;
                    int dnsCount = 0;
                    while (pDns && dnsCount < 2) {
                        if (pDns->Address.lpSockaddr->sa_family == AF_INET) {
                            struct sockaddr_in* sa_in = (struct sockaddr_in*)pDns->Address.lpSockaddr;
                            char* dns = inet_ntoa(sa_in->sin_addr);
                            if (dns) {
                                if (dnsCount == 0) {
                                    strncpy(outInfo->primaryDns, dns, sizeof(outInfo->primaryDns) - 1);
                                } else {
                                    strncpy(outInfo->secondaryDns, dns, sizeof(outInfo->secondaryDns) - 1);
                                }
                                dnsCount++;
                            }
                        }
                        pDns = pDns->Next;
                    }

                    break;
                }
                currentIndex++;
            }
            pCurrAddresses = pCurrAddresses->Next;
        }
    }

    if (pAddresses) free(pAddresses);
    return found ? WINNETCORE_OK : WINNETCORE_ERR_INVALID_PARAM;
}

/**
 * 6. Win32 커널 레벨 컴퓨터 이름 즉시 변경
 */
WINNETCORE_API int WINNETCORE_CALL WinNetCore_SetComputerName(
    const wchar_t* newName
) {
    if (!newName || wcslen(newName) == 0 || wcslen(newName) > 15) {
        return WINNETCORE_ERR_INVALID_PARAM;
    }

    // ComputerNamePhysicalDnsHostname 설정 (도메인 및 NetBIOS 동기화)
    BOOL retDns = SetComputerNameExW(ComputerNamePhysicalDnsHostname, newName);
    BOOL retNetBios = SetComputerNameW(newName);

    if (retDns || retNetBios) {
        return WINNETCORE_OK;
    }

    return (int)(0 - (int)GetLastError());
}

/**
 * 7. 네이티브 DNS 리졸버 캐시 즉시 플러시
 */
WINNETCORE_API int WINNETCORE_CALL WinNetCore_FlushDnsCache(void) {
    HMODULE hDnsApi = LoadLibraryA("dnsapi.dll");
    if (!hDnsApi) return WINNETCORE_ERR_OS_API_FAILED;

    pfnDnsFlushResolverCache pfnFlush = 
        (pfnDnsFlushResolverCache)GetProcAddress(hDnsApi, "DnsFlushResolverCache");

    if (pfnFlush) {
        BOOL ret = pfnFlush();
        FreeLibrary(hDnsApi);
        return ret ? WINNETCORE_OK : WINNETCORE_ERR_OS_API_FAILED;
    }

    FreeLibrary(hDnsApi);
    return WINNETCORE_ERR_NOT_SUPPORTED;
}

/**
 * 8. 정밀 UAC 토큰 상승 관리자 권한 검사
 */
WINNETCORE_API int WINNETCORE_CALL WinNetCore_CheckAdminElevation(void) {
    HANDLE hToken = NULL;
    TOKEN_ELEVATION elevation;
    DWORD dwSize = 0;

    if (!OpenProcessToken(GetCurrentProcess(), TOKEN_QUERY, &hToken)) {
        return WINNETCORE_ERR_ACCESS_DENIED;
    }

    if (GetTokenInformation(hToken, TokenElevation, &elevation, sizeof(elevation), &dwSize)) {
        CloseHandle(hToken);
        return elevation.TokenIsElevated ? 1 : 0;
    }

    CloseHandle(hToken);
    return WINNETCORE_ERR_OS_API_FAILED;
}

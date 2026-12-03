export type DnsPresetKey = 'custom' | 'kt' | 'sk' | 'lg' | 'google' | 'cloudflare' | 'quad9';

export interface DnsPreset {
  id: DnsPresetKey;
  name: string;
  providerName: string;
  dns1: string;
  dns2: string;
  description: string;
  badgeColor: string;
}

export interface NetworkConfig {
  id: string;
  profileName: string;
  computerName: string;
  changeComputerName: boolean;
  restartAfterRename: boolean;
  interfaceName: string;
  isDhcp: boolean;
  ipAddress: string;
  subnetMask: string;
  prefixLength: number;
  gateway: string;
  dnsPreset: DnsPresetKey;
  dns1: string;
  dns2: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SubnetInfo {
  networkAddress: string;
  broadcastAddress: string;
  firstUsableIp: string;
  lastUsableIp: string;
  totalHosts: number;
  usableHosts: number;
  prefixLength: number;
  subnetMask: string;
  wildcardMask: string;
  ipClass: 'A' | 'B' | 'C' | 'D' | 'E';
  isPrivate: boolean;
  binarySubnet: string;
}

export interface PingResult {
  id: string;
  target: string;
  name?: string;
  latencyMs: number;
  status: 'success' | 'warning' | 'error' | 'testing';
  resolvedIp?: string;
  timestamp: string;
  details?: string;
}

export interface NetworkAdapterPreset {
  name: string;
  type: 'ethernet' | 'wifi' | 'virtual' | 'other';
  label: string;
  recommended: boolean;
}

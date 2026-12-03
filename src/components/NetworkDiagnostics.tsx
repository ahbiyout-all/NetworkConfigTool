import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Square,
  Download
} from 'lucide-react';
import { PingResult } from '../types';
import { DNS_PRESETS, downloadFile, isValidIPv4 } from '../utils/networkUtils';
import { useLanguage } from '../utils/i18n';

interface NetworkDiagnosticsProps {
  currentGateway?: string;
  currentDns1?: string;
  currentDns2?: string;
}

export const NetworkDiagnostics: React.FC<NetworkDiagnosticsProps> = ({
  currentGateway,
  currentDns1
}) => {
  const { language } = useLanguage();
  const [targetHost, setTargetHost] = useState<string>(currentDns1 || '168.126.63.1');
  const [pingMode, setPingMode] = useState<'5' | '30' | 'infinite'>('5');
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [logs, setLogs] = useState<PingResult[]>([]);
  const [stats, setStats] = useState<{
    sent: number;
    received: number;
    avgLatency: number;
    minLatency: number;
    maxLatency: number;
  }>({
    sent: 0,
    received: 0,
    avgLatency: 0,
    minLatency: 0,
    maxLatency: 0
  });

  const isRunningRef = useRef(false);

  useEffect(() => {
    if (!targetHost && currentDns1) {
      setTargetHost(currentDns1);
    }
  }, [currentDns1, targetHost]);

  const runSinglePing = async (target: string): Promise<PingResult> => {
    const startTime = Date.now();
    try {
      const res = await fetch('/api/ping', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ target })
      });
      const data = await res.json();
      const latency = data.latencyMs ?? (Date.now() - startTime);

      return {
        id: Math.random().toString(36).substring(2, 9),
        target,
        latencyMs: latency,
        status: data.success ? (latency > 150 ? 'warning' : 'success') : 'error',
        resolvedIp: data.resolvedIp,
        timestamp: new Date().toLocaleTimeString('ko-KR', { hour12: false }),
        details: data.error
      };
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : '요청 실패';
      return {
        id: Math.random().toString(36).substring(2, 9),
        target,
        latencyMs: Date.now() - startTime,
        status: 'error',
        timestamp: new Date().toLocaleTimeString('ko-KR', { hour12: false }),
        details: errorMsg
      };
    }
  };

  const handleStartPing = async () => {
    if (!targetHost.trim()) return;
    isRunningRef.current = true;
    setIsRunning(true);
    setLogs([]);
    setStats({ sent: 0, received: 0, avgLatency: 0, minLatency: 0, maxLatency: 0 });

    const maxCount = pingMode === '5' ? 5 : pingMode === '30' ? 30 : 999999;
    let count = 0;
    let successCount = 0;
    const latencies: number[] = [];

    while (count < maxCount && isRunningRef.current) {
      count++;
      const result = await runSinglePing(targetHost.trim());

      if (!isRunningRef.current) break;

      if (result.status !== 'error') {
        successCount++;
        latencies.push(result.latencyMs);
      }

      setLogs((prev) => [result, ...prev].slice(0, 100));

      const avg = latencies.length
        ? Math.round(latencies.reduce((a, b) => a + b, 0) / latencies.length)
        : 0;
      const min = latencies.length ? Math.min(...latencies) : 0;
      const max = latencies.length ? Math.max(...latencies) : 0;

      setStats({
        sent: count,
        received: successCount,
        avgLatency: avg,
        minLatency: min,
        maxLatency: max
      });

      if (count < maxCount && isRunningRef.current) {
        await new Promise((r) => setTimeout(r, 1000));
      }
    }

    isRunningRef.current = false;
    setIsRunning(false);
  };

  const handleStopPing = () => {
    isRunningRef.current = false;
    setIsRunning(false);
  };

  const handleExportPingLog = () => {
    if (logs.length === 0) return;
    const lines = [
      `=== 네트워크 Ping 테스트 결과 보고서 ===`,
      `대상 호스트: ${targetHost}`,
      `테스트 일시: ${new Date().toLocaleString('ko-KR')}`,
      `전송 패킷: ${stats.sent}, 수신: ${stats.received}, 손실율: ${stats.sent ? Math.round(((stats.sent - stats.received) / stats.sent) * 100) : 0}%`,
      `응답 지연시간: 최소 = ${stats.minLatency}ms, 최대 = ${stats.maxLatency}ms, 평균 = ${stats.avgLatency}ms`,
      `------------------------------------------------`,
      `[시간]      [상태]   [지연시간]   [상세]`
    ];

    logs.forEach((l) => {
      lines.push(`[${l.timestamp}]  ${l.status.toUpperCase()}    ${l.latencyMs}ms      ${l.details || '정상'}`);
    });

    downloadFile(`ping_test_${targetHost.replace(/\./g, '_')}_${Date.now()}.txt`, lines.join('\r\n'));
  };

  return (
    <fieldset className="border border-slate-300 rounded-sm px-3.5 pt-2.5 pb-3 bg-[#f0f2f5]">
      <legend className="px-1.5 text-xs font-bold text-slate-900">
        {language === 'ko' ? '📡 연속 ICMP 핑 진단 & RTT 로그 모니터' : '📡 Continuous Ping & RTT Monitor'}
      </legend>

      <div className="space-y-2.5">
        {/* Quick Target Selector */}
        <div className="flex flex-wrap gap-1">
          {currentGateway && isValidIPv4(currentGateway) && (
            <button
              type="button"
              onClick={() => setTargetHost(currentGateway)}
              className={`px-2 py-0.5 text-[11px] font-mono rounded-xs border transition-colors cursor-pointer ${
                targetHost === currentGateway
                  ? 'bg-[#2563eb] text-white border-blue-700'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
              }`}
            >
              GW ({currentGateway})
            </button>
          )}
          {DNS_PRESETS.filter((p) => p.dns1).map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => setTargetHost(preset.dns1)}
              className={`px-2 py-0.5 text-[11px] rounded-xs border transition-colors cursor-pointer ${
                targetHost === preset.dns1
                  ? 'bg-[#2563eb] text-white border-blue-700 font-semibold'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
              }`}
            >
              {preset.providerName}
            </button>
          ))}
        </div>

        {/* Control Bar */}
        <div className="flex flex-wrap items-center gap-1.5">
          <input
            type="text"
            aria-label="핑 대상 호스트"
            value={targetHost}
            onChange={(e) => setTargetHost(e.target.value.trim())}
            placeholder="168.126.63.1"
            className="flex-1 min-w-[140px] px-2.5 py-1 text-xs font-mono bg-white border border-slate-400 rounded-xs focus:outline-none focus:border-blue-600"
          />

          <select
            aria-label="핑 반복 횟수"
            value={pingMode}
            onChange={(e) => setPingMode(e.target.value as '5' | '30' | 'infinite')}
            className="px-2 py-1 text-xs bg-white border border-slate-400 rounded-xs focus:outline-none focus:border-blue-600"
          >
            <option value="5">{language === 'ko' ? '5회' : '5x'}</option>
            <option value="30">{language === 'ko' ? '30회' : '30x'}</option>
            <option value="infinite">{language === 'ko' ? '연속 무한' : 'Loop'}</option>
          </select>

          {!isRunning ? (
            <button
              type="button"
              onClick={handleStartPing}
              className="inline-flex items-center gap-1 px-3 py-1 bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold rounded-xs cursor-pointer whitespace-nowrap"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>{language === 'ko' ? '핑 시작' : 'Start'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleStopPing}
              className="inline-flex items-center gap-1 px-3 py-1 bg-[#dc2626] hover:bg-red-700 text-white text-xs font-bold rounded-xs cursor-pointer whitespace-nowrap"
            >
              <Square className="w-3 h-3 fill-current" />
              <span>{language === 'ko' ? '중지' : 'Stop'}</span>
            </button>
          )}

          {logs.length > 0 && (
            <button
              type="button"
              onClick={handleExportPingLog}
              className="inline-flex items-center gap-1 px-2 py-1 bg-white hover:bg-slate-100 text-slate-700 text-[11px] font-medium border border-slate-300 rounded-xs cursor-pointer whitespace-nowrap"
              title="로그 텍스트(.txt) 저장"
            >
              <Download className="w-3 h-3" />
              <span>.txt</span>
            </button>
          )}
        </div>

        {/* Summary Metrics Row (Tabular numerals) */}
        {stats.sent > 0 && (
          <div className="grid grid-cols-4 gap-2 bg-white border border-slate-300 rounded-xs p-2 text-center text-[11px] tabular-nums">
            <div>
              <span className="text-slate-500 block text-[10px]">
                {language === 'ko' ? '전송/수신' : 'Sent/Recv'}
              </span>
              <span className="font-mono font-bold text-slate-900">
                {stats.sent}/{stats.received}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">
                {language === 'ko' ? '평균 RTT' : 'Avg RTT'}
              </span>
              <span className="font-mono font-bold text-[#2563eb]">{stats.avgLatency} ms</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">
                {language === 'ko' ? '최소/최대' : 'Min/Max'}
              </span>
              <span className="font-mono font-semibold text-slate-800">
                {stats.minLatency}/{stats.maxLatency}ms
              </span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">
                {language === 'ko' ? '상태' : 'Status'}
              </span>
              <span
                className={`font-bold ${
                  stats.avgLatency < 50
                    ? 'text-[#059669]'
                    : stats.avgLatency < 120
                      ? 'text-[#d97706]'
                      : 'text-[#dc2626]'
                }`}
              >
                {stats.avgLatency < 50
                  ? language === 'ko' ? '쾌적' : 'Optimal'
                  : stats.avgLatency < 120
                    ? language === 'ko' ? '보통' : 'Moderate'
                    : language === 'ko' ? '지연' : 'High'}
              </span>
            </div>
          </div>
        )}

        {/* Native Console Output Area */}
        <div className="bg-[#0f172a] border border-slate-700 rounded-xs font-mono text-[11px] text-slate-300 p-2.5 h-36 overflow-y-auto tabular-nums">
          {logs.length === 0 ? (
            <div className="h-full flex items-center justify-center text-slate-500 text-center px-2">
              {language === 'ko'
                ? '대상 호스트를 선택하고 [핑 시작]을 누르면 실시간 RTT 응답 로그가 출력됩니다.'
                : 'Select a target and click [Start] to view real-time RTT logs.'}
            </div>
          ) : (
            <div className="space-y-1">
              {logs.map((log) => (
                <div
                  key={log.id}
                  className="flex items-center justify-between gap-2 border-b border-slate-800/60 pb-0.5 last:border-b-0"
                >
                  <div className="truncate">
                    <span className="text-slate-500 mr-1.5">[{log.timestamp}]</span>
                    <span>{log.target}</span>
                    {log.resolvedIp && log.resolvedIp !== log.target && (
                      <span className="text-slate-400 ml-1">({log.resolvedIp})</span>
                    )}
                  </div>
                  <span
                    className={`font-bold shrink-0 ${
                      log.status === 'success'
                        ? 'text-emerald-400'
                        : log.status === 'warning'
                          ? 'text-amber-400'
                          : 'text-rose-400'
                    }`}
                  >
                    {log.status === 'error' ? 'TIMEOUT' : `${log.latencyMs} ms`}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </fieldset>
  );
};

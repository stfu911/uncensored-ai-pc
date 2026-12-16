import { useMemo, useState } from 'react';
import {
  ArrowDown,
  Check,
  Copy,
  Cpu,
  DesktopTower,
  Gauge,
  Lightning,
  SlidersHorizontal,
  Sparkle,
} from '@phosphor-icons/react';
import type { FilterKey } from '../data/catalog';
import {
  HARDWARE_PRESETS,
  detectPcHardware,
  getRecommendedCatalogFilter,
  getRecommendedModels,
  type DetectedHardware,
  type ModelRecommendation,
} from '../lib/pcScanner';

type ScannerTabKey = 'best' | 'abliterated' | 'coding' | 'finetune' | 'media' | 'voice';

interface PcSpecScannerProps {
  onApplyTierFilter: (filterKey: FilterKey) => void;
  onJumpToEntry: (code: string) => void;
}

const SCANNER_TABS: { key: ScannerTabKey; label: string }[] = [
  { key: 'best', label: 'Best For My PC' },
  { key: 'abliterated', label: 'Uncensored Chat' },
  { key: 'coding', label: 'Coding & Reasoning' },
  { key: 'finetune', label: 'Roleplay' },
  { key: 'media', label: 'Image & Video' },
  { key: 'voice', label: 'Voice' },
];

const VRAM_QUICK_STEPS = [4, 6, 8, 12, 16, 24, 32] as const;

async function copyText(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }
}

export function PcSpecScanner({ onApplyTierFilter, onJumpToEntry }: PcSpecScannerProps) {
  const [hw, setHw] = useState<DetectedHardware | null>(null);
  const [scanning, setScanning] = useState(false);
  const [activeTab, setActiveTab] = useState<ScannerTabKey>('best');
  const [showManual, setShowManual] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleScan = async () => {
    setScanning(true);
    const [detected] = await Promise.all([
      detectPcHardware(),
      new Promise((r) => window.setTimeout(r, 340)),
    ]);
    setHw(detected);
    setScanning(false);
    if (detected.confidence === 'estimated') {
      setShowManual(true);
    }
  };

  const applyPreset = (presetId: string) => {
    const p = HARDWARE_PRESETS.find((x) => x.id === presetId);
    if (!p) return;
    setHw((prev) => ({
      gpuRaw: p.label,
      gpuName: p.label,
      vendor: p.vendor,
      vramGb: p.vramGb,
      bandwidthGbs: p.bandwidthGbs,
      unifiedMemory: Boolean(p.unifiedMemory),
      cpuCores: prev?.cpuCores ?? (navigator.hardwareConcurrency || 8),
      ramGb: p.ramGb,
      ramCapped: false,
      os: prev?.os ?? 'Windows',
      webGpuAvailable: prev?.webGpuAvailable ?? false,
      confidence: 'manual',
      sourceNote: `Simulated hardware preset: ${p.label} (~${p.bandwidthGbs} GB/s).`,
    }));
  };

  const setCustomVram = (gb: number) => {
    const estBw =
      gb >= 32 ? 1200 : gb >= 24 ? 950 : gb >= 16 ? 620 : gb >= 12 ? 420 : gb >= 8 ? 300 : gb >= 6 ? 210 : 60;
    setHw((prev) => {
      const base: DetectedHardware = prev ?? {
        gpuRaw: `${gb} GB GPU`,
        gpuName: gb <= 4 ? 'Integrated / Laptop GPU' : `Custom ${gb} GB GPU`,
        vendor: gb <= 4 ? 'cpu' : 'nvidia',
        vramGb: gb,
        bandwidthGbs: estBw,
        unifiedMemory: gb <= 4,
        cpuCores: navigator.hardwareConcurrency || 8,
        ramGb: Math.max(16, gb),
        ramCapped: false,
        os: 'Windows',
        webGpuAvailable: false,
        confidence: 'manual',
        sourceNote: `Manual VRAM override: ${gb} GB.`,
      };
      return {
        ...base,
        vramGb: gb,
        bandwidthGbs: prev?.confidence === 'exact' && prev.vramGb === gb ? prev.bandwidthGbs : estBw,
        vendor: gb <= 4 && base.vendor === 'unknown' ? 'cpu' : base.vendor === 'cpu' && gb >= 6 ? 'nvidia' : base.vendor,
        confidence: 'manual',
        sourceNote: `Custom VRAM set to ${gb} GB (~${estBw} GB/s estimated bandwidth).`,
      };
    });
  };

  const allRecs = useMemo(() => (hw ? getRecommendedModels(hw) : []), [hw]);

  const compatibleCount = useMemo(
    () => allRecs.filter((r) => r.fit !== 'heavy').length,
    [allRecs]
  );

  const tabCounts = useMemo(() => {
    const counts: Record<ScannerTabKey, number> = {
      best: allRecs.filter((r) => r.fit === 'blazing' || r.fit === 'smooth').length,
      abliterated: allRecs.filter((r) => r.entry.kind === 'abliterated' && r.fit !== 'heavy').length,
      coding: allRecs.filter((r) => r.entry.kind === 'coding' && r.fit !== 'heavy').length,
      finetune: allRecs.filter((r) => r.entry.kind === 'finetune' && r.fit !== 'heavy').length,
      media: allRecs.filter((r) => r.entry.kind === 'media' && r.fit !== 'heavy').length,
      voice: allRecs.filter((r) => r.entry.kind === 'voice' && r.fit !== 'heavy').length,
    };
    return counts;
  }, [allRecs]);

  const visibleRecs = useMemo<ModelRecommendation[]>(() => {
    if (!hw) return [];
    const filtered =
      activeTab === 'best'
        ? allRecs.filter((r) => r.fit !== 'heavy')
        : allRecs.filter((r) => r.entry.kind === activeTab);
    return filtered.slice(0, 6);
  }, [allRecs, activeTab, hw]);

  const recommendedFilter = useMemo(
    () => (hw ? getRecommendedCatalogFilter(hw) : null),
    [hw]
  );

  const handleCopyCmd = async (code: string, cmd: string) => {
    await copyText(cmd);
    setCopiedCode(code);
    window.setTimeout(() => setCopiedCode((prev) => (prev === code ? null : prev)), 1500);
  };

  return (
    <section
      id="scanner"
      className="max-w-[1260px] mx-auto px-4 sm:px-7 pt-8 sm:pt-10 pb-6 scroll-mt-[72px]"
      aria-label="PC Spec Detector and Model Speed Matcher"
    >
      <div className="bg-[#FFFFFF] border-2 border-[#101214] rounded-[16px] shadow-[7px_7px_0_#15803D] overflow-hidden">
        {/* Top Emerald Accent Strip */}
        <div className="bg-[#101214] text-[#FFFFFF] px-5 sm:px-7 py-3 flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#16A34A]">
          <div className="inline-flex items-center gap-2.5 font-mono-tech text-[11.5px] font-bold uppercase tracking-[0.1em]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E] inline-block animate-pulse" />
            <span className="text-[#4ADE80]">LOCAL HARDWARE SCANNER</span>
            <span className="text-[#687078] hidden sm:inline">·</span>
            <span className="text-[#D2D7D0] hidden sm:inline">
              100% IN-BROWSER · ZERO DOWNLOADS · REAL TOK/S ESTIMATE
            </span>
          </div>
          <span className="font-mono-tech text-[11px] font-bold text-[#86EFAC]">
            WEBGL + WEBGPU DETECT
          </span>
        </div>

        <div className="p-5 sm:p-7">
          {/* Header Row + Primary Green Scan CTA */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-dashed border-[#C5CBC3]">
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-[6px] bg-[#DCFCE7] border border-[#16A34A] mb-2.5">
                <Gauge size={13} weight="bold" className="text-[#15803D]" aria-hidden="true" />
                <span className="font-mono-tech text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#14532D]">
                  WHICH MODEL FITS MY PC?
                </span>
              </div>
              <h2 className="font-display text-[26px] sm:text-[32px] font-black tracking-[-0.03em] leading-[1.06] text-[#101214] m-0">
                Scan your PC specs &amp; predict exact model speed
              </h2>
              <p className="text-[14.5px] font-medium text-[#4B525A] max-w-[66ch] mt-2 mb-0">
                Detect your GPU, VRAM, and CPU cores locally in 1 click to see which of our 39
                uncensored models run fastest on your machine — with realistic{' '}
                <span className="font-mono-tech font-bold text-[#15803D]">tok/s</span> estimates.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleScan}
                disabled={scanning}
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-[11px] bg-[#16A34A] hover:bg-[#15803D] active:translate-y-[1px] text-[#FFFFFF] border-2 border-[#101214] shadow-[4px_4px_0_#101214] font-display text-[15px] font-black tracking-[-0.01em] cursor-pointer transition-all disabled:opacity-70"
              >
                <Cpu size={19} weight="bold" aria-hidden="true" />
                <span>
                  {scanning ? 'Scanning GPU & VRAM...' : hw ? 'Re-Scan My PC' : 'Scan My PC Specs'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowManual((v) => !v);
                  if (!hw) applyPreset('rtx4060');
                }}
                className={`inline-flex items-center gap-2 px-4 py-3.5 rounded-[11px] border-2 font-mono-tech text-[12px] font-bold cursor-pointer transition-colors ${
                  showManual
                    ? 'bg-[#DCFCE7] text-[#14532D] border-[#15803D] shadow-[3px_3px_0_#15803D]'
                    : 'bg-[#F3F4F1] text-[#101214] border-[#101214] hover:bg-[#DCFCE7]'
                }`}
              >
                <SlidersHorizontal size={15} weight="bold" aria-hidden="true" />
                <span>Pick GPU Manually</span>
              </button>
            </div>
          </div>

          {/* Manual Preset / VRAM Override Bar (Green Pills) */}
          {showManual && (
            <div className="mt-5 p-4 rounded-[12px] bg-[#F0FDF4] border-2 border-[#16A34A] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.09em] text-[#14532D]">
                  QUICK GPU PRESETS (OR TEST ANOTHER PC)
                </span>
                <span className="font-mono-tech text-[11px] font-semibold text-[#15803D]">
                  Tap any GPU or VRAM tier to recalculate live speeds
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {HARDWARE_PRESETS.map((preset) => {
                  const selected = hw?.gpuName === preset.label;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyPreset(preset.id)}
                      className={`px-3 py-1.5 rounded-[8px] border-2 font-mono-tech text-[11.5px] font-bold cursor-pointer transition-all ${
                        selected
                          ? 'bg-[#16A34A] text-[#FFFFFF] border-[#101214] shadow-[2px_2px_0_#101214]'
                          : 'bg-[#FFFFFF] text-[#14532D] border-[#16A34A]/50 hover:border-[#101214] hover:bg-[#DCFCE7]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-dashed border-[#86EFAC]">
                <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.08em] text-[#14532D] mr-1">
                  EXACT VRAM:
                </span>
                {VRAM_QUICK_STEPS.map((gb) => (
                  <button
                    key={gb}
                    type="button"
                    onClick={() => setCustomVram(gb)}
                    className={`px-2.5 py-1 rounded-[6px] border font-mono-tech text-[11.5px] font-bold cursor-pointer transition-colors ${
                      hw?.vramGb === gb
                        ? 'bg-[#101214] text-[#4ADE80] border-[#101214]'
                        : 'bg-[#FFFFFF] text-[#101214] border-[#16A34A]/50 hover:bg-[#DCFCE7]'
                    }`}
                  >
                    {gb} GB
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Pre-scan friendly preview strip when not yet scanned */}
          {!hw && !scanning && (
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 rounded-[11px] bg-[#F0FDF4] border border-[#86EFAC]">
                <div className="font-mono-tech text-[11px] font-bold uppercase text-[#15803D]">
                  01 · AUTO-DETECT
                </div>
                <div className="font-display text-[15px] font-black text-[#101214] mt-1">
                  Reads GPU, VRAM &amp; CPU cores
                </div>
                <p className="text-[12.5px] text-[#3E454D] m-0 mt-1">
                  Works locally via WebGL &amp; WebGPU. Zero tracking, zero telemetry.
                </p>
              </div>
              <div className="p-4 rounded-[11px] bg-[#F0FDF4] border border-[#86EFAC]">
                <div className="font-mono-tech text-[11px] font-bold uppercase text-[#15803D]">
                  02 · SPEED MATH
                </div>
                <div className="font-display text-[15px] font-black text-[#101214] mt-1">
                  Predicts real tok/s &amp; fit rating
                </div>
                <p className="text-[12.5px] text-[#3E454D] m-0 mt-1">
                  Calculates memory-bandwidth speed across chat, coding, image &amp; voice models.
                </p>
              </div>
              <div className="p-4 rounded-[11px] bg-[#F0FDF4] border border-[#86EFAC]">
                <div className="font-mono-tech text-[11px] font-bold uppercase text-[#15803D]">
                  03 · 1-CLICK FILTER
                </div>
                <div className="font-display text-[15px] font-black text-[#101214] mt-1">
                  Copy command &amp; run in 3 mins
                </div>
                <p className="text-[12.5px] text-[#3E454D] m-0 mt-1">
                  Highlights your top picks and filters the full 54-item catalog to your hardware.
                </p>
              </div>
            </div>
          )}

          {/* Live Detected Hardware Results + Green Category Tabs */}
          {hw && (
            <div className="mt-6 space-y-6">
              {/* Detected Hardware Telemetry Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-2 border-[#101214] rounded-[12px] overflow-hidden divide-y-2 sm:divide-y-0 sm:divide-x-2 divide-[#101214] bg-[#F0FDF4]">
                <div className="p-4">
                  <div className="flex items-center gap-1.5 font-mono-tech text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#15803D]">
                    <DesktopTower size={13} weight="bold" aria-hidden="true" />
                    <span>DETECTED GPU</span>
                  </div>
                  <div className="font-display text-[17px] font-black text-[#101214] leading-snug mt-1">
                    {hw.gpuName}
                  </div>
                  <div className="font-mono-tech text-[10.5px] font-semibold text-[#4B525A] mt-0.5">
                    {hw.confidence === 'exact'
                      ? 'Exact match'
                      : hw.confidence === 'manual'
                        ? 'Manual selection'
                        : 'Estimated (adjust above)'}
                  </div>
                </div>

                <div className="p-4">
                  <div className="font-mono-tech text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#15803D]">
                    {hw.unifiedMemory ? 'UNIFIED MEMORY' : 'ESTIMATED VRAM'}
                  </div>
                  <div className="font-display text-[24px] font-black text-[#15803D] leading-none mt-1">
                    {hw.vramGb} GB
                  </div>
                  <div className="font-mono-tech text-[10.5px] font-semibold text-[#4B525A] mt-1">
                    ~{hw.bandwidthGbs} GB/s bandwidth
                  </div>
                </div>

                <div className="p-4">
                  <div className="font-mono-tech text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#15803D]">
                    CPU &amp; SYSTEM
                  </div>
                  <div className="font-display text-[20px] font-black text-[#101214] leading-none mt-1">
                    {hw.cpuCores} Threads · {hw.os}
                  </div>
                  <div className="font-mono-tech text-[10.5px] font-semibold text-[#4B525A] mt-1">
                    RAM: {hw.ramCapped ? `${hw.ramGb} GB+` : `${hw.ramGb} GB`} · WebGPU{' '}
                    {hw.webGpuAvailable ? 'ON' : 'OFF'}
                  </div>
                </div>

                <div className="p-4 bg-[#DCFCE7] flex flex-col justify-between gap-2">
                  <div>
                    <div className="font-mono-tech text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#14532D]">
                      COMPATIBLE MODELS
                    </div>
                    <div className="font-display text-[24px] font-black text-[#14532D] leading-none mt-1">
                      {compatibleCount} / 39 fit
                    </div>
                  </div>
                  {recommendedFilter && (
                    <button
                      type="button"
                      onClick={() => onApplyTierFilter(recommendedFilter.filterKey)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-[7px] bg-[#16A34A] hover:bg-[#15803D] text-[#FFFFFF] border border-[#101214] font-mono-tech text-[11px] font-bold cursor-pointer transition-colors"
                    >
                      <span>Filter List ({recommendedFilter.label.split(' ')[0]})</span>
                      <ArrowDown size={12} weight="bold" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              <p className="font-mono-tech text-[11.5px] font-medium text-[#4B525A] m-0">
                {hw.sourceNote}
              </p>

              {/* ATTRACTIVE GREEN CATEGORY TABS */}
              <div
                className="flex flex-wrap items-center gap-2.5"
                role="tablist"
                aria-label="Recommended model categories for your PC"
              >
                {SCANNER_TABS.map((tab) => {
                  const active = activeTab === tab.key;
                  const count = tabCounts[tab.key];
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(tab.key)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] border-2 font-mono-tech text-[12px] font-bold tracking-[0.02em] cursor-pointer transition-all ${
                        active
                          ? 'bg-[#16A34A] text-[#FFFFFF] border-[#101214] shadow-[4px_4px_0_#101214] -translate-y-[1px]'
                          : 'bg-[#ECFDF5] text-[#14532D] border-[#16A34A] shadow-[2px_2px_0_#BBF7D0] hover:bg-[#DCFCE7] hover:border-[#101214]'
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded-[5px] text-[10.5px] leading-none font-bold ${
                          active
                            ? 'bg-[#101214] text-[#4ADE80]'
                            : 'bg-[#16A34A] text-[#FFFFFF]'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Recommended Model Cards with Speed Bars */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {visibleRecs.map((rec) => {
                  const fitChip =
                    rec.fit === 'blazing'
                      ? 'bg-[#16A34A] text-[#FFFFFF] border-[#101214]'
                      : rec.fit === 'smooth'
                        ? 'bg-[#DCFCE7] text-[#14532D] border-[#16A34A]'
                        : rec.fit === 'tight'
                          ? 'bg-[#FEF9C3] text-[#854D0E] border-[#CA8A04]'
                          : 'bg-[#FBE9E6] text-[#B5210C] border-[#D92B12]';

                  const barColor =
                    rec.fit === 'blazing'
                      ? 'bg-[#16A34A]'
                      : rec.fit === 'smooth'
                        ? 'bg-[#22C55E]'
                        : rec.fit === 'tight'
                          ? 'bg-[#EAB308]'
                          : 'bg-[#D92B12]';

                  const isCopied = copiedCode === rec.entry.code;

                  return (
                    <div
                      key={rec.entry.code}
                      className="flex flex-col justify-between p-4 rounded-[13px] bg-[#FFFFFF] border-2 border-[#101214] shadow-[4px_4px_0_#BBF7D0] hover:shadow-[4px_4px_0_#16A34A] transition-shadow"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="font-mono-tech text-[11px] font-bold text-[#5C646D]">
                            #{rec.entry.code} · {rec.entry.sizePrimary}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-[5px] border font-mono-tech text-[10px] font-bold uppercase tracking-[0.06em] ${fitChip}`}
                          >
                            {rec.fit === 'blazing' && <Lightning size={11} weight="fill" />}
                            {rec.fitLabel}
                          </span>
                        </div>

                        <h3 className="font-display text-[17px] font-black tracking-[-0.02em] text-[#101214] leading-snug m-0">
                          {rec.entry.name}
                        </h3>
                        <p className="text-[12.5px] font-medium text-[#4B525A] mt-1 mb-3 leading-snug">
                          {rec.note}
                        </p>

                        {/* Predicted Performance Meter */}
                        <div className="p-2.5 rounded-[9px] bg-[#F0FDF4] border border-[#BBF7D0] mb-3">
                          <div className="flex items-center justify-between font-mono-tech text-[11px] font-bold mb-1.5">
                            <span className="text-[#14532D] inline-flex items-center gap-1">
                              <Sparkle size={12} weight="fill" className="text-[#16A34A]" />
                              EST. PERFORMANCE
                            </span>
                            <span className="text-[#15803D]">{rec.speedLabel}</span>
                          </div>
                          <div className="h-2 rounded-full bg-[#DCFCE7] overflow-hidden border border-[#16A34A]/30">
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                              style={{ width: `${rec.speedPercent}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-2 border-t border-dashed border-[#D2D7D0]">
                        <button
                          type="button"
                          onClick={() => handleCopyCmd(rec.entry.code, rec.entry.command)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-[7px] bg-[#101214] hover:bg-[#16A34A] text-[#FFFFFF] font-mono-tech text-[11px] font-bold cursor-pointer transition-colors"
                        >
                          {isCopied ? (
                            <>
                              <Check size={13} weight="bold" className="text-[#4ADE80]" />
                              <span>Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy size={13} weight="bold" />
                              <span>Copy Cmd</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => onJumpToEntry(rec.entry.code)}
                          className="px-3 py-1.5 rounded-[7px] bg-[#ECFDF5] hover:bg-[#DCFCE7] text-[#14532D] border border-[#16A34A] font-mono-tech text-[11px] font-bold cursor-pointer transition-colors"
                        >
                          Guide ↓
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

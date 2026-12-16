import { CATALOG_ENTRIES, type CatalogEntry, type FilterKey } from '../data/catalog';

export type GpuVendor = 'nvidia' | 'amd' | 'apple' | 'intel' | 'cpu' | 'unknown';
export type FitLevel = 'blazing' | 'smooth' | 'tight' | 'heavy';

export interface GpuProfile {
  label: string;
  vendor: GpuVendor;
  vramGb: number;
  bandwidthGbs: number;
  unified?: boolean;
  match: RegExp;
}

export interface DetectedHardware {
  gpuRaw: string;
  gpuName: string;
  vendor: GpuVendor;
  vramGb: number;
  bandwidthGbs: number;
  unifiedMemory: boolean;
  cpuCores: number;
  ramGb: number;
  ramCapped: boolean;
  os: 'Windows' | 'macOS' | 'Linux' | 'Android' | 'iOS' | 'Unknown';
  webGpuAvailable: boolean;
  confidence: 'exact' | 'estimated' | 'manual';
  sourceNote: string;
}

export interface ModelRecommendation {
  entry: CatalogEntry;
  fit: FitLevel;
  fitLabel: string;
  speedLabel: string;
  speedPercent: number; // 0..100 for visual bar
  modelSizeGb: number;
  note: string;
  score: number;
}

// Comprehensive desktop, laptop, Apple Silicon & workstation GPU specs
const GPU_DB: GpuProfile[] = [
  // NVIDIA RTX 50-series
  { label: 'NVIDIA GeForce RTX 5090', vendor: 'nvidia', vramGb: 32, bandwidthGbs: 1792, match: /rtx\s*5090/i },
  { label: 'NVIDIA GeForce RTX 5080', vendor: 'nvidia', vramGb: 16, bandwidthGbs: 960, match: /rtx\s*5080/i },
  { label: 'NVIDIA GeForce RTX 5070 Ti', vendor: 'nvidia', vramGb: 16, bandwidthGbs: 896, match: /rtx\s*5070\s*ti/i },
  { label: 'NVIDIA GeForce RTX 5070', vendor: 'nvidia', vramGb: 12, bandwidthGbs: 672, match: /rtx\s*5070/i },
  { label: 'NVIDIA GeForce RTX 5060 Ti', vendor: 'nvidia', vramGb: 16, bandwidthGbs: 448, match: /rtx\s*5060\s*ti/i },
  { label: 'NVIDIA GeForce RTX 5060', vendor: 'nvidia', vramGb: 8, bandwidthGbs: 448, match: /rtx\s*5060/i },

  // NVIDIA RTX 40-series (laptop first so laptop strings don't match desktop)
  { label: 'NVIDIA GeForce RTX 4090 Laptop', vendor: 'nvidia', vramGb: 16, bandwidthGbs: 576, match: /rtx\s*4090.*laptop/i },
  { label: 'NVIDIA GeForce RTX 4090', vendor: 'nvidia', vramGb: 24, bandwidthGbs: 1008, match: /rtx\s*4090/i },
  { label: 'NVIDIA GeForce RTX 4080 Laptop', vendor: 'nvidia', vramGb: 12, bandwidthGbs: 432, match: /rtx\s*4080.*laptop/i },
  { label: 'NVIDIA GeForce RTX 4080 Super', vendor: 'nvidia', vramGb: 16, bandwidthGbs: 736, match: /rtx\s*4080\s*super/i },
  { label: 'NVIDIA GeForce RTX 4080', vendor: 'nvidia', vramGb: 16, bandwidthGbs: 717, match: /rtx\s*4080/i },
  { label: 'NVIDIA GeForce RTX 4070 Ti Super', vendor: 'nvidia', vramGb: 16, bandwidthGbs: 672, match: /rtx\s*4070\s*ti\s*super/i },
  { label: 'NVIDIA GeForce RTX 4070 Ti', vendor: 'nvidia', vramGb: 12, bandwidthGbs: 504, match: /rtx\s*4070\s*ti/i },
  { label: 'NVIDIA GeForce RTX 4070 Laptop', vendor: 'nvidia', vramGb: 8, bandwidthGbs: 256, match: /rtx\s*4070.*laptop/i },
  { label: 'NVIDIA GeForce RTX 4070 Super', vendor: 'nvidia', vramGb: 12, bandwidthGbs: 504, match: /rtx\s*4070\s*super/i },
  { label: 'NVIDIA GeForce RTX 4070', vendor: 'nvidia', vramGb: 12, bandwidthGbs: 504, match: /rtx\s*4070/i },
  { label: 'NVIDIA GeForce RTX 4060 Ti', vendor: 'nvidia', vramGb: 8, bandwidthGbs: 288, match: /rtx\s*4060\s*ti/i },
  { label: 'NVIDIA GeForce RTX 4060', vendor: 'nvidia', vramGb: 8, bandwidthGbs: 272, match: /rtx\s*4060/i },
  { label: 'NVIDIA GeForce RTX 4050', vendor: 'nvidia', vramGb: 6, bandwidthGbs: 192, match: /rtx\s*4050/i },

  // NVIDIA RTX 30-series
  { label: 'NVIDIA GeForce RTX 3090 Ti', vendor: 'nvidia', vramGb: 24, bandwidthGbs: 1008, match: /rtx\s*3090\s*ti/i },
  { label: 'NVIDIA GeForce RTX 3090', vendor: 'nvidia', vramGb: 24, bandwidthGbs: 936, match: /rtx\s*3090/i },
  { label: 'NVIDIA GeForce RTX 3080 Ti', vendor: 'nvidia', vramGb: 12, bandwidthGbs: 912, match: /rtx\s*3080\s*ti/i },
  { label: 'NVIDIA GeForce RTX 3080 Laptop', vendor: 'nvidia', vramGb: 8, bandwidthGbs: 448, match: /rtx\s*3080.*laptop/i },
  { label: 'NVIDIA GeForce RTX 3080', vendor: 'nvidia', vramGb: 10, bandwidthGbs: 760, match: /rtx\s*3080/i },
  { label: 'NVIDIA GeForce RTX 3070 Ti', vendor: 'nvidia', vramGb: 8, bandwidthGbs: 608, match: /rtx\s*3070\s*ti/i },
  { label: 'NVIDIA GeForce RTX 3070', vendor: 'nvidia', vramGb: 8, bandwidthGbs: 448, match: /rtx\s*3070/i },
  { label: 'NVIDIA GeForce RTX 3060 Ti', vendor: 'nvidia', vramGb: 8, bandwidthGbs: 448, match: /rtx\s*3060\s*ti/i },
  { label: 'NVIDIA GeForce RTX 3060 Laptop', vendor: 'nvidia', vramGb: 6, bandwidthGbs: 336, match: /rtx\s*3060.*laptop/i },
  { label: 'NVIDIA GeForce RTX 3060', vendor: 'nvidia', vramGb: 12, bandwidthGbs: 360, match: /rtx\s*3060/i },
  { label: 'NVIDIA GeForce RTX 3050', vendor: 'nvidia', vramGb: 8, bandwidthGbs: 224, match: /rtx\s*3050/i },

  // NVIDIA RTX 20 / GTX / Workstation
  { label: 'NVIDIA GeForce RTX 2080 Ti', vendor: 'nvidia', vramGb: 11, bandwidthGbs: 616, match: /rtx\s*2080\s*ti/i },
  { label: 'NVIDIA GeForce RTX 2080', vendor: 'nvidia', vramGb: 8, bandwidthGbs: 448, match: /rtx\s*2080/i },
  { label: 'NVIDIA GeForce RTX 2070', vendor: 'nvidia', vramGb: 8, bandwidthGbs: 448, match: /rtx\s*2070/i },
  { label: 'NVIDIA GeForce RTX 2060 Super', vendor: 'nvidia', vramGb: 8, bandwidthGbs: 448, match: /rtx\s*2060\s*super/i },
  { label: 'NVIDIA GeForce RTX 2060', vendor: 'nvidia', vramGb: 6, bandwidthGbs: 336, match: /rtx\s*2060/i },
  { label: 'NVIDIA GeForce GTX 1660', vendor: 'nvidia', vramGb: 6, bandwidthGbs: 288, match: /gtx\s*1660/i },
  { label: 'NVIDIA GeForce GTX 1650', vendor: 'nvidia', vramGb: 4, bandwidthGbs: 192, match: /gtx\s*1650/i },
  { label: 'NVIDIA GeForce GTX 1080 Ti', vendor: 'nvidia', vramGb: 11, bandwidthGbs: 484, match: /gtx\s*1080\s*ti/i },
  { label: 'NVIDIA GeForce GTX 1080', vendor: 'nvidia', vramGb: 8, bandwidthGbs: 320, match: /gtx\s*1080/i },
  { label: 'NVIDIA GeForce GTX 1070', vendor: 'nvidia', vramGb: 8, bandwidthGbs: 256, match: /gtx\s*1070/i },
  { label: 'NVIDIA GeForce GTX 1060', vendor: 'nvidia', vramGb: 6, bandwidthGbs: 192, match: /gtx\s*1060/i },
  { label: 'NVIDIA RTX 6000 Ada / A6000', vendor: 'nvidia', vramGb: 48, bandwidthGbs: 960, match: /(rtx\s*6000|a6000|l40)/i },
  { label: 'NVIDIA A100 / H100', vendor: 'nvidia', vramGb: 80, bandwidthGbs: 2000, match: /(a100|h100|h200)/i },
  { label: 'NVIDIA RTX A5000 / A4000', vendor: 'nvidia', vramGb: 16, bandwidthGbs: 512, match: /rtx\s*a[45]000/i },

  // AMD Radeon RX 9000 / 7000 / 6000
  { label: 'AMD Radeon RX 9070 XT', vendor: 'amd', vramGb: 16, bandwidthGbs: 640, match: /rx\s*9070\s*xt/i },
  { label: 'AMD Radeon RX 9070', vendor: 'amd', vramGb: 16, bandwidthGbs: 640, match: /rx\s*9070/i },
  { label: 'AMD Radeon RX 7900 XTX', vendor: 'amd', vramGb: 24, bandwidthGbs: 960, match: /7900\s*xtx/i },
  { label: 'AMD Radeon RX 7900 XT', vendor: 'amd', vramGb: 20, bandwidthGbs: 800, match: /7900\s*xt/i },
  { label: 'AMD Radeon RX 7900 GRE', vendor: 'amd', vramGb: 16, bandwidthGbs: 576, match: /7900\s*gre/i },
  { label: 'AMD Radeon RX 7800 XT', vendor: 'amd', vramGb: 16, bandwidthGbs: 624, match: /7800\s*xt/i },
  { label: 'AMD Radeon RX 7700 XT', vendor: 'amd', vramGb: 12, bandwidthGbs: 432, match: /7700\s*xt/i },
  { label: 'AMD Radeon RX 7600 XT', vendor: 'amd', vramGb: 16, bandwidthGbs: 288, match: /7600\s*xt/i },
  { label: 'AMD Radeon RX 7600', vendor: 'amd', vramGb: 8, bandwidthGbs: 288, match: /rx\s*7600/i },
  { label: 'AMD Radeon RX 6950 / 6900 / 6800 XT', vendor: 'amd', vramGb: 16, bandwidthGbs: 512, match: /rx\s*6[89][05]0/i },
  { label: 'AMD Radeon RX 6700 XT', vendor: 'amd', vramGb: 12, bandwidthGbs: 384, match: /rx\s*67[05]0/i },
  { label: 'AMD Radeon RX 6600 / 6650 XT', vendor: 'amd', vramGb: 8, bandwidthGbs: 256, match: /rx\s*66[05]0/i },

  // Apple Silicon (Unified Memory)
  { label: 'Apple M4 Max', vendor: 'apple', vramGb: 36, bandwidthGbs: 546, unified: true, match: /apple\s*m4\s*max/i },
  { label: 'Apple M4 Pro', vendor: 'apple', vramGb: 24, bandwidthGbs: 273, unified: true, match: /apple\s*m4\s*pro/i },
  { label: 'Apple M4', vendor: 'apple', vramGb: 16, bandwidthGbs: 120, unified: true, match: /apple\s*m4/i },
  { label: 'Apple M3 Max', vendor: 'apple', vramGb: 36, bandwidthGbs: 400, unified: true, match: /apple\s*m3\s*max/i },
  { label: 'Apple M3 Pro', vendor: 'apple', vramGb: 18, bandwidthGbs: 150, unified: true, match: /apple\s*m3\s*pro/i },
  { label: 'Apple M3', vendor: 'apple', vramGb: 16, bandwidthGbs: 100, unified: true, match: /apple\s*m3/i },
  { label: 'Apple M2 Ultra', vendor: 'apple', vramGb: 64, bandwidthGbs: 800, unified: true, match: /apple\s*m2\s*ultra/i },
  { label: 'Apple M2 Max', vendor: 'apple', vramGb: 32, bandwidthGbs: 400, unified: true, match: /apple\s*m2\s*max/i },
  { label: 'Apple M2 Pro', vendor: 'apple', vramGb: 16, bandwidthGbs: 200, unified: true, match: /apple\s*m2\s*pro/i },
  { label: 'Apple M2', vendor: 'apple', vramGb: 16, bandwidthGbs: 100, unified: true, match: /apple\s*m2/i },
  { label: 'Apple M1 Max', vendor: 'apple', vramGb: 32, bandwidthGbs: 400, unified: true, match: /apple\s*m1\s*max/i },
  { label: 'Apple M1 Pro', vendor: 'apple', vramGb: 16, bandwidthGbs: 200, unified: true, match: /apple\s*m1\s*pro/i },
  { label: 'Apple M1', vendor: 'apple', vramGb: 8, bandwidthGbs: 68, unified: true, match: /apple\s*m1/i },
  { label: 'Apple Silicon GPU (Unified)', vendor: 'apple', vramGb: 16, bandwidthGbs: 120, unified: true, match: /apple\s*gpu/i },

  // Intel Arc
  { label: 'Intel Arc B580', vendor: 'intel', vramGb: 12, bandwidthGbs: 456, match: /arc\s*b580/i },
  { label: 'Intel Arc B570', vendor: 'intel', vramGb: 10, bandwidthGbs: 380, match: /arc\s*b570/i },
  { label: 'Intel Arc A770', vendor: 'intel', vramGb: 16, bandwidthGbs: 560, match: /arc\s*a770/i },
  { label: 'Intel Arc A750', vendor: 'intel', vramGb: 8, bandwidthGbs: 512, match: /arc\s*a750/i },
  { label: 'Intel Arc Graphics (iGPU)', vendor: 'intel', vramGb: 4, bandwidthGbs: 80, unified: true, match: /intel.*arc/i },

  // Integrated / Low-VRAM fallback
  { label: 'Intel Iris Xe / UHD (iGPU)', vendor: 'intel', vramGb: 4, bandwidthGbs: 55, unified: true, match: /intel.*(iris|uhd|hd\s*graphics)/i },
  { label: 'AMD Radeon Integrated (iGPU)', vendor: 'amd', vramGb: 4, bandwidthGbs: 64, unified: true, match: /amd\s*radeon.*(graphics|vega|780m|680m|890m)/i },
];

export interface HardwarePreset {
  id: string;
  label: string;
  vendor: GpuVendor;
  vramGb: number;
  bandwidthGbs: number;
  unifiedMemory?: boolean;
  ramGb: number;
}

export const HARDWARE_PRESETS: HardwarePreset[] = [
  { id: 'rtx5090', label: 'RTX 5090 (32 GB)', vendor: 'nvidia', vramGb: 32, bandwidthGbs: 1792, ramGb: 64 },
  { id: 'rtx4090', label: 'RTX 4090 / 3090 (24 GB)', vendor: 'nvidia', vramGb: 24, bandwidthGbs: 1008, ramGb: 32 },
  { id: 'rtx4080', label: 'RTX 4080 / 5070 Ti (16 GB)', vendor: 'nvidia', vramGb: 16, bandwidthGbs: 736, ramGb: 32 },
  { id: 'rtx4070', label: 'RTX 4070 / 3060 (12 GB)', vendor: 'nvidia', vramGb: 12, bandwidthGbs: 450, ramGb: 16 },
  { id: 'rtx4060', label: 'RTX 4060 / 3070 (8 GB)', vendor: 'nvidia', vramGb: 8, bandwidthGbs: 320, ramGb: 16 },
  { id: 'mac-32', label: 'Apple M2/M3/M4 Max (32 GB+)', vendor: 'apple', vramGb: 32, bandwidthGbs: 400, unifiedMemory: true, ramGb: 36 },
  { id: 'mac-16', label: 'Apple M1/M2/M3/M4 (16 GB)', vendor: 'apple', vramGb: 16, bandwidthGbs: 120, unifiedMemory: true, ramGb: 16 },
  { id: 'igpu', label: 'Laptop / No Dedicated GPU (CPU)', vendor: 'cpu', vramGb: 4, bandwidthGbs: 50, unifiedMemory: true, ramGb: 16 },
];

function detectOs(): DetectedHardware['os'] {
  const ua = navigator.userAgent || '';
  const plat = (navigator.platform || '').toLowerCase();
  if (/iphone|ipad|ipod/i.test(ua)) return 'iOS';
  if (/android/i.test(ua)) return 'Android';
  if (plat.includes('mac') || /macintosh|mac os/i.test(ua)) return 'macOS';
  if (plat.includes('win') || /windows/i.test(ua)) return 'Windows';
  if (plat.includes('linux') || /linux/i.test(ua)) return 'Linux';
  return 'Unknown';
}

function cleanGpuString(raw: string): string {
  // Chrome ANGLE string looks like: "ANGLE (NVIDIA, NVIDIA GeForce RTX 4070 Direct3D11 vs_5_0 ps_5_0, D3D11)"
  const angleMatch = raw.match(/ANGLE\s*\([^,]+,\s*([^,(]+)/i);
  let cleaned = angleMatch ? angleMatch[1] : raw;
  cleaned = cleaned
    .replace(/Direct3D\d+.*$/i, '')
    .replace(/OpenGL.*$/i, '')
    .replace(/Vulkan.*$/i, '')
    .replace(/vs_\d+_\d+.*$/i, '')
    .replace(/\s+/g, ' ')
    .trim();
  return cleaned || raw;
}

const SPOOFED_GPU_REGEX = /^(brave|webkit\s*webgl|mozilla|generic|unknown|masked|mesa|angle\s*\(\s*brave)$/i;

function isSpoofedGpuString(raw: string): boolean {
  const s = cleanGpuString(raw).trim();
  if (!s || s.length < 4) return true;
  if (SPOOFED_GPU_REGEX.test(s)) return true;
  if (/^brave\b/i.test(s)) return true;
  return false;
}

async function probeWebGpu(): Promise<{ available: boolean; infoStr: string; maxBufferGb: number }> {
  try {
    type GpuAdapterLike = {
      info?: { vendor?: string; architecture?: string; description?: string; device?: string };
      requestAdapterInfo?: () => Promise<{ vendor?: string; architecture?: string; description?: string; device?: string }>;
      limits?: { maxBufferSize?: number };
    };
    const navGpu = (navigator as unknown as {
      gpu?: { requestAdapter: (opts?: { powerPreference?: string }) => Promise<GpuAdapterLike | null> };
    }).gpu;
    if (!navGpu?.requestAdapter) return { available: false, infoStr: '', maxBufferGb: 0 };
    const adapter =
      (await navGpu.requestAdapter({ powerPreference: 'high-performance' })) ||
      (await navGpu.requestAdapter());
    if (!adapter) return { available: false, infoStr: '', maxBufferGb: 0 };
    const info = adapter.info || (adapter.requestAdapterInfo ? await adapter.requestAdapterInfo() : undefined);
    const parts = [info?.description, info?.vendor, info?.architecture, info?.device].filter(
      (v): v is string => Boolean(v && !isSpoofedGpuString(v))
    );
    const maxBufferGb = adapter.limits?.maxBufferSize
      ? Math.round((adapter.limits.maxBufferSize / (1024 ** 3)) * 10) / 10
      : 0;
    return { available: true, infoStr: parts.join(' ').trim(), maxBufferGb };
  } catch {
    return { available: false, infoStr: '', maxBufferGb: 0 };
  }
}

function probeWebGlRenderer(): string {
  try {
    const canvas = document.createElement('canvas');
    const gl =
      (canvas.getContext('webgl2') as WebGLRenderingContext | null) ||
      (canvas.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) return '';
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (ext) {
      const renderer = gl.getParameter(ext.UNMASKED_RENDERER_WEBGL);
      if (typeof renderer === 'string' && renderer.trim()) return renderer.trim();
    }
    const fallback = gl.getParameter(gl.RENDERER);
    return typeof fallback === 'string' ? fallback.trim() : '';
  } catch {
    return '';
  }
}

export async function detectPcHardware(): Promise<DetectedHardware> {
  const os = detectOs();
  const cpuCores = navigator.hardwareConcurrency || 8;
  const rawMem = (navigator as unknown as { deviceMemory?: number }).deviceMemory;
  const ramCapped = typeof rawMem === 'number' && rawMem >= 8;
  const ramGb = typeof rawMem === 'number' ? Math.max(4, rawMem) : os === 'macOS' ? 16 : 16;

  const [webglRaw, webgpu] = await Promise.all([
    Promise.resolve(probeWebGlRenderer()),
    probeWebGpu(),
  ]);

  const webglSpoofed = isSpoofedGpuString(webglRaw);
  const isBraveShields =
    /^brave$/i.test(cleanGpuString(webglRaw)) ||
    Boolean((navigator as unknown as { brave?: unknown }).brave && webglSpoofed);

  const realWebGl = webglSpoofed ? '' : webglRaw;
  const combinedRaw = [realWebGl, webgpu.infoStr].filter(Boolean).join(' | ');
  const gpuCleaned = cleanGpuString(realWebGl || webgpu.infoStr || '');

  // Match against GPU_DB
  const matched = combinedRaw ? GPU_DB.find((g) => g.match.test(combinedRaw)) : undefined;
  if (matched) {
    const isGenericApple = matched.label === 'Apple Silicon GPU (Unified)';
    return {
      gpuRaw: combinedRaw || gpuCleaned,
      gpuName: isGenericApple ? `Apple Silicon (${os})` : matched.label,
      vendor: matched.vendor,
      vramGb: matched.vramGb,
      bandwidthGbs: matched.bandwidthGbs,
      unifiedMemory: Boolean(matched.unified),
      cpuCores,
      ramGb: matched.unified ? Math.max(ramGb, matched.vramGb) : ramGb,
      ramCapped,
      os,
      webGpuAvailable: webgpu.available,
      confidence: isGenericApple ? 'estimated' : 'exact',
      sourceNote: isGenericApple
        ? 'Safari/Chrome masks exact Apple M-chip tier — adjust Unified RAM above if you have 24–64 GB.'
        : 'Auto-detected locally via WebGL/WebGPU (nothing leaves your browser).',
    };
  }

  // Fallback heuristics by vendor substring (or privacy-shielded browser like Brave Shields / Firefox resistFingerprinting)
  let vendor: GpuVendor = 'unknown';
  let vramGb = webgpu.maxBufferGb >= 2 ? 8 : 8;
  let bandwidthGbs = 280;
  let unifiedMemory = false;

  if (/nvidia|geforce|quadro/i.test(combinedRaw)) {
    vendor = 'nvidia';
    vramGb = 8;
    bandwidthGbs = 320;
  } else if (/amd|radeon/i.test(combinedRaw)) {
    vendor = 'amd';
    vramGb = 8;
    bandwidthGbs = 256;
  } else if (/apple/i.test(combinedRaw) || os === 'macOS') {
    vendor = 'apple';
    vramGb = 16;
    bandwidthGbs = 120;
    unifiedMemory = true;
  } else if (/intel/i.test(combinedRaw)) {
    vendor = 'intel';
    vramGb = 4;
    bandwidthGbs = 55;
    unifiedMemory = true;
  } else {
    vendor = isBraveShields ? 'unknown' : 'cpu';
    vramGb = isBraveShields ? 8 : 4;
    bandwidthGbs = isBraveShields ? 320 : 45;
    unifiedMemory = !isBraveShields;
  }

  const maskedLabel = isBraveShields
    ? 'Hidden by Brave Shields'
    : !gpuCleaned
      ? 'Hidden by Browser Privacy'
      : gpuCleaned;

  const maskedNote = isBraveShields
    ? 'Brave Shields blocks GPU fingerprinting (spoofs GPU as "Brave" & RAM as 4 GB). Pick your real GPU above in 1 click — or pause Shields for this site and click Re-Scan.'
    : 'Your browser privacy settings hide your exact GPU name — pick your GPU or VRAM size above for exact tok/s.';

  return {
    gpuRaw: combinedRaw || webglRaw || 'Masked by browser privacy settings',
    gpuName: maskedLabel,
    vendor,
    vramGb,
    bandwidthGbs,
    unifiedMemory,
    cpuCores,
    ramGb,
    ramCapped,
    os,
    webGpuAvailable: webgpu.available,
    confidence: 'estimated',
    sourceNote: maskedNote,
  };
}

export function parseModelSizeGb(entry: CatalogEntry): number {
  const src = `${entry.sizePrimary} ${entry.sizeDetail}`;
  const gbMatch = src.match(/(\d+(?:\.\d+)?)\s*GB/i);
  if (gbMatch) return parseFloat(gbMatch[1]);
  const mbMatch = src.match(/(\d+(?:\.\d+)?)\s*MB/i);
  if (mbMatch) return Math.max(0.2, parseFloat(mbMatch[1]) / 1024);
  return entry.tier > 0 ? Math.max(2, entry.tier * 0.65) : 4;
}

export function estimateModelPerformance(
  entry: CatalogEntry,
  hw: DetectedHardware
): ModelRecommendation {
  const sizeGb = parseModelSizeGb(entry);
  // Usable VRAM for weights (keep ~12% headroom for KV cache / OS display)
  const usableVram = hw.unifiedMemory ? hw.vramGb * 0.78 : hw.vramGb * 0.88;
  const totalSysRam = Math.max(hw.ramGb, hw.vramGb);

  // Voice models (ultra-lightweight)
  if (entry.kind === 'voice') {
    const fitsGpu = sizeGb <= usableVram && hw.vendor !== 'cpu';
    return {
      entry,
      fit: 'blazing',
      fitLabel: fitsGpu ? 'REAL-TIME GPU' : 'FAST ON CPU',
      speedLabel: fitsGpu ? '0.15x–0.3x real-time' : '0.6x–1.0x real-time',
      speedPercent: fitsGpu ? 95 : 78,
      modelSizeGb: sizeGb,
      note: fitsGpu
        ? 'Generates 10 sec of speech in ~2 seconds locally.'
        : 'Small enough to run fast even without a dedicated GPU.',
      score: 92,
    };
  }

  // Image & Video models
  if (entry.kind === 'media') {
    const isVideo = /video|wan2|ltx/i.test(`${entry.name} ${entry.summary}`);
    if (sizeGb <= usableVram && hw.vendor !== 'cpu') {
      const perfFactor = Math.max(0.3, hw.bandwidthGbs / 500);
      const secs = isVideo
        ? Math.max(12, Math.round(55 / perfFactor))
        : Math.max(3, Math.round(11 / perfFactor));
      const blazing = isVideo ? secs <= 45 : secs <= 10;
      return {
        entry,
        fit: blazing ? 'blazing' : 'smooth',
        fitLabel: blazing ? 'BLAZING' : 'SMOOTH',
        speedLabel: isVideo ? `~${secs}s / 5s clip` : `~${secs}s / image`,
        speedPercent: blazing ? 90 : 72,
        modelSizeGb: sizeGb,
        note: `Fits inside your ${hw.vramGb} GB VRAM cleanly (ComfyUI / Forge).`,
        score: blazing ? 93 : 80,
      };
    }
    if (sizeGb <= hw.vramGb * 1.45 && hw.vramGb >= 8) {
      return {
        entry,
        fit: 'tight',
        fitLabel: 'TIGHT / GGUF',
        speedLabel: isVideo ? '~2–4 min / clip' : '~20–35s / image',
        speedPercent: 48,
        modelSizeGb: sizeGb,
        note: `Use Q4/FP8 quant + --lowvram offload on ${hw.vramGb} GB.`,
        score: 58,
      };
    }
    return {
      entry,
      fit: 'heavy',
      fitLabel: 'NEEDS MORE VRAM',
      speedLabel: `Needs ${entry.tierLabel} VRAM`,
      speedPercent: 18,
      modelSizeGb: sizeGb,
      note: `Requires ${entry.needs} — too heavy for ${hw.vramGb} GB.`,
      score: 12,
    };
  }

  // Frontier MoE > 100 GB (e.g. DeepSeek-V4.1-Flash 223 GB)
  if (sizeGb >= 100) {
    if (totalSysRam >= 256) {
      return {
        entry,
        fit: 'smooth',
        fitLabel: 'WORKSTATION FIT',
        speedLabel: '~8–18 tok/s',
        speedPercent: 62,
        modelSizeGb: sizeGb,
        note: 'Fits workstation unified memory / CPU+GPU MoE offload.',
        score: 75,
      };
    }
    return {
      entry,
      fit: 'heavy',
      fitLabel: 'WORKSTATION ONLY',
      speedLabel: 'Needs 256 GB RAM',
      speedPercent: 10,
      modelSizeGb: sizeGb,
      note: 'Frontier 223 GB MoE — pick a 4B–32B model for desktop PCs.',
      score: 5,
    };
  }

  // Standard LLMs (memory-bandwidth bound: tok/s ≈ (BW / SizeGB) * efficiency)
  const eff = hw.vendor === 'nvidia' ? 0.74 : hw.vendor === 'apple' ? 0.72 : hw.vendor === 'amd' ? 0.66 : 0.55;

  if (sizeGb <= usableVram && hw.vendor !== 'cpu') {
    const rawTps = (hw.bandwidthGbs / Math.max(1.8, sizeGb)) * eff;
    const tps = Math.min(160, Math.max(8, Math.round(rawTps)));
    const low = Math.max(6, Math.round(tps * 0.85));
    const high = Math.round(tps * 1.12);
    const blazing = tps >= 32;
    // Reward models that actually utilize the user's GPU well (sweet spot 35%-88% of VRAM)
    const utilizationBonus = sizeGb / Math.max(4, usableVram) > 0.35 ? 12 : 4;
    return {
      entry,
      fit: blazing ? 'blazing' : 'smooth',
      fitLabel: blazing ? 'BLAZING' : 'SMOOTH',
      speedLabel: `~${low}–${high} tok/s`,
      speedPercent: Math.min(98, Math.max(42, Math.round((tps / 85) * 100))),
      modelSizeGb: sizeGb,
      note: hw.unifiedMemory
        ? `Fits in ${hw.vramGb} GB Unified Memory — full Metal acceleration.`
        : `100% GPU offloaded inside ${hw.vramGb} GB VRAM — faster than reading.`,
      score: (blazing ? 88 : 78) + utilizationBonus,
    };
  }

  // Partial GPU + CPU offload (or pure CPU if small enough for system RAM)
  if (sizeGb <= Math.max(totalSysRam * 0.75, hw.vramGb * 1.65)) {
    const gpuShare = hw.vendor === 'cpu' ? 0 : Math.min(0.75, usableVram / Math.max(1, sizeGb));
    const cpuBw = hw.cpuCores >= 12 ? 42 : 28;
    const blendedBw = hw.bandwidthGbs * gpuShare * 0.35 + cpuBw * (1 - gpuShare);
    const tps = Math.max(3, Math.min(18, Math.round((blendedBw / Math.max(2, sizeGb)) * 0.68)));
    const isTinyCpu = hw.vendor === 'cpu' && sizeGb <= 5.5;
    return {
      entry,
      fit: isTinyCpu ? 'smooth' : 'tight',
      fitLabel: isTinyCpu ? 'CPU FRIENDLY' : 'PARTIAL OFFLOAD',
      speedLabel: `~${Math.max(2, tps - 2)}–${tps + 2} tok/s`,
      speedPercent: Math.min(58, Math.max(24, tps * 3.5)),
      modelSizeGb: sizeGb,
      note:
        hw.vendor === 'cpu'
          ? `Runs on your ${hw.cpuCores}-thread CPU in Ollama (no GPU needed).`
          : `Splits layers between ${hw.vramGb} GB GPU + system RAM (or use Q3_K_M).`,
      score: isTinyCpu ? 72 : 54,
    };
  }

  return {
    entry,
    fit: 'heavy',
    fitLabel: 'TOO HEAVY',
    speedLabel: `Needs ${entry.tierLabel} VRAM`,
    speedPercent: 12,
    modelSizeGb: sizeGb,
    note: `${entry.sizePrimary} exceeds your ${hw.vramGb} GB VRAM + ${totalSysRam} GB RAM.`,
    score: 10,
  };
}

export function getRecommendedModels(hw: DetectedHardware): ModelRecommendation[] {
  return CATALOG_ENTRIES.filter((e) => e.grp === 'model')
    .map((entry) => estimateModelPerformance(entry, hw))
    .sort((a, b) => b.score - a.score || a.entry.id - b.entry.id);
}

export function getRecommendedCatalogFilter(hw: DetectedHardware): {
  filterKey: FilterKey;
  label: string;
} {
  if (hw.vramGb >= 24) return { filterKey: 'model', label: 'All 39 Local Models (24 GB+)' };
  if (hw.vramGb >= 16) return { filterKey: 't16', label: 'Models Fitting ≤ 16 GB' };
  if (hw.vramGb >= 12) return { filterKey: 't12', label: '12 GB Sweet-Spot Models' };
  return { filterKey: 't8', label: 'Models Fitting ≤ 8 GB' };
}

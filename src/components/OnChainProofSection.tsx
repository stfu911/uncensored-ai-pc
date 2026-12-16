import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle,
  Copy,
  Cube,
  Fingerprint,
  ShieldCheck,
  SpinnerGap,
} from '@phosphor-icons/react';
import { CATALOG_ENTRIES, CATALOG_STATS, type CatalogEntry } from '../data/catalog';

const ONCHAIN_PROOF = {
  siteTxId: 'vuIBDYPxz4jGLyd2HmT_OjbxPxZSvQ0iy2DJL8aU7PA',
  siteBytes: 35504,
  manifestTxId: 'psru7qLM323Sa8BHNUNuqRGQAVqHmA2vWAH7oNecwcU',
  manifestBytes: 35414,
  catalogSha256: 'e2e69c9b6e21263b7423b83031fa9f3e97a22006237a84d7250f4a4f44fdac5d',
  guidesSha256: '213ef2dedca80083e833b72731e307c07996abee6eeac2213ffd2c48de152d4e',
  uploaderWallet: '_qSKCnkpNQJu-UbMUqRjgRIDI0sxmvNiMgZ0KFlsg7I',
  solanaCa: 'BP7zZKYzztTTdHymfo6fpYeVSHhNNhr999e87xqMpump',
  turboSiteUrl: 'https://turbo-gateway.com/vuIBDYPxz4jGLyd2HmT_OjbxPxZSvQ0iy2DJL8aU7PA',
  arweaveSiteUrl: 'https://arweave.net/vuIBDYPxz4jGLyd2HmT_OjbxPxZSvQ0iy2DJL8aU7PA',
  turboManifestUrl: 'https://turbo-gateway.com/psru7qLM323Sa8BHNUNuqRGQAVqHmA2vWAH7oNecwcU',
  solscanUrl: 'https://solscan.io/token/BP7zZKYzztTTdHymfo6fpYeVSHhNNhr999e87xqMpump',
} as const;

type SelectedPiece =
  | { kind: 'tx'; id: 'site' | 'manifest' }
  | { kind: 'entry'; entry: CatalogEntry };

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

export function OnChainProofSection() {
  const [selected, setSelected] = useState<SelectedPiece>({ kind: 'tx', id: 'site' });
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [verifyState, setVerifyState] = useState<'idle' | 'checking' | 'verified' | 'error'>('idle');
  const [verifyDetail, setVerifyDetail] = useState<string>('');

  const handleCopy = async (key: string, value: string) => {
    await copyText(value);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1500);
  };

  const handleLiveVerify = async () => {
    setVerifyState('checking');
    setVerifyDetail('');
    const endpoints = [
      `https://arweave.net/raw/${ONCHAIN_PROOF.manifestTxId}`,
      `https://arweave.net/${ONCHAIN_PROOF.manifestTxId}`,
    ];
    let lastErr = 'network error';
    for (const url of endpoints) {
      try {
        const res = await fetch(url, { cache: 'no-store' });
        if (!res.ok) {
          lastErr = `HTTP ${res.status}`;
          continue;
        }
        const json = (await res.json()) as {
          solanaCA?: string;
          counts?: { total?: number };
          verification?: { catalogSha256?: string };
        };
        const hashOk = json.verification?.catalogSha256 === ONCHAIN_PROOF.catalogSha256;
        const caOk = json.solanaCA === ONCHAIN_PROOF.solanaCa;
        const countOk = json.counts?.total === CATALOG_STATS.total;
        if (hashOk && caOk && countOk) {
          setVerifyState('verified');
          setVerifyDetail(
            `Verified live from Arweave Mainnet: ${json.counts?.total} entries, Solana CA & SHA-256 match 100%.`
          );
          return;
        }
        setVerifyState('error');
        setVerifyDetail('Manifest fetched, but field mismatch detected.');
        return;
      } catch (err) {
        lastErr = err instanceof Error ? err.message : 'network error';
      }
    }
    setVerifyState('error');
    setVerifyDetail(`Could not reach Arweave gateway (${lastErr}). Open manifest link directly.`);
  };

  const totalBytes = ONCHAIN_PROOF.siteBytes + ONCHAIN_PROOF.manifestBytes;
  const totalArtifacts = 2 + CATALOG_ENTRIES.length;

  return (
    <section
      id="onchain"
      className="max-w-[1260px] mx-auto px-4 sm:px-7 pb-14 scroll-mt-[72px]"
      aria-label="On-Chain Proof and Arweave Manifest Tracker"
    >
      <div className="bg-[#0D100F] text-[#F3F4F1] border-2 border-[#101214] rounded-[16px] shadow-[8px_8px_0_#101214] overflow-hidden">
        {/* Cypherpunk Top Status Bar */}
        <div className="px-5 sm:px-7 py-3.5 bg-[#131917] border-b border-[#25302B] flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2.5 font-mono-tech text-[11.5px] font-bold uppercase tracking-[0.12em]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#4ADE80] inline-block animate-pulse" />
            <span className="text-[#4ADE80]">ON-CHAIN TRACKER</span>
            <span className="text-[#4B5563]">//</span>
            <span className="text-[#D1D5DB]">ARWEAVE MAINNET + SOLANA CA</span>
          </div>

          <button
            type="button"
            onClick={handleLiveVerify}
            disabled={verifyState === 'checking'}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[8px] bg-[#16A34A] hover:bg-[#15803D] text-[#FFFFFF] border border-[#4ADE80]/60 font-mono-tech text-[11px] font-bold uppercase tracking-[0.06em] cursor-pointer transition-colors disabled:opacity-70"
          >
            {verifyState === 'checking' ? (
              <SpinnerGap size={14} weight="bold" className="animate-spin" />
            ) : (
              <ShieldCheck size={14} weight="bold" />
            )}
            <span>
              {verifyState === 'checking'
                ? 'Verifying on Arweave...'
                : verifyState === 'verified'
                  ? 'Verified Live ✓'
                  : 'Verify Live On-Chain'}
            </span>
          </button>
        </div>

        <div className="p-5 sm:p-7 space-y-6">
          {/* Header + Progress Bar */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-5 border-b border-dashed border-[#25302B]">
            <div>
              <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-bold uppercase tracking-[0.1em] text-[#86EFAC] mb-2">
                <Cube size={14} weight="bold" />
                <span>PERMANENT · CENSORSHIP-RESISTANT · SHA-256 VERIFIED</span>
              </div>
              <h2 className="font-display text-[28px] sm:text-[34px] font-black tracking-[-0.03em] leading-[1.05] text-[#FFFFFF] m-0">
                All {totalArtifacts}/{totalArtifacts} artifacts anchored on-chain
              </h2>
              <p className="text-[14px] font-medium text-[#9CA3AF] max-w-[66ch] mt-2 mb-0">
                After centralized registrars tried to suspend our old domain, we inscribed the full
                standalone 54-model site + SHA-256 catalog manifest permanently onto{' '}
                <span className="text-[#4ADE80] font-semibold">Arweave Mainnet</span> and tagged it
                with our Solana CA. Click any block below to inspect its proof.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={ONCHAIN_PROOF.turboSiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[9px] bg-[#16A34A] hover:bg-[#15803D] text-[#FFFFFF] font-mono-tech text-[11.5px] font-bold no-underline transition-colors"
              >
                <span>Open Permanent Site</span>
                <ArrowUpRight size={13} weight="bold" />
              </a>
              <a
                href={ONCHAIN_PROOF.turboManifestUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[9px] bg-[#1A221F] hover:bg-[#232F2A] text-[#E5E7EB] border border-[#2F3E37] font-mono-tech text-[11.5px] font-bold no-underline transition-colors"
              >
                <span>Raw Manifest JSON</span>
                <ArrowUpRight size={13} weight="bold" />
              </a>
              <a
                href={ONCHAIN_PROOF.solscanUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[9px] bg-[#1A221F] hover:bg-[#232F2A] text-[#E5E7EB] border border-[#2F3E37] font-mono-tech text-[11.5px] font-bold no-underline transition-colors"
              >
                <span>Solscan CA</span>
                <ArrowUpRight size={13} weight="bold" />
              </a>
            </div>
          </div>

          {/* Live verification banner */}
          {verifyDetail && (
            <div
              className={`px-4 py-2.5 rounded-[10px] border font-mono-tech text-[12px] font-semibold flex items-center gap-2 ${
                verifyState === 'verified'
                  ? 'bg-[#142B1E] border-[#22C55E] text-[#86EFAC]'
                  : 'bg-[#2C1513] border-[#D92B12] text-[#FCA5A5]'
              }`}
            >
              <CheckCircle size={16} weight="fill" className="shrink-0" />
              <span>{verifyDetail}</span>
            </div>
          )}

          {/* Full Byte Progress Bar */}
          <div className="p-4 rounded-[12px] bg-[#131917] border border-[#25302B]">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11.5px] font-bold mb-2">
              <span className="text-[#4ADE80]">
                {totalBytes.toLocaleString()} / {totalBytes.toLocaleString()} BYTES PERMANENT ON ARWEAVE
              </span>
              <span className="text-[#9CA3AF]">
                2 TX INSCRIPTIONS · {CATALOG_STATS.models} MODELS · {CATALOG_STATS.appsAndTools} APPS INDEXED
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-[#1F2A25] overflow-hidden border border-[#2F3E37]">
              <div className="h-full w-full bg-gradient-to-r from-[#16A34A] via-[#22C55E] to-[#4ADE80]" />
            </div>
          </div>

          {/* Brok-Style Interactive Artifact Grid */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px] font-bold uppercase tracking-[0.08em]">
              <span className="text-[#D1D5DB]">
                INTERACTIVE PROOF GRID ({totalArtifacts} PIECES — CLICK ANY SQUARE TO INSPECT)
              </span>
              <div className="flex items-center gap-4 text-[10.5px] text-[#9CA3AF]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-[3px] bg-[#D92B12] inline-block" />
                  Arweave TX (2)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-[3px] bg-[#16A34A] inline-block" />
                  Models ({CATALOG_STATS.models})
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-[3px] bg-[#3B82F6] inline-block" />
                  Apps/Tools ({CATALOG_STATS.appsAndTools})
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {/* 2 Core Arweave TX Squares */}
              <button
                type="button"
                onClick={() => setSelected({ kind: 'tx', id: 'site' })}
                title="Arweave TX #1: Permanent Standalone Website (35,504 bytes)"
                className={`px-2.5 h-8 rounded-[5px] font-mono-tech text-[11px] font-bold cursor-pointer transition-all border ${
                  selected.kind === 'tx' && selected.id === 'site'
                    ? 'bg-[#D92B12] text-[#FFFFFF] border-[#FFFFFF] scale-105'
                    : 'bg-[#D92B12]/85 hover:bg-[#D92B12] text-[#FFFFFF] border-[#D92B12]'
                }`}
              >
                AR-SITE
              </button>
              <button
                type="button"
                onClick={() => setSelected({ kind: 'tx', id: 'manifest' })}
                title="Arweave TX #2: SHA-256 Catalog Manifest JSON (35,414 bytes)"
                className={`px-2.5 h-8 rounded-[5px] font-mono-tech text-[11px] font-bold cursor-pointer transition-all border ${
                  selected.kind === 'tx' && selected.id === 'manifest'
                    ? 'bg-[#D92B12] text-[#FFFFFF] border-[#FFFFFF] scale-105'
                    : 'bg-[#D92B12]/85 hover:bg-[#D92B12] text-[#FFFFFF] border-[#D92B12]'
                }`}
              >
                MANIFEST
              </button>

              {/* 54 Indexed Catalog Squares */}
              {CATALOG_ENTRIES.map((entry) => {
                const isSel = selected.kind === 'entry' && selected.entry.id === entry.id;
                const isModel = entry.grp === 'model';
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setSelected({ kind: 'entry', entry })}
                    title={`#${entry.code} ${entry.name} (${entry.sizePrimary})`}
                    className={`w-8 h-8 rounded-[5px] font-mono-tech text-[10.5px] font-bold cursor-pointer transition-all border ${
                      isSel
                        ? 'bg-[#FFFFFF] text-[#101214] border-[#4ADE80] scale-110 shadow-[0_0_0_2px_#16A34A]'
                        : isModel
                          ? 'bg-[#16A34A]/85 hover:bg-[#22C55E] text-[#FFFFFF] border-[#15803D]'
                          : 'bg-[#2563EB]/85 hover:bg-[#3B82F6] text-[#FFFFFF] border-[#1D4ED8]'
                    }`}
                  >
                    {entry.code}
                  </button>
                );
              })}
            </div>

            {/* Inline Selected Piece Inspector */}
            <div className="p-4 rounded-[12px] bg-[#131917] border border-[#2F3E37] font-mono-tech text-[12px]">
              {selected.kind === 'tx' ? (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="text-[#4ADE80] font-bold uppercase text-[11px]">
                      {selected.id === 'site'
                        ? 'ARWEAVE PERMANENT WEBAPP · PIECE 1 OF 2'
                        : 'ARWEAVE CATALOG MANIFEST JSON · PIECE 2 OF 2'}
                    </div>
                    <div className="text-[#FFFFFF] font-bold text-[14px]">
                      {selected.id === 'site'
                        ? `arweave-site.html (${ONCHAIN_PROOF.siteBytes.toLocaleString()} bytes · text/html)`
                        : `manifest.json (${ONCHAIN_PROOF.manifestBytes.toLocaleString()} bytes · application/json)`}
                    </div>
                    <div className="text-[#9CA3AF] break-all">
                      TX ID:{' '}
                      <span className="text-[#E5E7EB]">
                        {selected.id === 'site'
                          ? ONCHAIN_PROOF.siteTxId
                          : ONCHAIN_PROOF.manifestTxId}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          `tx-${selected.id}`,
                          selected.id === 'site'
                            ? ONCHAIN_PROOF.siteTxId
                            : ONCHAIN_PROOF.manifestTxId
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] bg-[#1F2A25] hover:bg-[#283630] text-[#FFFFFF] border border-[#374B42] text-[11px] font-bold cursor-pointer"
                    >
                      {copiedKey === `tx-${selected.id}` ? (
                        <Check size={13} weight="bold" className="text-[#4ADE80]" />
                      ) : (
                        <Copy size={13} weight="bold" />
                      )}
                      <span>{copiedKey === `tx-${selected.id}` ? 'Copied' : 'Copy TX'}</span>
                    </button>
                    <a
                      href={
                        selected.id === 'site'
                          ? ONCHAIN_PROOF.turboSiteUrl
                          : ONCHAIN_PROOF.turboManifestUrl
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[7px] bg-[#16A34A] hover:bg-[#15803D] text-[#FFFFFF] text-[11px] font-bold no-underline"
                    >
                      <span>Open TX</span>
                      <ArrowUpRight size={12} weight="bold" />
                    </a>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="text-[#4ADE80] font-bold uppercase text-[11px]">
                      INDEXED ENTRY #{selected.entry.code} OF {CATALOG_ENTRIES.length} ·{' '}
                      {selected.entry.kindLabel} · VRAM: {selected.entry.tierLabel}
                    </div>
                    <div className="text-[#FFFFFF] font-bold text-[14px]">
                      {selected.entry.name}{' '}
                      <span className="text-[#9CA3AF] font-normal">
                        by {selected.entry.author} ({selected.entry.sizePrimary})
                      </span>
                    </div>
                    <div className="text-[#9CA3AF] break-all">
                      Source: <span className="text-[#E5E7EB]">{selected.entry.url}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={`#pick-${selected.entry.code}`}
                      className="px-3 py-1.5 rounded-[7px] bg-[#1F2A25] hover:bg-[#283630] text-[#FFFFFF] border border-[#374B42] text-[11px] font-bold no-underline"
                    >
                      Jump to Card ↑
                    </a>
                    <a
                      href={selected.entry.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[7px] bg-[#16A34A] hover:bg-[#15803D] text-[#FFFFFF] text-[11px] font-bold no-underline"
                    >
                      <span>Repo</span>
                      <ArrowUpRight size={12} weight="bold" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Cryptographic Hash & Pointer Ledger */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono-tech text-[11.5px]">
            {[
              {
                key: 'sha-catalog',
                label: 'CATALOG.TS SHA-256',
                value: ONCHAIN_PROOF.catalogSha256,
              },
              {
                key: 'sha-guides',
                label: 'INSTALLGUIDES.TS SHA-256',
                value: ONCHAIN_PROOF.guidesSha256,
              },
              {
                key: 'ar-site',
                label: 'ARWEAVE PERMANENT SITE TX',
                value: ONCHAIN_PROOF.siteTxId,
              },
              {
                key: 'sol-ca',
                label: 'SOLANA TOKEN CA (PUMP.FUN)',
                value: ONCHAIN_PROOF.solanaCa,
              },
            ].map((row) => (
              <div
                key={row.key}
                className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-[10px] bg-[#131917] border border-[#25302B]"
              >
                <div className="min-w-0">
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.09em] text-[#86EFAC]">
                    <Fingerprint size={12} weight="bold" />
                    <span>{row.label}</span>
                  </div>
                  <div className="text-[#E5E7EB] truncate mt-0.5" title={row.value}>
                    {row.value}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(row.key, row.value)}
                  className="px-2.5 py-1.5 rounded-[6px] bg-[#1F2A25] hover:bg-[#16A34A] text-[#FFFFFF] border border-[#2F3E37] text-[10.5px] font-bold cursor-pointer shrink-0 transition-colors"
                >
                  {copiedKey === row.key ? 'Copied!' : 'Copy'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

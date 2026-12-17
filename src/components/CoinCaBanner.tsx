import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, ChartLineUp } from '@phosphor-icons/react';
import { COIN_CONFIG } from '../config/coinConfig';
import { SakugaButton } from './SakugaButton';

async function copyText(text: string): Promise<void> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }
  } catch {
    // fallback
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  document.body.removeChild(ta);
}

export function CoinCaBanner() {
  const [copied, setCopied] = useState(false);
  const [doneSignal, setDoneSignal] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const ca = COIN_CONFIG.contractAddress.trim();
  const isLive = ca.length > 0;
  const chartUrl = isLive
    ? `${COIN_CONFIG.dexBaseUrl}${encodeURIComponent(ca)}`
    : COIN_CONFIG.xAnnouncementUrl;
  const buyUrl = isLive
    ? `${COIN_CONFIG.buyBaseUrl}${encodeURIComponent(ca)}`
    : COIN_CONFIG.xAnnouncementUrl;

  const handleCopyCa = async () => {
    if (!isLive) return;
    await copyText(ca);
    setCopied(true);
    setDoneSignal((n) => n + 1);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 1850);
  };

  return (
    <section
      aria-label="Official Coin Contract Address"
      className="max-w-[1260px] mx-auto px-4 sm:px-7 pt-5 sm:pt-6"
    >
      <div className="bg-[#FFFFFF] border-2 border-[#101214] rounded-[14px] p-3.5 sm:p-4 shadow-[5px_5px_0_#101214] flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
        {/* Left: Coin Identity & Status */}
        <div className="flex items-center gap-3 shrink-0">
          <img
            src="./logo.jpg"
            alt={`${COIN_CONFIG.ticker} logo`}
            width={40}
            height={40}
            className="w-10 h-10 rounded-[10px] object-cover border-2 border-[#101214] shadow-[2px_2px_0_#D92B12] shrink-0"
          />
          <div className="leading-tight">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-display text-[15px] sm:text-[16px] font-black tracking-[-0.02em] text-[#101214]">
                {COIN_CONFIG.ticker}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] font-bold uppercase tracking-[0.08em] px-2 py-0.5 rounded-[5px] bg-[#FBE9E6] text-[#B5210C] border border-[#EBC5BE]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D92B12] animate-pulse" />
                <span>{isLive ? `LIVE · ${COIN_CONFIG.chain}` : `COIN · ${COIN_CONFIG.chain}`}</span>
              </span>
            </div>
            <p className="font-mono-tech text-[11px] font-medium text-[#687078] m-0 mt-0.5">
              Official community token for Uncensored AI PC
            </p>
          </div>
        </div>

        {/* Center: Recessed Pitch-Ink Contract Address Box */}
        <div className="flex-1 min-w-0 flex items-center gap-2.5 bg-[#101214] text-[#F3F4F1] rounded-[10px] pl-3 pr-2 py-2 border-2 border-[#101214]">
          <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.1em] px-2 py-0.5 rounded-[5px] bg-[#D92B12] text-[#FFFFFF] shrink-0 select-none">
            CA
          </span>
          <code
            title={isLive ? ca : undefined}
            className="flex-1 min-w-0 truncate font-mono-tech text-[12px] sm:text-[12.5px] text-[#F3F4F1] py-0.5 select-all"
          >
            {isLive ? ca : 'CA DROPPING SOON — STAY TUNED ON @itsawful911'}
          </code>
          <div className="shrink-0">
            <SakugaButton
              variant="copy"
              disabled={!isLive}
              onClick={handleCopyCa}
              doneSignal={doneSignal}
              isCopied={copied}
              ariaLabel={isLive ? `Copy ${COIN_CONFIG.ticker} contract address` : 'Contract address coming soon'}
            >
              <span className="inline-flex items-center gap-1.5">
                {copied ? (
                  <Check size={13} weight="bold" aria-hidden="true" />
                ) : (
                  <Copy size={13} weight="bold" aria-hidden="true" />
                )}
                <span>{isLive ? (copied ? 'Copied CA' : 'Copy CA') : 'Soon'}</span>
              </span>
            </SakugaButton>
          </div>
        </div>

        {/* Right: Quick Chart / Buy Links */}
        <div className="flex items-center gap-2 shrink-0">
          <SakugaButton
            variant="compact"
            href={chartUrl}
            target="_blank"
            rel="noopener noreferrer"
            ariaLabel={isLive ? 'View live chart on DexScreener' : 'Follow @itsawful911 for launch CA'}
          >
            <span className="inline-flex items-center gap-1.5">
              <ChartLineUp size={14} weight="bold" aria-hidden="true" />
              <span>{isLive ? 'Chart' : 'Launch X'}</span>
              <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
            </span>
          </SakugaButton>

          {isLive && (
            <SakugaButton
              variant="compact"
              href={buyUrl}
              target="_blank"
              rel="noopener noreferrer"
              ariaLabel={`Buy ${COIN_CONFIG.ticker}`}
              className="!bg-[#D92B12] !text-[#FFFFFF] !border-[#101214]"
            >
              <span className="inline-flex items-center gap-1">
                <span>Buy</span>
                <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
              </span>
            </SakugaButton>
          )}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpenText,
  CaretDown,
  Check,
  Copy,
  LinkSimple,
  Sparkle,
  WarningCircle,
} from '@phosphor-icons/react';
import type { CatalogEntry } from '../data/catalog';
import { INSTALL_GUIDES } from '../data/installGuides';
import { SakugaButton } from './SakugaButton';

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    return true;
  } catch {
    return false;
  }
}

interface CatalogCardProps {
  entry: CatalogEntry;
  index: number;
  forceGuideOpen?: boolean;
}

export function CatalogCard({ entry, index, forceGuideOpen = false }: CatalogCardProps) {
  const [cmdCopied, setCmdCopied] = useState(false);
  const [cmdDoneSignal, setCmdDoneSignal] = useState(0);
  const [linkCopied, setLinkCopied] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [copiedStepIdx, setCopiedStepIdx] = useState<number | null>(null);
  const cmdTimer = useRef<number | null>(null);
  const linkTimer = useRef<number | null>(null);
  const stepTimer = useRef<number | null>(null);

  useEffect(() => {
    setGuideOpen(forceGuideOpen);
  }, [forceGuideOpen]);

  useEffect(() => {
    return () => {
      if (cmdTimer.current) window.clearTimeout(cmdTimer.current);
      if (linkTimer.current) window.clearTimeout(linkTimer.current);
      if (stepTimer.current) window.clearTimeout(stepTimer.current);
    };
  }, []);

  const guide = INSTALL_GUIDES[entry.id];

  const handleCopyCommand = async () => {
    await copyToClipboard(entry.command);
    setCmdCopied(true);
    setCmdDoneSignal((n) => n + 1);
    if (cmdTimer.current) window.clearTimeout(cmdTimer.current);
    cmdTimer.current = window.setTimeout(() => setCmdCopied(false), 1850);
  };

  const handleCopyLink = async () => {
    await copyToClipboard(entry.url);
    setLinkCopied(true);
    if (linkTimer.current) window.clearTimeout(linkTimer.current);
    linkTimer.current = window.setTimeout(() => setLinkCopied(false), 1650);
  };

  const handleCopyStepCmd = async (stepIdx: number, cmd: string) => {
    await copyToClipboard(cmd);
    setCopiedStepIdx(stepIdx);
    if (stepTimer.current) window.clearTimeout(stepTimer.current);
    stepTimer.current = window.setTimeout(() => setCopiedStepIdx(null), 1600);
  };

  const badgeStyle =
    entry.kind === 'abliterated'
      ? 'bg-[#D92B12] text-[#FFFFFF] border-[#101214]'
      : entry.kind === 'coding'
        ? 'bg-[#101214] text-[#FBE9E6] border-[#101214]'
        : entry.kind === 'media'
          ? 'bg-[#FBE9E6] text-[#B5210C] border-[#D92B12]'
          : entry.kind === 'voice'
            ? 'bg-[#E6ECE5] text-[#101214] border-[#101214]'
            : entry.kind === 'finetune'
              ? 'bg-[#101214] text-[#FFFFFF] border-[#101214]'
              : 'bg-[#E9ECE6] text-[#101214] border-[#101214]';

  return (
    <article
      id={`pick-${entry.code}`}
      className="spec-card card-enter flex flex-col justify-between p-5 sm:p-6 scroll-mt-[84px]"
      style={{ animationDelay: `${Math.min(index, 10) * 32}ms` }}
      data-grp={entry.grp}
      data-kind={entry.kind}
      data-tier={entry.tier}
    >
      <div>
        {/* Card Header Bar: Index + Category + Leader Rule + VRAM Segment Meter */}
        <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-dashed border-[#C5CBC3]">
          <span className="font-mono-tech text-[12px] font-bold text-[#4B525A] tracking-[0.04em]">
            [{entry.code}]
          </span>
          <span
            className={`font-mono-tech text-[10.5px] font-bold uppercase tracking-[0.08em] px-2 py-0.5 rounded-[5px] border ${badgeStyle}`}
          >
            {entry.kindLabel}
          </span>
          <span className="flex-1 h-px bg-[#DDE1DA]" aria-hidden="true" />

          {/* 4-segment hardware VRAM indicator */}
          <div
            className="flex items-center gap-2 shrink-0"
            title={`VRAM Tier: ${entry.tierLabel}`}
          >
            <div className="flex items-center gap-1" aria-hidden="true">
              {[1, 2, 3, 4].map((seg) => {
                const lit = seg <= entry.bars;
                return (
                  <span
                    key={seg}
                    className={`inline-block w-2.5 h-2.5 rounded-[2px] border border-[#101214] ${
                      lit ? 'bg-[#D92B12]' : 'bg-[#E9ECE6]'
                    }`}
                  />
                );
              })}
            </div>
            <span className="font-mono-tech text-[11px] font-bold tracking-[0.04em] text-[#101214] min-w-[38px] text-right">
              {entry.tierLabel}
            </span>
          </div>
        </div>

        {/* Title & Author/Host */}
        <div className="mb-3">
          <h3 className="font-display text-[21px] sm:text-[22px] font-extrabold tracking-[-0.025em] leading-[1.18] text-[#101214]">
            {entry.name}
          </h3>
          <p className="font-mono-tech text-[12px] font-medium text-[#687078] mt-1">
            {entry.author} <span className="text-[#D92B12]">/</span> {entry.host}
          </p>
        </div>

        {/* 1-Line Summary */}
        <p className="text-[14.5px] font-medium leading-[1.52] text-[#2B3036] mb-4">
          {entry.summary}
        </p>

        {/* Compact Structured Spec Grid (Size, Needs, Catch) */}
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
          <div className="bg-[#F3F4F1] border border-[#D2D7D0] rounded-[9px] px-3 py-2.5">
            <dt className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.1em] text-[#687078] mb-0.5">
              SIZE
            </dt>
            <dd className="text-[13.5px] font-bold text-[#101214] leading-snug">
              {entry.sizePrimary}
              <span className="block font-mono-tech text-[11.5px] font-medium text-[#4B525A] mt-0.5">
                {entry.sizeDetail}
              </span>
            </dd>
          </div>

          <div className="bg-[#F3F4F1] border border-[#D2D7D0] rounded-[9px] px-3 py-2.5">
            <dt className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.1em] text-[#687078] mb-0.5">
              NEEDS
            </dt>
            <dd className="text-[13.5px] font-semibold text-[#101214] leading-snug">
              {entry.needs}
            </dd>
          </div>

          <div className="sm:col-span-2 bg-[#FBE9E6]/70 border border-[#EBC5BE] rounded-[9px] px-3 py-2.5 flex items-start gap-2">
            <WarningCircle
              size={16}
              weight="bold"
              className="text-[#D92B12] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <dt className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.1em] text-[#B5210C] inline mr-2">
                CATCH
              </dt>
              <dd className="inline text-[13px] font-medium text-[#2B3036] leading-snug">
                {entry.catchText}
              </dd>
            </div>
          </div>
        </dl>
      </div>

      {/* Bottom Interactive Zone: Recessed CLI Console + Sakuga Actions + Beginner Install Guide */}
      <div className="space-y-3 pt-1">
        <div className="flex items-center gap-2.5 bg-[#101214] text-[#F3F4F1] rounded-[10px] pl-3.5 pr-2 py-2 border-2 border-[#101214]">
          <span className="font-mono-tech text-[13px] font-bold text-[#D92B12] select-none shrink-0">
            {entry.promptChar}
          </span>
          <code className="cmd-scroll flex-1 overflow-x-auto whitespace-nowrap font-mono-tech text-[12px] sm:text-[12.5px] text-[#F3F4F1] py-1">
            {entry.command}
          </code>
          <div className="shrink-0">
            <SakugaButton
              variant="copy"
              onClick={handleCopyCommand}
              doneSignal={cmdDoneSignal}
              isCopied={cmdCopied}
              ariaLabel={`Copy run command for ${entry.name}`}
            >
              <span className="inline-flex items-center gap-1.5">
                {!cmdCopied && <Copy size={13} weight="bold" aria-hidden="true" />}
                <span>{cmdCopied ? 'Copied' : entry.copyLabel}</span>
              </span>
            </SakugaButton>
          </div>
        </div>

        {/* Footer Action Row */}
        <div className="flex items-center justify-between gap-2.5 flex-wrap">
          <div className="flex items-center gap-2.5">
            <SakugaButton
              variant="compact"
              href={entry.url}
              target="_blank"
              rel="noopener noreferrer"
              ariaLabel={`Open ${entry.name} on ${entry.host}`}
            >
              <span className="inline-flex items-center gap-1.5">
                <span>Open</span>
                <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
              </span>
            </SakugaButton>

            <SakugaButton
              variant="compact"
              onClick={handleCopyLink}
              isCopied={linkCopied}
              ariaLabel={`Copy link for ${entry.name}`}
              className={
                linkCopied ? '!bg-[#101214] !text-[#FFFFFF] !border-[#101214]' : ''
              }
            >
              <span className="inline-flex items-center gap-1.5">
                {linkCopied ? (
                  <Check size={14} weight="bold" className="text-[#D92B12]" aria-hidden="true" />
                ) : (
                  <LinkSimple size={14} weight="bold" aria-hidden="true" />
                )}
                <span>{linkCopied ? 'Copied' : 'Copy link'}</span>
              </span>
            </SakugaButton>
          </div>

          <span className="font-mono-tech text-[11px] font-medium text-[#687078] hidden sm:inline">
            {entry.host}
          </span>
        </div>

        {/* Beginner Step-by-Step Install Guide Accordion */}
        {guide && (
          <div className="pt-2 border-t border-dashed border-[#C5CBC3]">
            <button
              type="button"
              onClick={() => setGuideOpen((open) => !open)}
              aria-expanded={guideOpen}
              className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-[10px] border-2 text-left cursor-pointer transition-colors ${
                guideOpen
                  ? 'bg-[#101214] text-[#FFFFFF] border-[#101214]'
                  : 'bg-[#F3F4F1] hover:bg-[#E9ECE6] text-[#101214] border-[#101214]'
              }`}
            >
              <span className="inline-flex items-center gap-2 min-w-0">
                <BookOpenText
                  size={16}
                  weight="bold"
                  className="text-[#D92B12] shrink-0"
                  aria-hidden="true"
                />
                <span className="font-display text-[13px] font-extrabold tracking-[-0.01em] truncate">
                  {guideOpen ? 'Hide beginner install guide' : 'New to code? Step-by-step install guide'}
                </span>
              </span>
              <span className="inline-flex items-center gap-2 shrink-0">
                <span
                  className={`hidden sm:inline-block font-mono-tech text-[10px] font-bold uppercase tracking-[0.06em] px-2 py-0.5 rounded-[4px] ${
                    guideOpen
                      ? 'bg-[#2B3036] text-[#F3F4F1]'
                      : 'bg-[#FFFFFF] text-[#4B525A] border border-[#C5CBC3]'
                  }`}
                >
                  {guide.difficulty}
                </span>
                <CaretDown
                  size={15}
                  weight="bold"
                  className={`transition-transform duration-200 ${guideOpen ? 'rotate-180 text-[#D92B12]' : ''}`}
                  aria-hidden="true"
                />
              </span>
            </button>

            {guideOpen && (
              <div className="mt-2.5 rounded-[11px] bg-[#F3F4F1] border-2 border-[#101214] p-4 space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-dashed border-[#C5CBC3]">
                  <div className="text-[12.5px] font-medium text-[#2B3036]">
                    <span className="font-mono-tech text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#687078] mr-1.5">
                      YOU NEED:
                    </span>
                    {guide.prereq}
                  </div>
                </div>

                <ol className="space-y-3 m-0 p-0 list-none">
                  {guide.steps.map((step, sIdx) => (
                    <li key={step.title} className="flex items-start gap-2.5">
                      <span className="font-mono-tech text-[10.5px] font-bold w-6 h-6 rounded-[6px] bg-[#101214] text-[#FFFFFF] flex items-center justify-center shrink-0 mt-0.5">
                        {String(sIdx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="text-[13.5px] font-bold text-[#101214] leading-snug">
                          {step.title}
                        </div>
                        <p className="text-[12.5px] font-medium text-[#4B525A] leading-relaxed mt-0.5 mb-0">
                          {step.detail}
                        </p>
                        {step.cmd && (
                          <div className="mt-1.5 flex items-center gap-2 bg-[#FFFFFF] border border-[#101214] rounded-[7px] pl-2.5 pr-1.5 py-1">
                            <code className="cmd-scroll flex-1 overflow-x-auto whitespace-nowrap font-mono-tech text-[11.5px] font-semibold text-[#101214]">
                              {step.cmd}
                            </code>
                            <button
                              type="button"
                              onClick={() => handleCopyStepCmd(sIdx, step.cmd!)}
                              aria-label={`Copy step ${sIdx + 1} command`}
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-[5px] font-mono-tech text-[10.5px] font-bold border cursor-pointer shrink-0 transition-colors ${
                                copiedStepIdx === sIdx
                                  ? 'bg-[#D92B12] text-[#FFFFFF] border-[#101214]'
                                  : 'bg-[#F3F4F1] text-[#101214] border-[#C5CBC3] hover:border-[#101214]'
                              }`}
                            >
                              {copiedStepIdx === sIdx ? (
                                <>
                                  <Check size={11} weight="bold" />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy size={11} weight="bold" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </div>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>

                {guide.noCodeAlt && (
                  <div className="rounded-[9px] bg-[#FFFFFF] border border-[#101214] px-3 py-2.5 flex items-start gap-2">
                    <Sparkle
                      size={15}
                      weight="fill"
                      className="text-[#D92B12] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-[12px] font-medium text-[#2B3036] leading-relaxed m-0">
                      <strong className="font-bold text-[#101214]">Zero-terminal tip: </strong>
                      {guide.noCodeAlt}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

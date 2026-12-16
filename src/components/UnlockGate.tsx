import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle,
  Cpu,
  LinkSimple,
  LockKey,
  LockKeyOpen,
  SealCheck,
  WarningCircle,
} from '@phosphor-icons/react';
import { GATE_CONFIG, validatePastedPostUrl } from '../config/gateConfig';
import { CATALOG_ENTRIES, CATALOG_STATS, GPU_TIERS, SITE_META } from '../data/catalog';
import { SakugaButton } from './SakugaButton';

interface UnlockGateProps {
  onUnlock: () => void;
}

export function UnlockGate({ onUnlock }: UnlockGateProps) {
  const [followed, setFollowed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(GATE_CONFIG.followStorageKey) === 'true';
    } catch {
      return false;
    }
  });
  const [verifying, setVerifying] = useState(false);
  const [followDoneSignal, setFollowDoneSignal] = useState(0);
  const [postUrl, setPostUrl] = useState('');
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(GATE_CONFIG.followStorageKey, String(followed));
    } catch {
      // ignore storage errors
    }
  }, [followed]);

  const account = GATE_CONFIG.account;
  const postCheck = validatePastedPostUrl(postUrl);
  const completedSteps = (followed ? 1 : 0) + (postCheck.valid ? 1 : 0);
  const readyToUnlock = completedSteps === 2;

  const handleFollowClick = () => {
    if (followed || verifying) return;
    setVerifying(true);
    window.setTimeout(() => {
      setFollowed(true);
      setVerifying(false);
      setFollowDoneSignal((n) => n + 1);
    }, 1200);
  };

  const handleUnlockClick = () => {
    if (!readyToUnlock) {
      setTouched(true);
      return;
    }
    window.setTimeout(() => {
      onUnlock();
    }, 480);
  };

  return (
    <section className="max-w-[1260px] mx-auto px-4 sm:px-7 pt-9 sm:pt-12 lg:pt-14 pb-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* LEFT COLUMN: Value Prop + Hardware Stats + Redacted Spec Manifest */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-[#FFFFFF] border-2 border-[#101214] shadow-[3px_3px_0_#D2D7D0]">
            <LockKey size={13} weight="bold" className="text-[#D92B12]" />
            <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.1em] text-[#101214]">
              LOCAL / OPEN WEIGHT / LOCKED INDEX
            </span>
          </div>

          <div>
            <h1 className="font-display text-[42px] sm:text-[52px] lg:text-[58px] font-black tracking-[-0.04em] leading-[0.96] text-[#101214]">
              Uncensored AI
              <br />
              for your PC
            </h1>
            <p className="text-[16px] font-medium leading-[1.58] text-[#4B525A] max-w-[46ch] mt-4">
              {SITE_META.lede}
            </p>
          </div>

          {/* 3-Block Hardware Telemetry Strip */}
          <div className="grid grid-cols-3 border-2 border-[#101214] rounded-[12px] bg-[#FFFFFF] shadow-[5px_5px_0_#D2D7D0] overflow-hidden divide-x-2 divide-[#101214]">
            <div className="px-4 py-3.5">
              <div className="font-display text-[26px] sm:text-[30px] font-black tracking-[-0.03em] leading-none text-[#101214]">
                {CATALOG_STATS.models}
              </div>
              <div className="font-mono-tech text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#687078] mt-1.5">
                Models
              </div>
            </div>
            <div className="px-4 py-3.5">
              <div className="font-display text-[26px] sm:text-[30px] font-black tracking-[-0.03em] leading-none text-[#101214]">
                {CATALOG_STATS.appsAndTools}
              </div>
              <div className="font-mono-tech text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#687078] mt-1.5">
                Apps &amp; tools
              </div>
            </div>
            <div className="px-4 py-3.5 bg-[#FBE9E6]/65">
              <div className="font-display text-[26px] sm:text-[30px] font-black tracking-[-0.03em] leading-none text-[#D92B12]">
                4 GB
              </div>
              <div className="font-mono-tech text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#B5210C] mt-1.5">
                Smallest
              </div>
            </div>
          </div>

          {/* Redacted Hardware Manifest Preview */}
          <div className="bg-[#FFFFFF] border-2 border-[#101214] rounded-[14px] p-5 shadow-[6px_6px_0_#D2D7D0]">
            <div className="flex items-center justify-between pb-3 mb-3.5 border-b border-dashed border-[#C5CBC3]">
              <div className="flex items-center gap-2">
                <Cpu size={15} weight="bold" className="text-[#D92B12]" />
                <span className="font-mono-tech text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#101214]">
                  LOCKED SPEC MANIFEST
                </span>
              </div>
              <span className="font-mono-tech text-[10.5px] font-bold uppercase text-[#687078]">
                COMMANDS REDACTED
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {GPU_TIERS.map((tier) => (
                <div
                  key={tier.tier}
                  className="flex items-center justify-between px-3 py-2.5 rounded-[8px] bg-[#F3F4F1] border border-[#D2D7D0]"
                >
                  <span className="font-display text-[14px] font-black text-[#101214]">
                    {tier.vramLabel} VRAM
                  </span>
                  <span className="font-mono-tech text-[11px] font-bold text-[#D92B12]">
                    {tier.countLabel}
                  </span>
                </div>
              ))}
              <div className="col-span-2 flex items-center justify-between px-3 py-2.5 rounded-[8px] bg-[#101214] text-[#FFFFFF]">
                <span className="font-mono-tech text-[11.5px] font-semibold">
                  Ollama · LM Studio · llama.cpp · Heretic · jailbreak-ai · ComfyUI · Stability Matrix
                </span>
                <span className="font-mono-tech text-[11px] font-bold text-[#D92B12] shrink-0 ml-2">
                  {CATALOG_STATS.appsAndTools} TOOLS
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: 2-Step Unlock Gate Card */}
        <div className="lg:col-span-6">
          <div className="bg-[#FFFFFF] border-2 border-[#101214] rounded-[16px] p-5 sm:p-7 shadow-[7px_7px_0_#101214]">
            <div className="flex items-center justify-between gap-3 mb-3">
              <div>
                <h2 className="font-display text-[24px] sm:text-[26px] font-black tracking-[-0.03em] leading-tight text-[#101214]">
                  Complete 2 Steps to Unlock
                </h2>
                <p className="text-[13.5px] font-medium text-[#4B525A] mt-1">
                  Follow {account.handle} and paste the post link to open all{' '}
                  {CATALOG_ENTRIES.length} models &amp; commands.
                </p>
              </div>
              <span
                className={`font-mono-tech text-[12px] font-bold px-3 py-1 rounded-[7px] border-2 shrink-0 ${
                  readyToUnlock
                    ? 'bg-[#D92B12] text-[#FFFFFF] border-[#101214]'
                    : 'bg-[#F3F4F1] text-[#101214] border-[#101214]'
                }`}
              >
                {completedSteps} / 2
              </span>
            </div>

            {/* 2-Step Progress Bar */}
            <div className="grid grid-cols-2 gap-2 mb-6" aria-hidden="true">
              {[1, 2].map((step) => (
                <div
                  key={step}
                  className={`h-2 rounded-full border border-[#101214] transition-colors duration-300 ${
                    completedSteps >= step ? 'bg-[#D92B12]' : 'bg-[#E9ECE6]'
                  }`}
                />
              ))}
            </div>

            <div className="space-y-4">
              {/* STEP 1: Follow @Forhanvv */}
              <div
                className={`rounded-[12px] border-2 p-4 transition-colors ${
                  followed
                    ? 'bg-[#FBE9E6]/50 border-[#D92B12]'
                    : 'bg-[#F3F4F1] border-[#101214]'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`font-mono-tech text-[11px] font-bold w-6 h-6 rounded-[6px] flex items-center justify-center shrink-0 border border-[#101214] ${
                        followed
                          ? 'bg-[#D92B12] text-[#FFFFFF]'
                          : 'bg-[#FFFFFF] text-[#101214]'
                      }`}
                    >
                      1
                    </span>

                    {account.avatar && (
                      <img
                        src={account.avatar}
                        alt={account.displayName}
                        width={44}
                        height={44}
                        className="w-[44px] h-[44px] rounded-full object-cover border-2 border-[#101214] shrink-0"
                      />
                    )}

                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-display text-[16px] font-black text-[#101214] truncate">
                          {account.displayName}
                        </span>
                        {account.verified && (
                          <SealCheck
                            size={16}
                            weight="fill"
                            className="text-[#D92B12] shrink-0"
                            aria-label="Verified"
                          />
                        )}
                      </div>
                      <div className="font-mono-tech text-[12px] font-semibold text-[#4B525A] truncate">
                        {account.handle}
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0">
                    <SakugaButton
                      variant="compact"
                      href={account.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      doneSignal={followDoneSignal}
                      isCopied={followed}
                      onClick={handleFollowClick}
                      className={
                        followed
                          ? '!bg-[#101214] !text-[#FFFFFF] !border-[#101214]'
                          : '!bg-[#FFFFFF] !text-[#101214]'
                      }
                      ariaLabel={`Follow ${account.handle} on X`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        {followed ? (
                          <>
                            <CheckCircle size={14} weight="fill" className="text-[#D92B12]" />
                            <span>Followed</span>
                          </>
                        ) : verifying ? (
                          <span>Verifying...</span>
                        ) : (
                          <>
                            <span>Follow</span>
                            <ArrowUpRight size={13} weight="bold" />
                          </>
                        )}
                      </span>
                    </SakugaButton>
                  </div>
                </div>
              </div>

              {/* STEP 2: Open Post & Paste Link */}
              <div
                className={`rounded-[12px] border-2 p-4 transition-colors ${
                  postCheck.valid
                    ? 'bg-[#FBE9E6]/50 border-[#D92B12]'
                    : 'bg-[#F3F4F1] border-[#101214]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
                  <label
                    htmlFor="post-link-input"
                    className="flex items-center gap-2.5 cursor-pointer"
                  >
                    <span
                      className={`font-mono-tech text-[11px] font-bold w-6 h-6 rounded-[6px] flex items-center justify-center shrink-0 border border-[#101214] ${
                        postCheck.valid
                          ? 'bg-[#D92B12] text-[#FFFFFF]'
                          : 'bg-[#FFFFFF] text-[#101214]'
                      }`}
                    >
                      2
                    </span>
                    <span className="font-display text-[15.5px] font-extrabold text-[#101214]">
                      Paste the X Post Link
                    </span>
                  </label>

                  <div className="flex items-center gap-2">
                    {postCheck.valid && (
                      <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] font-bold text-[#D92B12]">
                        <CheckCircle size={14} weight="fill" />
                        <span>Verified</span>
                      </span>
                    )}
                    <SakugaButton
                      variant="compact"
                      href={GATE_CONFIG.requiredPostUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        !postCheck.valid
                          ? '!bg-[#D92B12] !text-[#FFFFFF] !border-[#101214]'
                          : '!bg-[#FFFFFF] !text-[#101214]'
                      }
                      ariaLabel="Open the required X post to copy its link"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <span>Open Post</span>
                        <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                      </span>
                    </SakugaButton>
                  </div>
                </div>

                <div className="relative flex items-center">
                  <LinkSimple
                    size={16}
                    weight="bold"
                    className="absolute left-3.5 text-[#4B525A] pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="post-link-input"
                    type="url"
                    value={postUrl}
                    onChange={(e) => {
                      setPostUrl(e.target.value);
                      if (!touched) setTouched(true);
                    }}
                    onBlur={() => setTouched(true)}
                    placeholder="https://x.com/Forhanvv/status/..."
                    className="w-full bg-[#FFFFFF] border-2 border-[#101214] rounded-[9px] pl-10 pr-4 py-2.5 font-mono-tech text-[12.5px] text-[#101214] placeholder:text-[#687078] focus:outline-none focus:border-[#D92B12] transition-colors"
                  />
                </div>

                {touched && !postCheck.valid && postCheck.reason ? (
                  <p className="flex items-center gap-1.5 text-[12px] font-semibold text-[#D92B12] mt-2 mb-0">
                    <WarningCircle size={14} weight="bold" className="shrink-0" />
                    <span>{postCheck.reason}</span>
                  </p>
                ) : (
                  <p className="text-[12px] font-medium text-[#4B525A] mt-2 mb-0">
                    Click &ldquo;Open Post&rdquo; above, copy the post link, and paste it here.
                  </p>
                )}
              </div>
            </div>

            {/* UNLOCK CTA (Sakuga Primary Button) */}
            <div className="mt-6">
              <SakugaButton
                variant="primary"
                fullWidth
                disabled={!readyToUnlock}
                onClick={handleUnlockClick}
                ariaLabel={`Unlock all ${CATALOG_ENTRIES.length} models and apps`}
              >
                <span className="inline-flex items-center gap-2">
                  {readyToUnlock ? (
                    <LockKeyOpen size={18} weight="bold" />
                  ) : (
                    <LockKey size={18} weight="bold" />
                  )}
                  <span>
                    {readyToUnlock
                      ? `Unlock All ${CATALOG_ENTRIES.length} Models & Apps`
                      : `Complete ${2 - completedSteps} More Step${2 - completedSteps === 1 ? '' : 's'} to Unlock`}
                  </span>
                </span>
              </SakugaButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

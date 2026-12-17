import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  Cpu,
  Info,
  MagnifyingGlass,
  SealCheck,
  X,
} from '@phosphor-icons/react';
import {
  CATALOG_ENTRIES,
  CATALOG_STATS,
  FILTER_DEFINITIONS,
  GPU_TIERS,
  MODEL_TICKER_NAMES,
  SITE_META,
  matchesFilter,
  type FilterKey,
} from './data/catalog';
import { setSakugaVfxEnabled, Spring, at, subscribeFrame, ticks } from './lib/sakugaFx';
import { SakugaButton } from './components/SakugaButton';
import { SakugaToggle } from './components/SakugaToggle';
import { LiveTerminalDemo } from './components/LiveTerminalDemo';
import { GpuTierPad } from './components/GpuTierPad';
import { CatalogCard } from './components/CatalogCard';
import { CreditSection } from './components/CreditSection';
import { CoinCaBanner } from './components/CoinCaBanner';
import { PlaybookSection } from './components/PlaybookSection';
import { PcSpecScanner } from './components/PcSpecScanner';
import { OnChainProofSection } from './components/OnChainProofSection';
import { UnlockGate } from './components/UnlockGate';
import { GATE_CONFIG } from './config/gateConfig';

interface FilterPillProps {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}

function FilterPill({ label, count, active, onClick }: FilterPillProps) {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const sRef = useRef(new Spring(1, 520, 15));

  useEffect(() => {
    const el = btnRef.current;
    if (!el) return;
    const s = sRef.current;
    return subscribeFrame((dt) => {
      const y = s.step(dt);
      const still = Math.abs(y - 1) < 0.001 && Math.abs(s.v) < 0.01;
      el.style.transform = still
        ? ''
        : `scale(${(1 + (1 - y) * 0.16).toFixed(4)}, ${y.toFixed(4)})`;
    });
  }, []);

  const handleClick = () => {
    const s = sRef.current;
    s.x = Math.min(s.x, 0.82);
    s.v += 4;
    if (btnRef.current) {
      const c = at(btnRef.current, 1, 0);
      ticks(c.x - 4, c.y - 2, { dir: -1.0, n: 3, r: 4, len: 11, fan: 0.36, life: 0.38 });
    }
    onClick();
  };

  return (
    <button
      ref={btnRef}
      type="button"
      aria-pressed={active}
      onPointerDown={() => {
        sRef.current.to = 0.82;
      }}
      onPointerUp={() => {
        sRef.current.to = 1;
      }}
      onPointerLeave={() => {
        sRef.current.to = 1;
      }}
      onPointerCancel={() => {
        sRef.current.to = 1;
      }}
      onClick={handleClick}
      className={`inline-flex items-center gap-2 shrink-0 px-3.5 py-2 rounded-[9px] border-2 font-mono-tech text-[12px] font-bold tracking-[0.02em] cursor-pointer transition-colors will-change-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D92B12] ${
        active
          ? 'bg-[#101214] text-[#FFFFFF] border-[#101214] shadow-[3px_3px_0_#D92B12]'
          : 'bg-[#FFFFFF] text-[#101214] border-[#101214] shadow-[3px_3px_0_#D2D7D0] hover:bg-[#F3F4F1] hover:shadow-[3px_3px_0_#101214]'
      }`}
    >
      <span>{label}</span>
      <span
        className={`px-1.5 py-0.5 rounded-[4px] text-[10.5px] leading-none ${
          active ? 'bg-[#D92B12] text-[#FFFFFF]' : 'bg-[#E9ECE6] text-[#4B525A]'
        }`}
      >
        {count}
      </span>
    </button>
  );
}

export default function App() {
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return localStorage.getItem(GATE_CONFIG.storageKey) === 'true';
    } catch {
      return false;
    }
  });
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [vfxEnabled, setVfxEnabled] = useState(true);
  const [showAllGuides, setShowAllGuides] = useState(false);

  const handleUnlock = () => {
    try {
      localStorage.setItem(GATE_CONFIG.storageKey, 'true');
    } catch {
      // ignore storage errors
    }
    setUnlocked(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    setSakugaVfxEnabled(vfxEnabled);
  }, [vfxEnabled]);

  const is8gbMode = activeFilter === 't8';
  const isModelsOnly = activeFilter === 'model';

  const visibleEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOG_ENTRIES.filter((entry) => {
      if (!matchesFilter(entry, activeFilter)) return false;
      if (!q) return true;
      const hay = `${entry.code} ${entry.name} ${entry.author} ${entry.host} ${entry.kindLabel} ${entry.summary} ${entry.needs} ${entry.command}`.toLowerCase();
      return hay.includes(q);
    });
  }, [activeFilter, searchQuery]);

  const jumpToListWithFilter = (filter: FilterKey, delayMs = 240) => {
    setActiveFilter(filter);
    window.setTimeout(() => {
      const listEl = document.getElementById('list');
      if (listEl) {
        listEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, delayMs);
  };

  const handleToggle8gb = (checked: boolean) => {
    setActiveFilter(checked ? 't8' : 'all');
  };

  const handleToggleModelsOnly = (checked: boolean) => {
    setActiveFilter(checked ? 'model' : 'all');
  };

  return (
    <div id="top" className="min-h-[100dvh] flex flex-col overflow-x-clip">
      {/* Top Single-Line Navigation Bar (<= 68px height) */}
      <header className="sticky top-0 z-30 h-[64px] bg-[#F3F4F1]/95 backdrop-blur-md border-b-2 border-[#101214]">
        <div className="max-w-[1260px] mx-auto h-full px-3 sm:px-7 flex items-center justify-between gap-2 sm:gap-4">
          <a
            href="#top"
            className="inline-flex items-center gap-2 sm:gap-2.5 text-[#101214] no-underline group shrink-0 min-w-0"
          >
            <img
              src="./logo.jpg"
              alt="Uncensored AI PC logo"
              width={32}
              height={32}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-[8px] object-cover border-2 border-[#101214] shadow-[2px_2px_0_#D92B12] shrink-0"
            />
            <span className="font-display text-[13.5px] sm:text-[16px] font-black uppercase tracking-[-0.02em] truncate">
              {SITE_META.brand}
            </span>
          </a>

          <div className="flex items-center gap-2 sm:gap-5 shrink-0">
            {unlocked && (
              <a
                href="#scanner"
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-[8px] bg-[#16A34A] hover:bg-[#15803D] text-[#FFFFFF] border-2 border-[#101214] shadow-[2px_2px_0_#101214] font-mono-tech text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.05em] no-underline transition-colors shrink-0"
              >
                <span className="w-2 h-2 rounded-full bg-[#DCFCE7] inline-block animate-pulse" />
                <span className="sm:hidden">Scan PC</span>
                <span className="hidden sm:inline">Scan My PC</span>
              </a>
            )}
            <div className="hidden md:flex items-center gap-4 font-mono-tech text-[11.5px] font-semibold uppercase tracking-[0.05em] text-[#4B525A]">
              <span>{CATALOG_STATS.total} picks</span>
              <span className="text-[#C5CBC3]">/</span>
              <a
                href="#guides"
                className="text-[#101214] hover:text-[#D92B12] transition-colors no-underline font-bold"
              >
                Playbook &amp; Guides
              </a>
              <span className="text-[#C5CBC3]">/</span>
              <a
                href="#onchain"
                className="text-[#15803D] hover:text-[#101214] transition-colors no-underline font-bold"
              >
                On-Chain Proof
              </a>
              <span className="text-[#C5CBC3]">/</span>
              <span className="inline-flex items-center gap-1.5 text-[#101214]">
                <span className="w-2 h-2 rounded-full bg-[#D92B12] inline-block" />
                Checked {SITE_META.checkedDate}
              </span>
            </div>

            <a
              href={SITE_META.credit.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Credit ${SITE_META.credit.handle}`}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-1 rounded-full bg-[#FFFFFF] border-2 border-[#101214] shadow-[2px_2px_0_#D2D7D0] hover:shadow-[2px_2px_0_#D92B12] transition-shadow no-underline shrink-0"
            >
              <img
                src={SITE_META.credit.avatarSrc}
                alt={SITE_META.credit.displayName}
                width={22}
                height={22}
                className="w-[22px] h-[22px] rounded-full object-cover border border-[#101214]"
              />
              <span className="hidden sm:inline font-mono-tech text-[11.5px] font-bold text-[#101214]">
                {SITE_META.credit.handle}
              </span>
              <SealCheck size={14} weight="fill" className="text-[#D92B12]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* OFFICIAL COIN / CA STRIP */}
        <CoinCaBanner />

        {!unlocked ? (
          <UnlockGate onUnlock={handleUnlock} />
        ) : (
        <>
        {/* HERO SECTION — Fits cleanly in 1440x900 desktop viewport */}
        <section className="max-w-[1260px] mx-auto px-4 sm:px-7 pt-6 sm:pt-8 lg:pt-9 pb-10 sm:pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Value Prop + Sakuga CTAs + Hardware Stats */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              {/* Single Page Eyebrow */}
              <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-[6px] bg-[#FFFFFF] border-2 border-[#101214] shadow-[3px_3px_0_#D2D7D0] mb-5">
                <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.12em] text-[#D92B12]">
                  &gt;
                </span>
                <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.1em] text-[#101214]">
                  local / open weight / no account
                </span>
              </div>

              <h1 className="font-display text-[44px] sm:text-[54px] lg:text-[62px] font-black tracking-[-0.04em] leading-[0.96] text-[#101214] mb-5">
                Uncensored AI
                <br />
                for your PC
              </h1>

              <p className="text-[16px] sm:text-[17px] font-medium leading-[1.58] text-[#4B525A] max-w-[48ch] mb-7">
                {SITE_META.lede}
              </p>

              {/* Hero Sakuga Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <SakugaButton
                  variant="primary"
                  onClick={() => {
                    window.setTimeout(() => {
                      document.getElementById('list')?.scrollIntoView({ behavior: 'smooth' });
                    }, 520);
                  }}
                >
                  <span className="inline-flex items-center gap-2">
                    <span>See the list</span>
                    <ArrowDown size={17} weight="bold" aria-hidden="true" />
                  </span>
                </SakugaButton>

                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('scanner')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-[10px] bg-[#16A34A] hover:bg-[#15803D] text-[#FFFFFF] border-2 border-[#101214] shadow-[4px_4px_0_#101214] font-display text-[14.5px] font-black tracking-[-0.01em] cursor-pointer transition-colors"
                >
                  <Cpu size={17} weight="bold" aria-hidden="true" />
                  <span>Scan My PC</span>
                </button>

                <SakugaButton
                  variant="secondary"
                  onClick={() => {
                    document.getElementById('guides')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Beginner Playbook
                </SakugaButton>
              </div>

              {/* 3-Block Architectural Spec Telemetry Strip */}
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
            </div>

            {/* Right Column: Machined Terminal Console + Interactive GPU Deck with Sakuga Toggle */}
            <div className="lg:col-span-6 space-y-4">
              <LiveTerminalDemo />

              {/* Hardware VRAM Selector Module */}
              <div className="bg-[#FFFFFF] border-2 border-[#101214] rounded-[14px] p-4 sm:p-5 shadow-[6px_6px_0_#D2D7D0]">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 mb-3.5 border-b border-dashed border-[#C5CBC3]">
                  <div>
                    <div className="font-mono-tech text-[11.5px] font-bold uppercase tracking-[0.09em] text-[#101214]">
                      WHAT FITS YOUR GPU
                    </div>
                    <div className="font-mono-tech text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#687078]">
                      TAP A TIER TO FILTER
                    </div>
                  </div>

                  {/* Hero Sakuga Toggle: instant 8 GB VRAM Safe Filter */}
                  <div className="pt-1">
                    <SakugaToggle
                      checked={is8gbMode}
                      onChange={handleToggle8gb}
                      label="≤ 8 GB ONLY"
                      size="sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {GPU_TIERS.map((opt) => (
                    <GpuTierPad
                      key={opt.tier}
                      option={opt}
                      active={activeFilter === opt.filterKey}
                      onSelect={() => jumpToListWithFilter(opt.filterKey)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE TICKER (Single marquee on page) */}
        <div
          aria-hidden="true"
          className="border-y-2 border-[#101214] bg-[#101214] text-[#F3F4F1] py-3 overflow-hidden select-none"
        >
          <div className="ticker-track font-mono-tech text-[12px] font-semibold tracking-[0.08em]">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center shrink-0">
                {MODEL_TICKER_NAMES.map((name) => (
                  <span key={`${dup}-${name}`} className="inline-flex items-center">
                    <span className="px-4 whitespace-nowrap">{name}</span>
                    <span className="text-[#D92B12] font-bold">//</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* GREEN PC SPEC SCANNER & MODEL SPEED MATCHER (#scanner) */}
        <PcSpecScanner
          onApplyTierFilter={(filterKey) => {
            setActiveFilter(filterKey);
            setSearchQuery('');
            document.getElementById('list')?.scrollIntoView({ behavior: 'smooth' });
          }}
          onJumpToEntry={(code) => {
            setActiveFilter('all');
            setSearchQuery('');
            window.setTimeout(() => {
              document.getElementById(`pick-${code}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 80);
          }}
        />

        {/* CATALOG SECTION (#list) */}
        <section
          id="list"
          className="max-w-[1260px] mx-auto px-4 sm:px-7 pt-12 sm:pt-16 pb-14 scroll-mt-[72px]"
        >
          {/* List Heading + Sakuga Toggle Control Strip */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6">
            <div>
              <div className="flex items-baseline gap-4 flex-wrap">
                <h2 className="font-display text-[36px] sm:text-[42px] font-black tracking-[-0.035em] leading-none text-[#101214]">
                  The list
                </h2>
                <span className="font-mono-tech text-[13px] font-bold uppercase tracking-[0.06em] px-2.5 py-1 rounded-[6px] bg-[#FFFFFF] border-2 border-[#101214] text-[#101214]">
                  {visibleEntries.length} of {CATALOG_ENTRIES.length} shown
                </span>
              </div>
            </div>

            {/* Tactile Sakuga Switches + Instant Search */}
            <div className="flex flex-wrap items-center gap-5 sm:gap-6">
              <SakugaToggle
                checked={showAllGuides}
                onChange={setShowAllGuides}
                label="Install guides"
                caption={showAllGuides ? `All ${CATALOG_STATS.total} open` : 'New to code?'}
                size="sm"
              />

              <SakugaToggle
                checked={isModelsOnly}
                onChange={handleToggleModelsOnly}
                label="Models only"
                caption={`Hide ${CATALOG_STATS.appsAndTools} apps`}
                size="sm"
              />

              <SakugaToggle
                checked={vfxEnabled}
                onChange={setVfxEnabled}
                label="Sakuga VFX"
                caption={vfxEnabled ? 'Anime impact ON' : 'Springs only'}
                size="sm"
              />

              {/* Accessible Inline Search Input */}
              <div className="w-full sm:w-[250px]">
                <label
                  htmlFor="catalog-search"
                  className="block font-mono-tech text-[10px] font-bold uppercase tracking-[0.1em] text-[#4B525A] mb-1"
                >
                  Search catalog
                </label>
                <div className="relative flex items-center">
                  <MagnifyingGlass
                    size={15}
                    weight="bold"
                    className="absolute left-3 text-[#4B525A] pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="catalog-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Qwen, DeepSeek, Chroma, Wan..."
                    className="w-full bg-[#FFFFFF] border-2 border-[#101214] rounded-[9px] pl-9 pr-8 py-1.5 text-[13.5px] font-medium text-[#101214] placeholder:text-[#687078] shadow-[3px_3px_0_#D2D7D0] focus:outline-none focus:border-[#D92B12] focus:shadow-[3px_3px_0_#D92B12] transition-shadow"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 text-[#4B525A] hover:text-[#101214] bg-transparent border-0 p-0.5 cursor-pointer"
                    >
                      <X size={14} weight="bold" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Sticky Filter Pill Bar */}
          <div className="sticky top-[64px] z-20 -mx-4 sm:-mx-7 px-4 sm:px-7 py-3 mb-7 bg-[#F3F4F1]/95 backdrop-blur-md border-y border-[#D2D7D0]">
            <div
              role="group"
              aria-label="Filter models and runners"
              className="flex items-center gap-2.5 overflow-x-auto pb-1 cmd-scroll"
            >
              {FILTER_DEFINITIONS.map((def) => (
                <FilterPill
                  key={def.key}
                  label={def.label}
                  count={def.count}
                  active={activeFilter === def.key}
                  onClick={() => setActiveFilter(def.key)}
                />
              ))}
            </div>
          </div>

          {/* 2-Column Catalog Card Grid */}
          {visibleEntries.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
              {visibleEntries.map((entry, idx) => (
                <CatalogCard
                  key={entry.id}
                  entry={entry}
                  index={idx}
                  forceGuideOpen={showAllGuides}
                />
              ))}
            </div>
          ) : (
            <div className="bg-[#FFFFFF] border-2 border-dashed border-[#101214] rounded-[14px] p-10 text-center">
              <p className="font-display text-[22px] font-extrabold text-[#101214] mb-2">
                No matching models or tools
              </p>
              <p className="text-[14.5px] text-[#4B525A] mb-6">
                Nothing matched &ldquo;{searchQuery}&rdquo; under the current filter. Reset to see all{' '}
                {CATALOG_STATS.total} picks.
              </p>
              <SakugaButton
                variant="secondary"
                onClick={() => {
                  setActiveFilter('all');
                  setSearchQuery('');
                }}
              >
                Reset filters
              </SakugaButton>
            </div>
          )}

          {/* HOW TO READ Technical Note */}
          <aside className="mt-10 bg-[#FFFFFF] border-2 border-dashed border-[#101214] rounded-[14px] p-5 sm:p-6 flex flex-col sm:flex-row items-start gap-4">
            <div className="inline-flex items-center gap-2 shrink-0 px-3 py-1 rounded-[6px] bg-[#101214] text-[#FFFFFF] font-mono-tech text-[11px] font-bold uppercase tracking-[0.1em]">
              <Info size={14} weight="bold" className="text-[#D92B12]" aria-hidden="true" />
              <span>{SITE_META.noteTitle}</span>
            </div>
            <p className="text-[14.5px] font-medium leading-[1.6] text-[#2B3036] m-0">
              {SITE_META.noteBody}
            </p>
          </aside>
        </section>

        {/* INTERACTIVE LOCAL UNCENSORED AI PLAYBOOK & FIELD GUIDES */}
        <PlaybookSection onSelectFilter={(filter) => setActiveFilter(filter)} />

        {/* ON-CHAIN PROOF & ARWEAVE MANIFEST TRACKER (#onchain) */}
        <OnChainProofSection />

        {/* Curator Credit Card for awful (@itsawful911) */}
        <section className="max-w-[1260px] mx-auto px-4 sm:px-7 pb-14">
          <CreditSection />
        </section>
        </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-[#101214] bg-[#FFFFFF]">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-7 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono-tech text-[12px] font-medium text-[#4B525A] m-0">
            {SITE_META.legal}
          </p>

          <div className="flex flex-wrap items-center gap-4 font-mono-tech text-[12px] font-semibold">
            <a
              href="https://turbo-gateway.com/vuIBDYPxz4jGLyd2HmT_OjbxPxZSvQ0iy2DJL8aU7PA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#101214] text-[#FFFFFF] hover:bg-[#16A34A] transition-colors no-underline"
              title="Permanent censorship-resistant Arweave Mainnet mirror (SHA-256: e2e69c9b6e21263b7423b83031fa9f3e97a22006237a84d7250f4a4f44fdac5d)"
            >
              <span className="w-2 h-2 rounded-full bg-[#4ADE80] inline-block" />
              <span>Arweave Mirror (Permanent)</span>
            </a>
            <a
              href="https://turbo-gateway.com/psru7qLM323Sa8BHNUNuqRGQAVqHmA2vWAH7oNecwcU"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#101214] hover:text-[#16A34A] transition-colors no-underline"
            >
              On-Chain Manifest (SHA-256)
            </a>
            <span className="hidden sm:inline text-[#C5CBC3]" aria-hidden="true">
              /
            </span>
            <a
              href={SITE_META.credit.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#101214] hover:text-[#D92B12] transition-colors no-underline"
            >
              Credit: {SITE_META.credit.displayName} ({SITE_META.credit.handle})
            </a>
            <span className="hidden sm:inline text-[#C5CBC3]" aria-hidden="true">
              /
            </span>
            <a
              href="https://sakuga-vfx.vercel.app/gallery/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#687078] hover:text-[#101214] transition-colors no-underline"
            >
              VFX style: Sakuga VFX
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

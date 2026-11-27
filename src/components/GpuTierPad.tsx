import { useEffect, useRef } from 'react';
import type { GpuTierOption } from '../data/catalog';
import { Spring, at, subscribeFrame, ticks } from '../lib/sakugaFx';

interface GpuTierPadProps {
  option: GpuTierOption;
  active: boolean;
  onSelect: () => void;
}

export function GpuTierPad({ option, active, onSelect }: GpuTierPadProps) {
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
        : `scale(${(1 + (1 - y) * 0.2).toFixed(4)}, ${y.toFixed(4)})`;
    });
  }, []);

  const handleClick = () => {
    const s = sRef.current;
    s.x = Math.min(s.x, 0.8);
    s.v += 4.2;
    if (btnRef.current) {
      const c = at(btnRef.current, 1, 0);
      ticks(c.x - 4, c.y - 2, { dir: -1.0, n: 3, r: 4, len: 13, fan: 0.36, life: 0.42 });
    }
    onSelect();
  };

  return (
    <button
      ref={btnRef}
      type="button"
      aria-pressed={active}
      onPointerDown={() => {
        sRef.current.to = 0.78;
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
      className={`group text-left rounded-[10px] border-2 px-3 py-2.5 cursor-pointer transition-colors will-change-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D92B12] ${
        active
          ? 'bg-[#101214] text-[#FFFFFF] border-[#101214] shadow-[3px_3px_0_#D92B12]'
          : 'bg-[#F3F4F1] text-[#101214] border-[#101214] shadow-[3px_3px_0_#D2D7D0] hover:bg-[#FFFFFF] hover:shadow-[3px_3px_0_#101214]'
      }`}
    >
      <div className="font-display text-[17px] font-black tracking-[-0.02em] leading-none">
        {option.vramLabel}
      </div>
      <div
        className={`font-mono-tech text-[10.5px] font-medium mt-1 ${
          active ? 'text-[#C6CDD4]' : 'text-[#4B525A]'
        }`}
      >
        {option.countLabel}
      </div>
      <div className="grid grid-cols-4 gap-1 mt-2.5" aria-hidden="true">
        {[1, 2, 3, 4].map((seg) => {
          const lit = seg <= option.bars;
          return (
            <span
              key={seg}
              className={`h-1.5 rounded-[2px] border ${
                active
                  ? lit
                    ? 'bg-[#D92B12] border-[#D92B12]'
                    : 'bg-[#252A30] border-[#383F47]'
                  : lit
                    ? 'bg-[#D92B12] border-[#101214]'
                    : 'bg-[#DDE1DA] border-[#B6BEB4]'
              }`}
            />
          );
        })}
      </div>
    </button>
  );
}

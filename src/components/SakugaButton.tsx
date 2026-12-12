import React, { useEffect, useRef } from 'react';
import {
  Spring,
  at,
  burst,
  createBackLayer,
  donut,
  isSakugaCalm,
  kira,
  later,
  lines,
  puff,
  removeBackLayer,
  rnd,
  sfx,
  shards,
  subscribeFrame,
  ticks,
  wob,
  type CanvasLayer,
} from '../lib/sakugaFx';

export type SakugaButtonVariant = 'primary' | 'secondary' | 'compact' | 'copy';

export interface SakugaButtonProps {
  children: React.ReactNode;
  variant?: SakugaButtonVariant;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  className?: string;
  title?: string;
  ariaLabel?: string;
  ariaPressed?: boolean;
  disabled?: boolean;
  /** When incremented or changed to truthy, plays Sakuga done() checkmark + kira sparkle */
  doneSignal?: number;
  /** Label shown inside button when copied/active */
  isCopied?: boolean;
  /** Play manga SFX on primary click (default true for primary) */
  playSfx?: boolean;
  fullWidth?: boolean;
}

export function SakugaButton({
  children,
  variant = 'primary',
  href,
  target,
  rel,
  onClick,
  className = '',
  title,
  ariaLabel,
  ariaPressed,
  disabled = false,
  doneSignal = 0,
  isCopied = false,
  playSfx = true,
  fullWidth = false,
}: SakugaButtonProps) {
  const controlRef = useRef<HTMLElement | null>(null);
  const backCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const backLayerRef = useRef<CanvasLayer | null>(null);

  // Damped spring state outside React render cycle
  const springsRef = useRef({
    s: new Spring(1, 520, 15),
    pop: new Spring(1, 300, 12),
    tilt: new Spring(0, 260, 10),
    ok: new Spring(0, 420, 14),
    seq: 0,
  });

  const isPrimary = variant === 'primary';
  const isCopy = variant === 'copy';
  const hasBackLayer = isPrimary || isCopy;
  const low = isPrimary ? 0.5 : isCopy ? 0.62 : 0.74;
  const wide = isPrimary ? 0.24 : 0.28;

  useEffect(() => {
    if (hasBackLayer && backCanvasRef.current) {
      backLayerRef.current = createBackLayer(backCanvasRef.current);
    }
    return () => {
      if (backLayerRef.current) {
        removeBackLayer(backLayerRef.current);
        backLayerRef.current = null;
      }
    };
  }, [hasBackLayer]);

  useEffect(() => {
    const el = controlRef.current;
    if (!el) return;

    const sp = springsRef.current;
    const unsubscribe = subscribeFrame((dt) => {
      const y = sp.s.step(dt);
      const p = sp.pop.step(dt);
      const r = sp.tilt.step(dt);
      const still =
        Math.abs(y - 1) < 0.001 &&
        Math.abs(sp.s.v) < 0.01 &&
        Math.abs(p - 1) < 0.001 &&
        Math.abs(r) < 0.02;

      el.style.transform = still
        ? ''
        : `rotate(${r.toFixed(2)}deg) scale(${((1 + (1 - y) * wide) * p).toFixed(4)}, ${(y * p).toFixed(4)})`;

      if (isPrimary || isCopy) {
        const okVal = Math.max(0, sp.ok.step(dt));
        el.style.setProperty('--ok', okVal.toFixed(3));
      }
    });

    return unsubscribe;
  }, [isPrimary, isCopy, wide]);

  // Trigger Sakuga done() checkmark + 4-point kira glint
  useEffect(() => {
    if (!doneSignal || !controlRef.current) return;
    const el = controlRef.current;
    const sp = springsRef.current;
    const n = sp.seq;
    sp.ok.to = 1;
    const q = at(el, 1, 0);
    kira(q.x - 10, q.y + 2, { r: isCopy ? 12 : 15, life: 0.9 });
    ticks(q.x - 2, q.y - 8, { dir: -0.8, n: 2, r: 5, len: 11 });
    later(1800, () => {
      if (n === sp.seq) sp.ok.to = 0;
    });
  }, [doneSignal, isCopy]);

  const handlePointerDown = () => {
    if (disabled || !controlRef.current) return;
    const el = controlRef.current;
    const sp = springsRef.current;
    sp.s.to = low;

    if (isPrimary) {
      const c = at(el);
      ticks(c.x, c.y - c.h / 2 - 6, { dir: -Math.PI / 2, n: 3, r: 4, len: 14, fan: 0.5 });
      wob(c.x - c.w / 2 - 6, c.y, { dir: -1, r: 10, life: 0.3 });
      wob(c.x + c.w / 2 + 6, c.y, { dir: 1, r: 10, life: 0.3 });
      lines(c.x, c.y + c.h / 2 + 10, { n: 3, dir: 0, len: 16, spread: 0.1, life: 0.25 });
    } else if (isCopy) {
      const c = at(el);
      ticks(c.x, c.y - c.h / 2 - 4, { dir: -Math.PI / 2, n: 3, r: 3, len: 9, fan: 0.5, life: 0.32 });
    }
  };

  const handleRelease = () => {
    springsRef.current.s.to = 1;
  };

  const triggerImpact = () => {
    const el = controlRef.current;
    if (!el) return;
    const sp = springsRef.current;
    const n = ++sp.seq;

    if (isPrimary) {
      sp.ok.to = 0;
      sp.ok.x = 0;
      sp.s.x = Math.min(sp.s.x, 0.6);
      sp.pop.x = 1.24;
      sp.tilt.x = -5;

      if (!isSakugaCalm()) {
        el.classList.add('inv');
        later(190, () => el.classList.remove('inv'));
      }

      const c = at(el);
      burst(c.x, c.y, { r: 94, spikes: 17, life: 0.48, layer: backLayerRef.current ?? undefined });
      shards(c.x, c.y, { n: 11, speed: 250, size: 8.5, life: 0.92, arc: 6.28, grav: 300 });
      for (const [dx, dy] of [
        [-1, -0.5],
        [1, -1],
        [-1, 0.9],
        [1, 1],
      ]) {
        puff(c.x + dx * (c.w / 2 + 6), c.y + dy * 24, {
          size: rnd(11, 15),
          n: 5,
          vx: dx * 44,
          vy: dy * 28 - 6,
          life: rnd(0.72, 1.0),
        });
      }
      if (playSfx) {
        sfx('don', c.x + 10, c.y - 76, { size: 156, rot: -0.12, life: 1.0 });
      }
      ticks(c.x - 88, c.y - 62, { dir: -2.4, n: 2, r: 4, len: 20, life: 0.45 });
      ticks(c.x + 98, c.y - 54, { dir: -0.7, n: 2, r: 4, len: 20, life: 0.45 });

      later(200, () => {
        if (n !== sp.seq) return;
        sp.s.x = 1.22;
        wob(c.x - c.w / 2 - 8, c.y, { dir: -1 });
        wob(c.x + c.w / 2 + 8, c.y, { dir: 1 });
        donut(c.x + 6, c.y - 42, { r: 28, vx: 22, vy: -50, life: 1.2 });
        later(90, () => donut(c.x + 50, c.y - 48, { r: 17, vx: 34, vy: -38, life: 1.05 }));
        later(170, () => donut(c.x + 80, c.y - 44, { r: 10, vx: 40, vy: -28, life: 0.9 }));
        shards(c.x - 28, c.y + 28, { n: 2, speed: 20, size: 5.5, dir: Math.PI / 2, arc: 1, grav: 380 });
        shards(c.x + 32, c.y + 28, { n: 2, speed: 20, size: 5.5, dir: Math.PI / 2, arc: 1, grav: 380 });
      });
    } else if (isCopy) {
      sp.s.x = Math.min(sp.s.x, 0.68);
      sp.pop.x = 1.18;
      sp.tilt.x = -3.5;

      if (!isSakugaCalm()) {
        el.classList.add('inv');
        later(150, () => el.classList.remove('inv'));
      }

      const c = at(el);
      burst(c.x, c.y, { r: 52, spikes: 13, life: 0.36, layer: backLayerRef.current ?? undefined });
      shards(c.x, c.y, { n: 6, speed: 185, size: 6, life: 0.65, arc: 6.28, grav: 320 });
      puff(c.x - c.w / 2 - 4, c.y - 10, { size: 9, n: 4, vx: -28, vy: -18, life: 0.6 });
      puff(c.x + c.w / 2 + 4, c.y - 10, { size: 9, n: 4, vx: 28, vy: -18, life: 0.6 });
      ticks(c.x + c.w / 2 + 2, c.y - c.h / 2 - 2, { dir: -0.95, n: 3, r: 4, len: 14, fan: 0.4, life: 0.42 });

      later(160, () => {
        if (n !== sp.seq) return;
        sp.s.x = 1.16;
        donut(c.x + 4, c.y - 26, { r: 15, vx: 18, vy: -36, life: 0.85 });
      });
    } else {
      // Secondary & Compact Sakuga Button: exact bounce + 3 corner accent wedges
      sp.s.x = Math.min(sp.s.x, 0.8);
      sp.s.v += 4.2;
      const c = at(el, 1, 0);
      ticks(c.x - 6, c.y - 3, { dir: -1.05, n: 3, r: 5, len: 16, fan: 0.36, life: 0.48 });
      if (isCopied) {
        kira(c.x - 4, c.y - 2, { r: 11, life: 0.7 });
      }
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    if (disabled) {
      e.preventDefault();
      return;
    }
    triggerImpact();
    onClick?.(e);
  };

  const variantClass =
    variant === 'primary'
      ? 'sakuga-btn--primary'
      : variant === 'secondary'
        ? 'sakuga-btn--secondary'
        : variant === 'copy'
          ? `sakuga-btn--copy${isCopied ? ' is-copied' : ''}`
          : 'sakuga-btn--compact';

  const content = (
    <>
      <span>{children}</span>
      {(isPrimary || isCopy) && (
        <svg className="sakuga-ok" viewBox="0 0 24 18" aria-hidden="true">
          <path d="M3 9.5l6 6L21 2.5" />
        </svg>
      )}
    </>
  );

  return (
    <span className={`sakuga-wrap ${fullWidth ? 'w-full' : ''}`}>
      {hasBackLayer && <canvas ref={backCanvasRef} className="sakuga-back" aria-hidden="true" />}
      {href ? (
        <a
          ref={(node) => {
            controlRef.current = node;
          }}
          href={href}
          target={target}
          rel={rel}
          title={title}
          aria-label={ariaLabel}
          onPointerDown={handlePointerDown}
          onPointerUp={handleRelease}
          onPointerLeave={handleRelease}
          onPointerCancel={handleRelease}
          onBlur={handleRelease}
          onClick={handleClick}
          className={`sakuga-btn ${variantClass} ${fullWidth ? 'w-full' : ''} ${className}`}
        >
          {content}
        </a>
      ) : (
        <button
          ref={(node) => {
            controlRef.current = node;
          }}
          type="button"
          title={title}
          aria-label={ariaLabel}
          aria-pressed={ariaPressed}
          disabled={disabled}
          onPointerDown={handlePointerDown}
          onPointerUp={handleRelease}
          onPointerLeave={handleRelease}
          onPointerCancel={handleRelease}
          onBlur={handleRelease}
          onClick={handleClick}
          className={`sakuga-btn ${variantClass} ${fullWidth ? 'w-full' : ''} ${className}`}
        >
          {content}
        </button>
      )}
    </span>
  );
}

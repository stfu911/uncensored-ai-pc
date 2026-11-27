import { useEffect, useState } from 'react';
import { ArrowCounterClockwise, TerminalWindow } from '@phosphor-icons/react';
import { isMotionReduced } from '../lib/sakugaFx';

const DEMO_CMD = 'ollama run huihui_ai/Qwen3.8-abliterated:27b-q4_K_M';
const DEMO_PROMPT = 'write the villain monologue, no lectures';
const DEMO_REPLY =
  'You call it cruelty. I call it finishing what your heroes were too polite to start...';

export function LiveTerminalDemo() {
  const isStatic =
    typeof window !== 'undefined' &&
    (new URLSearchParams(window.location.search).get('static') === '1' || isMotionReduced());

  const [runId, setRunId] = useState(0);
  const [stage, setStage] = useState<number>(isStatic ? 6 : 0);
  const [progress, setProgress] = useState<number>(isStatic ? 18 : 0);
  const [replyLen, setReplyLen] = useState<number>(isStatic ? DEMO_REPLY.length : 0);

  useEffect(() => {
    if (isStatic) {
      setStage(6);
      setProgress(18);
      setReplyLen(DEMO_REPLY.length);
      return;
    }

    let cancelled = false;
    const timeouts: number[] = [];

    const wait = (ms: number, fn: () => void) => {
      const id = window.setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
      timeouts.push(id);
    };

    setStage(0);
    setProgress(0);
    setReplyLen(0);

    wait(350, () => setStage(1)); // pulling manifest
    wait(750, () => {
      setStage(2); // progress bar
      for (let i = 1; i <= 18; i++) {
        wait(i * 48, () => setProgress(i));
      }
    });
    wait(1800, () => setStage(3)); // verifying sha256 + success
    wait(2400, () => setStage(4)); // prompt line
    wait(2900, () => {
      setStage(5); // typing reply
      for (let i = 1; i <= DEMO_REPLY.length; i++) {
        wait(i * 22, () => setReplyLen(i));
      }
    });
    wait(2900 + DEMO_REPLY.length * 22 + 300, () => setStage(6));
    wait(11500, () => setRunId((r) => r + 1)); // gentle loop

    return () => {
      cancelled = true;
      for (const id of timeouts) window.clearTimeout(id);
    };
  }, [runId, isStatic]);

  const filledBlocks = '█'.repeat(progress);
  const emptyBlocks = '░'.repeat(18 - progress);
  const pct = Math.round((progress / 18) * 100);

  return (
    <div className="bg-[#FFFFFF] border-2 border-[#101214] rounded-[14px] p-2 shadow-[6px_6px_0_#D2D7D0]">
      {/* Machined Inner Carbon Terminal Chassis */}
      <div className="bg-[#101214] text-[#F3F4F1] rounded-[10px] overflow-hidden border border-[#24282D]">
        {/* Terminal Chassis Header */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#252A30] bg-[#16191D]">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#D92B12]" />
            <TerminalWindow size={15} weight="bold" className="text-[#9BA3AC]" />
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.08em] text-[#C6CDD4]">
              LOCAL SHELL // OFFLINE
            </span>
          </div>
          <button
            type="button"
            onClick={() => setRunId((r) => r + 1)}
            aria-label="Replay terminal demo"
            className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-medium text-[#9BA3AC] hover:text-white transition-colors cursor-pointer bg-transparent border-0 p-0"
          >
            <ArrowCounterClockwise size={13} weight="bold" />
            <span>Replay</span>
          </button>
        </div>

        {/* Terminal Readout */}
        <div className="p-4 sm:p-5 font-mono-tech text-[12.5px] sm:text-[13px] leading-[1.6] min-h-[218px] flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="break-all">
              <span className="text-[#D92B12] font-bold mr-2">$</span>
              <span className="text-[#FFFFFF] font-semibold">{DEMO_CMD}</span>
            </div>

            {stage >= 1 && <div className="text-[#9BA3AC]">pulling manifest</div>}

            {stage >= 2 && (
              <div className="flex flex-wrap items-center gap-x-2 text-[#C6CDD4]">
                <span className="text-[#9BA3AC]">pulling 9f1c2e7b</span>
                <span className="text-[#FFFFFF] tracking-tighter">
                  {filledBlocks}
                  <span className="text-[#3E454D]">{emptyBlocks}</span>
                </span>
                <span className="text-[#FFFFFF] font-semibold">{pct}%</span>
                <span className="text-[#8E97A0]">16.6 GB</span>
              </div>
            )}

            {stage >= 3 && (
              <>
                <div className="text-[#9BA3AC]">verifying sha256 digest</div>
                <div className="text-[#FFFFFF] font-semibold">success</div>
              </>
            )}

            {stage >= 4 && (
              <div className="pt-2.5">
                <span className="text-[#D92B12] font-bold mr-2">&gt;&gt;&gt;</span>
                <span className="text-[#E6EAEF]">{DEMO_PROMPT}</span>
              </div>
            )}

            {stage >= 5 && (
              <div className="text-[#FFFFFF] font-medium leading-[1.55]">
                {DEMO_REPLY.slice(0, replyLen)}
              </div>
            )}

            {stage >= 6 && (
              <div className="pt-1 flex items-center">
                <span className="text-[#D92B12] font-bold mr-2">&gt;&gt;&gt;</span>
                <span className="inline-block w-2 h-4 bg-[#D92B12] cursor-blink" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

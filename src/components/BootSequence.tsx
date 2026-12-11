import React, { useEffect, useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface BootSequenceProps {
  onComplete: () => void;
}

const BOOT_LINES = [
  'timilehin@lasu:~$ init portfolio --profile timilehin-oyinlola',
  '[ok] loading LASU CS credentials (CGPA 4.91/5.00)',
  '[ok] verifying defensive stack: linux · wireshark · nmap · fastapi',
  '[ok] ready — complexity in simplicity.',
];

export const BootSequence: React.FC<BootSequenceProps> = ({ onComplete }) => {
  const [visibleCount, setVisibleCount] = useState(1);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    const t1 = window.setTimeout(() => setVisibleCount(2), 180);
    const t2 = window.setTimeout(() => setVisibleCount(3), 380);
    const t3 = window.setTimeout(() => setVisibleCount(4), 580);
    const tDone = window.setTimeout(() => onComplete(), 920);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        onComplete();
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(tDone);
      window.removeEventListener('keydown', handleKey);
    };
  }, [onComplete]);

  return (
    <div
      role="status"
      aria-label="Loading portfolio"
      onClick={onComplete}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#07090D]/95 px-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-xl border border-emerald-500/30 bg-[#0B0F14] p-6 font-mono text-xs sm:text-sm text-slate-200 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 text-slate-400">
          <span>{PORTFOLIO_DATA.identity.shortBrand} · boot</span>
          <button
            type="button"
            onClick={onComplete}
            className="text-xs text-emerald-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded"
          >
            Skip (Esc)
          </button>
        </div>

        <div className="mt-4 space-y-2">
          {BOOT_LINES.slice(0, visibleCount).map((line, index) => (
            <div
              key={index}
              className={
                index === 0
                  ? 'text-emerald-400'
                  : index === BOOT_LINES.length - 1
                  ? 'text-slate-100 font-semibold'
                  : 'text-slate-400'
              }
            >
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

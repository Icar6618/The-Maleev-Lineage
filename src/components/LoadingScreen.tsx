import React, { useEffect, useState } from 'react';
import { TreePine, Sparkles } from 'lucide-react';

interface LoadingScreenProps {
  onFinish: () => void;
  familyTitle?: string;
}

const LOADING_MESSAGES = [
  'Пробудження коренів роду...',
  'Плетіння гілок поколінь...',
  'Запалювання зірок на небі...',
  'Відкриття фамільного літопису...',
];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onFinish, familyTitle }) => {
  const [progress, setProgress] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 2100; // 2.1s smooth loading
    let rafId: number;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setFadingOut(true);
        setTimeout(() => {
          onFinish();
        }, 420);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onFinish]);

  const msgIndex = Math.min(
    LOADING_MESSAGES.length - 1,
    Math.floor((progress / 100) * LOADING_MESSAGES.length)
  );

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-b from-[#040814] via-[#0a1020] to-[#120d08] transition-opacity duration-500 ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Subtle Ambient Radial Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(circle at 50% 42%, rgba(212, 175, 55, 0.16) 0%, transparent 52%),
            radial-gradient(circle at 20% 20%, rgba(56, 189, 248, 0.12) 0%, transparent 45%),
            radial-gradient(circle at 80% 75%, rgba(153, 27, 27, 0.12) 0%, transparent 50%)
          `,
        }}
      />

      {/* Central Heraldic Emblem */}
      <div className="relative flex flex-col items-center px-6 text-center max-w-md w-full">
        <div className="relative mb-7">
          {/* Outer Pulsing Gold Halo */}
          <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-[#d4af37]/30 via-[#991b1b]/20 to-[#38bdf8]/20 blur-xl animate-pulse" />
          {/* Rotating Dashed Ring */}
          <div
            className="absolute -inset-2.5 rounded-full border border-dashed border-[#d4af37]/40 animate-spin"
            style={{ animationDuration: '14s' }}
          />
          {/* Emblem Crest */}
          <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-b from-[#2a1a0e] to-[#120d08] p-[2px] border border-[#d4af37]/70 shadow-[0_0_40px_rgba(212,175,55,0.3)] flex items-center justify-center">
            <div className="w-full h-full rounded-[22px] bg-[#160f09] flex items-center justify-center">
              <TreePine className="w-12 h-12 text-[#d4af37] drop-shadow-[0_0_16px_rgba(212,175,55,0.75)]" />
            </div>
          </div>
        </div>

        {/* Title */}
        <div className="flex items-center gap-2 text-[#d4af37]/80 text-xs uppercase tracking-[0.25em] font-['Cinzel'] mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Цифровий Літопис</span>
          <Sparkles className="w-3.5 h-3.5" />
        </div>

        <h1 className="font-['Cinzel'] font-bold text-2xl sm:text-3xl tracking-wide bg-gradient-to-r from-[#fffbeb] via-[#fef3c7] to-[#d4af37] bg-clip-text text-transparent drop-shadow mb-2">
          {familyTitle || 'Дерево Роду'}
        </h1>

        <p className="text-sm text-[#d4af37]/70 font-serif italic mb-8 h-5 transition-all">
          {LOADING_MESSAGES[msgIndex]}
        </p>

        {/* Gilded Progress Bar */}
        <div className="w-full max-w-xs">
          <div className="h-2 w-full rounded-full bg-[#1e150d] border border-[#d4af37]/35 overflow-hidden shadow-inner">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#b45309] via-[#d4af37] to-[#fef08a] shadow-[0_0_12px_rgba(212,175,55,0.8)] transition-all duration-100 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2.5 flex items-center justify-between text-[11px] font-['Cinzel'] text-[#d4af37]/75">
            <span>Завантаження</span>
            <span className="font-bold text-[#fef3c7]">{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

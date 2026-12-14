import React, { useEffect, useMemo, useState } from 'react';
import { TreePine, Sparkles } from 'lucide-react';

interface LoadingScreenProps {
  onFinish: () => void;
  familyTitle?: string;
}

const LOADING_STAGES = [
  { threshold: 0, label: 'Пробудження стародавніх коренів...' },
  { threshold: 26, label: 'Формування стовбура та гілок поколінь...' },
  { threshold: 56, label: 'Запалювання зірок на нічному небі...' },
  { threshold: 84, label: 'Відкриття фамільного літопису...' },
];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onFinish, familyTitle }) => {
  const [progress, setProgress] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);

  // Deterministic twinkling stars for the backdrop
  const stars = useMemo(
    () =>
      Array.from({ length: 64 }, (_, i) => ({
        id: i,
        x: ((i * 37 + 13) % 96) + 2,
        y: ((i * 53 + 7) % 92) + 4,
        size: i % 7 === 0 ? 3 : i % 3 === 0 ? 2 : 1.5,
        opacity: 0.25 + ((i * 19) % 65) / 100,
        duration: 2.2 + (i % 5) * 0.6,
        delay: (i % 8) * 0.35,
      })),
    []
  );

  // Rising golden embers
  const embers = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        x: 15 + ((i * 43) % 70),
        y: 55 + ((i * 29) % 40),
        size: 2 + (i % 3),
        delay: (i % 6) * 0.45,
        duration: 3 + (i % 4) * 0.7,
      })),
    []
  );

  useEffect(() => {
    const start = performance.now();
    const duration = 2600; // 2.6s cinematic load
    let rafId: number;
    let finishTimer: ReturnType<typeof setTimeout> | undefined;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth ease-in-out cubic curve
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setFadingOut(true);
        finishTimer = setTimeout(() => {
          onFinish();
        }, 520);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (finishTimer) clearTimeout(finishTimer);
    };
  }, [onFinish]);

  const currentStage =
    [...LOADING_STAGES].reverse().find((s) => progress >= s.threshold) || LOADING_STAGES[0];

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden select-none bg-gradient-to-b from-[#02050f] via-[#070e1f] to-[#120c07] transition-all duration-500 ${
        fadingOut ? 'opacity-0 scale-[1.03] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Inline keyframes for shimmer & ember float */}
      <style>{`
        @keyframes loader-shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(220%); }
        }
        @keyframes loader-float {
          0%, 100% { transform: translateY(0px); opacity: 0.25; }
          50% { transform: translateY(-22px); opacity: 0.85; }
        }
        @keyframes loader-spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes loader-spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
      `}</style>

      {/* Deep Cosmic & Golden Atmospheric Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(circle at 50% 44%, rgba(212, 175, 55, 0.18) 0%, rgba(180, 83, 9, 0.06) 30%, transparent 58%),
            radial-gradient(circle at 18% 18%, rgba(56, 189, 248, 0.14) 0%, transparent 45%),
            radial-gradient(circle at 82% 78%, rgba(153, 27, 27, 0.14) 0%, transparent 50%)
          `,
        }}
      />

      {/* Twinkling Starfield */}
      <div className="absolute inset-0 pointer-events-none">
        {stars.map((st) => (
          <div
            key={st.id}
            className="absolute rounded-full bg-white animate-pulse"
            style={{
              left: `${st.x}%`,
              top: `${st.y}%`,
              width: `${st.size}px`,
              height: `${st.size}px`,
              opacity: st.opacity,
              animationDuration: `${st.duration}s`,
              animationDelay: `${st.delay}s`,
              boxShadow: st.size >= 3 ? '0 0 8px rgba(224,242,254,0.95)' : 'none',
            }}
          />
        ))}
      </div>

      {/* Floating Golden Embers */}
      <div className="absolute inset-0 pointer-events-none">
        {embers.map((em) => (
          <div
            key={em.id}
            className="absolute rounded-full bg-[#ffd700]"
            style={{
              left: `${em.x}%`,
              top: `${em.y}%`,
              width: `${em.size}px`,
              height: `${em.size}px`,
              boxShadow: '0 0 10px rgba(255, 215, 0, 0.85)',
              animation: `loader-float ${em.duration}s ease-in-out ${em.delay}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Subtle Corner Filigree Frame */}
      <div className="absolute inset-5 sm:inset-8 pointer-events-none">
        <div className="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-[#d4af37]/35 rounded-tl-xl" />
        <div className="absolute top-0 right-0 w-10 h-10 border-t-2 border-r-2 border-[#d4af37]/35 rounded-tr-xl" />
        <div className="absolute bottom-0 left-0 w-10 h-10 border-b-2 border-l-2 border-[#d4af37]/35 rounded-bl-xl" />
        <div className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-[#d4af37]/35 rounded-br-xl" />
      </div>

      {/* Main Centered Loading Block */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center max-w-md w-full">
        {/* Ornate Heraldic Crest */}
        <div className="relative mb-9 flex items-center justify-center">
          {/* Outer Soft Aura */}
          <div className="absolute w-44 h-44 rounded-full bg-gradient-to-tr from-[#d4af37]/25 via-[#f59e0b]/15 to-[#38bdf8]/15 blur-2xl animate-pulse" />

          {/* Outer Rotating Ring with 4 Gold Diamonds */}
          <div
            className="absolute w-36 h-36 rounded-full border border-[#d4af37]/30"
            style={{ animation: 'loader-spin-slow 24s linear infinite' }}
          >
            <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 text-[10px] text-[#ffd700] drop-shadow-[0_0_6px_rgba(255,215,0,0.9)]">
              ◆
            </span>
            <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 text-[10px] text-[#ffd700] drop-shadow-[0_0_6px_rgba(255,215,0,0.9)]">
              ◆
            </span>
            <span className="absolute top-1/2 -left-1.5 -translate-y-1/2 text-[10px] text-[#d4af37]/80">
              ◆
            </span>
            <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 text-[10px] text-[#d4af37]/80">
              ◆
            </span>
          </div>

          {/* Inner Counter-Rotating Dashed Ring */}
          <div
            className="absolute w-28 h-28 rounded-full border border-dashed border-[#d4af37]/45"
            style={{ animation: 'loader-spin-reverse 16s linear infinite' }}
          />

          {/* Central Medallion */}
          <div className="relative w-24 h-24 rounded-full bg-gradient-to-b from-[#2e1c0f] via-[#1c120a] to-[#0f0a06] p-[2px] border border-[#d4af37]/80 shadow-[0_0_45px_rgba(212,175,55,0.35),inset_0_0_20px_rgba(212,175,55,0.18)] flex items-center justify-center">
            <div className="w-full h-full rounded-full bg-[#140d07]/95 flex items-center justify-center">
              <TreePine className="w-11 h-11 text-[#ffd700] drop-shadow-[0_0_18px_rgba(255,215,0,0.75)]" />
            </div>
          </div>
        </div>

        {/* Subtitle Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#d4af37] text-[10px] sm:text-[11px] uppercase tracking-[0.26em] font-['Cinzel'] mb-3">
          <Sparkles className="w-3 h-3 text-[#ffd700]" />
          <span>Цифровий Літопис</span>
          <Sparkles className="w-3 h-3 text-[#ffd700]" />
        </div>

        {/* Main Title */}
        <h1 className="font-['Cinzel'] font-bold text-3xl sm:text-4xl tracking-wider bg-gradient-to-r from-[#fffbeb] via-[#fef08a] to-[#d4af37] bg-clip-text text-transparent drop-shadow-[0_2px_16px_rgba(212,175,55,0.3)] mb-2">
          {familyTitle || 'Дерево Роду'}
        </h1>

        {/* Dynamic Status Message */}
        <p className="text-sm text-[#fef3c7]/75 font-serif italic mb-8 min-h-[20px] transition-opacity duration-300">
          {currentStage.label}
        </p>

        {/* Gilded Progress Bar with Shimmer & Milestones */}
        <div className="w-full max-w-sm">
          <div className="relative h-2.5 w-full rounded-full bg-[#1a120b] border border-[#d4af37]/40 overflow-hidden shadow-[inset_0_2px_6px_rgba(0,0,0,0.85)]">
            <div
              className="relative h-full rounded-full bg-gradient-to-r from-[#92400e] via-[#d4af37] to-[#fef08a] shadow-[0_0_16px_rgba(255,215,0,0.8)] transition-all duration-75 ease-out overflow-hidden"
              style={{ width: `${progress}%` }}
            >
              {/* Moving Shimmer Highlight */}
              <div
                className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/55 to-transparent"
                style={{ animation: 'loader-shimmer 1.4s ease-in-out infinite' }}
              />
            </div>
          </div>

          {/* Progress Footer Row */}
          <div className="mt-3 flex items-center justify-between text-[11px] font-['Cinzel']">
            <div className="flex items-center gap-1.5">
              {[25, 50, 75, 100].map((mark) => (
                <span
                  key={mark}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                    progress >= mark
                      ? 'bg-[#ffd700] shadow-[0_0_8px_rgba(255,215,0,0.9)] scale-110'
                      : 'bg-[#d4af37]/25'
                  }`}
                />
              ))}
              <span className="ml-1.5 text-[#d4af37]/70 tracking-wider uppercase text-[10px]">
                Підготовка
              </span>
            </div>
            <span className="font-bold text-[#fef3c7] tracking-widest">{progress}%</span>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Signature */}
      <div className="absolute bottom-6 text-[10px] sm:text-[11px] font-['Cinzel'] tracking-[0.22em] uppercase text-[#d4af37]/45">
        ⚜ 3D-Простір Пам’яті Поколінь ⚜
      </div>
    </div>
  );
};

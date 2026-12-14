import React, { useState } from 'react';
import {
  TreePine,
  Users,
  Layers,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Check,
  Shield,
  Crown,
  Sliders,
  Heart,
  X,
} from 'lucide-react';
import {
  FAMILY_PATTERN_PRESETS,
  estimateRelativesCount,
  type FamilyGeneratorConfig,
  type FamilyPatternId,
} from '../utils/familyGenerator';

interface SetupWizardProps {
  onComplete: (config: FamilyGeneratorConfig) => void;
  onUseDemo: () => void;
  onCancel?: () => void;
  canCancel?: boolean;
}

const GENERATION_OPTIONS: Array<{
  value: 2 | 3 | 4 | 5;
  title: string;
  subtitle: string;
  layers: string[];
}> = [
  {
    value: 2,
    title: '2 покоління',
    subtitle: 'Сучасна родина',
    layers: ['Ви (та брати/сестри)', 'Батьки'],
  },
  {
    value: 3,
    title: '3 покоління',
    subtitle: 'Батьки та дідусі',
    layers: ['Ви', 'Батьки (та дядьки/тітки)', 'Дідусі та бабусі'],
  },
  {
    value: 4,
    title: '4 покоління',
    subtitle: 'Повне дерево з корінням',
    layers: ['Ви на верхівці', 'Батьки на стовбурі', 'Дідусі й бабусі на землі', 'Прадідусі й прабабусі під землею'],
  },
  {
    value: 5,
    title: '5 поколінь',
    subtitle: 'Велика династія',
    layers: ['Діти (Нащадки)', 'Ви та пара', 'Батьки', 'Дідусі й бабусі', 'Пращури під землею'],
  },
];

export const SetupWizard: React.FC<SetupWizardProps> = ({
  onComplete,
  onUseDemo,
  onCancel,
  canCancel = false,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [config, setConfig] = useState<FamilyGeneratorConfig>({
    familyName: '',
    generations: 4,
    patternId: 'classic',
    siblingsCount: 1,
    paternalUnclesCount: 2,
    maternalUnclesCount: 2,
    includeSpouse: false,
    childrenCount: 1,
  });

  const totalRelatives = estimateRelativesCount(config);

  const selectPattern = (patternId: FamilyPatternId) => {
    const preset = FAMILY_PATTERN_PRESETS.find((p) => p.id === patternId);
    if (!preset) return;
    setConfig((prev) => ({
      ...prev,
      patternId,
      siblingsCount: preset.siblingsCount,
      paternalUnclesCount: preset.paternalUnclesCount,
      maternalUnclesCount: preset.maternalUnclesCount,
      includeSpouse: preset.includeSpouse,
      childrenCount: preset.childrenCount,
    }));
  };

  const previewTitle = (() => {
    const trimmed = config.familyName.trim();
    if (!trimmed) return 'Родовід Вашої Сім’ї';
    if (trimmed.toLowerCase().startsWith('родовід') || trimmed.toLowerCase().startsWith('сім')) {
      return trimmed;
    }
    return `Родовід ${trimmed}`;
  })();

  const handleFinish = () => {
    onComplete({
      ...config,
      familyName: config.familyName.trim() || 'Нашої Сім’ї',
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-gradient-to-b from-[#040814] via-[#091224] to-[#120d08] text-[#fef3c7] flex items-center justify-center p-3 sm:p-6">
      {/* Ambient Cosmic & Gold Glow */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(circle at 15% 20%, rgba(56, 189, 248, 0.14) 0%, transparent 45%),
            radial-gradient(circle at 85% 25%, rgba(212, 175, 55, 0.14) 0%, transparent 48%),
            radial-gradient(circle at 50% 90%, rgba(153, 27, 27, 0.12) 0%, transparent 50%)
          `,
        }}
      />

      <div className="relative w-full max-w-3xl bg-[#120d08]/95 backdrop-blur-xl border border-[#d4af37]/45 rounded-3xl shadow-[0_25px_80px_rgba(0,0,0,0.85)] overflow-hidden my-auto">
        {/* Top Gold Trim */}
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />

        {/* Header */}
        <div className="px-5 sm:px-8 pt-6 pb-4 border-b border-[#d4af37]/20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-b from-[#2a1a0e] to-[#120d08] border border-[#d4af37]/60 flex items-center justify-center shadow-lg">
              <TreePine className="w-6 h-6 text-[#d4af37]" />
            </div>
            <div>
              <h2 className="font-['Cinzel'] font-bold text-lg sm:text-xl bg-gradient-to-r from-[#fffbeb] via-[#fef3c7] to-[#d4af37] bg-clip-text text-transparent">
                Створення Дерева Роду
              </h2>
              <p className="text-xs text-[#d4af37]/75 font-serif italic">
                Крок {step} з 3 • Усі картки можна буде редагувати під себе
              </p>
            </div>
          </div>

          {canCancel && onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="p-2 rounded-xl bg-[#1e150d] hover:bg-[#2a1d12] border border-[#d4af37]/30 text-[#d4af37] hover:text-white transition cursor-pointer"
              title="Закрити майстер"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Stepper Indicator */}
        <div className="px-5 sm:px-8 py-3 bg-[#0e0a06]/70 border-b border-[#d4af37]/15 flex items-center justify-between gap-2 text-xs font-['Cinzel']">
          {[
            { num: 1 as const, label: 'Назва сім’ї', icon: Shield },
            { num: 2 as const, label: 'Покоління', icon: Layers },
            { num: 3 as const, label: 'Патерн і родичі', icon: Users },
          ].map(({ num, label, icon: Icon }) => {
            const active = step === num;
            const done = step > num;
            return (
              <button
                key={num}
                type="button"
                onClick={() => setStep(num)}
                className={`flex-1 flex items-center justify-center gap-2 py-2 px-2 rounded-xl border transition cursor-pointer ${
                  active
                    ? 'bg-[#2a1a0e] border-[#d4af37]/70 text-[#fffbeb] shadow-[0_0_14px_rgba(212,175,55,0.2)]'
                    : done
                    ? 'bg-[#1a130c] border-[#d4af37]/35 text-[#d4af37]'
                    : 'bg-transparent border-transparent text-[#d4af37]/45 hover:text-[#d4af37]/80'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    done
                      ? 'bg-[#d4af37] text-[#120d08]'
                      : active
                      ? 'bg-[#d4af37]/25 text-[#ffd700] border border-[#d4af37]/60'
                      : 'bg-[#1e150d] text-[#d4af37]/50'
                  }`}
                >
                  {done ? <Check className="w-3 h-3" /> : num}
                </span>
                <Icon className="w-3.5 h-3.5 hidden sm:inline" />
                <span className="truncate">{label}</span>
              </button>
            );
          })}
        </div>

        {/* Step Content */}
        <div className="p-5 sm:p-8 min-h-[340px]">
          {/* STEP 1: FAMILY NAME */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center max-w-lg mx-auto">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#d4af37] text-xs font-serif mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Початок вашого літопису</span>
                </div>
                <h3 className="font-['Cinzel'] text-xl sm:text-2xl font-bold text-[#fffbeb] mb-2">
                  Як називається ваша сім’я?
                </h3>
                <p className="text-sm text-[#d4af37]/75 font-serif">
                  Введіть прізвище або назву роду — вона прикрасить герб та заголовок вашого 3D-дерева.
                </p>
              </div>

              <div className="max-w-md mx-auto space-y-4">
                <div>
                  <label className="block text-xs font-['Cinzel'] uppercase tracking-wider text-[#d4af37] mb-2">
                    Назва сім’ї або прізвище
                  </label>
                  <input
                    type="text"
                    value={config.familyName}
                    onChange={(e) => setConfig((prev) => ({ ...prev, familyName: e.target.value }))}
                    placeholder="Наприклад: Коваленків, Шевченків, Малеєвих..."
                    autoFocus
                    className="w-full px-4 py-3.5 rounded-2xl bg-[#1c140d] border border-[#d4af37]/45 focus:border-[#ffd700] focus:outline-none text-base text-[#fffbeb] placeholder-[#d4af37]/35 font-serif shadow-inner transition"
                  />
                </div>

                {/* Live Crest Preview */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-[#1a110a] via-[#22160c] to-[#1a110a] border border-[#d4af37]/35 flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#120d08] border border-[#d4af37]/50 flex items-center justify-center shrink-0">
                    <Crown className="w-5 h-5 text-[#d4af37]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-widest text-[#d4af37]/60 font-['Cinzel']">
                      Попередній вигляд заголовка
                    </div>
                    <div className="font-['Cinzel'] font-bold text-lg bg-gradient-to-r from-[#fffbeb] via-[#fef3c7] to-[#d4af37] bg-clip-text text-transparent truncate">
                      {previewTitle}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: GENERATIONS */}
          {step === 2 && (
            <div className="space-y-5">
              <div className="text-center max-w-lg mx-auto">
                <h3 className="font-['Cinzel'] text-xl sm:text-2xl font-bold text-[#fffbeb] mb-1.5">
                  Скільки поколінь буде на дереві?
                </h3>
                <p className="text-sm text-[#d4af37]/75 font-serif">
                  Оберіть глибину родоводу. Пізніше ви зможете додавати нові покоління у будь-який момент.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {GENERATION_OPTIONS.map((opt) => {
                  const selected = config.generations === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setConfig((prev) => ({ ...prev, generations: opt.value }))}
                      className={`text-left p-4 rounded-2xl border transition-all cursor-pointer relative ${
                        selected
                          ? 'bg-gradient-to-br from-[#2a1a0e] to-[#1a110a] border-[#ffd700] shadow-[0_0_24px_rgba(212,175,55,0.22)]'
                          : 'bg-[#18110b]/80 border-[#d4af37]/25 hover:border-[#d4af37]/55'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-['Cinzel'] font-bold text-base text-[#fffbeb]">
                          {opt.title}
                        </span>
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                            selected
                              ? 'bg-[#d4af37] border-[#ffd700] text-[#120d08]'
                              : 'border-[#d4af37]/40 text-transparent'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                        </span>
                      </div>
                      <p className="text-xs text-[#d4af37]/80 font-serif italic mb-3">{opt.subtitle}</p>
                      <div className="space-y-1">
                        {opt.layers.map((layer, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-xs text-[#fef3c7]/80 font-serif">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37]/80 shrink-0" />
                            <span>{layer}</span>
                          </div>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3: PATTERNS & RELATIVES COUNT */}
          {step === 3 && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-['Cinzel'] text-xl font-bold text-[#fffbeb]">
                    Оберіть готовий патерн родичів
                  </h3>
                  <p className="text-xs sm:text-sm text-[#d4af37]/75 font-serif">
                    Виберіть шаблон або налаштуйте кількість родичів вручну — кожну картку можна буде відредагувати.
                  </p>
                </div>
                <div className="shrink-0 px-3.5 py-2 rounded-2xl bg-[#24170d] border border-[#d4af37]/50 text-center">
                  <div className="text-[10px] uppercase tracking-wider text-[#d4af37]/75 font-['Cinzel']">
                    Всього карток
                  </div>
                  <div className="font-['Cinzel'] font-bold text-xl text-[#ffd700]">
                    {totalRelatives}
                  </div>
                </div>
              </div>

              {/* 4 Ready-Made Pattern Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {FAMILY_PATTERN_PRESETS.map((preset) => {
                  const selected = config.patternId === preset.id;
                  const presetCount = estimateRelativesCount({
                    ...config,
                    siblingsCount: preset.siblingsCount,
                    paternalUnclesCount: preset.paternalUnclesCount,
                    maternalUnclesCount: preset.maternalUnclesCount,
                    includeSpouse: preset.includeSpouse,
                    childrenCount: preset.childrenCount,
                  });

                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => selectPattern(preset.id)}
                      className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                        selected
                          ? 'bg-gradient-to-br from-[#2a1a0e] to-[#1a110a] border-[#ffd700] shadow-[0_0_20px_rgba(212,175,55,0.2)]'
                          : 'bg-[#18110b]/80 border-[#d4af37]/25 hover:border-[#d4af37]/55'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-['Cinzel'] font-bold text-sm text-[#fffbeb]">
                          {preset.name}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-['Cinzel'] font-bold bg-[#d4af37]/15 border border-[#d4af37]/40 text-[#ffd700]">
                          {preset.id === 'custom' ? preset.badge : `${presetCount} осіб`}
                        </span>
                      </div>
                      <p className="text-xs text-[#fef3c7]/70 font-serif leading-relaxed">
                        {preset.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Fine-tune Sliders (always editable, switches pattern to custom if tweaked) */}
              <div className="p-4 rounded-2xl bg-[#18110b]/90 border border-[#d4af37]/30 space-y-3.5">
                <div className="flex items-center gap-2 text-xs font-['Cinzel'] font-bold text-[#d4af37] uppercase tracking-wider">
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Точне налаштування кількості родичів</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Siblings */}
                  <div>
                    <div className="flex justify-between text-xs font-serif mb-1">
                      <span className="text-[#fef3c7]/80">Брати / сестри</span>
                      <span className="font-bold text-[#ffd700]">{config.siblingsCount}</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={4}
                      value={config.siblingsCount}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          patternId: 'custom',
                          siblingsCount: Number(e.target.value),
                        }))
                      }
                      className="w-full accent-[#d4af37] cursor-pointer"
                    />
                  </div>

                  {/* Paternal Uncles/Aunts */}
                  <div>
                    <div className="flex justify-between text-xs font-serif mb-1">
                      <span className="text-[#fef3c7]/80">Дядьки/тітки (тата)</span>
                      <span className="font-bold text-[#ffd700]">{config.paternalUnclesCount}</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={3}
                      value={config.paternalUnclesCount}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          patternId: 'custom',
                          paternalUnclesCount: Number(e.target.value),
                        }))
                      }
                      className="w-full accent-[#d4af37] cursor-pointer"
                    />
                  </div>

                  {/* Maternal Uncles/Aunts */}
                  <div>
                    <div className="flex justify-between text-xs font-serif mb-1">
                      <span className="text-[#fef3c7]/80">Дядьки/тітки (мами)</span>
                      <span className="font-bold text-[#ffd700]">{config.maternalUnclesCount}</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={3}
                      value={config.maternalUnclesCount}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          patternId: 'custom',
                          maternalUnclesCount: Number(e.target.value),
                        }))
                      }
                      className="w-full accent-[#d4af37] cursor-pointer"
                    />
                  </div>
                </div>

                {/* Extra toggles: Spouse + Children (if 5 gens) */}
                <div className="flex flex-wrap items-center gap-4 pt-1 border-t border-[#d4af37]/15">
                  <label className="flex items-center gap-2 text-xs font-serif text-[#fef3c7]/90 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={config.includeSpouse}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          patternId: 'custom',
                          includeSpouse: e.target.checked,
                        }))
                      }
                      className="accent-[#d4af37] w-4 h-4 rounded cursor-pointer"
                    />
                    <Heart className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>Додати дружину / чоловіка</span>
                  </label>

                  {config.generations === 5 && (
                    <div className="flex items-center gap-2 text-xs font-serif text-[#fef3c7]/90">
                      <span>Дітей (5-те покоління):</span>
                      <input
                        type="number"
                        min={1}
                        max={4}
                        value={config.childrenCount}
                        onChange={(e) =>
                          setConfig((prev) => ({
                            ...prev,
                            patternId: 'custom',
                            childrenCount: Math.max(1, Math.min(4, Number(e.target.value) || 1)),
                          }))
                        }
                        className="w-14 px-2 py-1 rounded-lg bg-[#120d08] border border-[#d4af37]/40 text-center text-[#ffd700] font-bold"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-5 sm:px-8 py-4 bg-[#0e0a06]/85 border-t border-[#d4af37]/20 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={onUseDemo}
            className="text-xs text-[#d4af37]/75 hover:text-[#ffd700] underline underline-offset-4 font-serif transition cursor-pointer"
          >
            Відкрити готовий приклад (Родовід Малеєвих)
          </button>

          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1e150d] hover:bg-[#2a1d12] border border-[#d4af37]/40 text-[#fef3c7] text-xs font-['Cinzel'] font-bold transition cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Назад</span>
              </button>
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep((s) => (s === 1 ? 2 : 3))}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#f59e0b] to-[#b45309] hover:from-[#fbbf24] hover:to-[#d97706] text-slate-950 text-xs font-['Cinzel'] font-bold shadow-lg shadow-[#d4af37]/25 transition cursor-pointer"
              >
                <span>Далі</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinish}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#f59e0b] to-[#b45309] hover:from-[#fbbf24] hover:to-[#d97706] text-slate-950 text-xs font-['Cinzel'] font-bold shadow-lg shadow-[#d4af37]/30 transition cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Створити Дерево ({totalRelatives} осіб)</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

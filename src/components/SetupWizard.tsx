import React, { useEffect, useRef, useState } from 'react';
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
  Moon,
  Sun,
  ScrollText,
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

const TOTAL_STEPS = 5;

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
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Always scroll to the top when moving between quiz steps
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
    window.scrollTo(0, 0);
  }, [step]);
  const [config, setConfig] = useState<FamilyGeneratorConfig>({
    familyName: '',
    motto: '',
    theme: 'night',
    generations: 4,
    patternId: 'classic',
    siblingsCount: 1,
    paternalUnclesCount: 2,
    maternalUnclesCount: 2,
    includeSpouse: false,
    childrenCount: 1,
  });

  const totalRelatives = estimateRelativesCount(config);
  const quizProgress = Math.round((step / TOTAL_STEPS) * 100);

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

  const goNext = () => {
    if (step < 5) setStep((s) => (s + 1) as 1 | 2 | 3 | 4 | 5);
  };

  const goBack = () => {
    if (step > 1) setStep((s) => (s - 1) as 1 | 2 | 3 | 4 | 5);
  };

  return (
    <div
      ref={scrollContainerRef}
      className="fixed inset-0 z-50 overflow-y-auto bg-gradient-to-b from-[#030712] via-[#081022] to-[#120d08] text-[#fef3c7] flex items-start sm:items-center justify-center p-3 sm:p-6"
    >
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
        {/* Top Quiz Progress Bar */}
        <div className="h-1.5 w-full bg-[#1e150d]">
          <div
            className="h-full bg-gradient-to-r from-[#b45309] via-[#d4af37] to-[#fef08a] transition-all duration-500 ease-out shadow-[0_0_12px_rgba(212,175,55,0.7)]"
            style={{ width: `${quizProgress}%` }}
          />
        </div>

        {/* Header */}
        <div className="px-5 sm:px-8 pt-5 pb-4 border-b border-[#d4af37]/20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-b from-[#2a1a0e] to-[#120d08] border border-[#d4af37]/60 flex items-center justify-center shadow-lg">
              <TreePine className="w-6 h-6 text-[#d4af37]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-['Cinzel'] font-bold text-base sm:text-xl bg-gradient-to-r from-[#fffbeb] via-[#fef3c7] to-[#d4af37] bg-clip-text text-transparent">
                  Тест налаштування Дерева
                </h2>
                <span className="px-2 py-0.5 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/40 text-[#ffd700] text-[10px] font-['Cinzel'] font-bold">
                  {step} / {TOTAL_STEPS}
                </span>
              </div>
              <p className="text-xs text-[#d4af37]/75 font-serif italic">
                Відповідайте на короткі питання — ми зберемо ваше 3D-дерево автоматично
              </p>
            </div>
          </div>

          {canCancel && onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="p-2 rounded-xl bg-[#1e150d] hover:bg-[#2a1d12] border border-[#d4af37]/30 text-[#d4af37] hover:text-white transition cursor-pointer"
              title="Закрити тест"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Question Body */}
        <div className="p-5 sm:p-8 min-h-[370px] flex flex-col justify-center">
          {/* QUESTION 1: ABOUT THE FAMILY */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center max-w-lg mx-auto">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#d4af37] text-xs font-serif mb-3">
                  <Shield className="w-3.5 h-3.5" />
                  <span>Питання 1 • Про вашу сім’ю</span>
                </div>
                <h3 className="font-['Cinzel'] text-xl sm:text-2xl font-bold text-[#fffbeb] mb-2">
                  Як називається ваша сім’я або рід?
                </h3>
                <p className="text-sm text-[#d4af37]/75 font-serif">
                  Вкажіть прізвище та (за бажанням) короткий девіз, який описує вашу родину.
                </p>
              </div>

              <div className="max-w-md mx-auto space-y-4">
                <div>
                  <label className="block text-xs font-['Cinzel'] uppercase tracking-wider text-[#d4af37] mb-1.5">
                    Назва сім’ї / прізвище
                  </label>
                  <input
                    type="text"
                    value={config.familyName}
                    onChange={(e) => setConfig((prev) => ({ ...prev, familyName: e.target.value }))}
                    placeholder="Наприклад: Коваленків, Шевченків..."
                    autoFocus
                    className="w-full px-4 py-3 rounded-2xl bg-[#1c140d] border border-[#d4af37]/45 focus:border-[#ffd700] focus:outline-none text-base text-[#fffbeb] placeholder-[#d4af37]/35 font-serif shadow-inner transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-['Cinzel'] uppercase tracking-wider text-[#d4af37]/80 mb-1.5">
                    Девіз або опис сім’ї (необов’язково)
                  </label>
                  <input
                    type="text"
                    value={config.motto || ''}
                    onChange={(e) => setConfig((prev) => ({ ...prev, motto: e.target.value }))}
                    placeholder="Наприклад: Пам’ять поколінь, сила та єдність"
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#1c140d] border border-[#d4af37]/30 focus:border-[#d4af37] focus:outline-none text-sm text-[#fef3c7] placeholder-[#d4af37]/30 font-serif transition"
                  />
                </div>

                {/* Live Crest Preview */}
                <div className="p-3.5 rounded-2xl bg-gradient-to-r from-[#1a110a] via-[#22160c] to-[#1a110a] border border-[#d4af37]/35 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#120d08] border border-[#d4af37]/50 flex items-center justify-center shrink-0">
                    <Crown className="w-5 h-5 text-[#d4af37]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-widest text-[#d4af37]/60 font-['Cinzel']">
                      Заголовок вашого дерева
                    </div>
                    <div className="font-['Cinzel'] font-bold text-base sm:text-lg bg-gradient-to-r from-[#fffbeb] via-[#fef3c7] to-[#d4af37] bg-clip-text text-transparent truncate">
                      {previewTitle}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* QUESTION 2: ABOUT THE TREE ATMOSPHERE */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center max-w-lg mx-auto">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#d4af37] text-xs font-serif mb-3">
                  <TreePine className="w-3.5 h-3.5" />
                  <span>Питання 2 • Атмосфера дерева</span>
                </div>
                <h3 className="font-['Cinzel'] text-xl sm:text-2xl font-bold text-[#fffbeb] mb-2">
                  Яку атмосферу обрати для 3D-дерева?
                </h3>
                <p className="text-sm text-[#d4af37]/75 font-serif">
                  Ви завжди зможете перемкнути день і ніч одним кліком у шапці програми.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
                {/* Night Option */}
                <button
                  type="button"
                  onClick={() => setConfig((prev) => ({ ...prev, theme: 'night' }))}
                  className={`text-left p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden ${
                    config.theme === 'night'
                      ? 'bg-gradient-to-br from-[#09142b] via-[#0e1b36] to-[#16100a] border-[#38bdf8] shadow-[0_0_28px_rgba(56,189,248,0.25)]'
                      : 'bg-[#15100c] border-[#d4af37]/25 hover:border-[#38bdf8]/60'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-11 h-11 rounded-2xl bg-[#0c1a36] border border-[#38bdf8]/50 flex items-center justify-center">
                      <Moon className="w-6 h-6 text-[#38bdf8] fill-[#38bdf8]/20" />
                    </div>
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                        config.theme === 'night'
                          ? 'bg-[#38bdf8] border-[#7dd3fc] text-[#040814]'
                          : 'border-[#d4af37]/35 text-transparent'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div className="font-['Cinzel'] font-bold text-lg text-[#e0f2fe] mb-1">
                    Зоряна ніч
                  </div>
                  <p className="text-xs text-[#bae6fd]/75 font-serif leading-relaxed">
                    Глибоке зоряне небо, сяючий 3D-місяць за кроною дуба та теплі вогні смолоскипів біля стовбура.
                  </p>
                </button>

                {/* Day Option */}
                <button
                  type="button"
                  onClick={() => setConfig((prev) => ({ ...prev, theme: 'day' }))}
                  className={`text-left p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden ${
                    config.theme === 'day'
                      ? 'bg-gradient-to-br from-[#163a5f] via-[#1f4d78] to-[#23190f] border-[#ffd700] shadow-[0_0_28px_rgba(255,215,0,0.25)]'
                      : 'bg-[#15100c] border-[#d4af37]/25 hover:border-[#ffd700]/60'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-11 h-11 rounded-2xl bg-[#2a1d0f] border border-[#ffd700]/50 flex items-center justify-center">
                      <Sun className="w-6 h-6 text-[#ffd700] fill-[#ffd700]/20" />
                    </div>
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                        config.theme === 'day'
                          ? 'bg-[#ffd700] border-[#fef08a] text-[#120d08]'
                          : 'border-[#d4af37]/35 text-transparent'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div className="font-['Cinzel'] font-bold text-lg text-[#fffbeb] mb-1">
                    Світлий день
                  </div>
                  <p className="text-xs text-[#fef3c7]/80 font-serif leading-relaxed">
                    Блакитне небесне тло, легкі хмари навколо літаючого острова та тепле золоте сонячне світло.
                  </p>
                </button>
              </div>
            </div>
          )}

          {/* QUESTION 3: GENERATIONS */}
          {step === 3 && (
            <div className="space-y-5">
              <div className="text-center max-w-lg mx-auto">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#d4af37] text-xs font-serif mb-2.5">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Питання 3 • Глибина родоводу</span>
                </div>
                <h3 className="font-['Cinzel'] text-xl sm:text-2xl font-bold text-[#fffbeb] mb-1.5">
                  Скільки поколінь буде на дереві?
                </h3>
                <p className="text-sm text-[#d4af37]/75 font-serif">
                  Оберіть кількість рівнів — від сучасної сім’ї до великої династії з пращурами.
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
                      className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                        selected
                          ? 'bg-gradient-to-br from-[#2a1a0e] to-[#1a110a] border-[#ffd700] shadow-[0_0_24px_rgba(212,175,55,0.22)]'
                          : 'bg-[#18110b]/80 border-[#d4af37]/25 hover:border-[#d4af37]/55'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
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
                      <p className="text-xs text-[#d4af37]/80 font-serif italic mb-2.5">{opt.subtitle}</p>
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

          {/* QUESTION 4: TOTAL PEOPLE & PATTERNS */}
          {step === 4 && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#d4af37] text-[11px] font-serif mb-1.5">
                    <Users className="w-3 h-3" />
                    <span>Питання 4 • Скільки всього людей у сім’ї</span>
                  </div>
                  <h3 className="font-['Cinzel'] text-xl font-bold text-[#fffbeb]">
                    Оберіть патерн або точну кількість родичів
                  </h3>
                </div>
                <div className="shrink-0 px-4 py-2 rounded-2xl bg-[#24170d] border border-[#d4af37]/50 text-center">
                  <div className="text-[10px] uppercase tracking-wider text-[#d4af37]/75 font-['Cinzel']">
                    Всього людей
                  </div>
                  <div className="font-['Cinzel'] font-bold text-2xl text-[#ffd700]">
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

              {/* Fine-tune Sliders */}
              <div className="p-4 rounded-2xl bg-[#18110b]/90 border border-[#d4af37]/30 space-y-3.5">
                <div className="flex items-center gap-2 text-xs font-['Cinzel'] font-bold text-[#d4af37] uppercase tracking-wider">
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Склад вашої родини</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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

          {/* QUESTION 5: SUMMARY & LAUNCH */}
          {step === 5 && (
            <div className="space-y-6">
              <div className="text-center max-w-lg mx-auto">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/40 text-[#ffd700] text-xs font-serif mb-3">
                  <ScrollText className="w-3.5 h-3.5" />
                  <span>Підсумок тесту • Все готово</span>
                </div>
                <h3 className="font-['Cinzel'] text-xl sm:text-2xl font-bold text-[#fffbeb] mb-2">
                  Ваше Дерево Роду готове до створення
                </h3>
                <p className="text-sm text-[#d4af37]/75 font-serif">
                  Перевірте параметри. Після створення ви зможете натиснути на будь-яку картку, щоб вписати імена, фото та історії.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
                <div className="p-3.5 rounded-2xl bg-[#1a120b] border border-[#d4af37]/30 text-center">
                  <div className="text-[10px] uppercase tracking-wider text-[#d4af37]/65 font-['Cinzel'] mb-1">
                    Сім’я
                  </div>
                  <div className="font-['Cinzel'] font-bold text-sm text-[#fffbeb] truncate">
                    {previewTitle}
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#1a120b] border border-[#d4af37]/30 text-center">
                  <div className="text-[10px] uppercase tracking-wider text-[#d4af37]/65 font-['Cinzel'] mb-1">
                    Атмосфера
                  </div>
                  <div className="font-['Cinzel'] font-bold text-sm text-[#fffbeb] flex items-center justify-center gap-1.5">
                    {config.theme === 'night' ? (
                      <>
                        <Moon className="w-3.5 h-3.5 text-[#38bdf8]" />
                        <span>Зоряна ніч</span>
                      </>
                    ) : (
                      <>
                        <Sun className="w-3.5 h-3.5 text-[#ffd700]" />
                        <span>Світлий день</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#1a120b] border border-[#d4af37]/30 text-center">
                  <div className="text-[10px] uppercase tracking-wider text-[#d4af37]/65 font-['Cinzel'] mb-1">
                    Поколінь
                  </div>
                  <div className="font-['Cinzel'] font-bold text-lg text-[#ffd700]">
                    {config.generations}
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#1a120b] border border-[#d4af37]/30 text-center">
                  <div className="text-[10px] uppercase tracking-wider text-[#d4af37]/65 font-['Cinzel'] mb-1">
                    Всього людей
                  </div>
                  <div className="font-['Cinzel'] font-bold text-lg text-[#ffd700]">
                    {totalRelatives}
                  </div>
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
            className="text-xs text-[#d4af37]/70 hover:text-[#ffd700] underline underline-offset-4 font-serif transition cursor-pointer"
          >
            Пропустити тест (стандартний шаблон)
          </button>

          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            {step > 1 && (
              <button
                type="button"
                onClick={goBack}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1e150d] hover:bg-[#2a1d12] border border-[#d4af37]/40 text-[#fef3c7] text-xs font-['Cinzel'] font-bold transition cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Назад</span>
              </button>
            )}

            {step < 5 ? (
              <button
                type="button"
                onClick={goNext}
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
                <span>Виростити Дерево ({totalRelatives} осіб)</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

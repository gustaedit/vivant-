import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Eye, Sparkles, Sun } from 'lucide-react';
import {
  EyewearProduct,
  HERO_ASSETS,
  LightCondition,
  ProductVariant,
  QuemViveStory,
} from '../data/catalog';

interface HeroShowcaseProps {
  heroProduct: EyewearProduct;
  activeVariant: ProductVariant;
  onSelectVariant: (variantId: string) => void;
}

type HeroViewMode = 'lifestyle' | 'studio';

export const VivantHeroShowcase: React.FC<HeroShowcaseProps> = ({
  heroProduct,
  activeVariant,
  onSelectVariant,
}) => {
  const [viewMode, setViewMode] = useState<HeroViewMode>('lifestyle');

  return (
    <div className="relative bg-white border hairline-border rounded-2xl overflow-hidden p-4 sm:p-5 flex flex-col justify-between">
      {/* Top Interactive Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b hairline-border">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-widest text-[#71717A]">
            {viewMode === 'lifestyle' ? 'Uso Real · Praia & Casual' : 'Peça em Destaque'}
          </p>
          <p className="font-display text-2xl sm:text-[26px] font-semibold text-[#111111] tracking-tight">
            {heroProduct.name}
          </p>
        </div>

        <div
          className="inline-flex items-center p-1 rounded-xl bg-[#F6F5F1] border hairline-border"
          role="group"
          aria-label="Alternar visualização do destaque"
        >
          {(['lifestyle', 'studio'] as const).map((mode) => {
            const active = viewMode === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => setViewMode(mode)}
                className={`relative px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active ? 'text-[#FFFFFF]' : 'text-[#52525B] hover:text-[#111111]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="hero-mode-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-[#111111] rounded-lg"
                  />
                )}
                <span className="relative z-10">
                  {mode === 'lifestyle' ? 'Na Praia' : 'Produto'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Real Photo Stage with Interactive Transition */}
      <div className="relative my-4 rounded-xl overflow-hidden bg-[#EBEAE5] aspect-[4/3]">
        <AnimatePresence mode="wait">
          {viewMode === 'lifestyle' ? (
            <motion.div
              key="hero-lifestyle"
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="w-full h-full relative"
            >
              <img
                src={HERO_ASSETS.beachLifestyleSrc}
                alt={HERO_ASSETS.beachLifestyleAlt}
                className="w-full h-full object-cover object-center grayscale-[28%] contrast-[1.04]"
              />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#111111]/55 to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[#FFFFFF]">
                <span className="text-xs font-medium">
                  Itacaré-BA · Sol e dia casual
                </span>
                <span className="text-[11px] font-mono uppercase tracking-wider opacity-90">
                  {activeVariant.uvProtection}
                </span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={`hero-studio-${activeVariant.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="w-full h-full relative group"
            >
              <img
                src={heroProduct.imageSrc}
                alt={heroProduct.imageAlt}
                className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${activeVariant.photoFilterClass}`}
              />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[#111111] bg-[#FFFFFF]/90 backdrop-blur-xs px-3 py-2 rounded-lg border hairline-border">
                <span className="text-xs font-medium">{activeVariant.frameColorName}</span>
                <span className="text-[11px] font-mono tabular-nums text-[#52525B]">
                  {activeVariant.vlt}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Interactive Variant Controls */}
      <div className="pt-3 border-t hairline-border flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-wider text-[#71717A]">
            Acabamento selecionado
          </p>
          <p className="text-sm font-medium text-[#111111]">
            {activeVariant.name} ·{' '}
            <span className="text-[#52525B]">{activeVariant.lensColorName}</span>
          </p>
        </div>

        <div
          className="flex items-center gap-2"
          role="group"
          aria-label="Acabamentos Vivant Indonésia"
        >
          {heroProduct.variants.map((variant) => {
            const active = variant.id === activeVariant.id;
            return (
              <motion.button
                key={variant.id}
                type="button"
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => {
                  onSelectVariant(variant.id);
                  setViewMode('studio');
                }}
                title={variant.name}
                aria-label={`Selecionar ${variant.name}`}
                aria-pressed={active}
                className={`w-7 h-7 rounded-full border transition-all cursor-pointer ${
                  active
                    ? 'border-[#111111] ring-2 ring-[#111111]/25 scale-110'
                    : 'border-[#111111]/25'
                }`}
                style={{ backgroundColor: variant.swatchHex }}
              >
                <span className="sr-only">{variant.name}</span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

interface KitShowcaseProps {
  condition: LightCondition;
}

export const VivantKitShowcase: React.FC<KitShowcaseProps> = ({ condition }) => {
  const [inspectLens, setInspectLens] = useState(true);

  return (
    <div className="bg-white border hairline-border rounded-2xl p-5 sm:p-6 overflow-hidden space-y-5">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b hairline-border">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#71717A] block">
            Simulação óptica &amp; Kit padrão
          </span>
          <p className="text-sm font-semibold text-[#111111] mt-0.5">
            {condition.contextLabel}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setInspectLens((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F6F5F1] border hairline-border text-xs font-medium text-[#111111] hover:bg-[#EBEAE5] transition-colors cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5 text-[#52525B]" />
          {inspectLens ? 'Filtro UV400 ativado' : 'Sem filtro na tela'}
        </button>
      </div>

      {/* Real Unboxing Kit Photo with Animated Optical Filter Simulation */}
      <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-[#EBEAE5]">
        <img
          src={HERO_ASSETS.kitFlatlaySrc}
          alt={HERO_ASSETS.kitFlatlayAlt}
          className="w-full h-full object-cover"
        />

        {/* Animated Neutral Gray / Black Optical Tint Preview */}
        <motion.div
          animate={{
            opacity: inspectLens ? condition.overlayOpacity : 0,
          }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="pointer-events-none absolute inset-0 bg-[#111111]"
        />

        {/* Dynamic Bottom Spec Pill inside Frame */}
        <motion.div
          key={condition.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="absolute bottom-3 left-3 right-3 bg-[#FFFFFF]/92 backdrop-blur-xs border hairline-border rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2.5">
            <Sun className="w-4 h-4 text-[#111111] shrink-0" />
            <div>
              <p className="text-xs font-semibold text-[#111111]">
                {condition.lensRecommendation}
              </p>
              <p className="text-[11px] text-[#52525B]">{condition.uvRating}</p>
            </div>
          </div>

          <div className="text-right font-mono tabular-nums">
            <p className="text-[10px] uppercase tracking-wider text-[#71717A]">
              Transmissão de Luz
            </p>
            <p className="text-xs font-semibold text-[#111111]">{condition.vltRange}</p>
          </div>
        </motion.div>
      </div>

      {/* Animated VLT Gauge Meter */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-[#52525B] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#111111]" />
            Intensidade de filtragem solar para este cenário
          </span>
          <span className="font-mono font-semibold text-[#111111] tabular-nums">
            {100 - condition.vltPercent}% bloqueio de claridade
          </span>
        </div>
        <div className="h-2 w-full bg-[#EBEAE5] rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-[#111111]"
            initial={false}
            animate={{ width: `${100 - condition.vltPercent}%` }}
            transition={{ type: 'spring', stiffness: 220, damping: 24 }}
          />
        </div>
      </div>

      {/* Standard Kit Items Footer */}
      <div className="pt-4 border-t hairline-border grid grid-cols-3 gap-3 text-xs">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
            Embalagem
          </p>
          <p className="font-medium text-[#111111] mt-0.5">Caixa rígida branca</p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
            Proteção
          </p>
          <p className="font-medium text-[#111111] mt-0.5">Case de veludo preto</p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
            Limpeza
          </p>
          <p className="font-medium text-[#111111] mt-0.5">Paninho microfibra</p>
        </div>
      </div>
    </div>
  );
};

interface StoryVisualProps {
  story: QuemViveStory;
}

export const VivantStoryVisual: React.FC<StoryVisualProps> = ({ story }) => {
  return (
    <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-[#EBEAE5]">
      <img
        src={story.imageSrc}
        alt={story.imageAlt}
        className="w-full h-full object-cover object-center grayscale-[40%] transition-all duration-500 group-hover:scale-[1.04] group-hover:grayscale-0"
      />
    </div>
  );
};

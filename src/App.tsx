import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  Sun,
  Truck,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BRAND_NAME,
  BRAND_SLOGAN,
  BRAZIL_SHIPPING_REGIONS,
  CATALOG_FILTERS,
  FREE_SHIPPING_THRESHOLD,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LIGHT_CONDITIONS,
  ORIGIN_CITY,
  ProductCategoryFilter,
  PRODUCTS,
  QUEM_VIVE_STORIES,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from './data/catalog';
import {
  VivantHeroShowcase,
  VivantKitShowcase,
  VivantStoryVisual,
} from './components/VivantEditorialVisuals';
import { CartItem, VivantOrderDrawer } from './components/VivantOrderDrawer';

function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
  });
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState<ProductCategoryFilter>('todos');
  const [activeConditionId, setActiveConditionId] = useState<string>(LIGHT_CONDITIONS[0].id);
  const [selectedRegionId, setSelectedRegionId] = useState<string>(
    BRAZIL_SHIPPING_REGIONS[1].id
  );

  // Active variant per product card
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const product of PRODUCTS) {
      initial[product.id] = product.variants[0].id;
    }
    return initial;
  });

  // Cart / Sacola state
  const [cart, setCart] = useState<CartItem[]>([
    {
      productId: PRODUCTS[0].id,
      variantId: PRODUCTS[0].variants[0].id,
      quantity: 1,
    },
  ]);
  const [justAddedKey, setJustAddedKey] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const heroProduct = PRODUCTS[0];
  const heroActiveVariant =
    heroProduct.variants.find((v) => v.id === selectedVariants[heroProduct.id]) ??
    heroProduct.variants[0];

  const totalBagItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'todos') return PRODUCTS;
    return PRODUCTS.filter((p) => p.filterKey === activeFilter);
  }, [activeFilter]);

  const activeCondition =
    LIGHT_CONDITIONS.find((c) => c.id === activeConditionId) ?? LIGHT_CONDITIONS[0];

  const activeRegion =
    BRAZIL_SHIPPING_REGIONS.find((r) => r.id === selectedRegionId) ??
    BRAZIL_SHIPPING_REGIONS[1];

  const addToCart = (productId: string, variantId: string, openDrawerAfter = false) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === productId && item.variantId === variantId
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        return next;
      }
      return [...prev, { productId, variantId, quantity: 1 }];
    });

    const key = `${productId}-${variantId}`;
    setJustAddedKey(key);
    window.setTimeout(() => {
      setJustAddedKey((curr) => (curr === key ? null : curr));
    }, 1400);

    if (openDrawerAfter) {
      setDrawerOpen(true);
    }
  };

  const updateCartQuantity = (productId: string, variantId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.productId === productId && item.variantId === variantId) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const removeCartItem = (productId: string, variantId: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.variantId === variantId)
      )
    );
  };

  return (
    <div className="min-h-screen bg-[#F6F5F1] text-[#111111] flex flex-col">
      {/* Slim Top Hairline Announcement Strip */}
      <div className="bg-[#EBEAE5] border-b hairline-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-center text-center">
          <p className="text-[11px] sm:text-xs font-medium text-[#111111] truncate">
            Enviamos para todo o Brasil · Direto de{' '}
            <span className="font-semibold">{ORIGIN_CITY}</span>
            <span className="hidden sm:inline text-[#52525B]">
              {' '}
              — Todo pedido acompanha case de veludo e paninho de microfibra
            </span>
          </p>
        </div>
      </div>

      {/* 3-Zone Sticky Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#F6F5F1]/95 backdrop-blur-xs border-b hairline-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#topo"
            className="font-display text-2xl sm:text-[28px] font-semibold uppercase tracking-[0.18em] text-[#111111] whitespace-nowrap shrink-0"
          >
            {BRAND_NAME}
          </a>

          {/* Zone 2: Clean Single-Line Links */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52525B]"
          >
            <a
              href="#modelos"
              className="hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
            >
              Modelos
            </a>
            <a
              href="#protecao"
              className="hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
            >
              Praia &amp; Proteção
            </a>
            <a
              href="#quem-vive"
              className="hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
            >
              Quem Vive
            </a>
            <a
              href="#envio-brasil"
              className="hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
            >
              Envio Brasil
            </a>
          </nav>

          {/* Zone 3: Instagram + Primary Bag Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-[#52525B] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
              aria-label="Instagram @usvivant"
            >
              <Instagram className="w-3.5 h-3.5" />
              {INSTAGRAM_HANDLE}
            </a>

            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111111] text-[#FFFFFF] text-xs font-medium hover:bg-[#27272A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Sacola</span>
              <span className="font-mono tabular-nums text-[#D4D4D8]">
                ({totalBagItems})
              </span>
            </motion.button>
          </div>
        </div>
      </header>

      <main id="topo" className="flex-1">
        {/* SECTION 1: Split Editorial Hero */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-14 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="lg:col-span-6 space-y-6"
            >
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#52525B]">
                Use Vivant · {ORIGIN_CITY}
              </p>

              <h1 className="font-display text-5xl sm:text-6xl lg:text-[64px] font-semibold leading-[1.02] tracking-tight text-[#111111] text-balance">
                {BRAND_SLOGAN} da praia ao uso casual.
              </h1>

              <p className="text-base sm:text-lg text-[#52525B] leading-relaxed max-w-xl">
                Óculos com lentes reais UV400 pensados para dias claros na costa e
                produções casuais na cidade. Estética limpa em preto, branco, off-white e
                cinza direto da Bahia para todo o Brasil.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <motion.a
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  href="#modelos"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#111111] text-[#FFFFFF] text-sm font-medium hover:bg-[#27272A] transition-colors whitespace-nowrap shrink-0"
                >
                  Explorar coleção
                  <ArrowRight className="w-4 h-4" />
                </motion.a>

                <motion.button
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white border hairline-border text-sm font-medium text-[#111111] hover:bg-[#EBEAE5] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Truck className="w-4 h-4 text-[#52525B]" />
                  Simular frete Brasil
                </motion.button>
              </div>

              {/* Unboxed Tabular Spec Strip */}
              <div className="pt-6 border-t hairline-border grid grid-cols-3 gap-4 sm:gap-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#71717A]">
                    Óptica
                  </p>
                  <p className="text-sm font-semibold text-[#111111] mt-1 tabular-nums">
                    UV400 Certificado
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#71717A]">
                    Kit Incluso
                  </p>
                  <p className="text-sm font-semibold text-[#111111] mt-1">
                    Veludo + Microfibra
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#71717A]">
                    Ocasião
                  </p>
                  <p className="text-sm font-semibold text-[#111111] mt-1">
                    Praia &amp; Casual
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
              className="lg:col-span-6"
            >
              <VivantHeroShowcase
                heroProduct={heroProduct}
                activeVariant={heroActiveVariant}
                onSelectVariant={(variantId) =>
                  setSelectedVariants((prev) => ({
                    ...prev,
                    [heroProduct.id]: variantId,
                  }))
                }
              />
            </motion.div>
          </div>
        </section>

        {/* SECTION 2: Interactive Eyewear Collection */}
        <section
          id="modelos"
          className="border-t hairline-border bg-white py-16 sm:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#71717A]">
                  Coleção oficial
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#111111] mt-2 text-balance">
                  Modelos reais para praia e dia a dia
                </h2>
              </div>

              {/* Animated Segmented Filter Tabs */}
              <div
                className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#F6F5F1] border hairline-border"
                role="tablist"
                aria-label="Filtrar modelos por estilo"
              >
                {CATALOG_FILTERS.map((filter) => {
                  const active = activeFilter === filter.key;
                  return (
                    <button
                      key={filter.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveFilter(filter.key)}
                      className={`relative px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active ? 'text-[#FFFFFF]' : 'text-[#52525B] hover:text-[#111111]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="vivant-filter-tab"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                          className="absolute inset-0 bg-[#111111] rounded-lg"
                        />
                      )}
                      <span className="relative z-10">{filter.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Uniform 3-Column Studio Grid with Interactive Layout Animation */}
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
            >
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => {
                  const activeVariantId =
                    selectedVariants[product.id] ?? product.variants[0].id;
                  const activeVariant =
                    product.variants.find((v) => v.id === activeVariantId) ??
                    product.variants[0];
                  const addedKey = `${product.id}-${activeVariant.id}`;
                  const isJustAdded = justAddedKey === addedKey;

                  return (
                    <motion.article
                      layout
                      key={product.id}
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.25 }}
                      whileHover={{ y: -3 }}
                      className="group bg-[#F6F5F1] border hairline-border rounded-2xl p-5 flex flex-col justify-between transition-shadow duration-200 hover:shadow-md"
                    >
                      <div>
                        {/* Real Studio Product Photo Stage */}
                        <div className="relative bg-white border hairline-border rounded-xl aspect-[4/3] overflow-hidden">
                          {product.editorialTag && (
                            <span className="absolute top-3 left-3 z-10 text-[10px] font-mono uppercase tracking-wider text-[#111111] bg-[#FFFFFF]/88 backdrop-blur-xs px-2 py-0.5 rounded-md border hairline-border">
                              {product.editorialTag}
                            </span>
                          )}
                          <span className="absolute top-3 right-3 z-10 text-[10px] font-mono text-[#52525B] bg-[#FFFFFF]/88 backdrop-blur-xs px-2 py-0.5 rounded-md border hairline-border tabular-nums">
                            {product.weightGrams}g
                          </span>

                          <img
                            src={product.imageSrc}
                            alt={product.imageAlt}
                            className={`w-full h-full object-cover object-center transition-all duration-500 group-hover:scale-[1.04] ${activeVariant.photoFilterClass}`}
                          />

                          {/* Subtle Interactive Diagonal Light Sweep on Hover */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent"
                          />
                        </div>

                        {/* Metadata Header */}
                        <div className="mt-4">
                          <p className="text-[11px] font-mono uppercase tracking-wider text-[#71717A]">
                            {product.occasionTag} · {product.fitWidth}
                          </p>
                          <h3 className="text-lg font-semibold text-[#111111] mt-1">
                            {product.name}
                          </h3>
                          <p className="text-xs text-[#52525B] mt-1 leading-relaxed">
                            {product.shortDescription}
                          </p>
                        </div>

                        {/* Monochrome Swatch Selector */}
                        <div className="mt-4 pt-3 border-t hairline-border flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-[#111111] truncate">
                              {activeVariant.name}
                            </p>
                            <p className="text-[11px] font-mono text-[#71717A] truncate">
                              {activeVariant.lensColorName} · {activeVariant.vlt}
                            </p>
                          </div>

                          <div
                            className="flex items-center gap-1.5 shrink-0"
                            role="group"
                            aria-label={`Cores de ${product.name}`}
                          >
                            {product.variants.map((variant) => {
                              const selected = variant.id === activeVariant.id;
                              return (
                                <motion.button
                                  key={variant.id}
                                  type="button"
                                  whileHover={{ scale: 1.15 }}
                                  whileTap={{ scale: 0.92 }}
                                  onClick={() =>
                                    setSelectedVariants((prev) => ({
                                      ...prev,
                                      [product.id]: variant.id,
                                    }))
                                  }
                                  title={variant.name}
                                  aria-label={`Cor ${variant.name}`}
                                  aria-pressed={selected}
                                  className={`w-5 h-5 rounded-full border transition-all cursor-pointer ${
                                    selected
                                      ? 'border-[#111111] ring-2 ring-[#111111]/25 scale-110'
                                      : 'border-[#111111]/25'
                                  }`}
                                  style={{ backgroundColor: variant.swatchHex }}
                                />
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {/* Pricing & Actions */}
                      <div className="mt-5 pt-4 border-t hairline-border space-y-3">
                        <div>
                          <p className="text-lg font-semibold text-[#111111] tabular-nums">
                            {formatBRL(product.pricePix)}{' '}
                            <span className="text-xs font-normal text-[#52525B]">
                              no Pix
                            </span>
                          </p>
                          <p className="text-[11px] text-[#71717A] tabular-nums">
                            ou {product.installments}x de{' '}
                            {formatBRL(Math.round(product.priceCard / product.installments))}{' '}
                            sem juros ({formatBRL(product.priceCard)})
                          </p>
                        </div>

                        <div className="grid grid-cols-5 gap-2">
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.96 }}
                            onClick={() => addToCart(product.id, activeVariant.id, false)}
                            className={`col-span-3 py-2.5 px-3 rounded-xl text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                              isJustAdded
                                ? 'bg-[#3F3F46] text-[#FFFFFF]'
                                : 'bg-[#111111] text-[#FFFFFF] hover:bg-[#27272A]'
                            }`}
                          >
                            {isJustAdded ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                Na sacola
                              </>
                            ) : (
                              <>
                                <ShoppingBag className="w-3.5 h-3.5" />
                                Adicionar
                              </>
                            )}
                          </motion.button>

                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.96 }}
                            onClick={() => addToCart(product.id, activeVariant.id, true)}
                            className="col-span-2 py-2.5 px-3 rounded-xl bg-white border hairline-border text-[#111111] text-xs font-medium hover:bg-[#EBEAE5] transition-colors cursor-pointer"
                          >
                            Pedir agora
                          </motion.button>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* SECTION 3: Praia, Uso Casual & Simulador UV400 */}
        <section
          id="protecao"
          className="border-t hairline-border bg-[#F6F5F1] py-16 sm:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#71717A]">
                    Proteção UV400 &amp; Kit Vivant
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#111111] mt-2 text-balance">
                    Conforto visual da areia ao asfalto
                  </h2>
                  <p className="text-sm sm:text-base text-[#52525B] mt-3 leading-relaxed">
                    Toque nos cenários abaixo para testar a filtragem de luz das nossas
                    lentes e conferir o kit real que acompanha cada pedido.
                  </p>
                </div>

                {/* Interactive Light Condition Selector */}
                <div className="space-y-2.5">
                  {LIGHT_CONDITIONS.map((condition) => {
                    const active = condition.id === activeCondition.id;
                    return (
                      <motion.button
                        key={condition.id}
                        type="button"
                        whileTap={{ scale: 0.99 }}
                        onClick={() => setActiveConditionId(condition.id)}
                        className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer ${
                          active
                            ? 'bg-white border-[#111111] shadow-xs'
                            : 'bg-[#EBEAE5]/60 hairline-border hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-sm font-semibold text-[#111111] flex items-center gap-2">
                            <Sun className="w-4 h-4 text-[#111111]" />
                            {condition.title}
                          </span>
                          <span className="text-[11px] font-mono text-[#52525B] tabular-nums">
                            {condition.vltRange}
                          </span>
                        </div>
                        <p className="text-xs text-[#52525B] mt-1.5 leading-relaxed">
                          {condition.summary}
                        </p>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-7">
                <VivantKitShowcase condition={activeCondition} />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: Quem Vive (@usvivant) Beach/Casual Lookbook & Envio Nacional */}
        <section
          id="quem-vive"
          className="border-t hairline-border bg-white py-16 sm:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#71717A]">
                    Lookbook {INSTAGRAM_HANDLE}
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#111111] mt-2">
                    Praia, brisa e uso casual sem esforço
                  </h2>
                </div>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#111111] border hairline-border px-4 py-2.5 rounded-xl bg-[#F6F5F1] hover:bg-[#EBEAE5] transition-colors whitespace-nowrap shrink-0"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  Acompanhar {INSTAGRAM_HANDLE}
                  <ExternalLink className="w-3 h-3 text-[#71717A]" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                {QUEM_VIVE_STORIES.map((story, idx) => (
                  <motion.div
                    key={story.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="group bg-[#F6F5F1] border hairline-border rounded-2xl p-4 flex flex-col"
                  >
                    <VivantStoryVisual story={story} />
                    <div className="pt-4 px-1 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-[11px] font-mono uppercase tracking-wider text-[#71717A]">
                          {story.place}
                        </p>
                        <h3 className="text-base font-semibold text-[#111111] mt-1">
                          {story.title}
                        </h3>
                        <p className="text-xs text-[#52525B] mt-1.5 leading-relaxed">
                          {story.caption}
                        </p>
                      </div>
                      <p className="text-[11px] font-mono text-[#52525B] mt-4 pt-3 border-t hairline-border">
                        {story.modelUsed}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Nationwide Shipping & Itacaré Boutique Simulator */}
            <div
              id="envio-brasil"
              className="bg-[#F6F5F1] border hairline-border rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#52525B] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#111111]" />
                  De {ORIGIN_CITY} para todo o país
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#111111] text-balance">
                  Enviamos para todo o Brasil
                </h2>
                <p className="text-sm text-[#52525B] leading-relaxed">
                  Pedidos despachados diretamente de Itacaré-BA em caixa rígida com
                  rastreio. Compras acima de{' '}
                  <strong className="text-[#111111] tabular-nums">
                    {formatBRL(FREE_SHIPPING_THRESHOLD)}
                  </strong>{' '}
                  têm frete grátis nacional.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    type="button"
                    onClick={() => setDrawerOpen(true)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#111111] text-[#FFFFFF] text-xs font-medium hover:bg-[#27272A] transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Abrir sacola com essa região
                  </motion.button>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white border hairline-border text-xs font-medium text-[#111111] hover:bg-[#EBEAE5] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#52525B]" />
                    Dúvidas no WhatsApp
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {BRAZIL_SHIPPING_REGIONS.map((region) => {
                  const selected = region.id === activeRegion.id;
                  return (
                    <motion.button
                      key={region.id}
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedRegionId(region.id)}
                      className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                        selected
                          ? 'bg-white border-[#111111] shadow-xs'
                          : 'bg-white/65 hairline-border hover:bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-semibold text-[#111111]">
                          {region.regionName}
                        </span>
                        <span className="text-xs font-mono font-semibold text-[#111111] tabular-nums shrink-0">
                          {region.baseFee === 0
                            ? 'Grátis'
                            : formatBRL(region.baseFee)}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#71717A] mt-1">
                        {region.statesLabel}
                      </p>
                      <p className="text-[11px] font-mono text-[#111111] mt-2">
                        Prazo: {region.deliveryDays}
                      </p>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Monochrome Dark Editorial Footer */}
      <footer className="bg-[#111111] text-[#FFFFFF] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            <div className="md:col-span-5 space-y-3">
              <p className="font-display text-2xl font-semibold uppercase tracking-[0.2em]">
                {BRAND_NAME}
              </p>
              <p className="text-sm text-[#D4D4D8] max-w-sm leading-relaxed">
                {BRAND_SLOGAN}. Óculos com proteção UV400 para praia e uso casual direto de{' '}
                {ORIGIN_CITY} para todo o Brasil.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2 text-xs">
              <p className="font-mono uppercase tracking-wider text-[#A1A1AA] mb-3">
                Navegação
              </p>
              <a href="#modelos" className="block text-[#E4E4E7] hover:text-white">
                Modelos UV400
              </a>
              <a href="#protecao" className="block text-[#E4E4E7] hover:text-white">
                Praia &amp; Proteção
              </a>
              <a href="#quem-vive" className="block text-[#E4E4E7] hover:text-white">
                Quem Vive · Lookbook
              </a>
              <a href="#envio-brasil" className="block text-[#E4E4E7] hover:text-white">
                Envio para todo o Brasil
              </a>
            </div>

            <div className="md:col-span-4 space-y-2 text-xs">
              <p className="font-mono uppercase tracking-wider text-[#A1A1AA] mb-3">
                Atendimento &amp; Loja Física
              </p>
              <p className="text-[#E4E4E7] flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#A1A1AA]" />
                {ORIGIN_CITY} · Atendimento presencial e envio nacional
              </p>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E4E4E7] hover:text-white flex items-center gap-2"
              >
                <Instagram className="w-3.5 h-3.5 text-[#A1A1AA]" />
                Instagram {INSTAGRAM_HANDLE}
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E4E4E7] hover:text-white flex items-center gap-2"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#A1A1AA]" />
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
              <p className="text-[#A1A1AA] flex items-center gap-2 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#A1A1AA]" />
                Proteção UV400 certificada em todos os modelos
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A1A1AA]">
            <p>© {new Date().getFullYear()} Use Vivant · {ORIGIN_CITY}</p>
            <p className="font-mono">{BRAND_SLOGAN}</p>
          </div>
        </div>
      </footer>

      <VivantOrderDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        cart={cart}
        selectedRegionId={selectedRegionId}
        onChangeRegionId={setSelectedRegionId}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeCartItem}
      />
    </div>
  );
}

import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Copy,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import {
  BRAND_NAME,
  BRAZIL_SHIPPING_REGIONS,
  FREE_SHIPPING_THRESHOLD,
  ORIGIN_CITY,
  PRODUCTS,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '../data/catalog';

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}

interface VivantOrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  selectedRegionId: string;
  onChangeRegionId: (regionId: string) => void;
  onUpdateQuantity: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
}

type PaymentMethod = 'pix' | 'cartao';

function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
  });
}

export const VivantOrderDrawer: React.FC<VivantOrderDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  selectedRegionId,
  onChangeRegionId,
  onUpdateQuantity,
  onRemoveItem,
}) => {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pix');
  const [customerName, setCustomerName] = useState('');
  const [cityAndState, setCityAndState] = useState('');
  const [cep, setCep] = useState('');
  const [copiedSummary, setCopiedSummary] = useState(false);

  const selectedRegion =
    BRAZIL_SHIPPING_REGIONS.find((r) => r.id === selectedRegionId) ??
    BRAZIL_SHIPPING_REGIONS[1];

  const resolvedItems = useMemo(() => {
    return cart
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return null;
        const variant =
          product.variants.find((v) => v.id === item.variantId) ?? product.variants[0];
        return {
          ...item,
          product,
          variant,
        };
      })
      .filter((entry): entry is NonNullable<typeof entry> => entry !== null);
  }, [cart]);

  const subtotalPix = useMemo(
    () =>
      resolvedItems.reduce(
        (sum, entry) => sum + entry.product.pricePix * entry.quantity,
        0
      ),
    [resolvedItems]
  );

  const subtotalCard = useMemo(
    () =>
      resolvedItems.reduce(
        (sum, entry) => sum + entry.product.priceCard * entry.quantity,
        0
      ),
    [resolvedItems]
  );

  const subtotalActive = paymentMethod === 'pix' ? subtotalPix : subtotalCard;

  const isFreeShipping =
    resolvedItems.length > 0 &&
    (selectedRegion.baseFee === 0 || subtotalActive >= FREE_SHIPPING_THRESHOLD);

  const shippingFee =
    resolvedItems.length === 0 ? 0 : isFreeShipping ? 0 : selectedRegion.baseFee;

  const totalAmount = subtotalActive + shippingFee;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotalActive);

  const orderSummaryText = useMemo(() => {
    const lines: string[] = [
      `Olá ${BRAND_NAME}! Quero fechar meu pedido:`,
      '',
      ...resolvedItems.map(
        (entry) =>
          `• ${entry.quantity}x ${entry.product.name} (${entry.variant.name}) — ${formatBRL(
            (paymentMethod === 'pix'
              ? entry.product.pricePix
              : entry.product.priceCard) * entry.quantity
          )}`
      ),
      '',
      `Pagamento: ${paymentMethod === 'pix' ? 'Pix à vista' : 'Cartão em até 6x sem juros'}`,
      `Região de envio: ${selectedRegion.regionName} (${selectedRegion.deliveryDays})`,
      `Frete: ${shippingFee === 0 ? 'Grátis' : formatBRL(shippingFee)}`,
      `Total: ${formatBRL(totalAmount)}`,
    ];

    if (customerName.trim()) {
      lines.push(`Nome: ${customerName.trim()}`);
    }
    if (cityAndState.trim() || cep.trim()) {
      lines.push(
        `Destino: ${[cityAndState.trim(), cep.trim() ? `CEP ${cep.trim()}` : '']
          .filter(Boolean)
          .join(' · ')}`
      );
    }

    lines.push('', 'Acompanha caixa Vivant, case de veludo e paninho de microfibra.');
    return lines.join('\n');
  }, [
    resolvedItems,
    paymentMethod,
    selectedRegion,
    shippingFee,
    totalAmount,
    customerName,
    cityAndState,
    cep,
  ]);

  const whatsappHref = useMemo(() => {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(orderSummaryText)}`;
  }, [orderSummaryText]);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(orderSummaryText);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      setCopiedSummary(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex justify-end bg-[#111111]/45 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="vivant-sacola-title"
        >
          {/* Backdrop Click Catcher */}
          <button
            type="button"
            onClick={onClose}
            className="flex-1 h-full cursor-default"
            aria-label="Fechar sacola"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="w-full max-w-lg h-full bg-[#F6F5F1] border-l hairline-border flex flex-col shadow-2xl"
          >
            {/* Drawer Header */}
            <div className="px-6 py-4 border-b hairline-border bg-white flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4 text-[#111111]" />
                <h2
                  id="vivant-sacola-title"
                  className="font-display text-2xl font-semibold text-[#111111]"
                >
                  Sua Sacola Vivant
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg text-[#52525B] hover:text-[#111111] hover:bg-[#EBEAE5] transition-colors cursor-pointer"
                aria-label="Fechar sacola"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {/* Free Shipping Progress Strip */}
              {resolvedItems.length > 0 && selectedRegion.baseFee > 0 && (
                <div className="bg-white border hairline-border rounded-xl p-4">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-medium text-[#111111] flex items-center gap-1.5">
                      <Truck className="w-3.5 h-3.5 text-[#52525B]" />
                      {isFreeShipping
                        ? 'Frete grátis liberado para todo o Brasil'
                        : `Faltam ${formatBRL(remainingForFreeShipping)} para frete grátis`}
                    </span>
                    <span className="font-mono text-[11px] text-[#71717A] tabular-nums">
                      {Math.min(
                        100,
                        Math.round((subtotalActive / FREE_SHIPPING_THRESHOLD) * 100)
                      )}
                      %
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-[#EBEAE5] rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-[#111111]"
                      initial={false}
                      animate={{
                        width: `${Math.min(
                          100,
                          (subtotalActive / FREE_SHIPPING_THRESHOLD) * 100
                        )}%`,
                      }}
                      transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                    />
                  </div>
                </div>
              )}

              {/* Bag Items */}
              {resolvedItems.length === 0 ? (
                <div className="bg-white border hairline-border rounded-xl p-8 text-center">
                  <p className="font-display text-2xl text-[#111111]">
                    Sua sacola está vazia
                  </p>
                  <p className="text-sm text-[#52525B] mt-2">
                    Escolha um modelo Vivant para simular o frete e finalizar seu pedido.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-5 px-5 py-2.5 bg-[#111111] text-[#FFFFFF] text-xs font-medium uppercase tracking-wider rounded-lg hover:bg-[#27272A] transition-colors cursor-pointer"
                  >
                    Explorar coleção
                  </button>
                </div>
              ) : (
                <ul className="space-y-3">
                  {resolvedItems.map(({ product, variant, quantity }) => {
                    const unitPrice =
                      paymentMethod === 'pix' ? product.pricePix : product.priceCard;
                    return (
                      <motion.li
                        layout
                        key={`${product.id}-${variant.id}`}
                        className="bg-white border hairline-border rounded-xl p-4 flex items-center gap-4"
                      >
                        <div className="w-20 h-16 shrink-0 bg-[#F6F5F1] rounded-lg border hairline-border overflow-hidden">
                          <img
                            src={product.imageSrc}
                            alt={product.imageAlt}
                            className={`w-full h-full object-cover ${variant.photoFilterClass}`}
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h3 className="text-sm font-semibold text-[#111111] truncate">
                                {product.name}
                              </h3>
                              <p className="text-xs text-[#52525B] truncate">
                                {variant.name} · {variant.uvProtection}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(product.id, variant.id)}
                              className="p-1 text-[#71717A] hover:text-[#111111] transition-colors cursor-pointer"
                              aria-label={`Remover ${product.name}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between gap-3">
                            <div className="inline-flex items-center border hairline-border rounded-lg bg-[#F6F5F1]">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(product.id, variant.id, -1)}
                                className="p-1.5 text-[#52525B] hover:text-[#111111] cursor-pointer"
                                aria-label="Diminuir quantidade"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-2.5 text-xs font-mono font-medium tabular-nums text-[#111111]">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(product.id, variant.id, 1)}
                                className="p-1.5 text-[#52525B] hover:text-[#111111] cursor-pointer"
                                aria-label="Aumentar quantidade"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <p className="text-sm font-semibold text-[#111111] tabular-nums">
                              {formatBRL(unitPrice * quantity)}
                            </p>
                          </div>
                        </div>
                      </motion.li>
                    );
                  })}
                </ul>
              )}

              {/* Included Kit Reminder */}
              {resolvedItems.length > 0 && (
                <div className="flex items-start gap-2.5 text-xs text-[#52525B] px-1">
                  <ShieldCheck className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" />
                  <span>
                    Todo pedido acompanha{' '}
                    <strong className="text-[#111111]">case de veludo</strong>,{' '}
                    <strong className="text-[#111111]">paninho de microfibra</strong> e
                    caixa rígida Vivant.
                  </span>
                </div>
              )}

              {/* Region & Brazil Shipping Simulator */}
              {resolvedItems.length > 0 && (
                <div className="bg-white border hairline-border rounded-xl p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-mono uppercase tracking-wider text-[#52525B] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#111111]" />
                      Envio a partir de {ORIGIN_CITY}
                    </p>
                    <span className="text-[11px] font-mono text-[#111111]">
                      {selectedRegion.deliveryDays}
                    </span>
                  </div>

                  <div>
                    <label
                      htmlFor="region-select"
                      className="block text-xs font-medium text-[#111111] mb-1.5"
                    >
                      Região de entrega no Brasil
                    </label>
                    <select
                      id="region-select"
                      value={selectedRegion.id}
                      onChange={(e) => onChangeRegionId(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm bg-[#F6F5F1] border hairline-border rounded-lg text-[#111111] focus:outline-none focus:border-[#111111]"
                    >
                      {BRAZIL_SHIPPING_REGIONS.map((region) => (
                        <option key={region.id} value={region.id}>
                          {region.regionName} ({region.deliveryDays})
                        </option>
                      ))}
                    </select>
                    <p className="text-[11px] text-[#71717A] mt-1.5">
                      {selectedRegion.carrierNote}
                    </p>
                  </div>

                  {/* Payment Toggle */}
                  <div>
                    <p className="text-xs font-medium text-[#111111] mb-1.5">
                      Forma de pagamento
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('pix')}
                        className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer text-left ${
                          paymentMethod === 'pix'
                            ? 'bg-[#111111] text-[#FFFFFF] border-[#111111]'
                            : 'bg-[#F6F5F1] text-[#111111] hairline-border hover:bg-[#EBEAE5]'
                        }`}
                      >
                        <span className="block font-semibold">Pix à vista</span>
                        <span className="block text-[11px] opacity-80 tabular-nums">
                          {formatBRL(subtotalPix)}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('cartao')}
                        className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer text-left ${
                          paymentMethod === 'cartao'
                            ? 'bg-[#111111] text-[#FFFFFF] border-[#111111]'
                            : 'bg-[#F6F5F1] text-[#111111] hairline-border hover:bg-[#EBEAE5]'
                        }`}
                      >
                        <span className="block font-semibold">Até 6x sem juros</span>
                        <span className="block text-[11px] opacity-80 tabular-nums">
                          {formatBRL(subtotalCard)}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Optional Recipient Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    <div>
                      <label htmlFor="vivant-name" className="sr-only">
                        Seu nome
                      </label>
                      <input
                        id="vivant-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Seu nome (opcional)"
                        className="w-full px-3 py-2 text-xs bg-[#F6F5F1] border hairline-border rounded-lg text-[#111111] placeholder:text-[#71717A] focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                    <div>
                      <label htmlFor="vivant-city" className="sr-only">
                        Cidade e UF
                      </label>
                      <input
                        id="vivant-city"
                        type="text"
                        value={cityAndState}
                        onChange={(e) => setCityAndState(e.target.value)}
                        placeholder="Cidade / UF (ex: Salvador, BA)"
                        className="w-full px-3 py-2 text-xs bg-[#F6F5F1] border hairline-border rounded-lg text-[#111111] placeholder:text-[#71717A] focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="vivant-cep" className="sr-only">
                        CEP
                      </label>
                      <input
                        id="vivant-cep"
                        type="text"
                        value={cep}
                        onChange={(e) => setCep(e.target.value)}
                        placeholder="CEP para cálculo exato no WhatsApp (opcional)"
                        className="w-full px-3 py-2 text-xs bg-[#F6F5F1] border hairline-border rounded-lg text-[#111111] placeholder:text-[#71717A] focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Footer Totals & CTAs */}
            {resolvedItems.length > 0 && (
              <div className="p-6 border-t hairline-border bg-white space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex items-center justify-between text-[#52525B]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{formatBRL(subtotalActive)}</span>
                  </div>
                  <div className="flex items-center justify-between text-[#52525B]">
                    <span>Frete ({selectedRegion.regionName.split(' ')[0]})</span>
                    <span className="tabular-nums font-medium text-[#111111]">
                      {shippingFee === 0 ? 'Grátis' : formatBRL(shippingFee)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t hairline-border text-base font-semibold text-[#111111]">
                    <span>Total estimado</span>
                    <span className="tabular-nums">{formatBRL(totalAmount)}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 bg-[#111111] text-[#FFFFFF] rounded-xl text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#27272A] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Finalizar pedido no WhatsApp · {WHATSAPP_DISPLAY}
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="w-full py-2.5 px-4 bg-[#F6F5F1] border hairline-border text-[#111111] rounded-xl text-xs font-medium flex items-center justify-center gap-2 hover:bg-[#EBEAE5] transition-colors cursor-pointer"
                  >
                    {copiedSummary ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#111111]" />
                        Resumo copiado para área de transferência
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copiar resumo do pedido
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

import React, { useState } from 'react';
import {
  TrendingUp,
  ShieldCheck,
  Zap,
  ShoppingCart,
  Check,
  Clock,
  Globe,
  Lock,
  ArrowRight,
  ChevronRight,
  Users,
  PlayCircle,
  Share2
} from 'lucide-react';
import { detailedServicesData } from '../../data/servicesData';
import { ServiceProduct, ProductVariant } from '../../types';
import { handleLinkClick } from '../../utils/navigation';
import { getProductPath } from '../../utils/urlHelpers';

interface SmmCategoryPageProps {
  onSelectServicePage: (serviceId: string) => void;
  onQuickBuy: (product: ServiceProduct, quantity: number, packageId?: string) => void;
  onAddToCart: (product: ServiceProduct, quantity: number, packageId?: string, packageName?: string) => void;
  onNavigateHome?: () => void;
  onNavigateToPricing?: () => void;
  onNavigateToContact?: () => void;
}

export const SmmCategoryPage: React.FC<SmmCategoryPageProps> = ({
  onSelectServicePage,
  onQuickBuy,
  onAddToCart,
  onNavigateHome,
  onNavigateToContact
}) => {
  const smmProducts = detailedServicesData.filter(
    (p) => p.category === 'smm' || p.id.includes('-smm-')
  );

  const [selectedVariantIds, setSelectedVariantIds] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    smmProducts.forEach((product) => {
      const popular = product.variants?.find((v) => v.isPopular) || product.variants?.[0];
      if (popular) {
        initial[product.id] = popular.id;
      }
    });
    return initial;
  });

  const handleSelectVariant = (productId: string, variantId: string) => {
    setSelectedVariantIds((prev) => ({
      ...prev,
      [productId]: variantId
    }));
  };

  const getProductIcon = (productId: string) => {
    if (productId.includes('youtube')) return PlayCircle;
    if (productId.includes('tiktok')) return Share2;
    return Users;
  };

  const getPlatformLabel = (productId: string) => {
    if (productId.includes('youtube')) return 'YouTube Monetization';
    if (productId.includes('tiktok')) return 'TikTok & Facebook';
    return 'Instagram Growth';
  };

  const buildVariantProduct = (product: ServiceProduct, variant?: ProductVariant): ServiceProduct => ({
    ...product,
    unitPrice: variant ? variant.unitPrice : product.unitPrice,
    basePrice: variant ? variant.unitPrice : product.basePrice
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Breadcrumb Bar */}
      <div className="border-b border-slate-800 bg-slate-950/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <nav className="flex items-center gap-2 text-xs font-medium text-slate-400">
            <a
              href="/"
              onClick={(e) => {
                if (onNavigateHome) handleLinkClick(e, onNavigateHome);
              }}
              className="hover:text-indigo-400 transition-colors"
            >
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-indigo-400 font-bold">SMM Services</span>
          </nav>

          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400">
            <span>No Password Required</span>
            <span aria-hidden="true">·</span>
            <span className="text-emerald-400 font-semibold">30-Day Refill Guarantee</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-14 pb-16 overflow-hidden border-b border-slate-800 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-600/15 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <p className="text-xs font-semibold tracking-wide text-indigo-400 mb-3">
            Social Media Marketing · Instagram · YouTube · TikTok · Facebook
          </p>

          <h1
            className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight max-w-4xl mx-auto"
            style={{ textWrap: 'balance' }}
          >
            Scale Social Proof Faster With{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-300 bg-clip-text text-transparent">
              High-Retention SMM Growth
            </span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Real-looking followers, monetization-safe YouTube watch hours, and targeted engagement delivered via natural drip-feed pacing—backed by a 30-day refill warranty.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300">
            <span>Instagram 1k from <strong className="text-white tabular-nums">$12</strong></span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <span>YouTube 1k Subs <strong className="text-white tabular-nums">$55</strong></span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <span>4,000 Watch Hours <strong className="text-white tabular-nums">$95</strong></span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <span>TikTok 1k Live-Ready <strong className="text-white tabular-nums">$15</strong></span>
          </div>
        </div>
      </section>

      {/* SMM Products Grid */}
      <section className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            SMM Packages &amp; Agency Growth Plans
          </h2>
          <p className="text-slate-400 mt-2 text-sm sm:text-base">
            Pick your platform, choose a tier below, and add multiple variants to your cart or place an instant order.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {smmProducts.map((product) => {
            const variants = product.variants || [];
            const activeVariant =
              variants.find((v) => v.id === selectedVariantIds[product.id]) || variants[0];
            const PlatformIcon = getProductIcon(product.id);
            const variantLabel = activeVariant
              ? `${product.name} (${activeVariant.shortLabel || activeVariant.name})`
              : product.name;

            return (
              <div
                key={product.id}
                className="bg-slate-900/90 rounded-3xl border border-slate-800 hover:border-indigo-500/50 transition-all duration-200 overflow-hidden flex flex-col justify-between shadow-xl group bpg-card-lift"
              >
                <div className="p-6 sm:p-7">
                  {/* Quiet Metadata Header */}
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-4">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-indigo-400">
                      <PlatformIcon className="w-4 h-4" />
                      <span>{getPlatformLabel(product.id)}</span>
                    </span>
                    <span className="tabular-nums text-emerald-400 font-semibold">
                      {product.inStock.toLocaleString()} Available
                    </span>
                  </div>

                  {/* Product Title & Description */}
                  <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-indigo-300 transition-colors leading-snug">
                    {product.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                    {product.shortDesc}
                  </p>

                  {/* Interactive Variant Selector */}
                  <div className="mt-6">
                    <span className="text-xs font-semibold text-slate-300 block mb-2.5">
                      Choose Growth Package
                    </span>

                    <div className="space-y-2">
                      {variants.map((variant) => {
                        const isSelected = activeVariant?.id === variant.id;
                        return (
                          <button
                            key={variant.id}
                            type="button"
                            onClick={() => handleSelectVariant(product.id, variant.id)}
                            className={`w-full p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-indigo-500/15 border-indigo-500 text-white'
                                : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold">{variant.shortLabel}</span>
                              <span className="text-sm font-black text-indigo-300 tabular-nums">
                                ${variant.unitPrice.toFixed(2)}
                              </span>
                            </div>
                            <span className="text-[11px] text-slate-400 block mt-1 line-clamp-1">
                              {variant.description}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Selected Summary */}
                  <div className="mt-5 p-4 rounded-2xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <span className="text-[11px] text-slate-400 block">Selected Tier</span>
                      <span className="text-sm font-bold text-white truncate block">
                        {activeVariant?.shortLabel || product.age}
                      </span>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-2xl font-black text-white tabular-nums">
                        ${(activeVariant?.unitPrice ?? product.basePrice).toFixed(2)}
                      </span>
                      <span className="text-[11px] text-slate-400 block">One-Time · Refillable</span>
                    </div>
                  </div>

                  {/* Feature List */}
                  <div className="mt-5 space-y-2">
                    {product.features.slice(0, 5).map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="p-6 pt-5 bg-slate-950/60 border-t border-slate-800 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      onQuickBuy(
                        buildVariantProduct(product, activeVariant),
                        1,
                        activeVariant?.id
                      )
                    }
                    className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-4 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Zap className="w-4 h-4 fill-current text-amber-300" />
                    <span>Instant Order (${(activeVariant?.unitPrice ?? product.basePrice).toFixed(2)})</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onAddToCart(
                        buildVariantProduct(product, activeVariant),
                        1,
                        activeVariant?.id,
                        variantLabel
                      )
                    }
                    className="w-full bg-slate-800 hover:bg-slate-700 text-white font-semibold py-2.5 px-4 rounded-xl text-xs border border-slate-700 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ShoppingCart className="w-3.5 h-3.5 text-slate-300" />
                    <span>Add {activeVariant?.shortLabel || 'Pack'} to Cart</span>
                  </button>

                  <a
                    href={getProductPath(product)}
                    onClick={(e) => {
                      handleLinkClick(e, () => onSelectServicePage(product.id));
                    }}
                    className="text-center text-xs font-semibold text-slate-400 hover:text-indigo-400 py-1.5 transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>View Full Details &amp; Specifications</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Safety & Delivery Standards */}
        <div className="mt-16 pt-12 border-t border-slate-800">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Safe, Drip-Fed Social Growth Without Account Risk
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1.5">
              Every SMM order follows strict anti-spam pacing and never requires account passwords or admin access.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-3">
                <Globe className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white mb-1.5">Residential Active Profiles</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Delivered from authentic-looking accounts running on clean residential networks for natural retention.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-3">
                <Clock className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white mb-1.5">Controlled Drip-Feed Pacing</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Growth rolls out steadily to match organic viral velocity—ideal for creators, e-commerce brands, and agencies.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center mb-3">
                <Lock className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white mb-1.5">Zero Password &amp; 30-Day Refill</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Only your public username or post URL is needed. Any natural drop within 30 days is refilled free of charge.
              </p>
            </div>
          </div>

          {onNavigateToContact && (
            <div className="mt-10 p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-left">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center shrink-0">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Need a Custom Agency SMM Campaign?</h4>
                  <p className="text-xs text-slate-400">
                    Contact our 24/7 support desk for bulk monthly retainers, custom country targeting, or multi-account bundles.
                  </p>
                </div>
              </div>
              <a
                href="/contact"
                onClick={(e) => handleLinkClick(e, onNavigateToContact)}
                className="px-5 py-2.5 bg-white hover:bg-slate-200 text-slate-950 font-bold text-xs rounded-xl transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
              >
                <ShieldCheck className="w-4 h-4 text-indigo-600" />
                <span>Request Custom Quote</span>
              </a>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

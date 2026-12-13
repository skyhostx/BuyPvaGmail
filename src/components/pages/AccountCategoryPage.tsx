import React, { useState } from 'react';
import {
  ShieldCheck,
  Zap,
  ShoppingCart,
  Check,
  Clock,
  Globe,
  Lock,
  ArrowRight,
  ChevronRight,
  PhoneCall,
  Briefcase,
  UserCheck,
  KeyRound
} from 'lucide-react';
import { detailedServicesData } from '../../data/servicesData';
import { ServiceProduct, ProductVariant } from '../../types';
import { handleLinkClick } from '../../utils/navigation';
import { getProductPath } from '../../utils/urlHelpers';

interface AccountCategoryPageProps {
  onSelectServicePage: (serviceId: string) => void;
  onQuickBuy: (product: ServiceProduct, quantity: number, packageId?: string) => void;
  onAddToCart: (product: ServiceProduct, quantity: number, packageId?: string, packageName?: string) => void;
  onNavigateHome?: () => void;
  onNavigateToPricing?: () => void;
  onNavigateToContact?: () => void;
}

export const AccountCategoryPage: React.FC<AccountCategoryPageProps> = ({
  onSelectServicePage,
  onQuickBuy,
  onAddToCart,
  onNavigateHome,
  onNavigateToContact
}) => {
  const accountProducts = detailedServicesData.filter(
    (p) => p.category === 'account'
  );

  const [selectedVariantIds, setSelectedVariantIds] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    accountProducts.forEach((product) => {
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
    if (productId.includes('google-voice')) return PhoneCall;
    if (productId.includes('linkedin')) return Briefcase;
    return UserCheck;
  };

  const getPlatformLabel = (productId: string) => {
    if (productId.includes('google-voice')) return 'USA Google Voice';
    if (productId.includes('linkedin')) return 'B2B LinkedIn';
    return 'Facebook & Instagram';
  };

  const buildVariantProduct = (product: ServiceProduct, variant?: ProductVariant): ServiceProduct => ({
    ...product,
    unitPrice: variant ? variant.unitPrice : product.unitPrice,
    basePrice: variant ? variant.unitPrice : product.basePrice
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-teal-500 selection:text-white">
      {/* Breadcrumb Bar */}
      <div className="border-b border-slate-800 bg-slate-950/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <nav className="flex items-center gap-2 text-xs font-medium text-slate-400">
            <a
              href="/"
              onClick={(e) => {
                if (onNavigateHome) handleLinkClick(e, onNavigateHome);
              }}
              className="hover:text-teal-400 transition-colors"
            >
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-teal-400 font-bold">Account Services</span>
          </nav>

          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400">
            <span>2FA &amp; Recovery Included</span>
            <span aria-hidden="true">·</span>
            <span className="text-emerald-400 font-semibold">7-Day Replacement Warranty</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-14 pb-16 overflow-hidden border-b border-slate-800 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal-600/15 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <p className="text-xs font-semibold tracking-wide text-teal-400 mb-3">
            Verified Digital Accounts · Google Voice · Aged LinkedIn · Facebook &amp; Instagram
          </p>

          <h1
            className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight max-w-4xl mx-auto"
            style={{ textWrap: 'balance' }}
          >
            Agency-Ready Accounts Built on{' '}
            <span className="bg-gradient-to-r from-teal-400 via-emerald-300 to-sky-400 bg-clip-text text-transparent">
              Clean Residential Profiles
            </span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Order USA phone-verified Google Voice numbers, outreach-ready aged LinkedIn profiles, and seasoned Facebook &amp; Instagram accounts delivered with 2FA keys and session cookies.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300">
            <span>Google Voice from <strong className="text-white tabular-nums">$12</strong></span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <span>Aged Instagram <strong className="text-white tabular-nums">$16</strong></span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <span>Aged Facebook <strong className="text-white tabular-nums">$22</strong></span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <span>LinkedIn 500+ Conn. <strong className="text-white tabular-nums">$55</strong></span>
          </div>
        </div>
      </section>

      {/* Account Products Grid */}
      <section className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Verified Account Packages &amp; Bulk Tiers
          </h2>
          <p className="text-slate-400 mt-2 text-sm sm:text-base">
            Select your platform and account tier below to place an instant order or combine multiple variants in your cart.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {accountProducts.map((product) => {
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
                className="bg-slate-900/90 rounded-3xl border border-slate-800 hover:border-teal-500/50 transition-all duration-200 overflow-hidden flex flex-col justify-between shadow-xl group bpg-card-lift"
              >
                <div className="p-6 sm:p-7">
                  {/* Quiet Metadata Header */}
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-4">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-teal-400">
                      <PlatformIcon className="w-4 h-4" />
                      <span>{getPlatformLabel(product.id)}</span>
                    </span>
                    <span className="tabular-nums text-emerald-400 font-semibold">
                      {product.inStock.toLocaleString()} In Stock
                    </span>
                  </div>

                  {/* Product Title & Description */}
                  <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-teal-300 transition-colors leading-snug">
                    {product.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                    {product.shortDesc}
                  </p>

                  {/* Interactive Variant Selector */}
                  <div className="mt-6">
                    <span className="text-xs font-semibold text-slate-300 block mb-2.5">
                      Choose Account Tier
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
                                ? 'bg-teal-500/15 border-teal-500 text-white'
                                : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold">{variant.shortLabel}</span>
                              <span className="text-sm font-black text-teal-300 tabular-nums">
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
                      <span className="text-[11px] text-slate-400 block">Selected Account</span>
                      <span className="text-sm font-bold text-white truncate block">
                        {activeVariant?.shortLabel || product.age}
                      </span>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-2xl font-black text-white tabular-nums">
                        ${(activeVariant?.unitPrice ?? product.basePrice).toFixed(2)}
                      </span>
                      <span className="text-[11px] text-slate-400 block">Per Account · 2FA</span>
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
                    className="w-full bg-teal-600 hover:bg-teal-500 text-white font-bold py-3 px-4 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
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
                    <span>Add {activeVariant?.shortLabel || 'Account'} to Cart</span>
                  </button>

                  <a
                    href={getProductPath(product)}
                    onClick={(e) => {
                      handleLinkClick(e, () => onSelectServicePage(product.id));
                    }}
                    className="text-center text-xs font-semibold text-slate-400 hover:text-teal-400 py-1.5 transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>View Full Details &amp; Specifications</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Verification & Security Standards */}
        <div className="mt-16 pt-12 border-t border-slate-800">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Clean Registration Standards &amp; Full Ownership Transfer
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1.5">
              Every account is provisioned on dedicated residential networks with complete login credentials, 2FA keys, and session cookies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center mb-3">
                <Globe className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white mb-1.5">Dedicated Residential Origins</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Registered individually across clean USA, UK, and EU ISP ranges so profiles import smoothly into AdsPower and Dolphin&#123;anty&#125;.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-3">
                <KeyRound className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white mb-1.5">2FA, Email &amp; JSON Cookies</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Receive full ownership credentials including linked email login, TOTP authenticator key, and exported browser cookies.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center mb-3">
                <Clock className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white mb-1.5">Instant Dispatch &amp; 7-Day Warranty</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Credentials dispatch within 60 seconds of confirmation and are backed by our 7-day 1-to-1 replacement guarantee.
              </p>
            </div>
          </div>

          {onNavigateToContact && (
            <div className="mt-10 p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-left">
                <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center shrink-0">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Need Custom Bulk Accounts or Specific Geo Profiles?</h4>
                  <p className="text-xs text-slate-400">
                    Reach our 24/7 support desk for wholesale agency bundles, custom area codes, or dedicated profile warming.
                  </p>
                </div>
              </div>
              <a
                href="/contact"
                onClick={(e) => handleLinkClick(e, onNavigateToContact)}
                className="px-5 py-2.5 bg-white hover:bg-slate-200 text-slate-950 font-bold text-xs rounded-xl transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
              >
                <ShieldCheck className="w-4 h-4 text-teal-600" />
                <span>Request Bulk Quote</span>
              </a>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

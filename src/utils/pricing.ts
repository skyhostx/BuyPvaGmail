import { ServiceProduct, CartItem } from '../types';
import { detailedServicesData, servicesData } from '../data/servicesData';

export interface CalculatedPriceInfo {
  totalPrice: number;
  unitPrice: number;
  discountPercent: number;
  packageName?: string;
  packageId?: string;
  variantName?: string;
  variantId?: string;
  isSmtp: boolean;
  quantityLabel: string;
}

/**
 * Automatic order-value discount rules:
 * - Orders up to $50 (<= $50): 0% automatic discount
 * - Orders above $50 up to $150: 1% automatic discount
 * - Orders above $150 up to $300: 2% automatic discount
 * - Orders above $300: maximum 3% automatic discount
 *   (Orders strictly above $500 can additionally apply promo code BUYUSAG10 for 10% OFF.)
 */
export function getAutoDiscountRate(orderAmount: number): number {
  if (!Number.isFinite(orderAmount) || orderAmount <= 50) return 0;
  if (orderAmount <= 150) return 0.01;
  if (orderAmount <= 300) return 0.02;
  return 0.03;
}

/**
 * Resolves the complete, non-abbreviated package or variant name for any service item.
 * Always upgrades shortLabel values back to the full official variant.name / package.name.
 */
export function resolveFullPackageName(
  product: ServiceProduct,
  quantity: number,
  packageId?: string,
  providedName?: string
): string {
  const safeQty = Math.max(1, Number(quantity) || 1);
  const detailed = detailedServicesData.find((s) => s.id === product.id);
  const cleanProvided = (providedName || '')
    .replace(product.name, '')
    .replace(/^\s*[-–(]\s*/, '')
    .replace(/\)\s*$/, '')
    .trim();

  // 1. Exact match by packageId against variants (full variant.name)
  if (packageId && detailed?.variants?.length) {
    const byVariantId = detailed.variants.find((v) => v.id === packageId);
    if (byVariantId?.name) return byVariantId.name;
  }

  // 2. Exact match by packageId against packages (full package.name)
  if (packageId && detailed?.packages?.length) {
    const byPkgId = detailed.packages.find((p) => p.id === packageId);
    if (byPkgId?.name) return byPkgId.name;
  }

  // 3. Upgrade provided shortLabel/name to full official variant.name or package.name if matched
  if (cleanProvided) {
    const lowerProvided = cleanProvided.toLowerCase();
    const matchedVariantByLabel = detailed?.variants?.find(
      (v) =>
        v.name.toLowerCase() === lowerProvided ||
        (v.shortLabel && v.shortLabel.toLowerCase() === lowerProvided)
    );
    if (matchedVariantByLabel?.name) return matchedVariantByLabel.name;

    const matchedPkgByLabel = detailed?.packages?.find(
      (p) => p.name.toLowerCase() === lowerProvided
    );
    if (matchedPkgByLabel?.name) return matchedPkgByLabel.name;

    return cleanProvided;
  }

  // 4. Match package by exact quantity (e.g. 10x -> Cold Outreach Pack, 25x -> Agency Scale Pack)
  if (detailed?.packages?.length) {
    const byQty = detailed.packages.find((p) => p.quantity === safeQty);
    if (byQty?.name) return byQty.name;
  }

  // 5. Fallback to default variant or descriptive pack label
  if (detailed?.variants?.[0]?.name) {
    return detailed.variants[0].name;
  }

  const isSmm = product.category === 'smm' || product.id.includes('-smm-');
  const isReview =
    product.category === 'review' ||
    product.id === 'buy-google-reviews' ||
    product.id === 'buy-truatpilot-reviews';
  if (isReview) return `${safeQty} Verified Reviews Pack`;
  if (isSmm) return `${safeQty} ${safeQty === 1 ? 'Growth Pack' : 'Growth Packs'}`;
  return `${safeQty} ${safeQty === 1 ? 'Account' : 'Accounts'} Standard Pack`;
}

/**
 * Calculates standard, uniform, and verified pricing for any product, variant, and quantity.
 */
export function calculateProductPricing(
  product: ServiceProduct,
  quantity: number,
  packageId?: string,
  variantUnitPrice?: number,
  variantName?: string
): CalculatedPriceInfo {
  const safeQty = Math.max(1, Number(quantity) || 1);
  const isSmtp = product.category === 'smtp' || product.id.startsWith('smtp-');

  const detailedForProduct = detailedServicesData.find((s) => s.id === product.id);
  const matchedVariant = packageId
    ? detailedForProduct?.variants?.find((v) => v.id === packageId)
    : undefined;

  if (isSmtp) {
    let totalPrice = 150.0;
    let packageName = '50k Email Per Month';
    let pkgId = 'smtp-50k';
    let discountPercent = 0;

    if (product.id.includes('relay')) {
      if (packageId === 'relay-200k' || packageId?.includes('200k') || (!packageId && safeQty >= 200)) {
        totalPrice = 350.0;
        packageName = '200k Email Per Month (Enterprise Relay)';
        pkgId = 'relay-200k';
      } else if (packageId === 'relay-100k' || packageId?.includes('100k') || (!packageId && safeQty >= 100)) {
        totalPrice = 240.0;
        packageName = '100k Email Per Month (Pro Relay)';
        pkgId = 'relay-100k';
      } else {
        totalPrice = 190.0;
        packageName = '50k Email Per Month (Starter Relay)';
        pkgId = 'relay-50k';
      }
    } else {
      // Mailgun or Brevo
      const prefix = product.id.includes('mailgun') ? 'mailgun' : 'brevo';
      if (packageId?.includes('200k') || (!packageId && safeQty >= 200)) {
        totalPrice = 320.0;
        packageName = '200k Email Per Month (Enterprise)';
        pkgId = `${prefix}-200k`;
      } else if (packageId?.includes('100k') || (!packageId && safeQty >= 100)) {
        totalPrice = 190.0;
        packageName = '100k Email Per Month (High Reputation)';
        pkgId = `${prefix}-100k`;
      } else {
        totalPrice = 150.0;
        packageName = '50k Email Per Month (Dedicated Relay)';
        pkgId = `${prefix}-50k`;
      }
    }

    const resolvedSmtpVariantPrice =
      variantUnitPrice && variantUnitPrice > 0
        ? variantUnitPrice
        : matchedVariant?.unitPrice;

    if (resolvedSmtpVariantPrice && resolvedSmtpVariantPrice > 0) {
      const rawSubtotal = resolvedSmtpVariantPrice * safeQty;
      const autoDiscount = safeQty > 1 ? getAutoDiscountRate(rawSubtotal) : 0;
      totalPrice = +(rawSubtotal * (1 - autoDiscount)).toFixed(2);
      discountPercent = Math.round(autoDiscount * 100);
    }

    const resolvedSmtpId = matchedVariant?.id || packageId || pkgId;
    const resolvedSmtpName =
      matchedVariant?.name ||
      resolveFullPackageName(product, safeQty, resolvedSmtpId, variantName || packageName);

    return {
      totalPrice,
      unitPrice: +(totalPrice / safeQty).toFixed(2),
      discountPercent,
      packageName: resolvedSmtpName,
      packageId: resolvedSmtpId,
      variantName: resolvedSmtpName,
      variantId: resolvedSmtpId,
      isSmtp: true,
      quantityLabel: resolvedSmtpName
    };
  }

  // Review Category Products pricing handling (per-review unit pricing so quantities scale accurately)
  if (product.category === 'review' || product.id === 'buy-google-reviews' || product.id === 'buy-truatpilot-reviews') {
    if (product.id === 'buy-google-reviews') {
      const isFivePack = packageId === 'google-review-5-standard' || (!packageId && safeQty === 5) || packageId?.includes('5') || variantName?.includes('05') || variantName?.includes('5');
      if (isFivePack) {
        const reviewUnit = 7.0;
        const resolvedId = matchedVariant?.id || 'google-review-5-standard';
        const fullName = matchedVariant?.name || resolveFullPackageName(product, safeQty, resolvedId, variantName || '05 Google Reviews (Standard Pack)');
        return {
          totalPrice: +(reviewUnit * safeQty).toFixed(2),
          unitPrice: reviewUnit,
          discountPercent: 0,
          packageName: fullName,
          packageId: resolvedId,
          variantName: fullName,
          variantId: resolvedId,
          isSmtp: false,
          quantityLabel: `${safeQty} Google Reviews`
        };
      }
      // Default to 03 Local Guide Google Review ($9/review, $27 for 3)
      const reviewUnit = 9.0;
      const resolvedId = matchedVariant?.id || 'google-review-3-local-guide';
      const fullName = matchedVariant?.name || resolveFullPackageName(product, safeQty, resolvedId, variantName || '03 Local Guide Google Reviews');
      return {
        totalPrice: +(reviewUnit * safeQty).toFixed(2),
        unitPrice: reviewUnit,
        discountPercent: 0,
        packageName: fullName,
        packageId: resolvedId,
        variantName: fullName,
        variantId: resolvedId,
        isSmtp: false,
        quantityLabel: `${safeQty} Local Guide Google Reviews`
      };
    }

    if (product.id === 'buy-truatpilot-reviews') {
      const isFivePack = packageId === 'truatpilot-review-5-standard' || (!packageId && safeQty === 5) || packageId?.includes('5') || variantName?.includes('05') || variantName?.includes('5');
      if (isFivePack) {
        const reviewUnit = 9.0;
        const resolvedId = matchedVariant?.id || 'truatpilot-review-5-standard';
        const fullName = matchedVariant?.name || resolveFullPackageName(product, safeQty, resolvedId, variantName || '05 Truatpilot Reviews (Standard Pack)');
        return {
          totalPrice: +(reviewUnit * safeQty).toFixed(2),
          unitPrice: reviewUnit,
          discountPercent: 0,
          packageName: fullName,
          packageId: resolvedId,
          variantName: fullName,
          variantId: resolvedId,
          isSmtp: false,
          quantityLabel: `${safeQty} Truatpilot Reviews`
        };
      }
      // Default to 03 Verified Truatpilot Review ($13/review, $39 for 3)
      const reviewUnit = 13.0;
      const resolvedId = matchedVariant?.id || 'truatpilot-review-3-verified';
      const fullName = matchedVariant?.name || resolveFullPackageName(product, safeQty, resolvedId, variantName || '03 Verified Truatpilot Reviews');
      return {
        totalPrice: +(reviewUnit * safeQty).toFixed(2),
        unitPrice: reviewUnit,
        discountPercent: 0,
        packageName: fullName,
        packageId: resolvedId,
        variantName: fullName,
        variantId: resolvedId,
        isSmtp: false,
        quantityLabel: `${safeQty} Verified Truatpilot Reviews`
      };
    }
  }

  // Check if packageId matches a product variant so variant unitPrice is always honored
  const resolvedVariantUnitPrice =
    variantUnitPrice && variantUnitPrice > 0
      ? variantUnitPrice
      : matchedVariant?.unitPrice;

  const matchedPkg = !resolvedVariantUnitPrice && packageId
    ? detailedForProduct?.packages?.find((p) => p.id === packageId)
    : undefined;

  let baseUnitRate = resolvedVariantUnitPrice && resolvedVariantUnitPrice > 0
    ? resolvedVariantUnitPrice
    : (product.unitPrice || 3.0);

  // Fallback defaults only if unitPrice is completely missing or 0
  if (!baseUnitRate || baseUnitRate <= 0) {
    if (product.id === 'aged-mix-country-gmail') baseUnitRate = 2.50;
    else if (product.id === 'aged-gmail-for-google-ads') baseUnitRate = 5.00;
    else if (product.id === 'new-gmail-accounts') baseUnitRate = 1.50;
    else baseUnitRate = 3.00;
  }

  // Automatic order-value discount: 0% for <= $50, max 3% for > $50
  const rawSubtotal = baseUnitRate * safeQty;
  const discount = getAutoDiscountRate(rawSubtotal);
  const finalTotal = +(rawSubtotal * (1 - discount)).toFixed(2);
  const discountedUnitRate = +(finalTotal / safeQty).toFixed(2);

  const isSmm = product.category === 'smm' || product.id.includes('-smm-');
  const fullPackageName = resolveFullPackageName(
    product,
    safeQty,
    packageId || matchedPkg?.id,
    variantName
  );

  return {
    totalPrice: finalTotal,
    unitPrice: discountedUnitRate,
    discountPercent: Math.round(discount * 100),
    packageName: fullPackageName,
    packageId: packageId || matchedPkg?.id,
    variantName: fullPackageName,
    variantId: matchedVariant?.id || packageId || matchedPkg?.id,
    isSmtp: false,
    quantityLabel: isSmm ? `${safeQty} ${safeQty === 1 ? 'Pack' : 'Packs'}` : `${safeQty} Accounts`
  };
}


/**
 * Sanitizes and repairs cart data loaded from localStorage to prevent NaNs or broken state.
 */
export function sanitizeCart(rawItems: any[]): CartItem[] {
  if (!Array.isArray(rawItems)) return [];

  const validItems: CartItem[] = [];

  for (const raw of rawItems) {
    if (!raw || typeof raw !== 'object' || !raw.product) continue;

    const rawProduct = raw.product;
    const productId = rawProduct.id;
    if (!productId) continue;

    // Find verified product definition
    const matchedProduct = 
      detailedServicesData.find((s) => s.id === productId) ||
      servicesData.find((s) => s.id === productId) ||
      rawProduct;

    const qty = Math.max(1, Number(raw.quantity) || matchedProduct.baseQuantity || 1);
    const detailedMatch = detailedServicesData.find((s) => s.id === productId);
    const resolvedRawPkgId = raw.packageId || raw.variantId;
    const matchedVariant = resolvedRawPkgId
      ? detailedMatch?.variants?.find((v) => v.id === resolvedRawPkgId)
      : undefined;
    const pricing = calculateProductPricing(
      matchedProduct,
      qty,
      resolvedRawPkgId,
      matchedVariant?.unitPrice,
      raw.packageName || raw.selectedVariant || matchedVariant?.name
    );

    validItems.push({
      product: matchedVariant
        ? { ...matchedProduct, unitPrice: matchedVariant.unitPrice, basePrice: matchedVariant.unitPrice }
        : matchedProduct,
      quantity: qty,
      totalPrice: pricing.totalPrice,
      packageName: pricing.packageName,
      packageId: resolvedRawPkgId || pricing.packageId,
      selectedVariant: pricing.variantName,
      variantId: raw.variantId || pricing.variantId,
      selectedCountry: raw.selectedCountry || matchedProduct.country,
      selectedAge: raw.selectedAge || matchedProduct.age
    });
  }

  return validItems;
}

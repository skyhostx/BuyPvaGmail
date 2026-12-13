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

    if (variantUnitPrice && variantUnitPrice > 0) {
      const rawSubtotal = variantUnitPrice * safeQty;
      const autoDiscount = safeQty > 1 ? getAutoDiscountRate(rawSubtotal) : 0;
      totalPrice = +(rawSubtotal * (1 - autoDiscount)).toFixed(2);
      discountPercent = Math.round(autoDiscount * 100);
    }

    return {
      totalPrice,
      unitPrice: +(totalPrice / safeQty).toFixed(2),
      discountPercent,
      packageName: variantName || packageName,
      packageId: pkgId,
      variantName,
      variantId: packageId || pkgId,
      isSmtp: true,
      quantityLabel: variantName || packageName
    };
  }

  // Review Category Products pricing handling (fixed packs <= $50 -> 0% auto discount)
  if (product.category === 'review' || product.id === 'buy-google-reviews' || product.id === 'buy-truatpilot-reviews') {
    if (product.id === 'buy-google-reviews') {
      const isFivePack = packageId === 'google-review-5-standard' || (!packageId && safeQty === 5) || packageId?.includes('5') || variantName?.includes('05') || variantName?.includes('5');
      if (isFivePack) {
        return {
          totalPrice: 35.0,
          unitPrice: 7.0,
          discountPercent: 0,
          packageName: '05 Google Review',
          packageId: 'google-review-5-standard',
          variantName: variantName || '05 Google Review',
          variantId: 'google-review-5-standard',
          isSmtp: false,
          quantityLabel: '05 Google Reviews'
        };
      }
      // Default to 03 Local Guide Google Review ($27)
      return {
        totalPrice: 27.0,
        unitPrice: 9.0,
        discountPercent: 0,
        packageName: '03 Local Guide Google Review',
        packageId: 'google-review-3-local-guide',
        variantName: variantName || '03 Local Guide Google Review',
        variantId: 'google-review-3-local-guide',
        isSmtp: false,
        quantityLabel: '03 Local Guide Google Reviews'
      };
    }

    if (product.id === 'buy-truatpilot-reviews') {
      const isFivePack = packageId === 'truatpilot-review-5-standard' || (!packageId && safeQty === 5) || packageId?.includes('5') || variantName?.includes('05') || variantName?.includes('5');
      if (isFivePack) {
        return {
          totalPrice: 45.0,
          unitPrice: 9.0,
          discountPercent: 0,
          packageName: '05 Truatpilot Review',
          packageId: 'truatpilot-review-5-standard',
          variantName: variantName || '05 Truatpilot Review',
          variantId: 'truatpilot-review-5-standard',
          isSmtp: false,
          quantityLabel: '05 Truatpilot Reviews'
        };
      }
      // Default to 03 Verified Truatpilot Review ($39)
      return {
        totalPrice: 39.0,
        unitPrice: 13.0,
        discountPercent: 0,
        packageName: '03 Verified Truatpilot Review',
        packageId: 'truatpilot-review-3-verified',
        variantName: variantName || '03 Verified Truatpilot Review',
        variantId: 'truatpilot-review-3-verified',
        isSmtp: false,
        quantityLabel: '03 Verified Truatpilot Reviews'
      };
    }
  }

  // Check if packageId matches a product variant so variant unitPrice is always honored
  const detailedForVariant = detailedServicesData.find((s) => s.id === product.id);
  const matchedVariant = packageId
    ? detailedForVariant?.variants?.find((v) => v.id === packageId)
    : undefined;
  const resolvedVariantUnitPrice =
    variantUnitPrice && variantUnitPrice > 0
      ? variantUnitPrice
      : matchedVariant?.unitPrice;

  const matchedPkg = !resolvedVariantUnitPrice
    ? (packageId
        ? detailedForVariant?.packages?.find((p) => p.id === packageId)
        : detailedForVariant?.packages?.find((p) => p.quantity === safeQty))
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

  return {
    totalPrice: finalTotal,
    unitPrice: discountedUnitRate,
    discountPercent: Math.round(discount * 100),
    packageName: variantName || matchedVariant?.name || matchedPkg?.name,
    packageId: packageId || matchedPkg?.id,
    variantName: variantName || matchedVariant?.name,
    variantId: packageId || matchedPkg?.id,
    isSmtp: false,
    quantityLabel: `${safeQty} Accounts`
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
    const matchedVariant = raw.packageId
      ? detailedMatch?.variants?.find((v) => v.id === raw.packageId)
      : undefined;
    const pricing = calculateProductPricing(
      matchedProduct,
      qty,
      raw.packageId,
      matchedVariant?.unitPrice,
      raw.packageName || matchedVariant?.name
    );

    validItems.push({
      product: matchedVariant
        ? { ...matchedProduct, unitPrice: matchedVariant.unitPrice, basePrice: matchedVariant.unitPrice }
        : matchedProduct,
      quantity: qty,
      totalPrice: pricing.totalPrice,
      packageName: raw.packageName || pricing.packageName,
      packageId: raw.packageId || pricing.packageId,
      selectedCountry: raw.selectedCountry || matchedProduct.country,
      selectedAge: raw.selectedAge || matchedProduct.age
    });
  }

  return validItems;
}

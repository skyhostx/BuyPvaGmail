/**
 * Lightweight blog slug index (~1 KB) used for instant route matching
 * without pulling the full 90 KB blogData article bodies into the initial bundle.
 */
export const BLOG_GUIDE_SLUGS = new Set<string>([
  'how-to-buy-usa-gmail-accounts-cold-outreach-guide',
  'why-buy-pva-gmail-accounts-sim-verification-guide',
  'buy-new-gmail-accounts-fresh-pva-wholesale-guide',
  'why-agencies-buy-aged-mix-country-gmail-accounts',
  'buy-aged-gmail-accounts-for-reviews-gmb-guide',
  'buy-aged-gmail-accounts-for-google-ads-ppc-guide',
  'buy-smtp-mailgun-accounts-cold-outreach-guide',
  'buy-smtp-brevo-accounts-sending-relay-guide',
  'buy-smtp-relay-services-account-dedicated-mta-guide',
  'warming-up-aged-gmail-accounts-cold-outreach',
  'safe-login-multiple-gmails-antidetect-browsers',
  'google-ads-aged-account-warmup-guide',
  'google-maps-reviews-stick-strategy',
  'proxy-comparison-residential-vs-mobile-gmail',
  'gmail-credential-format-explained-2fa-recovery',
]);

export function isKnownBlogSlug(slug: string): boolean {
  return BLOG_GUIDE_SLUGS.has(slug);
}

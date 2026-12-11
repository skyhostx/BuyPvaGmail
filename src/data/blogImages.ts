// Robust Vite asset imports for all blog featured images
// Using direct imports ensures Vite processes and bundles these images in both dev and production.

import blogUsaGmail from '../assets/images/blog_usa_gmail.webp';
import blogPvaSim from '../assets/images/blog_pva_sim.webp';
import blogFreshBulk from '../assets/images/blog_fresh_bulk.webp';
import blogAgedGmail from '../assets/images/blog_aged_gmail.webp';
import blogGoogleReviews from '../assets/images/blog_google_reviews.webp';
import blogGoogleAds from '../assets/images/blog_google_ads.webp';
import blogSmtpServers from '../assets/images/blog_smtp_servers.webp';
import blogBrevoSmtp from '../assets/images/blog_brevo_smtp.webp';
import blogDedicatedRelay from '../assets/images/blog_dedicated_relay.webp';

export const BLOG_IMAGES = {
  usaGmail: blogUsaGmail,
  pvaSim: blogPvaSim,
  freshBulk: blogFreshBulk,
  agedGmail: blogAgedGmail,
  googleReviews: blogGoogleReviews,
  googleAds: blogGoogleAds,
  smtpServers: blogSmtpServers,
  brevoSmtp: blogBrevoSmtp,
  dedicatedRelay: blogDedicatedRelay,
} as const;

export const PUBLIC_BLOG_IMAGES = {
  usaGmail: '/images/blog/blog_usa_gmail.webp',
  pvaSim: '/images/blog/blog_pva_sim.webp',
  freshBulk: '/images/blog/blog_fresh_bulk.webp',
  agedGmail: '/images/blog/blog_aged_gmail.webp',
  googleReviews: '/images/blog/blog_google_reviews.webp',
  googleAds: '/images/blog/blog_google_ads.webp',
  smtpServers: '/images/blog/blog_smtp_servers.webp',
  brevoSmtp: '/images/blog/blog_brevo_smtp.webp',
  dedicatedRelay: '/images/blog/blog_dedicated_relay.webp',
} as const;

export const getBlogImageFallback = (guideId: string): string => {
  if (guideId.includes('usa-gmail') || guideId === 'guide-1') return PUBLIC_BLOG_IMAGES.usaGmail;
  if (guideId.includes('pva') || guideId === 'guide-5') return PUBLIC_BLOG_IMAGES.pvaSim;
  if (guideId.includes('new-gmail') || guideId === 'guide-6') return PUBLIC_BLOG_IMAGES.freshBulk;
  if (guideId.includes('aged-mix') || guideId === 'guide-2') return PUBLIC_BLOG_IMAGES.agedGmail;
  if (guideId.includes('reviews') || guideId === 'guide-4') return PUBLIC_BLOG_IMAGES.googleReviews;
  if (guideId.includes('google-ads') || guideId === 'guide-3') return PUBLIC_BLOG_IMAGES.googleAds;
  if (guideId.includes('mailgun')) return PUBLIC_BLOG_IMAGES.smtpServers;
  if (guideId.includes('brevo')) return PUBLIC_BLOG_IMAGES.brevoSmtp;
  if (guideId.includes('relay')) return PUBLIC_BLOG_IMAGES.dedicatedRelay;
  return PUBLIC_BLOG_IMAGES.usaGmail;
};


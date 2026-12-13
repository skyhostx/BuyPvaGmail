import { ServiceProduct, ProductVariant } from '../types';

export interface ServicePackage {
  id: string;
  name: string;
  quantity: number;
  price: number;
  unitPrice: number;
  discountPercent: number;
  badge?: string;
  isPopular?: boolean;
  features: string[];
}

export interface DetailedServiceInfo extends ServiceProduct {
  heroTagline: string;
  longDescription: string;
  description: string;
  shortDescription: string;
  focusKeyword: string;
  tags: string[];
  useCases: string[];
  loginInstructions: string[];
  bestTools: string[];
  sampleFormat: string;
  packages: ServicePackage[];
  variants: ProductVariant[];
}

export const VINTAGE_YEARS = [
  2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025
] as const;

export type VintageYear = typeof VINTAGE_YEARS[number];

export const VINTAGE_YEAR_TIERS = [
  { era: 'Ultra-Vintage (2008 - 2012)', years: [2008, 2009, 2010, 2011, 2012], badge: '14-18 Yrs Aged', trustScore: '99.9%' },
  { era: 'Golden Age (2013 - 2017)', years: [2013, 2014, 2015, 2016, 2017], badge: '9-13 Yrs Aged', trustScore: '99.5%' },
  { era: 'Prime Authority (2018 - 2022)', years: [2018, 2019, 2020, 2021, 2022], badge: '4-8 Yrs Aged', trustScore: '98.8%' },
  { era: 'Modern Seasoned (2023 - 2024)', years: [2023, 2024], badge: '2-3 Yrs Aged', trustScore: '97.5%' },
  { era: 'Fresh Verified (2025)', years: [2025], badge: 'Fresh PVA', trustScore: '95.0%' }
];

export const detailedServicesData: DetailedServiceInfo[] = [
  {
    id: 'usa-gmail-accounts',
    name: 'Buy USA Gmail Accounts',
    shortDesc: 'Created on genuine USA residential IPs with real US mobile numbers. Available across all vintage years from 2008 to 2025.',
    shortDescription: 'Created on genuine USA residential IPs with real US mobile numbers. Available across all vintage years from 2008 to 2025 with 2FA secret keys, recovery email & maximum inbox deliverability.',
    description: 'Our USA Gmail accounts represent the pinnacle of email marketing reliability, spanning all creation years from 2008 to 2025. Each account is registered exclusively using clean, dedicated USA residential ISP connections (Comcast, AT&T, Spectrum) and verified with non-VoIP physical SIM cards from major US carriers. They come pre-configured with recovery emails, 2FA backup codes, and full security protocols, ensuring maximum inbox deliverability for cold email campaigns, Smartlead/Instantly warming pools, and US-targeted business operations.',
    focusKeyword: 'Buy USA Gmail Accounts',
    tags: [
      'buy usa gmail accounts',
      'Buy Usa gmail',
      'buy old gmail accounts',
      'buy pva gmail accounts',
      'pva gmail accounts for sale',
      'buy email accounts',
      'purchase email account',
      'Buy Pva Gmail',
      'Buy Old Gmail',
      'aged gmail for sale',
      'buy aged usa gmail accounts',
      'usa phone verified gmail',
      'cold email outreach accounts',
      'instantly smartlead gmail accounts',
      'us residential isp gmail',
      'high deliverability gmail accounts',
      '2fa backup codes gmail',
      '7-day replacement warranty'
    ],
    heroTagline: '100% Genuine USA Residential IP Created with Physical US Carrier SIMs (2008 - 2025 Vintage)',
    longDescription: 'Our USA Gmail accounts represent the pinnacle of email marketing reliability, spanning all creation years from 2008 to 2025. Each account is registered exclusively using clean, dedicated USA residential ISP connections (Comcast, AT&T, Spectrum) and verified with non-VoIP physical SIM cards from major US carriers. They come pre-configured with recovery emails, 2FA backup codes, and full security protocols, ensuring maximum inbox deliverability for cold email campaigns and US-targeted business operations.',
    basePrice: 3,
    baseQuantity: 1,
    unitPrice: 3.0,
    popular: true,
    age: '2008 - 2025 Aged (All Years Available)',
    category: 'usa',
    country: 'United States',
    countryCode: 'US',
    inStock: 3420,
    rating: 4.95,
    reviewsCount: 1240,
    features: [
      'Available across all creation years: 2008 to 2025',
      '100% Real US Carrier SIM Verified (AT&T / Verizon / T-Mobile)',
      'Static USA Residential ISP IP Created (Comcast / Spectrum)',
      'Configured Recovery Email Included with Full Access',
      '2FA / App Password Access Enabled for Instant SMTP/IMAP',
      'Pre-warmed with Natural US Search & Browsing Footprint',
      '7-Day 100% Instant Replacement Guarantee'
    ],
    specs: {
      phoneType: 'Physical US Carrier SIM (Non-VoIP)',
      recoveryMail: true,
      twoFA: true,
      ipOrigin: 'USA Residential (Tier 1 ISP)',
      deliveryTime: 'Instant (Under 60 seconds)',
      warranty: '7-Day Replacement Policy'
    },
    useCases: [
      'Cold Email Outreach via Instantly, Smartlead, Lemlist & Woodpecker',
      'US SaaS Trial Signups & Business Tool Registrations',
      'Google My Business Management & US Client Portals',
      'High-Deliverability B2B Sales Prospecting',
      'Multi-Account Browser Profiles (Dolphin, AdsPower, Multilogin)'
    ],
    loginInstructions: [
      'Use clean US Residential or 4G Mobile Proxies for initial login.',
      'Import provided browser cookies (JSON) or login via Anti-Detect Browser.',
      'Enter the provided recovery email if Google asks for security verification.',
      'Allow 24-48 hours gentle warmup before sending high-volume cold emails.'
    ],
    bestTools: ['Instantly.ai', 'Smartlead.ai', 'AdsPower', 'Dolphin{anty}', 'Multilogin', 'Lemlist'],
    sampleFormat: 'username@gmail.com : Password123 : recovery@mail.com : +1 (555) 234-5678 : 2FA_SECRET : UserAgent',
    variants: [
      {
        id: 'usa-fresh-2025',
        name: '2024–2025 Fresh US SIM PVA',
        shortLabel: '2024-2025 Fresh US',
        description: 'Brand new batch verified with physical US carrier SIMs (Verizon/AT&T/T-Mobile).',
        unitPrice: 3.00,
        inStock: 1420,
        badge: '⚡ Most Popular',
        isPopular: true,
        specs: {
          carrier: 'Verizon / AT&T / T-Mobile SIM',
          ipOrigin: 'USA Residential (Comcast/Spectrum)',
          age: '2024–2025 Fresh Batch',
          trustScore: '96.5%',
          deliverability: '98.5% Inbox Rate',
          recoveryMail: true,
          twoFA: true
        }
      },
      {
        id: 'usa-seasoned-2020',
        name: '2020–2023 Seasoned USA Aged',
        shortLabel: '2020-2023 Seasoned US',
        description: '2–5 years old with organic browsing telemetry. Maximum resistance to login checkpoints.',
        unitPrice: 3.80,
        inStock: 980,
        badge: '🔥 High Trust',
        specs: {
          carrier: 'Real US Physical SIM',
          ipOrigin: 'Tier 1 Clean Residential ISP',
          age: '2–5 Years Aged Vintage',
          trustScore: '98.8%',
          deliverability: '99.2% Inbox Rate',
          recoveryMail: true,
          twoFA: true
        }
      },
      {
        id: 'usa-golden-2015',
        name: '2015–2019 Golden Era USA Vintage',
        shortLabel: '2015-2019 Golden Era US',
        description: '6–10 years aged with established Google trust score. Ideal for high-stakes cold outreach.',
        unitPrice: 5.50,
        inStock: 640,
        badge: '🏆 Golden Vintage',
        specs: {
          carrier: 'Historical Physical US SIM',
          ipOrigin: 'Static US ISP Subnet',
          age: '6–10 Years Aged Vintage',
          trustScore: '99.5%',
          deliverability: '99.8% Inbox Rate',
          recoveryMail: true,
          twoFA: true
        }
      },
      {
        id: 'usa-ultra-2008',
        name: '2008–2014 Ultra-Vintage Archive USA',
        shortLabel: '2008-2014 Ultra Vintage US',
        description: 'Over 11–17 years aged from Gmail early eras. Zero warmup needed, instant sending authority.',
        unitPrice: 8.00,
        inStock: 380,
        badge: '💎 Rare Archive',
        specs: {
          carrier: 'Legacy US SIM Verified',
          ipOrigin: 'Aged US Residential IP History',
          age: '11–17 Years Ultra-Vintage',
          trustScore: '99.9%',
          deliverability: '99.9% Inbox Authority',
          recoveryMail: true,
          twoFA: true
        }
      }
    ],
    packages: [
      {
        id: 'usa-starter',
        name: 'Single Starter Pack',
        quantity: 1,
        price: 3.00,
        unitPrice: 3.00,
        discountPercent: 0,
        badge: 'Trial Pack',
        features: ['1 USA Aged Account', 'Physical US SIM Verified', 'Recovery Mail Included', 'Instant Delivery']
      },
      {
        id: 'usa-cold-outreach',
        name: 'Cold Outreach Pack',
        quantity: 10,
        price: 30.00,
        unitPrice: 3.00,
        discountPercent: 0,
        badge: 'Starter Pack',
        features: ['10 USA Aged Accounts', 'Clean US ISP Registration', 'SMTP/IMAP Ready', '7-Day Warranty']
      },
      {
        id: 'usa-agency-scale',
        name: 'Agency Scale Pack',
        quantity: 25,
        price: 74.25,
        unitPrice: 2.97,
        discountPercent: 1,
        badge: '🔥 Best Seller',
        isPopular: true,
        features: ['25 USA Aged Accounts', '2FA Secret Keys Included', 'Smartlead/Instantly Ready', 'Priority Support']
      },
      {
        id: 'usa-outreach-pro',
        name: 'Enterprise Outreach',
        quantity: 50,
        price: 148.50,
        unitPrice: 2.97,
        discountPercent: 1,
        badge: 'Save 1%',
        features: ['50 USA Aged Accounts', 'Dedicated US ISP Allocation', 'Cookie JSON Files Included', '7-Day Replacement']
      },
      {
        id: 'usa-bulk-century',
        name: 'High-Volume Agency',
        quantity: 100,
        price: 294.00,
        unitPrice: 2.94,
        discountPercent: 2,
        badge: 'Save 2%',
        features: ['100 USA Aged Accounts', 'Maximum Spam-Filter Resistance', 'CSV / Excel Export', 'VIP Telegram Support']
      },
      {
        id: 'usa-reseller-crate',
        name: 'Master Reseller Crate',
        quantity: 500,
        price: 1455.00,
        unitPrice: 2.91,
        discountPercent: 3,
        badge: 'Save 3% Auto',
        features: ['500 USA Aged Accounts', '3% Auto Discount ($2.91/ea)', 'Extra 10% OFF w/ Code BUYUSAG10', 'Dedicated Account Manager']
      }
    ]
  },
  {
    id: 'pva-gmail-accounts',
    name: 'Buy PVA Gmail Accounts',
    shortDesc: 'Phone-Verified Accounts with active SMS validation. Available across all years 2008 to 2025 with resilient login security.',
    shortDescription: '100% Phone-Verified (PVA) Gmail accounts with active physical SIM validation across all years 2008–2025. Bypass CAPTCHA loops with pre-configured recovery email & 2FA keys.',
    description: 'PVA (Phone Verified Account) Gmails are the golden standard for marketers, developers, and businesses requiring hardened accounts that pass Google automated verification challenges. Every PVA account is verified with a real physical SIM card, preventing sudden verification lockouts. Available in all creation years from 2008 vintage up to 2025 fresh batches with full recovery credentials and 7-day warranty.',
    focusKeyword: 'Buy PVA Gmail Accounts',
    tags: [
      'buy pva gmail accounts',
      'Buy Pva Gmail',
      'phone verified gmail',
      'buy phone verified gmail accounts',
      'pva gmail accounts for sale',
      'buy old gmail accounts',
      'buy email accounts',
      'real carrier sim gmail',
      'non-voip gmail verification',
      'bypass phone checkpoints',
      'bulk pva accounts',
      'multi-account automation',
      'smtp imap pva gmail',
      'buy fresh pva gmail',
      'aged pva gmail 2008-2025',
      '2fa totp keys gmail'
    ],
    heroTagline: '100% Real SIM SMS Verified Gmail Accounts for Bulletproof Security (2008 - 2025)',
    longDescription: 'PVA (Phone Verified Account) Gmails are the golden standard for marketers, developers, and businesses requiring hardened accounts that pass Google automated verification challenges. Every PVA account is verified with a real physical SIM card, preventing sudden verification lockouts. Available in all creation years from 2008 vintage up to 2025 fresh batches.',
    basePrice: 3,
    baseQuantity: 1,
    unitPrice: 3.0,
    popular: false,
    bestValue: true,
    age: '2008 - 2025 Aged PVA',
    category: 'pva',
    country: 'USA / UK / CA',
    countryCode: 'GLOBAL',
    inStock: 2890,
    rating: 4.92,
    reviewsCount: 980,
    features: [
      'All creation years available: 2008 through 2025',
      '100% SMS Phone Verified with Real Physical SIMs (Zero VoIP)',
      'Clean IP registration with zero blacklisted telemetry',
      'Configured with Secondary Recovery Email & Security Answers',
      'Full account ownership: Password and 2FA fully changeable',
      'Ready for IMAP / POP3 / SMTP bulk email warmup tools',
      '7-Day Instant Replacement Policy'
    ],
    specs: {
      phoneType: 'Physical Carrier SIM Card (Non-Virtual)',
      recoveryMail: true,
      twoFA: true,
      ipOrigin: 'Tier 1 Clean Residential',
      deliveryTime: 'Instant (Under 60 seconds)',
      warranty: '7-Day Replacement Policy'
    },
    useCases: [
      'Social Media Account Creation (Twitter/X, Facebook, Instagram, TikTok)',
      'App Store, Play Store & Developer Console Logins',
      'Newsletter Signups & Automated Lead Generation',
      'Scraping Bots, Puppeteer, Selenium & Python Scripts',
      'E-commerce Store Registrations (Shopify, eBay, Amazon)'
    ],
    loginInstructions: [
      'Login with matching country proxy or residential VPN.',
      'If prompted, enter the included recovery email address to bypass checkpoints.',
      'Change password after initial delivery for long-term operations.'
    ],
    bestTools: ['GSA Search Engine', 'ScrapeBox', 'Octo Browser', 'Incogniton', 'JarveePro', 'Kameleo'],
    sampleFormat: 'username@gmail.com : Password123 : recovery@mail.com : Phone_Number : Recovery_Status',
    variants: [
      {
        id: 'pva-fresh-global',
        name: 'Fresh 2025 Global PVA (Physical SIM)',
        shortLabel: 'Fresh 2025 Global',
        description: '100% SMS verified with real non-VoIP physical carrier SIMs across clean residential IPs.',
        unitPrice: 3.00,
        inStock: 1250,
        badge: '🛡️ Best Seller',
        isPopular: true,
        specs: {
          carrier: 'Physical Carrier SIM (Non-VoIP)',
          ipOrigin: 'Clean Global Residential IP',
          age: '2025 Fresh Verified',
          trustScore: '96.8%',
          deliverability: '98.5% Inbox Rate',
          recoveryMail: true,
          twoFA: true
        }
      },
      {
        id: 'pva-seasoned-global',
        name: '2021–2024 Seasoned Global PVA',
        shortLabel: '2021-2024 Seasoned',
        description: 'Pre-seasoned with natural browsing history and warmup telemetry. Smartlead/Instantly ready.',
        unitPrice: 3.50,
        inStock: 890,
        badge: '⚡ Warmup Ready',
        specs: {
          carrier: 'Real Physical Mobile SIM',
          ipOrigin: 'Tier 1 Clean Residential Subnet',
          age: '2021–2024 Aged Vintage',
          trustScore: '98.5%',
          deliverability: '99.2% Inbox Rate',
          recoveryMail: true,
          twoFA: true
        }
      },
      {
        id: 'pva-aged-authority',
        name: '2016–2020 High-Trust Global Aged PVA',
        shortLabel: '2016-2020 High Trust',
        description: '5–9 years aged accounts with mature security cookies and zero checkpoint locks.',
        unitPrice: 4.80,
        inStock: 520,
        badge: '🏆 High Authority',
        specs: {
          carrier: 'Historical Physical SIM',
          ipOrigin: 'Established Residential ISP',
          age: '5–9 Years Aged',
          trustScore: '99.3%',
          deliverability: '99.6% Inbox Rate',
          recoveryMail: true,
          twoFA: true
        }
      },
      {
        id: 'pva-tier1-mix',
        name: 'Tier 1 Region PVA (US / UK / CA / AU)',
        shortLabel: 'Tier 1 Region Mix',
        description: 'Registered specifically in Western high-reputation regions for premium SaaS & advertising.',
        unitPrice: 3.80,
        inStock: 740,
        badge: '🌍 Tier 1 Geo',
        specs: {
          carrier: 'Tier 1 Western Carrier SIM',
          ipOrigin: 'US/UK/CA/AU Residential',
          age: '2022–2025 Mixed Batches',
          trustScore: '98.9%',
          deliverability: '99.4% Inbox Rate',
          recoveryMail: true,
          twoFA: true
        }
      }
    ],
    packages: [
      {
        id: 'pva-starter',
        name: 'Single Verification Pack',
        quantity: 1,
        price: 3.00,
        unitPrice: 3.00,
        discountPercent: 0,
        badge: 'Starter',
        features: ['1 PVA SIM Verified Account (2008-2025)', 'Recovery Email Included', 'Password Changeable', 'Instant Delivery']
      },
      {
        id: 'pva-bundle',
        name: 'PVA Starter Bundle',
        quantity: 10,
        price: 30.00,
        unitPrice: 3.00,
        discountPercent: 0,
        badge: 'Starter Pack',
        features: ['10 PVA SIM Verified Accounts', '100% Unique Phone Numbers', 'SMTP/POP3 Access', '7-Day Warranty']
      },
      {
        id: 'pva-pro',
        name: 'Marketing PVA Pro',
        quantity: 25,
        price: 74.25,
        unitPrice: 2.97,
        discountPercent: 1,
        badge: '🛡️ Best Value',
        isPopular: true,
        features: ['25 PVA SIM Verified Accounts', 'Clean Residential IPs', 'Zero VoIP Checkpoints', 'Priority Support']
      },
      {
        id: 'pva-fleet',
        name: 'Bulk PVA Fleet',
        quantity: 50,
        price: 148.50,
        unitPrice: 2.97,
        discountPercent: 1,
        badge: 'Save 1%',
        features: ['50 PVA SIM Verified Accounts', 'Multi-Platform Compatible', 'Full Recovery Credentials', '7-Day Replacement']
      },
      {
        id: 'pva-century',
        name: 'Automation PVA Squad',
        quantity: 100,
        price: 294.00,
        unitPrice: 2.94,
        discountPercent: 2,
        badge: 'Save 2%',
        features: ['100 PVA SIM Verified Accounts', 'Tier 1 Clean IP Allocation', 'Exportable Format (TXT/CSV)', '24/7 Priority Support']
      },
      {
        id: 'pva-warehouse',
        name: 'Wholesale PVA Warehouse',
        quantity: 500,
        price: 1455.00,
        unitPrice: 2.91,
        discountPercent: 3,
        badge: 'Save 3% Auto',
        features: ['500 PVA SIM Verified Accounts', '3% Auto Discount ($2.91/ea)', 'Extra 10% OFF w/ Code BUYUSAG10', 'Dedicated Account Manager']
      }
    ]
  },
  {
    id: 'new-gmail-accounts',
    name: 'Buy New Gmail Accounts',
    shortDesc: 'Freshly generated clean PVA Gmails registered within 2025. Budget-friendly for high-volume tasks & automation.',
    shortDescription: 'Freshly generated 2025 PVA phone-verified Gmail accounts on clean residential IP subnets. Low-cost wholesale solution for mass social signups and automated testing.',
    description: 'When your project requires sheer volume without the premium cost of vintage aging, our 2025 New Gmail Accounts provide the optimal solution. Created with clean residential IPs and real carrier numbers, each account includes complete email, password, and recovery details for immediate high-volume deployments, software QA testing, and promotional signups.',
    focusKeyword: 'Buy Fresh PVA Gmail Accounts',
    tags: [
      'buy new gmail accounts',
      'buy fresh pva gmail accounts',
      'new gmail accounts 2025',
      'budget pva accounts',
      'cheap gmail accounts bulk',
      'buy bulk email accounts',
      'mass account creation gmail',
      'software qa testing accounts',
      'social media signups gmail',
      'clean residential isp accounts',
      'wholesale gmail bulk buy',
      'automated script ready gmail',
      '48-hour replacement warranty'
    ],
    heroTagline: 'Fresh 2025 100% Phone Verified PVA Accounts at Wholesale Pricing',
    longDescription: 'When your project requires sheer volume without the premium cost of vintage aging, our 2025 New Gmail Accounts provide the optimal solution. Created with clean residential IPs and real carrier numbers, each account includes complete email, password, and recovery details for immediate high-volume deployments.',
    basePrice: 1.5,
    baseQuantity: 1,
    unitPrice: 1.5,
    popular: false,
    age: '2025 Fresh (1-3 Months Old)',
    category: 'new',
    country: 'Worldwide / Mixed',
    countryCode: 'GLOBAL',
    inStock: 6800,
    rating: 4.82,
    reviewsCount: 620,
    features: [
      'Fresh 2025 PVA creation with zero spam history',
      'Low cost bulk solution ($1.50 per account)',
      '100% Phone Verified with unique SIM numbers',
      'Complete email : password : recovery credentials format',
      'Great for account creation, social signups & testers',
      '48-Hour Instant Replacement Guarantee'
    ],
    specs: {
      phoneType: 'SMS Carrier PVA',
      recoveryMail: true,
      twoFA: false,
      ipOrigin: 'Clean Residential Proxies',
      deliveryTime: 'Instant (Under 60 seconds)',
      warranty: '48-Hour Replacement Policy'
    },
    useCases: [
      'High-Volume Social Media Account Registrations',
      'Software Testing, QA Benchmarks & Script Development',
      'Coupon, Rebate & Promo Signups',
      'Bulk Newsletter & Community Registrations',
      'Temporary Account Needs & Mass Verification'
    ],
    loginInstructions: [
      'Login with matching country proxy or clean VPN.',
      'Use the recovery email provided if a secondary checkpoint appears.',
      'Avoid sending mass spam emails on day 1 to preserve account health.'
    ],
    bestTools: ['Python', 'Puppeteer', 'Selenium', 'Postman', 'Ant-Detect Browsers'],
    sampleFormat: 'username@gmail.com : Password123 : recovery@mail.com',
    variants: [
      {
        id: 'new-standard-pva',
        name: 'Fresh 2025 Standard PVA',
        shortLabel: 'Standard 2025 PVA',
        description: 'Budget-friendly brand new phone-verified accounts for high-volume automated testing & tasks.',
        unitPrice: 1.50,
        inStock: 3200,
        badge: '⚡ Lowest Rate',
        isPopular: true,
        specs: {
          carrier: 'Standard SMS Verified',
          ipOrigin: 'Clean Global Residential Pool',
          age: '2025 Brand New',
          trustScore: '95.0%',
          deliverability: '97.5% Inbox Rate',
          recoveryMail: true,
          twoFA: false
        }
      },
      {
        id: 'new-residential-isp',
        name: 'Fresh 2025 Clean Residential ISP Subnet',
        shortLabel: 'Clean Residential ISP',
        description: 'Created on dedicated clean residential ISP subnets with zero blacklist contamination.',
        unitPrice: 1.80,
        inStock: 2400,
        badge: '🛡️ Clean IP',
        specs: {
          carrier: 'Real Carrier SIM Card',
          ipOrigin: 'Dedicated ISP Subnet (Tier 1)',
          age: '2025 Fresh Creation',
          trustScore: '97.2%',
          deliverability: '98.8% Inbox Rate',
          recoveryMail: true,
          twoFA: true
        }
      },
      {
        id: 'new-prewarmed',
        name: 'Fresh 2025 Warmup-Ready (7+ Days Active)',
        shortLabel: 'Warmup-Ready 7d+',
        description: 'Pre-aged for 7+ days with gentle organic browsing and search history. Ready for immediate use.',
        unitPrice: 2.20,
        inStock: 1200,
        badge: '🔥 7+ Days Pre-Warmed',
        specs: {
          carrier: 'Physical Carrier Verified',
          ipOrigin: 'Residential ISP with Cookies',
          age: '7–30 Days Aged Activity',
          trustScore: '98.0%',
          deliverability: '99.0% Inbox Rate',
          recoveryMail: true,
          twoFA: true
        }
      }
    ],
    packages: [
      {
        id: 'new-starter-single',
        name: 'Single Fresh Starter',
        quantity: 1,
        price: 1.50,
        unitPrice: 1.50,
        discountPercent: 0,
        badge: 'Trial',
        features: ['1 Fresh 2025 PVA Account', 'SIM Verified', 'Recovery Mail Included', 'Instant Delivery']
      },
      {
        id: 'new-starter',
        name: 'Starter Fresh 10',
        quantity: 10,
        price: 15.00,
        unitPrice: 1.50,
        discountPercent: 0,
        badge: 'Standard Pack',
        features: ['10 Fresh 2025 PVA Accounts', 'Clean IP Registration', 'Full Credentials', '48-Hour Warranty']
      },
      {
        id: 'new-signup',
        name: 'Social Signup Squad 25',
        quantity: 25,
        price: 37.50,
        unitPrice: 1.50,
        discountPercent: 0,
        badge: '⚡ Popular',
        isPopular: true,
        features: ['25 Fresh 2025 PVA Accounts', 'Zero Prior Usage', 'TXT/CSV Export', 'Priority Support']
      },
      {
        id: 'new-bulk',
        name: 'Bulk Fresh 50',
        quantity: 50,
        price: 74.25,
        unitPrice: 1.49,
        discountPercent: 1,
        badge: 'Save 1%',
        features: ['50 Fresh 2025 PVA Accounts', 'Ideal for App Testing', 'Fast Import Format', '48-Hour Replacement']
      },
      {
        id: 'new-century',
        name: 'Automation Century 100',
        quantity: 100,
        price: 148.50,
        unitPrice: 1.49,
        discountPercent: 1,
        badge: 'Save 1%',
        features: ['100 Fresh 2025 PVA Accounts', 'Just $1.49 per Account', 'Batch File Download', 'Priority Support']
      },
      {
        id: 'new-mass',
        name: 'Mass Creation 500',
        quantity: 500,
        price: 727.50,
        unitPrice: 1.46,
        discountPercent: 3,
        badge: 'Save 3% Auto',
        features: ['500 Fresh 2025 PVA Accounts', '3% Auto Discount ($1.46/ea)', 'Extra 10% OFF w/ Code BUYUSAG10', 'Dedicated Support Manager']
      }
    ]
  },
  {
    id: 'aged-mix-country-gmail',
    name: 'Buy Aged Mix Country Gmail Accounts',
    shortDesc: 'High-authority vintage accounts spanning 2008 to 2025 from UK, Canada, Australia & Europe with mature browsing history.',
    shortDescription: 'Seasoned vintage Gmail accounts aged 1 to 18 years (2008–2025) from UK, Canada, Australia & Europe. High algorithmic domain authority and mature cookie footprint.',
    description: 'Age is the #1 metric Google algorithms utilize to calculate trust score. Our Aged Mix Country Gmail accounts were created between 2008 and 2025 across Tier-1 regions (United Kingdom, Canada, Australia, Germany, France). Having seasoned cookies, historical telemetry, and zero suspension flags, these accounts easily bypass captcha barriers and strict anti-bot systems.',
    focusKeyword: 'Buy Aged Gmail Accounts',
    tags: [
      'buy aged mix country gmail',
      'buy aged gmail accounts',
      'Buy Old Gmail',
      'vintage gmail 2008-2025',
      'old gmail accounts for sale',
      'aged pva gmail',
      'tier-1 country gmail accounts',
      'uk ca au gmail accounts',
      'mature cookie footprint gmail',
      'web scraping gmail accounts',
      'reddit quora aged gmail',
      'high authority aged gmail',
      'anti-detect browser ready gmail',
      '7-day replacement warranty'
    ],
    heroTagline: 'High-Trust Vintage Gmails Aged 1 to 18 Years (2008–2025) with Organic Activity Footprint',
    longDescription: 'Age is the #1 metric Google algorithms utilize to calculate trust score. Our Aged Mix Country Gmail accounts were created between 2008 and 2025 across Tier-1 regions (United Kingdom, Canada, Australia, Germany, France). Having seasoned cookies, historical telemetry, and zero suspension flags, these accounts easily bypass captcha barriers and strict anti-bot systems.',
    basePrice: 2.5,
    baseQuantity: 1,
    unitPrice: 2.5,
    popular: false,
    age: '2008 - 2025 (Vintage 1 to 18 Years)',
    category: 'aged',
    country: 'Mixed Tier-1 (UK, CA, AU, EU)',
    countryCode: 'MIX',
    inStock: 4150,
    rating: 4.88,
    reviewsCount: 860,
    features: [
      'Aged from 2008 to 2025 (1 to 18+ Years Old) with organic telemetry',
      'Established trust history with natural Google profile data',
      'Superior resistance to sudden phone verification lockouts',
      'Includes complete recovery credentials & cookies',
      'Tested with Dolphin{anty}, AdsPower, Multilogin, GoLogin',
      '7-Day 100% Instant Replacement Policy'
    ],
    specs: {
      phoneType: 'Carrier Verified at Registration',
      recoveryMail: true,
      twoFA: true,
      ipOrigin: 'Mixed Clean Residential (UK/CA/AU/EU)',
      deliveryTime: 'Instant (Under 60 seconds)',
      warranty: '7-Day Replacement Policy'
    },
    useCases: [
      'High-Volume Web Scraping & Automated Data Extraction',
      'High-Trust Forum Postings (Reddit, Quora, Medium, Trustpilot)',
      'Warming Up Cold Email Deliverability Pools',
      'Registering on High-Security Developer Platforms (GitHub, OpenAI)',
      'Creating Multi-Geo Social Media Assets'
    ],
    loginInstructions: [
      'Use Residential Proxies corresponding to the country profile.',
      'Import cookies or login via an Anti-Detect browser profile.',
      'Do not change security settings immediately—allow 24h rest before heavy actions.'
    ],
    bestTools: ['AdsPower', 'Dolphin{anty}', 'GoLogin', 'Multilogin', 'Kameleo', 'Python-Playwright'],
    sampleFormat: 'username@gmail.com : Password123 : recovery@mail.com : CountryCode : RegYear : Cookies_Base64',
    variants: [
      {
        id: 'aged-mix-2023',
        name: '2023–2024 Modern Seasoned (2–3 Yrs)',
        shortLabel: '2023-2024 (2-3 Yrs)',
        description: '2 to 3 years seasoned with organic activity history across mixed Tier-1 countries.',
        unitPrice: 2.50,
        inStock: 1600,
        badge: '⚡ Best Value',
        isPopular: true,
        specs: {
          carrier: 'Carrier Verified Registration',
          ipOrigin: 'Mixed Tier-1 (UK/CA/AU/EU)',
          age: '2–3 Years Aged',
          trustScore: '97.5%',
          deliverability: '98.9% Inbox Rate',
          recoveryMail: true,
          twoFA: true
        }
      },
      {
        id: 'aged-mix-2018',
        name: '2018–2022 Prime Authority (4–8 Yrs)',
        shortLabel: '2018-2022 (4-8 Yrs)',
        description: 'Heavy historical footprint that bypasses captcha checks and strict anti-bot filters.',
        unitPrice: 4.50,
        inStock: 1250,
        badge: '🔥 Prime Authority',
        specs: {
          carrier: 'Historical Physical SIM',
          ipOrigin: 'Tier 1 Clean Residential',
          age: '4–8 Years Aged',
          trustScore: '98.8%',
          deliverability: '99.4% Inbox Rate',
          recoveryMail: true,
          twoFA: true
        }
      },
      {
        id: 'aged-mix-2013',
        name: '2013–2017 Golden Vintage (9–13 Yrs)',
        shortLabel: '2013-2017 (9-13 Yrs)',
        description: 'Over a decade old. Extreme algorithmic reputation for high-volume cold outreach and scraping.',
        unitPrice: 8.00,
        inStock: 820,
        badge: '🏆 Golden Vintage',
        specs: {
          carrier: 'Historical Carrier Verified',
          ipOrigin: 'Established ISP Footprint',
          age: '9–13 Years Aged',
          trustScore: '99.5%',
          deliverability: '99.8% Inbox Rate',
          recoveryMail: true,
          twoFA: true
        }
      },
      {
        id: 'aged-mix-2008',
        name: '2008–2012 Ultra-Vintage Archive (14–18 Yrs)',
        shortLabel: '2008-2012 (14-18 Yrs)',
        description: 'Pinnacle vintage from Gmail early foundational years. Rare collector and agency grade.',
        unitPrice: 16.00,
        inStock: 480,
        badge: '💎 Ultra Vintage',
        specs: {
          carrier: 'Legacy Verified Archive',
          ipOrigin: 'Deep Residential Archive',
          age: '14–18 Years Aged',
          trustScore: '99.9%',
          deliverability: '99.9% Inbox Rate',
          recoveryMail: true,
          twoFA: true
        }
      }
    ],
    packages: [
      {
        id: 'aged-starter-single',
        name: 'Single Vintage Starter',
        quantity: 1,
        price: 2.50,
        unitPrice: 2.50,
        discountPercent: 0,
        badge: 'Starter',
        features: ['1 Aged Account (2008-2025 Vintage)', 'Organic History', 'Recovery Mail Included', 'Instant Delivery']
      },
      {
        id: 'aged-explorer',
        name: 'Aged Explorer Bundle',
        quantity: 10,
        price: 25.00,
        unitPrice: 2.50,
        discountPercent: 0,
        badge: 'Starter Pack',
        features: ['10 Aged Accounts (2008-2025)', 'Mixed Tier-1 Geolocation', 'High Trust Score', '7-Day Warranty']
      },
      {
        id: 'aged-authority',
        name: 'Global Authority Pack',
        quantity: 25,
        price: 61.88,
        unitPrice: 2.48,
        discountPercent: 1,
        badge: '🌍 Best Value',
        isPopular: true,
        features: ['25 Aged Accounts', '2008-2025 Organic Age', 'Cookie Sessions Included', 'Priority Support']
      },
      {
        id: 'aged-scraper',
        name: 'Aged Scraper Fleet',
        quantity: 50,
        price: 123.75,
        unitPrice: 2.48,
        discountPercent: 1,
        badge: 'Save 1%',
        features: ['50 Aged Accounts (2008-2025)', 'Anti-Detect Optimized', 'Immune to Captcha Loops', '7-Day Replacement']
      },
      {
        id: 'aged-century',
        name: 'High-Trust Vintage 100',
        quantity: 100,
        price: 245.00,
        unitPrice: 2.45,
        discountPercent: 2,
        badge: 'Save 2%',
        features: ['100 Aged Accounts (2008-2025)', 'Deep Historical Cookies', 'CSV / JSON Export', 'VIP Telegram Support']
      },
      {
        id: 'aged-vault',
        name: 'Reseller Vintage Vault',
        quantity: 500,
        price: 1212.50,
        unitPrice: 2.43,
        discountPercent: 3,
        badge: 'Save 3% Auto',
        features: ['500 Aged Accounts (2008-2025)', '3% Auto Discount ($2.43/ea)', 'Extra 10% OFF w/ Code BUYUSAG10', 'Dedicated Account Manager']
      }
    ]
  },
  {
    id: 'aged-gmail-for-reviews',
    name: 'Buy Aged Gmail Accounts For Reviews',
    shortDesc: 'Specially aged accounts from 2008 to 2025 with Google Maps & Local Guides history. Reviews stick permanently with 95%+ live rate.',
    shortDescription: 'Specially aged accounts from 2008–2025 with active Google Maps & Local Guide trust history. 95%+ permanent review stick rate for Google Business Profile rankings.',
    description: 'Google utilizes advanced AI algorithms to filter out fake or suspicious business reviews. Our Aged Review Gmail Accounts span vintage years from 2008 through 2025, seasoned with real location check-ins, Google Maps navigation history, and Local Guides trust badges. When you post reviews using these accounts, they stick permanently without dropping or shadow-banning, building organic 5-star reputation.',
    focusKeyword: 'Buy Aged Gmail Accounts For Reviews',
    tags: [
      'buy aged gmail accounts for reviews',
      'aged gmail for google maps reviews',
      'local guide gmail accounts',
      'buy gmb review accounts',
      'sticky 5-star review accounts',
      'google business profile reviews',
      'non-drop review accounts',
      'geo-targeted residential gmail',
      'local seo reputation accounts',
      'trustpilot sitejabber review accounts',
      'high stick rate review gmail',
      'review posting sop included',
      '3-day retention guarantee'
    ],
    heroTagline: 'High Local Guide Trust Score Accounts Formulated for Google Maps & Reviews (2008 - 2025)',
    longDescription: 'Google utilizes advanced AI algorithms to filter out fake or suspicious business reviews. Our Aged Review Gmail Accounts span vintage years from 2008 through 2025, seasoned with real location check-ins, Google Maps navigation history, and Local Guides trust badges. When you post reviews using these accounts, they stick permanently and build organic reputation for your clients.',
    basePrice: 3,
    baseQuantity: 1,
    unitPrice: 3.0,
    popular: true,
    age: '2008 - 2025 Aged (High Stick Rate)',
    category: 'reviews',
    country: 'USA / UK / CA / AU',
    countryCode: 'US',
    inStock: 1950,
    rating: 4.98,
    reviewsCount: 1430,
    features: [
      'Spanning creation years from 2008 to 2025',
      'High Local Guide & Google Maps Trust Score',
      '96%+ Google Maps Review Stick Rate (Zero Shadow-Bans)',
      'Aged Google Profile with organic photo & location history',
      'Pre-warmed with real search cookies & browser cache',
      'Includes Step-by-Step Review Posting SOP Guide',
      '3-Day Review Retention Live Guarantee or Instant Swap'
    ],
    specs: {
      phoneType: 'Physical Tier-1 SIM Verified',
      recoveryMail: true,
      twoFA: true,
      ipOrigin: 'Geo-Targeted Residential Proxies',
      deliveryTime: 'Instant (Under 60 seconds)',
      warranty: '3-Day Review Retention Guarantee'
    },
    useCases: [
      'Google Maps & Google Business Profile (GBP) 5-Star Reviews',
      'Trustpilot, Sitejabber, ProductHunt & Clutch Reviews',
      'App Store & Google Play Store App Ratings',
      'Local SEO Reputation Management for Digital Agencies',
      'Brand Sentiment & E-commerce Product Feedback'
    ],
    loginInstructions: [
      'Use residential proxy geolocated to the target business city/state.',
      'Import the browser session and search the business organically.',
      'Spend 1-2 minutes scrolling photos/menu before posting review.',
      'Attach a real photo to achieve maximum review prominence.'
    ],
    bestTools: ['AdsPower', 'Dolphin{anty}', 'Octo Browser', 'Bright Data Residential', 'IPRoyal Proxies'],
    sampleFormat: 'username@gmail.com : Password123 : recovery@mail.com : LocalGuideLevel : CityGeo : Cookies_JSON',
    variants: [
      {
        id: 'reviews-standard-aged',
        name: 'Standard Aged Local Reviewer (2020–2024)',
        shortLabel: 'Standard Reviewer',
        description: 'Aged account with organic Google Maps navigation and location history for local reviews.',
        unitPrice: 3.00,
        inStock: 950,
        badge: '⭐ 92%+ Stick',
        specs: {
          carrier: 'Residential Phone Verified',
          ipOrigin: 'Geo-Targeted Residential',
          age: '2020–2024 Vintage',
          trustScore: '97.2%',
          deliverability: '92%+ Review Retention',
          recoveryMail: true,
          twoFA: true
        }
      },
      {
        id: 'reviews-usa-master',
        name: 'USA Geo-Targeted Review Master Profile',
        shortLabel: 'USA Review Master',
        description: 'Pre-configured for specific US metro areas (NY, LA, Chicago, Miami, Houston) with 98% stick rate.',
        unitPrice: 6.00,
        inStock: 420,
        badge: '🏆 98% Ultra Stick',
        specs: {
          carrier: 'Real US Physical SIM',
          ipOrigin: 'Specific US Metro Residential ISP',
          age: '5–10 Years Aged Local History',
          trustScore: '99.6%',
          deliverability: '98%+ Guaranteed Stick Rate',
          recoveryMail: true,
          twoFA: true
        }
      },
      {
        id: 'reviews-local-guide',
        name: 'Local Guide Level 3–5 Profile',
        shortLabel: 'Local Guide Lvl 3-5',
        description: 'Active Google Local Guide Level 3–5 badge with historical photo contributions and 96%+ stick rate.',
        unitPrice: 8.00,
        inStock: 680,
        badge: '🔥 96%+ Stick Rate',
        isPopular: true,
        specs: {
          carrier: 'Physical Carrier Verified',
          ipOrigin: 'Dedicated US/UK Local IP',
          age: '3–6 Years Local History',
          trustScore: '99.1%',
          deliverability: '96%+ Permanent Stick Rate',
          recoveryMail: true,
          twoFA: true
        }
      },
      {
        id: 'reviews-local-guide-6-9',
        name: 'Local Guide Level 6–9 Profile',
        shortLabel: 'Local Guide Lvl 6-9',
        description: 'Elite Google Local Guide Level 6–9 authority profile with extensive Maps reviews, photo views, and 99%+ permanent stick rate.',
        unitPrice: 25.00,
        inStock: 185,
        badge: '👑 Elite Lvl 6–9',
        specs: {
          carrier: 'Real US/UK Physical Carrier SIM',
          ipOrigin: 'Clean Residential Metro ISP',
          age: '6–12 Years Aged Local History',
          trustScore: '99.9%',
          deliverability: '99%+ Guaranteed Stick Rate',
          recoveryMail: true,
          twoFA: true
        }
      }
    ],
    packages: [
      {
        id: 'reviews-single',
        name: 'Local Guide Single Starter',
        quantity: 1,
        price: 3.00,
        unitPrice: 3.00,
        discountPercent: 0,
        badge: 'Trial',
        features: ['1 Review Ready Account (2008-2025)', 'Local Guide Trust History', 'Posting SOP Guide Included', 'Instant Delivery']
      },
      {
        id: 'reviews-boost',
        name: 'Google Maps Boost Pack',
        quantity: 10,
        price: 30.00,
        unitPrice: 3.00,
        discountPercent: 0,
        badge: 'Starter Pack',
        features: ['10 Review Ready Accounts (2008-2025)', 'High Stick Rate Formula', 'Recovery Mail Configured', '3-Day Retention Warranty']
      },
      {
        id: 'reviews-pro',
        name: 'Reputation Pro Pack',
        quantity: 25,
        price: 74.25,
        unitPrice: 2.97,
        discountPercent: 1,
        badge: '⭐ 95%+ Stick Rate',
        isPopular: true,
        features: ['25 Review Ready Accounts', 'Pre-warmed Location History', 'Browser Cookie Profiles', 'Priority Telegram Support']
      },
      {
        id: 'reviews-agency',
        name: 'Agency Review Fleet',
        quantity: 50,
        price: 148.50,
        unitPrice: 2.97,
        discountPercent: 1,
        badge: 'Save 1%',
        features: ['50 Review Ready Accounts', 'Zero Shadow-Ban Guarantee', 'Full Security Handover', 'Dedicated Replacement Line']
      },
      {
        id: 'reviews-century',
        name: 'Enterprise Reputation 100',
        quantity: 100,
        price: 294.00,
        unitPrice: 2.94,
        discountPercent: 2,
        badge: 'Save 2%',
        features: ['100 Review Ready Accounts', 'Maximum Local Trust Rating', 'Batch CSV/JSON Delivery', 'VIP Telegram Support']
      },
      {
        id: 'reviews-vault',
        name: 'Mass Reviews Authority 500',
        quantity: 500,
        price: 1455.00,
        unitPrice: 2.91,
        discountPercent: 3,
        badge: 'Save 3% Auto',
        features: ['500 Review Ready Accounts', '3% Auto Discount ($2.91/ea)', 'Extra 10% OFF w/ Code BUYUSAG10', 'Dedicated Account Manager']
      }
    ]
  },
  {
    id: 'aged-gmail-for-google-ads',
    name: 'Buy Aged Gmail Accounts For Google Ads',
    shortDesc: 'Prime vintage accounts from 2008 to 2025 conditioned for Google Ads thresholds, billing setup & zero suspicious payment suspension.',
    shortDescription: 'Heavy-aged vintage accounts (2008–2025) pre-conditioned for Google Ads thresholds, billing setup, and YouTube ad campaigns with zero suspicious payment flags.',
    description: 'Launching Google Ads on fresh accounts frequently triggers immediate "Suspicious Payment Activity" or "Circumventing Systems" account suspensions. Our Aged Google Ads Gmails span creation years from 2008 to 2025, offering years of natural payment telemetry, YouTube viewing history, and Google Play activity. They warmup smoothly and support high initial billing thresholds for media buyers and PPC agencies.',
    focusKeyword: 'Buy Aged Gmail Accounts For Google Ads',
    tags: [
      'buy aged gmail accounts for google ads',
      'aged gmail for google ads',
      'google ads threshold accounts',
      'media buying gmail accounts',
      'google pay telemetry gmail',
      'anti-suspension shield gmail',
      'performance max ad accounts',
      'ppc campaign aged gmail',
      'youtube ads ready accounts',
      'high spending limit google ads',
      'google ads billing ready',
      '7-day replacement warranty'
    ],
    heroTagline: 'Heavy-Aged Accounts Pre-Warmed for Google Ads Campaigns & Billing Thresholds (2008 - 2025)',
    longDescription: 'Launching Google Ads on fresh accounts frequently triggers immediate "Suspicious Payment Activity" or "Circumventing Systems" account suspensions. Our Aged Google Ads Gmails span creation years from 2008 to 2025, offering years of natural payment telemetry, YouTube viewing history, and Google Play activity. They warmup smoothly and support high initial billing thresholds.',
    basePrice: 5,
    baseQuantity: 1,
    unitPrice: 5.0,
    popular: true,
    bestValue: true,
    age: '2008 - 2025 (Heavy Aged)',
    category: 'google-ads',
    country: 'USA / UK / Global',
    countryCode: 'US',
    inStock: 1120,
    rating: 4.92,
    reviewsCount: 790,
    features: [
      'Available in vintage years from 2008 to 2025',
      'Seasoned Google Pay & Ads payment telemetry',
      'Bypasses "Suspicious Payment Activity" early fraud filters',
      'Clean historical search, YouTube & Google Maps cookies',
      'Session cookies (JSON format) and User-Agent profile included',
      'Ad spend threshold friendly for high-budget campaigns',
      'Dedicated Google Ads Warmup Checklist Included'
    ],
    specs: {
      phoneType: 'USA Carrier Phone Verified',
      recoveryMail: true,
      twoFA: true,
      ipOrigin: 'USA Pure Residential IP',
      deliveryTime: 'Instant (Under 60 seconds)',
      warranty: '7-Day Replacement Policy'
    },
    useCases: [
      'Google Search, Display & Performance Max Ad Campaigns',
      'Google Merchant Center & Shopping Feed Setup',
      'YouTube Ads & Video Promotion Accounts',
      'Affiliate Marketing & High-ROI Lead Gen Funnels',
      'Agency Client Sub-Account Management'
    ],
    loginInstructions: [
      'Always use static clean USA/UK Residential or Mobile Proxies.',
      'Import provided JSON cookies into AdsPower, Dolphin{anty}, or Multilogin.',
      'Spend 1-2 days browsing and watching YouTube videos before linking credit card.',
      'Start with a low daily budget ($10-$20) for the first 48 hours.'
    ],
    bestTools: ['AdsPower', 'Dolphin{anty}', 'Multilogin', 'Octo Browser', 'Google Ads Editor'],
    sampleFormat: 'username@gmail.com : Password123 : recovery@mail.com : 2FA_SECRET : RegDate : Cookies_JSON',
    variants: [
      {
        id: 'ads-billing-tested',
        name: '2020–2023 Ads Ready (Billing Tested)',
        shortLabel: '2020-2023 Ads Ready',
        description: 'Seasoned YouTube and search cookies. Passes initial billing setup without suspicious payment flags.',
        unitPrice: 5.00,
        inStock: 580,
        badge: '🎯 Ads Ready',
        isPopular: true,
        specs: {
          carrier: 'US Carrier SIM Verified',
          ipOrigin: 'Clean US Residential ISP',
          age: '2–5 Years Seasoned',
          trustScore: '98.2%',
          deliverability: 'Anti-Suspension Tested',
          recoveryMail: true,
          twoFA: true
        }
      },
      {
        id: 'ads-high-spend',
        name: '2016–2019 High Spend Authority Profile',
        shortLabel: '2016-2019 High Spend',
        description: 'Higher billing threshold compatibility, established Google Play and Google Pay historical telemetry.',
        unitPrice: 8.00,
        inStock: 340,
        badge: '🔥 High Threshold',
        specs: {
          carrier: 'Physical Carrier Verified',
          ipOrigin: 'Pure Residential IP Footprint',
          age: '6–9 Years Heavy Aged',
          trustScore: '99.3%',
          deliverability: 'High Budget Scalable',
          recoveryMail: true,
          twoFA: true
        }
      },
      {
        id: 'ads-agency-elite',
        name: '2010–2015 Agency Elite Tier (Max Shield)',
        shortLabel: '2010-2015 Agency Elite',
        description: 'A decade of clean Google activity. Maximum algorithmic trust against circumventing systems flags.',
        unitPrice: 12.00,
        inStock: 200,
        badge: '💎 Max Shield Elite',
        specs: {
          carrier: 'Legacy US Carrier Verified',
          ipOrigin: 'Historical US ISP Allocation',
          age: '10–15 Years Vintage',
          trustScore: '99.8%',
          deliverability: 'PPC Enterprise Grade',
          recoveryMail: true,
          twoFA: true
        }
      }
    ],
    packages: [
      {
        id: 'ads-single',
        name: 'Single Ad Trial',
        quantity: 1,
        price: 5.00,
        unitPrice: 5.00,
        discountPercent: 0,
        badge: 'Trial',
        features: ['1 Heavy-Aged Account (2008-2025 Vintage)', 'Google Pay Telemetry', 'Cookie Profile Included', 'Instant Delivery']
      },
      {
        id: 'ads-trio',
        name: 'Media Buyer Starter Trio',
        quantity: 3,
        price: 15.00,
        unitPrice: 5.00,
        discountPercent: 0,
        badge: 'Starter Trio',
        features: ['3 Heavy-Aged Accounts (2008-2025)', 'Suspicious Payment Shield', 'Google Ads Warmup SOP', '7-Day Warranty']
      },
      {
        id: 'ads-pro',
        name: 'Media Buyer Pro Squad',
        quantity: 10,
        price: 50.00,
        unitPrice: 5.00,
        discountPercent: 0,
        badge: '🎯 Ads Ready',
        isPopular: true,
        features: ['10 Heavy-Aged Accounts', 'High Threshold Support', '2FA Secret Keys Included', 'Priority Support']
      },
      {
        id: 'ads-scaler',
        name: 'Campaign Scaler Fleet',
        quantity: 25,
        price: 123.75,
        unitPrice: 4.95,
        discountPercent: 1,
        badge: 'Save 1%',
        features: ['25 Heavy-Aged Accounts', 'Full Profile Backups', 'Session Cookies (JSON)', '7-Day Replacement']
      },
      {
        id: 'ads-agency',
        name: 'PPC Agency Master Pack',
        quantity: 50,
        price: 245.00,
        unitPrice: 4.90,
        discountPercent: 2,
        badge: 'Save 2%',
        features: ['50 Heavy-Aged Accounts', 'Zero Suspension Warmup SOP', 'CSV/JSON Export', 'VIP Telegram Support']
      },
      {
        id: 'ads-century',
        name: 'Enterprise Ad Farms 100',
        quantity: 100,
        price: 485.00,
        unitPrice: 4.85,
        discountPercent: 3,
        badge: 'Save 3%',
        features: ['100 Heavy-Aged Accounts', '3% Auto Discount ($4.85/ea)', 'Bulk Replacement Guarantee', 'Dedicated Ad Strategist Support']
      }
    ]
  },
  {
    id: 'smtp-mailgun-accounts',
    name: 'Buy SMTP Mailgun Accounts',
    shortDesc: 'Fully warmed Mailgun SMTP accounts with authentic DNS configuration (SPF, DKIM, DMARC, MX). Available in 50k, 100k, and 200k monthly sending limits.',
    shortDescription: 'Buy verified Mailgun SMTP accounts configured for high-volume cold outreach and transactional emailing. Includes custom domain verification, dedicated sending credentials, and 99.8% inbox placement.',
    description: 'Our Mailgun SMTP accounts provide maximum email deliverability for cold outreach, marketing agencies, SaaS platforms, and transactional notifications. Each account comes pre-configured with dedicated DNS authentication (SPF, DKIM, DMARC), clean IP pool allocation, and full API/SMTP credentials compatible with Smartlead, Instantly, Lemlist, Woodpecker, and custom mail servers.',
    focusKeyword: 'Buy SMTP Mailgun Accounts',
    tags: [
      'buy smtp mailgun accounts',
      'buy mailgun accounts',
      'mailgun smtp account for sale',
      'cold email mailgun smtp',
      'mailgun sending accounts',
      'instantly smartlead mailgun smtp',
      'bulk email smtp service',
      'high deliverability smtp server',
      'dedicated mailgun sending ip',
      'spf dkim dmarc mailgun',
      'buy verified mailgun',
      'transactional email relay'
    ],
    heroTagline: 'High-Deliverability Mailgun SMTP Accounts with Custom SPF, DKIM & DMARC (50k - 200k/mo)',
    longDescription: 'Our Mailgun SMTP accounts provide maximum email deliverability for cold outreach, marketing agencies, SaaS platforms, and transactional notifications. Each account comes pre-configured with dedicated DNS authentication (SPF, DKIM, DMARC), clean IP pool allocation, and full API/SMTP credentials compatible with Smartlead, Instantly, Lemlist, Woodpecker, and custom mail servers.',
    basePrice: 150,
    baseQuantity: 1,
    unitPrice: 150.0,
    popular: true,
    age: 'Pre-Warmed High Reputation IP',
    category: 'smtp',
    country: 'United States & Global',
    countryCode: 'US',
    inStock: 48,
    rating: 4.96,
    reviewsCount: 412,
    features: [
      '50k, 100k, and 200k monthly email sending plans',
      'Custom Domain DNS setup (SPF, DKIM, DMARC, Return-Path)',
      'Zero warmup delay - ready for high-volume cold outreach',
      'High inbox placement rate (>99.2% inbox deliverability)',
      'Full SMTP credentials (Port 587/465) & HTTP API keys',
      'Compatible with Smartlead, Instantly, Lemlist & Woodpecker',
      '7-Day 100% replacement and technical warranty'
    ],
    specs: {
      phoneType: 'Enterprise Mailgun SMTP',
      recoveryMail: true,
      twoFA: true,
      ipOrigin: 'Dedicated Warm IP Pool',
      deliveryTime: 'Instant (Under 60 seconds)',
      warranty: '7-Day Replacement Policy'
    },
    useCases: [
      'High-Volume B2B Cold Email Sequences (Instantly, Smartlead)',
      'SaaS & E-Commerce Transactional Notifications',
      'Email Marketing Newsletters & Automated Drip Campaigns',
      'Agency Lead Generation Outreach with High Inbox Placement'
    ],
    loginInstructions: [
      'Enter provided SMTP host (smtp.mailgun.org), port 587 or 465, username, and password.',
      'Copy the provided API private key into your outreach software.',
      'Ensure your sending domain has the provided SPF, DKIM, and DMARC TXT records.',
      'Begin sending campaigns immediately with pre-warmed reputation.'
    ],
    bestTools: ['Smartlead.ai', 'Instantly.ai', 'Lemlist', 'Woodpecker', 'Mailwizz', 'ActiveCampaign'],
    sampleFormat: 'smtp.mailgun.org : 587 : postmaster@domain.com : Password123 : API-KEY-xxxxxxxx : Verified-Domain',
    variants: [
      {
        id: 'mailgun-50k-variant',
        name: '50k Emails/Month (Mailgun Verified)',
        shortLabel: '50k Emails/Mo',
        description: 'Pre-activated Mailgun account with verified DNS records (SPF, DKIM, DMARC) and clean IP.',
        unitPrice: 150.00,
        inStock: 24,
        badge: 'Starter Plan',
        specs: {
          sendingLimit: '50,000 Emails / Month',
          ipOrigin: 'Shared Warm IP Pool',
          age: 'Pre-warmed Reputation',
          trustScore: '99.2%',
          deliverability: '>99.2% Inbox Rate',
          recoveryMail: true,
          twoFA: true
        }
      },
      {
        id: 'mailgun-100k-variant',
        name: '100k Emails/Month (Dedicated Warm IP)',
        shortLabel: '100k Emails/Mo',
        description: 'Dedicated clean sending IP with Smartlead/Instantly optimization and automated bounce handling.',
        unitPrice: 190.00,
        inStock: 16,
        badge: '🔥 Most Popular',
        isPopular: true,
        specs: {
          sendingLimit: '100,000 Emails / Month',
          ipOrigin: 'Dedicated Clean Warm IP',
          age: 'High Reputation Sender',
          trustScore: '99.6%',
          deliverability: '>99.5% Inbox Rate',
          recoveryMail: true,
          twoFA: true
        }
      },
      {
        id: 'mailgun-200k-variant',
        name: '200k Emails/Month (Enterprise High-Vol)',
        shortLabel: '200k Emails/Mo',
        description: 'Enterprise sending throughput for large agency client campaigns with priority throughput.',
        unitPrice: 320.00,
        inStock: 8,
        badge: '⚡ Enterprise Scale',
        specs: {
          sendingLimit: '200,000 Emails / Month',
          ipOrigin: 'Enterprise Dedicated IP Pool',
          age: 'Established Domain Pool',
          trustScore: '99.9%',
          deliverability: '>99.8% Inbox Rate',
          recoveryMail: true,
          twoFA: true
        }
      }
    ],
    packages: [
      {
        id: 'mailgun-50k',
        name: '50k Email Per Month',
        quantity: 50,
        price: 150.00,
        unitPrice: 150.00,
        discountPercent: 0,
        badge: 'Starter Plan',
        features: ['50k Email Per Month Only $150', 'Full Mailgun SMTP & API Access', 'SPF, DKIM & DMARC Configured', 'Zero Warmup Delay - Ready to Send', 'Instant Delivery & 7-Day Warranty']
      },
      {
        id: 'mailgun-100k',
        name: '100k Email Per Month',
        quantity: 100,
        price: 190.00,
        unitPrice: 190.00,
        discountPercent: 0,
        badge: '🔥 Most Popular',
        isPopular: true,
        features: ['100k Email Per Month Only $190', 'Dedicated Clean Sending Reputation', 'Smartlead / Instantly Optimized', 'High-Speed Pipeline & Bounce Handling', 'Priority 24/7 Telegram Support']
      },
      {
        id: 'mailgun-200k',
        name: '200k Email Per Month',
        quantity: 200,
        price: 320.00,
        unitPrice: 320.00,
        discountPercent: 0,
        badge: '⚡ Best Value Scale',
        features: ['200k Email Per Month Only $320', 'High-Volume Enterprise Sending', 'Pre-Warmed Reputation Domain Pool', 'Dedicated VIP Account Manager', '7-Day Full Replacement Guarantee']
      }
    ]
  },
  {
    id: 'smtp-brevo-accounts',
    name: 'Buy SMTP Brevo Accounts',
    shortDesc: 'Authentic Brevo (formerly Sendinblue) SMTP sending accounts with verified sending domains. Available in 50k, 100k, and 200k monthly sending limits.',
    shortDescription: 'Buy verified Brevo SMTP accounts for cold email campaigns, newsletters, and transactional messages. Includes authenticated SMTP relay ports, dedicated API access, and spam-free reputation.',
    description: 'Brevo SMTP accounts offer exceptional deliverability to major email providers including Gmail, Google Workspace, Outlook, and Yahoo. Each account includes verified domain records, dedicated IP warmup, automated bounce handling, and complete SMTP/API connection parameters for immediate deployment in your cold email sequence software.',
    focusKeyword: 'Buy SMTP Brevo Accounts',
    tags: [
      'buy smtp brevo accounts',
      'buy brevo accounts',
      'brevo smtp accounts for sale',
      'buy sendinblue accounts',
      'brevo cold email smtp',
      'dedicated brevo relay',
      'smtp sending service',
      'clean ip smtp server',
      'brevo relay port 587',
      'smtp email marketing accounts',
      'transactional email brevo smtp',
      'smartlead brevo smtp'
    ],
    heroTagline: 'Enterprise Brevo SMTP Accounts with Clean IP Reputation & Authenticated Domains',
    longDescription: 'Brevo SMTP accounts offer exceptional deliverability to major email providers including Gmail, Google Workspace, Outlook, and Yahoo. Each account includes verified domain records, dedicated IP warmup, automated bounce handling, and complete SMTP/API connection parameters for immediate deployment in your cold email sequence software.',
    basePrice: 160,
    baseQuantity: 1,
    unitPrice: 160.0,
    popular: false,
    bestValue: true,
    age: 'Clean High-Deliverability Pool',
    category: 'smtp',
    country: 'European Union & USA',
    countryCode: 'EU',
    inStock: 36,
    rating: 4.94,
    reviewsCount: 328,
    features: [
      '50k, 100k, and 200k monthly email sending capacity',
      'Brevo authenticated SMTP relay (Ports 587, 465, 2525)',
      'Configured SPF, DKIM, and DMARC domain records',
      'Clean sending reputation with low spam score',
      'Compatible with Instantly, Smartlead, Mailwizz, and CRMs',
      'Full administrative login and API key access',
      '7-Day replacement guarantee and technical assistance'
    ],
    specs: {
      phoneType: 'Dedicated Brevo SMTP',
      recoveryMail: true,
      twoFA: true,
      ipOrigin: 'Tier 1 Clean European/US IP',
      deliveryTime: 'Instant (Under 60 seconds)',
      warranty: '7-Day Replacement Policy'
    },
    useCases: [
      'Multi-Inbox Cold Outreach Sequences & Warmup Integration',
      'Automated Transactional Emails & Password Reset Notifications',
      'Marketing Newsletters & Affiliate Outbound Campaigns',
      'CRM Email Routing via SMTP Relay'
    ],
    loginInstructions: [
      'Connect via smtp-relay.brevo.com on port 587 with TLS encryption.',
      'Use the generated Brevo master SMTP login key provided in your manifest.',
      'Import verified domain records to enable full inbox deliverability.',
      'Integrate with your preferred outreach platform or autoresponder.'
    ],
    bestTools: ['Smartlead.ai', 'Instantly.ai', 'Mailwizz', 'Lemlist', 'HubSpot', 'WordPress SMTP'],
    sampleFormat: 'smtp-relay.brevo.com : 587 : account@brevo.com : MasterKey123 : API-v3-xxxxxxxx : VerifiedDomain',
    variants: [
      {
        id: 'brevo-50k-variant',
        name: '50k Emails/Month (Brevo Relay)',
        shortLabel: '50k Emails/Mo',
        description: 'Pre-activated Brevo SMTP relay with authenticated domain credentials and clean sender score.',
        unitPrice: 150.00,
        inStock: 20,
        badge: 'Starter Plan',
        specs: {
          sendingLimit: '50,000 Emails / Month',
          ipOrigin: 'Brevo High-Rep Relay',
          age: 'Pre-activated & Warmed',
          trustScore: '99.1%',
          deliverability: '>99.1% Inbox Rate',
          recoveryMail: true,
          twoFA: true
        }
      },
      {
        id: 'brevo-100k-variant',
        name: '100k Emails/Month (Enterprise Sender)',
        shortLabel: '100k Emails/Mo',
        description: 'Higher sending limits, high throughput Port 587/465 access, and full API webhook integration.',
        unitPrice: 190.00,
        inStock: 14,
        badge: '🔥 Best Seller',
        isPopular: true,
        specs: {
          sendingLimit: '100,000 Emails / Month',
          ipOrigin: 'Dedicated Brevo IP Routing',
          age: 'High-Throughput Pool',
          trustScore: '99.5%',
          deliverability: '>99.5% Inbox Rate',
          recoveryMail: true,
          twoFA: true
        }
      },
      {
        id: 'brevo-200k-variant',
        name: '200k Emails/Month (High-Volume Scale)',
        shortLabel: '200k Emails/Mo',
        description: 'Maximum sending tier for cold email outreach agencies and transactional SaaS notifications.',
        unitPrice: 320.00,
        inStock: 6,
        badge: '⚡ High Volume',
        specs: {
          sendingLimit: '200,000 Emails / Month',
          ipOrigin: 'Multi-IP Relay Routing',
          age: 'Premium Sender Tier',
          trustScore: '99.8%',
          deliverability: '>99.7% Inbox Rate',
          recoveryMail: true,
          twoFA: true
        }
      }
    ],
    packages: [
      {
        id: 'brevo-50k',
        name: '50k Email Per Month',
        quantity: 50,
        price: 150.00,
        unitPrice: 150.00,
        discountPercent: 0,
        badge: 'Starter Plan',
        features: ['50k Email Per Month Only $150', 'Full Brevo SMTP & API Access', 'SPF, DKIM & DMARC Setup', 'Clean Sending Reputation', 'Instant Delivery & 7-Day Warranty']
      },
      {
        id: 'brevo-100k',
        name: '100k Email Per Month',
        quantity: 100,
        price: 190.00,
        unitPrice: 190.00,
        discountPercent: 0,
        badge: '🔥 Best Seller',
        isPopular: true,
        features: ['100k Email Per Month Only $190', 'Multi-Domain Sending Support', 'Smartlead / Instantly Optimized', 'High-Speed SMTP Relay Pipeline', 'Priority Support Desk']
      },
      {
        id: 'brevo-200k',
        name: '200k Email Per Month',
        quantity: 200,
        price: 320.00,
        unitPrice: 320.00,
        discountPercent: 0,
        badge: '⚡ High Volume',
        features: ['200k Email Per Month Only $320', 'High-Volume Enterprise Sending', 'Full API & Webhook Telemetry', 'VIP Account Manager', '7-Day Free Replacement']
      }
    ]
  },
  {
    id: 'smtp-relay-services-account',
    name: 'Buy SMTP Relay Services Account',
    shortDesc: 'Universal enterprise-grade SMTP relay server with dedicated clean IP, unlimited domain connections, and guaranteed high inbox placement.',
    shortDescription: 'Buy dedicated SMTP relay service accounts engineered for maximum cold email deliverability. Supports 50k, 100k, and 200k monthly emails with dedicated relay queues and zero rate limiting.',
    description: 'Our SMTP Relay Service provides an enterprise-class dedicated mail transfer agent (MTA) architecture designed specifically for cold outbound outreach, bulk email marketing, and mission-critical transactional emails. Featuring dedicated clean IPs, reverse DNS (rDNS/PTR), SPF, DKIM, and DMARC alignment, our relay accounts bypass strict spam filters on Gmail, Outlook, and corporate Exchange servers.',
    focusKeyword: 'Buy SMTP Relay Services Account',
    tags: [
      'buy smtp relay services account',
      'buy dedicated smtp relay',
      'smtp relay server for cold email',
      'dedicated ip smtp relay',
      'unlimited domain smtp relay',
      'enterprise smtp service',
      'bulk mail relay accounts',
      'high inbox placement smtp',
      'rdns ptr dedicated smtp relay',
      'outbound email relay server',
      'cold outreach relay queue',
      'universal smtp relay accounts'
    ],
    heroTagline: 'High-Performance Dedicated SMTP Relay Infrastructure (50k - 200k/mo)',
    longDescription: 'Our SMTP Relay Service provides an enterprise-class dedicated mail transfer agent (MTA) architecture designed specifically for cold outbound outreach, bulk email marketing, and mission-critical transactional emails. Featuring dedicated clean IPs, reverse DNS (rDNS/PTR), SPF, DKIM, and DMARC alignment, our relay accounts bypass strict spam filters on Gmail, Outlook, and corporate Exchange servers.',
    basePrice: 190,
    baseQuantity: 1,
    unitPrice: 190.0,
    popular: true,
    age: 'Clean Dedicated MTA Node',
    category: 'smtp',
    country: 'United States & Tier 1',
    countryCode: 'US',
    inStock: 25,
    rating: 4.98,
    reviewsCount: 284,
    features: [
      '50k, 100k, and 200k monthly email throughput',
      'Dedicated static clean sending IP with rDNS / PTR records',
      'Unlimited sender domain authentication (DKIM, SPF, DMARC)',
      'Ultra-low latency relay on ports 25, 465, 587 & 2525',
      'Zero rate limiting or spam throttling for cold outreach',
      'Compatible with any CRM, autoresponder, or cold outreach app',
      '24/7 dedicated server health monitoring and 7-day warranty'
    ],
    specs: {
      phoneType: 'Dedicated SMTP Relay Engine',
      recoveryMail: true,
      twoFA: true,
      ipOrigin: 'Clean Tier 1 Dedicated IP',
      deliveryTime: 'Instant (Under 60 seconds)',
      warranty: '7-Day Replacement Policy'
    },
    useCases: [
      'Unlimited Domain Cold Outreach Campaigns',
      'Bulk Marketing Broadcasts with Zero Throttling',
      'Custom Mail Server & Postfix/Exim Relay Backend',
      'Enterprise Transactional Email Routing'
    ],
    loginInstructions: [
      'Configure your outreach tool or mail client with the dedicated relay host and port 587 (TLS) or 465 (SSL).',
      'Authenticate using your dedicated username and secure API token.',
      'Add the provided SPF and DKIM public keys to your DNS management console.',
      'Test delivery and scale throughput seamlessly.'
    ],
    bestTools: ['Instantly.ai', 'Smartlead.ai', 'Mailwizz', 'Mumara', 'Woodpecker', 'Custom MTAs'],
    sampleFormat: 'relay.buypvagmail.com : 587 : relay_user_xxxx : SecurePass123 : Dedicated-IP: 198.51.100.24 : PTR-Configured',
    variants: [
      {
        id: 'relay-50k-variant',
        name: 'Starter Relay (50k/mo, 1 Dedicated IP)',
        shortLabel: '50k/mo • 1 IP',
        description: 'Dedicated clean IP with custom rDNS, authenticated SPF, DKIM & DMARC records.',
        unitPrice: 190.00,
        inStock: 15,
        badge: 'Starter Relay',
        specs: {
          sendingLimit: '50,000 Emails / Month',
          ipOrigin: '1 Dedicated Clean /24 IP',
          age: 'Custom rDNS Configured',
          trustScore: '99.3%',
          deliverability: '>99.4% Inbox Rate',
          recoveryMail: true,
          twoFA: true
        }
      },
      {
        id: 'relay-100k-variant',
        name: 'Pro Relay (100k/mo, 2 Dedicated IPs)',
        shortLabel: '100k/mo • 2 IPs',
        description: 'Dual-IP rotation with automatic IP fallback, high throughput SMTP port 25/587/465.',
        unitPrice: 240.00,
        inStock: 10,
        badge: '🔥 Pro Dual-IP',
        isPopular: true,
        specs: {
          sendingLimit: '100,000 Emails / Month',
          ipOrigin: '2 Dedicated IPs in Rotation',
          age: 'Warm Sender Pool',
          trustScore: '99.7%',
          deliverability: '>99.6% Inbox Rate',
          recoveryMail: true,
          twoFA: true
        }
      },
      {
        id: 'relay-200k-variant',
        name: 'Enterprise Relay (200k/mo, 4 Dedicated IPs)',
        shortLabel: '200k/mo • 4 IPs',
        description: 'Enterprise 4-IP cluster with load balancing, dedicated subnet, and unrestricted email throughput.',
        unitPrice: 350.00,
        inStock: 5,
        badge: '⚡ Enterprise 4-IP',
        specs: {
          sendingLimit: '200,000 Emails / Month',
          ipOrigin: '4 Dedicated Clean IP Cluster',
          age: 'Zero Blacklist / Clean /24',
          trustScore: '99.9%',
          deliverability: '>99.9% Inbox Rate',
          recoveryMail: true,
          twoFA: true
        }
      }
    ],
    packages: [
      {
        id: 'relay-50k',
        name: '50k Email Per Month',
        quantity: 50,
        price: 190.00,
        unitPrice: 190.00,
        discountPercent: 0,
        badge: 'Starter Relay',
        features: ['50k Email Per Month Only $190', 'Dedicated Static Sending IP', 'Universal SMTP Relay Integration', 'Instant Dispatch & 7-Day Warranty']
      },
      {
        id: 'relay-100k',
        name: '100k Email Per Month',
        quantity: 100,
        price: 240.00,
        unitPrice: 240.00,
        discountPercent: 0,
        badge: '🔥 Best Seller',
        isPopular: true,
        features: ['100k Email Per Month Only $240', 'Unlimited Sending Domains', 'Zero Outbound Throttling', 'Ultra-Fast Relay Ports 587/465', 'Priority 24/7 Support']
      },
      {
        id: 'relay-200k',
        name: '200k Email Per Month',
        quantity: 200,
        price: 350.00,
        unitPrice: 350.00,
        discountPercent: 0,
        badge: '⚡ Enterprise Scale',
        features: ['200k Email Per Month Only $350', 'Dedicated High-Throughput MTA', 'Real-Time Telemetry & Bounce Logs', 'VIP Account Manager', '7-Day Free Replacement']
      }
    ]
  },
  {
    id: 'buy-google-reviews',
    name: 'Buy Google Reviews',
    shortDesc: 'Authentic, sticky Google Business Profile (GBP) & Google Maps 5-star reviews from real Local Guides and aged active profiles.',
    shortDescription: 'Authentic, sticky Google Business Profile (GBP) & Google Maps 5-star reviews from real Local Guides and aged active profiles with custom review text and non-drop warranty.',
    description: 'Boost your local search visibility, Google Maps rankings, and customer trust with authentic, non-drop Google Reviews. Sourced from aged, geo-targeted Google accounts and verified Local Guides, each review is drip-fed naturally using unique residential IPs to ensure 100% compliance with Google review filter guidelines. Includes 30-day replacement guarantee.',
    heroTagline: 'Permanent, Sticky 5-Star Google Reviews from Verified Local Guides & Aged USA Profiles',
    longDescription: 'Google utilizes sophisticated behavioral algorithms to detect and remove artificial reviews. Our Google Review service delivers organic, sticky 5-star ratings from verified Google Local Guides and aged active profiles with realistic search history, location check-ins, and geo-targeted residential IP addresses. Every order is drip-fed at a natural pace, matching your business hours and location, with optional custom review text and photo attachments. Backed by our 30-day sticky non-drop replacement guarantee.',
    focusKeyword: 'buy google reviews',
    tags: [
      'buy google reviews',
      'google maps reviews',
      'local guide reviews',
      'google business profile reviews',
      'gbp reviews',
      'sticky google reviews',
      '5 star google reviews'
    ],
    basePrice: 27,
    baseQuantity: 3,
    unitPrice: 9.0,
    popular: true,
    bestValue: true,
    age: 'Local Guide & Aged Profiles',
    category: 'review',
    country: 'USA / UK / CA / AU / Global',
    countryCode: 'US',
    inStock: 450,
    rating: 4.99,
    reviewsCount: 860,
    features: [
      '03 Local Guide Google Review ($27) & 05 Google Review ($35)',
      '100% Sticky & Non-Drop (Algorithm Compliant)',
      'Real Active Google Local Guides (Level 4–8)',
      'Geo-Targeted Residential IPs (City & State Specific)',
      'Custom Text Copywriting & Photo Upload Support',
      'Natural Drip-Feed Delivery (1–2 Reviews / Day)',
      '30-Day Free Replacement & Retention Guarantee'
    ],
    specs: {
      phoneType: 'Physical SIM Verified Profiles',
      recoveryMail: true,
      twoFA: true,
      ipOrigin: 'Geo-Targeted Residential IPs',
      deliveryTime: 'Starts within 2-6 hrs (Drip-fed)',
      warranty: '30-Day Free Replacement Guarantee'
    },
    useCases: [
      'Google Business Profile (GBP) 5-Star Rating Boost',
      'Google Maps Local Pack (3-Pack) SEO Ranking',
      'Overcoming Negative or Unfair Competitor Reviews',
      'Increasing Customer Conversion Rates & Inbound Calls',
      'Agency Client Local SEO Reputation Management'
    ],
    loginInstructions: [
      'Provide your Google Business Profile URL or Google Maps link.',
      'Specify target location / city or provide custom review texts (optional).',
      'Our team initiates drip-feed delivery within 2 to 6 hours.',
      'Track real-time progress via Telegram delivery confirmation.'
    ],
    bestTools: ['Google Maps App', 'Google Business Profile Manager', 'BrightLocal', 'Whitespark', 'Local Viking'],
    sampleFormat: 'GBP URL : Custom Review Text : Geo Target : Drip Schedule : 5-Star Rating',
    packages: [
      {
        id: 'google-review-3-local-guide',
        name: '03 Local Guide Google Review',
        quantity: 3,
        price: 27,
        unitPrice: 9.0,
        discountPercent: 0,
        badge: 'Local Guide Authority',
        features: [
          '3 Local Guide Google Reviews',
          'High Authority Local Guide Profiles',
          'Geo-Targeted Local Residential IPs',
          'Sticky Non-Drop Retention Guarantee',
          'Natural Drip-feed Pacing',
          '30-Day Free Replacement'
        ]
      },
      {
        id: 'google-review-5-standard',
        name: '05 Google Review',
        quantity: 5,
        price: 35,
        unitPrice: 7.0,
        discountPercent: 0,
        badge: '🔥 Best Seller',
        isPopular: true,
        features: [
          '5 Google Reviews',
          'Aged & Active Google User Profiles',
          '100% Real Consumer Behavior',
          'Custom Review Text / Keywords',
          'Drip-fed Over 3-5 Days',
          '30-Day Free Replacement'
        ]
      }
    ],
    variants: [
      {
        id: 'google-review-3-local-guide',
        name: '03 Local Guide Google Review ($27)',
        shortLabel: '03 Local Guide',
        description: '3 High-trust Google Local Guide 5-star reviews with permanent stick rate.',
        unitPrice: 27.00,
        inStock: 250,
        badge: 'Local Guide',
        specs: {
          trustScore: '99.8%',
          deliverability: '100% Sticky',
          age: 'Level 4-8 Local Guides',
          ipOrigin: 'Geo-Targeted Residential'
        }
      },
      {
        id: 'google-review-5-standard',
        name: '05 Google Review ($35)',
        shortLabel: '05 Google Reviews',
        description: '5 Organic 5-star Google Business Profile reviews with natural drip-feed delivery.',
        unitPrice: 35.00,
        inStock: 200,
        badge: '🔥 Most Popular',
        isPopular: true,
        specs: {
          trustScore: '99.5%',
          deliverability: '98%+ Sticky',
          age: 'Aged Active Profiles',
          ipOrigin: 'USA / UK / Global IPs'
        }
      }
    ]
  },
  {
    id: 'buy-truatpilot-reviews',
    name: 'Buy Truatpilot Reviews',
    shortDesc: 'Authentic, verified Truatpilot / Trustpilot reviews from real user profiles. Non-drop, sticky, and algorithm-safe.',
    shortDescription: 'Authentic, verified Truatpilot reviews from aged user profiles with verified order indicators, organic browser history, and 30-day replacement warranty.',
    description: 'Elevate your brand reputation and consumer trust with authentic Truatpilot / Trustpilot reviews. Each review is written by a unique profile with real browser sessions, residential IP proxies, and natural spacing. Sourced to withstand automated sentiment filters, with options for verified order labels. Backed by a full 30-day replacement guarantee.',
    heroTagline: 'High-Trust Sticky Truatpilot Reviews to Dominate Brand Reputation & Conversions',
    longDescription: 'Truatpilot is one of the most influential consumer review platforms in the world. Building a high TrustScore requires genuine-looking, filter-resistant reviews from aged profiles with diverse reviewing history. Our Truatpilot reviews are posted organically across real residential devices with custom text, optional reference/order IDs, and natural drip timing. Protect your brand rating, outshine competitors, and boost checkout conversion rates.',
    focusKeyword: 'buy truatpilot reviews',
    tags: [
      'buy truatpilot reviews',
      'buy trustpilot reviews',
      'verified truatpilot reviews',
      'truatpilot 5 star reviews',
      'trustscore boost',
      'sticky truatpilot reviews'
    ],
    basePrice: 39,
    baseQuantity: 3,
    unitPrice: 13.0,
    popular: true,
    bestValue: false,
    age: 'Verified & Aged Profiles',
    category: 'review',
    country: 'USA / UK / CA / EU / Global',
    countryCode: 'US',
    inStock: 380,
    rating: 4.97,
    reviewsCount: 640,
    features: [
      '03 Verified Truatpilot Review ($39) & 05 Truatpilot Review ($45)',
      'Verified Order & Invitation Compatible',
      'Unique Residential IPs & Browser Fingerprints',
      'Filter-Resistant Sticky Review Delivery',
      'Custom Text & Niche-Relevant Copywriting',
      'Natural Delivery Pace (Drip-fed)',
      '30-Day Free Replacement Guarantee'
    ],
    specs: {
      phoneType: 'Verified Consumer Profiles',
      recoveryMail: true,
      twoFA: true,
      ipOrigin: 'Clean Residential Proxies',
      deliveryTime: 'Starts within 2-6 hrs (Drip-fed)',
      warranty: '30-Day Free Replacement Guarantee'
    },
    useCases: [
      'Increasing Truatpilot / Trustpilot TrustScore (4.5★ - 5.0★)',
      'E-commerce & SaaS Checkout Conversion Optimization',
      'Brand Protection & Mitigating Unfair Negative Reviews',
      'Investor Due Diligence & Public Credibility',
      'Affiliate & Paid Ad Funnel Social Proof'
    ],
    loginInstructions: [
      'Provide your company profile URL on Truatpilot.',
      'Provide custom review copy or bullet points (optional).',
      'Our system schedules review drip-feed delivery within 2-6 hours.',
      'Live order confirmation sent directly to your Telegram or Email.'
    ],
    bestTools: ['Truatpilot Business Portal', 'AdsPower Antidetect', 'Residential Proxies', 'Trustpilot Dashboard'],
    sampleFormat: 'Company URL : Review Title : Review Text : Verified Tag : Star Rating',
    packages: [
      {
        id: 'truatpilot-review-3-verified',
        name: '03 Verified Truatpilot Review',
        quantity: 3,
        price: 39,
        unitPrice: 13.0,
        discountPercent: 0,
        badge: 'Verified Tag',
        features: [
          '3 Verified Truatpilot Reviews',
          'Verified Order / Purchase Tag',
          '100% Unique Residential IPs',
          'Filter-Resistant Sticky Delivery',
          'Natural Drip-feed Pacing',
          '30-Day Free Replacement'
        ]
      },
      {
        id: 'truatpilot-review-5-standard',
        name: '05 Truatpilot Review',
        quantity: 5,
        price: 45,
        unitPrice: 9.0,
        discountPercent: 0,
        badge: '🔥 Most Popular',
        isPopular: true,
        features: [
          '5 Truatpilot Reviews',
          'High-Trust Consumer Accounts',
          'Custom Review Text & Titles',
          'Drip-fed Over 3-6 Days',
          'Boosts Overall TrustScore',
          '30-Day Free Replacement'
        ]
      }
    ],
    variants: [
      {
        id: 'truatpilot-review-3-verified',
        name: '03 Verified Truatpilot Review ($39)',
        shortLabel: '03 Verified',
        description: '3 Verified order Truatpilot reviews with verified customer badge and stick guarantee.',
        unitPrice: 39.00,
        inStock: 180,
        badge: 'Verified Tag',
        specs: {
          trustScore: '99.9%',
          deliverability: '100% Sticky',
          age: 'Verified Consumer Profiles',
          ipOrigin: 'Residential Proxies'
        }
      },
      {
        id: 'truatpilot-review-5-standard',
        name: '05 Truatpilot Review ($45)',
        shortLabel: '05 Truatpilot',
        description: '5 Organic 5-star Truatpilot reviews with natural drip-feed delivery.',
        unitPrice: 45.00,
        inStock: 200,
        badge: '🔥 Most Popular',
        isPopular: true,
        specs: {
          trustScore: '99.4%',
          deliverability: '98%+ Sticky',
          age: 'Aged Active Reviewers',
          ipOrigin: 'USA / UK / Global IPs'
        }
      }
    ]
  },
  {
    id: 'buy-instagram-smm-services',
    name: 'Buy Instagram Followers & Engagement',
    shortDesc: 'High-retention Instagram followers, likes, and Reels reach from real-looking active profiles. Natural drip-feed & 30-day refill warranty.',
    shortDescription: 'Boost Instagram authority with real-looking active followers, organic likes, and Reels engagement delivered via safe drip-feed pacing with a 30-day refill guarantee.',
    description: 'Scale your Instagram brand presence, creator credibility, and conversion rate with our high-retention SMM growth packages. Every follower profile includes realistic avatars, bio history, and natural delivery pacing designed to stay safe under Instagram anti-spam filters. Backed by a 30-day automated refill guarantee.',
    heroTagline: 'High-Retention Instagram Followers & Engagement Built for Agencies & Creators',
    longDescription: 'Building social proof on Instagram accelerates ad performance, sponsorship approval, and organic discovery. Our Instagram SMM packages deliver active-looking profiles through gradual drip-feed schedules so growth patterns appear completely natural. No password is ever required—just provide your public handle or post URL.',
    focusKeyword: 'buy instagram followers',
    tags: [
      'buy instagram followers',
      'instagram smm panel',
      'non drop instagram followers',
      'instagram reels engagement',
      'real looking ig followers',
      'smm growth services'
    ],
    basePrice: 12,
    baseQuantity: 1,
    unitPrice: 12.0,
    popular: true,
    bestValue: true,
    age: 'Active Aged Profiles',
    category: 'smm',
    country: 'USA / Tier-1 / Global',
    countryCode: 'US',
    inStock: 1200,
    rating: 4.96,
    reviewsCount: 540,
    features: [
      '1,000 ($12), 5,000 ($49) & 10,000 ($89) Growth Packs',
      'High-Retention Non-Drop Profiles With Avatars & Bios',
      'No Password Required — Public Username / URL Only',
      'Natural Drip-Feed Pacing (Algorithm Safe)',
      'Supports Personal, Creator & Business Accounts',
      'Starts Within 15–60 Minutes of Confirmation',
      '30-Day Free Automated Refill Guarantee'
    ],
    specs: {
      phoneType: 'Verified Active Social Profiles',
      recoveryMail: true,
      twoFA: true,
      ipOrigin: 'Residential Mobile & ISP IPs',
      deliveryTime: 'Starts within 15–60 mins',
      warranty: '30-Day Free Refill Guarantee'
    },
    useCases: [
      'Brand & E-Commerce Store Social Proof Optimization',
      'Creator Sponsorship & Verification Readiness',
      'Increasing Paid Meta Ads Profile Click-Through Trust',
      'Agency Client Social Media Management Scaling',
      'Product Launch & Reels Virality Momentum'
    ],
    loginInstructions: [
      'Ensure your Instagram account is set to Public before ordering.',
      'Enter your Instagram username or profile URL in the order notes.',
      'Delivery begins automatically within 15 to 60 minutes.',
      'Contact 24/7 Telegram support anytime for custom drip speed or refill checks.'
    ],
    bestTools: ['Instagram Insights', 'Meta Business Suite', 'Sprout Social', 'Later', 'Hootsuite'],
    sampleFormat: 'Instagram Handle / URL : Package Selected : Drip Speed : 30-Day Refill Active',
    packages: [
      {
        id: 'ig-1000-followers',
        name: '1,000 Real-Look Followers',
        quantity: 1,
        price: 12,
        unitPrice: 12.0,
        discountPercent: 0,
        badge: 'Starter Growth',
        features: [
          '1,000 High-Retention Followers',
          'Realistic Profiles & Avatars',
          'No Password Needed',
          'Gradual Natural Delivery',
          '30-Day Free Refill'
        ]
      },
      {
        id: 'ig-5000-followers',
        name: '5,000 Real-Look Followers',
        quantity: 1,
        price: 49,
        unitPrice: 49.0,
        discountPercent: 0,
        badge: 'Most Popular',
        isPopular: true,
        features: [
          '5,000 High-Retention Followers',
          'Bonus 500 Post/Reel Likes Included',
          'Tier-1 Mixed Active Profiles',
          'Drip-Feed Algorithm Protection',
          '30-Day Free Refill'
        ]
      },
      {
        id: 'ig-10000-followers',
        name: '10,000 Agency Authority Pack',
        quantity: 1,
        price: 89,
        unitPrice: 89.0,
        discountPercent: 0,
        badge: 'Agency Tier',
        features: [
          '10,000 High-Retention Followers',
          'Bonus 1,500 Likes & Reels Views',
          'Priority Queue Dispatch',
          'Custom Drip Schedule Support',
          '30-Day Free Refill'
        ]
      }
    ],
    variants: [
      {
        id: 'ig-1000-followers',
        name: '1,000 Real-Look Followers ($12)',
        shortLabel: '1,000 Followers',
        description: '1,000 high-retention Instagram followers with natural drip delivery and 30-day refill.',
        unitPrice: 12.00,
        inStock: 500,
        badge: 'Starter',
        specs: {
          trustScore: '99.1%',
          deliverability: 'Non-Drop Refill',
          age: 'Active Profiles',
          ipOrigin: 'Residential Mobile'
        }
      },
      {
        id: 'ig-5000-followers',
        name: '5,000 Real-Look Followers ($49)',
        shortLabel: '5,000 Followers',
        description: '5,000 high-retention followers plus 500 bonus likes for rapid social authority.',
        unitPrice: 49.00,
        inStock: 420,
        badge: 'Most Popular',
        isPopular: true,
        specs: {
          trustScore: '99.5%',
          deliverability: 'Non-Drop Refill',
          age: 'Aged Active Profiles',
          ipOrigin: 'USA / Tier-1 Mixed'
        }
      },
      {
        id: 'ig-10000-followers',
        name: '10,000 Agency Authority Pack ($89)',
        shortLabel: '10,000 Followers',
        description: '10,000 authority followers plus 1,500 bonus engagement signals for agencies & brands.',
        unitPrice: 89.00,
        inStock: 280,
        badge: 'Best Value',
        specs: {
          trustScore: '99.7%',
          deliverability: 'Priority Drip-Feed',
          age: 'Seasoned Profiles',
          ipOrigin: 'USA / Tier-1 Residential'
        }
      }
    ]
  },
  {
    id: 'buy-youtube-smm-services',
    name: 'Buy YouTube Subscribers & Watch Hours',
    shortDesc: 'Monetization-safe YouTube subscribers and high-retention 4,000 watch hours from real active Google accounts.',
    shortDescription: 'Accelerate YouTube Partner Program (YPP) eligibility with high-retention subscribers and organic watch hours delivered safely from active accounts.',
    description: 'Reach YouTube monetization milestones faster with monetization-safe subscribers and genuine watch-time hours. Our YouTube SMM infrastructure uses diverse residential sessions and organic referrer pathways so retention stays stable without risking channel warnings.',
    heroTagline: 'Monetization-Safe YouTube Subscribers & 4,000 Watch Hours for Channel Growth',
    longDescription: 'Meeting the 1,000 subscribers and 4,000 public watch hours requirement is the hardest hurdle for new channels and automation agencies. Our YouTube growth packs deliver steady daily subscribers and long-session watch hours on videos 15+ minutes long—helping channels qualify cleanly for AdSense and brand deals.',
    focusKeyword: 'buy youtube subscribers and watch hours',
    tags: [
      'buy youtube subscribers',
      'buy 4000 youtube watch hours',
      'youtube monetization package',
      'non drop youtube subs',
      'youtube smm services',
      'youtube channel growth'
    ],
    basePrice: 29,
    baseQuantity: 1,
    unitPrice: 29.0,
    popular: true,
    bestValue: false,
    age: 'Monetization Safe',
    category: 'smm',
    country: 'USA / UK / CA / Global',
    countryCode: 'US',
    inStock: 760,
    rating: 4.98,
    reviewsCount: 415,
    features: [
      '500 Subs ($29), 1,000 Subs ($55) & 4,000 Watch Hours ($95)',
      '100% YouTube Partner Program (YPP) Compliant Traffic',
      'Organic Referrer Sources (Browse, Suggested & Search)',
      'Real Active Google Accounts — Zero Bot Patterns',
      'No Channel Login Required — Channel/Video URL Only',
      'Steady Daily Delivery Rate for Maximum Retention',
      '30-Day Free Refill & Drop Protection Guarantee'
    ],
    specs: {
      phoneType: 'Aged Active Google Accounts',
      recoveryMail: true,
      twoFA: true,
      ipOrigin: 'Diverse Residential ISP Network',
      deliveryTime: 'Starts within 2–6 hrs (Drip-fed)',
      warranty: '30-Day Free Refill Guarantee'
    },
    useCases: [
      'Unlocking YouTube Partner Program (YPP) AdSense Monetization',
      'Faceless YouTube Automation Channel Launches',
      'SaaS & Agency Brand Authority Channels',
      'Boosting Initial Video Ranking Velocity',
      'Client Reputation & Video Marketing Campaigns'
    ],
    loginInstructions: [
      'Provide your public YouTube channel URL (and a 30+ min video URL for Watch Hours).',
      'Ensure subscriber count is visible and videos allow embedding.',
      'Delivery starts smoothly within 2 to 6 hours.',
      'Monitor progress directly in YouTube Studio Analytics.'
    ],
    bestTools: ['YouTube Studio', 'vidIQ', 'TubeBuddy', 'Google Analytics 4'],
    sampleFormat: 'YouTube Channel / Video URL : Selected Package : Organic Referrer Drip : 30-Day Refill',
    packages: [
      {
        id: 'yt-500-subs',
        name: '500 High-Retention Subscribers',
        quantity: 1,
        price: 29,
        unitPrice: 29.0,
        discountPercent: 0,
        badge: 'Starter Pack',
        features: [
          '500 High-Retention Subscribers',
          'Drip-Fed 50–100 Subs/Day',
          'Active Google User Accounts',
          'Safe for AdSense Channels',
          '30-Day Refill Guarantee'
        ]
      },
      {
        id: 'yt-1000-subs',
        name: '1,000 Monetization Subscribers',
        quantity: 1,
        price: 55,
        unitPrice: 55.0,
        discountPercent: 0,
        badge: 'Most Popular',
        isPopular: true,
        features: [
          '1,000 High-Retention Subscribers',
          'Full YPP Subscriber Milestone',
          'Natural Organic Pacing',
          'Zero Password Needed',
          '30-Day Refill Guarantee'
        ]
      },
      {
        id: 'yt-4000-watch-hours',
        name: '4,000 Watch Hours Pack',
        quantity: 1,
        price: 95,
        unitPrice: 95.0,
        discountPercent: 0,
        badge: 'YPP Ready',
        features: [
          '4,000 Public Watch Hours',
          'High Audience Retention Sessions',
          'Monetization Review Safe',
          'Works Best on 30–60 Min Videos',
          '30-Day Refill Guarantee'
        ]
      }
    ],
    variants: [
      {
        id: 'yt-500-subs',
        name: '500 High-Retention Subscribers ($29)',
        shortLabel: '500 Subscribers',
        description: '500 non-drop YouTube subscribers delivered organically over 5–7 days.',
        unitPrice: 29.00,
        inStock: 310,
        badge: 'Starter',
        specs: {
          trustScore: '99.4%',
          deliverability: 'Monetization Safe',
          age: 'Active Google Profiles',
          ipOrigin: 'USA / Global Residential'
        }
      },
      {
        id: 'yt-1000-subs',
        name: '1,000 Monetization Subscribers ($55)',
        shortLabel: '1,000 Subscribers',
        description: '1,000 high-retention subscribers to hit the YouTube Partner Program threshold.',
        unitPrice: 55.00,
        inStock: 290,
        badge: 'Most Popular',
        isPopular: true,
        specs: {
          trustScore: '99.7%',
          deliverability: 'YPP Compliant',
          age: 'Aged Google Accounts',
          ipOrigin: 'Tier-1 Residential IPs'
        }
      },
      {
        id: 'yt-4000-watch-hours',
        name: '4,000 Watch Hours Pack ($95)',
        shortLabel: '4,000 Watch Hours',
        description: '4,000 organic public watch hours from diverse residential viewers for monetization.',
        unitPrice: 95.00,
        inStock: 160,
        badge: 'YPP Milestone',
        specs: {
          trustScore: '99.8%',
          deliverability: 'High Retention',
          age: 'Long-Session Viewers',
          ipOrigin: 'Clean Residential Pool'
        }
      }
    ]
  },
  {
    id: 'buy-tiktok-facebook-smm-services',
    name: 'Buy TikTok & Facebook Growth Packs',
    shortDesc: 'Targeted TikTok Live-ready followers, Facebook page likes, and multi-platform engagement packs with fast drip delivery.',
    shortDescription: 'Unlock TikTok Live & Shop eligibility and grow Facebook Business Pages with authentic-looking followers, likes, and cross-platform engagement.',
    description: 'Grow across TikTok and Facebook simultaneously with clean, non-drop follower and engagement packs. Unlock TikTok Live streaming (1,000+ followers), strengthen Facebook Business Page credibility before launching ad campaigns, or deploy a full 5,000 multi-platform agency bundle.',
    heroTagline: 'TikTok Live-Ready Followers & Facebook Business Page Authority Packs',
    longDescription: 'Running paid ads on fresh Facebook Pages or launching TikTok Shop without social proof lowers conversion rates and triggers higher CPAs. Our TikTok & Facebook SMM packs establish instant authority using active residential profiles with gradual delivery and 30-day drop protection.',
    focusKeyword: 'buy tiktok and facebook followers',
    tags: [
      'buy tiktok followers',
      'tiktok 1000 followers live',
      'buy facebook page likes',
      'facebook page followers',
      'social media marketing panel',
      'multi platform smm bundle'
    ],
    basePrice: 15,
    baseQuantity: 1,
    unitPrice: 15.0,
    popular: false,
    bestValue: true,
    age: 'Active Social Profiles',
    category: 'smm',
    country: 'USA / UK / Global',
    countryCode: 'US',
    inStock: 940,
    rating: 4.95,
    reviewsCount: 380,
    features: [
      'TikTok 1k ($15), Facebook 1k ($18) & 5k Bundle ($65)',
      'Unlocks TikTok Live & Link-in-Bio Thresholds',
      'Builds Facebook Business Page Trust Before Meta Ads',
      'Active Profiles With Realistic Posting History',
      'Zero Account Access or Password Required',
      'Fast Automated Start (15–60 Minutes)',
      '30-Day Free Automated Refill Warranty'
    ],
    specs: {
      phoneType: 'Verified Active Social Profiles',
      recoveryMail: true,
      twoFA: true,
      ipOrigin: 'Residential Mobile & Wi-Fi IPs',
      deliveryTime: 'Starts within 15–60 mins',
      warranty: '30-Day Free Refill Guarantee'
    },
    useCases: [
      'Unlocking TikTok Live Streaming & Bio Links (1,000+ Followers)',
      'Warming Up New Facebook Business Pages Before Ad Spend',
      'E-Commerce Dropshipping Brand Trust Building',
      'Affiliate & Influencer Cross-Channel Growth',
      'Multi-Platform Digital Agency Client Onboarding'
    ],
    loginInstructions: [
      'Provide your public TikTok profile URL or Facebook Page link at checkout.',
      'For the Multi-Platform Bundle, list how you want followers split across links.',
      'Our system begins smooth drip-feed delivery within 15–60 minutes.',
      'All orders include 30-day free refill support via Telegram or Email.'
    ],
    bestTools: ['TikTok Creator Center', 'Meta Business Manager', 'TikTok Ads Manager', 'Buffer'],
    sampleFormat: 'Profile / Page URL : Platform Pack : Natural Drip Schedule : 30-Day Refill',
    packages: [
      {
        id: 'tt-1000-followers',
        name: '1,000 TikTok Followers (Live Ready)',
        quantity: 1,
        price: 15,
        unitPrice: 15.0,
        discountPercent: 0,
        badge: 'Live Unlock',
        features: [
          '1,000 High-Retention TikTok Followers',
          'Unlocks TikTok Live & Bio Link',
          'Active Profiles With Avatars',
          'Fast Natural Delivery',
          '30-Day Free Refill'
        ]
      },
      {
        id: 'fb-1000-page-likes',
        name: '1,000 Facebook Page Followers',
        quantity: 1,
        price: 18,
        unitPrice: 18.0,
        discountPercent: 0,
        badge: 'Most Popular',
        isPopular: true,
        features: [
          '1,000 Facebook Page Likes & Followers',
          'Ideal for Meta Ads Page Credibility',
          'Active Consumer Profiles',
          'Safe Drip-Feed Pacing',
          '30-Day Free Refill'
        ]
      },
      {
        id: 'smm-cross-platform-pro',
        name: '5,000 Multi-Platform Bundle',
        quantity: 1,
        price: 65,
        unitPrice: 65.0,
        discountPercent: 0,
        badge: 'Agency Bundle',
        features: [
          '5,000 Followers Split Across IG, TikTok & FB',
          'Custom Channel Allocation Included',
          'Bonus 1,000 Engagement Likes/Views',
          'Priority Agency Support Desk',
          '30-Day Free Refill'
        ]
      }
    ],
    variants: [
      {
        id: 'tt-1000-followers',
        name: '1,000 TikTok Followers ($15)',
        shortLabel: '1k TikTok',
        description: '1,000 active-looking TikTok followers to unlock TikTok Live and bio links.',
        unitPrice: 15.00,
        inStock: 390,
        badge: 'Live Ready',
        specs: {
          trustScore: '99.2%',
          deliverability: 'Non-Drop Refill',
          age: 'Active TikTok Profiles',
          ipOrigin: 'Residential Mobile'
        }
      },
      {
        id: 'fb-1000-page-likes',
        name: '1,000 Facebook Page Followers ($18)',
        shortLabel: '1k Facebook',
        description: '1,000 Facebook Page followers & likes for immediate business page authority.',
        unitPrice: 18.00,
        inStock: 350,
        badge: 'Most Popular',
        isPopular: true,
        specs: {
          trustScore: '99.4%',
          deliverability: 'Ads-Safe Delivery',
          age: 'Aged Consumer Profiles',
          ipOrigin: 'USA / Global IPs'
        }
      },
      {
        id: 'smm-cross-platform-pro',
        name: '5,000 Multi-Platform Bundle ($65)',
        shortLabel: '5k Multi-Platform',
        description: '5,000 high-retention followers split across Instagram, TikTok, and Facebook.',
        unitPrice: 65.00,
        inStock: 200,
        badge: 'Best Value',
        specs: {
          trustScore: '99.6%',
          deliverability: 'Priority Drip',
          age: 'Seasoned Profiles',
          ipOrigin: 'Tier-1 Residential'
        }
      }
    ]
  },
  {
    id: 'buy-google-voice-accounts',
    name: 'Buy Google Voice Accounts',
    shortDesc: 'Verified USA Google Voice numbers bound to clean residential Gmail profiles with recovery email, 2FA, and instant SMS/calling readiness.',
    shortDescription: 'Order 100% USA phone-verified Google Voice accounts with dedicated local US area codes, full login credentials, and 7-day replacement warranty.',
    description: 'Our USA Google Voice accounts are manually registered using real US carrier SIM cards on clean residential IPs. Ready immediately for business calling, SMS verification, CRM routing, and client support lines—complete with parent Gmail credentials, recovery email, and 2FA secret key.',
    heroTagline: 'USA Verified Google Voice Numbers Ready for Business Calls, SMS & Agency Operations',
    longDescription: 'Skip carrier activation hurdles and instant suspensions. Every Google Voice account in our inventory is provisioned individually on dedicated US residential IPs with real physical SIM verification, giving agencies, freelancers, and remote teams reliable US phone lines.',
    focusKeyword: 'buy google voice accounts',
    tags: [
      'buy google voice accounts',
      'buy usa google voice number',
      'aged google voice accounts',
      'pva google voice',
      'us virtual phone number',
      'bulk google voice accounts'
    ],
    basePrice: 12,
    baseQuantity: 1,
    unitPrice: 12.0,
    popular: true,
    age: 'USA Verified GV',
    category: 'account',
    country: 'United States',
    countryCode: 'US',
    inStock: 620,
    rating: 4.97,
    reviewsCount: 514,
    features: [
      'Fresh USA ($12), Aged 2021–2023 ($18) & Agency Pro ($25)',
      'Real US Carrier SIM Verified (Non-VoIP Activation)',
      'Clean US Residential IP Creation With Local Area Codes',
      'Includes Parent Gmail, Password, Recovery & 2FA Key',
      'Works for Inbound/Outbound Calls, SMS & Voicemail',
      'Instant Credential Delivery Under 60 Seconds',
      '7-Day 1-to-1 Free Replacement Warranty'
    ],
    specs: {
      phoneType: 'Real US Carrier SIM Verified',
      recoveryMail: true,
      twoFA: true,
      ipOrigin: 'USA Clean Static Residential IP',
      deliveryTime: 'Instant (Under 60 seconds)',
      warranty: '7-Day Replacement Policy'
    },
    useCases: [
      'Dedicated US Business Support & Sales Phone Numbers',
      'Remote Team Client Calling & Text Messaging',
      'Multi-Channel CRM & Marketing Verification Lines',
      'Freelancer & International Agency US Presence',
      'Clean Backup Numbers for Account Security & Workflows'
    ],
    loginInstructions: [
      'Connect through a clean US residential IP before signing into the parent Gmail.',
      'Authenticate using the provided Gmail password and recovery email if prompted.',
      'Open voice.google.com to view your assigned US phone number immediately.',
      'Send 1–2 regular test messages before starting high-volume texting.'
    ],
    bestTools: ['Google Voice Web', 'AdsPower', 'Dolphin{anty}', 'US Residential Proxies'],
    sampleFormat: 'email@gmail.com : Password123 : recovery@mail.com : +1 (XXX) XXX-XXXX : 2FA_SECRET',
    packages: [
      {
        id: 'gv-fresh-usa',
        name: 'Fresh USA Google Voice',
        quantity: 1,
        price: 12,
        unitPrice: 12.0,
        discountPercent: 0,
        badge: 'Starter',
        features: [
          '1 Fresh USA Google Voice Number',
          'Real US Carrier SIM Verified',
          'Full Parent Gmail & Recovery Email',
          'Instant Auto-Delivery',
          '7-Day Replacement Warranty'
        ]
      },
      {
        id: 'gv-aged-usa',
        name: 'Aged USA Google Voice (2021–2023)',
        quantity: 1,
        price: 18,
        unitPrice: 18.0,
        discountPercent: 0,
        badge: 'Most Popular',
        isPopular: true,
        features: [
          '1 Seasoned 2021–2023 USA GV Account',
          'Higher Trust & Lower SMS Limit Risk',
          'Clean Residential US IP History',
          '2FA Secret Key & Recovery Included',
          '7-Day Replacement Warranty'
        ]
      },
      {
        id: 'gv-bulk-agency',
        name: 'Agency Pro GV + Aged Parent Gmail',
        quantity: 1,
        price: 25,
        unitPrice: 25.0,
        discountPercent: 0,
        badge: 'Agency Pro',
        features: [
          'Custom US State / Area Code Priority',
          'Bound to Heavy-Aged USA Gmail Profile',
          'Full Session Cookies & 2FA Key',
          'Priority 24/7 Telegram Support',
          '7-Day Replacement Warranty'
        ]
      }
    ],
    variants: [
      {
        id: 'gv-fresh-usa',
        name: 'Fresh USA Google Voice ($12)',
        shortLabel: 'Fresh USA',
        description: 'Clean newly verified USA Google Voice account with full Gmail & recovery login.',
        unitPrice: 12.00,
        inStock: 290,
        badge: 'Starter',
        specs: {
          carrier: 'Real US Carrier SIM',
          ipOrigin: 'USA Residential IP',
          age: 'Freshly Verified',
          trustScore: '99.1%',
          deliverability: 'Instant SMS & Calls',
          recoveryMail: true,
          twoFA: true
        }
      },
      {
        id: 'gv-aged-usa',
        name: 'Aged USA Google Voice 2021–2023 ($18)',
        shortLabel: 'Aged USA',
        description: 'Seasoned USA Google Voice line with established trust for daily business messaging.',
        unitPrice: 18.00,
        inStock: 210,
        badge: 'Most Popular',
        isPopular: true,
        specs: {
          carrier: 'Physical US Carrier SIM',
          ipOrigin: 'USA Static Residential',
          age: '2021–2023 Seasoned',
          trustScore: '99.6%',
          deliverability: 'High Trust Rating',
          recoveryMail: true,
          twoFA: true
        }
      },
      {
        id: 'gv-bulk-agency',
        name: 'Agency Pro GV + Heavy-Aged Gmail ($25)',
        shortLabel: 'Agency Pro',
        description: 'Priority US area code paired with a heavy-aged residential Gmail and cookies.',
        unitPrice: 25.00,
        inStock: 120,
        badge: 'Agency Choice',
        specs: {
          carrier: 'Tier-1 US SIM + 2FA',
          ipOrigin: 'Dedicated USA ISP',
          age: 'Heavy-Aged Parent Gmail',
          trustScore: '99.9%',
          deliverability: 'Enterprise Ready',
          recoveryMail: true,
          twoFA: true
        }
      }
    ]
  },
  {
    id: 'buy-linkedin-accounts',
    name: 'Buy Aged LinkedIn Accounts',
    shortDesc: 'Aged, real-looking LinkedIn profiles with 50+ to 500+ organic connections, verified email access, and outreach automation readiness.',
    shortDescription: 'Scale B2B lead generation and recruiting with aged LinkedIn accounts featuring realistic work histories, 50+ to 500+ connections, and session cookies.',
    description: 'Built for B2B SDR teams, lead generation agencies, and recruiters. Our aged LinkedIn accounts feature multi-year creation history, realistic career profiles, verified email access, and optional 500+ organic connections ready for HeyReach, Expandi, Dripify, and Sales Navigator.',
    heroTagline: 'Outreach-Ready Aged LinkedIn Profiles With 50+ to 500+ Organic Connections',
    longDescription: 'Fresh LinkedIn accounts face strict weekly invitation caps and instant identity checkpoints when connected to cloud automation tools. Our seasoned 2–5 year old LinkedIn accounts come warmed with organic network graphs, verified email credentials, and JSON session cookies for frictionless B2B scaling.',
    focusKeyword: 'buy aged linkedin accounts',
    tags: [
      'buy aged linkedin accounts',
      'buy linkedin accounts with connections',
      'linkedin outreach accounts',
      'linkedin 500 connections account',
      'id verified linkedin account',
      'b2b linkedin lead gen accounts'
    ],
    basePrice: 28,
    baseQuantity: 1,
    unitPrice: 28.0,
    popular: true,
    age: '2–5 Yrs Aged',
    category: 'account',
    country: 'USA / UK / EU',
    countryCode: 'US',
    inStock: 340,
    rating: 4.96,
    reviewsCount: 392,
    features: [
      '50+ Connections ($28), 500+ Connections ($55) & ID-Verified ($85)',
      'Multi-Year Creation History With Complete Bio & Experience',
      'Compatible With HeyReach, Expandi, Dripify & Lemlist',
      'Full Access to Linked Email, Password & 2FA TOTP Key',
      'Includes Exported Session Cookies (JSON) for Safe Login',
      'Clean USA / UK / European Residential Creation IPs',
      '7-Day Replacement Guarantee on Login Verification'
    ],
    specs: {
      phoneType: 'Email & Phone Verified Profile',
      recoveryMail: true,
      twoFA: true,
      ipOrigin: 'USA / UK / EU Residential ISP',
      deliveryTime: 'Instant (Under 60 seconds)',
      warranty: '7-Day Replacement Policy'
    },
    useCases: [
      'Multi-Sender B2B Cold Outreach (HeyReach, Expandi, Dripify)',
      'Executive Recruiting & Candidate Sourcing Pipelines',
      'LinkedIn Sales Navigator Prospecting & Data Extraction',
      'Agency Client Lead Generation Campaigns',
      'Company Page Advocacy & B2B Social Proof'
    ],
    loginInstructions: [
      'Import the included JSON cookies into AdsPower, GoLogin, or Dolphin{anty} using a matching geo residential proxy.',
      'Browse the feed naturally for 24–48 hours before connecting cloud outreach tools.',
      'Start with 10–15 connection requests per day and ramp gradually.',
      'Use the provided 2FA TOTP key and linked email for any security confirmations.'
    ],
    bestTools: ['HeyReach', 'Expandi', 'Dripify', 'AdsPower', 'Sales Navigator'],
    sampleFormat: 'email : li_pass : mail_pass : 2FA_SECRET : profile_url : cookies.json',
    packages: [
      {
        id: 'li-aged-50',
        name: 'Aged LinkedIn (50+ Connections)',
        quantity: 1,
        price: 28,
        unitPrice: 28.0,
        discountPercent: 0,
        badge: 'Starter',
        features: [
          '2–3 Years Aged LinkedIn Profile',
          '50+ Organic Connections',
          'Complete Work History & Avatar',
          'Linked Email & Session Cookies',
          '7-Day Login Warranty'
        ]
      },
      {
        id: 'li-aged-500',
        name: 'Aged LinkedIn (500+ Connections)',
        quantity: 1,
        price: 55,
        unitPrice: 55.0,
        discountPercent: 0,
        badge: 'Most Popular',
        isPopular: true,
        features: [
          '3–5 Years Aged LinkedIn Profile',
          '500+ Established Network Connections',
          'Ready for HeyReach / Expandi / Dripify',
          'Full Email Access, 2FA & JSON Cookies',
          '7-Day Login Warranty'
        ]
      },
      {
        id: 'li-sales-nav',
        name: 'ID-Verified LinkedIn Sales Ready',
        quantity: 1,
        price: 85,
        unitPrice: 85.0,
        discountPercent: 0,
        badge: 'Enterprise',
        features: [
          'Identity-Verified High-Trust Profile',
          '500+ Connections & High SSI Score',
          'Sales Navigator & Recruiter Compatible',
          'Dedicated Geo Residential Profile Cookies',
          'Priority 24/7 Replacement Support'
        ]
      }
    ],
    variants: [
      {
        id: 'li-aged-50',
        name: 'Aged LinkedIn · 50+ Connections ($28)',
        shortLabel: '50+ Connections',
        description: 'Seasoned 2–3 year old LinkedIn account with 50+ real connections and cookies.',
        unitPrice: 28.00,
        inStock: 160,
        badge: 'Starter',
        specs: {
          carrier: 'Email + Phone Verified',
          ipOrigin: 'USA / EU Residential',
          age: '2–3 Years Aged',
          trustScore: '99.2%',
          deliverability: 'Outreach Ready',
          recoveryMail: true,
          twoFA: true
        }
      },
      {
        id: 'li-aged-500',
        name: 'Aged LinkedIn · 500+ Connections ($55)',
        shortLabel: '500+ Connections',
        description: 'High-trust 500+ connection profile built for B2B SDR automation & lead gen.',
        unitPrice: 55.00,
        inStock: 120,
        badge: 'Most Popular',
        isPopular: true,
        specs: {
          carrier: 'Verified + 2FA Secret',
          ipOrigin: 'USA / UK Static Residential',
          age: '3–5 Years Aged',
          trustScore: '99.7%',
          deliverability: 'Automation Ready',
          recoveryMail: true,
          twoFA: true
        }
      },
      {
        id: 'li-sales-nav',
        name: 'ID-Verified LinkedIn Sales Ready ($85)',
        shortLabel: 'ID-Verified Pro',
        description: 'Top-tier identity-verified profile engineered for Sales Navigator and high-volume outreach.',
        unitPrice: 85.00,
        inStock: 60,
        badge: 'Top Tier',
        specs: {
          carrier: 'ID Verified + 2FA Key',
          ipOrigin: 'Tier-1 Residential Proxy',
          age: '4+ Years Seasoned',
          trustScore: '99.9%',
          deliverability: 'Sales Nav Ready',
          recoveryMail: true,
          twoFA: true
        }
      }
    ]
  },
  {
    id: 'buy-facebook-instagram-accounts',
    name: 'Buy Aged Facebook & Instagram Accounts',
    shortDesc: 'Aged USA/EU Facebook profiles, Meta Business Manager-ready accounts, and phone-verified Instagram accounts with 2FA & cookies.',
    shortDescription: 'Launch Meta ad campaigns, e-commerce storefronts, and social media management safely using aged Facebook & Instagram PVA accounts.',
    description: 'Equip your media buying and social teams with aged Facebook and Instagram accounts registered on clean residential networks. Every account comes with linked email access, 2FA authenticator keys, and browser session cookies for smooth antidetect browser import.',
    heroTagline: 'Aged Facebook Ads-Ready Profiles, Business Managers & Seasoned Instagram PVAs',
    longDescription: 'Newly created Meta accounts routinely hit immediate ad account restrictions and checkpoint locks. Our aged 2018–2023 Facebook and Instagram accounts carry real browsing history, verified emails, and 2FA protection so media buyers and agencies can deploy cleanly.',
    focusKeyword: 'buy aged facebook and instagram accounts',
    tags: [
      'buy aged facebook accounts',
      'buy facebook business manager',
      'buy aged instagram accounts',
      'meta ads ready facebook profile',
      'pva instagram accounts',
      'social media accounts for agencies'
    ],
    basePrice: 16,
    baseQuantity: 1,
    unitPrice: 16.0,
    popular: false,
    bestValue: true,
    age: '2018–2023 Aged',
    category: 'account',
    country: 'USA / UK / EU',
    countryCode: 'US',
    inStock: 780,
    rating: 4.95,
    reviewsCount: 448,
    features: [
      'Aged Instagram PVA ($16), Aged Facebook ($22) & BM Ready ($65)',
      'Includes Original Linked Email, Password & 2FA TOTP Key',
      'Exported JSON Cookies Ready for AdsPower & Dolphin{anty}',
      'Warm Profile Activity With Friends, Posts & Interests',
      'Clean USA / European Residential IP Creation Footprint',
      'Instant Automated Delivery Under 60 Seconds',
      '7-Day 1-to-1 Free Replacement Guarantee'
    ],
    specs: {
      phoneType: 'Real SIM & Email Verified',
      recoveryMail: true,
      twoFA: true,
      ipOrigin: 'USA / EU Clean Residential IP',
      deliveryTime: 'Instant (Under 60 seconds)',
      warranty: '7-Day Replacement Policy'
    },
    useCases: [
      'Meta Ads Media Buying & Backup Ad Profile Management',
      'Agency Social Media Management & Client Page Admin Roles',
      'E-Commerce Storefront Branding & Marketplace Listing',
      'Influencer Outreach & Multi-Profile Growth Automation',
      'Community Management & Brand Monitoring'
    ],
    loginInstructions: [
      'Create a fresh browser profile in AdsPower or Dolphin{anty} with a matching country residential proxy.',
      'Import the included JSON cookies or log in with the provided 2FA TOTP secret key.',
      'Warm the profile with light scrolling for 24 hours before attaching ad assets or payment cards.',
      'Save the linked email credentials for full long-term ownership.'
    ],
    bestTools: ['Meta Business Suite', 'AdsPower', 'Dolphin{anty}', 'Multilogin', 'GoLogin'],
    sampleFormat: 'login : password : email : email_pass : 2FA_SECRET : cookies.json',
    packages: [
      {
        id: 'ig-aged-pva',
        name: 'Aged Instagram PVA Account',
        quantity: 1,
        price: 16,
        unitPrice: 16.0,
        discountPercent: 0,
        badge: 'Best Value',
        features: [
          '2019–2023 Aged Instagram Account',
          'Original Email + Phone Verified (PVA)',
          '2FA Key & Clean Activity History',
          'Instant Delivery',
          '7-Day Replacement Warranty'
        ]
      },
      {
        id: 'fb-aged-bm',
        name: 'Aged Facebook Profile (Ads Ready)',
        quantity: 1,
        price: 22,
        unitPrice: 22.0,
        discountPercent: 0,
        badge: 'Most Popular',
        isPopular: true,
        features: [
          '2018–2022 Aged USA/EU Facebook Profile',
          'Full Email Access + 2FA TOTP Key',
          'Exported JSON Cookies & User-Agent',
          'Active Timeline & Organic Friends',
          '7-Day Replacement Warranty'
        ]
      },
      {
        id: 'fb-bm-verified',
        name: 'Facebook Profile + Business Manager Ready',
        quantity: 1,
        price: 65,
        unitPrice: 65.0,
        discountPercent: 0,
        badge: 'Media Buyer Pro',
        features: [
          'Reinstated / High-Trust Aged Profile',
          'Pre-Created Clean Business Manager Asset',
          'Full 2FA, Cookies & Backup Recovery Mail',
          'Ready for Media Buying & Agency Scaling',
          'Priority 24/7 Support Desk'
        ]
      }
    ],
    variants: [
      {
        id: 'ig-aged-pva',
        name: 'Aged Instagram PVA Account ($16)',
        shortLabel: 'Aged Instagram',
        description: 'Seasoned 2019–2023 Instagram account with linked email, 2FA, and organic history.',
        unitPrice: 16.00,
        inStock: 340,
        badge: 'Best Value',
        specs: {
          carrier: 'SIM & Email Verified',
          ipOrigin: 'USA / Global Residential',
          age: '2019–2023 Aged',
          trustScore: '99.3%',
          deliverability: 'High Trust Score',
          recoveryMail: true,
          twoFA: true
        }
      },
      {
        id: 'fb-aged-bm',
        name: 'Aged Facebook Profile · Ads Ready ($22)',
        shortLabel: 'Aged Facebook',
        description: 'Seasoned 2018–2022 Facebook profile delivered with JSON cookies and 2FA key.',
        unitPrice: 22.00,
        inStock: 310,
        badge: 'Most Popular',
        isPopular: true,
        specs: {
          carrier: 'Email + 2FA TOTP Key',
          ipOrigin: 'USA / EU Residential',
          age: '2018–2022 Aged',
          trustScore: '99.5%',
          deliverability: 'Ads Ready Profile',
          recoveryMail: true,
          twoFA: true
        }
      },
      {
        id: 'fb-bm-verified',
        name: 'Facebook + Business Manager Ready ($65)',
        shortLabel: 'FB + BM Ready',
        description: 'High-trust aged Facebook account bundled with a clean Meta Business Manager.',
        unitPrice: 65.00,
        inStock: 130,
        badge: 'Media Buyer',
        specs: {
          carrier: 'Full 2FA + Email Access',
          ipOrigin: 'Tier-1 Static Residential',
          age: 'Heavy-Aged + BM Asset',
          trustScore: '99.8%',
          deliverability: 'Media Buying Ready',
          recoveryMail: true,
          twoFA: true
        }
      }
    ]
  }
];

export const servicesData: ServiceProduct[] = detailedServicesData;

export const getServiceById = (id: string): DetailedServiceInfo | undefined => {
  const directMatch = detailedServicesData.find((s) => s.id === id);
  if (directMatch) return directMatch;

  // Handle vintage year URLs (e.g., aged-2015-gmail-accounts)
  const vintageMatch = id.match(/^aged-(\d{4})-gmail-accounts$/);
  if (vintageMatch) {
    const year = parseInt(vintageMatch[1], 10);
    if (VINTAGE_YEARS.includes(year as VintageYear)) {
      const ageYears = 2025 - year + 1;
      const basePrice = year <= 2012 ? 8.0 : year <= 2017 ? 6.0 : year <= 2022 ? 4.5 : 3.0;
      const unitPrice = basePrice;
      return {
        id: `aged-${year}-gmail-accounts`,
        name: `${year} Aged Vintage Gmail Accounts`,
        shortDesc: `Seasoned ${year} vintage Gmail accounts with ${ageYears}+ years of organic algorithmic history and superior spam-filter bypass.`,
        shortDescription: `Seasoned ${year} vintage Gmail accounts with ${ageYears}+ years of organic algorithmic history, clean residential ISP origins, and superior spam-filter bypass.`,
        description: `Our ${year} Aged Vintage Gmail accounts were created in ${year} and maintained with natural activity patterns across residential IP ranges. Spanning ${ageYears}+ years of historical telemetry, these accounts possess exceptional domain authority and algorithmic trust, making them ideal for high-stakes cold outreach, ad account management, and bypassing aggressive verification challenges.`,
        focusKeyword: `Buy ${year} Aged Gmail Accounts`,
        tags: [`Buy ${year} Aged Gmail Accounts`, `${year} Vintage Gmail`, `${ageYears}+ Years Aged`, 'Organic History', 'Clean Residential ISP', '2FA Secret Keys', 'Cold Email Outreach', 'High Deliverability', '7-Day Warranty'],
        heroTagline: `Genuine ${year} Vintage Accounts (${ageYears}+ Years Aged) with Established Google Trust History`,
        longDescription: `Our ${year} Aged Vintage Gmail accounts were created in ${year} and maintained with natural activity patterns across residential IP ranges. Spanning ${ageYears}+ years of historical telemetry, these accounts possess exceptional domain authority and algorithmic trust, making them ideal for high-stakes cold outreach, ad account management, and bypassing aggressive verification challenges.`,
        basePrice: basePrice,
        baseQuantity: 1,
        unitPrice: unitPrice,
        popular: year <= 2015,
        age: `${year} Vintage (${ageYears} Years Aged)`,
        category: 'aged',
        country: 'USA / UK / Mixed Tier-1',
        countryCode: 'US',
        inStock: Math.floor(800 + (year - 2008) * 120),
        rating: 4.96,
        reviewsCount: Math.floor(450 + (2025 - year) * 35),
        features: [
          `Original creation year: ${year} (${ageYears}+ years seasoned history)`,
          'Clean residential IP registration with zero spam footprint',
          'Configured recovery email & 2FA TOTP secret key included',
          'Immune to sudden CAPTCHA loops & phone verification flags',
          'Instant credentials delivery (Email:Password:Recovery:2FA)',
          '7-Day 100% Instant 1-to-1 Replacement Guarantee'
        ],
        specs: {
          phoneType: 'Carrier Verified at Registration',
          recoveryMail: true,
          twoFA: true,
          ipOrigin: 'Clean Residential ISP (USA / UK / CA)',
          deliveryTime: 'Instant (Under 60 seconds)',
          warranty: '7-Day Replacement Policy'
        },
        useCases: [
          'High-Deliverability Cold Email via Instantly, Smartlead & Lemlist',
          'Google Ads & Threshold Account Warmup',
          'Google Maps Local Guide Reviews with Permanent Stick Rate',
          'High-Security Developer Registrations (OpenAI, GitHub, AWS)',
          'Multi-Account Browser Profiles (AdsPower, Dolphin{anty})'
        ],
        loginInstructions: [
          'Log in with clean residential or mobile proxies matching the account region.',
          'Import session cookies (JSON) or authenticate via an antidetect browser.',
          'Use the provided recovery email if Google prompts for security validation.',
          'Allow 24-48 hours gentle rest before launching high-volume sending.'
        ],
        bestTools: ['AdsPower', 'Dolphin{anty}', 'Smartlead.ai', 'Instantly.ai', 'Multilogin'],
        sampleFormat: `user${year}@gmail.com : Password123 : recovery@mail.com : 2FA_SECRET : ${year}`,
        variants: [
          {
            id: `aged-${year}-standard`,
            name: `${year} Standard Vintage PVA`,
            shortLabel: `${year} Standard`,
            description: `Original ${year} vintage account with ${ageYears}+ years of organic algorithmic history.`,
            unitPrice: basePrice,
            inStock: Math.floor(400 + (year - 2008) * 60),
            badge: `${ageYears}+ Yrs Aged`,
            isPopular: true,
            specs: {
              carrier: 'Carrier Verified Registration',
              ipOrigin: 'Clean Residential ISP (USA / UK / CA)',
              age: `${year} Vintage (${ageYears} Years Aged)`,
              trustScore: '99.2%',
              deliverability: '99.5% Inbox Rate',
              recoveryMail: true,
              twoFA: true
            }
          },
          {
            id: `aged-${year}-carrier-sim`,
            name: `${year} US Physical Carrier SIM Verified`,
            shortLabel: `${year} US SIM PVA`,
            description: `Seasoned ${year} account registered with non-VoIP US carrier SIM and static residential ISP.`,
            unitPrice: +(basePrice * 1.25).toFixed(2),
            inStock: Math.floor(250 + (year - 2008) * 40),
            badge: '🇺🇸 US SIM Verified',
            specs: {
              carrier: 'Physical US Carrier SIM (Non-VoIP)',
              ipOrigin: 'USA Residential (Comcast/Spectrum)',
              age: `${year} Vintage (${ageYears} Years Aged)`,
              trustScore: '99.7%',
              deliverability: '99.8% Inbox Rate',
              recoveryMail: true,
              twoFA: true
            }
          },
          {
            id: `aged-${year}-high-authority`,
            name: `${year} High-Activity Authority Profile`,
            shortLabel: `${year} Authority Elite`,
            description: `Deep organic search, YouTube, and Google Maps history for zero-suspension operations.`,
            unitPrice: +(basePrice * 1.5).toFixed(2),
            inStock: Math.floor(150 + (year - 2008) * 20),
            badge: '🏆 High Authority',
            specs: {
              carrier: 'Carrier SIM + 2FA Secret Key',
              ipOrigin: 'Tier 1 Clean Residential Subnet',
              age: `${year} Vintage (${ageYears} Years Aged)`,
              trustScore: '99.9%',
              deliverability: '99.9% Inbox Authority',
              recoveryMail: true,
              twoFA: true
            }
          }
        ],
        packages: (() => {
          const calcRate = (amt: number) => (amt <= 50 ? 0 : amt <= 150 ? 0.01 : amt <= 300 ? 0.02 : 0.03);
          const buildPkg = (id: string, name: string, quantity: number, fallbackBadge: string, features: string[], isPopular?: boolean) => {
            const raw = basePrice * quantity;
            const d = calcRate(raw);
            const total = +(raw * (1 - d)).toFixed(2);
            const pct = Math.round(d * 100);
            return {
              id,
              name,
              quantity,
              price: total,
              unitPrice: +(total / quantity).toFixed(2),
              discountPercent: pct,
              badge: pct > 0 ? (isPopular ? '🔥 Best Value' : `Save ${pct}%`) : fallbackBadge,
              isPopular,
              features
            };
          };
          return [
            buildPkg(`aged-${year}-starter`, `${year} Single Starter`, 1, 'Trial Pack', [`1 Account from ${year}`, `${ageYears}+ Yrs Aged`, 'Recovery Mail Included', 'Instant Delivery']),
            buildPkg(`aged-${year}-growth`, `${year} Growth Pack`, 10, 'Starter Pack', [`10 Accounts from ${year}`, 'Clean ISP Origins', 'SMTP/IMAP Ready', '7-Day Warranty']),
            buildPkg(`aged-${year}-agency`, `${year} Agency Batch`, 25, '🔥 Best Value', [`25 Accounts from ${year}`, '2FA Secret Keys Included', 'Batch CSV Export', 'Priority Support'], true),
            buildPkg(`aged-${year}-scale`, `${year} Scale Century`, 100, 'Bulk Pack', [`100 Accounts from ${year}`, 'Maximum Trust Rating', 'VIP Telegram Support', '7-Day Replacement'])
          ];
        })()
      };
    }
  }

  return undefined;
};

export const quantityTiers = [
  { label: 'Up to $50', count: 1, rangeText: 'Orders ≤ $50', discount: 0, badge: 'Standard Rate' },
  { label: '$51 – $150', count: 25, rangeText: 'Auto Discount', discount: 0.01, badge: '1% OFF' },
  { label: '$151 – $300', count: 50, rangeText: 'Auto Discount', discount: 0.02, badge: '2% OFF' },
  { label: '$301 – $500', count: 100, rangeText: 'Max Auto Tier', discount: 0.03, badge: '3% OFF' },
  { label: 'Over $500', count: 500, rangeText: 'Code BUYUSAG10', discount: 0.10, badge: '10% Promo' }
];

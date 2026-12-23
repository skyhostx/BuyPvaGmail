import React, { useState, useEffect, useRef } from 'react';
import { 
  ShieldCheck, 
  ShoppingCart, 
  Menu, 
  X, 
  Zap, 
  MessageSquare, 
  CheckCircle2,
  Lock,
  ArrowRight,
  Headphones,
  ChevronDown,
  Shield,
  Smartphone,
  Globe,
  Star,
  TrendingUp,
  Send,
  Mail,
  Server,
  Users,
  PlayCircle,
  Share2,
  PhoneCall,
  Briefcase,
  UserCheck
} from 'lucide-react';
import { SiteIdentityLogo } from './GmailLogo';
import { CartItem } from '../types';
import { handleLinkClick } from '../utils/navigation';
import { getProductPath } from '../utils/urlHelpers';
import { TELEGRAM_SUPPORT_URL, WHATSAPP_SUPPORT_URL } from '../utils/contactLinks';

interface HeaderProps {
  cart: CartItem[];
  onOpenCart: () => void;
  onOpenOrderModal: (productId?: string) => void;
  onOpenCheckerModal: () => void;
  onOpenTrackingModal?: () => void;
  onOpenSeoAnalytics?: () => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
  onNavigateToPage?: (page: string, serviceId?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cart,
  onOpenCart,
  onOpenOrderModal,
  onOpenCheckerModal,
  onOpenTrackingModal,
  onOpenSeoAnalytics,
  activeSection,
  setActiveSection,
  onNavigateToPage
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [smtpDropdownOpen, setSmtpDropdownOpen] = useState(false);
  const [mobileSmtpOpen, setMobileSmtpOpen] = useState(false);
  const [reviewDropdownOpen, setReviewDropdownOpen] = useState(false);
  const [mobileReviewOpen, setMobileReviewOpen] = useState(false);
  const [smmDropdownOpen, setSmmDropdownOpen] = useState(false);
  const [mobileSmmOpen, setMobileSmmOpen] = useState(false);
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);
  const [mobileAccountOpen, setMobileAccountOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const smtpDropdownRef = useRef<HTMLDivElement>(null);
  const smtpTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const reviewDropdownRef = useRef<HTMLDivElement>(null);
  const reviewTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const smmDropdownRef = useRef<HTMLDivElement>(null);
  const smmTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const accountDropdownRef = useRef<HTMLDivElement>(null);
  const accountTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleDropdownMouseEnter = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setServicesDropdownOpen(true);
  };

  const handleDropdownMouseLeave = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    hoverTimeoutRef.current = setTimeout(() => {
      setServicesDropdownOpen(false);
    }, 180);
  };

  const handleSmtpMouseEnter = () => {
    if (smtpTimeoutRef.current) {
      clearTimeout(smtpTimeoutRef.current);
      smtpTimeoutRef.current = null;
    }
    setSmtpDropdownOpen(true);
  };

  const handleSmtpMouseLeave = () => {
    if (smtpTimeoutRef.current) {
      clearTimeout(smtpTimeoutRef.current);
    }
    smtpTimeoutRef.current = setTimeout(() => {
      setSmtpDropdownOpen(false);
    }, 180);
  };

  const handleReviewMouseEnter = () => {
    if (reviewTimeoutRef.current) {
      clearTimeout(reviewTimeoutRef.current);
      reviewTimeoutRef.current = null;
    }
    setReviewDropdownOpen(true);
  };

  const handleReviewMouseLeave = () => {
    if (reviewTimeoutRef.current) {
      clearTimeout(reviewTimeoutRef.current);
    }
    reviewTimeoutRef.current = setTimeout(() => {
      setReviewDropdownOpen(false);
    }, 180);
  };

  const handleSmmMouseEnter = () => {
    if (smmTimeoutRef.current) {
      clearTimeout(smmTimeoutRef.current);
      smmTimeoutRef.current = null;
    }
    setSmmDropdownOpen(true);
  };

  const handleSmmMouseLeave = () => {
    if (smmTimeoutRef.current) {
      clearTimeout(smmTimeoutRef.current);
    }
    smmTimeoutRef.current = setTimeout(() => {
      setSmmDropdownOpen(false);
    }, 180);
  };

  const handleAccountMouseEnter = () => {
    if (accountTimeoutRef.current) {
      clearTimeout(accountTimeoutRef.current);
      accountTimeoutRef.current = null;
    }
    setAccountDropdownOpen(true);
  };

  const handleAccountMouseLeave = () => {
    if (accountTimeoutRef.current) {
      clearTimeout(accountTimeoutRef.current);
    }
    accountTimeoutRef.current = setTimeout(() => {
      setAccountDropdownOpen(false);
    }, 180);
  };

  const totalCartItems = cart.length;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
      if (smtpDropdownRef.current && !smtpDropdownRef.current.contains(event.target as Node)) {
        setSmtpDropdownOpen(false);
      }
      if (reviewDropdownRef.current && !reviewDropdownRef.current.contains(event.target as Node)) {
        setReviewDropdownOpen(false);
      }
      if (smmDropdownRef.current && !smmDropdownRef.current.contains(event.target as Node)) {
        setSmmDropdownOpen(false);
      }
      if (accountDropdownRef.current && !accountDropdownRef.current.contains(event.target as Node)) {
        setAccountDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
      if (smtpTimeoutRef.current) {
        clearTimeout(smtpTimeoutRef.current);
      }
      if (reviewTimeoutRef.current) {
        clearTimeout(reviewTimeoutRef.current);
      }
      if (smmTimeoutRef.current) {
        clearTimeout(smmTimeoutRef.current);
      }
      if (accountTimeoutRef.current) {
        clearTimeout(accountTimeoutRef.current);
      }
    };
  }, []);

  const serviceSubmenuItems = [
    {
      id: 'usa-gmail-accounts',
      title: 'Buy USA Gmail Accounts',
      price: '$6',
      subtitle: '🔥 Best Seller • USA IP',
      icon: Shield,
      iconBg: 'bg-red-50 text-red-600',
      priceBg: 'bg-red-50 text-red-600 border border-red-100'
    },
    {
      id: 'pva-gmail-accounts',
      title: 'Buy PVA Gmail Accounts',
      price: '$6',
      subtitle: '🛡️ 100% Phone Verified',
      icon: Smartphone,
      iconBg: 'bg-blue-50 text-blue-600',
      priceBg: 'bg-red-50 text-red-600 border border-red-100'
    },
    {
      id: 'new-gmail-accounts',
      title: 'Buy New Gmail Accounts',
      price: '$3',
      subtitle: '⚡ Lowest Price • High Volume',
      icon: Zap,
      iconBg: 'bg-amber-50 text-amber-600',
      priceBg: 'bg-red-50 text-red-600 border border-red-100'
    },
    {
      id: 'aged-mix-country-gmail',
      title: 'Buy Aged Mix Country Gmail Accounts',
      price: '$5',
      subtitle: '🌍 Global Diversity • Best Value',
      icon: Globe,
      iconBg: 'bg-emerald-50 text-emerald-600',
      priceBg: 'bg-red-50 text-red-600 border border-red-100'
    },
    {
      id: 'aged-gmail-for-reviews',
      title: 'Buy Aged Gmail Accounts For Reviews',
      price: '$6',
      subtitle: '⭐ 95%+ Stick Rate',
      icon: Star,
      iconBg: 'bg-amber-50 text-amber-600',
      priceBg: 'bg-red-50 text-red-600 border border-red-100'
    },
    {
      id: 'aged-gmail-for-google-ads',
      title: 'Buy Aged Gmail Accounts For Google Ads',
      price: '$5',
      subtitle: '🎯 Ads Ready • Top Tier',
      icon: TrendingUp,
      iconBg: 'bg-purple-50 text-purple-600',
      priceBg: 'bg-red-50 text-red-600 border border-red-100'
    }
  ];

  const smtpSubmenuItems = [
    {
      id: 'smtp-mailgun-accounts',
      title: 'Buy SMTP Mailgun Accounts',
      price: 'From $150',
      subtitle: '⚡ 50k, 100k, 200k/mo • Pre-warmed & Verified API',
      icon: Send,
      iconBg: 'bg-rose-50 text-rose-600',
      priceBg: 'bg-rose-50 text-rose-600 border border-rose-100'
    },
    {
      id: 'smtp-brevo-accounts',
      title: 'Buy SMTP Brevo Accounts',
      price: 'From $150',
      subtitle: '🛡️ 50k, 100k, 200k/mo • Clean Tier 1 Relay IP',
      icon: Mail,
      iconBg: 'bg-blue-50 text-blue-600',
      priceBg: 'bg-blue-50 text-blue-600 border border-blue-100'
    },
    {
      id: 'smtp-relay-services-account',
      title: 'Buy SMTP Relay Services Account',
      price: 'From $190',
      subtitle: '🚀 50k, 100k, 200k/mo • Dedicated IP & rDNS',
      icon: Server,
      iconBg: 'bg-indigo-50 text-indigo-600',
      priceBg: 'bg-indigo-50 text-indigo-600 border border-indigo-100'
    }
  ];

  const reviewSubmenuItems = [
    {
      id: 'buy-google-reviews',
      title: 'Buy Google Reviews',
      price: 'From $27',
      subtitle: '⭐ 05 Reviews $35 • 03 Local Guide $27',
      icon: Star,
      iconBg: 'bg-amber-50 text-amber-600',
      priceBg: 'bg-amber-50 text-amber-600 border border-amber-100'
    },
    {
      id: 'buy-truatpilot-reviews',
      title: 'Buy Truatpilot Reviews',
      price: 'From $39',
      subtitle: '🛡️ 05 Reviews $45 • 03 Verified $39',
      icon: CheckCircle2,
      iconBg: 'bg-emerald-50 text-emerald-600',
      priceBg: 'bg-emerald-50 text-emerald-600 border border-emerald-100'
    }
  ];

  const smmSubmenuItems = [
    {
      id: 'buy-instagram-smm-services',
      title: 'Buy Instagram Followers & Engagement',
      price: 'From $12',
      subtitle: '1k, 5k & 10k Packs · 30-Day Refill',
      icon: Users,
      iconBg: 'bg-indigo-50 text-indigo-600',
      priceBg: 'bg-indigo-50 text-indigo-600 border border-indigo-100'
    },
    {
      id: 'buy-youtube-smm-services',
      title: 'Buy YouTube Subscribers & Watch Hours',
      price: 'From $29',
      subtitle: '500–1k Subs & 4,000 Watch Hours',
      icon: PlayCircle,
      iconBg: 'bg-red-50 text-red-600',
      priceBg: 'bg-red-50 text-red-600 border border-red-100'
    },
    {
      id: 'buy-tiktok-facebook-smm-services',
      title: 'Buy TikTok & Facebook Growth Packs',
      price: 'From $15',
      subtitle: 'TikTok Live 1k, FB Page & 5k Bundle',
      icon: Share2,
      iconBg: 'bg-sky-50 text-sky-600',
      priceBg: 'bg-sky-50 text-sky-600 border border-sky-100'
    }
  ];

  const accountSubmenuItems = [
    {
      id: 'buy-google-voice-accounts',
      title: 'Buy Google Voice Accounts',
      price: 'From $12',
      subtitle: 'Fresh USA, Aged 2021–2023 & Agency Pro',
      icon: PhoneCall,
      iconBg: 'bg-teal-50 text-teal-600',
      priceBg: 'bg-teal-50 text-teal-600 border border-teal-100'
    },
    {
      id: 'buy-linkedin-accounts',
      title: 'Buy Aged LinkedIn Accounts',
      price: 'From $28',
      subtitle: '50+ Conn, 500+ Conn & ID-Verified Pro',
      icon: Briefcase,
      iconBg: 'bg-blue-50 text-blue-600',
      priceBg: 'bg-blue-50 text-blue-600 border border-blue-100'
    },
    {
      id: 'buy-facebook-instagram-accounts',
      title: 'Buy Aged Facebook & Instagram Accounts',
      price: 'From $16',
      subtitle: 'Aged IG PVA, Aged FB & BM Ready',
      icon: UserCheck,
      iconBg: 'bg-emerald-50 text-emerald-600',
      priceBg: 'bg-emerald-50 text-emerald-600 border border-emerald-100'
    }
  ];

  const navItems: { label: string; id: string; badge?: string }[] = [
    { label: 'Home', id: 'home' },
    { label: 'Gmail', id: 'services' },
    { label: 'Smtp', id: 'smtp' },
    { label: 'Review', id: 'review' },
    { label: 'SMM', id: 'smm' },
    { label: 'Account', id: 'account' },
    { label: 'Pricing', id: 'pricing' }
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setSmtpDropdownOpen(false);
    setReviewDropdownOpen(false);
    setSmmDropdownOpen(false);
    setAccountDropdownOpen(false);

    if (onNavigateToPage) {
      if (id === 'services') {
        onNavigateToPage('services-catalog');
      } else if (id === 'smtp') {
        onNavigateToPage('smtp');
      } else if (id === 'review') {
        onNavigateToPage('review');
      } else if (id === 'smm') {
        onNavigateToPage('smm');
      } else if (id === 'account') {
        onNavigateToPage('account');
      } else if (id === 'pricing') {
        onNavigateToPage('pricing');
      } else if (id === 'about') {
        onNavigateToPage('about');
      } else if (id === 'blog') {
        onNavigateToPage('blog');
      } else if (id === 'faq') {
        onNavigateToPage('faq');
      } else if (id === 'contact') {
        onNavigateToPage('contact');
      } else {
        onNavigateToPage('home');
      }
      return;
    }

    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 50);
  };

  const handleSubmenuServiceClick = (serviceId: string) => {
    setServicesDropdownOpen(false);
    setSmtpDropdownOpen(false);
    setReviewDropdownOpen(false);
    setSmmDropdownOpen(false);
    setAccountDropdownOpen(false);
    setMobileMenuOpen(false);
    setActiveSection('services');
    
    if (onNavigateToPage) {
      onNavigateToPage('service-detail', serviceId);
    } else {
      const el = document.getElementById(serviceId) || document.getElementById('services');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-start">
            <span className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full font-medium text-[11px] border border-emerald-500/30">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              14,820 USA Accounts Ready in Stock
            </span>
            <span className="hidden md:inline text-slate-400">|</span>
            <span className="text-slate-300">
              ⚡ Flash Discount: Use code <span className="text-amber-300 font-semibold underline decoration-amber-400/50">BUYUSAG10</span> for 10% OFF orders over $500
            </span>
          </div>

          <div className="flex items-center gap-2 text-slate-400 text-xs">
            <Headphones className="w-3.5 h-3.5 text-blue-400" />
            <span>24/7 Live Support: </span>
            <a href={TELEGRAM_SUPPORT_URL} target="_blank" rel="noreferrer" className="text-blue-400 hover:underline font-semibold flex items-center gap-1">
              @BuyPvaGmail
            </a>
            <span className="text-slate-600">|</span>
            <a href={WHATSAPP_SUPPORT_URL} target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline font-semibold flex items-center gap-1">
              +1 (253) 408-0049
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header 
        id="main-header"
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-slate-200' 
            : 'bg-white border-b border-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a 
              href="/"
              onClick={(e) => {
                handleLinkClick(e, () => handleNavClick('home'));
              }}
              className="flex items-center cursor-pointer group"
              title="BuyPvaGmail Home"
            >
              <SiteIdentityLogo size="md" variant="light" />
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navItems.map((item) => {
                if (item.id === 'services') {
                  return (
                    <div 
                      key="services" 
                      className="relative"
                      ref={dropdownRef}
                      onMouseEnter={handleDropdownMouseEnter}
                      onMouseLeave={handleDropdownMouseLeave}
                    >
                      <a
                        href="/gmail"
                        onClick={(e) => {
                          handleLinkClick(e, () => {
                            handleNavClick('services');
                            setServicesDropdownOpen(false);
                          });
                        }}
                        className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-150 relative flex items-center gap-1.5 cursor-pointer select-none ${
                          servicesDropdownOpen || activeSection === 'services'
                            ? 'text-red-600 bg-red-50/90 shadow-xs' 
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                        }`}
                      >
                        <span>Gmail</span>
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ease-out ${servicesDropdownOpen ? 'rotate-180 text-red-600' : 'text-slate-400'}`} />
                      </a>

                      {/* Dropdown Menu with Hover Bridge & Smooth Transitions */}
                      <div 
                        className={`absolute top-full left-0 pt-2 w-[370px] z-50 transition-all duration-200 ease-out origin-top-left transform ${
                          servicesDropdownOpen 
                            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto visible' 
                            : 'opacity-0 scale-95 -translate-y-2 pointer-events-none invisible'
                        }`}
                      >
                        <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/90 p-2.5 backdrop-blur-md">
                          {/* Header label */}
                          <div className="px-3 py-1.5 text-[10px] font-extrabold tracking-wider text-slate-400 uppercase flex items-center justify-between">
                            <span>VERIFIED GMAIL DIRECTORY</span>
                            <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                              Instant Stock
                            </span>
                          </div>

                          {/* Submenu Items */}
                          <div className="space-y-1 mt-1">
                            {serviceSubmenuItems.map((subItem) => {
                              const IconComponent = subItem.icon;
                              return (
                                <a
                                  key={subItem.id}
                                  href={getProductPath(subItem.id)}
                                  onClick={(e) => {
                                    handleLinkClick(e, () => handleSubmenuServiceClick(subItem.id));
                                  }}
                                  className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 active:bg-slate-100 transition-all duration-150 cursor-pointer group"
                                >
                                  <div className="flex items-center gap-3">
                                    <div className={`w-9 h-9 rounded-xl ${subItem.iconBg} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-150 shadow-xs`}>
                                      <IconComponent className="w-4 h-4 stroke-[2.2]" />
                                    </div>
                                    <div className="flex flex-col text-left">
                                      <span className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                                        {subItem.title}
                                      </span>
                                      <span className="text-[11px] text-slate-500 font-medium line-clamp-1">
                                        {subItem.subtitle}
                                      </span>
                                    </div>
                                  </div>

                                  <span className={`text-[11px] font-black px-2 py-0.5 rounded-md ${subItem.priceBg} shrink-0 ml-2 group-hover:scale-105 transition-transform duration-150`}>
                                    {subItem.price}
                                  </span>
                                </a>
                              );
                            })}
                          </div>

                          {/* View All CTA */}
                          <div className="pt-2 mt-1.5 border-t border-slate-100">
                            <a
                              href="/gmail"
                              onClick={(e) => {
                                handleLinkClick(e, () => {
                                  setServicesDropdownOpen(false);
                                  handleNavClick('services');
                                });
                              }}
                              className="w-full py-2.5 text-center text-xs font-bold text-red-600 hover:text-red-700 hover:bg-red-50/70 rounded-xl transition-all duration-150 flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              <span>Explore All Gmail Accounts</span>
                              <span className="text-sm font-black transition-transform group-hover:translate-x-0.5">→</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                }

                if (item.id === 'smtp') {
                  return (
                    <div 
                      key="smtp" 
                      className="relative"
                      ref={smtpDropdownRef}
                      onMouseEnter={handleSmtpMouseEnter}
                      onMouseLeave={handleSmtpMouseLeave}
                    >
                      <a
                        href="/smtp"
                        onClick={(e) => {
                          handleLinkClick(e, () => {
                            handleNavClick('smtp');
                            setSmtpDropdownOpen(false);
                          });
                        }}
                        className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-150 relative flex items-center gap-1.5 cursor-pointer select-none ${
                          smtpDropdownOpen || activeSection === 'smtp'
                            ? 'text-rose-600 bg-rose-50/90 shadow-xs' 
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                        }`}
                      >
                        <span>Smtp</span>
                        {item.badge && (
                          <span className="bg-gradient-to-r from-rose-500 to-red-500 text-white text-[9px] font-black px-1.5 py-0.2 rounded-full uppercase tracking-wider shadow-xs">
                            {item.badge}
                          </span>
                        )}
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ease-out ${smtpDropdownOpen ? 'rotate-180 text-rose-600' : 'text-slate-400'}`} />
                      </a>

                      {/* SMTP Dropdown Menu */}
                      <div 
                        className={`absolute top-full left-0 pt-2 w-[390px] z-50 transition-all duration-200 ease-out origin-top-left transform ${
                          smtpDropdownOpen 
                            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto visible' 
                            : 'opacity-0 scale-95 -translate-y-2 pointer-events-none invisible'
                        }`}
                      >
                        <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/90 p-2.5 backdrop-blur-md">
                          {/* Header label */}
                          <div className="px-3 py-1.5 text-[10px] font-extrabold tracking-wider text-slate-400 uppercase flex items-center justify-between">
                            <span>SMTP SENDING ACCOUNTS & RELAYS</span>
                            <span className="text-[10px] text-rose-600 font-bold bg-rose-50 px-1.5 py-0.5 rounded border border-rose-200">
                              Instant Delivery
                            </span>
                          </div>

                          {/* Submenu Items */}
                          <div className="space-y-1 mt-1">
                            {smtpSubmenuItems.map((subItem) => {
                              const IconComponent = subItem.icon;
                              return (
                                <a
                                  key={subItem.id}
                                  href={getProductPath(subItem.id)}
                                  onClick={(e) => {
                                    handleLinkClick(e, () => handleSubmenuServiceClick(subItem.id));
                                  }}
                                  className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 active:bg-slate-100 transition-all duration-150 cursor-pointer group"
                                >
                                  <div className="flex items-center gap-3">
                                    <div className={`w-9 h-9 rounded-xl ${subItem.iconBg} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-150 shadow-xs`}>
                                      <IconComponent className="w-4 h-4 stroke-[2.2]" />
                                    </div>
                                    <div className="flex flex-col text-left">
                                      <span className="text-xs font-bold text-slate-900 group-hover:text-rose-600 transition-colors line-clamp-1">
                                        {subItem.title}
                                      </span>
                                      <span className="text-[11px] text-slate-500 font-medium line-clamp-1">
                                        {subItem.subtitle}
                                      </span>
                                    </div>
                                  </div>

                                  <span className={`text-[11px] font-black px-2 py-0.5 rounded-md ${subItem.priceBg} shrink-0 ml-2 group-hover:scale-105 transition-transform duration-150`}>
                                    {subItem.price}
                                  </span>
                                </a>
                              );
                            })}
                          </div>

                          {/* View All CTA */}
                          <div className="pt-2 mt-1.5 border-t border-slate-100">
                            <a
                              href="/smtp"
                              onClick={(e) => {
                                handleLinkClick(e, () => {
                                  setSmtpDropdownOpen(false);
                                  handleNavClick('smtp');
                                });
                              }}
                              className="w-full py-2.5 text-center text-xs font-bold text-rose-600 hover:text-rose-700 hover:bg-rose-50/70 rounded-xl transition-all duration-150 flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              <span>Explore All SMTP Accounts (50k - 200k/mo)</span>
                              <span className="text-sm font-black transition-transform group-hover:translate-x-0.5">→</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                }

                if (item.id === 'review') {
                  return (
                    <div 
                      key="review" 
                      className="relative"
                      ref={reviewDropdownRef}
                      onMouseEnter={handleReviewMouseEnter}
                      onMouseLeave={handleReviewMouseLeave}
                    >
                      <a
                        href="/review"
                        onClick={(e) => {
                          handleLinkClick(e, () => {
                            handleNavClick('review');
                            setReviewDropdownOpen(false);
                          });
                        }}
                        className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-150 relative flex items-center gap-1.5 cursor-pointer select-none ${
                          reviewDropdownOpen || activeSection === 'review'
                            ? 'text-amber-600 bg-amber-50/90 shadow-xs' 
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                        }`}
                      >
                        <span>Review</span>
                        {item.badge && (
                          <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[9px] font-black px-1.5 py-0.2 rounded-full uppercase tracking-wider shadow-xs">
                            {item.badge}
                          </span>
                        )}
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ease-out ${reviewDropdownOpen ? 'rotate-180 text-amber-600' : 'text-slate-400'}`} />
                      </a>

                      {/* Review Dropdown Menu */}
                      <div 
                        className={`absolute top-full left-0 pt-2 w-[390px] z-50 transition-all duration-200 ease-out origin-top-left transform ${
                          reviewDropdownOpen 
                            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto visible' 
                            : 'opacity-0 scale-95 -translate-y-2 pointer-events-none invisible'
                        }`}
                      >
                        <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/90 p-2.5 backdrop-blur-md">
                          {/* Header label */}
                          <div className="px-3 py-1.5 text-[10px] font-extrabold tracking-wider text-slate-400 uppercase flex items-center justify-between">
                            <span>REVIEWS &amp; REPUTATION MANAGEMENT</span>
                            <span className="text-[10px] text-amber-600 font-bold bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
                              Sticky &amp; Non-Drop
                            </span>
                          </div>

                          {/* Submenu Items */}
                          <div className="space-y-1 mt-1">
                            {reviewSubmenuItems.map((subItem) => {
                              const IconComponent = subItem.icon;
                              return (
                                <a
                                  key={subItem.id}
                                  href={getProductPath(subItem.id)}
                                  onClick={(e) => {
                                    handleLinkClick(e, () => handleSubmenuServiceClick(subItem.id));
                                  }}
                                  className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 active:bg-slate-100 transition-all duration-150 cursor-pointer group"
                                >
                                  <div className="flex items-center gap-3">
                                    <div className={`w-9 h-9 rounded-xl ${subItem.iconBg} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-150 shadow-xs`}>
                                      <IconComponent className="w-4 h-4 stroke-[2.2]" />
                                    </div>
                                    <div className="flex flex-col text-left">
                                      <span className="text-xs font-bold text-slate-900 group-hover:text-amber-600 transition-colors line-clamp-1">
                                        {subItem.title}
                                      </span>
                                      <span className="text-[11px] text-slate-500 font-medium line-clamp-1">
                                        {subItem.subtitle}
                                      </span>
                                    </div>
                                  </div>

                                  <span className={`text-[11px] font-black px-2 py-0.5 rounded-md ${subItem.priceBg} shrink-0 ml-2 group-hover:scale-105 transition-transform duration-150`}>
                                    {subItem.price}
                                  </span>
                                </a>
                              );
                            })}
                          </div>

                          {/* View All CTA */}
                          <div className="pt-2 mt-1.5 border-t border-slate-100">
                            <a
                              href="/review"
                              onClick={(e) => {
                                handleLinkClick(e, () => {
                                  setReviewDropdownOpen(false);
                                  handleNavClick('review');
                                });
                              }}
                              className="w-full py-2.5 text-center text-xs font-bold text-amber-600 hover:text-amber-700 hover:bg-amber-50/70 rounded-xl transition-all duration-150 flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              <span>Explore All Reviews Packages</span>
                              <span className="text-sm font-black transition-transform group-hover:translate-x-0.5">→</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                }

                if (item.id === 'smm') {
                  return (
                    <div
                      key="smm"
                      className="relative"
                      ref={smmDropdownRef}
                      onMouseEnter={handleSmmMouseEnter}
                      onMouseLeave={handleSmmMouseLeave}
                    >
                      <a
                        href="/smm"
                        onClick={(e) => {
                          handleLinkClick(e, () => {
                            handleNavClick('smm');
                            setSmmDropdownOpen(false);
                          });
                        }}
                        className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-150 relative flex items-center gap-1.5 cursor-pointer select-none whitespace-nowrap ${
                          smmDropdownOpen || activeSection === 'smm'
                            ? 'text-indigo-600 bg-indigo-50/90 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                        }`}
                      >
                        <span>SMM</span>
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ease-out ${smmDropdownOpen ? 'rotate-180 text-indigo-600' : 'text-slate-400'}`} />
                      </a>

                      {/* SMM Dropdown Menu */}
                      <div
                        className={`absolute top-full left-0 pt-2 w-[390px] z-50 transition-all duration-200 ease-out origin-top-left transform ${
                          smmDropdownOpen
                            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto visible'
                            : 'opacity-0 scale-95 -translate-y-2 pointer-events-none invisible'
                        }`}
                      >
                        <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/90 p-2.5 backdrop-blur-md">
                          <div className="px-3 py-1.5 text-[10px] font-extrabold tracking-wider text-slate-400 uppercase flex items-center justify-between">
                            <span>SOCIAL MEDIA MARKETING (SMM)</span>
                            <span className="text-[10px] text-indigo-600 font-bold bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-200">
                              30-Day Refill
                            </span>
                          </div>

                          <div className="space-y-1 mt-1">
                            {smmSubmenuItems.map((subItem) => {
                              const IconComponent = subItem.icon;
                              return (
                                <a
                                  key={subItem.id}
                                  href={getProductPath(subItem.id)}
                                  onClick={(e) => {
                                    handleLinkClick(e, () => handleSubmenuServiceClick(subItem.id));
                                  }}
                                  className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 active:bg-slate-100 transition-all duration-150 cursor-pointer group"
                                >
                                  <div className="flex items-center gap-3">
                                    <div className={`w-9 h-9 rounded-xl ${subItem.iconBg} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-150 shadow-xs`}>
                                      <IconComponent className="w-4 h-4 stroke-[2.2]" />
                                    </div>
                                    <div className="flex flex-col text-left">
                                      <span className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1">
                                        {subItem.title}
                                      </span>
                                      <span className="text-[11px] text-slate-500 font-medium line-clamp-1">
                                        {subItem.subtitle}
                                      </span>
                                    </div>
                                  </div>

                                  <span className={`text-[11px] font-black px-2 py-0.5 rounded-md ${subItem.priceBg} shrink-0 ml-2 group-hover:scale-105 transition-transform duration-150`}>
                                    {subItem.price}
                                  </span>
                                </a>
                              );
                            })}
                          </div>

                          <div className="pt-2 mt-1.5 border-t border-slate-100">
                            <a
                              href="/smm"
                              onClick={(e) => {
                                handleLinkClick(e, () => {
                                  setSmmDropdownOpen(false);
                                  handleNavClick('smm');
                                });
                              }}
                              className="w-full py-2.5 text-center text-xs font-bold text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50/70 rounded-xl transition-all duration-150 flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              <span>Explore All SMM Growth Packages</span>
                              <span className="text-sm font-black transition-transform group-hover:translate-x-0.5">→</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                }

                if (item.id === 'account') {
                  return (
                    <div
                      key="account"
                      className="relative"
                      ref={accountDropdownRef}
                      onMouseEnter={handleAccountMouseEnter}
                      onMouseLeave={handleAccountMouseLeave}
                    >
                      <a
                        href="/account"
                        onClick={(e) => {
                          handleLinkClick(e, () => {
                            handleNavClick('account');
                            setAccountDropdownOpen(false);
                          });
                        }}
                        className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-150 relative flex items-center gap-1.5 cursor-pointer select-none whitespace-nowrap ${
                          accountDropdownOpen || activeSection === 'account'
                            ? 'text-teal-600 bg-teal-50/90 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                        }`}
                      >
                        <span>Account</span>
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ease-out ${accountDropdownOpen ? 'rotate-180 text-teal-600' : 'text-slate-400'}`} />
                      </a>

                      {/* Account Dropdown Menu */}
                      <div
                        className={`absolute top-full left-0 pt-2 w-[390px] z-50 transition-all duration-200 ease-out origin-top-left transform ${
                          accountDropdownOpen
                            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto visible'
                            : 'opacity-0 scale-95 -translate-y-2 pointer-events-none invisible'
                        }`}
                      >
                        <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/90 p-2.5 backdrop-blur-md">
                          <div className="px-3 py-1.5 text-[10px] font-extrabold tracking-wider text-slate-400 uppercase flex items-center justify-between">
                            <span>VERIFIED ACCOUNT INVENTORY</span>
                            <span className="text-[10px] text-teal-700 font-bold bg-teal-50 px-1.5 py-0.5 rounded border border-teal-200">
                              2FA &amp; Cookies
                            </span>
                          </div>

                          <div className="space-y-1 mt-1">
                            {accountSubmenuItems.map((subItem) => {
                              const IconComponent = subItem.icon;
                              return (
                                <a
                                  key={subItem.id}
                                  href={getProductPath(subItem.id)}
                                  onClick={(e) => {
                                    handleLinkClick(e, () => handleSubmenuServiceClick(subItem.id));
                                  }}
                                  className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 active:bg-slate-100 transition-all duration-150 cursor-pointer group"
                                >
                                  <div className="flex items-center gap-3">
                                    <div className={`w-9 h-9 rounded-xl ${subItem.iconBg} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-150 shadow-xs`}>
                                      <IconComponent className="w-4 h-4 stroke-[2.2]" />
                                    </div>
                                    <div className="flex flex-col text-left">
                                      <span className="text-xs font-bold text-slate-900 group-hover:text-teal-600 transition-colors line-clamp-1">
                                        {subItem.title}
                                      </span>
                                      <span className="text-[11px] text-slate-500 font-medium line-clamp-1">
                                        {subItem.subtitle}
                                      </span>
                                    </div>
                                  </div>

                                  <span className={`text-[11px] font-black px-2 py-0.5 rounded-md ${subItem.priceBg} shrink-0 ml-2 group-hover:scale-105 transition-transform duration-150`}>
                                    {subItem.price}
                                  </span>
                                </a>
                              );
                            })}
                          </div>

                          <div className="pt-2 mt-1.5 border-t border-slate-100">
                            <a
                              href="/account"
                              onClick={(e) => {
                                handleLinkClick(e, () => {
                                  setAccountDropdownOpen(false);
                                  handleNavClick('account');
                                });
                              }}
                              className="w-full py-2.5 text-center text-xs font-bold text-teal-600 hover:text-teal-700 hover:bg-teal-50/70 rounded-xl transition-all duration-150 flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              <span>Explore All Verified Accounts</span>
                              <span className="text-sm font-black transition-transform group-hover:translate-x-0.5">→</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                }

                const targetHref = item.id === 'home' 
                  ? '/' 
                  : item.id === 'services' 
                    ? '/gmail' 
                    : item.id === 'smtp'
                      ? '/smtp'
                      : item.id === 'review'
                        ? '/review'
                        : item.id === 'smm'
                          ? '/smm'
                          : item.id === 'account'
                            ? '/account'
                            : `/${encodeURIComponent(item.id)}`;

                return (
                  <a
                    key={item.id}
                    href={targetHref}
                    onClick={(e) => {
                      handleLinkClick(e, () => handleNavClick(item.id));
                    }}
                    className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors relative flex items-center gap-1.5 cursor-pointer ${
                      activeSection === item.id 
                        ? 'text-blue-600 bg-blue-50/80' 
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                    {item.badge && (
                      <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold px-1.5 py-0.5 rounded-full border border-amber-300">
                        {item.badge}
                      </span>
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              {/* Cart Button */}
              <button
                id="cart-toggle-btn"
                onClick={onOpenCart}
                className="relative p-2.5 rounded-xl border border-slate-200 hover:border-blue-400 hover:bg-blue-50/50 text-slate-700 hover:text-blue-600 transition-all cursor-pointer"
                title="View Cart"
                aria-label="View Shopping Cart"
              >
                <ShoppingCart className="w-5 h-5" />
                {totalCartItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-bounce">
                    {totalCartItems}
                  </span>
                )}
              </button>

              {/* Instant Order CTA Button */}
              <button
                id="header-order-btn"
                onClick={() => onOpenOrderModal()}
                className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all cursor-pointer active:scale-95"
              >
                <Zap className="w-4 h-4 fill-current text-amber-300" />
                <span>Instant Order</span>
              </button>

              {/* Mobile menu button */}
              <button
                id="mobile-menu-btn"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top duration-200">
            <div className="space-y-1">
              {navItems.map((item) => {
                if (item.id === 'services') {
                  return (
                    <div key="mobile-services" className="space-y-1">
                      <button
                        onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                        className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold flex items-center justify-between ${
                          activeSection === 'services' || mobileServicesOpen
                            ? 'bg-red-50 text-red-600' 
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span>Gmail</span>
                          <span className="text-[10px] bg-red-100 text-red-700 font-bold px-1.5 py-0.5 rounded">
                            6 Types
                          </span>
                        </div>
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180 text-red-600' : 'text-slate-400'}`} />
                      </button>

                      {mobileServicesOpen && (
                        <div className="pl-2 pr-1 py-1 space-y-1 bg-slate-50/80 rounded-xl border border-slate-100">
                          {serviceSubmenuItems.map((subItem) => {
                            const IconComponent = subItem.icon;
                            return (
                              <a
                                key={`m-${subItem.id}`}
                                href={getProductPath(subItem.id)}
                                onClick={(e) => {
                                  handleLinkClick(e, () => {
                                    handleSubmenuServiceClick(subItem.id);
                                    setMobileMenuOpen(false);
                                  });
                                }}
                                className="flex items-center justify-between p-2 rounded-lg hover:bg-white transition-colors cursor-pointer"
                              >
                                <div className="flex items-center gap-2.5">
                                  <div className={`w-7 h-7 rounded-lg ${subItem.iconBg} flex items-center justify-center shrink-0`}>
                                    <IconComponent className="w-3.5 h-3.5" />
                                  </div>
                                  <div className="flex flex-col">
                                    <span className="text-xs font-bold text-slate-800 line-clamp-1">{subItem.title}</span>
                                    <span className="text-[10px] text-slate-500">{subItem.subtitle}</span>
                                  </div>
                                </div>
                                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${subItem.priceBg}`}>
                                  {subItem.price}
                                </span>
                              </a>
                            );
                          })}
                          <a
                            href="/gmail"
                            onClick={(e) => {
                              handleLinkClick(e, () => {
                                handleNavClick('services');
                                setMobileMenuOpen(false);
                              });
                            }}
                            className="block w-full text-center py-2 text-xs font-bold text-red-600 hover:underline"
                          >
                            View All Gmail Accounts →
                          </a>
                        </div>
                      )}
                    </div>
                  );
                }

                if (item.id === 'smtp') {
                  return (
                    <div key="mobile-smtp" className="space-y-1">
                      <button
                        onClick={() => setMobileSmtpOpen(!mobileSmtpOpen)}
                        className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold flex items-center justify-between ${
                          activeSection === 'smtp' || mobileSmtpOpen
                            ? 'bg-rose-50 text-rose-600' 
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span>Smtp</span>
                          <span className="text-[10px] bg-rose-100 text-rose-700 font-bold px-1.5 py-0.5 rounded">
                            3 Plans
                          </span>
                        </div>
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileSmtpOpen ? 'rotate-180 text-rose-600' : 'text-slate-400'}`} />
                      </button>

                      {mobileSmtpOpen && (
                        <div className="pl-2 pr-1 py-1 space-y-1 bg-rose-50/40 rounded-xl border border-rose-100">
                          {smtpSubmenuItems.map((subItem) => {
                            const IconComponent = subItem.icon;
                            return (
                              <a
                                key={`m-${subItem.id}`}
                                href={getProductPath(subItem.id)}
                                onClick={(e) => {
                                  handleLinkClick(e, () => {
                                    handleSubmenuServiceClick(subItem.id);
                                    setMobileMenuOpen(false);
                                  });
                                }}
                                className="flex items-center justify-between p-2 rounded-lg hover:bg-white transition-colors cursor-pointer"
                              >
                                <div className="flex items-center gap-2.5">
                                  <div className={`w-7 h-7 rounded-lg ${subItem.iconBg} flex items-center justify-center shrink-0`}>
                                    <IconComponent className="w-3.5 h-3.5" />
                                  </div>
                                  <div className="flex flex-col">
                                    <span className="text-xs font-bold text-slate-800 line-clamp-1">{subItem.title}</span>
                                    <span className="text-[10px] text-slate-500">{subItem.subtitle}</span>
                                  </div>
                                </div>
                                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${subItem.priceBg}`}>
                                  {subItem.price}
                                </span>
                              </a>
                            );
                          })}
                          <a
                            href="/smtp"
                            onClick={(e) => {
                              handleLinkClick(e, () => {
                                handleNavClick('smtp');
                                setMobileMenuOpen(false);
                              });
                            }}
                            className="block w-full text-center py-2 text-xs font-bold text-rose-600 hover:underline"
                          >
                            View All SMTP Accounts (50k - 200k/mo) →
                          </a>
                        </div>
                      )}
                    </div>
                  );
                }

                if (item.id === 'review') {
                  return (
                    <div key="mobile-review" className="space-y-1">
                      <button
                        onClick={() => setMobileReviewOpen(!mobileReviewOpen)}
                        className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold flex items-center justify-between ${
                          activeSection === 'review' || mobileReviewOpen
                            ? 'bg-amber-50 text-amber-600' 
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span>Review</span>
                          <span className="text-[10px] bg-amber-100 text-amber-700 font-bold px-1.5 py-0.5 rounded">
                            2 Products
                          </span>
                        </div>
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileReviewOpen ? 'rotate-180 text-amber-600' : 'text-slate-400'}`} />
                      </button>

                      {mobileReviewOpen && (
                        <div className="pl-2 pr-1 py-1 space-y-1 bg-amber-50/40 rounded-xl border border-amber-100">
                          {reviewSubmenuItems.map((subItem) => {
                            const IconComponent = subItem.icon;
                            return (
                              <a
                                key={`m-${subItem.id}`}
                                href={getProductPath(subItem.id)}
                                onClick={(e) => {
                                  handleLinkClick(e, () => {
                                    handleSubmenuServiceClick(subItem.id);
                                    setMobileMenuOpen(false);
                                  });
                                }}
                                className="flex items-center justify-between p-2 rounded-lg hover:bg-white transition-colors cursor-pointer"
                              >
                                <div className="flex items-center gap-2.5">
                                  <div className={`w-7 h-7 rounded-lg ${subItem.iconBg} flex items-center justify-center shrink-0`}>
                                    <IconComponent className="w-3.5 h-3.5" />
                                  </div>
                                  <div className="flex flex-col">
                                    <span className="text-xs font-bold text-slate-800 line-clamp-1">{subItem.title}</span>
                                    <span className="text-[10px] text-slate-500">{subItem.subtitle}</span>
                                  </div>
                                </div>
                                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${subItem.priceBg}`}>
                                  {subItem.price}
                                </span>
                              </a>
                            );
                          })}
                          <a
                            href="/review"
                            onClick={(e) => {
                              handleLinkClick(e, () => {
                                handleNavClick('review');
                                setMobileMenuOpen(false);
                              });
                            }}
                            className="block w-full text-center py-2 text-xs font-bold text-amber-600 hover:underline"
                          >
                            View All Review Packages →
                          </a>
                        </div>
                      )}
                    </div>
                  );
                }

                if (item.id === 'smm') {
                  return (
                    <div key="mobile-smm" className="space-y-1">
                      <button
                        onClick={() => setMobileSmmOpen(!mobileSmmOpen)}
                        className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold flex items-center justify-between ${
                          activeSection === 'smm' || mobileSmmOpen
                            ? 'bg-indigo-50 text-indigo-600'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span>SMM</span>
                          <span className="text-[10px] bg-indigo-100 text-indigo-700 font-bold px-1.5 py-0.5 rounded">
                            3 Services
                          </span>
                        </div>
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileSmmOpen ? 'rotate-180 text-indigo-600' : 'text-slate-400'}`} />
                      </button>

                      {mobileSmmOpen && (
                        <div className="pl-2 pr-1 py-1 space-y-1 bg-indigo-50/40 rounded-xl border border-indigo-100">
                          {smmSubmenuItems.map((subItem) => {
                            const IconComponent = subItem.icon;
                            return (
                              <a
                                key={`m-${subItem.id}`}
                                href={getProductPath(subItem.id)}
                                onClick={(e) => {
                                  handleLinkClick(e, () => {
                                    handleSubmenuServiceClick(subItem.id);
                                    setMobileMenuOpen(false);
                                  });
                                }}
                                className="flex items-center justify-between p-2 rounded-lg hover:bg-white transition-colors cursor-pointer"
                              >
                                <div className="flex items-center gap-2.5">
                                  <div className={`w-7 h-7 rounded-lg ${subItem.iconBg} flex items-center justify-center shrink-0`}>
                                    <IconComponent className="w-3.5 h-3.5" />
                                  </div>
                                  <div className="flex flex-col">
                                    <span className="text-xs font-bold text-slate-800 line-clamp-1">{subItem.title}</span>
                                    <span className="text-[10px] text-slate-500">{subItem.subtitle}</span>
                                  </div>
                                </div>
                                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${subItem.priceBg}`}>
                                  {subItem.price}
                                </span>
                              </a>
                            );
                          })}
                          <a
                            href="/smm"
                            onClick={(e) => {
                              handleLinkClick(e, () => {
                                handleNavClick('smm');
                                setMobileMenuOpen(false);
                              });
                            }}
                            className="block w-full text-center py-2 text-xs font-bold text-indigo-600 hover:underline"
                          >
                            View All SMM Services →
                          </a>
                        </div>
                      )}
                    </div>
                  );
                }

                if (item.id === 'account') {
                  return (
                    <div key="mobile-account" className="space-y-1">
                      <button
                        onClick={() => setMobileAccountOpen(!mobileAccountOpen)}
                        className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold flex items-center justify-between ${
                          activeSection === 'account' || mobileAccountOpen
                            ? 'bg-teal-50 text-teal-600'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span>Account</span>
                          <span className="text-[10px] bg-teal-100 text-teal-700 font-bold px-1.5 py-0.5 rounded">
                            3 Products
                          </span>
                        </div>
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileAccountOpen ? 'rotate-180 text-teal-600' : 'text-slate-400'}`} />
                      </button>

                      {mobileAccountOpen && (
                        <div className="pl-2 pr-1 py-1 space-y-1 bg-teal-50/40 rounded-xl border border-teal-100">
                          {accountSubmenuItems.map((subItem) => {
                            const IconComponent = subItem.icon;
                            return (
                              <a
                                key={`m-${subItem.id}`}
                                href={getProductPath(subItem.id)}
                                onClick={(e) => {
                                  handleLinkClick(e, () => {
                                    handleSubmenuServiceClick(subItem.id);
                                    setMobileMenuOpen(false);
                                  });
                                }}
                                className="flex items-center justify-between p-2 rounded-lg hover:bg-white transition-colors cursor-pointer"
                              >
                                <div className="flex items-center gap-2.5">
                                  <div className={`w-7 h-7 rounded-lg ${subItem.iconBg} flex items-center justify-center shrink-0`}>
                                    <IconComponent className="w-3.5 h-3.5" />
                                  </div>
                                  <div className="flex flex-col">
                                    <span className="text-xs font-bold text-slate-800 line-clamp-1">{subItem.title}</span>
                                    <span className="text-[10px] text-slate-500">{subItem.subtitle}</span>
                                  </div>
                                </div>
                                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${subItem.priceBg}`}>
                                  {subItem.price}
                                </span>
                              </a>
                            );
                          })}
                          <a
                            href="/account"
                            onClick={(e) => {
                              handleLinkClick(e, () => {
                                handleNavClick('account');
                                setMobileMenuOpen(false);
                              });
                            }}
                            className="block w-full text-center py-2 text-xs font-bold text-teal-600 hover:underline"
                          >
                            View All Verified Accounts →
                          </a>
                        </div>
                      )}
                    </div>
                  );
                }

                const targetMobileHref = item.id === 'home' 
                  ? '/' 
                  : item.id === 'services' 
                    ? '/gmail' 
                    : item.id === 'smtp'
                      ? '/smtp'
                      : item.id === 'review'
                        ? '/review'
                        : item.id === 'smm'
                          ? '/smm'
                          : item.id === 'account'
                            ? '/account'
                            : `/${encodeURIComponent(item.id)}`;

                return (
                  <a
                    key={item.id}
                    href={targetMobileHref}
                    onClick={(e) => {
                      handleLinkClick(e, () => {
                        handleNavClick(item.id);
                        setMobileMenuOpen(false);
                      });
                    }}
                    className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold flex items-center justify-between ${
                      activeSection === item.id 
                        ? 'bg-blue-50 text-blue-600' 
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </a>
                );
              })}
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenOrderModal();
                }}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-md shadow-blue-500/20"
              >
                <Zap className="w-4 h-4 fill-current text-amber-300" />
                <span>Instant Order</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

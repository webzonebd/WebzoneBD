import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Cpu,
  Database,
  Layers,
  Server,
  ShieldCheck,
  Sparkles,
  Zap
} from 'lucide-react';
import { Currency, Language, Theme } from '../types';

interface HomeTailoredHostingCategoriesProps {
  language: Language;
  theme?: Theme;
  currency?: Currency;
  currencySettings?: any;
  setCurrentPage: (page: string) => void;
}

interface HostingCategoryCardData {
  id: 'bdix' | 'reseller' | 'vps' | 'cloud';
  title: { en: string; bn: string; ar: string };
  subBadge: string;
  badge: { en: string; bn: string; ar: string };
  desc: { en: string; bn: string; ar: string };
  baseUsdMonthly: number;
  icon: React.ComponentType<{ className?: string }>;
  isFeatured?: boolean;
  topBar: string;
  iconGradient: string;
  badgeStyle: string;
  borderHover: string;
  shadowHover: string;
  priceColor: string;
  ctaHover: string;
  glowBg: string;
  highlights: { en: string[]; bn: string[]; ar: string[] };
  keySpec: { label: string; value: string };
}

const HOSTING_CATEGORIES: HostingCategoryCardData[] = [
  {
    id: 'bdix',
    title: {
      en: 'Shared BDIX Hosting',
      bn: 'শেয়ার্ড BDIX হোস্টিং',
      ar: 'استضافة BDIX المشتركة'
    },
    subBadge: 'BDIX Network',
    badge: {
      en: 'Most Popular',
      bn: 'সবচেয়ে জনপ্রিয়',
      ar: 'الأكثر طلباً'
    },
    desc: {
      en: 'Ultra-low latency NVMe BDIX hosting engineered for blazing fast local websites & news portals.',
      bn: 'লোকাল ওয়েবসাইট, ব্লগ ও নিউজ পোর্টালের জন্য সুপারফাস্ট ৫ms পিং ও NVMe BDIX হোস্টিং।',
      ar: 'استضافة BDIX سريعة جداً بأقراص NVMe وزمن استجابة منخفض للمواقع والبوابات.'
    },
    baseUsdMonthly: 0.99,
    icon: Database,
    isFeatured: true,
    topBar: 'from-blue-600 via-sky-500 to-cyan-400',
    iconGradient: 'from-sky-500 to-blue-600',
    badgeStyle: 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-blue-500/30',
    borderHover: 'hover:border-blue-500 dark:hover:border-cyan-400',
    shadowHover:
      'hover:shadow-[0_24px_50px_-14px_rgba(37,99,235,0.28)] dark:hover:shadow-[0_24px_54px_-14px_rgba(34,211,238,0.24)]',
    priceColor: 'text-blue-600 dark:text-cyan-400',
    ctaHover:
      'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-500/25 hover:from-blue-700 hover:to-cyan-600',
    glowBg: 'from-sky-400/25 via-blue-500/15 to-transparent',
    keySpec: { label: 'Latency', value: '1–5 ms' },
    highlights: {
      en: [
        'Ultra-low 5ms local BDIX latency',
        '100% Pure NVMe SSD storage',
        'LiteSpeed Server & Free SSL',
        'cPanel & Daily Cloud Backup'
      ],
      bn: [
        'সুপারফাস্ট ৫ মিলি-সেকেন্ড লেটেন্সি',
        '১০০% পিউর NVMe SSD স্টোরেজ',
        'LiteSpeed সার্ভার ও ফ্রি SSL',
        'cPanel ও ডেইলি ক্লাউড ব্যাকআপ'
      ],
      ar: [
        'استجابة محلية فائقة 5ms',
        'أقراص NVMe SSD بالكامل',
        'خادم LiteSpeed وشهادة SSL مجانية',
        'لوحة cPanel ونسخ احتياطي يومي'
      ]
    }
  },
  {
    id: 'reseller',
    title: {
      en: 'Reseller Hosting',
      bn: 'রিসেলার হোস্টিং',
      ar: 'استضافة الموزعين'
    },
    subBadge: 'WHM Panel',
    badge: {
      en: 'White-Label',
      bn: 'হোয়াইট-লেবেল',
      ar: 'هوية خاصة'
    },
    desc: {
      en: 'Launch your own branded hosting agency with master WHM control and custom nameservers.',
      bn: 'নিজস্ব ব্র্যান্ড নামে হোস্টিং ব্যবসা শুরু করতে WHM প্যানেল ও কাস্টম নেমসার্ভার সুবিধা।',
      ar: 'ابدأ شركة الاستضافة الخاصة بك بلوحة WHM وخوادم أسماء مخصصة.'
    },
    baseUsdMonthly: 8.99,
    icon: Layers,
    topBar: 'from-emerald-500 via-teal-400 to-cyan-500',
    iconGradient: 'from-emerald-500 to-teal-600',
    badgeStyle:
      'bg-emerald-500/12 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300 border border-emerald-500/25',
    borderHover: 'hover:border-emerald-500 dark:hover:border-emerald-400',
    shadowHover:
      'hover:shadow-[0_24px_50px_-14px_rgba(16,185,129,0.25)] dark:hover:shadow-[0_24px_54px_-14px_rgba(52,211,153,0.22)]',
    priceColor: 'text-emerald-600 dark:text-emerald-400',
    ctaHover:
      'bg-slate-900 dark:bg-slate-800 text-white group-hover:bg-gradient-to-r group-hover:from-emerald-500 group-hover:to-teal-600 group-hover:shadow-md group-hover:shadow-emerald-500/25',
    glowBg: 'from-emerald-400/25 via-teal-500/15 to-transparent',
    keySpec: { label: 'Accounts', value: 'Up to 50' },
    highlights: {
      en: [
        '100% White-label custom branding',
        'Master WHM admin control panel',
        'Free AutoSSL for every client',
        'Private nameservers & migration'
      ],
      bn: [
        '১০০% হোয়াইট-লেবেল ব্র্যান্ডিং',
        'মাস্টার WHM অ্যাডমিন প্যানেল',
        'সব ক্লায়েন্টের জন্য ফ্রি AutoSSL',
        'প্রাইভেট নেমসার্ভার ও মাইগ্রেশন'
      ],
      ar: [
        'علامة تجارية خاصة بالكامل',
        'لوحة تحكم WHM لإدارة العملاء',
        'شهادات SSL مجانية لكل حساب',
        'خوادم أسماء خاصة ونقل مجاني'
      ]
    }
  },
  {
    id: 'vps',
    title: {
      en: 'VPS Hosting',
      bn: 'ভিপিএস হোস্টিং',
      ar: 'خوادم VPS السحابية'
    },
    subBadge: 'Root Access',
    badge: {
      en: 'Dedicated Core',
      bn: 'ডেডিকেটেড কোর',
      ar: 'أنوية مخصصة'
    },
    desc: {
      en: 'Isolated KVM virtual servers with AMD EPYC cores, dedicated IPv4, and full root SSH access.',
      bn: 'AMD EPYC ডেডিকেটেড কোর, নিজস্ব IPv4 ও ফুল রুট অ্যাক্সেসসহ শক্তিশালী KVM VPS সার্ভার।',
      ar: 'خوادم KVM افتراضية مع معالجات AMD EPYC وعنوان IP مخصص وصلاحيات Root.'
    },
    baseUsdMonthly: 14.99,
    icon: Cpu,
    topBar: 'from-indigo-500 via-violet-500 to-purple-500',
    iconGradient: 'from-indigo-600 to-purple-600',
    badgeStyle:
      'bg-indigo-500/12 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300 border border-indigo-500/25',
    borderHover: 'hover:border-indigo-500 dark:hover:border-violet-400',
    shadowHover:
      'hover:shadow-[0_24px_50px_-14px_rgba(99,102,241,0.26)] dark:hover:shadow-[0_24px_54px_-14px_rgba(139,92,246,0.24)]',
    priceColor: 'text-indigo-600 dark:text-violet-400',
    ctaHover:
      'bg-slate-900 dark:bg-slate-800 text-white group-hover:bg-gradient-to-r group-hover:from-indigo-600 group-hover:to-purple-600 group-hover:shadow-md group-hover:shadow-indigo-500/25',
    glowBg: 'from-indigo-400/25 via-purple-500/15 to-transparent',
    keySpec: { label: 'Port Speed', value: '1 Gbps' },
    highlights: {
      en: [
        'AMD EPYC dedicated vCPU cores',
        'Full root SSH & KVM isolation',
        'Dedicated IPv4 address included',
        'Free CyberPanel / Hestia setup'
      ],
      bn: [
        'AMD EPYC ডেডিকেটেড প্রসেসর',
        'ফুল রুট SSH ও KVM আইসোলেশন',
        'নিজস্ব ডেডিকেটেড IPv4 অ্যাড্রেস',
        'ফ্রি CyberPanel / Hestia সেটআপ'
      ],
      ar: [
        'معالجات AMD EPYC مخصصة',
        'صلاحية Root SSH وعزل KVM',
        'عنوان IPv4 مخصص للخادم',
        'تثبيت CyberPanel/Hestia مجاناً'
      ]
    }
  },
  {
    id: 'cloud',
    title: {
      en: 'Cloud Hosting',
      bn: 'ক্লাউড হোস্টিং',
      ar: 'الاستضافة السحابية'
    },
    subBadge: 'Cloud NVMe',
    badge: {
      en: 'Ultra Fast',
      bn: 'আল্ট্রা ফাস্ট',
      ar: 'أداء سحابي'
    },
    desc: {
      en: 'High-availability NVMe cloud cluster with Imunify360 defense, DDoS shield & auto-scaling.',
      bn: 'উচ্চ ট্রাফিকের জন্য নিরাপদ NVMe ক্লাউড ক্লাস্টার, Imunify360 ও DDoS প্রটেকশন সুবিধা।',
      ar: 'بنية سحابية فائقة التوفر مع حماية Imunify360 وجدار DDoS وتوسيع تلقائي.'
    },
    baseUsdMonthly: 8.43,
    icon: Cloud,
    topBar: 'from-cyan-500 via-sky-500 to-blue-600',
    iconGradient: 'from-cyan-500 to-blue-600',
    badgeStyle:
      'bg-cyan-500/12 text-cyan-700 dark:bg-cyan-500/20 dark:text-cyan-300 border border-cyan-500/25',
    borderHover: 'hover:border-cyan-500 dark:hover:border-cyan-400',
    shadowHover:
      'hover:shadow-[0_24px_50px_-14px_rgba(6,182,212,0.26)] dark:hover:shadow-[0_24px_54px_-14px_rgba(34,211,238,0.24)]',
    priceColor: 'text-cyan-600 dark:text-cyan-400',
    ctaHover:
      'bg-slate-900 dark:bg-slate-800 text-white group-hover:bg-gradient-to-r group-hover:from-cyan-500 group-hover:to-blue-600 group-hover:shadow-md group-hover:shadow-cyan-500/25',
    glowBg: 'from-cyan-400/25 via-blue-500/15 to-transparent',
    keySpec: { label: 'Uptime SLA', value: '99.99%' },
    highlights: {
      en: [
        '100% redundant NVMe cloud stack',
        'Imunify360 & active DDoS shield',
        'cPanel, LiteSpeed & Multi-PHP',
        'Python, Node.js & Ruby supported'
      ],
      bn: [
        '১০০% NVMe ক্লাউড ইনফ্রাস্ট্রাকচার',
        'Imunify360 ও DDoS প্রটেকশন',
        'cPanel, LiteSpeed ও Multi-PHP',
        'Python, Node.js ও Ruby সাপোর্ট'
      ],
      ar: [
        'بنية سحابية NVMe بالكامل',
        'حماية Imunify360 و DDoS',
        'cPanel و LiteSpeed و Multi-PHP',
        'دعم Python و Node.js و Ruby'
      ]
    }
  }
];

export default function HomeTailoredHostingCategories({
  language,
  currency = 'BDT',
  currencySettings,
  setCurrentPage
}: HomeTailoredHostingCategoriesProps) {
  const isRtl = language === 'ar';
  const [mobileIndex, setMobileIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);

  const goToMobileSlide = (nextIdx: number) => {
    const total = HOSTING_CATEGORIES.length;
    const wrapped = (nextIdx + total) % total;
    setSlideDirection(nextIdx >= mobileIndex ? 1 : -1);
    setMobileIndex(wrapped);
  };

  const handleNextSlide = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    goToMobileSlide(mobileIndex + 1);
  };

  const handlePrevSlide = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    goToMobileSlide(mobileIndex - 1);
  };

  const formatMonthlyPrice = (usdPrice: number) => {
    let cur: Currency = currency;
    let rates: Record<string, number> = { USD: 1.0, BDT: 118.5, SAR: 3.75 };
    if (currencySettings) {
      rates = currencySettings.rates || rates;
      if (currencySettings.enabled && !currencySettings.enabled[cur]) {
        cur = currencySettings.defaultCurrency || 'USD';
      }
      if (currencySettings.enabled && !currencySettings.enabled[cur]) {
        const firstEnabled = (Object.keys(currencySettings.enabled) as Currency[]).find(
          (c) => currencySettings.enabled[c]
        );
        cur = firstEnabled || 'USD';
      }
    }
    const rate = rates[cur] ?? 1.0;
    const converted = usdPrice * rate;

    switch (cur) {
      case 'BDT':
        return `৳${Math.round(converted).toLocaleString()}`;
      case 'SAR':
        return `﷼${converted.toFixed(2)}`;
      case 'USD':
      default:
        return `$${converted.toFixed(2)}`;
    }
  };

  const handleOpenHostingCategory = (categoryId: 'bdix' | 'reseller' | 'vps' | 'cloud') => {
    try {
      localStorage.setItem('webzone_target_hosting_tab', categoryId);
    } catch {
      // Ignore storage errors
    }
    setCurrentPage('hosting');
    setTimeout(() => {
      const targetEl =
        document.getElementById('redesigned-packages') ||
        document.getElementById('redesigned-categories');
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 120);
  };

  const periodSuffix = language === 'bn' ? '/মাস' : language === 'ar' ? '/شهر' : '/mo';

  const renderHostingCard = (cat: HostingCategoryCardData, isMobileSlide = false) => {
    const Icon = cat.icon;
    const title = cat.title[language] || cat.title.en;
    const desc = cat.desc[language] || cat.desc.en;
    const badge = cat.badge[language] || cat.badge.en;
    const highlights = cat.highlights[language] || cat.highlights.en;

    return (
      <div
        onClick={() => handleOpenHostingCategory(cat.id)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleOpenHostingCategory(cat.id);
          }
        }}
        className={`group relative flex flex-col justify-between h-full rounded-2xl sm:rounded-[22px] overflow-hidden cursor-pointer text-start transition-all duration-300 ease-out ${
          isMobileSlide ? 'active:scale-[0.99]' : 'hover:-translate-y-2'
        } bg-white dark:bg-[#0e172a] border ${
          cat.isFeatured
            ? 'border-blue-500/70 dark:border-cyan-400/70 ring-1 ring-blue-500/20 dark:ring-cyan-400/20 shadow-[0_14px_34px_-12px_rgba(37,99,235,0.2)] dark:shadow-[0_16px_40px_-14px_rgba(6,182,212,0.2)]'
            : 'border-slate-200/90 dark:border-slate-800 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.08)] dark:shadow-[0_10px_28px_-14px_rgba(0,0,0,0.5)]'
        } ${cat.borderHover} ${cat.shadowHover}`}
      >
        {/* CHV Host-style Crisp Top Accent Bar */}
        <div
          className={`h-1.5 w-full bg-gradient-to-r ${cat.topBar} shrink-0`}
        />

        {/* CHV Host-style Diagonal Glossy Light Sweep on Hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/30 dark:via-cyan-300/10 to-transparent skew-x-[-18deg] z-20"
        />

        {/* Corner Radial Glow expanding gently on hover */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-12 -end-12 w-36 h-36 rounded-full bg-gradient-to-br ${cat.glowBg} blur-2xl opacity-45 group-hover:opacity-100 group-hover:scale-125 transition-all duration-500`}
        />

        {/* Corner Badge pinned to top-end corner */}
        <span
          className={`absolute top-1.5 end-0 z-20 px-3 py-1 rounded-es-xl text-[9px] font-black uppercase tracking-wider shadow-xs ${cat.badgeStyle}`}
        >
          {badge}
        </span>

        <div className={`relative z-10 ${isMobileSlide ? 'p-4 pt-8' : 'p-5 pt-8 sm:p-6 sm:pt-9'} flex flex-col justify-between h-full`}>
          <div className={isMobileSlide ? 'space-y-3.5' : 'space-y-4'}>
            {/* Logo + Title side-by-side on start side */}
            <div className="flex items-center gap-3 text-start">
              <div
                className={`${isMobileSlide ? 'w-11 h-11' : 'w-12 h-12 transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-3'} rounded-2xl bg-gradient-to-br ${cat.iconGradient} text-white flex items-center justify-center shadow-lg shrink-0`}
              >
                <Icon className={`${isMobileSlide ? 'w-5 h-5' : 'w-6 h-6'} stroke-[2.2]`} />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className={`${isMobileSlide ? 'text-[17px]' : 'text-base xl:text-[17px] group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors'} font-black font-display text-slate-900 dark:text-white tracking-tight leading-snug`}>
                  {title}
                </h3>
                <div className="flex flex-wrap items-center gap-1.5 mt-1">
                  <span className="text-[9.5px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700/70">
                    {cat.subBadge}
                  </span>
                  <span className="text-[9.5px] font-bold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-0.5">
                    <Zap className="w-3 h-3" />
                    {cat.keySpec.value}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed min-h-[38px]">
              {desc}
            </p>

            {/* Crisp CHV-Style Pricing Strip */}
            <div className="py-3 px-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800/90 group-hover:border-blue-500/25 dark:group-hover:border-cyan-500/25 transition-colors">
              <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-slate-400 block">
                {language === 'bn'
                  ? 'শুরু মাত্র'
                  : language === 'ar'
                  ? 'يبدأ من'
                  : 'Starting from'}
              </span>
              <div className="flex items-baseline gap-1 mt-0.5">
                <span
                  className={`text-2xl sm:text-[28px] font-black tabular-nums tracking-tight ${cat.priceColor}`}
                >
                  {formatMonthlyPrice(cat.baseUsdMonthly)}
                </span>
                <span className="text-xs font-bold text-slate-400">
                  {periodSuffix}
                </span>
              </div>
            </div>

            {/* Crisp Specs List */}
            <ul className="space-y-2 pt-1">
              {highlights.map((item, hIdx) => (
                <li
                  key={hIdx}
                  className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-200 font-medium leading-snug"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-105" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Full-width Action CTA */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleOpenHostingCategory(cat.id);
            }}
            className={`mt-6 w-full py-3 px-4 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all duration-300 cursor-pointer active:scale-[0.98] ${cat.ctaHover}`}
          >
            <span>
              {language === 'bn'
                ? 'প্যাকেজ দেখুন'
                : language === 'ar'
                ? 'عرض الباقات'
                : 'View Hosting Plans'}
            </span>
            <ArrowRight
              className={`w-3.5 h-3.5 transition-transform duration-300 ${
                isRtl
                  ? 'rotate-180 group-hover:-translate-x-1'
                  : 'group-hover:translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>
    );
  };

  const activeMobileCat = HOSTING_CATEGORIES[mobileIndex];

  return (
    <section
      id="homepage-tailored-hosting-categories"
      dir={isRtl ? 'rtl' : 'ltr'}
      className="relative w-full overflow-hidden py-12 sm:py-16 lg:py-20 bg-slate-50/80 dark:bg-[#070d1a] border-t border-slate-200/70 dark:border-slate-800/80"
    >
      {/* Subtle Background Ambient Mesh */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.06),transparent_60%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.08),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#8080800c_1px,transparent_1px),linear-gradient(to_bottom,#8080800c_1px,transparent_1px)] bg-[size:36px_36px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-7 md:mb-12 space-y-2.5 md:space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 dark:bg-cyan-500/10 border border-blue-500/20 dark:border-cyan-400/25 text-[11px] font-mono font-extrabold text-blue-700 dark:text-cyan-300 uppercase tracking-widest">
            <Server className="w-3.5 h-3.5" />
            <span>
              {language === 'bn'
                ? 'NVMe ক্লাউড ও BDIX সার্ভার'
                : language === 'ar'
                ? 'خوادم BDIX والسحابية'
                : 'NVMe Cloud & BDIX Infrastructure'}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-black font-display tracking-tight text-slate-900 dark:text-white leading-tight">
            {language === 'bn'
              ? 'বিশেষায়িত হোস্টিং ক্যাটাগরি'
              : language === 'ar'
              ? 'فئات الاستضافة المخصصة'
              : 'Tailored Hosting Categories'}
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {language === 'bn'
              ? 'আপনার ওয়েবসাইট, ই-কমার্স বা এজেন্সির জন্য সেরা স্পিড ও সিকিউরিটিযুক্ত হোস্টিং ক্যাটাগরি নির্বাচন করুন।'
              : language === 'ar'
              ? 'اختر فئة الاستضافة الأنسب لموقعك أو متجرك الإلكتروني مع أقصى سرعة وأمان.'
              : 'Choose the right hosting infrastructure built for ultra-fast speed, high uptime, and full scalability.'}
          </p>
        </div>

        {/* Mobile Mode (<md): CHV Host-Style Side-Sliding Carousel */}
        <div className="md:hidden">
          {/* Quick Category Switch Pills */}
          <div className="grid grid-cols-4 gap-1.5 p-1 mb-4 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 shadow-sm">
            {HOSTING_CATEGORIES.map((cat, idx) => {
              const isActive = idx === mobileIndex;
              const shortTab =
                cat.id === 'bdix'
                  ? 'BDIX'
                  : cat.id === 'reseller'
                  ? language === 'bn'
                    ? 'রিসেলার'
                    : language === 'ar'
                    ? 'موزع'
                    : 'Reseller'
                  : cat.id === 'vps'
                  ? 'VPS'
                  : language === 'bn'
                  ? 'ক্লাউড'
                  : language === 'ar'
                  ? 'سحابي'
                  : 'Cloud';
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => goToMobileSlide(idx)}
                  className={`relative py-2 px-1 rounded-xl text-[11px] font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="home-hosting-mobile-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className={`absolute inset-0 rounded-xl bg-gradient-to-r ${cat.topBar} shadow-sm`}
                    />
                  )}
                  <span className="relative z-10">{shortTab}</span>
                </button>
              );
            })}
          </div>

          {/* Slider Stage with Side Arrow Controls */}
          <div className="relative px-4">
            {/* Left Side Slide Arrow */}
            <button
              type="button"
              onClick={isRtl ? handleNextSlide : handlePrevSlide}
              aria-label={language === 'bn' ? 'আগের কার্ড দেখুন' : 'Previous hosting category'}
              className="absolute start-0 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-100 shadow-lg flex items-center justify-center cursor-pointer active:scale-90 hover:border-blue-500 dark:hover:border-cyan-400 transition"
            >
              {isRtl ? (
                <ChevronRight className="w-5 h-5" />
              ) : (
                <ChevronLeft className="w-5 h-5" />
              )}
            </button>

            {/* Right Side Slide Arrow */}
            <button
              type="button"
              onClick={isRtl ? handlePrevSlide : handleNextSlide}
              aria-label={language === 'bn' ? 'পরের কার্ড দেখুন' : 'Next hosting category'}
              className="absolute end-0 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-100 shadow-lg flex items-center justify-center cursor-pointer active:scale-90 hover:border-blue-500 dark:hover:border-cyan-400 transition"
            >
              {isRtl ? (
                <ChevronLeft className="w-5 h-5" />
              ) : (
                <ChevronRight className="w-5 h-5" />
              )}
            </button>

            {/* Animated Sliding Card Track */}
            <div className="overflow-hidden rounded-[22px] py-1">
              <AnimatePresence mode="wait" custom={slideDirection}>
                <motion.div
                  key={activeMobileCat.id}
                  custom={slideDirection}
                  initial={{
                    opacity: 0,
                    x: (isRtl ? -1 : 1) * slideDirection * 85,
                    scale: 0.96
                  }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{
                    opacity: 0,
                    x: (isRtl ? 1 : -1) * slideDirection * 85,
                    scale: 0.96
                  }}
                  transition={{
                    duration: 0.32,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.22}
                  onDragEnd={(_, info) => {
                    const threshold = 48;
                    if (info.offset.x < -threshold) {
                      isRtl ? handlePrevSlide() : handleNextSlide();
                    } else if (info.offset.x > threshold) {
                      isRtl ? handleNextSlide() : handlePrevSlide();
                    }
                  }}
                  className="touch-pan-y"
                >
                  {renderHostingCard(activeMobileCat, true)}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Pagination Dots & Slide Indicator */}
          <div className="mt-4 flex items-center justify-center gap-2">
            {HOSTING_CATEGORIES.map((cat, idx) => {
              const isActive = idx === mobileIndex;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => goToMobileSlide(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? `w-7 bg-gradient-to-r ${cat.topBar}`
                      : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
                  }`}
                />
              );
            })}
            <span className="ms-2 text-[10.5px] font-mono font-bold text-slate-500 dark:text-slate-400 tabular-nums">
              {mobileIndex + 1}/{HOSTING_CATEGORIES.length}
            </span>
          </div>
        </div>

        {/* Desktop & Tablet (md+): CHV Host-Inspired 4-Column Cards Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-stretch">
          {HOSTING_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.07,
                ease: [0.22, 1, 0.36, 1]
              }}
              className="h-full"
            >
              {renderHostingCard(cat, false)}
            </motion.div>
          ))}
        </div>

        {/* Subtle Bottom Trust & Browse Link */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-xs text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>
              {language === 'bn'
                ? 'ফ্রি SSL, ডেইলি ব্যাকআপ ও ৯৯.৯৯% আপটাইম গ্যারান্টি'
                : language === 'ar'
                ? 'شهادة SSL مجانية ونسخ احتياطي يومي وضمان 99.99%'
                : 'Free SSL, Daily Backups & 99.99% Uptime SLA'}
            </span>
          </span>
          <button
            type="button"
            onClick={() => {
              setCurrentPage('hosting');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 font-extrabold text-blue-600 dark:text-cyan-400 hover:underline cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {language === 'bn'
                ? 'সব হোস্টিং প্ল্যান তুলনা করুন'
                : language === 'ar'
                ? 'مقارنة جميع خطط الاستضافة'
                : 'Compare All Hosting Plans'}
            </span>
            <ArrowRight className={`w-3.5 h-3.5 ${isRtl ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>
    </section>
  );
}

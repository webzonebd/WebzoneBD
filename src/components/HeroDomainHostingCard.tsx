import React, { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Globe,
  Server,
  Sparkles,
  ArrowRight,
  RefreshCw,
  Check,
  Zap,
  Database,
  Cloud,
  Cpu,
  Layers,
  X,
  ShieldCheck,
  ExternalLink
} from 'lucide-react';
import { Language, Theme, Currency } from '../types';

interface HeroDomainHostingCardProps {
  language: Language;
  theme?: Theme;
  currency?: Currency;
  currencySettings?: any;
  setCurrentPage: (page: string) => void;
  triggerToast?: (msg: string) => void;
  layoutIdPrefix?: string;
}

const DOMAIN_EXTENSION_PRICES: Record<string, number> = {
  '.com': 10.99,
  '.net': 14.99,
  '.org': 13.99,
  '.info': 9.99,
  '.biz': 11.99,
  '.co': 19.99,
  '.ai': 59.99,
  '.dev': 14.99,
  '.com.bd': 10.25,
  '.bd': 12.80
};

const QUICK_TLDS = ['.com', '.net', '.org', '.com.bd', '.bd', '.ai'];

const TLD_META: Record<string, { tag: string; tagBn: string; tagAr: string; isHot?: boolean }> = {
  '.com': { tag: 'Global Business', tagBn: 'গ্লোবাল বিজনেস', tagAr: 'أعمال عالمية', isHot: true },
  '.net': { tag: 'Network & Tech', tagBn: 'নেটওয়ার্ক ও টেক', tagAr: 'شبكات وتقنية' },
  '.org': { tag: 'Organization', tagBn: 'অর্গানাইজেশন', tagAr: 'منظمات' },
  '.com.bd': { tag: 'BD Commercial', tagBn: 'অফিসিয়াল বিডি', tagAr: 'تجاري بنغلاديش', isHot: true },
  '.bd': { tag: 'BD Identity', tagBn: 'বিডি ডোমেন', tagAr: 'هوية بنغلاديش' },
  '.ai': { tag: 'AI & Startups', tagBn: 'এআই ও স্টার্টআপ', tagAr: 'ذكاء اصطناعي', isHot: true },
  '.dev': { tag: 'Developers', tagBn: 'ডেভেলপার', tagAr: 'مطورين' },
  '.co': { tag: 'Companies', tagBn: 'কোম্পানি ও ব্র্যান্ড', tagAr: 'شركات' },
  '.info': { tag: 'Information', tagBn: 'ইনফরমেশন', tagAr: 'معلومات' },
  '.biz': { tag: 'Commerce', tagBn: 'বিজনেস', tagAr: 'تجارة' }
};

export default function HeroDomainHostingCard({
  language,
  theme = 'dark',
  currency = 'BDT',
  currencySettings,
  setCurrentPage,
  triggerToast,
  layoutIdPrefix = 'desktop'
}: HeroDomainHostingCardProps) {
  const isLight = theme === 'light';
  const isRtl = language === 'ar';

  const [activeTab, setActiveTab] = useState<'domain' | 'hosting'>('domain');

  // Domain search states
  const [domainQuery, setDomainQuery] = useState('');
  const [selectedExt, setSelectedExt] = useState('.com');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [searchedDomain, setSearchedDomain] = useState('');
  const [addedItems, setAddedItems] = useState<Record<string, boolean>>({});
  const [primaryResult, setPrimaryResult] = useState<{
    domain: string;
    isAvailable: boolean;
    isPremium: boolean;
    priceUSD: number;
  } | null>(null);
  const [alternatives, setAlternatives] = useState<
    Array<{ domain: string; isAvailable: boolean; priceUSD: number }>
  >([]);

  // Hosting filter state
  const [hostingQuery, setHostingQuery] = useState('');

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const formatPrice = (usdPrice: number, ext?: string) => {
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
        if (ext === '.com.bd') return '৳1,200';
        if (ext === '.bd') return '৳1,500';
        return `৳${Math.round(converted).toLocaleString()}`;
      case 'SAR':
        return `﷼${converted.toFixed(2)}`;
      case 'USD':
      default:
        return `$${converted.toFixed(2)}`;
    }
  };

  const formatMonthly = (usdPrice: number) => {
    const suffix = language === 'bn' ? '/মাস' : language === 'ar' ? '/شهر' : '/mo';
    return `${formatPrice(usdPrice)}${suffix}`;
  };

  const t = {
    en: {
      liveLabel: 'Instant Setup',
      cardTitle: 'Domain & Hosting Search',
      cardSubtitle: 'Check availability or launch your cloud hosting in seconds.',
      tabDomain: 'Domain Search',
      tabHosting: 'Hosting Services',
      domainPlaceholder: 'Enter domain name (e.g. mybrand)',
      checkBtn: 'Check',
      checkingBtn: 'Checking',
      popularExt: 'Popular Extensions',
      available: 'Available!',
      taken: 'Already Taken',
      premium: 'Premium',
      register: 'Register',
      added: 'Redirecting...',
      altHeading: 'Alternative Options',
      inquire: 'Inquire',
      year: '/yr',
      quickHostingLabel: 'Quick Hosting Services',
      hostingSearchPlaceholder: 'Search BDIX, Cloud, VPS, Reseller, NVMe...',
      explorePlan: 'View Plans',
      allHostingBtn: 'All Hosting Plans',
      allDomainsBtn: 'Domain Pricing',
      noHostingMatch: 'No hosting category matched your search.',
      resetFilter: 'Reset search',
      clearResult: 'New search',
      sslNote: 'Free SSL • DNS Control • 24/7 Support'
    },
    bn: {
      liveLabel: 'তাৎক্ষণিক সেটআপ',
      cardTitle: 'ডোমেন ও হোস্টিং সার্চ',
      cardSubtitle: 'ডোমেন খালি আছে কিনা দেখুন অথবা পছন্দের হোস্টিং প্যাকেজ খুঁজুন।',
      tabDomain: 'ডোমেন সার্চ',
      tabHosting: 'হোস্টিং সার্ভিস',
      domainPlaceholder: 'ডোমেনের নাম লিখুন (যেমন: mybrand)',
      checkBtn: 'চেক করুন',
      checkingBtn: 'যাচাই চলছে',
      popularExt: 'জনপ্রিয় এক্সটেনশন',
      available: 'খালি আছে!',
      taken: 'ইতিমধ্যে নেওয়া',
      premium: 'প্রিমিয়াম',
      register: 'রেজিস্টার',
      added: 'যাওয়া হচ্ছে...',
      altHeading: 'বিকল্প ডোমেন সাজেশন',
      inquire: 'জানুন',
      year: '/বছর',
      quickHostingLabel: 'জনপ্রিয় হোস্টিং সার্ভিস',
      hostingSearchPlaceholder: 'BDIX, Cloud, VPS, Reseller খুঁজুন...',
      explorePlan: 'প্যাকেজ দেখুন',
      allHostingBtn: 'সব হোস্টিং প্ল্যান',
      allDomainsBtn: 'ডোমেন মূল্য তালিকা',
      noHostingMatch: 'আপনার সার্চের সাথে কোনো হোস্টিং মিলেনি।',
      resetFilter: 'রিসেট করুন',
      clearResult: 'নতুন সার্চ',
      sslNote: 'ফ্রি SSL • DNS কন্ট্রোল • ২৪/৭ সাপোর্ট'
    },
    ar: {
      liveLabel: 'تفعيل فوري',
      cardTitle: 'بحث النطاقات والاستضافة',
      cardSubtitle: 'تحقق من توفر النطاق أو اختر باقة الاستضافة السحابية المناسبة.',
      tabDomain: 'بحث النطاق',
      tabHosting: 'خدمات الاستضافة',
      domainPlaceholder: 'أدخل اسم النطاق (مثال: mybrand)',
      checkBtn: 'تحقق',
      checkingBtn: 'جاري الفحص',
      popularExt: 'الامتدادات الشائعة',
      available: 'متاح الآن!',
      taken: 'محجوز بالفعل',
      premium: 'متميز',
      register: 'سجل الآن',
      added: 'جاري التحويل...',
      altHeading: 'خيارات بديلة',
      inquire: 'استفسار',
      year: '/سنة',
      quickHostingLabel: 'خدمات الاستضافة السريعة',
      hostingSearchPlaceholder: 'ابحث عن BDIX أو VPS أو سحابية...',
      explorePlan: 'عرض الباقات',
      allHostingBtn: 'جميع خطط الاستضافة',
      allDomainsBtn: 'أسعار النطاقات',
      noHostingMatch: 'لا توجد باقة تطابق بحثك.',
      resetFilter: 'إعادة تعيين',
      clearResult: 'بحث جديد',
      sslNote: 'شهادة SSL مجانية • DNS • دعم 24/7'
    }
  }[language] || {
    liveLabel: 'Instant Setup',
    cardTitle: 'Domain & Hosting Search',
    cardSubtitle: 'Check availability or launch your cloud hosting in seconds.',
    tabDomain: 'Domain Search',
    tabHosting: 'Hosting Services',
    domainPlaceholder: 'Enter domain name (e.g. mybrand)',
    checkBtn: 'Check',
    checkingBtn: 'Checking',
    popularExt: 'Popular Extensions',
    available: 'Available!',
    taken: 'Already Taken',
    premium: 'Premium',
    register: 'Register',
    added: 'Redirecting...',
    altHeading: 'Alternative Options',
    inquire: 'Inquire',
    year: '/yr',
    quickHostingLabel: 'Quick Hosting Services',
    hostingSearchPlaceholder: 'Search BDIX, Cloud, VPS, Reseller, NVMe...',
    explorePlan: 'View Plans',
    allHostingBtn: 'All Hosting Plans',
    allDomainsBtn: 'Domain Pricing',
    noHostingMatch: 'No hosting category matched your search.',
    resetFilter: 'Reset search',
    clearResult: 'New search',
    sslNote: 'Free SSL • DNS Control • 24/7 Support'
  };

  const hostingCategories = useMemo(
    () => [
      {
        id: 'bdix',
        shortLabel: 'BDIX Hosting',
        title:
          language === 'bn'
            ? 'শেয়ার্ড BDIX হোস্টিং'
            : language === 'ar'
            ? 'استضافة BDIX'
            : 'Shared BDIX Hosting',
        badge: language === 'bn' ? '৫ms পিং' : language === 'ar' ? '5ms محلي' : '5ms Ping',
        spec:
          language === 'bn'
            ? 'NVMe SSD ও ফ্রি cPanel'
            : language === 'ar'
            ? 'أقراص NVMe و cPanel'
            : 'NVMe SSD & Free cPanel',
        priceUsd: 0.99,
        keywords: 'bdix shared cpanel nvme litespeed bangladesh fast cheap web hosting',
        icon: Database,
        gradient: 'from-sky-500 to-indigo-600',
        chipAccent: 'text-sky-600 dark:text-sky-400'
      },
      {
        id: 'cloud',
        shortLabel: 'Cloud Hosting',
        title:
          language === 'bn'
            ? 'ক্লাউড হোস্টিং'
            : language === 'ar'
            ? 'استضافة سحابية'
            : 'Cloud Hosting',
        badge: language === 'bn' ? 'অটো-স্কেল' : language === 'ar' ? 'توسع تلقائي' : 'Auto-Heal',
        spec:
          language === 'bn'
            ? 'DDoS শিল্ড ও LSCache'
            : language === 'ar'
            ? 'حماية DDoS و LSCache'
            : 'DDoS Shield & LSCache',
        priceUsd: 4.99,
        keywords: 'cloud hosting high speed cluster failover ssl ddos litespeed',
        icon: Cloud,
        gradient: 'from-cyan-500 to-blue-600',
        chipAccent: 'text-cyan-600 dark:text-cyan-400'
      },
      {
        id: 'vps',
        shortLabel: 'Cloud VPS',
        title:
          language === 'bn'
            ? 'ম্যানেজড ক্লাউড VPS'
            : language === 'ar'
            ? 'سيرفرات VPS'
            : 'Managed Cloud VPS',
        badge: language === 'bn' ? 'রুট অ্যাক্সেস' : language === 'ar' ? 'Root كامل' : 'Full Root',
        spec:
          language === 'bn'
            ? 'ডেডিকেটেড CPU ও IPv4'
            : language === 'ar'
            ? 'معالج مخصص و IPv4'
            : 'Dedicated CPU & IPv4',
        priceUsd: 14.99,
        keywords: 'vps server dedicated root ssh kvm ipv4 1gbps managed cloud',
        icon: Cpu,
        gradient: 'from-indigo-500 to-purple-600',
        chipAccent: 'text-violet-600 dark:text-violet-400'
      },
      {
        id: 'reseller',
        shortLabel: 'Reseller',
        title:
          language === 'bn'
            ? 'রিসেলার হোস্টিং'
            : language === 'ar'
            ? 'استضافة موزعين'
            : 'Reseller Hosting',
        badge: language === 'bn' ? 'WHM প্যানেল' : language === 'ar' ? 'لوحة WHM' : 'White-Label',
        spec:
          language === 'bn'
            ? 'প্রাইভেট DNS ও মাইগ্রেশন'
            : language === 'ar'
            ? 'DNS خاص ونقل مجاني'
            : 'Private DNS & WHM Admin',
        priceUsd: 11.99,
        keywords: 'reseller whm agency white label cpanel dns unlimited business',
        icon: Layers,
        gradient: 'from-emerald-500 to-teal-600',
        chipAccent: 'text-emerald-600 dark:text-emerald-400'
      }
    ],
    [language]
  );

  const filteredHosting = useMemo(() => {
    const q = hostingQuery.trim().toLowerCase();
    if (!q) return hostingCategories;
    return hostingCategories.filter(
      (cat) =>
        cat.title.toLowerCase().includes(q) ||
        cat.shortLabel.toLowerCase().includes(q) ||
        cat.spec.toLowerCase().includes(q) ||
        cat.keywords.includes(q)
    );
  }, [hostingCategories, hostingQuery]);

  const predictiveSuggestions = useMemo(() => {
    const raw = domainQuery.trim().toLowerCase().replace(/^(https?:\/\/)?(www\.)?/, '');
    if (!raw) return [];

    let namePart = raw;
    let extFilter = '';
    const dotIdx = raw.indexOf('.');
    if (dotIdx !== -1) {
      namePart = raw.substring(0, dotIdx).replace(/[^a-z0-9-]/g, '');
      extFilter = raw.substring(dotIdx);
    } else {
      namePart = raw.replace(/[^a-z0-9-]/g, '');
    }
    if (!namePart) return [];

    return Object.entries(DOMAIN_EXTENSION_PRICES)
      .filter(([ext]) => !extFilter || ext.startsWith(extFilter))
      .slice(0, 5)
      .map(([ext, priceUSD]) => {
        const meta = TLD_META[ext] || { tag: 'Domain', tagBn: 'ডোমেন', tagAr: 'نطاق' };
        return {
          fullDomain: `${namePart}${ext}`,
          namePart,
          ext,
          priceUSD,
          tag: language === 'bn' ? meta.tagBn : language === 'ar' ? meta.tagAr : meta.tag,
          isHot: meta.isHot
        };
      });
  }, [domainQuery, language]);

  const handleHostingJump = (categoryId: string) => {
    try {
      localStorage.setItem('webzone_target_hosting_tab', categoryId);
    } catch {
      // ignore storage errors
    }
    setCurrentPage('hosting');
    setTimeout(() => {
      const targetEl =
        document.getElementById('redesigned-packages') ||
        document.getElementById('redesigned-categories');
      if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
    }, 120);
  };

  const runDomainCheck = async (overrideName?: string, overrideExt?: string) => {
    const rawInput = (overrideName ?? domainQuery).trim().toLowerCase().replace(/^(https?:\/\/)?(www\.)?/, '');
    if (!rawInput) return;

    let domainName = rawInput;
    let extensionUsed = overrideExt ?? selectedExt;

    const extMatch = rawInput.match(/(\.[a-z]{2,3}(\.[a-z]{2})?)$/);
    if (extMatch) {
      extensionUsed = extMatch[1];
      domainName = rawInput.substring(0, rawInput.length - extensionUsed.length);
    }

    const sanitizedName = domainName.replace(/[^a-z0-9-]/g, '');
    if (!sanitizedName) {
      triggerToast?.(
        language === 'bn'
          ? 'দয়া করে সঠিক ইংরেজি ডোমেন নাম লিখুন।'
          : 'Please enter a valid domain name using letters and numbers.'
      );
      return;
    }

    setShowSuggestions(false);
    setIsSearching(true);
    setPrimaryResult(null);
    const fullDomain = `${sanitizedName}${extensionUsed}`;
    setSearchedDomain(fullDomain);

    let isAvailable = true;
    try {
      const res = await fetch('/api/check-domain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domain: fullDomain })
      });
      const data = await res.json();
      isAvailable = Boolean(data.isAvailable);
    } catch {
      const takenList = [
        'google',
        'facebook',
        'youtube',
        'github',
        'microsoft',
        'netflix',
        'amazon',
        'twitter',
        'instagram',
        'linkedin',
        'webzone',
        'webzonebd',
        'pro',
        'agency',
        'saudi'
      ];
      isAvailable = !takenList.includes(sanitizedName) && sanitizedName.length >= 3;
    }

    const isPremium = sanitizedName.length <= 4 && isAvailable;
    const basePrice = DOMAIN_EXTENSION_PRICES[extensionUsed] || 12.99;
    setPrimaryResult({
      domain: fullDomain,
      isAvailable,
      isPremium,
      priceUSD: isPremium ? basePrice * 8.5 : basePrice
    });

    const altExts = ['.net', '.org', '.com.bd', '.ai', '.dev']
      .filter((e) => e !== extensionUsed)
      .slice(0, 3);
    setAlternatives(
      altExts.map((ext) => ({
        domain: `${sanitizedName}${ext}`,
        isAvailable: true,
        priceUSD: DOMAIN_EXTENSION_PRICES[ext] || 14.99
      }))
    );

    setIsSearching(false);
  };

  const handleDomainSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runDomainCheck();
  };

  const handleRegister = (domain: string) => {
    const clean = domain.trim().toLowerCase();
    const dotIdx = clean.indexOf('.');
    const sld = dotIdx !== -1 ? clean.substring(0, dotIdx) : clean;
    const tld = dotIdx !== -1 ? clean.substring(dotIdx) : '.com';
    const whmcsUrl = `https://host.webzonebd.com/cart.php?a=add&domain=register&sld=${sld}&tld=${tld}`;

    setAddedItems((prev) => ({ ...prev, [domain]: true }));
    setTimeout(() => {
      window.location.href = whmcsUrl;
    }, 450);
  };

  const clearDomainResult = () => {
    setPrimaryResult(null);
    setAlternatives([]);
    setSearchedDomain('');
    setDomainQuery('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
      dir={isRtl ? 'rtl' : 'ltr'}
      className={`relative w-full text-start rounded-[22px] sm:rounded-[28px] overflow-visible transition-colors duration-300 ${
        isLight
          ? 'bg-white/95 border border-slate-200/90 shadow-[0_18px_48px_-14px_rgba(37,99,235,0.16)] lg:shadow-[0_24px_64px_-16px_rgba(37,99,235,0.16)]'
          : 'bg-slate-900/85 border border-slate-700/70 shadow-[0_18px_48px_-14px_rgba(0,0,0,0.6)] lg:shadow-[0_24px_64px_-16px_rgba(0,0,0,0.65)]'
      } backdrop-blur-2xl`}
    >
      {/* Top gradient accent hairline */}
      <div className="absolute top-0 inset-x-5 sm:inset-x-6 h-[3px] rounded-b-full bg-gradient-to-r from-blue-600 via-cyan-400 to-indigo-600 pointer-events-none" />

      {/* Subtle corner glow */}
      <div
        className={`absolute -top-12 -end-12 w-36 sm:w-40 h-36 sm:h-40 rounded-full blur-3xl pointer-events-none ${
          isLight ? 'bg-cyan-300/25' : 'bg-cyan-500/15'
        }`}
      />

      <div className="relative p-4 sm:p-5 xl:p-6 space-y-3.5 sm:space-y-4">
        {/* Card Header */}
        <div className="flex items-start justify-between gap-2.5 sm:gap-3">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 mb-1 sm:mb-1.5">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                {t.liveLabel}
              </span>
            </div>
            <h3 className="text-[17px] sm:text-lg xl:text-[21px] font-black font-display tracking-tight text-slate-900 dark:text-white leading-tight">
              {t.cardTitle}
            </h3>
            <p className="text-[11.5px] sm:text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              {t.cardSubtitle}
            </p>
          </div>
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/25 shrink-0">
            {activeTab === 'domain' ? (
              <Globe className="w-5 h-5" />
            ) : (
              <Server className="w-5 h-5" />
            )}
          </div>
        </div>

        {/* Segmented Tab Switcher */}
        <div
          className={`grid grid-cols-2 p-1 rounded-2xl border ${
            isLight
              ? 'bg-slate-100/90 border-slate-200/80'
              : 'bg-slate-950/70 border-slate-800'
          }`}
        >
          {(
            [
              { id: 'domain', label: t.tabDomain, Icon: Globe },
              { id: 'hosting', label: t.tabHosting, Icon: Server }
            ] as const
          ).map(({ id, label, Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`relative flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs xl:text-[13px] font-extrabold transition-colors cursor-pointer ${
                  active
                    ? 'text-white'
                    : isLight
                    ? 'text-slate-600 hover:text-slate-900'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={`hero-dh-tab-pill-${layoutIdPrefix}`}
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 shadow-md shadow-blue-500/25"
                  />
                )}
                <Icon className="w-4 h-4 relative z-10 shrink-0" />
                <span className="relative z-10 truncate">{label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'domain' ? (
            <motion.div
              key="domain-tab"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              {/* Domain Search Input */}
              <div ref={dropdownRef} className="relative z-30">
                <form
                  onSubmit={handleDomainSubmit}
                  className={`flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-1.5 p-2 sm:p-1.5 rounded-2xl border transition-all duration-200 ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 focus-within:bg-white focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10'
                      : 'bg-slate-950/85 border-slate-700/80 focus-within:border-cyan-400/70 focus-within:ring-4 focus-within:ring-cyan-500/10'
                  }`}
                >
                  <div className="flex-1 flex items-center min-w-0">
                    <div className="flex-1 flex items-center min-w-0 ps-1.5 sm:ps-2">
                      <Search className="w-4 h-4 text-slate-400 shrink-0" />
                      <input
                        type="text"
                        value={domainQuery}
                        onFocus={() => setShowSuggestions(true)}
                        onKeyDown={(e) => {
                          if (e.key === 'Escape') setShowSuggestions(false);
                        }}
                        onChange={(e) => {
                          setDomainQuery(e.target.value);
                          setShowSuggestions(true);
                        }}
                        placeholder={t.domainPlaceholder}
                        className="w-full min-w-0 bg-transparent border-0 outline-none focus:ring-0 px-2 sm:px-2.5 py-2 text-sm sm:text-[13px] font-semibold text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
                      />
                      {domainQuery && (
                        <button
                          type="button"
                          onClick={() => {
                            setDomainQuery('');
                            setShowSuggestions(false);
                          }}
                          className="p-1.5 sm:p-1 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {/* TLD selector */}
                    <div
                      className={`border-s px-2 py-1 shrink-0 ${
                        isLight ? 'border-slate-200' : 'border-slate-700/80'
                      }`}
                    >
                      <select
                        value={selectedExt}
                        onChange={(e) => setSelectedExt(e.target.value)}
                        className="bg-transparent text-xs font-black text-blue-600 dark:text-cyan-400 outline-none cursor-pointer"
                      >
                        {Object.keys(DOMAIN_EXTENSION_PRICES).map((ext) => (
                          <option
                            key={ext}
                            value={ext}
                            className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                          >
                            {ext}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSearching || !domainQuery.trim()}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 disabled:opacity-55 text-white text-[13px] sm:text-xs font-black flex items-center justify-center gap-1.5 shadow-md shadow-blue-500/20 cursor-pointer shrink-0 transition-transform active:scale-95"
                  >
                    {isSearching ? (
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Zap className="w-3.5 h-3.5 fill-white" />
                    )}
                    <span>{isSearching ? t.checkingBtn : t.checkBtn}</span>
                  </button>
                </form>

                {/* Predictive suggestions dropdown */}
                {showSuggestions && predictiveSuggestions.length > 0 && (
                  <div
                    className={`absolute inset-x-0 top-full mt-2 rounded-2xl border overflow-hidden shadow-2xl z-40 ${
                      isLight
                        ? 'bg-white border-slate-200'
                        : 'bg-slate-950/95 border-slate-700/80 backdrop-blur-xl'
                    }`}
                  >
                    <div className="p-1.5 space-y-0.5 max-h-56 overflow-y-auto">
                      {predictiveSuggestions.map((item) => (
                        <button
                          key={item.fullDomain}
                          type="button"
                          onClick={() => {
                            setDomainQuery(item.namePart);
                            setSelectedExt(item.ext);
                            runDomainCheck(item.namePart, item.ext);
                          }}
                          className={`w-full flex items-center justify-between px-3 py-2.5 sm:py-2 rounded-xl text-start transition cursor-pointer ${
                            isLight ? 'hover:bg-blue-50' : 'hover:bg-slate-800/80'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <Globe className="w-3.5 h-3.5 text-blue-500 dark:text-cyan-400 shrink-0" />
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="text-xs font-black font-mono text-slate-900 dark:text-white truncate">
                                  {item.fullDomain}
                                </span>
                                {item.isHot && (
                                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-600 dark:text-amber-400">
                                    HOT
                                  </span>
                                )}
                              </div>
                              <span className="text-[10px] text-slate-500 dark:text-slate-400 block">
                                {item.tag}
                              </span>
                            </div>
                          </div>
                          <span className="text-xs font-black font-mono text-emerald-600 dark:text-emerald-400 shrink-0">
                            {formatPrice(item.priceUSD, item.ext)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Live Result Panel OR Popular TLD Price Grid */}
              {isSearching ? (
                <div
                  className={`rounded-2xl border p-6 flex flex-col items-center justify-center gap-2 ${
                    isLight
                      ? 'bg-blue-50/60 border-blue-200/70'
                      : 'bg-slate-950/60 border-slate-800'
                  }`}
                >
                  <RefreshCw className="w-7 h-7 animate-spin text-blue-600 dark:text-cyan-400" />
                  <p className="text-xs font-bold text-slate-600 dark:text-slate-300 font-mono">
                    {searchedDomain} — {t.checkingBtn}...
                  </p>
                </div>
              ) : primaryResult ? (
                <div
                  className={`rounded-2xl border p-3.5 space-y-3 ${
                    isLight
                      ? 'bg-slate-50/90 border-slate-200'
                      : 'bg-slate-950/70 border-slate-800'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-sm font-black font-mono text-slate-900 dark:text-white truncate">
                          {primaryResult.domain}
                        </span>
                        <span
                          className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                            primaryResult.isAvailable
                              ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                              : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                          }`}
                        >
                          {primaryResult.isAvailable ? t.available : t.taken}
                        </span>
                        {primaryResult.isPremium && (
                          <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400">
                            {t.premium}
                          </span>
                        )}
                      </div>
                      {primaryResult.isAvailable && (
                        <div className="text-xs font-black text-blue-600 dark:text-cyan-400 mt-0.5">
                          {formatPrice(
                            primaryResult.priceUSD,
                            primaryResult.domain.includes('.')
                              ? primaryResult.domain.substring(primaryResult.domain.indexOf('.'))
                              : undefined
                          )}
                          <span className="text-[10px] font-medium text-slate-500 ms-0.5">
                            {t.year}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {primaryResult.isAvailable ? (
                        <button
                          type="button"
                          onClick={() => handleRegister(primaryResult.domain)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-black cursor-pointer transition flex items-center gap-1 ${
                            addedItems[primaryResult.domain]
                              ? 'bg-emerald-500 text-white'
                              : 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-sm hover:opacity-95'
                          }`}
                        >
                          {addedItems[primaryResult.domain] ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <ExternalLink className="w-3 h-3" />
                          )}
                          <span>
                            {addedItems[primaryResult.domain] ? t.added : t.register}
                          </span>
                        </button>
                      ) : (
                        <a
                          href="https://wa.me/8801864000005"
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-800 text-white hover:bg-slate-700"
                        >
                          {t.inquire}
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={clearDomainResult}
                        title={t.clearResult}
                        className={`p-1.5 rounded-lg border cursor-pointer transition ${
                          isLight
                            ? 'border-slate-200 text-slate-500 hover:bg-slate-200/70'
                            : 'border-slate-700 text-slate-400 hover:text-white'
                        }`}
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {alternatives.length > 0 && (
                    <div
                      className={`pt-2.5 border-t space-y-1.5 ${
                        isLight ? 'border-slate-200/80' : 'border-slate-800'
                      }`}
                    >
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                        {t.altHeading}
                      </span>
                      <div className="grid grid-cols-1 gap-1.5">
                        {alternatives.map((alt) => (
                          <div
                            key={alt.domain}
                            className={`flex items-center justify-between px-2.5 py-1.5 rounded-xl border text-xs ${
                              isLight
                                ? 'bg-white border-slate-200/80'
                                : 'bg-slate-900/80 border-slate-800'
                            }`}
                          >
                            <span className="font-mono font-bold text-slate-800 dark:text-slate-200 truncate">
                              {alt.domain}
                            </span>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                                {formatPrice(
                                  alt.priceUSD,
                                  alt.domain.substring(alt.domain.indexOf('.'))
                                )}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleRegister(alt.domain)}
                                className="px-2 py-0.5 rounded-lg bg-blue-600/10 hover:bg-blue-600 text-blue-600 hover:text-white dark:bg-cyan-500/15 dark:text-cyan-300 dark:hover:bg-cyan-500 dark:hover:text-slate-950 font-bold text-[10.5px] cursor-pointer transition"
                              >
                                {t.register}
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {t.popularExt}
                    </span>
                    <button
                      type="button"
                      onClick={() => setCurrentPage('domain')}
                      className="text-[11px] font-bold text-blue-600 dark:text-cyan-400 hover:underline flex items-center gap-0.5 cursor-pointer"
                    >
                      <span>{t.allDomainsBtn}</span>
                      <ArrowRight className={`w-3 h-3 ${isRtl ? 'rotate-180' : ''}`} />
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                    {QUICK_TLDS.map((ext) => {
                      const active = selectedExt === ext;
                      return (
                        <button
                          key={ext}
                          type="button"
                          onClick={() => setSelectedExt(ext)}
                          className={`p-2 sm:p-2.5 rounded-xl sm:rounded-2xl border text-center transition-all duration-200 cursor-pointer group ${
                            active
                              ? isLight
                                ? 'bg-blue-50 border-blue-500 shadow-sm'
                                : 'bg-cyan-500/15 border-cyan-400/70 shadow-sm'
                              : isLight
                              ? 'bg-slate-50/80 border-slate-200/80 hover:border-blue-300 hover:bg-blue-50/40'
                              : 'bg-slate-950/60 border-slate-800 hover:border-slate-600'
                          }`}
                        >
                          <div
                            className={`text-xs xl:text-[13px] font-black font-mono ${
                              active
                                ? 'text-blue-600 dark:text-cyan-300'
                                : 'text-slate-900 dark:text-white'
                            }`}
                          >
                            {ext}
                          </div>
                          <div className="text-[10px] sm:text-[10.5px] font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                            {formatPrice(DOMAIN_EXTENSION_PRICES[ext], ext)}
                            <span className="text-slate-400 font-normal">{t.year}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Quick Hosting Services Strip inside Domain tab */}
              <div
                className={`pt-3.5 border-t space-y-2.5 ${
                  isLight ? 'border-slate-200/80' : 'border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <Server className="w-3.5 h-3.5 text-blue-500 dark:text-cyan-400" />
                    <span>{t.quickHostingLabel}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveTab('hosting')}
                    className="text-[11px] font-bold text-blue-600 dark:text-cyan-400 hover:underline cursor-pointer"
                  >
                    {t.explorePlan}
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                  {hostingCategories.map((cat) => {
                    const Icon = cat.icon;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleHostingJump(cat.id)}
                        className={`flex items-center justify-between gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-2 rounded-xl border transition-all duration-200 cursor-pointer group ${
                          isLight
                            ? 'bg-slate-50/70 border-slate-200/80 hover:border-blue-400 hover:bg-white'
                            : 'bg-slate-950/55 border-slate-800/90 hover:border-cyan-500/50 hover:bg-slate-800/70'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                          <span
                            className={`w-7 h-7 rounded-lg bg-gradient-to-br ${cat.gradient} flex items-center justify-center text-white shrink-0 shadow-sm`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                          </span>
                          <div className="text-start min-w-0">
                            <div className="text-[11px] sm:text-[11.5px] font-extrabold text-slate-900 dark:text-white truncate">
                              {cat.shortLabel}
                            </div>
                            <div className={`text-[9.5px] sm:text-[10px] font-bold ${cat.chipAccent}`}>
                              {formatMonthly(cat.priceUsd)}
                            </div>
                          </div>
                        </div>
                        <ArrowRight
                          className={`hidden sm:block w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-transform shrink-0 ${
                            isRtl
                              ? 'rotate-180 group-hover:-translate-x-0.5'
                              : 'group-hover:translate-x-0.5'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="hosting-tab"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-3.5"
            >
              {/* Hosting filter/search box */}
              <div
                className={`flex items-center gap-2 px-3 py-1.5 rounded-2xl border transition-all ${
                  isLight
                    ? 'bg-slate-50 border-slate-200 focus-within:bg-white focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10'
                    : 'bg-slate-950/85 border-slate-700/80 focus-within:border-cyan-400/70 focus-within:ring-4 focus-within:ring-cyan-500/10'
                }`}
              >
                <Search className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type="text"
                  value={hostingQuery}
                  onChange={(e) => setHostingQuery(e.target.value)}
                  placeholder={t.hostingSearchPlaceholder}
                  className="w-full bg-transparent border-0 outline-none focus:ring-0 py-1.5 text-[13px] font-semibold text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
                />
                {hostingQuery && (
                  <button
                    type="button"
                    onClick={() => setHostingQuery('')}
                    className="p-1 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Hosting Category Grid */}
              {filteredHosting.length > 0 ? (
                <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                  {filteredHosting.map((cat) => {
                    const Icon = cat.icon;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleHostingJump(cat.id)}
                        className={`p-3 sm:p-3.5 rounded-xl sm:rounded-2xl border text-start transition-all duration-200 cursor-pointer group flex flex-col justify-between gap-2 sm:gap-2.5 hover:-translate-y-0.5 ${
                          isLight
                            ? 'bg-slate-50/75 border-slate-200/85 hover:bg-white hover:border-blue-400 hover:shadow-md'
                            : 'bg-slate-950/65 border-slate-800 hover:bg-slate-800/80 hover:border-cyan-500/50 hover:shadow-lg'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-1.5 sm:gap-2">
                          <span
                            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center text-white shadow-md shrink-0`}
                          >
                            <Icon className="w-4 h-4" />
                          </span>
                          <span
                            className={`text-[9px] sm:text-[9.5px] font-bold px-1.5 sm:px-2 py-0.5 rounded-full border shrink-0 ${
                              isLight
                                ? 'bg-white border-slate-200 text-slate-600'
                                : 'bg-slate-900 border-slate-700 text-slate-300'
                            }`}
                          >
                            {cat.badge}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <div className="text-[11.5px] sm:text-xs xl:text-[13px] font-black text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors leading-snug">
                            {cat.title}
                          </div>
                          <div className="text-[10px] sm:text-[10.5px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                            {cat.spec}
                          </div>
                        </div>
                        <div
                          className={`pt-2 border-t flex items-center justify-between ${
                            isLight ? 'border-slate-200/70' : 'border-slate-800'
                          }`}
                        >
                          <span className={`text-[11px] sm:text-xs font-black ${cat.chipAccent}`}>
                            {formatMonthly(cat.priceUsd)}
                          </span>
                          <ArrowRight
                            className={`w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-transform ${
                              isRtl
                                ? 'rotate-180 group-hover:-translate-x-0.5'
                                : 'group-hover:translate-x-0.5'
                            }`}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div
                  className={`rounded-2xl border p-6 text-center space-y-2 ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-600'
                      : 'bg-slate-950/60 border-slate-800 text-slate-400'
                  }`}
                >
                  <p className="text-xs font-semibold">{t.noHostingMatch}</p>
                  <button
                    type="button"
                    onClick={() => setHostingQuery('')}
                    className="text-xs font-black text-blue-600 dark:text-cyan-400 hover:underline cursor-pointer"
                  >
                    {t.resetFilter}
                  </button>
                </div>
              )}

              {/* Bottom CTA row */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setCurrentPage('hosting')}
                  className="py-2.5 px-2.5 sm:px-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white text-[11px] sm:text-xs font-black shadow-md shadow-blue-500/20 cursor-pointer flex items-center justify-center gap-1.5 transition whitespace-nowrap"
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{t.allHostingBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentPage('domain')}
                  className={`py-2.5 px-2.5 sm:px-3 rounded-xl border text-[11px] sm:text-xs font-extrabold cursor-pointer flex items-center justify-center gap-1.5 transition whitespace-nowrap ${
                    isLight
                      ? 'bg-slate-100 hover:bg-slate-200/80 border-slate-200 text-slate-800'
                      : 'bg-slate-800/80 hover:bg-slate-700 border-slate-700 text-slate-100'
                  }`}
                >
                  <Globe className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{t.allDomainsBtn}</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Subtle Footer Trust Strip */}
        <div
          className={`flex flex-wrap items-center justify-center gap-1.5 pt-2 border-t text-[10px] sm:text-[10.5px] font-semibold text-center ${
            isLight
              ? 'border-slate-100 text-slate-500'
              : 'border-slate-800/80 text-slate-400'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
          <span>{t.sslNote}</span>
        </div>
      </div>
    </motion.div>
  );
}

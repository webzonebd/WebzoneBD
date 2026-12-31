import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MessageCircle,
  Sparkles,
  Star
} from 'lucide-react';
import { Currency, Language, Theme } from '../types';
import { tailoredCategoriesList } from './Services';
import { catalogServicesData, CatalogService } from './ServicesData';

interface TailoredServiceCategoriesProps {
  language: Language;
  theme?: Theme;
  currency?: Currency;
  currencySettings?: any;
  setCurrentPage: (page: string) => void;
}

const MEDIUM_CARD_ACCENTS: Record<
  string,
  {
    surface: string;
    borderHover: string;
    iconBg: string;
    badge: string;
    titleHover: string;
    count: string;
    popupBorder: string;
    popupGlow: string;
    popupTopBar: string;
    checkColor: string;
    ctaBg: string;
  }
> = {
  'website-development': {
    surface: 'from-cyan-500/20 via-[#1e3354]/78 to-[#192b49]/85',
    borderHover: 'hover:border-cyan-300/70',
    iconBg: 'bg-cyan-400/20 text-cyan-200 ring-1 ring-cyan-300/35',
    badge: 'bg-cyan-400/20 text-cyan-100 border border-cyan-300/40',
    titleHover: 'group-hover:text-cyan-200',
    count: 'text-cyan-200',
    popupBorder: 'border-cyan-300/40',
    popupGlow: 'from-cyan-400/18 via-transparent to-blue-500/12',
    popupTopBar: 'from-cyan-400 via-sky-300 to-blue-500',
    checkColor: 'text-cyan-300',
    ctaBg: 'from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950'
  },
  ecommerce: {
    surface: 'from-emerald-500/20 via-[#1e3354]/78 to-[#192b49]/85',
    borderHover: 'hover:border-emerald-300/70',
    iconBg: 'bg-emerald-400/20 text-emerald-200 ring-1 ring-emerald-300/35',
    badge: 'bg-emerald-400/20 text-emerald-100 border border-emerald-300/40',
    titleHover: 'group-hover:text-emerald-200',
    count: 'text-emerald-200',
    popupBorder: 'border-emerald-300/40',
    popupGlow: 'from-emerald-400/18 via-transparent to-teal-500/12',
    popupTopBar: 'from-emerald-400 via-teal-300 to-cyan-500',
    checkColor: 'text-emerald-300',
    ctaBg: 'from-emerald-400 to-teal-500 hover:from-emerald-300 hover:to-teal-400 text-slate-950'
  },
  'digital-marketing': {
    surface: 'from-purple-500/20 via-[#1e3354]/78 to-[#192b49]/85',
    borderHover: 'hover:border-purple-300/70',
    iconBg: 'bg-purple-400/20 text-purple-200 ring-1 ring-purple-300/35',
    badge: 'bg-purple-400/20 text-purple-100 border border-purple-300/40',
    titleHover: 'group-hover:text-purple-200',
    count: 'text-purple-200',
    popupBorder: 'border-purple-300/40',
    popupGlow: 'from-purple-400/18 via-transparent to-fuchsia-500/12',
    popupTopBar: 'from-purple-400 via-fuchsia-300 to-pink-500',
    checkColor: 'text-purple-300',
    ctaBg: 'from-purple-400 to-fuchsia-500 hover:from-purple-300 hover:to-fuchsia-400 text-slate-950'
  },
  'google-business': {
    surface: 'from-amber-500/20 via-[#1e3354]/78 to-[#192b49]/85',
    borderHover: 'hover:border-amber-300/70',
    iconBg: 'bg-amber-400/20 text-amber-200 ring-1 ring-amber-300/35',
    badge: 'bg-amber-400/20 text-amber-100 border border-amber-300/40',
    titleHover: 'group-hover:text-amber-200',
    count: 'text-amber-200',
    popupBorder: 'border-amber-300/40',
    popupGlow: 'from-amber-400/18 via-transparent to-orange-500/12',
    popupTopBar: 'from-amber-400 via-yellow-300 to-orange-400',
    checkColor: 'text-amber-300',
    ctaBg: 'from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950'
  },
  'business-software': {
    surface: 'from-indigo-400/20 via-[#1e3354]/78 to-[#192b49]/85',
    borderHover: 'hover:border-indigo-300/70',
    iconBg: 'bg-indigo-400/20 text-indigo-200 ring-1 ring-indigo-300/35',
    badge: 'bg-indigo-400/20 text-indigo-100 border border-indigo-300/40',
    titleHover: 'group-hover:text-indigo-200',
    count: 'text-indigo-200',
    popupBorder: 'border-indigo-300/40',
    popupGlow: 'from-indigo-400/18 via-transparent to-blue-500/12',
    popupTopBar: 'from-indigo-400 via-blue-300 to-cyan-400',
    checkColor: 'text-indigo-300',
    ctaBg: 'from-indigo-400 to-blue-400 hover:from-indigo-300 hover:to-blue-300 text-slate-950'
  },
  'mobile-app-development': {
    surface: 'from-sky-400/20 via-[#1e3354]/78 to-[#192b49]/85',
    borderHover: 'hover:border-sky-300/70',
    iconBg: 'bg-sky-400/20 text-sky-200 ring-1 ring-sky-300/35',
    badge: 'bg-sky-400/20 text-sky-100 border border-sky-300/40',
    titleHover: 'group-hover:text-sky-200',
    count: 'text-sky-200',
    popupBorder: 'border-sky-300/40',
    popupGlow: 'from-sky-400/18 via-transparent to-cyan-500/12',
    popupTopBar: 'from-sky-400 via-cyan-300 to-blue-500',
    checkColor: 'text-sky-300',
    ctaBg: 'from-sky-400 to-cyan-400 hover:from-sky-300 hover:to-cyan-300 text-slate-950'
  },
  'graphic-design': {
    surface: 'from-rose-500/20 via-[#1e3354]/78 to-[#192b49]/85',
    borderHover: 'hover:border-rose-300/70',
    iconBg: 'bg-rose-400/20 text-rose-200 ring-1 ring-rose-300/35',
    badge: 'bg-rose-400/20 text-rose-100 border border-rose-300/40',
    titleHover: 'group-hover:text-rose-200',
    count: 'text-rose-200',
    popupBorder: 'border-rose-300/40',
    popupGlow: 'from-rose-400/18 via-transparent to-pink-500/12',
    popupTopBar: 'from-rose-400 via-pink-300 to-fuchsia-400',
    checkColor: 'text-rose-300',
    ctaBg: 'from-rose-400 to-pink-400 hover:from-rose-300 hover:to-pink-300 text-slate-950'
  },
  'whmcs-solutions': {
    surface: 'from-violet-500/20 via-[#1e3354]/78 to-[#192b49]/85',
    borderHover: 'hover:border-violet-300/70',
    iconBg: 'bg-violet-400/20 text-violet-200 ring-1 ring-violet-300/35',
    badge: 'bg-violet-400/20 text-violet-100 border border-violet-300/40',
    titleHover: 'group-hover:text-violet-200',
    count: 'text-violet-200',
    popupBorder: 'border-violet-300/40',
    popupGlow: 'from-violet-400/18 via-transparent to-indigo-500/12',
    popupTopBar: 'from-violet-400 via-indigo-300 to-purple-400',
    checkColor: 'text-violet-300',
    ctaBg: 'from-violet-400 to-indigo-400 hover:from-violet-300 hover:to-indigo-300 text-slate-950'
  }
};

const CATEGORY_CATALOG_MAP: Record<string, string[]> = {
  'website-development': ['website-development', 'news-portal', 'wordpress-services', 'custom-development'],
  ecommerce: ['ecommerce'],
  'digital-marketing': ['digital-marketing'],
  'google-business': ['google-business'],
  'business-software': ['business-software', 'school-management', 'custom-development'],
  'mobile-app-development': ['mobile-app-development'],
  'graphic-design': ['graphic-design'],
  'whmcs-solutions': ['whmcs-solutions', 'hosting-services']
};

interface HighlightSet {
  items: { en: string; bn: string; ar: string }[];
  delivery: { en: string; bn: string; ar: string };
}

const CATEGORY_HIGHLIGHTS: Record<string, HighlightSet> = {
  'website-development': {
    items: [
      { en: 'Custom Responsive Business & Agency Sites', bn: 'কাস্টম রেসপন্সিভ বিজনেস ও এজেন্সি ওয়েবসাইট', ar: 'مواقع شركات ووكالات متجاوبة بالكامل' },
      { en: 'News Portals, Blogs & WordPress Builds', bn: 'নিউজ পোর্টাল, ব্লগ ও ওয়ার্ডপ্রেস ডেভেলপমেন্ট', ar: 'بوابات إخبارية ومدونات ومواقع ووردبريس' },
      { en: 'Technical SEO & 95+ Speed Optimization', bn: 'টেকনিক্যাল SEO ও ৯৫+ পেইজ স্পিড অপ্টিমাইজেশন', ar: 'تهيئة SEO تقنية وسرعة تحميل عالية' },
      { en: 'Secure Admin Panel & Dedicated Support', bn: 'সুরক্ষিত অ্যাডমিন প্যানেল ও ডেডিকেটেড সাপোর্ট', ar: 'لوحة تحكم آمنة ودعم فني مخصص' }
    ],
    delivery: { en: '5–14 Days', bn: '৫–১৪ দিন', ar: '5–14 يوماً' }
  },
  ecommerce: {
    items: [
      { en: 'bKash, Nagad, SSLCommerz & Card Checkout', bn: 'বিকাশ, নগদ, SSLCommerz ও কার্ড পেমেন্ট', ar: 'تكامل بوابات الدفع التلقائي والبطاقات' },
      { en: 'Inventory, Coupon & Order Tracking Engine', bn: 'ইনভেন্টরি, কুপন ও অর্ডার ট্র্যাকিং সিস্টেম', ar: 'إدارة المخزون والكوبونات وتتبع الطلبات' },
      { en: 'Auto PDF Invoice & SMS Order Alerts', bn: 'অটো পিডিএফ ইনভয়েস ও SMS অর্ডার নোটিফিকেশন', ar: 'فواتير تلقائية وإشعارات SMS للعملاء' },
      { en: 'Mobile-First High-Conversion Storefront', bn: 'মোবাইল-ফার্স্ট হাই-কনভার্শন অনলাইন স্টোর', ar: 'واجهة متجر سريعة مهيأة للمبيعات' }
    ],
    delivery: { en: '7–14 Days', bn: '৭–১৪ দিন', ar: '7–14 يوماً' }
  },
  'digital-marketing': {
    items: [
      { en: 'Facebook / Meta & Instagram Lead Campaigns', bn: 'ফেসবুক/মেটা ও ইনস্টাগ্রাম লিড ক্যাম্পেইন', ar: 'حملات إعلانات ميتا وإنستغرام المستهدفة' },
      { en: 'Google Search Ads (PPC) & YouTube Promo', bn: 'গুগল সার্চ অ্যাডস (PPC) ও ইউটিউব প্রমোশন', ar: 'إعلانات بحث جوجل وترويج يوتيوب' },
      { en: 'Pixel, Conversion API & Analytics Setup', bn: 'পিক্সেল, কনভার্সন API ও অ্যানালিটিক্স সেটআপ', ar: 'إعداد البيكسل وتتبع التحويلات والتحليلات' },
      { en: 'Monthly Growth Reports & ROAS Scaling', bn: 'মাসিক গ্রোথ রিপোর্ট ও আরওএএস স্কেলিং', ar: 'تقارير أداء شهرية ومضاعفة العائد' }
    ],
    delivery: { en: '2–5 Days Setup', bn: '২–৫ দিন সেটআপ', ar: 'إعداد خلال 2–5 أيام' }
  },
  'google-business': {
    items: [
      { en: 'Verified Google Business Profile Creation', bn: 'ভেরিফাইড গুগল বিজনেস প্রোফাইল তৈরি', ar: 'إنشاء وتوثيق ملف نشاط جوجل التجاري' },
      { en: 'Google Maps Local SEO #1 Rank Boost', bn: 'গুগল ম্যাপে লোকাল SEO ও শীর্ষ র্যাংকিং', ar: 'تحسين ترتيب النشاط في خرائط جوجل' },
      { en: 'Local Citations, Categories & Photo Kit', bn: 'লোকাল সাইটেশন, ক্যাটাগরি ও ফটো অপ্টিমাইজেশন', ar: 'إعداد الفئات والصور والإشارات المحلية' },
      { en: '5-Star Customer Review Growth Strategy', bn: '৫-স্টার কাস্টমার রিভিউ বৃদ্ধির কৌশল', ar: 'استراتيجية زيادة تقييمات العملاء' }
    ],
    delivery: { en: '3–7 Days', bn: '৩–৭ দিন', ar: '3–7 أيام' }
  },
  'business-software': {
    items: [
      { en: 'Retail POS, Barcode & Billing Software', bn: 'রিটেইল POS, বারকোড ও বিলিং সফটওয়্যার', ar: 'أنظمة نقاط البيع والباركود والفوترة' },
      { en: 'School, Hospital & HR Management ERP', bn: 'স্কুল, হাসপাতাল ও এইচআর ম্যানেজমেন্ট ERP', ar: 'أنظمة إدارة المدارس والموارد البشرية ERP' },
      { en: 'Inventory, Profit/Loss & Auto Reports', bn: 'ইনভেন্টরি, লাভ-ক্ষতি ও অটো রিপোর্ট', ar: 'تقارير الأرباح والمخزون الآلية' },
      { en: 'Multi-Branch Cloud Access & Role Security', bn: 'মাল্টি-ব্রাঞ্চ ক্লাউড অ্যাক্সেস ও রোল সিকিউরিটি', ar: 'صلاحيات متعددة الفروع وحماية سحابية' }
    ],
    delivery: { en: '10–30 Days', bn: '১০–৩০ দিন', ar: '10–30 يوماً' }
  },
  'mobile-app-development': {
    items: [
      { en: 'Android & iOS Cross-Platform (Flutter)', bn: 'অ্যান্ড্রয়েড ও আইওএস ক্রস-প্ল্যাটফর্ম (Flutter)', ar: 'تطبيقات أندرويد وآيفون عبر Flutter' },
      { en: 'Firebase Auth, Push Alerts & Realtime Sync', bn: 'ফায়ারবেস অথ, পুশ নোটিফিকেশন ও রিয়েলটাইম সিঙ্ক', ar: 'إشعارات فورية ومزامنة بيانات حية' },
      { en: 'Admin Dashboard & REST API Integration', bn: 'অ্যাডমিন ড্যাশবোর্ড ও REST API ইন্টিগ্রেশন', ar: 'لوحة تحكم إدارية وربط API متكامل' },
      { en: 'Google Play & Apple App Store Launch', bn: 'প্লে স্টোর ও অ্যাপ স্টোর পাবলিশ সাপোর্ট', ar: 'دعم النشر في متاجر التطبيقات' }
    ],
    delivery: { en: '15–30 Days', bn: '১৫–৩০ দিন', ar: '15–30 يوماً' }
  },
  'graphic-design': {
    items: [
      { en: 'Unique Vector Logo & Brand Identity Kit', bn: 'ইউনিক ভেক্টর লোগো ও ব্র্যান্ড আইডেন্টিটি কিট', ar: 'شعارات احترافية وهوية بصرية متكاملة' },
      { en: 'UI/UX Wireframes & High-Converting Mockups', bn: 'UI/UX ওয়্যারফ্রেম ও হাই-কনভার্শন মকআপ', ar: 'تصميم واجهات مستخدم عالية الجودة' },
      { en: 'Social Media Banners, Ads & Print Assets', bn: 'সোশ্যাল মিডিয়া ব্যানার, অ্যাডস ও প্রিন্ট ডিজাইন', ar: 'تصاميم إعلانية للسوشيال ميديا والمطبوعات' },
      { en: 'Editable Source Files & Brand Guide', bn: 'এডিটেবল সোর্স ফাইল ও ব্র্যান্ড গাইড', ar: 'ملفات مصدر قابلة للتعديل ودليل هوية' }
    ],
    delivery: { en: '2–7 Days', bn: '২–৭ দিন', ar: '2–7 أيام' }
  },
  'whmcs-solutions': {
    items: [
      { en: 'Complete WHMCS Billing & Automation Setup', bn: 'সম্পূর্ণ WHMCS বিলিং ও অটোমেশন সেটআপ', ar: 'إعداد وأتمتة نظام الفوترة WHMCS' },
      { en: 'bKash, Nagad & Global Gateway Modules', bn: 'বিকাশ, নগদ ও গ্লোবাল পেমেন্ট গেটওয়ে মডিউল', ar: 'ربط بوابات الدفع المحلية والعالمية' },
      { en: 'cPanel / WHM & Cloud VPS Server Setup', bn: 'cPanel / WHM ও ক্লাউড VPS সার্ভার সেটআপ', ar: 'إعداد خوادم cPanel/WHM و VPS' },
      { en: 'Security Hardening, SSL & Migration Help', bn: 'সিকিউরিটি হার্ডেনিং, SSL ও মাইগ্রেশন সাপোর্ট', ar: 'تأمين الخوادم ونقل المواقع بسلاسة' }
    ],
    delivery: { en: '2–5 Days', bn: '২–৫ দিন', ar: '2–5 أيام' }
  }
};

export default function TailoredServiceCategories({
  language,
  currency = 'BDT',
  currencySettings,
  setCurrentPage
}: TailoredServiceCategoriesProps) {
  const isRtl = language === 'ar';
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const formatUsdPrice = (usdAmount: number) => {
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
    const rate = rates[cur] ?? (cur === 'BDT' ? 118.5 : cur === 'SAR' ? 3.75 : 1);
    const converted = Math.round(usdAmount * rate);
    if (cur === 'BDT') {
      return `৳${converted.toLocaleString(language === 'bn' ? 'bn-BD' : 'en-US')}`;
    }
    if (cur === 'SAR') {
      return `﷼${converted.toLocaleString()}`;
    }
    return `$${converted.toLocaleString()}`;
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const openPopup = (id: string) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setHoveredId(id);
  };

  const scheduleClosePopup = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setHoveredId(null);
    }, 110);
  };

  const getMatchingServices = (catId: string): CatalogService[] => {
    const allowed = CATEGORY_CATALOG_MAP[catId] || [catId];
    return catalogServicesData.filter((srv) => allowed.includes(srv.category)).slice(0, 3);
  };

  const handleCategoryClick = (categoryId: string) => {
    setHoveredId(null);
    try {
      if (categoryId === 'google-business') {
        localStorage.setItem('webzone_target_services_tab', 'google-business');
      } else {
        localStorage.setItem('webzone_target_services_tab', 'catalog');
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }
    setCurrentPage('services');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWhatsAppInquiry = (e: React.MouseEvent, title: string) => {
    e.stopPropagation();
    const message = encodeURIComponent(
      language === 'bn'
        ? `হ্যালো WebzoneBD! আমি "${title}" সার্ভিস সম্পর্কে বিস্তারিত জানতে চাই।`
        : `Hello WebzoneBD! I would like to inquire about "${title}".`
    );
    window.open(`https://wa.me/8801864000005?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="homepage-tailored-service-categories"
      dir={isRtl ? 'rtl' : 'ltr'}
      className="relative w-full overflow-x-clip py-8 sm:py-10 md:py-12 lg:py-14 border-y border-sky-300/25 bg-gradient-to-br from-[#1f3b63] via-[#2b4d82] to-[#1d4269] text-white"
    >
      {/* Layered Medium Gradient Mesh & Ambient Glows clipped inside their own backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(56,189,248,0.22),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(34,211,238,0.20),transparent_55%),radial-gradient(ellipse_at_center,rgba(129,140,248,0.18),transparent_65%)]" />
        <div className="absolute -top-24 start-10 w-72 h-72 rounded-full bg-sky-400/22 blur-[100px]" />
        <div className="absolute -bottom-24 end-10 w-80 h-80 rounded-full bg-cyan-400/20 blur-[110px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6 md:space-y-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 border-b border-sky-200/25 pb-4 md:pb-5">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/25 text-[11px] font-mono font-bold text-cyan-300 uppercase tracking-widest mb-2.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {language === 'bn'
                  ? 'বিশেষায়িত ডিজিটাল সার্ভিসসমূহ'
                  : language === 'ar'
                  ? 'خدمات رقمية متخصصة'
                  : 'Specialized Digital Solutions'}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping inline-block shrink-0" />
              <h3 className="text-xl sm:text-2xl md:text-[28px] font-black font-display text-white tracking-tight leading-tight">
                {language === 'bn'
                  ? 'টেইলর্ড ও বিশেষায়িত সার্ভিস ক্যাটাগরি'
                  : language === 'ar'
                  ? 'الفئات المصممة خصيصاً لاحتياجاتك'
                  : 'Tailored Service Categories'}
              </h3>
            </div>

            <p className="text-xs md:text-sm text-slate-300/90 mt-1.5 max-w-2xl leading-relaxed">
              {language === 'bn'
                ? 'ডেস্কটপে যেকোনো কার্ডে মাউস রাখলে সার্ভিসের বিস্তারিত পপআপ দেখতে পাবেন এবং ক্লিক করলে সার্ভিস পেজে চলে যাবেন।'
                : language === 'ar'
                ? 'مرّر المؤشر فوق أي بطاقة لعرض تفاصيل الخدمات، وانقر للانتقال إلى صفحة الخدمات.'
                : 'Hover any card on desktop to preview included services, or click to open the Services page.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setCurrentPage('services');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-400 text-cyan-200 hover:text-slate-950 border border-cyan-400/30 text-xs md:text-[13px] font-bold transition-all cursor-pointer group shrink-0 shadow-sm"
          >
            <span>
              {language === 'bn'
                ? 'সব ক্যাটাগরি ব্রাউজ করুন'
                : language === 'ar'
                ? 'تصفح جميع الفئات'
                : 'Browse All Categories'}
            </span>
            <ArrowRight
              className={`w-3.5 h-3.5 transition-transform ${
                isRtl ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* Responsive Grid of Tailored Service Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {tailoredCategoriesList.map((cat, idx) => {
            const IconComp = cat.icon;
            const accent =
              MEDIUM_CARD_ACCENTS[cat.id] ?? MEDIUM_CARD_ACCENTS['website-development'];
            const isHovered = hoveredId === cat.id;

            // Open popup toward center of the 4-col grid so it never clips off edges
            const colIndex = idx % 4;
            const opensTowardEnd = colIndex < 2;
            const isBottomRow = idx >= 4;

            const matchingServices = getMatchingServices(cat.id);
            const highlightSet = CATEGORY_HIGHLIGHTS[cat.id] ?? CATEGORY_HIGHLIGHTS['website-development'];
            const titleText =
              language === 'bn' ? cat.titleBn : language === 'ar' ? cat.titleAr : cat.title;
            const descText =
              language === 'bn' ? cat.descBn : language === 'ar' ? cat.descAr : cat.desc;
            const countText = language === 'bn' ? cat.countBn : cat.count;
            const badgeText = language === 'bn' ? cat.badgeBn : cat.badge;
            const startPriceText = formatUsdPrice(
              (cat as typeof cat & { startingPriceUsd?: number }).startingPriceUsd ??
                (Number(String(cat.startingPrice).replace(/[^0-9.]/g, '')) || 0)
            );

            return (
              <div
                key={cat.id}
                onMouseEnter={() => openPopup(cat.id)}
                onMouseLeave={scheduleClosePopup}
                className={`relative ${isHovered ? 'z-40' : 'z-10'}`}
              >
                {/* Category Card */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => handleCategoryClick(cat.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCategoryClick(cat.id);
                    }
                  }}
                  className={`relative h-full group rounded-2xl sm:rounded-3xl overflow-hidden p-5 pt-8 sm:p-6 sm:pt-9 bg-gradient-to-b ${accent.surface} backdrop-blur-md border border-sky-200/25 ${accent.borderHover} transition-all duration-300 hover:-translate-y-1.5 shadow-lg shadow-slate-900/35 hover:shadow-2xl hover:shadow-sky-950/45 cursor-pointer flex flex-col justify-between text-start`}
                >
                  {/* Corner Badge pinned flush to top-end corner */}
                  <span
                    className={`absolute top-0 end-0 z-20 px-3 py-1 rounded-es-xl text-[9.5px] font-black tracking-wide uppercase border-t-0 border-e-0 ${accent.badge}`}
                  >
                    {badgeText}
                  </span>

                  <div>
                    {/* Top Row: Icon + Title side-by-side */}
                    <div className="flex items-center gap-3 text-start mb-3">
                      <div
                        className={`p-2.5 sm:p-3 rounded-2xl ${accent.iconBg} group-hover:scale-110 transition-transform shrink-0`}
                      >
                        <IconComp className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <h4
                          className={`text-sm sm:text-base font-black text-white ${accent.titleHover} transition-colors leading-snug`}
                        >
                          {titleText}
                        </h4>
                        <span className={`inline-block text-[11px] font-bold ${accent.count}`}>
                          {countText}
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-slate-100/90 line-clamp-2 leading-relaxed">
                      {descText}
                    </p>

                    {/* Tech & Feature Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-3.5">
                      {cat.tags.map((tag, tagIdx) => (
                        <span
                          key={tagIdx}
                          className="px-2 py-0.5 rounded-lg text-[10px] font-semibold bg-white/12 text-slate-100 border border-white/15"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Action Strip */}
                  <div className="pt-5 mt-4 border-t border-white/15 flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[10px] text-sky-200/80 block uppercase font-bold tracking-wider">
                        {language === 'bn'
                          ? 'শুরু মাত্র'
                          : language === 'ar'
                          ? 'يبدأ من'
                          : 'Starting at'}
                      </span>
                      <span className="text-xs sm:text-sm font-black text-white">
                        {startPriceText}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={(e) => handleWhatsAppInquiry(e, cat.title)}
                        title="WhatsApp Inquiry"
                        className="p-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500 text-emerald-300 hover:text-white border border-emerald-400/25 transition-all cursor-pointer"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </button>
                      <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/10 group-hover:bg-cyan-400 text-white group-hover:text-slate-950 border border-white/10 group-hover:border-cyan-300 text-xs font-bold transition-all">
                        <span>
                          {language === 'bn'
                            ? 'দেখুন'
                            : language === 'ar'
                            ? 'استكشف'
                            : 'Explore'}
                        </span>
                        <ArrowRight
                          className={`w-3.5 h-3.5 transition-transform ${
                            isRtl
                              ? 'rotate-180 group-hover:-translate-x-1'
                              : 'group-hover:translate-x-1'
                          }`}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Desktop Hover Details Popup */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{
                        opacity: 0,
                        scale: 0.96,
                        x: opensTowardEnd ? (isRtl ? 10 : -10) : isRtl ? -10 : 10
                      }}
                      animate={{ opacity: 1, scale: 1, x: 0 }}
                      exit={{
                        opacity: 0,
                        scale: 0.97,
                        x: opensTowardEnd ? (isRtl ? 8 : -8) : isRtl ? -8 : 8
                      }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      onMouseEnter={() => openPopup(cat.id)}
                      onMouseLeave={scheduleClosePopup}
                      onClick={() => handleCategoryClick(cat.id)}
                      className={`hidden lg:flex flex-col absolute z-50 w-[335px] xl:w-[360px] rounded-3xl bg-[#0c192e]/96 backdrop-blur-2xl border ${accent.popupBorder} shadow-[0_28px_72px_rgba(3,10,24,0.72)] overflow-hidden cursor-pointer text-start ${
                        opensTowardEnd
                          ? 'start-[calc(100%+12px)]'
                          : 'end-[calc(100%+12px)]'
                      } ${isBottomRow ? 'bottom-0' : 'top-0'}`}
                    >
                      {/* Invisible hover bridge so moving mouse into popup stays open */}
                      <div
                        className={`hidden lg:block absolute top-0 bottom-0 w-4 ${
                          opensTowardEnd ? '-start-4' : '-end-4'
                        }`}
                      />

                      {/* Accent Top Bar & Soft Glow */}
                      <div
                        className={`h-1 w-full bg-gradient-to-r ${accent.popupTopBar} shrink-0`}
                      />
                      <div
                        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accent.popupGlow}`}
                      />

                      <div className="relative p-5 space-y-4">
                        {/* Popup Header */}
                        <div className="flex items-start gap-3">
                          <div className={`p-2.5 rounded-2xl shrink-0 ${accent.iconBg}`}>
                            <IconComp className="w-5 h-5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span
                                className={`px-2 py-0.5 rounded-full text-[9.5px] font-black uppercase tracking-wider ${accent.badge}`}
                              >
                                {badgeText}
                              </span>
                              <span className={`text-[11px] font-bold ${accent.count}`}>
                                {countText}
                              </span>
                            </div>
                            <h5 className="text-[15px] font-black text-white leading-snug mt-1">
                              {titleText}
                            </h5>
                          </div>
                        </div>

                        {/* Full Description */}
                        <p className="text-[12.5px] text-slate-200/90 leading-relaxed">
                          {descText}
                        </p>

                        {/* Included Services / Highlights */}
                        <div className="space-y-2 pt-1">
                          <div className="flex items-center justify-between text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
                            <span>
                              {language === 'bn'
                                ? 'এই ক্যাটাগরিতে যা থাকছে'
                                : language === 'ar'
                                ? 'أبرز الخدمات المشمولة'
                                : 'Included Services'}
                            </span>
                            <span className="inline-flex items-center gap-1 text-slate-300 normal-case font-semibold">
                              <Clock className="w-3 h-3" />
                              {language === 'bn'
                                ? highlightSet.delivery.bn
                                : language === 'ar'
                                ? highlightSet.delivery.ar
                                : highlightSet.delivery.en}
                            </span>
                          </div>

                          <ul className="space-y-1.5">
                            {highlightSet.items.map((item, hIdx) => (
                              <li
                                key={hIdx}
                                className="flex items-start gap-2 text-[12px] text-slate-100 leading-snug"
                              >
                                <CheckCircle2
                                  className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${accent.checkColor}`}
                                />
                                <span>
                                  {language === 'bn'
                                    ? item.bn
                                    : language === 'ar'
                                    ? item.ar
                                    : item.en}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Matching Featured Services from Catalog (when available) */}
                        {matchingServices.length > 0 && (
                          <div className="pt-2.5 border-t border-white/10 space-y-1.5">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                              {language === 'bn'
                                ? 'জনপ্রিয় প্যাকেজসমূহ'
                                : language === 'ar'
                                ? 'الباقات الأكثر طلباً'
                                : 'Popular Services'}
                            </span>
                            <div className="space-y-1.5">
                              {matchingServices.map((srv) => (
                                <div
                                  key={srv.id}
                                  className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-white/[0.06] border border-white/10"
                                >
                                  <div className="min-w-0">
                                    <div className="text-[11.5px] font-bold text-white truncate">
                                      {language === 'bn'
                                        ? srv.titleBn
                                        : language === 'ar'
                                        ? srv.titleAr
                                        : srv.title}
                                    </div>
                                    <div className="flex items-center gap-2 text-[10px] text-slate-300/80">
                                      <span className="inline-flex items-center gap-0.5 text-amber-300 font-semibold">
                                        <Star className="w-2.5 h-2.5 fill-amber-300" />
                                        {srv.rating}
                                      </span>
                                      <span>
                                        {srv.deliveryDays}{' '}
                                        {language === 'bn'
                                          ? 'দিন'
                                          : language === 'ar'
                                          ? 'يوم'
                                          : 'days'}
                                      </span>
                                    </div>
                                  </div>
                                  <span className="text-[11.5px] font-black text-emerald-300 shrink-0 tabular-nums">
                                    {formatUsdPrice(srv.startingPrice)}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Popup Footer CTA */}
                        <div className="pt-3 border-t border-white/12 flex items-center justify-between gap-3">
                          <div>
                            <span className="text-[9.5px] uppercase tracking-wider font-bold text-slate-400 block">
                              {language === 'bn'
                                ? 'শুরু মাত্র'
                                : language === 'ar'
                                ? 'يبدأ من'
                                : 'Starting at'}
                            </span>
                            <span className="text-sm font-black text-white">
                              {startPriceText}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCategoryClick(cat.id);
                            }}
                            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r ${accent.ctaBg} text-xs font-black shadow-lg transition-all active:scale-95 cursor-pointer shrink-0`}
                          >
                            <span>
                              {language === 'bn'
                                ? 'সার্ভিস পেজে যান'
                                : language === 'ar'
                                ? 'صفحة الخدمات'
                                : 'Go to Services'}
                            </span>
                            <ArrowRight
                              className={`w-3.5 h-3.5 ${isRtl ? 'rotate-180' : ''}`}
                            />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

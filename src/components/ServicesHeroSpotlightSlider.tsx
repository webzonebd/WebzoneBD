import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Globe,
  GraduationCap,
  MapPin,
  Search,
  Sliders,
  TrendingUp,
  X
} from 'lucide-react';
import { Language, Theme } from '../types';
import heroWebDevImg from '../assets/images/hero_web_dev_slide_1798708455460.jpg';
import heroGoogleBizImg from '../assets/images/hero_google_business_slide_1798708455726.jpg';
import heroGrowthImg from '../assets/images/hero_business_growth_slide_1798708455906.jpg';
import heroSchoolImg from '../assets/images/hero_school_mgmt_slide_1798708455100.jpg';

export type HeroSpotlightSlideId =
  | 'digital-web-dev'
  | 'google-business'
  | 'growth-package'
  | 'school-management';

interface SpotlightSlide {
  id: HeroSpotlightSlideId;
  indexLabel: string;
  image: string;
  icon: React.ComponentType<{ className?: string }>;
  startingPriceUsd: number;
  accentText: string;
  accentBorder: string;
  accentGlow: string;
  ctaClass: string;
  progressBarClass: string;
  fallbackGradient: string;
  kicker: { en: string; bn: string; ar: string };
  title: { en: string; bn: string; ar: string };
  shortTitle: { en: string; bn: string; ar: string };
  subtitle: { en: string; bn: string; ar: string };
  delivery: { en: string; bn: string; ar: string };
  highlights: { en: string[]; bn: string[]; ar: string[] };
  ctaLabel: { en: string; bn: string; ar: string };
}

const SLIDE_DURATION_MS = 5500;

const SPOTLIGHT_SLIDES: SpotlightSlide[] = [
  {
    id: 'digital-web-dev',
    indexLabel: '01',
    image: heroWebDevImg,
    icon: Globe,
    startingPriceUsd: 99,
    accentText: 'text-blue-600 dark:text-sky-300',
    accentBorder: 'border-blue-500/35 dark:border-sky-400/35',
    accentGlow:
      'bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.16),transparent_60%),radial-gradient(ellipse_at_bottom_left,rgba(14,165,233,0.12),transparent_55%)] dark:bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.2),transparent_58%),radial-gradient(ellipse_at_bottom_left,rgba(37,99,235,0.16),transparent_55%)]',
    ctaClass:
      'bg-blue-600 hover:bg-blue-700 text-white shadow-sm shadow-blue-600/20',
    progressBarClass: 'bg-blue-600 dark:bg-sky-400',
    fallbackGradient: 'from-slate-900 via-blue-950 to-sky-900',
    kicker: {
      en: 'Custom Engineering',
      bn: 'কাস্টম ওয়েব ডেভেলপমেন্ট',
      ar: 'تطوير الويب المتقدم'
    },
    title: {
      en: 'Digital Web Development',
      bn: 'ডিজিটাল ওয়েব ডেভেলপমেন্ট',
      ar: 'تطوير المواقع الرقمية'
    },
    shortTitle: {
      en: 'Web Development',
      bn: 'ওয়েব ডেভেলপমেন্ট',
      ar: 'تطوير المواقع'
    },
    subtitle: {
      en: 'Fast, responsive business websites, e-commerce stores, and custom web apps engineered for conversion and clean SEO.',
      bn: 'ব্যবসা, ই-কমার্স ও স্টার্টআপের জন্য ফাস্ট, রেসপন্সিভ এবং SEO-বান্ধব কাস্টম ওয়েবসাইট ও ওয়েব অ্যাপ্লিকেশন।',
      ar: 'مواقع أعمال ومتاجر إلكترونية وتطبيقات ويب سريعة ومتجاوبة ومهيأة لمحركات البحث.'
    },
    delivery: {
      en: '5–14 Days',
      bn: '৫–১৪ দিন',
      ar: '5–14 يوماً'
    },
    highlights: {
      en: [
        'Custom React, Next.js, Laravel & WordPress builds',
        'Mobile-first UI, SSL & speed optimization',
        'Admin dashboard & payment gateway setup'
      ],
      bn: [
        'কাস্টম React, Next.js, Laravel ও WordPress সলিউশন',
        'মোবাইল-ফার্স্ট ডিজাইন, SSL ও স্পিড অপ্টিমাইজেশন',
        'অ্যাডমিন ড্যাশবোর্ড ও পেমেন্ট গেটওয়ে ইন্টিগ্রেশন'
      ],
      ar: [
        'تطوير مخصص عبر React و Next.js و Laravel و WordPress',
        'تصميم متجاوب وسرعة تحميل عالية مع شهادة SSL',
        'لوحة تحكم إدارية وتكامل بوابات الدفع'
      ]
    },
    ctaLabel: {
      en: 'Explore Web Packages',
      bn: 'ওয়েব প্যাকেজ দেখুন',
      ar: 'استعراض باقات الويب'
    }
  },
  {
    id: 'google-business',
    indexLabel: '02',
    image: heroGoogleBizImg,
    icon: MapPin,
    startingPriceUsd: 29,
    accentText: 'text-amber-700 dark:text-amber-300',
    accentBorder: 'border-amber-500/35 dark:border-amber-400/35',
    accentGlow:
      'bg-[radial-gradient(ellipse_at_top_right,rgba(245,158,11,0.16),transparent_60%),radial-gradient(ellipse_at_bottom_left,rgba(217,119,6,0.10),transparent_55%)] dark:bg-[radial-gradient(ellipse_at_top_right,rgba(251,191,36,0.18),transparent_58%),radial-gradient(ellipse_at_bottom_left,rgba(245,158,11,0.14),transparent_55%)]',
    ctaClass:
      'bg-amber-600 hover:bg-amber-700 text-white shadow-sm shadow-amber-600/20',
    progressBarClass: 'bg-amber-600 dark:bg-amber-400',
    fallbackGradient: 'from-slate-900 via-amber-950 to-stone-900',
    kicker: {
      en: 'Local Search & Maps',
      bn: 'লোকাল সার্চ ও ম্যাপস',
      ar: 'الظهور المحلي والخرائط'
    },
    title: {
      en: 'Google Business Setup',
      bn: 'গুগল বিজনেস সেটআপ',
      ar: 'إعداد ملف نشاط جوجل'
    },
    shortTitle: {
      en: 'Google Business',
      bn: 'গুগল বিজনেস',
      ar: 'نشاط جوجل'
    },
    subtitle: {
      en: 'Get your business verified on Google Maps, optimize local search ranking, and attract nearby customers every day.',
      bn: 'গুগল ম্যাপে আপনার ব্যবসা ভেরিফাই করুন, লোকাল সার্চে টপ র‍্যাংক পান এবং কাছাকাছি কাস্টমারদের কল ও ভিজিট বাড়ান।',
      ar: 'وثّق نشاطك على خرائط جوجل وحسّن ظهورك المحلي لجذب العملاء القريبين يومياً.'
    },
    delivery: {
      en: '3–7 Days',
      bn: '৩–৭ দিন',
      ar: '3–7 أيام'
    },
    highlights: {
      en: [
        'Verified Google Business Profile & pin accuracy',
        'Local SEO categories, photos & service area',
        'Review growth kit & ongoing suspension help'
      ],
      bn: [
        'ভেরিফাইড গুগল বিজনেস প্রোফাইল ও সঠিক লোকেশন পিন',
        'লোকাল SEO ক্যাটাগরি, ফটো ও সার্ভিস এরিয়া সেটআপ',
        'রিভিউ বাড়ানোর গাইড ও প্রোফাইল সাপোর্ট'
      ],
      ar: [
        'توثيق كامل للملف وتحديد الموقع الجغرافي بدقة',
        'تحسين الفئات والصور ونطاق الخدمة لنتائج البحث',
        'استراتيجية زيادة التقييمات ودعم فني مستمر'
      ]
    },
    ctaLabel: {
      en: 'Explore Setup Plans',
      bn: 'সেটআপ প্ল্যান দেখুন',
      ar: 'عرض خطط الإعداد'
    }
  },
  {
    id: 'growth-package',
    indexLabel: '03',
    image: heroGrowthImg,
    icon: TrendingUp,
    startingPriceUsd: 79,
    accentText: 'text-indigo-700 dark:text-indigo-300',
    accentBorder: 'border-indigo-500/35 dark:border-indigo-400/35',
    accentGlow:
      'bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.16),transparent_60%),radial-gradient(ellipse_at_bottom_left,rgba(124,58,237,0.11),transparent_55%)] dark:bg-[radial-gradient(ellipse_at_top_right,rgba(129,140,248,0.22),transparent_58%),radial-gradient(ellipse_at_bottom_left,rgba(99,102,241,0.15),transparent_55%)]',
    ctaClass:
      'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm shadow-indigo-600/20',
    progressBarClass: 'bg-indigo-600 dark:bg-indigo-400',
    fallbackGradient: 'from-slate-900 via-indigo-950 to-violet-950',
    kicker: {
      en: 'Performance Marketing',
      bn: 'পারফরম্যান্স মার্কেটিং',
      ar: 'التسويق والنمو الرقمي'
    },
    title: {
      en: 'Business Growth Packages',
      bn: 'বিজনেস গ্রোথ প্যাকেজস',
      ar: 'باقات نمو الأعمال'
    },
    shortTitle: {
      en: 'Growth Packages',
      bn: 'গ্রোথ প্যাকেজস',
      ar: 'باقات النمو'
    },
    subtitle: {
      en: 'Bundled Meta & Google ads management, tracking pixel setup, creative banners, and monthly lead optimization.',
      bn: 'ফেসবুক ও গুগল অ্যাডস, পিক্সেল ও কনভার্সন ট্র্যাকিং, ব্যানার ডিজাইন এবং মাসিক সেলস গ্রোথ অপ্টিমাইজেশন একসাথে।',
      ar: 'حزم متكاملة لإدارة إعلانات ميتا وجوجل وإعداد التتبع وتصاميم الحملات لتحسين المبيعات.'
    },
    delivery: {
      en: '2–5 Days Launch',
      bn: '২–৫ দিনে চালু',
      ar: 'إطلاق خلال 2–5 أيام'
    },
    highlights: {
      en: [
        'Meta & Google Search ad campaign setup',
        'Conversion API, Pixel & funnel analytics',
        'Monthly ROI reporting & campaign scaling'
      ],
      bn: [
        'মেটা (ফেসবুক) ও গুগল সার্চ অ্যাড ক্যাম্পেইন সেটআপ',
        'কনভার্সন API, পিক্সেল ও অ্যানালিটিক্স ট্র্যাকিং',
        'মাসিক রিপোর্ট ও বাজেট-বান্ধব সেলস স্কেলিং'
      ],
      ar: [
        'إعداد وإدارة حملات ميتا وإعلانات بحث جوجل',
        'ربط Conversion API والبيكسل وتحليلات القمع',
        'تقارير أداء شهرية وتحسين العائد على الإنفاق'
      ]
    },
    ctaLabel: {
      en: 'View Growth Packages',
      bn: 'গ্রোথ প্যাকেজ দেখুন',
      ar: 'عرض باقات النمو'
    }
  },
  {
    id: 'school-management',
    indexLabel: '04',
    image: heroSchoolImg,
    icon: GraduationCap,
    startingPriceUsd: 249,
    accentText: 'text-emerald-700 dark:text-emerald-300',
    accentBorder: 'border-emerald-500/35 dark:border-emerald-400/35',
    accentGlow:
      'bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.16),transparent_60%),radial-gradient(ellipse_at_bottom_left,rgba(14,165,233,0.10),transparent_55%)] dark:bg-[radial-gradient(ellipse_at_top_right,rgba(52,211,153,0.18),transparent_58%),radial-gradient(ellipse_at_bottom_left,rgba(16,185,129,0.14),transparent_55%)]',
    ctaClass:
      'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm shadow-emerald-600/20',
    progressBarClass: 'bg-emerald-600 dark:bg-emerald-400',
    fallbackGradient: 'from-slate-900 via-emerald-950 to-teal-900',
    kicker: {
      en: 'Education ERP System',
      bn: 'এডুকেশন ERP সিস্টেম',
      ar: 'نظام إدارة التعليم'
    },
    title: {
      en: 'School Management',
      bn: 'স্কুল ম্যানেজমেন্ট সিস্টেম',
      ar: 'إدارة المدارس الذكية'
    },
    shortTitle: {
      en: 'School Management',
      bn: 'স্কুল ম্যানেজমেন্ট',
      ar: 'إدارة المدارس'
    },
    subtitle: {
      en: 'Unified campus software with student, teacher & parent portals, automated fee collection, attendance, and PDF result cards.',
      bn: 'শিক্ষার্থী, শিক্ষক ও অভিভাবক পোর্টাল, ডিজিটাল হাজিরা, অনলাইন ফি সংগ্রহ ও অটো PDF রেজাল্ট কার্ডসহ পূর্ণাঙ্গ সফটওয়্যার।',
      ar: 'منصة تعليمية شاملة ببوابات للطلاب والمعلمين وأولياء الأمور وتحصيل الرسوم وإصدار الشهادات.'
    },
    delivery: {
      en: '14–20 Days',
      bn: '১৪–২০ দিন',
      ar: '14–20 يوماً'
    },
    highlights: {
      en: [
        'Student, teacher, admin & parent dashboards',
        'bKash / SSL tuition fee bills & SMS alerts',
        'Exam routine, grading & auto PDF mark sheets'
      ],
      bn: [
        'শিক্ষার্থী, শিক্ষক, অ্যাডমিন ও অভিভাবক ড্যাশবোর্ড',
        'বিকাশ/SSL অনলাইন বেতন বিল ও অটো SMS অ্যালার্ট',
        'পরীক্ষার রুটিন, গ্রেডিং ও অটো PDF রেজাল্ট শিট'
      ],
      ar: [
        'لوحات تحكم منفصلة للطلاب والمعلمين والإدارة',
        'تحصيل الرسوم إلكترونياً وإشعارات SMS تلقائية',
        'جداول الاختبارات ورصد الدرجات وإصدار PDF'
      ]
    },
    ctaLabel: {
      en: 'Explore School ERP',
      bn: 'স্কুল সফটওয়্যার দেখুন',
      ar: 'استعراض نظام المدارس'
    }
  }
];

interface ServicesHeroSpotlightSliderProps {
  language: Language;
  theme?: Theme;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  formatPrice: (usdAmount: number) => string;
  onSelectSlide: (slideId: HeroSpotlightSlideId) => void;
  onOpenEstimator: () => void;
}

export default function ServicesHeroSpotlightSlider({
  language,
  searchQuery,
  setSearchQuery,
  formatPrice,
  onSelectSlide,
  onOpenEstimator
}: ServicesHeroSpotlightSliderProps) {
  const isRtl = language === 'ar';
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const searchInputRef = useRef<HTMLInputElement>(null);

  const langKey: 'en' | 'bn' | 'ar' =
    language === 'bn' ? 'bn' : language === 'ar' ? 'ar' : 'en';

  const activeSlide = SPOTLIGHT_SLIDES[activeIndex];
  const SlideIcon = activeSlide.icon;

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = setInterval(() => {
      setSlideDirection(1);
      setActiveIndex((prev) => (prev + 1) % SPOTLIGHT_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [isPaused, prefersReducedMotion, activeIndex]);

  const goToSlide = (nextIdx: number) => {
    const total = SPOTLIGHT_SLIDES.length;
    const wrapped = (nextIdx + total) % total;
    setSlideDirection(nextIdx >= activeIndex ? 1 : -1);
    setActiveIndex(wrapped);
  };

  const handleNext = () => goToSlide(activeIndex + 1);
  const handlePrev = () => goToSlide(activeIndex - 1);

  const quickSearchTopics = [
    { label: language === 'bn' ? 'ওয়েবসাইট' : language === 'ar' ? 'المواقع' : 'Web', query: 'Web' },
    { label: language === 'bn' ? 'ই-কমার্স' : language === 'ar' ? 'المتاجر' : 'E-Commerce', query: 'Ecommerce' },
    { label: language === 'bn' ? 'গুগল ম্যাপ' : language === 'ar' ? 'خرائط جوجل' : 'Google Maps', query: 'Google' },
    { label: language === 'bn' ? 'স্কুল সফটওয়্যার' : language === 'ar' ? 'المدارس' : 'School', query: 'School' },
    { label: language === 'bn' ? 'মার্কেটিং' : language === 'ar' ? 'التسويق' : 'Marketing', query: 'Marketing' }
  ];

  return (
    <motion.section
      dir={isRtl ? 'rtl' : 'ltr'}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative max-w-[1360px] mx-auto rounded-3xl overflow-hidden border border-slate-200/90 dark:border-white/10 bg-gradient-to-br from-slate-50 via-white to-sky-50/70 dark:from-[#081122] dark:via-[#0b172c] dark:to-[#0f213d] shadow-[0_24px_60px_-28px_rgba(15,23,42,0.16)] dark:shadow-[0_28px_72px_-24px_rgba(0,0,0,0.65)]"
    >
      {/* Smart Architectural Background Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.035)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_100%)]"
      />
      <motion.div
        key={`glow-${activeSlide.id}`}
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`pointer-events-none absolute inset-0 ${activeSlide.accentGlow}`}
      />

      <div className="relative z-10 p-5 sm:p-8 lg:p-10 space-y-6 lg:space-y-7">
        {/* Top Row: Clean Editorial Header + Compact Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-5 border-b border-slate-200/80 dark:border-white/10">
          <div className="space-y-2 max-w-2xl text-start">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <span>
                {language === 'bn'
                  ? 'ওয়েবজোনবিডি সার্ভিস স্যুট'
                  : language === 'ar'
                  ? 'باقات خدمات ويب زون بي دي'
                  : 'WebzoneBD Service Suite'}
              </span>
              <span aria-hidden="true">·</span>
              <span>500+ {language === 'bn' ? 'প্রজেক্ট' : language === 'ar' ? 'مشروع' : 'Projects'}</span>
              <span aria-hidden="true">·</span>
              <span>
                {language === 'bn'
                  ? '৩–৭ দিন ডেলিভারি'
                  : language === 'ar'
                  ? 'تسليم سريع'
                  : '24/7 Support'}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-[38px] font-black font-display tracking-tight leading-[1.15] text-slate-900 dark:text-white [text-wrap:balance]">
              {language === 'bn'
                ? 'আপনার ব্যবসার জন্য নির্ভরযোগ্য ডিজিটাল সার্ভিস'
                : language === 'ar'
                ? 'خدمات رقمية متكاملة لنمو أعمالك'
                : 'Digital Services Built for Business Growth'}
            </h1>
          </div>

          {/* Right Controls: Live Search + Cost Estimator Shortcut */}
          <div className="w-full lg:w-[440px] shrink-0 space-y-2">
            <div className="flex items-center gap-2">
              <div className="relative flex-1 flex items-center rounded-xl bg-white dark:bg-slate-900/90 border border-slate-300/90 dark:border-white/15 focus-within:border-blue-600 dark:focus-within:border-sky-400 focus-within:ring-2 focus-within:ring-blue-500/15 transition-all">
                <Search className="w-4 h-4 text-slate-400 ms-3 shrink-0" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    language === 'bn'
                      ? 'ওয়েব, গুগল ম্যাপ, গ্রোথ বা স্কুল খুঁজুন...'
                      : language === 'ar'
                      ? 'ابحث عن خدمة...'
                      : 'Search web, maps, growth, school...'
                  }
                  className="w-full bg-transparent border-0 text-slate-900 dark:text-white placeholder-slate-400 text-xs sm:text-sm py-2.5 px-2.5 focus:outline-none focus:ring-0"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      searchInputRef.current?.focus();
                    }}
                    aria-label={language === 'bn' ? 'সার্চ মুছুন' : 'Clear search'}
                    className="p-1.5 me-1 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-lg cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={onOpenEstimator}
                className="inline-flex items-center gap-1.5 py-2.5 px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Sliders className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline">
                  {language === 'bn'
                    ? 'এস্টিমেটর'
                    : language === 'ar'
                    ? 'حاسبة السعر'
                    : 'Estimator'}
                </span>
              </button>
            </div>

            {/* Quiet Unboxed Quick Search Links */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400 px-0.5">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                {language === 'bn' ? 'জনপ্রিয়:' : language === 'ar' ? 'شائع:' : 'Popular:'}
              </span>
              {quickSearchTopics.map((topic, idx) => (
                <React.Fragment key={topic.query}>
                  <button
                    type="button"
                    onClick={() => setSearchQuery(topic.query)}
                    className="hover:text-blue-600 dark:hover:text-sky-300 underline-offset-4 hover:underline transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {topic.label}
                  </button>
                  {idx < quickSearchTopics.length - 1 && (
                    <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Highlighted 4-Service Interactive Spotlight Slider */}
        <div className="relative">
          <div className="overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/75 dark:bg-slate-900/65 backdrop-blur-md">
            <AnimatePresence mode="wait" custom={slideDirection}>
              <motion.div
                key={activeSlide.id}
                custom={slideDirection}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        x: (isRtl ? -1 : 1) * slideDirection * 36
                      }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        x: (isRtl ? 1 : -1) * slideDirection * 36
                      }
                }
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={(_, info) => {
                  const threshold = 50;
                  if (info.offset.x < -threshold) {
                    isRtl ? handlePrev() : handleNext();
                  } else if (info.offset.x > threshold) {
                    isRtl ? handleNext() : handlePrev();
                  }
                }}
                className="grid grid-cols-1 lg:grid-cols-12 items-stretch touch-pan-y"
              >
                {/* Text Column */}
                <div className="lg:col-span-6 xl:col-span-5 p-5 sm:p-7 lg:p-8 flex flex-col justify-between gap-5 text-start order-2 lg:order-1">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-xs font-bold">
                        <SlideIcon className={`w-4 h-4 shrink-0 ${activeSlide.accentText}`} />
                        <span className={activeSlide.accentText}>
                          {activeSlide.indexLabel}. {activeSlide.kicker[langKey]}
                        </span>
                      </div>
                      <span className="text-xs font-mono font-semibold text-slate-400 dark:text-slate-500 tabular-nums">
                        {activeSlide.indexLabel} / 0{SPOTLIGHT_SLIDES.length}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h2 className="text-xl sm:text-2xl xl:text-[30px] font-black font-display tracking-tight text-slate-900 dark:text-white leading-tight [text-wrap:balance]">
                        {activeSlide.title[langKey]}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-prose">
                        {activeSlide.subtitle[langKey]}
                      </p>
                    </div>

                    <ul className="space-y-2 pt-1">
                      {activeSlide.highlights[langKey].map((item, hIdx) => (
                        <li
                          key={hIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-[13px] font-medium text-slate-700 dark:text-slate-200 leading-snug"
                        >
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 stroke-[2.5] ${activeSlide.accentText}`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Pricing Metadata + Single Primary CTA */}
                  <div className="pt-4 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {language === 'bn'
                          ? 'শুরু মাত্র'
                          : language === 'ar'
                          ? 'يبدأ من'
                          : 'Starting from'}{' '}
                        <span aria-hidden="true">·</span> {activeSlide.delivery[langKey]}
                      </div>
                      <div className="text-2xl font-black text-slate-900 dark:text-white tabular-nums tracking-tight">
                        {formatPrice(activeSlide.startingPriceUsd)}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectSlide(activeSlide.id)}
                      className={`inline-flex items-center gap-2 py-2.5 px-5 rounded-xl text-xs sm:text-[13px] font-bold transition-all active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500 ${activeSlide.ctaClass}`}
                    >
                      <span>{activeSlide.ctaLabel[langKey]}</span>
                      <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Full-Bleed Editorial Visual Column */}
                <div className="lg:col-span-6 xl:col-span-7 relative aspect-[16/9] lg:aspect-auto lg:min-h-[340px] overflow-hidden order-1 lg:order-2 bg-slate-900">
                  {imgErrors[activeSlide.id] ? (
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${activeSlide.fallbackGradient} flex flex-col items-center justify-center p-8 text-white`}
                    >
                      <SlideIcon className="w-12 h-12 opacity-75 mb-3" />
                      <span className="text-base font-bold">{activeSlide.title[langKey]}</span>
                    </div>
                  ) : (
                    <motion.img
                      key={`img-${activeSlide.id}`}
                      src={activeSlide.image}
                      alt={activeSlide.title.en}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, [activeSlide.id]: true }))
                      }
                      initial={prefersReducedMotion ? false : { scale: 1.05 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full h-full object-cover lg:absolute lg:inset-0"
                    />
                  )}

                  {/* Measured Contrast Scrim for Subtle Bottom Controls */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/15 to-transparent"
                  />

                  {/* Subtle Prev/Next Slide Controls */}
                  <div className="absolute bottom-3.5 end-3.5 z-20 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        isRtl ? handleNext() : handlePrev();
                      }}
                      aria-label={language === 'bn' ? 'আগের স্লাইড' : 'Previous slide'}
                      className="w-10 h-10 rounded-full bg-slate-950/65 hover:bg-slate-950/85 text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      {isRtl ? (
                        <ChevronRight className="w-4 h-4" />
                      ) : (
                        <ChevronLeft className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        isRtl ? handlePrev() : handleNext();
                      }}
                      aria-label={language === 'bn' ? 'পরের স্লাইড' : 'Next slide'}
                      className="w-10 h-10 rounded-full bg-slate-950/65 hover:bg-slate-950/85 text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      {isRtl ? (
                        <ChevronLeft className="w-4 h-4" />
                      ) : (
                        <ChevronRight className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {/* Subtle Bottom Caption on Visual */}
                  <div className="absolute bottom-4 start-4 z-10 text-start">
                    <span className="text-[11px] font-medium text-white/85 block">
                      {activeSlide.indexLabel} · {activeSlide.delivery[langKey]}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-white drop-shadow-sm">
                      {activeSlide.shortTitle[langKey]}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* 4 Interactive Slide Selector Tabs */}
        <div
          role="tablist"
          aria-label="Featured services"
          className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3"
        >
          {SPOTLIGHT_SLIDES.map((slide, idx) => {
            const Icon = slide.icon;
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => goToSlide(idx)}
                className={`relative overflow-hidden text-start px-3.5 py-3 rounded-xl border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isActive
                    ? `bg-white dark:bg-slate-900/95 ${slide.accentBorder} shadow-sm`
                    : 'bg-white/45 dark:bg-slate-900/40 border-slate-200/75 dark:border-white/10 hover:bg-white/85 dark:hover:bg-slate-900/75'
                }`}
              >
                {/* Auto-advance progress line at top edge of active tab */}
                {isActive && (
                  <motion.div
                    key={`progress-${slide.id}-${isPaused}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: isPaused || prefersReducedMotion ? 0.2 : SLIDE_DURATION_MS / 1000,
                      ease: 'linear'
                    }}
                    style={{ transformOrigin: isRtl ? 'right' : 'left' }}
                    className={`absolute top-0 inset-x-0 h-[2px] ${slide.progressBarClass}`}
                  />
                )}

                <div className="flex items-center gap-2.5">
                  <Icon
                    className={`w-4 h-4 shrink-0 transition-colors ${
                      isActive
                        ? slide.accentText
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  />
                  <div className="min-w-0">
                    <div
                      className={`text-xs sm:text-[13px] font-bold truncate transition-colors ${
                        isActive
                          ? 'text-slate-900 dark:text-white'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {slide.shortTitle[langKey]}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums truncate">
                      {formatPrice(slide.startingPriceUsd)} · {slide.delivery[langKey]}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}

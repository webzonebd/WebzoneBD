import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Clock,
  Rocket,
  ShoppingCart,
  Code2,
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  Headphones,
  Smartphone,
  Flame
} from 'lucide-react';
import { Language, Theme, Currency } from '../types';

interface CoreWebsiteSolutionsProps {
  language: Language;
  theme?: Theme;
  currency?: Currency;
  currencySettings?: any;
  setCurrentPage: (page: string) => void;
}

export default function CoreWebsiteSolutions({
  language,
  theme = 'dark',
  currency = 'BDT',
  currencySettings,
  setCurrentPage
}: CoreWebsiteSolutionsProps) {
  const isLight = theme === 'light';
  const isRtl = language === 'ar';
  const [mobileIndex, setMobileIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);

  const formatFromBdt = (bdtAmount: number) => {
    let cur: Currency = currency;
    let rates: Record<string, number> = { USD: 1.0, BDT: 118.5, SAR: 3.75 };
    if (currencySettings) {
      rates = currencySettings.rates || rates;
      if (currencySettings.enabled && !currencySettings.enabled[cur]) {
        cur = currencySettings.defaultCurrency || 'BDT';
      }
    }

    if (cur === 'BDT') {
      return `৳${bdtAmount.toLocaleString(language === 'bn' ? 'bn-BD' : 'en-US')}`;
    }
    const usdAmount = bdtAmount / (rates.BDT || 118.5);
    if (cur === 'SAR') {
      return `﷼${Math.round(usdAmount * (rates.SAR || 3.75)).toLocaleString()}`;
    }
    return `$${Math.round(usdAmount)}`;
  };

  const t = {
    bn: {
      eyebrow: 'ওয়েবজোনবিডি ওয়েবসাইট প্যাকেজ',
      heading: 'আমাদের মূল সার্ভিসসমূহ',
      subheading: 'আপনার প্রয়োজন অনুযায়ী সঠিক ওয়েবসাইট সমাধান বেছে নিন।',
      deliveryLabel: 'ডেলিভারি',
      startingFrom: 'শুরু মাত্র',
      includedHeader: 'প্যাকেজে যা যা থাকছে',
      popularBadge: 'সর্বাধিক জনপ্রিয়',
      orderNow: 'অর্ডার করুন',
      getQuote: 'কোটেশন নিন',
      detailsBtn: 'বিস্তারিত',
      compareBtn: 'প্যাকেজ দেখুন',
      consultBtn: 'কথা বলুন',
      starterLabel: 'স্টার্টার',
      proLabel: 'প্রো',
      customPrice: 'আলোচনা সাপেক্ষে',
      customPriceNote: 'প্রজেক্ট ও ফিচার অনুযায়ী নির্ধারিত',
      trust1: '১০০% মোবাইল রেসপন্সিভ',
      trust2: 'নিরাপদ পেমেন্ট ও সিকিউরিটি',
      trust3: '২৪/৭ টেকনিক্যাল সাপোর্ট'
    },
    en: {
      eyebrow: 'WebzoneBD Website Packages',
      heading: 'Our Core Services',
      subheading: 'Choose the right website solution according to your business needs.',
      deliveryLabel: 'Delivery',
      startingFrom: 'Starting from',
      includedHeader: "What's Included",
      popularBadge: 'Most Popular',
      orderNow: 'Order Now',
      getQuote: 'Request Quote',
      detailsBtn: 'Details',
      compareBtn: 'View Packages',
      consultBtn: 'Consult Us',
      starterLabel: 'Starter',
      proLabel: 'Pro',
      customPrice: 'Custom Quote',
      customPriceNote: 'Tailored to features & scope',
      trust1: '100% Mobile Responsive',
      trust2: 'Secure Payment & SSL',
      trust3: '24/7 Technical Support'
    },
    ar: {
      eyebrow: 'باقات مواقع ويب زون بي دي',
      heading: 'خدماتنا الأساسية',
      subheading: 'اختر حل الموقع الإلكتروني المناسب لاحتياجات عملك.',
      deliveryLabel: 'التسليم',
      startingFrom: 'يبدأ من',
      includedHeader: 'المميزات المتضمنة',
      popularBadge: 'الأكثر طلباً',
      orderNow: 'اطلب الآن',
      getQuote: 'طلب عرض سعر',
      detailsBtn: 'التفاصيل',
      compareBtn: 'عرض الباقات',
      consultBtn: 'استشارة',
      starterLabel: 'أساسي',
      proLabel: 'احترافي',
      customPrice: 'حسب الاتفاق',
      customPriceNote: 'يتم تحديد السعر حسب المتطلبات',
      trust1: 'متجاوب 100% مع الجوال',
      trust2: 'دفع آمن وشهادة SSL',
      trust3: 'دعم فني متواصل 24/7'
    }
  }[language] || {
    eyebrow: 'WebzoneBD Website Packages',
    heading: 'Our Core Services',
    subheading: 'Choose the right website solution according to your business needs.',
    deliveryLabel: 'Delivery',
    startingFrom: 'Starting from',
    includedHeader: "What's Included",
    popularBadge: 'Most Popular',
    orderNow: 'Order Now',
    getQuote: 'Request Quote',
    detailsBtn: 'Details',
    compareBtn: 'View Packages',
    consultBtn: 'Consult Us',
    starterLabel: 'Starter',
    proLabel: 'Pro',
    customPrice: 'Custom Quote',
    customPriceNote: 'Tailored to features & scope',
    trust1: '100% Mobile Responsive',
    trust2: 'Secure Payment & SSL',
    trust3: '24/7 Technical Support'
  };

  const plans = [
    {
      id: 'landing-page',
      icon: Rocket,
      shortLabel:
        language === 'bn' ? 'ল্যান্ডিং পেজ' : language === 'ar' ? 'هبوط' : 'Landing',
      accentGradient: 'from-cyan-500 via-sky-500 to-blue-600',
      checkColor: 'text-cyan-600 dark:text-cyan-400',
      checkBg: 'bg-cyan-500/12 dark:bg-cyan-500/15',
      borderHover: 'hover:border-cyan-500 dark:hover:border-cyan-400',
      shadowHover:
        'hover:shadow-[0_24px_50px_-14px_rgba(6,182,212,0.28)] dark:hover:shadow-[0_24px_54px_-14px_rgba(34,211,238,0.24)]',
      glowBg: 'from-cyan-400/25 via-blue-500/15 to-transparent',
      titleHover: 'group-hover:text-cyan-600 dark:group-hover:text-cyan-300',
      priceHoverBorder: 'group-hover:border-cyan-500/30 dark:group-hover:border-cyan-400/30',
      primaryCtaClass:
        'bg-slate-900 dark:bg-slate-800 text-white group-hover:bg-gradient-to-r group-hover:from-cyan-500 group-hover:to-blue-600 group-hover:shadow-md group-hover:shadow-cyan-500/25',
      title:
        language === 'bn'
          ? 'ল্যান্ডিং পেজ ওয়েবসাইট'
          : language === 'ar'
          ? 'موقع صفحة هبوط'
          : 'Landing Page Website',
      delivery:
        language === 'bn'
          ? '২৪–৪৮ ঘণ্টা'
          : language === 'ar'
          ? '24–48 ساعة'
          : '24–48 Hours',
      audience:
        language === 'bn'
          ? 'যারা ফেসবুক বা টিকটক অ্যাড চালিয়ে ১ বা অল্প কয়েকটি প্রোডাক্ট বিক্রি করেন এবং সরাসরি অর্ডার ফর্ম থেকে অর্ডার পেতে চান।'
          : language === 'ar'
          ? 'مثالي لحملات فيسبوك وتيك توك لبيع منتج واحد أو عدة منتجات عبر نموذج طلب مباشر.'
          : 'Ideal for Facebook or TikTok ad sellers promoting 1–5 products with a direct high-converting order form.',
      priceDisplay: formatFromBdt(1990),
      features:
        language === 'bn'
          ? [
              'একটি বা ৩–৫টি প্রোডাক্টের হাই-কনভার্টিং ল্যান্ডিং পেজ',
              'প্রফেশনাল কাস্টম ডিজাইন ও মোবাইল-ফার্স্ট লেআউট',
              'প্রোডাক্ট ফটো ও আকর্ষণীয় ব্যানার ডিজাইন',
              'ক্যাশ অন ডেলিভারির অটো অর্ডার সিস্টেম',
              'বিকাশ, নগদ ও রকেট পেমেন্ট অপশন',
              'Meta Pixel ট্র্যাকিং সেটআপ',
              'অ্যাডমিন প্যানেল থেকে সহজ অর্ডার ম্যানেজমেন্ট'
            ]
          : language === 'ar'
          ? [
              'صفحة هبوط عالية التحويل لمنتج واحد أو 3–5 منتجات',
              'تصميم مخصص احترافي متجاوب مع الجوال أولاً',
              'تصميم بنرات وصور عرض جذابة للمنتجات',
              'نظام طلب تلقائي للدفع عند الاستلام',
              'خيارات الدفع الإلكتروني المحلية',
              'إعداد تتبع Meta Pixel بدقة',
              'لوحة تحكم سهلة لإدارة الطلبات'
            ]
          : [
              'High-converting landing page for 1–5 products',
              'Professional custom design & mobile-first layout',
              'Product photo & promotional banner design',
              'Cash on Delivery (COD) auto order system',
              'bKash, Nagad & Rocket manual payment options',
              'Meta Pixel tracking setup',
              'Easy order management from admin panel'
            ],
      primaryLabel: t.orderNow,
      secondaryLabel: t.detailsBtn,
      secondaryPage: 'services',
      featured: false
    },
    {
      id: 'ecommerce',
      icon: ShoppingCart,
      shortLabel:
        language === 'bn' ? 'ই-কমার্স' : language === 'ar' ? 'متجر' : 'E-Commerce',
      accentGradient: 'from-blue-600 via-sky-500 to-cyan-400',
      checkColor: 'text-emerald-600 dark:text-emerald-400',
      checkBg: 'bg-emerald-500/12 dark:bg-emerald-500/15',
      borderHover: 'hover:border-blue-500 dark:hover:border-cyan-400',
      shadowHover:
        'hover:shadow-[0_24px_50px_-14px_rgba(37,99,235,0.3)] dark:hover:shadow-[0_24px_54px_-14px_rgba(34,211,238,0.26)]',
      glowBg: 'from-sky-400/28 via-blue-500/18 to-transparent',
      titleHover: 'group-hover:text-blue-600 dark:group-hover:text-cyan-300',
      priceHoverBorder: 'group-hover:border-blue-500/30 dark:group-hover:border-cyan-400/30',
      primaryCtaClass:
        'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-500/25 hover:from-blue-700 hover:to-cyan-600',
      title:
        language === 'bn'
          ? 'ই-কমার্স ওয়েবসাইট'
          : language === 'ar'
          ? 'موقع تجارة إلكترونية'
          : 'E-Commerce Website',
      delivery:
        language === 'bn'
          ? '৪৮–৭২ ঘণ্টা'
          : language === 'ar'
          ? '48–72 ساعة'
          : '48–72 Hours',
      audience:
        language === 'bn'
          ? 'চলমান অনলাইন শপ বা ব্র্যান্ড, যাদের অনেক প্রোডাক্ট ও ক্যাটাগরি আছে এবং অর্ডার, স্টক ও কুরিয়ার এক জায়গা থেকে ম্যানেজ করতে চান।'
          : language === 'ar'
          ? 'للمتاجر والعلامات التجارية التي تدير منتجات متعددة وتحتاج إدارة الطلبات والمخزون والشحن بمكان واحد.'
          : 'Built for growing online shops & brands managing multiple products, orders, stock, and couriers in one place.',
      starterPrice: formatFromBdt(4990),
      proPrice: formatFromBdt(7990),
      features:
        language === 'bn'
          ? [
              'আনলিমিটেড প্রোডাক্ট, ক্যাটাগরি ও সাইজ/কালার ভ্যারিয়েন্ট',
              'বিকাশ, নগদ ও ক্যাশ অন ডেলিভারি ইন্টিগ্রেশন',
              'Steadfast কুরিয়ার ইন্টিগ্রেশন (এক ক্লিকে পার্সেল এন্ট্রি)',
              'লাইভ অর্ডার ট্র্যাকিং ও ইনভয়েস জেনারেটর',
              'Meta Pixel ও কনভার্সন ট্র্যাকিং সেটআপ',
              'সহজ মোবাইল-ফ্রেন্ডলি অ্যাডমিন ড্যাশবোর্ড',
              'ফাস্ট লোডিং ও বেসিক SEO অপ্টিমাইজেশন'
            ]
          : language === 'ar'
          ? [
              'منتجات وأقسام وخيارات ألوان ومقاسات غير محدودة',
              'تكامل الدفع الإلكتروني والدفع عند الاستلام',
              'ربط شركات الشحن وإدخال الطرود بنقرة واحدة',
              'تتبع مباشر للطلبات وإصدار فواتير تلقائية',
              'إعداد تتبع Meta Pixel والتحويلات',
              'لوحة تحكم جوال سهلة لإدارة المتجر والمخزون',
              'سرعة تحميل عالية وتهيئة أساسية لمحركات البحث'
            ]
          : [
              'Unlimited products, categories & size/color variants',
              'bKash, Nagad & Cash on Delivery integration',
              'Steadfast courier integration (1-click parcel entry)',
              'Live order tracking & automatic invoice system',
              'Meta Pixel & conversion tracking setup',
              'Easy mobile-friendly admin dashboard',
              'Fast loading & basic SEO optimization'
            ],
      primaryLabel: t.orderNow,
      secondaryLabel: t.compareBtn,
      secondaryPage: 'package',
      featured: true
    },
    {
      id: 'custom-website',
      icon: Code2,
      shortLabel:
        language === 'bn' ? 'কাস্টম' : language === 'ar' ? 'مخصص' : 'Custom',
      accentGradient: 'from-indigo-500 via-violet-500 to-fuchsia-500',
      checkColor: 'text-violet-600 dark:text-violet-400',
      checkBg: 'bg-violet-500/12 dark:bg-violet-500/15',
      borderHover: 'hover:border-violet-500 dark:hover:border-violet-400',
      shadowHover:
        'hover:shadow-[0_24px_50px_-14px_rgba(139,92,246,0.28)] dark:hover:shadow-[0_24px_54px_-14px_rgba(167,139,250,0.24)]',
      glowBg: 'from-violet-400/25 via-fuchsia-500/15 to-transparent',
      titleHover: 'group-hover:text-violet-600 dark:group-hover:text-violet-300',
      priceHoverBorder: 'group-hover:border-violet-500/30 dark:group-hover:border-violet-400/30',
      primaryCtaClass:
        'bg-slate-900 dark:bg-slate-800 text-white group-hover:bg-gradient-to-r group-hover:from-indigo-600 group-hover:to-fuchsia-600 group-hover:shadow-md group-hover:shadow-violet-500/25',
      title:
        language === 'bn'
          ? 'কাস্টম ওয়েবসাইট'
          : language === 'ar'
          ? 'موقع إلكتروني مخصص'
          : 'Custom Website',
      delivery:
        language === 'bn'
          ? 'প্রজেক্ট অনুযায়ী'
          : language === 'ar'
          ? 'حسب المشروع'
          : 'Per Scope',
      audience:
        language === 'bn'
          ? 'যাদের সাধারণ ল্যান্ডিং পেজ বা ই-কমার্স ছাড়াও ইউনিক ফিচার, কর্পোরেট পোর্টাল বা নিজস্ব বিজনেস মডেলের ওয়েবসাইট প্রয়োজন।'
          : language === 'ar'
          ? 'للمشاريع التي تحتاج مزايا فريدة أو بوابات شركات أو أنظمة أعمال مخصصة بالكامل.'
          : 'For businesses needing unique features, corporate portals, SaaS dashboards, or tailored web applications.',
      customPrice: t.customPrice,
      features:
        language === 'bn'
          ? [
              'ইউনিক ব্র্যান্ড আইডেন্টিটি অনুযায়ী কাস্টম UI/UX ডিজাইন',
              'কাস্টম React, Next.js, Laravel বা WordPress সলিউশন',
              'কাস্টম API, পেমেন্ট গেটওয়ে ও থার্ড-পার্টি ইন্টিগ্রেশন',
              'রোল-বেসড অ্যাডমিন ড্যাশবোর্ড ও রিপোর্টিং সিস্টেম',
              'হাই-সিকিউরিটি, SSL ও স্কেলেবল সার্ভার কনফিগারেশন',
              'ডেলিভারি পরবর্তী ডেডিকেটেড টেকনিক্যাল সাপোর্ট',
              'সম্পূর্ণ সোর্স কোড ও ওনারশিপ হ্যান্ডওভার'
            ]
          : language === 'ar'
          ? [
              'تصميم واجهات UI/UX مخصص بالكامل لهوية علامتك',
              'تطوير متقدم عبر React أو Next.js أو Laravel',
              'تكامل API وبوابات الدفع والأنظمة الخارجية',
              'لوحة تحكم بصلاحيات متعددة وتقارير ذكية',
              'حماية متقدمة وشهادة SSL وخوادم قابلة للتوسع',
              'دعم فني مخصص بعد إطلاق المشروع',
              'تسليم كامل للمشروع وملكية الشيفرة المصدرية'
            ]
          : [
              'Bespoke UI/UX design aligned with your brand',
              'Custom React, Next.js, Laravel or WordPress build',
              'Custom API, payment gateway & 3rd-party integration',
              'Role-based admin dashboard & reporting suite',
              'Hardened security, SSL & scalable server setup',
              'Dedicated post-launch technical support',
              'Full project ownership & clean handover'
            ],
      primaryLabel: t.getQuote,
      secondaryLabel: t.consultBtn,
      secondaryPage: 'contact',
      featured: false
    }
  ];

  const handleOrderClick = (planTitle: string, priceNote?: string) => {
    const details = priceNote ? ` (${priceNote})` : '';
    const msg = encodeURIComponent(
      language === 'bn'
        ? `হ্যালো WebzoneBD! আমি "${planTitle}"${details} প্যাকেজটি সম্পর্কে জানতে ও অর্ডার করতে চাই।`
        : `Hello WebzoneBD! I would like to inquire and order the "${planTitle}"${details} package.`
    );
    window.open(`https://wa.me/8801864000005?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  const goToMobileSlide = (nextIdx: number) => {
    const total = plans.length;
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

  const renderPlanCard = (plan: (typeof plans)[number], isMobileSlide = false) => {
    const Icon = plan.icon;
    return (
      <div
        className={`group relative flex flex-col justify-between h-full rounded-2xl sm:rounded-[22px] border overflow-hidden transition-all duration-300 ease-out ${
          isMobileSlide ? 'active:scale-[0.99]' : 'hover:-translate-y-2'
        } ${
          plan.featured
            ? isLight
              ? 'bg-white border-blue-500/70 ring-1 ring-blue-500/20 shadow-[0_14px_34px_-12px_rgba(37,99,235,0.22)]'
              : 'bg-[#0e172a] border-cyan-400/70 ring-1 ring-cyan-400/20 shadow-[0_16px_40px_-14px_rgba(6,182,212,0.22)]'
            : isLight
            ? 'bg-white border-slate-200/90 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.08)]'
            : 'bg-[#0e172a] border-slate-800 shadow-[0_10px_28px_-14px_rgba(0,0,0,0.5)]'
        } ${plan.borderHover} ${plan.shadowHover}`}
      >
        {/* Top Gradient Accent Bar */}
        <div className={`h-1.5 w-full bg-gradient-to-r ${plan.accentGradient} shrink-0`} />

        {/* CHV Host-style Diagonal Glossy Light Sweep on Hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/30 dark:via-cyan-300/10 to-transparent skew-x-[-18deg] z-20"
        />

        {/* Corner Radial Glow Expanding Gently on Hover */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-12 -end-12 w-40 h-40 rounded-full bg-gradient-to-br ${plan.glowBg} blur-2xl opacity-45 group-hover:opacity-100 group-hover:scale-125 transition-all duration-500`}
        />

        {/* Corner Badge pinned to top-end corner */}
        {plan.featured && (
          <span className="absolute top-1.5 end-0 z-20 inline-flex items-center gap-1 px-3 py-1 rounded-es-xl text-[9px] font-black uppercase tracking-wider bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-sm shadow-blue-500/30">
            <Flame className="w-3 h-3 fill-white" />
            <span>{t.popularBadge}</span>
          </span>
        )}

        {/* Card Top Header */}
        <div
          className={`relative z-10 ${
            isMobileSlide
              ? plan.featured
                ? 'p-4 pt-8 space-y-4'
                : 'p-4 pt-5 space-y-4'
              : 'p-6 pt-9 xl:p-7 xl:pt-9 space-y-5'
          } flex-1 flex flex-col`}
        >
          {/* Logo + Title side-by-side on start side */}
          <div className="space-y-2.5 text-start">
            <div className="flex items-center gap-3">
              <div
                className={`${isMobileSlide ? 'w-11 h-11' : 'w-12 h-12 transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-3'} rounded-2xl bg-gradient-to-br ${plan.accentGradient} text-white flex items-center justify-center shadow-lg shrink-0`}
              >
                <Icon className={`${isMobileSlide ? 'w-5 h-5' : 'w-6 h-6'} stroke-[2.2]`} />
              </div>
              <div className="min-w-0 flex-1">
                <h3
                  className={`${
                    isMobileSlide
                      ? 'text-[17px]'
                      : `text-lg xl:text-xl transition-colors duration-300 ${plan.titleHover}`
                  } font-black font-display text-slate-900 dark:text-white leading-snug`}
                >
                  {plan.title}
                </h3>
                <span
                  className={`mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 text-slate-600'
                      : 'bg-slate-950/70 border-slate-700/80 text-slate-300'
                  }`}
                >
                  <Clock className="w-2.5 h-2.5 text-blue-500 dark:text-cyan-400" />
                  <span>
                    {t.deliveryLabel}: {plan.delivery}
                  </span>
                </span>
              </div>
            </div>
            <p
              className={`${
                isMobileSlide ? 'text-xs' : 'text-xs sm:text-[13px] min-h-[54px]'
              } text-slate-600 dark:text-slate-400 leading-relaxed`}
            >
              {plan.audience}
            </p>
          </div>

          {/* Pricing Table Box */}
          <div
            className={`rounded-2xl border overflow-hidden transition-colors duration-300 ${
              isLight
                ? 'bg-slate-50/90 border-slate-200/80'
                : 'bg-slate-950/65 border-slate-800/90'
            } ${plan.priceHoverBorder}`}
          >
            {plan.starterPrice && plan.proPrice ? (
              <table className="w-full text-start border-collapse">
                <tbody>
                  <tr
                    className={`border-b ${
                      isLight ? 'border-slate-200/80' : 'border-slate-800'
                    }`}
                  >
                    <td className="px-4 py-2.5 text-xs font-bold text-slate-600 dark:text-slate-300">
                      {t.starterLabel}
                    </td>
                    <td className="px-4 py-2.5 text-end text-lg font-black text-blue-600 dark:text-cyan-300 tabular-nums">
                      {plan.starterPrice}
                      <span className="text-[10px] font-semibold text-slate-500 ms-1">
                        {language === 'bn' ? 'থেকে' : '+'}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 text-xs font-bold text-slate-600 dark:text-slate-300">
                      {t.proLabel}
                    </td>
                    <td className="px-4 py-2.5 text-end text-lg font-black text-indigo-600 dark:text-emerald-300 tabular-nums">
                      {plan.proPrice}
                      <span className="text-[10px] font-semibold text-slate-500 ms-1">
                        {language === 'bn' ? 'থেকে' : '+'}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            ) : plan.priceDisplay ? (
              <div className="px-4 py-3.5 flex items-baseline justify-between gap-2">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  {t.startingFrom}
                </span>
                <span className="text-2xl xl:text-[26px] font-black text-slate-900 dark:text-white tabular-nums">
                  {plan.priceDisplay}
                </span>
              </div>
            ) : (
              <div className="px-4 py-3.5 text-start">
                <div className="text-xl xl:text-[22px] font-black text-violet-600 dark:text-violet-300">
                  {plan.customPrice}
                </div>
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                  {t.customPriceNote}
                </div>
              </div>
            )}
          </div>

          {/* Structured Feature Table */}
          <div className="flex-1 flex flex-col">
            <div className="text-[11px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5 text-start">
              {t.includedHeader}
            </div>
            <div
              className={`rounded-2xl border overflow-hidden divide-y flex-1 transition-colors duration-300 ${
                isLight
                  ? 'border-slate-200/75 divide-slate-200/60 bg-white'
                  : 'border-slate-800/80 divide-slate-800/70 bg-slate-950/40'
              } ${plan.priceHoverBorder}`}
            >
              {plan.features.map((feat, fIdx) => (
                <div
                  key={fIdx}
                  className="flex items-start gap-2.5 px-3.5 py-2.5 text-start"
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-105 ${plan.checkBg}`}
                  >
                    <Check className={`w-3 h-3 stroke-[3] ${plan.checkColor}`} />
                  </span>
                  <span className="text-xs sm:text-[13px] font-medium text-slate-700 dark:text-slate-200 leading-snug">
                    {feat}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Footer */}
        <div
          className={`relative z-10 ${isMobileSlide ? 'px-5 pb-5' : 'px-6 xl:px-7 pb-6'} pt-4 border-t flex items-center gap-2.5 ${
            isLight ? 'border-slate-100 bg-slate-50/50' : 'border-slate-800/80 bg-slate-950/40'
          }`}
        >
          <button
            type="button"
            onClick={() =>
              handleOrderClick(
                plan.title,
                plan.starterPrice
                  ? `${t.starterLabel} ${plan.starterPrice} / ${t.proLabel} ${plan.proPrice}`
                  : plan.priceDisplay || plan.customPrice
              )
            }
            className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-[13px] font-black transition-all duration-300 active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 ${plan.primaryCtaClass}`}
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>{plan.primaryLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setCurrentPage(plan.secondaryPage);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`py-3 px-4 rounded-xl border text-xs sm:text-[13px] font-extrabold transition-all duration-300 cursor-pointer flex items-center gap-1 shrink-0 ${
              isLight
                ? 'bg-white border-slate-200 text-slate-800 hover:bg-slate-100'
                : 'bg-slate-900 border-slate-700 text-slate-100 hover:bg-slate-800'
            }`}
          >
            <span>{plan.secondaryLabel}</span>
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

  const activeMobilePlan = plans[mobileIndex];

  return (
    <section
      id="core-website-services"
      dir={isRtl ? 'rtl' : 'ltr'}
      className={`relative w-full overflow-hidden border-y py-12 md:py-16 lg:py-20 transition-colors duration-300 ${
        isLight
          ? 'bg-gradient-to-b from-slate-50 via-white to-blue-50/40 border-slate-200/80 text-slate-900'
          : 'bg-[#0B1120] border-slate-800/80 text-slate-100'
      }`}
    >
      {/* Subtle Background Glows */}
      <div
        className={`absolute top-12 start-1/4 w-72 h-72 rounded-full blur-[110px] pointer-events-none ${
          isLight ? 'bg-blue-400/15' : 'bg-blue-600/12'
        }`}
      />
      <div
        className={`absolute bottom-10 end-1/4 w-72 h-72 rounded-full blur-[110px] pointer-events-none ${
          isLight ? 'bg-cyan-400/15' : 'bg-cyan-500/12'
        }`}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-7 md:mb-12 space-y-2.5 md:space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 dark:bg-cyan-500/10 border border-blue-500/20 dark:border-cyan-500/25 text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-cyan-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.eyebrow}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black font-display tracking-tight text-slate-900 dark:text-white leading-tight">
            {t.heading}
          </h2>

          <p className="text-sm sm:text-base md:text-[17px] text-slate-600 dark:text-slate-300 leading-relaxed">
            {t.subheading}
          </p>
        </div>

        {/* Mobile Mode (<md): Side-Sliding Carousel matching Tailored Hosting Categories */}
        <div className="md:hidden">
          {/* Quick Service Switch Pills */}
          <div className="grid grid-cols-3 gap-1.5 p-1 mb-4 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 shadow-sm">
            {plans.map((plan, idx) => {
              const isActive = idx === mobileIndex;
              return (
                <button
                  key={plan.id}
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
                      layoutId="core-services-mobile-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className={`absolute inset-0 rounded-xl bg-gradient-to-r ${plan.accentGradient} shadow-sm`}
                    />
                  )}
                  <span className="relative z-10">{plan.shortLabel}</span>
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
              aria-label={language === 'bn' ? 'আগের সার্ভিস দেখুন' : 'Previous core service'}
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
              aria-label={language === 'bn' ? 'পরের সার্ভিস দেখুন' : 'Next core service'}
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
                  key={activeMobilePlan.id}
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
                  {renderPlanCard(activeMobilePlan, true)}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Pagination Dots & Slide Indicator */}
          <div className="mt-4 flex items-center justify-center gap-2">
            {plans.map((plan, idx) => {
              const isActive = idx === mobileIndex;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => goToMobileSlide(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? `w-7 bg-gradient-to-r ${plan.accentGradient}`
                      : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
                  }`}
                />
              );
            })}
            <span className="ms-2 text-[10.5px] font-mono font-bold text-slate-500 dark:text-slate-400 tabular-nums">
              {mobileIndex + 1}/{plans.length}
            </span>
          </div>
        </div>

        {/* Desktop & Tablet (md+): 3 Core Service Cards Grid with Staggered Entrance */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-7 items-stretch">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.07,
                ease: [0.22, 1, 0.36, 1]
              }}
              className={`h-full ${idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}
            >
              {renderPlanCard(plan, false)}
            </motion.div>
          ))}
        </div>

        {/* Bottom Guarantee Strip */}
        <div
          className={`mt-8 md:mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-bold ${
            isLight ? 'text-slate-600' : 'text-slate-400'
          }`}
        >
          <span className="inline-flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
            {t.trust1}
          </span>
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            {t.trust2}
          </span>
          <span className="inline-flex items-center gap-2">
            <Headphones className="w-4 h-4 text-violet-600 dark:text-violet-400" />
            {t.trust3}
          </span>
        </div>
      </div>
    </section>
  );
}

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Star, Eye, Heart,
  ChevronLeft, ChevronRight, Play, ShieldCheck,
  CheckCircle2, Download, Zap, Layers, Code2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, Language, Theme } from '../types';
import { StoreCategory } from './StoreData';

interface StoreHeroSliderProps {
  products: Product[];
  language: Language;
  theme: Theme;
  formatPrice: (price: number) => string;
  addToCart: (product: Product, eventOrOrigin?: any) => void;
  setCartOpen?: (open: boolean) => void;
  onViewProduct?: (product: Product) => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  activeCategory?: string;
  categories?: StoreCategory[];
  triggerToast?: (msg: string) => void;
  onQuickBuy?: (product: Product, eventOrOrigin?: any) => void;
}

export default function StoreHeroSlider({
  products,
  language,
  theme,
  formatPrice,
  addToCart,
  setCartOpen,
  onViewProduct,
  wishlist,
  toggleWishlist,
  activeCategory = 'all',
  categories = [],
  triggerToast,
  onQuickBuy
}: StoreHeroSliderProps) {
  const isRtl = language === 'ar';
  const isLight = theme === 'light';

  const slides = React.useMemo(() => {
    let pool = [...products];
    if (activeCategory && activeCategory !== 'all') {
      const catProducts = pool.filter(p => p.category === activeCategory);
      if (catProducts.length >= 2) {
        pool = catProducts;
      }
    }

    const curated = pool.filter(
      p => p.isFeatured || p.isTrending || p.isBestSeller || p.rating >= 4.7
    );
    const chosen = curated.length >= 3 ? curated : pool;
    return chosen.slice(0, 6);
  }, [products, activeCategory]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<number>(1);
  const [isPaused, setIsPaused] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const autoPlayTimerRef = useRef<any>(null);
  const SLIDE_DURATION = 5500;

  useEffect(() => {
    setCurrentIndex(0);
  }, [activeCategory]);

  const handleNext = useCallback(() => {
    if (slides.length <= 1) return;
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const handlePrev = useCallback(() => {
    if (slides.length <= 1) return;
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (isPaused || slides.length <= 1) {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
      return;
    }

    autoPlayTimerRef.current = setInterval(() => {
      handleNext();
    }, SLIDE_DURATION);

    return () => {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    };
  }, [isPaused, handleNext, slides.length]);

  const minSwipeDistance = 50;
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > minSwipeDistance) {
      handleNext();
    } else if (distance < -minSwipeDistance) {
      handlePrev();
    }
  };

  if (slides.length === 0) return null;

  const currentSlide = slides[currentIndex] || slides[0];

  const getCatName = (catId: string) => {
    const c = categories.find(cat => cat.id === catId);
    if (!c) return catId.replace(/-/g, ' ');
    return language === 'bn' ? c.nameBn : language === 'ar' ? c.nameAr : c.name;
  };

  const themeAccents = [
    {
      gradient: isLight
        ? 'from-[#eefdf7] via-[#f8fffe] to-[#dff7ee]'
        : 'from-[#081221] via-[#0f2230] to-[#07151b]',
      leftFade: isLight
        ? 'lg:from-[#f8fffe] lg:via-[#f8fffe]/45'
        : 'lg:from-[#0f2230] lg:via-[#0f2230]/45',
      accentBg: isLight ? 'bg-emerald-600' : 'bg-emerald-400',
      accentText: isLight ? 'text-emerald-700' : 'text-emerald-300',
      glow: isLight ? 'rgba(16, 185, 129, 0.22)' : 'rgba(16, 185, 129, 0.26)',
      shadow: isLight
        ? '0 22px 50px -22px rgba(5, 150, 105, 0.28), 0 4px 16px -6px rgba(15, 23, 42, 0.08)'
        : '0 24px 60px -20px rgba(16, 185, 129, 0.28), 0 0 0 1px rgba(255, 255, 255, 0.08) inset',
      btnBg: isLight
        ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/25'
        : 'bg-emerald-400 hover:bg-emerald-300 text-slate-950 shadow-emerald-500/25',
      playIcon: isLight ? 'text-emerald-600 fill-emerald-600' : 'text-emerald-300 fill-emerald-300',
      kicker: language === 'bn' ? 'এডিটরস চয়েস' : language === 'ar' ? 'اختيار المحررين' : "Editors' Choice"
    },
    {
      gradient: isLight
        ? 'from-[#f1f0ff] via-[#f9f8ff] to-[#e4e2ff]'
        : 'from-[#0d1226] via-[#1c1a42] to-[#0b0e20]',
      leftFade: isLight
        ? 'lg:from-[#f9f8ff] lg:via-[#f9f8ff]/45'
        : 'lg:from-[#1c1a42] lg:via-[#1c1a42]/45',
      accentBg: isLight ? 'bg-indigo-600' : 'bg-indigo-400',
      accentText: isLight ? 'text-indigo-700' : 'text-indigo-300',
      glow: isLight ? 'rgba(99, 102, 241, 0.20)' : 'rgba(99, 102, 241, 0.28)',
      shadow: isLight
        ? '0 22px 50px -22px rgba(79, 70, 229, 0.26), 0 4px 16px -6px rgba(15, 23, 42, 0.08)'
        : '0 24px 60px -20px rgba(99, 102, 241, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.08) inset',
      btnBg: isLight
        ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-600/25'
        : 'bg-indigo-400 hover:bg-indigo-300 text-slate-950 shadow-indigo-500/25',
      playIcon: isLight ? 'text-indigo-600 fill-indigo-600' : 'text-indigo-300 fill-indigo-300',
      kicker: language === 'bn' ? 'ট্রেন্ডিং ফ্ল্যাগশিপ' : language === 'ar' ? 'الأكثر طلباً' : 'Top Trending'
    },
    {
      gradient: isLight
        ? 'from-[#ecfbff] via-[#f6fdff] to-[#daf4fc]'
        : 'from-[#061822] via-[#0c2d3d] to-[#05121a]',
      leftFade: isLight
        ? 'lg:from-[#f6fdff] lg:via-[#f6fdff]/45'
        : 'lg:from-[#0c2d3d] lg:via-[#0c2d3d]/45',
      accentBg: isLight ? 'bg-cyan-600' : 'bg-cyan-400',
      accentText: isLight ? 'text-cyan-700' : 'text-cyan-300',
      glow: isLight ? 'rgba(6, 182, 212, 0.20)' : 'rgba(6, 182, 212, 0.28)',
      shadow: isLight
        ? '0 22px 50px -22px rgba(8, 145, 178, 0.26), 0 4px 16px -6px rgba(15, 23, 42, 0.08)'
        : '0 24px 60px -20px rgba(6, 182, 212, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.08) inset',
      btnBg: isLight
        ? 'bg-cyan-600 hover:bg-cyan-700 text-white shadow-cyan-600/25'
        : 'bg-cyan-400 hover:bg-cyan-300 text-slate-950 shadow-cyan-500/25',
      playIcon: isLight ? 'text-cyan-600 fill-cyan-600' : 'text-cyan-300 fill-cyan-300',
      kicker: language === 'bn' ? 'হাই-স্পিড সলিউশন' : language === 'ar' ? 'حلول سريعة' : 'High-Speed Build'
    },
    {
      gradient: isLight
        ? 'from-[#fff7ea] via-[#fffcf5] to-[#fdecd2]'
        : 'from-[#1b140c] via-[#2c1f11] to-[#120d08]',
      leftFade: isLight
        ? 'lg:from-[#fffcf5] lg:via-[#fffcf5]/45'
        : 'lg:from-[#2c1f11] lg:via-[#2c1f11]/45',
      accentBg: isLight ? 'bg-amber-600' : 'bg-amber-400',
      accentText: isLight ? 'text-amber-700' : 'text-amber-300',
      glow: isLight ? 'rgba(245, 158, 11, 0.20)' : 'rgba(245, 158, 11, 0.24)',
      shadow: isLight
        ? '0 22px 50px -22px rgba(217, 119, 6, 0.25), 0 4px 16px -6px rgba(15, 23, 42, 0.08)'
        : '0 24px 60px -20px rgba(245, 158, 11, 0.26), 0 0 0 1px rgba(255, 255, 255, 0.08) inset',
      btnBg: isLight
        ? 'bg-amber-600 hover:bg-amber-700 text-white shadow-amber-600/25'
        : 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-amber-500/25',
      playIcon: isLight ? 'text-amber-600 fill-amber-600' : 'text-amber-300 fill-amber-300',
      kicker: language === 'bn' ? 'বেস্টসেলার পিক' : language === 'ar' ? 'الأكثر مبيعاً' : 'Bestseller Pick'
    },
    {
      gradient: isLight
        ? 'from-[#faf0ff] via-[#fdf9ff] to-[#f0ddff]'
        : 'from-[#190f24] via-[#2a173d] to-[#100918]',
      leftFade: isLight
        ? 'lg:from-[#fdf9ff] lg:via-[#fdf9ff]/45'
        : 'lg:from-[#2a173d] lg:via-[#2a173d]/45',
      accentBg: isLight ? 'bg-purple-600' : 'bg-purple-400',
      accentText: isLight ? 'text-purple-700' : 'text-purple-300',
      glow: isLight ? 'rgba(168, 85, 247, 0.20)' : 'rgba(168, 85, 247, 0.28)',
      shadow: isLight
        ? '0 22px 50px -22px rgba(147, 51, 234, 0.24), 0 4px 16px -6px rgba(15, 23, 42, 0.08)'
        : '0 24px 60px -20px rgba(168, 85, 247, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.08) inset',
      btnBg: isLight
        ? 'bg-purple-600 hover:bg-purple-700 text-white shadow-purple-600/25'
        : 'bg-purple-400 hover:bg-purple-300 text-slate-950 shadow-purple-500/25',
      playIcon: isLight ? 'text-purple-600 fill-purple-600' : 'text-purple-300 fill-purple-300',
      kicker: language === 'bn' ? 'প্রিমিয়াম ভেরিফাইড' : language === 'ar' ? 'كود موثق' : 'Verified Source'
    },
    {
      gradient: isLight
        ? 'from-[#edf5ff] via-[#f7fbff] to-[#dbeafe]'
        : 'from-[#0c192d] via-[#152d4f] to-[#091324]',
      leftFade: isLight
        ? 'lg:from-[#f7fbff] lg:via-[#f7fbff]/45'
        : 'lg:from-[#152d4f] lg:via-[#152d4f]/45',
      accentBg: isLight ? 'bg-blue-600' : 'bg-sky-400',
      accentText: isLight ? 'text-blue-700' : 'text-sky-300',
      glow: isLight ? 'rgba(59, 130, 246, 0.20)' : 'rgba(14, 165, 233, 0.28)',
      shadow: isLight
        ? '0 22px 50px -22px rgba(37, 99, 235, 0.26), 0 4px 16px -6px rgba(15, 23, 42, 0.08)'
        : '0 24px 60px -20px rgba(14, 165, 233, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.08) inset',
      btnBg: isLight
        ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/25'
        : 'bg-sky-400 hover:bg-sky-300 text-slate-950 shadow-sky-500/25',
      playIcon: isLight ? 'text-blue-600 fill-blue-600' : 'text-sky-300 fill-sky-300',
      kicker: language === 'bn' ? 'নতুন রিলিজ' : language === 'ar' ? 'إصدار جديد' : 'New Release'
    }
  ];

  const currentTheme = themeAccents[currentIndex % themeAccents.length];
  const isWishlisted = wishlist.includes(currentSlide.id);

  const originalPrice = currentSlide.discountPrice
    ? currentSlide.price
    : Math.round(currentSlide.price * 1.35);
  const activePrice = currentSlide.discountPrice || currentSlide.price;
  const discountPercent = Math.round(((originalPrice - activePrice) / originalPrice) * 100);

  const slideTitle =
    language === 'bn'
      ? currentSlide.nameBn || currentSlide.name
      : language === 'ar'
      ? currentSlide.nameAr || currentSlide.name
      : currentSlide.name;

  const slideDesc =
    language === 'bn'
      ? currentSlide.descriptionBn || currentSlide.description
      : language === 'ar'
      ? currentSlide.descriptionAr || currentSlide.description
      : currentSlide.description;

  const slideFeatures = (
    language === 'bn' && currentSlide.featuresBn?.length
      ? currentSlide.featuresBn
      : language === 'ar' && currentSlide.featuresAr?.length
      ? currentSlide.featuresAr
      : currentSlide.features
  )?.slice(0, 3) || [
    language === 'bn' ? 'রেসপন্সিভ ডিজাইন' : 'Responsive Layout',
    language === 'bn' ? 'অ্যাডমিন কন্ট্রোল প্যানেল' : 'Admin Control Panel',
    language === 'bn' ? 'পেমেন্ট গেটওয়ে রেডি' : 'Payment Gateways Ready'
  ];

  const textVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 48 : -48,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: 'spring' as const, stiffness: 320, damping: 32 },
        opacity: { duration: 0.3 }
      }
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -48 : 48,
      opacity: 0,
      transition: {
        x: { type: 'spring' as const, stiffness: 320, damping: 32 },
        opacity: { duration: 0.2 }
      }
    })
  };

  const imageVariants = {
    enter: (dir: number) => ({
      scale: 1.07,
      opacity: 0,
      x: dir > 0 ? 32 : -32
    }),
    center: {
      scale: 1,
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1] as const
      }
    },
    exit: (dir: number) => ({
      scale: 1.04,
      opacity: 0,
      x: dir > 0 ? -24 : 24,
      transition: {
        duration: 0.3
      }
    })
  };

  const imageFailed = !currentSlide.image || failedImages[currentSlide.id];

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 select-none"
      id="digital-store-google-play-hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {/* Modern Dual-Theme 2-Column Split Featured Product Billboard */}
      <div
        className={`relative rounded-[24px] sm:rounded-[30px] bg-gradient-to-br ${currentTheme.gradient} ${
          isLight
            ? 'text-slate-900 border border-slate-200/80'
            : 'text-white border border-white/10'
        } overflow-hidden transition-all duration-700`}
        style={{
          boxShadow: currentTheme.shadow
        }}
      >
        {/* Subtle Ambient Glow */}
        <div
          className={`absolute -top-28 -left-24 w-80 h-80 rounded-full blur-3xl pointer-events-none transition-all duration-700 ${
            isLight ? 'opacity-55' : 'opacity-45'
          }`}
          style={{ background: currentTheme.glow }}
        />
        <div
          className={`absolute -bottom-24 left-1/3 w-72 h-72 rounded-full blur-3xl pointer-events-none transition-all duration-700 ${
            isLight ? 'opacity-40' : 'opacity-25'
          }`}
          style={{ background: currentTheme.glow }}
        />

        {/* Main Split Grid: Left Product Details | Right Full Product Image */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[420px] lg:min-h-[440px]">
          {/* LEFT SIDE: Product Details */}
          <div className="order-2 lg:order-1 lg:col-span-6 xl:col-span-6 relative z-10 flex flex-col justify-between p-4 sm:p-8 lg:p-10 xl:p-12">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={`details-${currentSlide.id}-${currentIndex}`}
                custom={direction}
                variants={textVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="flex flex-col justify-center space-y-4 my-auto text-start"
              >
                {/* Clean Unboxed Metadata Line */}
                <div
                  className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium ${
                    isLight ? 'text-slate-600' : 'text-slate-300'
                  }`}
                >
                  <span className={`font-bold ${currentTheme.accentText}`}>
                    {currentTheme.kicker}
                  </span>
                  <span aria-hidden="true" className={isLight ? 'text-slate-300' : 'text-white/25'}>·</span>
                  <span>{getCatName(currentSlide.category)}</span>
                  <span aria-hidden="true" className={isLight ? 'text-slate-300' : 'text-white/25'}>·</span>
                  <span className={`inline-flex items-center gap-1 ${isLight ? 'text-slate-700' : 'text-slate-200'}`}>
                    <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${isLight ? 'text-emerald-600' : 'text-emerald-400'}`} />
                    WebzoneBD Verified
                  </span>
                </div>

                {/* Product Headline */}
                <h2
                  className={`text-2xl sm:text-3xl lg:text-[2.15rem] xl:text-[2.35rem] font-black font-display tracking-tight leading-[1.16] text-balance ${
                    isLight ? 'text-slate-900' : 'text-white'
                  }`}
                >
                  {slideTitle}
                </h2>

                {/* Trust & Stats Strip */}
                <div
                  className={`flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs border-y py-2.5 ${
                    isLight
                      ? 'text-slate-700 border-slate-900/10'
                      : 'text-slate-200 border-white/10'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <span className={`font-bold text-sm font-mono tabular-nums ${isLight ? 'text-slate-900' : 'text-white'}`}>
                      {currentSlide.rating.toFixed(1)}
                    </span>
                    <div className="flex items-center text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < Math.floor(currentSlide.rating)
                              ? 'fill-amber-400 text-amber-400'
                              : isLight
                              ? 'text-slate-300'
                              : 'text-slate-600'
                          }`}
                        />
                      ))}
                    </div>
                    <span className={`font-mono tabular-nums ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                      ({currentSlide.reviewsCount || 48})
                    </span>
                  </div>

                  <span aria-hidden="true" className={`hidden sm:inline ${isLight ? 'text-slate-300' : 'text-white/20'}`}>|</span>

                  <div className={`flex items-center gap-1 font-mono tabular-nums ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                    <Download className={`w-3.5 h-3.5 ${isLight ? 'text-slate-500' : 'text-slate-400'}`} />
                    <span className={`font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>
                      {currentSlide.downloadsCount || 240}+
                    </span>
                    <span>{language === 'bn' ? 'ডাউনলোড' : 'Downloads'}</span>
                  </div>

                  <span aria-hidden="true" className={`hidden sm:inline ${isLight ? 'text-slate-300' : 'text-white/20'}`}>|</span>

                  <div className={`flex items-center gap-1 font-medium ${isLight ? 'text-emerald-700' : 'text-emerald-300'}`}>
                    <ShieldCheck className={`w-3.5 h-3.5 shrink-0 ${isLight ? 'text-emerald-600' : 'text-emerald-400'}`} />
                    <span>{language === 'bn' ? 'ক্লিন সোর্স কোড' : 'Full Source Code'}</span>
                  </div>
                </div>

                {/* Product Description */}
                <p
                  className={`text-sm sm:text-[15px] line-clamp-2 sm:line-clamp-3 leading-relaxed max-w-xl ${
                    isLight ? 'text-slate-600' : 'text-slate-200/90'
                  }`}
                >
                  {slideDesc}
                </p>

                {/* Key Highlights */}
                <div className={`flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs ${isLight ? 'text-slate-700' : 'text-slate-200'}`}>
                  {slideFeatures.map((feat, idx) => (
                    <span key={idx} className="inline-flex items-center gap-1.5">
                      <Code2 className={`w-3.5 h-3.5 shrink-0 ${currentTheme.accentText}`} />
                      <span className="truncate max-w-[200px]">{feat}</span>
                    </span>
                  ))}
                </div>

                {/* Price & Single-Line Actions Row */}
                <div className="pt-2 flex flex-col gap-3">
                  {/* Price */}
                  <div className="flex items-baseline gap-2.5 shrink-0">
                    <span
                      className={`text-2xl sm:text-[1.75rem] font-black font-mono tabular-nums tracking-tight ${
                        isLight ? 'text-slate-900' : 'text-white'
                      }`}
                    >
                      {formatPrice(activePrice)}
                    </span>
                    {originalPrice > activePrice && (
                      <>
                        <span className={`text-xs sm:text-sm font-mono tabular-nums line-through ${isLight ? 'text-slate-400' : 'text-slate-400'}`}>
                          {formatPrice(originalPrice)}
                        </span>
                        <span className={`text-[11px] font-bold font-mono ${isLight ? 'text-emerald-700' : 'text-emerald-300'}`}>
                          -{discountPercent}%
                        </span>
                      </>
                    )}
                  </div>

                  {/* Single-Line Action Buttons: Quick Buy · View · Live Demo · Wishlist */}
                  <div className="flex flex-nowrap items-center gap-1.5 sm:gap-2 w-full">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onQuickBuy) {
                          onQuickBuy(currentSlide, e);
                        } else {
                          addToCart(currentSlide, e);
                          if (setCartOpen) setCartOpen(true);
                          if (triggerToast) {
                            triggerToast(
                              language === 'bn'
                                ? `${currentSlide.nameBn || currentSlide.name} কার্টে যোগ হয়েছে!`
                                : `${currentSlide.name} added! Redirecting to checkout...`
                            );
                          }
                        }
                      }}
                      className={`flex-1 min-w-0 px-2.5 sm:px-4 py-2 sm:py-2.5 rounded-xl text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1.5 shadow-lg transition-all duration-150 active:scale-95 cursor-pointer whitespace-nowrap ${currentTheme.btnBg}`}
                    >
                      <Zap className="w-3.5 h-3.5 fill-current shrink-0" />
                      <span className="truncate">
                        {language === 'bn'
                          ? 'এখনই কিনুন'
                          : language === 'ar'
                          ? 'شراء سريع'
                          : 'Quick Buy'}
                      </span>
                    </button>

                    {onViewProduct && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onViewProduct(currentSlide);
                        }}
                        className={`px-2.5 sm:px-3 py-2 sm:py-2.5 rounded-xl border text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                          isLight
                            ? 'text-slate-700 hover:text-slate-900 bg-white/80 hover:bg-white border-slate-300/80'
                            : 'text-slate-200 hover:text-white bg-white/8 hover:bg-white/18 border-white/12'
                        }`}
                        title={language === 'bn' ? 'বিস্তারিত দেখুন' : 'View Details'}
                        aria-label={language === 'bn' ? 'বিস্তারিত দেখুন' : 'View Details'}
                      >
                        <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                        <span className="hidden sm:inline">
                          {language === 'bn' ? 'দেখুন' : language === 'ar' ? 'عرض' : 'View'}
                        </span>
                      </button>
                    )}

                    {currentSlide.demoUrl && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          window.open(currentSlide.demoUrl, '_blank', 'noopener,noreferrer');
                        }}
                        className={`px-2.5 sm:px-3.5 py-2 sm:py-2.5 rounded-xl text-[11px] sm:text-xs font-semibold border backdrop-blur-sm flex items-center justify-center gap-1 transition-all duration-150 active:scale-95 cursor-pointer whitespace-nowrap shrink-0 ${
                          isLight
                            ? 'text-slate-800 bg-white/80 hover:bg-white border-slate-300/80 shadow-xs'
                            : 'text-white bg-white/10 hover:bg-white/20 border-white/15'
                        }`}
                      >
                        <Play className={`w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 ${currentTheme.playIcon}`} />
                        <span>
                          {language === 'bn'
                            ? 'লাইভ ডেমো'
                            : language === 'ar'
                            ? 'معاينة حية'
                            : 'Live Demo'}
                        </span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!isWishlisted) {
                          setRecentlyAddedId(currentSlide.id);
                          setTimeout(() => {
                            setRecentlyAddedId((prev) =>
                              prev === currentSlide.id ? null : prev
                            );
                          }, 850);
                        }
                        toggleWishlist(currentSlide.id);
                        if (triggerToast) {
                          triggerToast(
                            isWishlisted ? 'Removed from wishlist' : 'Added to wishlist'
                          );
                        }
                      }}
                      className={`relative p-2 sm:p-2.5 rounded-xl border transition-all duration-150 cursor-pointer active:scale-95 shrink-0 ${
                        isWishlisted
                          ? isLight
                            ? 'bg-rose-50 text-rose-600 border-rose-300'
                            : 'bg-rose-500/20 text-rose-400 border-rose-500/40'
                          : isLight
                          ? 'bg-white/80 text-slate-600 hover:text-rose-600 border-slate-300/80 hover:bg-white'
                          : 'bg-white/8 text-slate-200 hover:text-white border-white/12 hover:bg-white/18'
                      }`}
                      title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                      aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                    >
                      {recentlyAddedId === currentSlide.id && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 rounded-xl bg-rose-500/35 animate-heart-ring pointer-events-none"
                        />
                      )}
                      <Heart
                        className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-colors duration-200 ${
                          recentlyAddedId === currentSlide.id
                            ? 'fill-rose-500 text-rose-500 animate-heart-pulse'
                            : isWishlisted
                            ? 'fill-rose-500 text-rose-500'
                            : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Bottom Progress Indicators */}
            <div
              className={`mt-6 pt-4 border-t flex items-center justify-between gap-4 ${
                isLight ? 'border-slate-900/10' : 'border-white/10'
              }`}
            >
              <div className="flex items-center gap-2">
                {slides.map((slide, idx) => {
                  const isActive = idx === currentIndex;
                  return (
                    <button
                      key={`bar-${slide.id}-${idx}`}
                      type="button"
                      onClick={() => {
                        setDirection(idx > currentIndex ? 1 : -1);
                        setCurrentIndex(idx);
                      }}
                      className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                        isActive
                          ? isLight
                            ? 'w-11 sm:w-14 bg-slate-900/12'
                            : 'w-11 sm:w-14 bg-white/25'
                          : isLight
                          ? 'w-4 sm:w-5 bg-slate-900/10 hover:bg-slate-900/20'
                          : 'w-4 sm:w-5 bg-white/15 hover:bg-white/30'
                      }`}
                      title={slide.name}
                      aria-label={`Slide ${idx + 1}: ${slide.name}`}
                    >
                      {isActive && (
                        <motion.div
                          key={`prog-${currentIndex}-${isPaused}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: isPaused ? 0 : SLIDE_DURATION / 1000,
                            ease: 'linear'
                          }}
                          style={{ transformOrigin: isRtl ? 'right' : 'left' }}
                          className={`h-full w-full ${currentTheme.accentBg} rounded-full`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className={`flex items-center gap-2 text-xs font-mono tabular-nums ${isLight ? 'text-slate-500' : 'text-slate-300'}`}>
                <span className={`font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>0{currentIndex + 1}</span>
                <span className={isLight ? 'text-slate-300' : 'text-white/30'}>/</span>
                <span className={isLight ? 'text-slate-500' : 'text-slate-400'}>0{slides.length}</span>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Full Product Image Showcase */}
          <div
            className={`order-1 lg:order-2 lg:col-span-6 xl:col-span-6 relative min-h-[240px] sm:min-h-[300px] lg:min-h-full overflow-hidden ${
              isLight ? 'bg-slate-100' : 'bg-slate-900/60'
            }`}
          >
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={`img-${currentSlide.id}-${currentIndex}`}
                custom={direction}
                variants={imageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="relative w-full h-full min-h-[240px] sm:min-h-[300px] lg:min-h-[440px]"
              >
                {!imageFailed ? (
                  <img
                    src={currentSlide.image}
                    alt={slideTitle}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages(prev => ({ ...prev, [currentSlide.id]: true }))
                    }
                    className="w-full h-full object-cover object-center absolute inset-0"
                  />
                ) : (
                  <div
                    className={`absolute inset-0 flex flex-col items-center justify-center gap-3 p-8 text-center ${
                      isLight
                        ? 'bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200 text-slate-600'
                        : 'bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 text-slate-300'
                    }`}
                  >
                    <Layers className="w-12 h-12 opacity-60" />
                    <span className="text-sm font-semibold max-w-xs">{slideTitle}</span>
                  </div>
                )}

                {/* Measured seamless edge blend into left details column */}
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-t ${
                    isLight
                      ? 'from-white/30 via-transparent to-transparent'
                      : 'from-black/45 via-transparent to-black/15'
                  } ${isRtl ? 'lg:bg-gradient-to-l' : 'lg:bg-gradient-to-r'} ${currentTheme.leftFade} lg:to-transparent`}
                />
              </motion.div>
            </AnimatePresence>

            {/* Prev / Next Navigation Controls */}
            <button
              type="button"
              onClick={isRtl ? handleNext : handlePrev}
              aria-label="Previous Slide"
              className={`absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border backdrop-blur-md flex items-center justify-center transition-all duration-150 active:scale-90 cursor-pointer z-20 shadow-lg ${
                isLight
                  ? 'bg-white/80 hover:bg-white text-slate-800 border-slate-200/80'
                  : 'bg-black/45 hover:bg-black/75 text-white border-white/15'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={isRtl ? handlePrev : handleNext}
              aria-label="Next Slide"
              className={`absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border backdrop-blur-md flex items-center justify-center transition-all duration-150 active:scale-90 cursor-pointer z-20 shadow-lg ${
                isLight
                  ? 'bg-white/80 hover:bg-white text-slate-800 border-slate-200/80'
                  : 'bg-black/45 hover:bg-black/75 text-white border-white/15'
              }`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Desktop Mini Quick-Select Strip */}
        <div
          className={`hidden md:grid md:grid-cols-3 lg:grid-cols-6 border-t backdrop-blur-md transition-colors duration-300 ${
            isLight
              ? 'border-slate-900/10 bg-white/75'
              : 'border-white/10 bg-black/35'
          }`}
        >
          {slides.map((slide, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={`thumb-${slide.id}-${idx}`}
                type="button"
                onClick={() => {
                  setDirection(idx > currentIndex ? 1 : -1);
                  setCurrentIndex(idx);
                }}
                className={`p-3 text-start transition-colors duration-150 flex items-center gap-2.5 border-e relative cursor-pointer ${
                  isLight
                    ? isActive
                      ? 'bg-white text-slate-900 border-slate-200/70'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/65 border-slate-200/60'
                    : isActive
                    ? 'bg-white/10 text-white border-white/5'
                    : 'text-slate-400 hover:text-white hover:bg-white/5 border-white/5'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeSlideIndicator"
                    className={`absolute top-0 inset-x-0 h-0.5 ${currentTheme.accentBg}`}
                  />
                )}
                <img
                  src={slide.image}
                  alt={slide.name}
                  referrerPolicy="no-referrer"
                  className={`w-8 h-8 rounded-lg object-cover border shrink-0 ${
                    isLight
                      ? isActive
                        ? 'border-slate-300 shadow-xs'
                        : 'border-slate-200'
                      : isActive
                      ? 'border-white/40'
                      : 'border-white/10'
                  }`}
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-bold truncate leading-tight">
                    {language === 'bn' ? slide.nameBn || slide.name : slide.name}
                  </p>
                  <p className={`text-[10px] font-mono tabular-nums truncate ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                    {formatPrice(slide.discountPrice || slide.price)}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

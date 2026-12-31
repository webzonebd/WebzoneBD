import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, Shield, Award } from 'lucide-react';
import { Language, Theme, Currency, Product } from '../types';
import HeroDomainHostingCard from './HeroDomainHostingCard';
import HeroProductSearchBar from './HeroProductSearchBar';

interface HeroProps {
  language: Language;
  theme?: Theme;
  currency?: Currency;
  currencySettings?: any;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  setCurrentPage: (page: string) => void;
  triggerToast?: (msg: string) => void;
  addToCart?: (product: Product) => void;
}

export default function Hero({ language, theme = 'dark', currency = 'BDT', currencySettings, searchTerm, setSearchTerm, setCurrentPage, triggerToast, addToCart }: HeroProps) {
  const [activeClientsCount, setActiveClientsCount] = useState(880);
  
  // Canvas particle reference for cyber background animation
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Dynamic text animation states
  const [animatedIndex, setAnimatedIndex] = useState(0);
  const animatedOffers = [
    { en: 'Domain Registration', bn: 'ডোমেন রেজিস্ট্রেশন', ar: 'تسجيل النطاق' },
    { en: 'Share & Cloud Hosting', bn: 'শেয়ার ও ক্লাউড হোস্টিং', ar: 'استضافة مشتركة وسحابية' },
    { en: 'Reseller Hosting', bn: 'রিসেলার হোস্টিং', ar: 'استضافة الموزعين' },
    { en: 'Business Website', bn: 'বিজনেস ওয়েবসাইট', ar: 'موقع أعمال تجاري' },
    { en: 'Blog & News Portal', bn: 'ব্লগ ও নিউজ পোর্টাল', ar: 'مدونة وبوابة إخبارية' },
    { en: 'eCommerce Website', bn: 'ই-কমার্স ওয়েবসাইট', ar: 'متجر إلكتروني متكامل' },
    { en: 'Digital Marketing', bn: 'ডিজিটাল মার্কেটিং', ar: 'التسويق الرقمي' }
  ];

  useEffect(() => {
    const textTimer = setInterval(() => {
      setAnimatedIndex((prev) => (prev + 1) % animatedOffers.length);
    }, 2500);
    return () => clearInterval(textTimer);
  }, [animatedOffers.length]);

  // Real-time micro statistics simulation for active sessions
  useEffect(() => {
    const valInterval = setInterval(() => {
      setActiveClientsCount(prev => prev + (Math.random() > 0.6 ? 1 : 0));
    }, 4000);
    return () => clearInterval(valInterval);
  }, []);

  // Canvas background particle & network lines animation (GPU-friendly & pauses off-screen)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let animationFrameId = 0;
    let isRunning = true;
    let isInView = true;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize, { passive: true });

    const particlesCount = width >= 768 ? 32 : 22;
    const isLightMode = theme === 'light';
    const maxDist = 115;
    const maxDistSq = maxDist * maxDist;

    const lightColors = [
      'rgba(147, 51, 234, ',
      'rgba(6, 182, 212, ',
      'rgba(99, 102, 241, ',
      'rgba(236, 72, 153, '
    ];

    const darkColors = [
      'rgba(168, 85, 247, ',
      'rgba(56, 189, 248, ',
      'rgba(99, 102, 241, ',
      'rgba(244, 114, 182, '
    ];

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      colorBase: string;
    }> = [];

    for (let i = 0; i < particlesCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2.2 + 1,
        alpha: isLightMode ? Math.random() * 0.55 + 0.25 : Math.random() * 0.5 + 0.22,
        colorBase: isLightMode
          ? lightColors[i % lightColors.length]
          : darkColors[i % darkColors.length]
      });
    }

    const render = () => {
      if (!isRunning || !isInView || document.hidden) {
        animationFrameId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.fillStyle = `${p.colorBase}${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistSq) {
            const dist = Math.sqrt(distSq);
            ctx.strokeStyle = isLightMode
              ? `rgba(99, 102, 241, ${0.2 * (1 - dist / maxDist)})`
              : `rgba(139, 92, 246, ${0.18 * (1 - dist / maxDist)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    const startIfNeeded = () => {
      if (isRunning && isInView && !document.hidden && !animationFrameId) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
        startIfNeeded();
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const handleVisibility = () => startIfNeeded();
    document.addEventListener('visibilitychange', handleVisibility);

    startIfNeeded();

    return () => {
      isRunning = false;
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('resize', handleResize);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  const t = {
    en: {
      tag: "Your Digital Growth Partner",
      titleStart: "Your Digital Growth Partner,",
      titleSpan: "WebzoneBD iT Services",
      desktopTitleTop: "Your Digital Growth Partner",
      desktopTitleBottom: "WebzoneBD iT Services",
      tagline: "How can we help you build and grow your business online, Our Team is Ready to assist you.",
      searchPlaceholder: "Search themes, PHP scripts, plugins and templates...",
      btnPrimary: "Explore Digital Store",
      btnSecondary: "Request Consultation"
    },
    bn: {
      tag: "আপনার ডিজিটাল গ্রোথ পার্টনার",
      titleStart: "আপনার ডিজিটাল পার্টনার,",
      titleSpan: "ওয়েবজোনবিডি আইটি সার্ভিসেস",
      desktopTitleTop: "আপনার ডিজিটাল গ্রোথ পার্টনার",
      desktopTitleBottom: "WebzoneBD iT Services",
      tagline: "অনলাইনে আপনার ব্যবসা তৈরি এবং বৃদ্ধি করতে আমরা কীভাবে সাহায্য করতে পারি, আমাদের টিম আপনাকে সহায়তা করতে প্রস্তুত।",
      searchPlaceholder: "সার্চ করুন পিএইচপি স্ক্রিপ্ট, ওয়ার্ডপ্রেস থিম বা হোস্টিং প্যাকেজ...",
      btnPrimary: "ডিজিটাল স্টোর অন্বেষণ করুন",
      btnSecondary: "ফ্রি কাস্টম কনসালটেশন"
    },
    ar: {
      tag: "شريكك في النمو الرقمي",
      titleStart: "شريكك في النمو الرقمي،",
      titleSpan: "ويب زون بي دي لخدمات تقنية المعلومات",
      desktopTitleTop: "شريكك في النمو الرقمي",
      desktopTitleBottom: "WebzoneBD iT Services",
      tagline: "كيف يمكننا مساعدتك في بناء وتطوير أعمالك التجارية عبر الإنترنت، فريقنا جاهز دائماً لمساعدتك.",
      searchPlaceholder: "ابحث عن خوادم، سكربتات لارافيل وتطبيقات ووردبريس المعتمدة...",
      btnPrimary: "زيارة المتجر الرقمي",
      btnSecondary: "طلب استشارة هندسية"
    }
  }[language] || {
    tag: "Your Digital Growth Partner",
    titleStart: "Your Digital Growth Partner,",
    titleSpan: "WebzoneBD iT Services",
    desktopTitleTop: "Your Digital Growth Partner",
    desktopTitleBottom: "WebzoneBD iT Services",
    tagline: "How can we help you build and grow your business online, Our Team is Ready to assist you.",
    searchPlaceholder: "Search PHP scripts, WordPress themes, Blogger templates...",
    btnPrimary: "Explore Digital Store",
    btnSecondary: "Free Agency Custom Consultation"
  };


  // Fast, crisp GPU-only staggered entrance animation variants for Hero
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.055,
        delayChildren: 0.01
      }
    }
  };

  // Badge entrance variant
  const badgeVariants = {
    hidden: { opacity: 0, y: -12, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.38,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  // H1 Main Title entrance variant (crisp from frame 1, no heavy blur repaint)
  const h1Variants = {
    hidden: { opacity: 0, y: 18, scale: 0.985 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.48,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  // H2 Subheading / Dynamic Showcase & Tagline entrance variant
  const h2Variants = {
    hidden: { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.44,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  // Search Bar entrance variant
  const searchVariants = {
    hidden: { opacity: 0, y: 14, scale: 0.985 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  // CTA Buttons Container with crisp inner stagger
  const ctaContainerVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: 0.06,
        delayChildren: 0.02
      }
    }
  };

  // Individual CTA Button variant (snappy smooth spring)
  const ctaButtonVariants = {
    hidden: { opacity: 0, y: 10, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 240,
        damping: 22,
        mass: 0.7
      }
    }
  };

  // Trust badges footer entrance variant
  const trustBadgesVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.42,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  const isLight = theme === 'light';

  return (
    <section 
      className={`relative overflow-hidden pt-2 pb-6 sm:pt-3 sm:pb-8 md:pt-4 md:pb-14 lg:pt-5 lg:pb-16 transition-colors duration-500 border-b ${
        isLight 
          ? 'bg-gradient-to-br from-slate-50 via-purple-50/80 to-cyan-50/70 text-slate-900 border-purple-200/80' 
          : 'bg-[#0F172A] text-slate-100 border-violet-900/40'
      }`} 
      id="hero-showcase"
    >
      {/* Canvas background particle & mesh layer */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      />

      {/* GPU-smooth ambient glowing orbs */}
      <div
        className={`absolute top-1/4 left-[-10%] w-[520px] h-[520px] rounded-full pointer-events-none z-0 animate-orb-a ${
          isLight
            ? 'bg-gradient-to-r from-purple-300/55 via-indigo-200/45 to-cyan-300/45 blur-[64px]'
            : 'bg-gradient-to-r from-[#6D28D9]/28 to-[#8B5CF6]/18 blur-[72px]'
        }`}
      />
      <div
        className={`absolute bottom-[-10%] right-[-5%] w-[620px] h-[620px] rounded-full pointer-events-none z-0 animate-orb-b ${
          isLight
            ? 'bg-gradient-to-r from-pink-300/45 via-rose-200/38 to-purple-300/45 blur-[68px]'
            : 'bg-gradient-to-r from-[#A855F7]/22 to-[#6D28D9]/22 blur-[72px]'
        }`}
      />
      <div
        className={`absolute top-[-5%] right-[25%] w-[450px] h-[450px] rounded-full pointer-events-none z-0 animate-orb-c ${
          isLight
            ? 'bg-gradient-to-r from-cyan-300/45 via-teal-200/38 to-blue-300/38 blur-[60px]'
            : 'bg-gradient-to-r from-[#06B6D4]/18 to-[#3B82F6]/18 blur-[68px]'
        }`}
      />

      {/* Ambient Radial Light Beam & Tech Grid Lines */}
      <div className={`absolute inset-0 pointer-events-none z-0 ${
        isLight 
          ? 'bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent' 
          : 'bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-indigo-500/15 via-transparent to-transparent'
      }`} />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808010_1px,transparent_1px),linear-gradient(to_bottom,#80808010_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-60 z-0" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-20">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 xl:gap-12 lg:items-center">
          {/* Left Side (Desktop): Product Promotion (Centered) | Mobile/Tablet: Full Centered Hero */}
          <motion.div
            className="text-center space-y-2.5 sm:space-y-4 md:space-y-7 lg:space-y-5 xl:space-y-6 max-w-4xl lg:max-w-none mx-auto lg:col-span-6 lg:flex lg:flex-col lg:items-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Trust endorsement premium badge */}
            <motion.div
              variants={badgeVariants}
              className="inline-flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full glass-highlight-premium text-xs font-bold font-sans hover:scale-[1.03] transition-all duration-300 select-none text-left shadow-md sm:shadow-lg overflow-hidden relative"
            >
              {/* Background animated gradient shift overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-cyan-400/25 to-indigo-500/10 opacity-70 animate-gradient-shift pointer-events-none" />

              <span className="flex h-2 w-2 sm:h-2.5 sm:w-2.5 relative z-10 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-blue-600 dark:bg-cyan-400"></span>
              </span>
              <span className="relative z-10 text-semibold tracking-[0.06em] sm:tracking-wide text-blue-700 dark:text-cyan-300 text-[10.5px] sm:text-[13px] uppercase text-glow-premium font-display font-black">
                {t.tag}
              </span>
            </motion.div>

            {/* Heading H1 - WebzoneBD iT Services */}
            <motion.h1
              variants={h1Variants}
              className="text-center font-display leading-[1.12] md:leading-[1.12] lg:leading-[1.1] tracking-tight"
            >
              {/* Mobile & Tablet headline */}
              <span className="block lg:hidden text-[24px] sm:text-4xl md:text-[46px] font-black tracking-tight animate-glow-text shine-overlay py-0.5 sm:py-1.5 select-none">
                {t.titleSpan}
              </span>

              {/* Desktop headline */}
              <span className="hidden lg:inline-block text-[36px] xl:text-[46px] font-black tracking-tight animate-glow-text leading-[1.18] pb-1.5 select-none">
                {t.desktopTitleBottom}
              </span>
            </motion.h1>

            {/* Heading H2 - Dynamic Rotating Services and Agency Tagline with staggered entrance animation */}
            <motion.h2
              variants={h2Variants}
              className="space-y-1 sm:space-y-2.5 md:space-y-5 lg:space-y-3.5 max-w-3xl lg:max-w-xl mx-auto w-full"
            >
              {/* Animated services list */}
              <div className="relative w-full h-[1.6rem] sm:h-[2.3rem] md:h-[2.9rem] lg:h-[2.8rem] xl:h-[3.2rem] overflow-hidden flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={animatedIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block text-[15.5px] sm:text-xl md:text-3xl lg:text-[26px] xl:text-[30px] font-extrabold leading-[1.2] text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-violet-600 to-fuchsia-600 dark:from-cyan-300 dark:via-violet-300 dark:to-pink-400 select-none"
                  >
                    {language === 'bn' ? animatedOffers[animatedIndex].bn : language === 'ar' ? animatedOffers[animatedIndex].ar : animatedOffers[animatedIndex].en}
                  </motion.span>
                </AnimatePresence>
              </div>

              {/* Subtitle description tagline */}
              <p className="text-[12.5px] sm:text-[15px] md:text-[17px] lg:text-[16px] xl:text-[17px] text-slate-600 dark:text-slate-300 max-w-[340px] sm:max-w-xl md:max-w-2xl lg:max-w-xl mx-auto leading-[1.45] sm:leading-relaxed font-sans font-normal">
                {t.tagline}
              </p>
            </motion.h2>

            {/* Desktop: Product Search Bar | Mobile/Tablet: Domain & Hosting Search Card matching Desktop */}
            <motion.div variants={searchVariants} className="relative max-w-xl md:max-w-2xl lg:max-w-xl mx-auto w-full z-20">
              <div className="hidden lg:block">
                <HeroProductSearchBar
                  language={language}
                  searchTerm={searchTerm}
                  setSearchTerm={setSearchTerm}
                  setCurrentPage={setCurrentPage}
                  triggerToast={triggerToast}
                  variant="hero"
                />
              </div>

              <div className="lg:hidden mt-1 text-start">
                <HeroDomainHostingCard
                  language={language}
                  theme={theme}
                  currency={currency}
                  currencySettings={currencySettings}
                  setCurrentPage={setCurrentPage}
                  triggerToast={triggerToast}
                  layoutIdPrefix="mobile"
                />
              </div>
            </motion.div>

            {/* Staggered CTA Action Buttons */}
            <motion.div
              variants={ctaContainerVariants}
              className="pt-1.5 sm:pt-3 md:pt-5 lg:pt-2 flex flex-row justify-center items-center gap-2.5 sm:gap-3.5 md:gap-4 max-w-md md:max-w-2xl lg:max-w-none mx-auto px-1 lg:px-0"
            >
              <motion.button
                variants={ctaButtonVariants}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setCurrentPage('marketplace')}
                className="w-1/2 sm:w-auto px-4 sm:px-8 lg:px-7 py-3 sm:py-4 lg:py-3.5 bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-600 dark:to-cyan-500 text-white font-extrabold text-xs sm:text-sm md:text-[15px] lg:text-[14px] rounded-full transition-all duration-300 shadow-lg hover:shadow-[0_8px_30px_rgba(37,99,235,0.35)] cursor-pointer text-center truncate"
              >
                {t.btnPrimary}
              </motion.button>
              <motion.button
                variants={ctaButtonVariants}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setCurrentPage('contact')}
                className="w-1/2 sm:w-auto px-4 sm:px-8 lg:px-7 py-3 sm:py-4 lg:py-3.5 bg-white/70 dark:bg-slate-900/60 hover:bg-slate-100 dark:hover:bg-slate-800/80 backdrop-blur-md text-[#0f172a] dark:text-slate-200 border border-slate-200 dark:border-slate-800 font-extrabold text-xs sm:text-sm md:text-[15px] lg:text-[14px] rounded-full transition-all duration-200 cursor-pointer hover:border-slate-300 dark:hover:border-slate-700 shadow-sm text-center truncate"
              >
                {t.btnSecondary}
              </motion.button>
            </motion.div>

            {/* Real Trust Badges */}
            <motion.div
              variants={trustBadgesVariants}
              className="hidden md:flex pt-4 md:pt-6 lg:pt-3 flex-wrap justify-center items-center gap-x-6 lg:gap-x-5 gap-y-3 lg:gap-y-2 text-[11px] font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 font-bold"
            >
              <div className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-emerald-500" />
                <span>MALWARE-FREE SECURE CODES</span>
              </div>
              <div className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700 hidden sm:block lg:hidden xl:block" />
              <div className="flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-blue-500" />
                <span>INSTANT DIGITAL VAULT ACCESS</span>
              </div>
              <div className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700 hidden sm:block lg:hidden xl:block" />
              <div className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-violet-500" />
                <span>VERIFIED CODES BY DEVELOPERS</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side (Desktop only): Domain & Hosting Services Search Card */}
          <div className="hidden lg:block lg:col-span-6">
            <HeroDomainHostingCard
              language={language}
              theme={theme}
              currency={currency}
              currencySettings={currencySettings}
              setCurrentPage={setCurrentPage}
              triggerToast={triggerToast}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

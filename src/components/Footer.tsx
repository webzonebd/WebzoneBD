import React, { useState, useEffect } from 'react';
import { 
  Globe, Mail, Phone, MapPin, Send, ExternalLink, ShieldCheck, Newspaper, 
  Briefcase, Store, Server, Users, Lock, FileText, RefreshCcw, Terminal, 
  Flame, Smartphone, ChevronRight, MessageSquare, Shield, CheckCircle,
  Facebook, Linkedin, Youtube, ArrowRight, Sparkles, Check
} from 'lucide-react';
import { Language, Theme, UserSession } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface FooterProps {
  language: Language;
  theme: Theme;
  setCurrentPage: (page: string) => void;
  triggerToast: (msg: string) => void;
  onLoginClick?: (view?: 'login' | 'register', role?: 'customer' | 'affiliate') => void;
  user?: UserSession | null;
  setUser?: (user: UserSession | null) => void;
  isAdmin?: boolean;
  setIsAdmin?: (isAdmin: boolean) => void;
}

export default function Footer({ 
  language, 
  theme, 
  setCurrentPage, 
  triggerToast,
  onLoginClick,
  user,
  setUser,
  isAdmin,
  setIsAdmin
}: FooterProps) {
  const [showFooterAdminLogin, setShowFooterAdminLogin] = useState(false);
  const [footerEmail, setFooterEmail] = useState('');
  const [footerPassword, setFooterPassword] = useState('');

  const [visitorCountry, setVisitorCountry] = useState<'AUTO' | 'BD' | 'SA'>('AUTO');
  const [detectedCountry, setDetectedCountry] = useState<'BD' | 'SA'>('BD');

  useEffect(() => {
    // Attempt automatic IP country detection
    fetch('https://freeipapi.com/api/json')
      .then(res => res.json())
      .then(data => {
        if (data && data.countryCode) {
          const code = data.countryCode.toUpperCase();
          if (code === 'SA') {
            setDetectedCountry('SA');
          } else {
            setDetectedCountry('BD');
          }
        }
      })
      .catch(err => {
        console.warn("Geolocation API fallback activated:", err);
        // Fallback checks (locale/timezone/language)
        try {
          const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
          if (tz && (tz.includes('Riyadh') || tz.includes('Asia/Riyadh') || tz.includes('Kuwait') || tz.includes('Saudi') || tz.includes('Mecca'))) {
            setDetectedCountry('SA');
          } else if (language === 'ar') {
            setDetectedCountry('SA');
          } else {
            setDetectedCountry('BD');
          }
        } catch (e) {
          setDetectedCountry('BD');
        }
      });
  }, [language]);

  const paymentGateways = [
    {
      name: 'bKash',
      logo: (
        <div className="flex items-center gap-1 sm:gap-1.5 font-sans font-black">
          <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#E2125B] flex items-center justify-center text-white text-[6px] sm:text-[8px] shadow-sm shadow-[#E2125B]/30 animate-pulse font-bold">৳</span>
          <span className="text-[#E2125B] tracking-tight text-[8px] sm:text-[10px]">bKash</span>
        </div>
      ),
      badge: language === 'bn' ? 'বিকাশ পেমেন্ট' : language === 'ar' ? 'بوابة بكاش' : 'bKash Instant'
    },
    {
      name: 'Nagad',
      logo: (
        <div className="flex items-center gap-1 sm:gap-1.5 font-sans font-black">
          <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-gradient-to-tr from-[#EA4335] to-[#FBBC05] flex items-center justify-center text-white text-[5.5px] sm:text-[7px] shadow-sm font-bold">৳</span>
          <span className="bg-gradient-to-r from-[#EA4335] to-[#FBBC05] bg-clip-text text-transparent tracking-tight text-[8px] sm:text-[10px]">nagad</span>
        </div>
      ),
      badge: language === 'bn' ? 'নগদ পেমেন্ট' : language === 'ar' ? 'بوابة نقد' : 'Nagad Instant'
    },
    {
      name: 'Roket',
      logo: (
        <div className="flex items-center gap-1 sm:gap-1.5 font-sans font-black">
          <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#8C3B91] flex items-center justify-center text-white text-[6px] sm:text-[8px] shadow-sm shadow-[#8C3B91]/30 font-bold">৳</span>
          <span className="text-[#8C3B91] tracking-tight text-[8px] sm:text-[10px]">Rocket</span>
        </div>
      ),
      badge: language === 'bn' ? 'রকেট ওয়ালেট' : language === 'ar' ? 'محفظة روكيت' : 'Rocket DBBL'
    },
    {
      name: 'Bangla QR',
      logo: (
        <div className="flex items-center gap-1 sm:gap-1.5 font-sans font-black">
          <div className="grid grid-cols-2 gap-0.5 p-0.5 bg-neutral-800 dark:bg-neutral-950 rounded border border-emerald-500/30">
            <div className="w-0.5 h-0.5 sm:w-1 sm:h-1 bg-emerald-400 rounded-sm"></div>
            <div className="w-0.5 h-0.5 sm:w-1 sm:h-1 bg-red-400 rounded-sm"></div>
            <div className="w-0.5 h-0.5 sm:w-1 sm:h-1 bg-emerald-400 rounded-sm"></div>
            <div className="w-0.5 h-0.5 sm:w-1 sm:h-1 bg-emerald-400 rounded-sm"></div>
          </div>
          <span className="text-emerald-400 tracking-tight text-[8px] sm:text-[10px]">Bangla QR</span>
        </div>
      ),
      badge: language === 'bn' ? 'বাংলা কিউআর' : language === 'ar' ? 'رمز الاستجابة' : 'Unified QR'
    },
    {
      name: 'Cellfin',
      logo: (
        <div className="flex items-center gap-1 sm:gap-1.5 font-sans font-black">
          <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded bg-gradient-to-br from-[#0284C7] to-[#0D9488] flex items-center justify-center text-white text-[6.5px] sm:text-[8px] shadow-sm font-bold">c</span>
          <span className="text-[#0284C7] dark:text-[#38BDF8] tracking-tight text-[8px] sm:text-[10px] font-black">cellfin</span>
        </div>
      ),
      badge: language === 'bn' ? 'সেলফিন ওয়ালেট' : language === 'ar' ? 'محفظة سيلفين' : 'Cellfin Wallet'
    },
    {
      name: 'IBBL Bank',
      logo: (
        <div className="flex items-center gap-1 sm:gap-1.5 font-sans font-black">
          <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#059669] flex items-center justify-center text-white text-[5.5px] sm:text-[7px] shadow-sm shadow-emerald-500/20 font-bold">i</span>
          <span className="text-[#059669] dark:text-[#34D399] tracking-tight text-[8px] sm:text-[10px]">IBBL</span>
        </div>
      ),
      badge: language === 'bn' ? 'ইসলামী ব্যাংক' : language === 'ar' ? 'بنك إسلامي' : 'IBBL NetBanking'
    },
    {
      name: 'STC Pay',
      logo: (
        <div className="flex items-center gap-1 sm:gap-1.5 font-sans font-black">
          <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#4F008C] flex items-center justify-center text-white text-[5.5px] sm:text-[7px] shadow-sm font-bold">stc</span>
          <span className="text-[#4F008C] dark:text-[#A855F7] tracking-tight text-[8px] sm:text-[10px]">pay</span>
        </div>
      ),
      badge: language === 'bn' ? 'এসটিসি পে' : language === 'ar' ? 'إس تي سي باي' : 'STC Pay'
    },
    {
      name: 'STC Bank',
      logo: (
        <div className="flex items-center gap-1 sm:gap-1.5 font-sans font-black">
          <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-gradient-to-r from-[#4F008C] to-[#0D9488] flex items-center justify-center text-white text-[5.5px] sm:text-[7px] shadow-sm font-bold">stc</span>
          <span className="text-[#0D9488] tracking-tight text-[8px] sm:text-[10px]">Bank</span>
        </div>
      ),
      badge: language === 'bn' ? 'এসটিসি ব্যাংক' : language === 'ar' ? 'بنك إس تي سي' : 'STC Bank'
    },
    {
      name: 'Al Rajhi Bank',
      logo: (
        <div className="flex items-center gap-1 sm:gap-1.5 font-sans font-black">
          <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#006A4E] flex items-center justify-center text-[#FFD700] text-[5.5px] sm:text-[7px] shadow-sm font-extrabold font-sans">ar</span>
          <span className="text-[#005B94] dark:text-[#38BDF8] tracking-tight text-[8px] sm:text-[10px]">Rajhi</span>
        </div>
      ),
      badge: language === 'bn' ? 'আল রাজি ব্যাংক' : language === 'ar' ? 'مصرف الراجحي' : 'Al Rajhi Bank'
    }
  ];
  const handleNewsletterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = (e.currentTarget.elements.namedItem('email') as HTMLInputElement)?.value;
    if (email) {
      triggerToast(language === 'bn' ? "ওয়েবজোনবিডি নিউজলেটারে সাবস্ক্রাইব করার জন্য ধন্যবাদ!" : language === 'ar' ? "شكراً لكونك جزءاً من مجتمعنا الإخباري الرقمي!" : "Thank you for joining WebzoneBD newsletters!");
      e.currentTarget.reset();
    }
  };

  const t = {
    en: {
      aboutTitle: "WebzoneBD IT Agency",
      aboutDesc: "Starting a new business or growing an existing one? WebzoneBD IT Agency provides complete IT and digital services including website development, eCommerce, software solutions, branding, SEO, digital marketing, hosting, and technical support to help your business grow faster and smarter.",
      quickTitle: "Quick Navigation",
      hostingTitle: "Hosting & Cloud",
      solutionsTitle: "Digital Solutions",
      legalTitle: "Contract Terms",
      newsTitle: "Digital Weekly Newsletter",
      newsDesc: "Get coupon alerts and PHP scripts updates.",
      newsBannerTitle: "Stay Ahead in Tech & Cloud Hosting",
      newsBannerDesc: "Subscribe to receive monthly promo codes, new script releases, and expert IT tips directly to your mailbox.",
      newsBannerBadge: "EXCLUSIVE COMMUNITY HUB",
      newsTrust: "100% Privacy Protected · Zero Spam Guarantee · 1-Click Unsubscribe",
      placeholder: "Enter your business email address...",
      subscribe: "Subscribe",
      rights: "© 2026 WebzoneBD IT Agency. All Rights Reserved. Trusted on Cloud Run.",
      officeDhaka: "Mirpur DOHS, Dhaka-1216, Bangladesh",
      officeRiyadh: "Olaya Street, Riyadh, Saudi Arabia",
      liveStatus: "Cloud Infrastructure: 100% Operational (14ms)"
    },
    bn: {
      aboutTitle: "ওয়েবজোনবিডি আইটি এজেন্সি",
      aboutDesc: "নতুন ব্যবসা শুরু করছেন বা চলমান ব্যবসা বাড়াতে চান? ওয়েবজোনবিডি আইটি এজেন্সি দিচ্ছে ওয়েবসাইট ডেভেলপমেন্ট, ই-কমার্স, সফটওয়্যার সলিউশন, ব্র্যান্ডিং, এসইও, ডিজিটাল মার্কেটিং, হোস্টিং এবং টেকনিক্যাল সাপোর্ট সহ সম্পূর্ণ আইটি ও ডিজিটাল সেবা, যা আপনার ব্যবসাকে দ্রুত এবং স্মার্টভাবে এগিয়ে নিতে সাহায্য করবে।",
      quickTitle: "সহজ লিংকসমূহ",
      hostingTitle: "হোস্টিং ও ক্লাউড",
      solutionsTitle: "ডিজিটাল সলিউশনস",
      legalTitle: "শর্তাবলী ও পলিসি",
      newsTitle: "উপযোগী নিউজলেটার",
      newsDesc: "নতুন স্ক্রিপ্ট এর রিলিজ এবং কুপন অফারগুলো ইমেইল এর মাধ্যমে ফ্রিতে পান।",
      newsBannerTitle: "প্রযুক্তি ও ক্লাউড হোস্টিংয়ে এগিয়ে থাকুন",
      newsBannerDesc: "সাপ্তাহিক স্পেশাল ডিসকাউন্ট কুপন, নতুন স্ক্রিপ্ট রিলিজ ও ক্লাউড টিপস সরাসরি আপনার ইনবক্সে পেতে সাবস্ক্রাইব করুন।",
      newsBannerBadge: "এক্সক্লুসিভ কমিউনিটি হাব",
      newsTrust: "১০০% প্রাইভেসি সুরক্ষিত · কোনো স্প্যাম পাঠানো হবে না · যেকোনো সময় আনসাবস্ক্রাইবযোগ্য",
      placeholder: "আপনার অফিসিয়াল ইমেইল লিখুন...",
      subscribe: "সাবস্ক্রাইব করুন",
      rights: "© ২০২৬ ওয়েবজোনবিডি আইটি এজেন্সি। সর্বস্বত্ব সংরক্ষিত।",
      officeDhaka: "মিরপুর ডিওএইচএস, ঢাকা-১২১৬, বাংলাদেশ",
      officeRiyadh: "ওলাইয়া স্ট্রিট, রিয়াদ, সৌদি আরব",
      liveStatus: "ক্লাউড নেটওয়ার্ক: ১০০% সক্রিয় ও দ্রুততম (১৪ms)"
    },
    ar: {
      aboutTitle: "وكالة ويب زون بي دي لتقنية المعلومات",
      aboutDesc: "هل تبدأ مشروعاً جديداً أم تطور مشروعاً قائماً؟ تقدم وكالة ويب زون بي دي لتقنية المعلومات خدمات رقمية وتكنولوجية متكاملة تشمل تطوير المواقع، التجارة الإلكترونية، البرمجيات، الهوية البصرية، السيو، التسويق الرقمي، الاستضافة والدعم الفني لمساعدتك على النمو بشكل أسرع وأذكى.",
      quickTitle: "روابط التنقل السريعة",
      hostingTitle: "الاستضافة والسحاب",
      solutionsTitle: "الحلول الرقمية",
      legalTitle: "الخصوصية والسياسات",
      newsTitle: "النشرة البريدية الرقمية",
      newsDesc: "احصل على بوابات الخصم والتحديثات البرمجية الفورية.",
      newsBannerTitle: "ابق في صدارة التكنولوجيا والاستضافة السحابية",
      newsBannerDesc: "اشترك للحصول على تنبيهات الخصم وإصدارات الاسكربتات الجديدة مباشرة إلى بريدك الإلكتروني.",
      newsBannerBadge: "مجتمع المطورين والشركات",
      newsTrust: "حماية الخصوصية 100% · لا توجد رسائل عشوائية · إلغاء الاشتراك بنقرة واحدة",
      placeholder: "أدخل بريدك الإلكتروني التجاري...",
      subscribe: "اشتراك مجاني",
      rights: "© 2026 WebzoneBD IT Agency. All Rights Reserved. Trusted on Cloud Run.",
      officeDhaka: "ميربور، دكا-1216، بنغلاديش",
      officeRiyadh: "شارع العليا، الرياض، المملكة العربية السعودية",
      liveStatus: "البنية التحتية السحابية: جاهزة 100% (14 مللي ثانية)"
    }
  }[language];

  return (
    <footer
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="relative bg-neutral-900 md:bg-gradient-to-b md:from-[#080f1d] md:to-[#050a14] text-neutral-400 py-6 md:pt-9 md:pb-6 border-t border-neutral-800 md:border-white/10"
      id="agency-footer"
    >
      {/* Subtle top hairline accent sheen on desktop */}
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-sky-500/40 to-transparent"
      />

      <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* DESKTOP & TABLET: Sleek Modern Compact Footer Grid */}
        <div className="hidden md:grid md:grid-cols-12 gap-8 lg:gap-6 xl:gap-8 pb-6 text-start">
          {/* Brand, Compact Contact, Inline Newsletter & Socials (4 cols) */}
          <div className="md:col-span-5 lg:col-span-4 space-y-3.5 lg:pe-4">
            <div className="flex items-center justify-between gap-3">
              <div
                className="flex items-center gap-2.5 cursor-pointer select-none group"
                onClick={() => { setCurrentPage('home'); window.scrollTo(0, 0); }}
              >
                <div className="p-1.5 bg-gradient-to-tr from-blue-600 to-cyan-500 rounded-lg text-white shadow-sm shadow-blue-500/20 group-hover:scale-105 transition-transform">
                  <Globe className="h-4 w-4 stroke-[2.4]" />
                </div>
                <span className="text-[17px] font-black font-display tracking-tight text-white">
                  Webzone<span className="text-sky-400">BD</span>
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-blue-600 text-slate-400 hover:text-white border border-white/[0.06] transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-sky-600 text-slate-400 hover:text-white border border-white/[0.06] transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-rose-600 text-slate-400 hover:text-white border border-white/[0.06] transition-colors"
                  aria-label="YouTube"
                >
                  <Youtube className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <p className="text-[12px] leading-relaxed text-slate-400 line-clamp-2 max-w-sm">
              {t.aboutDesc}
            </p>

            {/* Compact Single-Line Newsletter Input */}
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.04] border border-white/10 focus-within:border-sky-400/60 focus-within:bg-white/[0.06] transition-colors max-w-sm"
            >
              <Mail className="w-3.5 h-3.5 text-slate-500 ms-2 shrink-0" />
              <input
                type="email"
                required
                name="email"
                placeholder={t.placeholder}
                className="flex-1 min-w-0 bg-transparent border-0 px-1.5 py-1.5 text-[12px] text-white placeholder-slate-500 focus:outline-none"
              />
              <button
                type="submit"
                className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-[11px] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1"
              >
                <span>{t.subscribe}</span>
                <ArrowRight className={`w-3 h-3 ${language === 'ar' ? 'rotate-180' : ''}`} />
              </button>
            </form>

            {/* Compact Contact Metadata */}
            <div className="space-y-1 pt-0.5 text-[11.5px] text-slate-400">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <a
                  href="https://wa.me/8801864000005"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-emerald-400 transition-colors tabular-nums"
                >
                  <Smartphone className="w-3.5 h-3.5 text-emerald-400/90 shrink-0" />
                  <span>+8801864000005</span>
                </a>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <a
                  href="mailto:info@webzonebd.com"
                  className="inline-flex items-center gap-1.5 hover:text-sky-400 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-sky-400/90 shrink-0" />
                  <span>info@webzonebd.com</span>
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-500">
                <MapPin className="w-3 h-3 text-slate-500 shrink-0" />
                <span>{t.officeDhaka}</span>
                <span aria-hidden="true">·</span>
                <span>{t.officeRiyadh}</span>
              </div>
            </div>
          </div>

          {/* 4 Balanced Clean Navigation Columns (8 cols) */}
          <div className="md:col-span-7 lg:col-span-8 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5">
            {/* Hosting & Cloud */}
            <div className="space-y-2.5">
              <h4 className="text-white text-[12px] font-bold tracking-tight">
                {t.hostingTitle}
              </h4>
              <ul className="space-y-2 text-[12px] text-slate-400">
                {[
                  { label: language === 'bn' ? "BDIX হোস্টিং" : language === 'ar' ? "استضافة BDIX" : "BDIX Hosting", onClick: () => { setCurrentPage('hosting'); window.scrollTo(0, 0); } },
                  { label: language === 'bn' ? "ক্লাউড VPS সার্ভার" : language === 'ar' ? "خوادم VPS" : "NVMe Cloud VPS", onClick: () => { setCurrentPage('hosting'); window.scrollTo(0, 0); } },
                  { label: language === 'bn' ? "রিসেলার WHM" : language === 'ar' ? "استضافة موزعين" : "Reseller WHM", onClick: () => { setCurrentPage('hosting'); window.scrollTo(0, 0); } },
                  { label: language === 'bn' ? "ক্লাউড সার্ভার" : language === 'ar' ? "الاستضافة السحابية" : "Cloud Servers", onClick: () => { setCurrentPage('hosting'); window.scrollTo(0, 0); } },
                  { label: language === 'bn' ? "ফ্রি SSL ও ব্যাকআপ" : language === 'ar' ? "شهادة SSL مجانية" : "Free SSL & Backup", onClick: () => { setCurrentPage('hosting'); window.scrollTo(0, 0); } }
                ].map((item, i) => (
                  <li key={i}>
                    <button
                      onClick={item.onClick}
                      className="hover:text-white hover:underline underline-offset-4 transition-colors cursor-pointer text-start"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Digital Solutions */}
            <div className="space-y-2.5">
              <h4 className="text-white text-[12px] font-bold tracking-tight">
                {t.solutionsTitle}
              </h4>
              <ul className="space-y-2 text-[12px] text-slate-400">
                {[
                  { label: language === 'bn' ? "ডোমেন সার্চ" : language === 'ar' ? "البحث عن نطاق" : "Domain Search", onClick: () => { setCurrentPage('domain'); window.scrollTo(0, 0); } },
                  { label: language === 'bn' ? "ওয়েব ডেভেলপমেন্ট" : language === 'ar' ? "تطوير المواقع" : "Web Development", onClick: () => { setCurrentPage('services'); window.scrollTo(0, 0); } },
                  { label: language === 'bn' ? "ই-কমার্স স্টোর" : language === 'ar' ? "المتاجر الإلكترونية" : "E-Commerce Store", onClick: () => { setCurrentPage('services'); window.scrollTo(0, 0); } },
                  { label: language === 'bn' ? "মোবাইল অ্যাপস" : language === 'ar' ? "تطبيقات الجوال" : "Mobile Apps", onClick: () => { setCurrentPage('services'); window.scrollTo(0, 0); } },
                  { label: language === 'bn' ? "POS ও স্কুল ERP" : language === 'ar' ? "أنظمة ERP" : "POS & School ERP", onClick: () => { setCurrentPage('services'); window.scrollTo(0, 0); } }
                ].map((item, i) => (
                  <li key={i}>
                    <button
                      onClick={item.onClick}
                      className="hover:text-white hover:underline underline-offset-4 transition-colors cursor-pointer text-start"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div className="space-y-2.5">
              <h4 className="text-white text-[12px] font-bold tracking-tight">
                {t.quickTitle}
              </h4>
              <ul className="space-y-2 text-[12px] text-slate-400">
                {[
                  { label: language === 'bn' ? "কম্বো অফার্স" : language === 'ar' ? "عروض الكومبو" : "Combo Offers", onClick: () => { setCurrentPage('offers'); window.scrollTo(0, 0); } },
                  { label: language === 'bn' ? "ডিজিটাল স্টোর" : language === 'ar' ? "المتجر الرقمي" : "Digital Store", onClick: () => { setCurrentPage('marketplace'); window.scrollTo(0, 0); } },
                  { label: language === 'bn' ? "সার্ভিসেস তালিকা" : language === 'ar' ? "جميع الخدمات" : "All Services", onClick: () => { setCurrentPage('services'); window.scrollTo(0, 0); } },
                  { label: language === 'bn' ? "ব্লগ ও আপডেট" : language === 'ar' ? "المدونة" : "Blog & Updates", onClick: () => { setCurrentPage('blog'); window.scrollTo(0, 0); } },
                  { label: language === 'bn' ? "অ্যাফিলিয়েট (১৫%)" : language === 'ar' ? "برنامج الشركاء" : "Affiliate (15%)", onClick: () => { setCurrentPage('affiliate'); window.scrollTo(0, 0); } }
                ].map((item, i) => (
                  <li key={i}>
                    <button
                      onClick={item.onClick}
                      className="hover:text-white hover:underline underline-offset-4 transition-colors cursor-pointer text-start"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support & Legal */}
            <div className="space-y-2.5">
              <h4 className="text-white text-[12px] font-bold tracking-tight">
                {t.legalTitle}
              </h4>
              <ul className="space-y-2 text-[12px] text-slate-400">
                <li>
                  <button
                    onClick={() => { setCurrentPage('dashboard'); window.scrollTo(0, 0); }}
                    className="hover:text-white hover:underline underline-offset-4 transition-colors cursor-pointer text-start"
                  >
                    {language === 'bn' ? "ক্লায়েন্ট ড্যাশবোর্ড" : language === 'ar' ? "لوحة العميل" : "Client Portal"}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => { setCurrentPage('contact'); window.scrollTo(0, 0); }}
                    className="hover:text-white hover:underline underline-offset-4 transition-colors cursor-pointer text-start"
                  >
                    {language === 'bn' ? "যোগাযোগ করুন" : language === 'ar' ? "اتصل بنا" : "Contact Support"}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => { setCurrentPage('privacy'); window.scrollTo(0, 0); }}
                    className="hover:text-white hover:underline underline-offset-4 transition-colors cursor-pointer text-start"
                  >
                    {language === 'bn' ? "প্রাইভেসি পলিসি" : language === 'ar' ? "سياسة الخصوصية" : "Privacy Policy"}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => { setCurrentPage('privacy'); window.scrollTo(0, 0); }}
                    className="hover:text-white hover:underline underline-offset-4 transition-colors cursor-pointer text-start"
                  >
                    {language === 'bn' ? "টার্মস ও শর্তাবলী" : language === 'ar' ? "الشروط والأحكام" : "Terms of Service"}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => { setCurrentPage('refund'); window.scrollTo(0, 0); }}
                    className="hover:text-white hover:underline underline-offset-4 transition-colors cursor-pointer text-start"
                  >
                    {language === 'bn' ? "রিফান্ড পলিসি" : language === 'ar' ? "سياسة الاسترجاع" : "Refund Policy"}
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Compact Expandable Admin Portal Drawer (Desktop) */}
        <AnimatePresence>
          {showFooterAdminLogin && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="hidden md:block overflow-hidden mb-4"
            >
              <div className="max-w-lg ms-auto p-4 bg-slate-950/90 rounded-2xl border border-white/10 text-start">
                {isAdmin ? (
                  <div className="flex items-center justify-between gap-4 text-xs">
                    <span className="text-emerald-400 font-semibold">
                      Authenticated as Super Admin Root session.
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        if (setUser) setUser(null);
                        if (setIsAdmin) setIsAdmin(false);
                        triggerToast("Super Admin session closed.");
                        setShowFooterAdminLogin(false);
                      }}
                      className="px-3 py-1.5 bg-white/10 hover:bg-white/15 text-white text-[11px] font-bold rounded-lg transition cursor-pointer whitespace-nowrap"
                    >
                      Close Admin Mode
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!footerEmail || !footerPassword) {
                        triggerToast("All admin login options required.");
                        return;
                      }
                      const formattedEmail = footerEmail.trim().toLowerCase();
                      if ((formattedEmail === 'admin@webzonebd.com' || formattedEmail === 'webzonebd@yahoo.com') && footerPassword === 'admin123') {
                        const adminUserSession = {
                          id: formattedEmail === 'webzonebd@yahoo.com' ? 'usr-webzonebd-admin' : 'usr-admin',
                          name: formattedEmail === 'webzonebd@yahoo.com' ? 'WebzoneBD Admin Office' : 'Super Admin Manager',
                          username: formattedEmail === 'webzonebd@yahoo.com' ? 'webzonebd' : 'admin_root',
                          email: formattedEmail,
                          phone: formattedEmail === 'webzonebd@yahoo.com' ? '+8801864000123' : '+8801799887766',
                          role: 'admin',
                          isVerified: true,
                          createdAt: '2026-06-10',
                          status: 'active',
                          wishlistedProductIds: []
                        } as any;
                        if (setUser) setUser(adminUserSession);
                        if (setIsAdmin) setIsAdmin(true);
                        triggerToast(language === 'bn' ? "স্বাগতম! আপনি অ্যাডমিন প্যানেলে সফলভাবে প্রবেশ করেছেন।" : "Welcome back, Chief Architect! Authorized WebzoneBD Super Admin session.");
                        setCurrentPage('dashboard');
                        setShowFooterAdminLogin(false);
                      } else {
                        triggerToast("❌ Handshake failed: Incorrect credentials.");
                      }
                    }}
                    className="flex flex-wrap items-center gap-2 text-neutral-300"
                  >
                    <input
                      type="email"
                      required
                      value={footerEmail}
                      onChange={(e) => setFooterEmail(e.target.value)}
                      placeholder="webzonebd@yahoo.com"
                      className="flex-1 min-w-[160px] bg-slate-900 border border-white/10 px-2.5 py-1.5 text-[11px] text-white rounded-lg focus:outline-none focus:border-sky-400 font-mono"
                    />
                    <input
                      type="password"
                      required
                      value={footerPassword}
                      onChange={(e) => setFooterPassword(e.target.value)}
                      placeholder="PIN Key"
                      className="w-32 bg-slate-900 border border-white/10 px-2.5 py-1.5 text-[11px] text-white rounded-lg focus:outline-none focus:border-sky-400 font-mono"
                    />
                    <button
                      type="submit"
                      className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-[11px] rounded-lg transition cursor-pointer whitespace-nowrap"
                    >
                      Login
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* MOBILE-ONLY: Compact Original Layout (Untouched for Mobile Mode < 768px) */}
        <div className="md:hidden grid grid-cols-1 gap-4 sm:gap-8 text-left">
          {/* Brand block */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-white">
              <Globe className="h-6 w-6 text-blue-500 stroke-[2.5]" />
              <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                WebzoneBD IT Agency
              </span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-neutral-400">
              {t.aboutDesc}
            </p>
          </div>

          {/* Nav links */}
          <div className="space-y-4">
            <h4 className="text-white text-xs sm:text-sm font-extrabold uppercase font-mono tracking-wider">
              {t.quickTitle}
            </h4>
            <ul className="space-y-3.5 text-xs sm:text-sm font-semibold">
              {[
                { 
                  label: language === 'bn' ? "🔥 মেগা কম্বো অফার্স" : language === 'ar' ? "🔥 عروض الكومبو المتميزة" : "🔥 Combo Offers Festival", 
                  icon: <Flame className="w-4 h-4 text-rose-500 shrink-0 group-hover:scale-110 transition duration-300 animate-pulse" />,
                  onClick: () => { setCurrentPage('offers'); window.scrollTo(0, 0); } 
                },
                { 
                  label: language === 'bn' ? "ব্লগ ও খবর" : language === 'ar' ? "المدونات والأخبار" : "Blog", 
                  icon: <Newspaper className="w-4 h-4 text-blue-400 shrink-0 group-hover:scale-110 transition duration-300" />,
                  onClick: () => { setCurrentPage('blog'); window.scrollTo(0, 0); } 
                },
                { 
                  label: language === 'bn' ? "সার্ভিসেস" : language === 'ar' ? "الخدمات" : "Services", 
                  icon: <Briefcase className="w-4 h-4 text-emerald-400 shrink-0 group-hover:scale-110 transition duration-300" />,
                  onClick: () => { setCurrentPage('services'); window.scrollTo(0, 0); } 
                },
                { 
                  label: language === 'bn' ? "ডিজিটাল স্টোর" : language === 'ar' ? "المتجر الرقمي" : "Digital Store", 
                  icon: <Store className="w-4 h-4 text-pink-400 shrink-0 group-hover:scale-110 transition duration-300" />,
                  onClick: () => { setCurrentPage('marketplace'); window.scrollTo(0, 0); } 
                },
                { 
                  label: language === 'bn' ? "হাই-স্পিড হোস্টিং" : language === 'ar' ? "الاستضافة السريعة" : "Hosting Services", 
                  icon: <Server className="w-4 h-4 text-cyan-400 shrink-0 group-hover:scale-110 transition duration-300" />,
                  onClick: () => { setCurrentPage('hosting'); window.scrollTo(0, 0); } 
                },
                { 
                  label: language === 'bn' ? "ডোমেন রেজিস্ট্রেশন" : language === 'ar' ? "تسجيل النطاقات" : "Domain Registration", 
                  icon: <Globe className="w-4 h-4 text-blue-500 shrink-0 group-hover:scale-110 transition duration-300" />,
                  onClick: () => { setCurrentPage('domain'); window.scrollTo(0, 0); } 
                },
                { 
                  label: language === 'bn' ? "অ্যাফিলিয়েট প্রোগ্রাম" : language === 'ar' ? "برنامج الشركاء" : "Affiliate Program", 
                  icon: <Users className="w-4 h-4 text-amber-500 shrink-0 group-hover:scale-110 transition duration-300" />,
                  onClick: () => { setCurrentPage('affiliate'); window.scrollTo(0, 0); } 
                }
              ].map((lnk, i) => (
                <li key={i}>
                  <button
                    onClick={lnk.onClick}
                    className="group hover:text-cyan-400 transition flex items-center gap-2.5 cursor-pointer text-left text-neutral-300"
                  >
                    {lnk.icon}
                    <span>{lnk.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div className="space-y-4">
            <h4 className="text-white text-xs sm:text-sm font-extrabold uppercase font-mono tracking-wider">
              {t.legalTitle}
            </h4>
            <ul className="space-y-3.5 text-xs sm:text-sm font-semibold">
              <li>
                <button
                  onClick={() => {
                    setCurrentPage('contact');
                    window.scrollTo(0, 0);
                  }}
                  className="group hover:text-cyan-400 transition flex items-center gap-2.5 cursor-pointer text-left text-neutral-300"
                >
                  <Mail className="w-4 h-4 text-violet-400 shrink-0 group-hover:scale-110 transition duration-300" />
                  <span>{language === 'bn' ? "যোগাযোগ করুন" : language === 'ar' ? "اتصل بنا" : "Contact"}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentPage('privacy');
                    window.scrollTo(0, 0);
                  }}
                  className="group hover:text-cyan-400 transition flex items-center gap-2.5 cursor-pointer text-left text-neutral-300"
                >
                  <Lock className="w-4 h-4 text-teal-400 shrink-0 group-hover:scale-110 transition duration-300" />
                  <span>{language === 'bn' ? "প্রাইভেসি পলিসি" : language === 'ar' ? "سياسة الخصوصية" : "Privacy Policy"}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentPage('privacy');
                    window.scrollTo(0, 0);
                  }}
                  className="group hover:text-cyan-400 transition flex items-center gap-2.5 cursor-pointer text-left text-neutral-300"
                >
                  <FileText className="w-4 h-4 text-stone-400 shrink-0 group-hover:scale-110 transition duration-300" />
                  <span>{language === 'bn' ? "ডকুমেন্টেশন ও সেবা সুরক্ষাবলয়" : language === 'ar' ? "الشروط والأحكام" : "Terms & Conditions"}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentPage('refund');
                    window.scrollTo(0, 0);
                  }}
                  className="group hover:text-pink-400 text-slate-300 transition flex items-center gap-2.5 cursor-pointer text-left font-semibold"
                >
                  <RefreshCcw className="w-4 h-4 text-rose-450 shrink-0 group-hover:rotate-45 transition duration-300" />
                  <span>{language === 'bn' ? "রিফান্ড পলিসি" : language === 'ar' ? "سياسة الاسترجاع" : "Refund Policy"}</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Mobile Newsletter Form */}
          <div className="space-y-4">
            <h4 className="text-white text-xs sm:text-sm font-extrabold uppercase font-mono tracking-wider">
              {t.newsTitle}
            </h4>
            <p className="text-xs text-neutral-400">
              {t.newsDesc}
            </p>

            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <input
                type="email"
                required
                name="email"
                placeholder={t.placeholder}
                className="flex-1 h-8 sm:h-10 rounded-lg border bg-neutral-800 border-neutral-700 px-3 text-xs text-white placeholder-neutral-500 focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 h-8 sm:h-10 bg-gradient-to-r from-blue-600 to-cyan-500 hover:opacity-90 text-white text-xs font-bold rounded-lg transition shrink-0"
              >
                {t.subscribe}
              </button>
            </form>
          </div>
        </div>

        {/* Payment Gateways Compact Strip */}
        <div className="mt-6 md:mt-0 pt-5 md:pt-4 md:pb-4 border-t border-neutral-800 md:border-white/[0.08]">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 min-w-0">
              <span className="text-[11px] font-semibold text-slate-400 whitespace-nowrap shrink-0">
                {language === 'bn' ? 'পেমেন্ট মাধ্যম:' : language === 'ar' ? 'بوابات الدفع:' : 'We Accept:'}
              </span>
              {(() => {
                const activeCountry = visitorCountry === 'AUTO' ? detectedCountry : visitorCountry;
                const filteredGateways = paymentGateways.filter(gateway => {
                  if (activeCountry === 'SA') {
                    return ['STC Pay', 'STC Bank', 'Al Rajhi Bank'].includes(gateway.name);
                  }
                  return ['bKash', 'Nagad', 'Roket', 'Bangla QR', 'Cellfin', 'IBBL Bank'].includes(gateway.name);
                });

                return (
                  <div className="flex items-center gap-2 overflow-x-auto md:overflow-x-visible py-0.5 select-none">
                    {filteredGateways.map((gateway, idx) => (
                      <div
                        key={`${gateway.name}-${idx}`}
                        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08] hover:border-white/20 transition-colors shrink-0"
                        title={gateway.badge}
                      >
                        <div className="whitespace-nowrap">{gateway.logo}</div>
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>

            {/* Slim Region Switcher */}
            <div className="flex items-center gap-0.5 bg-white/[0.04] p-1 rounded-lg border border-white/[0.08] self-start md:self-center shrink-0">
              {([
                { id: 'AUTO', label: `Auto (${detectedCountry === 'SA' ? 'SA' : 'BD'})` },
                { id: 'BD', label: 'BD' },
                { id: 'SA', label: 'SA' }
              ] as const).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setVisitorCountry(opt.id)}
                  className={`px-2.5 py-1 text-[10.5px] font-bold rounded-md cursor-pointer transition-colors whitespace-nowrap ${
                    visitorCountry === opt.id
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="mt-5 md:mt-0 pt-4 border-t border-neutral-800 md:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-2.5 text-center sm:text-start text-[11.5px] text-slate-500">
          <p>{t.rights}</p>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11.5px] text-slate-400">
            <button onClick={() => { setCurrentPage('privacy'); window.scrollTo(0, 0); }} className="hover:text-white transition-colors cursor-pointer whitespace-nowrap">
              {language === 'bn' ? 'প্রাইভেসি' : language === 'ar' ? 'الخصوصية' : 'Privacy'}
            </button>
            <span aria-hidden="true" className="text-slate-700">·</span>
            <button onClick={() => { setCurrentPage('privacy'); window.scrollTo(0, 0); }} className="hover:text-white transition-colors cursor-pointer whitespace-nowrap">
              {language === 'bn' ? 'শর্তাবলী' : language === 'ar' ? 'الشروط' : 'Terms'}
            </button>
            <span aria-hidden="true" className="text-slate-700">·</span>
            <button onClick={() => { setCurrentPage('refund'); window.scrollTo(0, 0); }} className="hover:text-white transition-colors cursor-pointer whitespace-nowrap">
              {language === 'bn' ? 'রিফান্ড' : language === 'ar' ? 'الاسترجاع' : 'Refund'}
            </button>
            <span aria-hidden="true" className="hidden md:inline text-slate-700">·</span>
            <button
              type="button"
              onClick={() => setShowFooterAdminLogin(!showFooterAdminLogin)}
              className={`hidden md:inline-flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap ${
                showFooterAdminLogin ? 'text-sky-400 font-semibold' : 'text-slate-500 hover:text-slate-200'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>{language === 'bn' ? 'অ্যাডমিন' : language === 'ar' ? 'الإدارة' : 'Admin'}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

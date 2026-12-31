import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  User,
  Server,
  Globe,
  FileText,
  MessageSquare,
  PhoneCall,
  LogIn,
  LogOut,
  Layers,
  Sparkles,
  Briefcase,
  Handshake,
  BookOpen,
  Wallet,
  Sun,
  Moon,
  HelpCircle,
  ShieldCheck,
  ChevronRight,
  ArrowUpRight,
  ShoppingBag,
  ShoppingCart
} from 'lucide-react';
import { Language, Theme, UserSession } from '../types';
import { localStorage } from '../utils/storage';

interface DesktopGalaxyHubDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  theme: Theme;
  user: UserSession | null;
  cartCount: number;
  onNavigate: (page: string) => void;
  onOpenCart: () => void;
  onLoginClick: (view?: 'login' | 'register') => void;
  onLogout: () => void;
  onToggleTheme: (newTheme: Theme, e?: React.MouseEvent) => void;
  onChangeLanguage: (lang: Language) => void;
  triggerToast: (msg: string) => void;
}

const translations = {
  en: {
    menuTitle: 'Menu',
    menuSubtitle: 'WebzoneBD Galaxy Hub',
    myAppsAndServices: 'My Apps & Services',
    cloudHosting: 'Cloud & cPanel Hosting',
    cloudHostingDesc: 'High-speed NVMe SSD web servers & cPanel',
    webDev: 'Web & Software Development',
    webDevDesc: 'Full-stack apps, portals & APIs',
    digitalStore: 'Software & Script Store',
    digitalStoreDesc: 'Security-verified scripts with fast downloads',
    domainSearch: 'Domain Registration',
    domainSearchDesc: 'Instant DNS configuration & TLD registration',
    solutions: 'Enterprise Solutions',
    solutionsDesc: 'High-load architectures & custom digital systems',
    supportAndHelp: 'Customer Care & Support',
    whatsappChat: 'WhatsApp Live Engineer',
    whatsappChatDesc: 'Instant direct chat with technical team',
    openTicket: 'Support Ticket Helpdesk',
    openTicketDesc: '24/7 technical incident tracking & tickets',
    requestQuote: 'Request Project Quote',
    requestQuoteDesc: 'Submit custom requirements for 24h budget estimate',
    faq: 'Knowledge Base & FAQ',
    faqDesc: 'Instant answers for setup, billing & orders',
    exclusivePrograms: 'Exclusive Programs',
    affiliateProgram: 'Affiliate Partnership',
    affiliateDesc: 'Earn high recurring commission on referrals',
    techBlog: 'Tech Insights & Blog',
    techBlogDesc: 'Articles on web frameworks, DevOps & trends',
    portfolio: 'Client Case Studies',
    portfolioDesc: 'Tour our verified production deliveries',
    preferences: 'Preferences & Display',
    darkMode: 'Dark Mode',
    lightMode: 'Light Mode',
    language: 'Language',
    signInTitle: 'Sign in to WebzoneBD',
    signInDesc: 'Manage cloud servers, downloads, invoices & orders',
    signInBtn: 'Sign In / Register',
    dashboardBtn: 'Manage Account',
    signOut: 'Sign Out',
    wallet: 'Wallet',
    orders: 'My Orders',
    cartItems: 'In Cart',
    activeStatus: 'Active Member',
    badgeNew: 'NEW',
    badgeFast: 'NVMe',
    badgeLive: 'LIVE',
    productsCount: '5 Products',
    footerTitle: 'WebzoneBD Galaxy Experience',
    footerSub: 'Official Desktop Hub • Saudi Arabia & Dhaka Cloud Infrastructure'
  },
  bn: {
    menuTitle: 'মেনু',
    menuSubtitle: 'ওয়েবজোনবিডি গ্যালাক্সি হাব',
    myAppsAndServices: 'আমার অ্যাপস ও সার্ভিস',
    cloudHosting: 'ক্লাউড ও সিপ্যানেল হোস্টিং',
    cloudHostingDesc: 'উচ্চগতির এনভিএমই এসএসডি ওয়েব সার্ভার',
    webDev: 'ওয়েব ও কাস্টম সফটওয়্যার',
    webDevDesc: 'ফুলস্ট্যাক পোর্টাল, সাইট ও ব্যাকএন্ড সিস্টেম',
    digitalStore: 'সফটওয়্যার ও স্ক্রিপ্ট স্টোর',
    digitalStoreDesc: 'যাচাইকৃত প্রিমিয়াম কোড ও তাৎক্ষণিক ডাউনলোড',
    domainSearch: 'ডোমেন রেজিস্ট্রেশন',
    domainSearchDesc: 'ইনস্ট্যান্ট ডিএনএস সেটআপ ও সুরক্ষা',
    solutions: 'এন্টারপ্রাইজ ডিজিটাল সলিউশন',
    solutionsDesc: 'বৃহৎ প্রজেক্টের আধুনিক ক্লাউড আর্কিটেকচার',
    supportAndHelp: 'গ্রাহক সেবা ও সহায়তা',
    whatsappChat: 'হোয়াটসঅ্যাপ সরাসরি সাপোর্ট',
    whatsappChatDesc: 'ইঞ্জিনিয়ারদের সাথে সরাসরি কথা বলুন',
    openTicket: '২৪/৭ সাপোর্ট টিকেট পোর্টাল',
    openTicketDesc: 'টেকনিক্যাল হেল্প ও রিকোয়েস্ট ট্র্যাকিং',
    requestQuote: 'কাস্টম প্রজেক্ট কোটেশন',
    requestQuoteDesc: 'প্রয়োজনীয়তা জানিয়ে ২৪ ঘণ্টার মধ্যে বাজেট জানুন',
    faq: 'সাধারণ প্রশ্নাবলী (FAQ)',
    faqDesc: 'পেমেন্ট, সেটআপ ও ডাউনলোডের দ্রুত সমাধান',
    exclusivePrograms: 'বিশেষ প্রোগ্রাম ও মিডিয়া',
    affiliateProgram: 'অ্যাফিলিয়েট পার্টনারশিপ',
    affiliateDesc: 'রেফার করে আকর্ষণীয় কমিশন উপার্জন করুন',
    techBlog: 'টেক ব্লগ ও আপডেট',
    techBlogDesc: 'ওয়েব ট্রেন্ড, সাইবার সিকিউরিটি ও ডেভেলপার গাইড',
    portfolio: 'সফল ক্লায়েন্ট প্রজেক্ট',
    portfolioDesc: 'আমাদের সফল প্রজেক্ট ও লাইভ কেস স্টাডিজ',
    preferences: 'সেটিংস ও ডিসপ্লে',
    darkMode: 'ডার্ক মোড',
    lightMode: 'লাইট মোড',
    language: 'ভাষা',
    signInTitle: 'ওয়েবজোনবিডিতে লগইন করুন',
    signInDesc: 'আপনার সার্ভিস, ডাউনলোড ও অর্ডার দেখতে লগইন করুন',
    signInBtn: 'লগইন / রেজিস্টার',
    dashboardBtn: 'অ্যাকাউন্ট ড্যাশবোর্ড',
    signOut: 'সাইন আউট',
    wallet: 'ওয়ালেট',
    orders: 'অর্ডার',
    cartItems: 'কার্টে',
    activeStatus: 'সক্রিয় সদস্য',
    badgeNew: 'নতুন',
    badgeFast: 'NVMe',
    badgeLive: 'লাইভ',
    productsCount: '৫টি সার্ভিস',
    footerTitle: 'ওয়েবজোনবিডি গ্যালাক্সি এক্সপেরিয়েন্স',
    footerSub: 'অফিসিয়াল ডেস্কটপ হাব • সৌদি আরব ও ঢাকা ক্লাউড ইনফ্রাস্ট্রাকচার'
  },
  ar: {
    menuTitle: 'القائمة',
    menuSubtitle: 'مركز خدمات ويب زون بي دي',
    myAppsAndServices: 'خدماتي وتطبيقاتي',
    cloudHosting: 'الاستضافة السحابية و cPanel',
    cloudHostingDesc: 'خوادم فائقة السرعة مع أقراص NVMe SSD',
    webDev: 'تطوير وبرمجة المواقع',
    webDevDesc: 'تطبيقات ويب متكاملة وأنظمة مخصصة وحلول API',
    digitalStore: 'متجر البرمجيات والسكربتات',
    digitalStoreDesc: 'سكربتات برمجية مفحوصة برابط تحميل مباشر',
    domainSearch: 'تسجيل وحجز النطاقات',
    domainSearchDesc: 'إعداد فوري لـ DNS وحماية متقدمة للنطاق',
    solutions: 'حلول الشركات والمؤسسات',
    solutionsDesc: 'بنية تحتية سحابية متقدمة للأعمال الكبرى',
    supportAndHelp: 'خدمة العملاء والدعم الفني',
    whatsappChat: 'محادثة فورية مع المهندس واتساب',
    whatsappChatDesc: 'تواصل مباشر عبر واتساب مع فريق الدعم',
    openTicket: 'نظام تذاكر الدعم الفني',
    openTicketDesc: 'متابعة الاستفسارات والبلاغات الفنية 24/7',
    requestQuote: 'طلب عرض سعر مخصص',
    requestQuoteDesc: 'أرسل متطلبات مشروعك للحصول على تسعيرة خلال 24 ساعة',
    faq: 'الأسئلة الشائعة والمساعدة',
    faqDesc: 'إجابات فورية عن الفواتير والاشتراكات والتنزيلات',
    exclusivePrograms: 'البرامج الحصرية',
    affiliateProgram: 'برنامج الشركاء والعمولة',
    affiliateDesc: 'اربح عمولات دورية مجزية من الإحالات',
    techBlog: 'المدونة التكنولوجية',
    techBlogDesc: 'أحدث المقالات التقنية وتطوير البرمجيات',
    portfolio: 'معرض الأعمال ومشاريع العملاء',
    portfolioDesc: 'اطلع على النماذج والمشروعات المنفذة',
    preferences: 'الإعدادات والمظهر',
    darkMode: 'الوضع الداكن',
    lightMode: 'الوضع الفاتح',
    language: 'اللغة',
    signInTitle: 'تسجيل الدخول إلى ويب زون بي دي',
    signInDesc: 'الوصول إلى لوحة التحكم وخوادمك والمنتجات الرقمية',
    signInBtn: 'تسجيل الدخول / حساب جديد',
    dashboardBtn: 'لوحة التحكم',
    signOut: 'تسجيل الخروج',
    wallet: 'المحفظة',
    orders: 'طلباتي',
    cartItems: 'في السلة',
    activeStatus: 'عضو نشط',
    badgeNew: 'جديد',
    badgeFast: 'سريع',
    badgeLive: 'مباشر',
    productsCount: '5 منتجات',
    footerTitle: 'تجربة ويب زون بي دي جالاكسي',
    footerSub: 'المركز الرسمي • بنية سحابية في السعودية ودكا'
  }
};

export default function DesktopGalaxyHubDrawer({
  isOpen,
  onClose,
  language,
  theme,
  user,
  cartCount,
  onNavigate,
  onOpenCart,
  onLoginClick,
  onLogout,
  onToggleTheme,
  onChangeLanguage,
  triggerToast
}: DesktopGalaxyHubDrawerProps) {
  const t = translations[language] || translations.en;
  const isRtl = language === 'ar';

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const navigateAndClose = (page: string, toastMsg?: string) => {
    onClose();
    onNavigate(page);
    if (toastMsg) triggerToast(toastMsg);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className={`hidden md:flex fixed inset-0 z-[70] ${isRtl ? 'justify-start' : 'justify-end'}`}
          dir={isRtl ? 'rtl' : 'ltr'}
        >
          {/* Smooth Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            id="desktop-galaxy-hub-backdrop"
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
          />

          {/* Right-Side WebzoneBD Galaxy Hub Drawer */}
          <motion.aside
            id="desktop-galaxy-hub-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={t.menuSubtitle}
            initial={{ x: isRtl ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: isRtl ? '-100%' : '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="relative w-full max-w-[400px] lg:max-w-[420px] h-full bg-neutral-50/95 dark:bg-[#070e1e]/95 backdrop-blur-2xl border-l border-white/80 dark:border-white/10 shadow-[-16px_0_50px_rgba(0,0,0,0.28)] dark:shadow-[-16px_0_65px_rgba(0,0,0,0.75)] flex flex-col overflow-hidden text-left font-sans"
          >
            {/* Header */}
            <div className="px-6 py-4 flex items-center justify-between border-b border-slate-200/70 dark:border-slate-800/70 bg-white/80 dark:bg-[#0B1020]/80 backdrop-blur-md shrink-0">
              <div>
                <h2 className="text-xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
                  <span>{t.menuTitle}</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                    One UI
                  </span>
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-medium">
                  {t.menuSubtitle}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => onToggleTheme(theme === 'dark' ? 'light' : 'dark', e)}
                  title={theme === 'dark' ? t.lightMode : t.darkMode}
                  aria-label={theme === 'dark' ? t.lightMode : t.darkMode}
                  className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700/80 flex items-center justify-center text-slate-700 dark:text-slate-200 transition-colors cursor-pointer border border-slate-200/60 dark:border-slate-700/60"
                >
                  {theme === 'dark' ? (
                    <Sun className="w-4 h-4 text-amber-400" />
                  ) : (
                    <Moon className="w-4 h-4 text-blue-600" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Galaxy Hub Menu"
                  className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700/80 flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer border border-slate-200/60 dark:border-slate-700/60"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Hub Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
              {/* Profile / Guest Card */}
              <div className="p-4 rounded-3xl bg-white dark:bg-[#11172A] border border-slate-200/80 dark:border-slate-800/80 shadow-xs">
                {user ? (
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="relative shrink-0">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-500 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-blue-500/20 overflow-hidden">
                            {user.avatar ? (
                              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                            ) : user.name ? (
                              user.name.charAt(0).toUpperCase()
                            ) : (
                              <User className="w-6 h-6" />
                            )}
                          </div>
                          <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white dark:border-[#11172A]" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                              {user.name || user.email?.split('@')[0]}
                            </h3>
                            <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 shrink-0">
                              {user.role === 'admin' || user.role === 'super_admin' ? 'Admin' : t.activeStatus}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 truncate mt-0.5">{user.email}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onLogout();
                        }}
                        title={t.signOut}
                        className="p-2 rounded-2xl bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-500/20 transition-colors cursor-pointer shrink-0"
                      >
                        <LogOut className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/80 text-center">
                      <button
                        type="button"
                        onClick={() => {
                          localStorage.setItem('webzone_dashboard_active_tab', 'my-wallet');
                          navigateAndClose('dashboard');
                        }}
                        className="p-2 rounded-2xl bg-amber-500/5 hover:bg-amber-500/10 dark:bg-amber-500/10 border border-amber-500/20 transition cursor-pointer"
                      >
                        <span className="text-[10px] font-bold text-slate-400 block">{t.wallet}</span>
                        <span className="text-xs font-black text-amber-600 dark:text-amber-400 mt-0.5 flex items-center justify-center gap-1">
                          <Wallet className="w-3 h-3" />
                          <span>$0</span>
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          localStorage.setItem('webzone_dashboard_active_tab', 'orders');
                          navigateAndClose('dashboard');
                        }}
                        className="p-2 rounded-2xl bg-blue-500/5 hover:bg-blue-500/10 dark:bg-blue-500/10 border border-blue-500/20 transition cursor-pointer"
                      >
                        <span className="text-[10px] font-bold text-slate-400 block">{t.orders}</span>
                        <span className="text-xs font-black text-blue-600 dark:text-blue-400 mt-0.5 flex items-center justify-center gap-1">
                          <ShoppingBag className="w-3 h-3" />
                          <span>Active</span>
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenCart();
                        }}
                        className="p-2 rounded-2xl bg-purple-500/5 hover:bg-purple-500/10 dark:bg-purple-500/10 border border-purple-500/20 transition cursor-pointer"
                      >
                        <span className="text-[10px] font-bold text-slate-400 block">{t.cartItems}</span>
                        <span className="text-xs font-black text-purple-600 dark:text-purple-400 mt-0.5 flex items-center justify-center gap-1">
                          <ShoppingCart className="w-3 h-3" />
                          <span>{cartCount}</span>
                        </span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => navigateAndClose('dashboard')}
                      className="w-full py-2.5 px-4 rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#06B6D4] hover:opacity-95 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-blue-600/20 active:scale-[0.98] transition-all cursor-pointer"
                    >
                      <User className="w-3.5 h-3.5" />
                      <span>{t.dashboardBtn}</span>
                      <ChevronRight className="w-3.5 h-3.5 opacity-80" />
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    <div className="flex items-start gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-blue-500/10 dark:bg-blue-500/20 border border-blue-500/25 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                        <LogIn className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-black text-slate-900 dark:text-white">{t.signInTitle}</h3>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                          {t.signInDesc}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onLoginClick('login');
                      }}
                      className="w-full py-2.5 px-4 rounded-2xl bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#06B6D4] hover:opacity-95 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-blue-500/25 active:scale-[0.98] transition-all cursor-pointer"
                    >
                      <span>{t.signInBtn}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {/* Section 1: My Apps & Services */}
              <div className="space-y-2">
                <div className="px-1 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-mono">
                    {t.myAppsAndServices}
                  </span>
                  <span className="text-[10px] font-bold text-blue-500">{t.productsCount}</span>
                </div>
                <div className="rounded-3xl bg-white dark:bg-[#11172A] border border-slate-200/80 dark:border-slate-800/80 divide-y divide-slate-100 dark:divide-slate-800/80 overflow-hidden shadow-xs">
                  {[
                    { page: 'hosting', icon: Server, iconBg: 'bg-blue-500/10 text-blue-600 dark:text-blue-400', hover: 'group-hover:text-blue-500', title: t.cloudHosting, desc: t.cloudHostingDesc, badge: t.badgeFast, badgeCls: 'bg-blue-500/10 text-blue-600 dark:text-blue-400' },
                    { page: 'services', icon: Sparkles, iconBg: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400', hover: 'group-hover:text-indigo-500', title: t.webDev, desc: t.webDevDesc },
                    { page: 'marketplace', icon: ShoppingBag, iconBg: 'bg-purple-500/10 text-purple-600 dark:text-purple-400', hover: 'group-hover:text-purple-500', title: t.digitalStore, desc: t.digitalStoreDesc, badge: t.badgeNew, badgeCls: 'bg-purple-500/10 text-purple-600 dark:text-purple-400' },
                    { page: 'domain', icon: Globe, iconBg: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400', hover: 'group-hover:text-cyan-500', title: t.domainSearch, desc: t.domainSearchDesc },
                    { page: 'solutions', icon: Layers, iconBg: 'bg-teal-500/10 text-teal-600 dark:text-teal-400', hover: 'group-hover:text-teal-500', title: t.solutions, desc: t.solutionsDesc }
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.page}
                        type="button"
                        onClick={() => navigateAndClose(item.page)}
                        className="w-full p-3.5 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition cursor-pointer text-left group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`w-10 h-10 rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform shrink-0 ${item.iconBg}`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-slate-900 dark:text-white truncate">{item.title}</span>
                              {item.badge && (
                                <span className={`px-1.5 py-0.5 rounded-md text-[9px] font-black font-mono shrink-0 ${item.badgeCls}`}>
                                  {item.badge}
                                </span>
                              )}
                            </div>
                            <p className="text-[10.5px] text-slate-400 dark:text-slate-500 mt-0.5 line-clamp-1">
                              {item.desc}
                            </p>
                          </div>
                        </div>
                        <ChevronRight className={`w-4 h-4 text-slate-300 dark:text-slate-600 ${item.hover} group-hover:translate-x-0.5 transition-all shrink-0`} />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Section 2: Customer Care & Support */}
              <div className="space-y-2">
                <div className="px-1 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-mono">
                    {t.supportAndHelp}
                  </span>
                  <span className="text-[10px] font-bold text-emerald-500 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>{t.badgeLive}</span>
                  </span>
                </div>
                <div className="rounded-3xl bg-white dark:bg-[#11172A] border border-slate-200/80 dark:border-slate-800/80 divide-y divide-slate-100 dark:divide-slate-800/80 overflow-hidden shadow-xs">
                  <a
                    href="https://wa.me/8801864000005?text=Hello%20WebzoneBD%20Support%2C%20I%20need%20assistance."
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClose}
                    className="w-full p-3.5 flex items-center justify-between hover:bg-emerald-50/40 dark:hover:bg-emerald-950/20 transition cursor-pointer text-left group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
                        <PhoneCall className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 truncate">{t.whatsappChat}</span>
                          <span className="px-1.5 py-0.5 rounded-md text-[9px] font-black bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-mono shrink-0">
                            24/7
                          </span>
                        </div>
                        <p className="text-[10.5px] text-slate-400 dark:text-slate-500 mt-0.5 line-clamp-1">{t.whatsappChatDesc}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-emerald-500 shrink-0" />
                  </a>
                  {[
                    { page: 'contact', icon: MessageSquare, iconBg: 'bg-sky-500/10 text-sky-600 dark:text-sky-400', hover: 'group-hover:text-sky-500', title: t.openTicket, desc: t.openTicketDesc },
                    { page: 'contact', icon: FileText, iconBg: 'bg-amber-500/10 text-amber-600 dark:text-amber-400', hover: 'group-hover:text-amber-500', title: t.requestQuote, desc: t.requestQuoteDesc },
                    { page: 'faq', icon: HelpCircle, iconBg: 'bg-slate-500/10 text-slate-600 dark:text-slate-400', hover: 'group-hover:text-slate-800 dark:group-hover:text-white', title: t.faq, desc: t.faqDesc }
                  ].map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={`${item.page}-${idx}`}
                        type="button"
                        onClick={() => navigateAndClose(item.page)}
                        className="w-full p-3.5 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition cursor-pointer text-left group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`w-10 h-10 rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform shrink-0 ${item.iconBg}`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="min-w-0">
                            <span className="text-xs font-bold text-slate-900 dark:text-white block truncate">{item.title}</span>
                            <p className="text-[10.5px] text-slate-400 dark:text-slate-500 mt-0.5 line-clamp-1">{item.desc}</p>
                          </div>
                        </div>
                        <ChevronRight className={`w-4 h-4 text-slate-300 dark:text-slate-600 ${item.hover} group-hover:translate-x-0.5 transition-all shrink-0`} />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Section 3: Exclusive Programs */}
              <div className="space-y-2">
                <div className="px-1">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-mono">
                    {t.exclusivePrograms}
                  </span>
                </div>
                <div className="rounded-3xl bg-white dark:bg-[#11172A] border border-slate-200/80 dark:border-slate-800/80 divide-y divide-slate-100 dark:divide-slate-800/80 overflow-hidden shadow-xs">
                  {[
                    { page: 'affiliate', icon: Handshake, iconBg: 'bg-rose-500/10 text-rose-600 dark:text-rose-400', hover: 'group-hover:text-rose-500', title: t.affiliateProgram, desc: t.affiliateDesc },
                    { page: 'blog', icon: BookOpen, iconBg: 'bg-pink-500/10 text-pink-600 dark:text-pink-400', hover: 'group-hover:text-pink-500', title: t.techBlog, desc: t.techBlogDesc },
                    { page: 'portfolio', icon: Briefcase, iconBg: 'bg-amber-500/10 text-amber-600 dark:text-amber-400', hover: 'group-hover:text-amber-500', title: t.portfolio, desc: t.portfolioDesc }
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.page}
                        type="button"
                        onClick={() => navigateAndClose(item.page)}
                        className="w-full p-3.5 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition cursor-pointer text-left group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`w-10 h-10 rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform shrink-0 ${item.iconBg}`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="min-w-0">
                            <span className="text-xs font-bold text-slate-900 dark:text-white block truncate">{item.title}</span>
                            <p className="text-[10.5px] text-slate-400 dark:text-slate-500 mt-0.5 line-clamp-1">{item.desc}</p>
                          </div>
                        </div>
                        <ChevronRight className={`w-4 h-4 text-slate-300 dark:text-slate-600 ${item.hover} group-hover:translate-x-0.5 transition-all shrink-0`} />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Section 4: Preferences & Display */}
              <div className="space-y-2">
                <div className="px-1">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-mono">
                    {t.preferences}
                  </span>
                </div>
                <div className="p-4 rounded-3xl bg-white dark:bg-[#11172A] border border-slate-200/80 dark:border-slate-800/80 shadow-xs space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300">
                      <Globe className="w-4 h-4 text-blue-500" />
                      <span>{t.language}</span>
                    </div>
                    <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl text-[11px] font-bold">
                      {(['en', 'bn', 'ar'] as const).map((lang) => (
                        <button
                          key={lang}
                          type="button"
                          onClick={() => onChangeLanguage(lang)}
                          className={`px-3 py-1 rounded-xl transition-all cursor-pointer ${
                            language === lang
                              ? 'bg-blue-600 text-white shadow-xs'
                              : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          {lang === 'en' ? 'EN' : lang === 'bn' ? 'বাং' : 'عربي'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800/80">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300">
                      {theme === 'dark' ? (
                        <Moon className="w-4 h-4 text-indigo-400" />
                      ) : (
                        <Sun className="w-4 h-4 text-amber-500" />
                      )}
                      <span>{theme === 'dark' ? t.darkMode : t.lightMode}</span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => onToggleTheme(theme === 'dark' ? 'light' : 'dark', e)}
                      aria-label={theme === 'dark' ? t.lightMode : t.darkMode}
                      className={`w-12 h-6.5 rounded-full p-1 transition-colors duration-200 flex items-center cursor-pointer ${
                        theme === 'dark' ? 'bg-blue-600 justify-end' : 'bg-slate-300 justify-start'
                      }`}
                    >
                      <motion.div
                        layout
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        className="w-4.5 h-4.5 rounded-full bg-white shadow-sm flex items-center justify-center"
                      >
                        {theme === 'dark' ? (
                          <Moon className="w-2.5 h-2.5 text-blue-600" />
                        ) : (
                          <Sun className="w-2.5 h-2.5 text-amber-500" />
                        )}
                      </motion.div>
                    </button>
                  </div>
                </div>
              </div>

              {/* Footer Branding */}
              <div className="p-4 rounded-3xl bg-slate-100/70 dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-800/50 text-center space-y-1">
                <div className="flex items-center justify-center gap-1.5 text-slate-500 dark:text-slate-400 text-xs font-bold">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>{t.footerTitle}</span>
                </div>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">
                  {t.footerSub}
                </p>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

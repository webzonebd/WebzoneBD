import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  ChevronDown,
  Cpu,
  Database,
  Headphones,
  Minus,
  ShieldCheck,
  Sliders
} from 'lucide-react';
import { Language } from '../types';

export interface FeatureSpecRow {
  label: string;
  labelBn: string;
  labelAr: string;
  included: boolean;
  value?: string;
}

export interface FeatureSpecGroup {
  id: string;
  title: string;
  titleBn: string;
  titleAr: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
  items: FeatureSpecRow[];
}

interface HostingPlanAllFeaturesProps {
  planId: string;
  category: 'bdix' | 'vps' | 'reseller' | 'cloud';
  storage: string;
  language: Language;
  isExpanded: boolean;
  onToggle: () => void;
  extraFeatures?: string[];
}

function buildFeatureGroups(
  planId: string,
  category: 'bdix' | 'vps' | 'reseller' | 'cloud',
  storage: string
): FeatureSpecGroup[] {
  const isStarter = planId.includes('starter') || planId.includes('10g');
  const isMid = planId.includes('business') || planId.includes('20g');
  const isTop =
    planId.includes('professional') ||
    planId.includes('50g') ||
    planId.includes('cloud-vps');

  if (category === 'bdix') {
    return [
      {
        id: 'server',
        title: 'Server & Performance',
        titleBn: 'সার্ভার ও পারফরম্যান্স',
        titleAr: 'الخادم والأداء',
        icon: Cpu,
        accent: 'text-blue-600 dark:text-cyan-400',
        items: [
          { label: 'Storage', labelBn: 'স্টোরেজ', labelAr: 'المساحة', included: true, value: storage },
          { label: 'Bandwidth', labelBn: 'ব্যান্ডউইথ', labelAr: 'الباندويث', included: true, value: 'Unlimited' },
          { label: 'BDIX Ping Speed', labelBn: 'BDIX পিং স্পিড', labelAr: 'سرعة BDIX', included: true, value: '1–5 ms' },
          { label: 'LiteSpeed Web Server & LSCache', labelBn: 'LiteSpeed ও LSCache', labelAr: 'خادم LiteSpeed و LSCache', included: true },
          { label: 'HTTP/3 & Brotli Compression', labelBn: 'HTTP/3 ও Brotli কম্প্রেশন', labelAr: 'ضغط HTTP/3 و Brotli', included: true },
          { label: 'Dedicated CPU / RAM Pool', labelBn: 'হাই CPU ও RAM লিমিট', labelAr: 'موارد CPU و RAM موسعة', included: !isStarter }
        ]
      },
      {
        id: 'security',
        title: 'Security & Backups',
        titleBn: 'সিকিউরিটি ও ব্যাকআপ',
        titleAr: 'الأمان والنسخ الاحتياطي',
        icon: ShieldCheck,
        accent: 'text-emerald-600 dark:text-emerald-400',
        items: [
          { label: "Free Let's Encrypt Wildcard SSL", labelBn: 'ফ্রি Wildcard SSL সার্টিফিকেট', labelAr: 'شهادة Wildcard SSL مجانية', included: true },
          { label: 'Imunify360 Malware Protection', labelBn: 'Imunify360 ম্যালওয়্যার শিল্ড', labelAr: 'حماية Imunify360', included: true },
          { label: 'DDoS & Brute-Force Firewall', labelBn: 'DDoS ও ব্রুট-ফোর্স ফায়ারওয়াল', labelAr: 'جدار حماية DDoS', included: true },
          { label: 'Automated Daily Cloud Backup', labelBn: 'ডেইলি অটো ক্লাউড ব্যাকআপ', labelAr: 'نسخ احتياطي يومي آلي', included: true, value: isTop ? '30 Days' : isMid ? '14 Days' : '7 Days' }
        ]
      },
      {
        id: 'email-db',
        title: 'Email & Databases',
        titleBn: 'ইমেইল ও ডাটাবেস',
        titleAr: 'البريد وقواعد البيانات',
        icon: Database,
        accent: 'text-violet-600 dark:text-violet-400',
        items: [
          { label: 'Professional Email Accounts', labelBn: 'প্রফেশনাল ইমেইল অ্যাকাউন্ট', labelAr: 'حسابات بريد إلكتروني', included: true, value: isTop ? 'Unlimited' : isMid ? '30' : '10' },
          { label: 'Webmail, IMAP/SMTP & Spam Filter', labelBn: 'ওয়েবমেইল ও স্প্যাম ফিল্টার', labelAr: 'بريد ويب ومضاد سبام', included: true },
          { label: 'MySQL / MariaDB Databases', labelBn: 'MySQL / MariaDB ডাটাবেস', labelAr: 'قواعد بيانات MySQL', included: true, value: isTop ? 'Unlimited' : isMid ? '15' : '5' },
          { label: 'Remote SQL & PostgreSQL', labelBn: 'রিমোট SQL ও PostgreSQL', labelAr: 'وصول SQL عن بُعد و PostgreSQL', included: isTop }
        ]
      },
      {
        id: 'tools',
        title: 'Control Panel & Dev Tools',
        titleBn: 'কন্ট্রোল প্যানেল ও ডেভ টুলস',
        titleAr: 'لوحة التحكم وأدوات المطورين',
        icon: Sliders,
        accent: 'text-amber-600 dark:text-amber-400',
        items: [
          { label: 'Latest cPanel Control Panel', labelBn: 'লেটেস্ট cPanel কন্ট্রোল প্যানেল', labelAr: 'أحدث لوحة تحكم cPanel', included: true },
          { label: 'Softaculous 1-Click App Installer', labelBn: 'Softaculous ১-ক্লিক ইনস্টলার', labelAr: 'تثبيت التطبيقات بنقرة واحدة', included: true },
          { label: 'Multi-PHP Selector (7.4 – 8.3)', labelBn: 'Multi-PHP সিলেক্টর (7.4–8.3)', labelAr: 'محدد إصدار PHP المتعدد', included: true },
          { label: 'Python, Node.js & Cron Jobs', labelBn: 'Python, Node.js ও Cron Jobs', labelAr: 'دعم Python و Node.js', included: !isStarter },
          { label: 'Jailed SSH / Terminal Access', labelBn: 'SSH / টার্মিনাল অ্যাক্সেস', labelAr: 'وصول SSH الطرفي', included: isTop }
        ]
      },
      {
        id: 'support',
        title: 'Support & Guarantees',
        titleBn: 'সাপোর্ট ও গ্যারান্টি',
        titleAr: 'الدعم والضمانات',
        icon: Headphones,
        accent: 'text-sky-600 dark:text-sky-400',
        items: [
          { label: 'Free Website Migration', labelBn: 'ফ্রি ওয়েবসাইট মাইগ্রেশন', labelAr: 'نقل الموقع مجاناً', included: true },
          { label: '99.99% Uptime SLA Guarantee', labelBn: '৯৯.৯৯% আপটাইম গ্যারান্টি', labelAr: 'ضمان تشغيل 99.99%', included: true },
          { label: '30-Day Money-Back Guarantee', labelBn: '৩০ দিনের মানি-ব্যাক গ্যারান্টি', labelAr: 'ضمان استرداد الأموال 30 يوماً', included: true },
          { label: 'Priority 24/7 Live Engineer Support', labelBn: 'প্রায়োরিটি ২৪/৭ লাইভ সাপোর্ট', labelAr: 'دعم فني ذو أولوية 24/7', included: !isStarter }
        ]
      }
    ];
  }

  if (category === 'reseller') {
    return [
      {
        id: 'server',
        title: 'Reseller Resources',
        titleBn: 'রিসেলার রিসোর্স',
        titleAr: 'موارد الموزعين',
        icon: Cpu,
        accent: 'text-blue-600 dark:text-cyan-400',
        items: [
          { label: 'Pure NVMe SSD Storage', labelBn: 'পিউর NVMe SSD স্টোরেজ', labelAr: 'مساحة NVMe SSD', included: true, value: storage },
          { label: 'cPanel Client Accounts', labelBn: 'ক্লায়েন্ট cPanel অ্যাকাউন্ট', labelAr: 'حسابات عملاء cPanel', included: true, value: isTop ? '50' : isMid ? '30' : '10' },
          { label: 'Monthly Bandwidth', labelBn: 'মাসিক ব্যান্ডউইথ', labelAr: 'الباندويث الشهري', included: true, value: isTop ? 'Unmetered' : isMid ? '2 TB' : '1 TB' },
          { label: 'LiteSpeed & CloudLinux CageFS', labelBn: 'LiteSpeed ও CloudLinux CageFS', labelAr: 'LiteSpeed و CloudLinux', included: true }
        ]
      },
      {
        id: 'security',
        title: 'Security & White-Label',
        titleBn: 'সিকিউরিটি ও হোয়াইট-লেবেল',
        titleAr: 'الأمان والهوية الخاصة',
        icon: ShieldCheck,
        accent: 'text-emerald-600 dark:text-emerald-400',
        items: [
          { label: 'Private Nameservers (ns1/ns2)', labelBn: 'প্রাইভেট নেমসার্ভার (ns1/ns2)', labelAr: 'خوادم أسماء خاصة', included: true },
          { label: 'Free AutoSSL for All Clients', labelBn: 'সব ক্লায়েন্টের জন্য ফ্রি AutoSSL', labelAr: 'شهادات SSL مجانية للعملاء', included: true },
          { label: 'Imunify360 Active Defense', labelBn: 'Imunify360 অ্যাক্টিভ ডিফেন্স', labelAr: 'حماية Imunify360', included: true },
          { label: 'Automated Daily Offsite Backup', labelBn: 'অটোমেটেড ডেইলি ব্যাকআপ', labelAr: 'نسخ احتياطي يومي', included: true }
        ]
      },
      {
        id: 'tools',
        title: 'WHM & Agency Tools',
        titleBn: 'WHM ও এজেন্সি টুলস',
        titleAr: 'أدوات WHM والوكالات',
        icon: Sliders,
        accent: 'text-amber-600 dark:text-amber-400',
        items: [
          { label: 'Full WHM Control Panel', labelBn: 'ফুল WHM কন্ট্রোল প্যানেল', labelAr: 'لوحة تحكم WHM كاملة', included: true },
          { label: 'Custom Package Builder', labelBn: 'কাস্টম প্যাকেজ ক্রিয়েটর', labelAr: 'منشئ باقات مخصص', included: true },
          { label: 'Free Client Migration Assist', labelBn: 'ফ্রি ক্লায়েন্ট মাইগ্রেশন সহায়তা', labelAr: 'نقل حسابات العملاء مجاناً', included: !isStarter },
          { label: 'Overselling Enabled Option', labelBn: 'ওভারসেলিং অপশন সুবিধা', labelAr: 'تفعيل Overselling', included: isTop }
        ]
      },
      {
        id: 'support',
        title: 'Support & Guarantees',
        titleBn: 'সাপোর্ট ও গ্যারান্টি',
        titleAr: 'الدعم والضمانات',
        icon: Headphones,
        accent: 'text-sky-600 dark:text-sky-400',
        items: [
          { label: 'BDIX Ultra-Fast Connectivity', labelBn: 'BDIX আল্ট্রা-ফাস্ট কানেক্টিভিটি', labelAr: 'ربط BDIX سريع', included: true },
          { label: '99.99% Uptime SLA', labelBn: '৯৯.৯৯% আপটাইম গ্যারান্টি', labelAr: 'ضمان تشغيل 99.99%', included: true },
          { label: '24/7 Priority Agency Support', labelBn: '২৪/৭ প্রায়োরিটি এজেন্সি সাপোর্ট', labelAr: 'دعم وكالات 24/7', included: true }
        ]
      }
    ];
  }

  if (category === 'vps') {
    return [
      {
        id: 'compute',
        title: 'Dedicated Compute Node',
        titleBn: 'ডেডিকেটেড কম্পিউট নোড',
        titleAr: 'موارد الخادم المخصصة',
        icon: Cpu,
        accent: 'text-blue-600 dark:text-cyan-400',
        items: [
          { label: 'AMD EPYC vCPU Cores', labelBn: 'AMD EPYC vCPU কোর', labelAr: 'أنوية AMD EPYC', included: true, value: isTop ? '4 Cores' : isMid ? '2 Cores' : '1 Core' },
          { label: 'Dedicated DDR4 RAM', labelBn: 'ডেডিকেটেড DDR4 RAM', labelAr: 'ذاكرة DDR4 مخصصة', included: true, value: isTop ? '8 GB' : isMid ? '4 GB' : '2 GB' },
          { label: 'Enterprise NVMe Storage', labelBn: 'এন্টারপ্রাইজ NVMe স্টোরেজ', labelAr: 'تخزين NVMe للمؤسسات', included: true, value: storage },
          { label: 'Monthly Data Transfer', labelBn: 'মাসিক ডাটা ট্রান্সফার', labelAr: 'نقل البيانات الشهري', included: true, value: isTop ? '4 TB' : isMid ? '2 TB' : '1 TB' },
          { label: 'Dedicated IPv4 Addresses', labelBn: 'ডেডিকেটেড IPv4 অ্যাড্রেস', labelAr: 'عناوين IPv4 مخصصة', included: true, value: isTop ? '3 IPs' : isMid ? '2 IPs' : '1 IP' }
        ]
      },
      {
        id: 'security',
        title: 'Virtualization & Security',
        titleBn: 'ভার্চুয়ালাইজেশন ও সিকিউরিটি',
        titleAr: 'العزل الافتراضي والأمان',
        icon: ShieldCheck,
        accent: 'text-emerald-600 dark:text-emerald-400',
        items: [
          { label: 'Isolated KVM Hypervisor', labelBn: 'আইসোলেটেড KVM হাইপারভাইজার', labelAr: 'عزل KVM كامل', included: true },
          { label: 'Full Root SSH & VNC Console', labelBn: 'ফুল রুট SSH ও VNC কনসোল', labelAr: 'وصول Root SSH كامل', included: true },
          { label: 'Layer-4/7 DDoS Mitigation', labelBn: 'DDoS প্রটেকশন শিল্ড', labelAr: 'حماية متقدمة من DDoS', included: true },
          { label: 'Automated Snapshot Backups', labelBn: 'অটো স্ন্যাপশট ব্যাকআপ', labelAr: 'نسخ Snapshot تلقائية', included: !isStarter }
        ]
      },
      {
        id: 'tools',
        title: 'OS & Control Panels',
        titleBn: 'ওএস ও কন্ট্রোল প্যানেল',
        titleAr: 'الأنظمة ولوحات التحكم',
        icon: Sliders,
        accent: 'text-amber-600 dark:text-amber-400',
        items: [
          { label: 'Ubuntu / Debian / AlmaLinux OS', labelBn: 'Ubuntu / Debian / AlmaLinux OS', labelAr: 'أنظمة لينكس متعددة', included: true },
          { label: 'CyberPanel / Hestia Pre-Install', labelBn: 'CyberPanel / Hestia প্রি-ইনস্টল', labelAr: 'تثبيت CyberPanel/Hestia', included: true },
          { label: 'Docker & Reverse Proxy Ready', labelBn: 'Docker ও রিভার্স প্রক্সি রেডি', labelAr: 'جاهز لـ Docker', included: true },
          { label: 'Custom Kernel & Firewall Rules', labelBn: 'কাস্টম কার্নেল ও ফায়ারওয়াল রুলস', labelAr: 'إعداد جدار حماية مخصص', included: !isStarter }
        ]
      },
      {
        id: 'support',
        title: 'Monitoring & Support',
        titleBn: 'মনিটরিং ও সাপোর্ট',
        titleAr: 'المراقبة والدعم',
        icon: Headphones,
        accent: 'text-sky-600 dark:text-sky-400',
        items: [
          { label: '1 Gbps Redundant Port Speed', labelBn: '1 Gbps রিডানড্যান্ট পোর্ট স্পিড', labelAr: 'سرعة منفذ 1 Gbps', included: true },
          { label: '99.99% Hardware SLA', labelBn: '৯৯.৯৯% হার্ডওয়্যার SLA', labelAr: 'ضمان أجهزة 99.99%', included: true },
          { label: '24/7 Managed Node Assistance', labelBn: '২৪/৭ ম্যানেজড সার্ভার সাপোর্ট', labelAr: 'دعم فني مُدار 24/7', included: true }
        ]
      }
    ];
  }

  // Cloud Hosting
  return [
    {
      id: 'server',
      title: 'Cloud Infrastructure',
      titleBn: 'ক্লাউড ইনফ্রাস্ট্রাকচার',
      titleAr: 'البنية السحابية',
      icon: Cpu,
      accent: 'text-blue-600 dark:text-cyan-400',
      items: [
        { label: 'NVMe Disk Storage', labelBn: 'NVMe ডিস্ক স্টোরেজ', labelAr: 'مساحة NVMe', included: true, value: storage },
        { label: 'Addon Domains', labelBn: 'অ্যাডঅন ডোমেইন', labelAr: 'نطاقات إضافية', included: true, value: isStarter ? '2' : '5' },
        { label: 'Bandwidth', labelBn: 'ব্যান্ডউইথ', labelAr: 'الباندويث', included: true, value: isStarter ? '100 GB' : 'Unlimited' },
        { label: 'Free Domain (Annual Plan)', labelBn: 'বার্ষিকে ফ্রি .XYZ/.SHOP ডোমেইন', labelAr: 'نطاق مجاني سنوياً', included: true },
        { label: 'LiteSpeed & WordPress Tuned', labelBn: 'LiteSpeed ও ওয়ার্ডপ্রেস টিউনড', labelAr: 'LiteSpeed وووردبريس', included: true }
      ]
    },
    {
      id: 'security',
      title: 'Security & Backups',
      titleBn: 'সিকিউরিটি ও ব্যাকআপ',
      titleAr: 'الأمان والنسخ الاحتياطي',
      icon: ShieldCheck,
      accent: 'text-emerald-600 dark:text-emerald-400',
      items: [
        { label: 'Lifetime Free SSL Certificates', labelBn: 'ফ্রি SSL সার্টিফিকেট', labelAr: 'شهادات SSL مجانية', included: true },
        { label: 'Imunify360 & DDoS Protection', labelBn: 'Imunify360 ও DDoS প্রটেকশন', labelAr: 'حماية Imunify360 و DDoS', included: true },
        { label: 'Daily Automatic Backups', labelBn: 'ডেইলি অটো ব্যাকআপ', labelAr: 'نسخ احتياطي يومي', included: !isStarter }
      ]
    },
    {
      id: 'tools',
      title: 'Developer & Panel Suite',
      titleBn: 'ডেভেলপার ও প্যানেল টুলস',
      titleAr: 'أدوات المطورين والتحكم',
      icon: Sliders,
      accent: 'text-amber-600 dark:text-amber-400',
      items: [
        { label: 'Latest cPanel Control Panel', labelBn: 'লেটেস্ট cPanel প্যানেল', labelAr: 'أحدث لوحة cPanel', included: true },
        { label: 'CloudLinux PHP Selector', labelBn: 'CloudLinux PHP সিলেক্টর', labelAr: 'محدد PHP CloudLinux', included: true },
        { label: 'Python, Node.js & Ruby Support', labelBn: 'Python, Node.js ও Ruby সাপোর্ট', labelAr: 'دعم Python و Node.js', included: true },
        { label: 'Softaculous 1-Click Installer', labelBn: 'Softaculous ১-ক্লিক ইনস্টলার', labelAr: 'مثبت Softaculous', included: true },
        { label: 'FTP & Encrypted SFTP Access', labelBn: 'FTP ও SFTP অ্যাক্সেস', labelAr: 'دعم FTP و SFTP', included: true }
      ]
    },
    {
      id: 'support',
      title: 'Support & Guarantees',
      titleBn: 'সাপোর্ট ও গ্যারান্টি',
      titleAr: 'الدعم والضمانات',
      icon: Headphones,
      accent: 'text-sky-600 dark:text-sky-400',
      items: [
        { label: 'Free Website Migration', labelBn: 'ফ্রি ওয়েবসাইট মাইগ্রেশন', labelAr: 'نقل الموقع مجاناً', included: true },
        { label: '99.9% Guaranteed Uptime', labelBn: '৯৯.৯% গ্যারান্টিযুক্ত আপটাইম', labelAr: 'ضمان تشغيل 99.9%', included: true },
        { label: '24/7 Premium Support', labelBn: '২৪/৭ প্রিমিয়াম সাপোর্ট', labelAr: 'دعم فني 24/7', included: true }
      ]
    }
  ];
}

export default function HostingPlanAllFeatures({
  planId,
  category,
  storage,
  language,
  isExpanded,
  onToggle,
  extraFeatures = []
}: HostingPlanAllFeaturesProps) {
  const groups = buildFeatureGroups(planId, category, storage);
  const isRtl = language === 'ar';

  const seeAllLabel =
    language === 'bn'
      ? 'সব ফিচার দেখুন'
      : language === 'ar'
      ? 'عرض جميع الميزات'
      : 'See All Features';

  const hideLabel =
    language === 'bn'
      ? 'ফিচার লুকান'
      : language === 'ar'
      ? 'إخفاء الميزات'
      : 'Hide Features';

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="mt-2.5 pt-2.5 border-t border-dashed border-slate-200 dark:border-slate-800"
    >
      {/* HostSeba-style "See All Features" Toggle Trigger */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        className={`w-full py-2 px-3 rounded-xl text-[11.5px] font-extrabold flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer border ${
          isExpanded
            ? 'bg-blue-50 text-blue-700 border-blue-200/90 dark:bg-cyan-500/10 dark:text-cyan-300 dark:border-cyan-500/30'
            : 'bg-transparent hover:bg-slate-50 dark:hover:bg-slate-900/70 text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-cyan-300 border-slate-200/75 dark:border-slate-800/80'
        }`}
      >
        <span>{isExpanded ? hideLabel : seeAllLabel}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-300 ease-out ${
            isExpanded ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Expandable Categorized Technical Specs Drawer */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            key={`all-features-${planId}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-4 space-y-4 text-start">
              {groups.map((group) => {
                const GroupIcon = group.icon;
                const groupTitle =
                  language === 'bn'
                    ? group.titleBn
                    : language === 'ar'
                    ? group.titleAr
                    : group.title;

                return (
                  <div
                    key={group.id}
                    className="rounded-2xl p-3 bg-slate-50/90 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800/80"
                  >
                    <div className="flex items-center gap-1.5 mb-2.5 pb-1.5 border-b border-slate-200/70 dark:border-slate-800">
                      <GroupIcon className={`w-3.5 h-3.5 shrink-0 ${group.accent}`} />
                      <h5 className="text-[10.5px] font-black uppercase tracking-wider text-slate-700 dark:text-slate-200">
                        {groupTitle}
                      </h5>
                    </div>

                    <ul className="space-y-1.5">
                      {group.items.map((item, idx) => {
                        const rowLabel =
                          language === 'bn'
                            ? item.labelBn
                            : language === 'ar'
                            ? item.labelAr
                            : item.label;

                        return (
                          <li
                            key={idx}
                            className="flex items-center justify-between gap-2 text-[11px] leading-snug"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              {item.included ? (
                                <span className="w-4 h-4 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                                </span>
                              ) : (
                                <span className="w-4 h-4 rounded-full bg-slate-200/80 dark:bg-slate-800 text-slate-400 dark:text-slate-500 flex items-center justify-center shrink-0">
                                  <Minus className="w-2.5 h-2.5 stroke-[2.5]" />
                                </span>
                              )}
                              <span
                                className={`truncate ${
                                  item.included
                                    ? 'text-slate-700 dark:text-slate-200 font-medium'
                                    : 'text-slate-400 dark:text-slate-500 line-through decoration-slate-300 dark:decoration-slate-700'
                                }`}
                              >
                                {rowLabel}
                              </span>
                            </div>

                            {item.value && (
                              <span className="text-[10px] font-black text-blue-600 dark:text-cyan-400 bg-blue-500/8 dark:bg-cyan-500/10 px-1.5 py-0.5 rounded-md shrink-0">
                                {item.value}
                              </span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}

              {/* Extra unique plan features (e.g., long Cloud plans) */}
              {extraFeatures.length > 0 && (
                <div className="rounded-2xl p-3 bg-blue-50/60 dark:bg-slate-900/60 border border-blue-200/50 dark:border-slate-800/80">
                  <div className="text-[10.5px] font-black uppercase tracking-wider text-blue-700 dark:text-cyan-300 mb-2 pb-1.5 border-b border-blue-200/50 dark:border-slate-800">
                    {language === 'bn'
                      ? 'অতিরিক্ত ফিচারসমূহ'
                      : language === 'ar'
                      ? 'ميزات إضافية مشمولة'
                      : 'Additional Included Features'}
                  </div>
                  <ul className="space-y-1.5">
                    {extraFeatures.map((feat, fIdx) => (
                      <li
                        key={fIdx}
                        className="flex items-start gap-2 text-[11px] text-slate-700 dark:text-slate-200 font-medium leading-snug"
                      >
                        <span className="w-4 h-4 mt-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

import React from 'react';
import { Language } from '../types';

export interface TechStackBadge {
  name: string;
  icon: string;
  bg: string;
  border: string;
  text: string;
}

export const PORTFOLIO_TECH_STACK: TechStackBadge[] = [
  { name: 'Laravel', icon: '⚙️', bg: 'bg-red-50 dark:bg-red-950/20', border: 'border-red-200 dark:border-red-900/30', text: 'text-red-600 dark:text-red-400' },
  { name: 'PHP', icon: '🐘', bg: 'bg-blue-50 dark:bg-blue-950/20', border: 'border-blue-200 dark:border-blue-900/30', text: 'text-blue-600 dark:text-blue-400' },
  { name: 'HTML & CSS', icon: '🎨', bg: 'bg-amber-50 dark:bg-amber-950/20', border: 'border-amber-200 dark:border-amber-900/30', text: 'text-amber-600 dark:text-amber-400' },
  { name: 'WordPress', icon: '📝', bg: 'bg-cyan-50 dark:bg-cyan-950/20', border: 'border-cyan-200 dark:border-cyan-900/30', text: 'text-cyan-600 dark:text-cyan-400' },
  { name: 'WooCommerce', icon: '🛍️', bg: 'bg-purple-50 dark:bg-purple-950/20', border: 'border-purple-200 dark:border-purple-900/30', text: 'text-purple-600 dark:text-purple-400' },
  { name: 'React', icon: '⚛️', bg: 'bg-sky-50 dark:bg-sky-950/20', border: 'border-sky-200 dark:border-sky-900/30', text: 'text-sky-600 dark:text-sky-400' },
  { name: 'Next.js', icon: '▲', bg: 'bg-neutral-50 dark:bg-neutral-900/30', border: 'border-neutral-200 dark:border-neutral-800', text: 'text-black dark:text-white' },
  { name: 'MySQL', icon: '🛢️', bg: 'bg-orange-50 dark:bg-orange-950/20', border: 'border-orange-200 dark:border-orange-900/30', text: 'text-orange-600 dark:text-orange-400' },
  { name: 'Cloud Hosting', icon: '☁️', bg: 'bg-indigo-50 dark:bg-indigo-950/20', border: 'border-indigo-200 dark:border-indigo-900/30', text: 'text-indigo-600 dark:text-indigo-400' },
  { name: 'Google Ads', icon: '📈', bg: 'bg-yellow-50 dark:bg-yellow-950/20', border: 'border-yellow-200 dark:border-yellow-900/30', text: 'text-yellow-600 dark:text-yellow-400' },
  { name: 'Meta Ads', icon: '🎯', bg: 'bg-blue-50 dark:bg-blue-950/20', border: 'border-blue-200 dark:border-blue-900/30', text: 'text-blue-700 dark:text-blue-400' },
  { name: 'SEO Optimization', icon: '🔍', bg: 'bg-emerald-50 dark:bg-emerald-950/20', border: 'border-emerald-200 dark:border-emerald-900/30', text: 'text-emerald-600 dark:text-emerald-400' },
];

interface TechnologiesWeLeverageProps {
  language: Language;
  sectionId?: string;
  badgesId?: string;
  className?: string;
}

const copyByLang: Record<Language, { title: string; subtitle: string }> = {
  en: {
    title: 'Technologies We Leverage',
    subtitle:
      'We employ modern, highly efficient technology matrices to compile secure, lightweight, and super scalable platforms.',
  },
  bn: {
    title: 'আমরা যে প্রযুক্তিসমূহ ব্যবহার করি',
    subtitle:
      'নিরাপদ, দ্রুতগতির এবং দীর্ঘমেয়াদে স্কেলেবল প্ল্যাটফর্ম তৈরিতে আমরা আধুনিক ও নির্ভরযোগ্য প্রযুক্তিসমূহ ব্যবহার করি।',
  },
  ar: {
    title: 'ترسانتنا من اللغات والتقنيات البرمجية',
    subtitle:
      'نستخدم أحدث التقنيات والأدوات البرمجية عالية الكفاءة لبناء منصات آمنة وسريعة وقابلة للتوسع.',
  },
};

export default function TechnologiesWeLeverage({
  language,
  sectionId = 'technologies-we-leverage',
  badgesId = 'tech-visuals-badges',
  className = '',
}: TechnologiesWeLeverageProps) {
  const copy = copyByLang[language] ?? copyByLang.en;

  return (
    <section
      id={sectionId}
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-6 md:space-y-8 ${className}`}
    >
      <div className="text-center space-y-2.5">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-black font-display tracking-tight text-neutral-900 dark:text-white">
          {copy.title}
        </h2>
        <p className="text-xs sm:text-sm md:text-base text-neutral-600 dark:text-neutral-300 max-w-2xl mx-auto leading-relaxed">
          {copy.subtitle}
        </p>
      </div>

      <div
        className="flex flex-wrap items-center justify-center gap-3 md:gap-3.5"
        id={badgesId}
      >
        {PORTFOLIO_TECH_STACK.map((tech) => (
          <div
            key={tech.name}
            className={`px-4 py-2.5 md:px-5 md:py-3 rounded-2xl border ${tech.bg} ${tech.border} flex items-center gap-2 text-xs md:text-sm font-black ${tech.text} shadow-xs hover:-translate-y-0.5 hover:shadow-md transition-all duration-200`}
          >
            <span className="text-base md:text-lg leading-none">{tech.icon}</span>
            <span>{tech.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

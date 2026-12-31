import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';

export type HostingCardAccent = 'blue' | 'emerald' | 'indigo' | 'slate';

interface PremiumHostingCardProps {
  children: React.ReactNode;
  accent?: HostingCardAccent;
  isFeatured?: boolean;
  isHighlighted?: boolean;
  index?: number;
  className?: string;
}

const ACCENT_STYLES: Record<
  HostingCardAccent,
  {
    topBar: string;
    borderGlowRgb: string;
    spotlightRgb: string;
    featuredBorder: string;
    hoverShadow: string;
    ambientTop: string;
  }
> = {
  blue: {
    topBar: 'from-blue-600 via-cyan-400 to-indigo-500',
    borderGlowRgb: '56, 189, 248',
    spotlightRgb: '59, 130, 246',
    featuredBorder: 'border-blue-500/45 dark:border-cyan-400/45',
    hoverShadow:
      'hover:shadow-[0_24px_56px_-18px_rgba(37,99,235,0.22)] dark:hover:shadow-[0_26px_64px_-20px_rgba(6,182,212,0.26)]',
    ambientTop: 'from-blue-500/[0.06] via-cyan-500/[0.03] to-transparent dark:from-cyan-400/[0.08] dark:via-blue-500/[0.04] dark:to-transparent'
  },
  emerald: {
    topBar: 'from-emerald-500 via-teal-400 to-cyan-400',
    borderGlowRgb: '52, 211, 153',
    spotlightRgb: '16, 185, 129',
    featuredBorder: 'border-emerald-500/45 dark:border-emerald-400/45',
    hoverShadow:
      'hover:shadow-[0_24px_56px_-18px_rgba(16,185,129,0.24)] dark:hover:shadow-[0_26px_64px_-20px_rgba(16,185,129,0.26)]',
    ambientTop: 'from-emerald-500/[0.07] via-teal-500/[0.03] to-transparent dark:from-emerald-400/[0.09] dark:via-teal-500/[0.04] dark:to-transparent'
  },
  indigo: {
    topBar: 'from-indigo-500 via-violet-500 to-purple-500',
    borderGlowRgb: '129, 140, 248',
    spotlightRgb: '99, 102, 241',
    featuredBorder: 'border-indigo-500/45 dark:border-indigo-400/45',
    hoverShadow:
      'hover:shadow-[0_24px_56px_-18px_rgba(99,102,241,0.22)] dark:hover:shadow-[0_26px_64px_-20px_rgba(129,140,248,0.26)]',
    ambientTop: 'from-indigo-500/[0.06] via-violet-500/[0.03] to-transparent dark:from-indigo-400/[0.08] dark:via-violet-500/[0.04] dark:to-transparent'
  },
  slate: {
    topBar: 'from-blue-500 via-sky-400 to-indigo-500',
    borderGlowRgb: '96, 165, 250',
    spotlightRgb: '59, 130, 246',
    featuredBorder: 'border-slate-200/90 dark:border-slate-800/90',
    hoverShadow:
      'hover:shadow-[0_22px_48px_-18px_rgba(15,23,42,0.14)] dark:hover:shadow-[0_24px_56px_-20px_rgba(56,189,248,0.18)]',
    ambientTop: 'from-slate-500/[0.04] via-blue-500/[0.02] to-transparent dark:from-slate-400/[0.05] dark:via-blue-500/[0.02] dark:to-transparent'
  }
};

export default function PremiumHostingCard({
  children,
  accent = 'slate',
  isFeatured = false,
  isHighlighted = false,
  index = 0,
  className = ''
}: PremiumHostingCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0, active: false });

  const palette = ACCENT_STYLES[accent];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPointer({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true
    });
  };

  const handleMouseLeave = () => {
    setPointer((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.48,
        delay: Math.min(index * 0.08, 0.24),
        ease: [0.22, 1, 0.36, 1]
      }}
      whileHover={{ y: -6 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group/hcard relative h-full flex flex-col rounded-[26px] p-[1px] transition-shadow duration-300 ease-out will-change-transform ${
        isHighlighted
          ? 'ring-4 ring-cyan-400 dark:ring-cyan-300 ring-offset-4 ring-offset-slate-50 dark:ring-offset-slate-950 shadow-[0_0_50px_rgba(6,182,212,0.45)]'
          : `shadow-[0_8px_28px_-14px_rgba(15,23,42,0.12)] dark:shadow-[0_12px_36px_-18px_rgba(0,0,0,0.65)] ${palette.hoverShadow}`
      } ${className}`}
    >
      {/* Subtle static / featured gradient border layer */}
      <div
        className={`pointer-events-none absolute inset-0 rounded-[26px] border transition-colors duration-300 ${
          isFeatured
            ? palette.featuredBorder
            : 'border-slate-200/85 dark:border-slate-800/90 group-hover/hcard:border-blue-400/40 dark:group-hover/hcard:border-cyan-400/35'
        }`}
      />

      {/* Precision cursor-tracked 1px border beam (only visible on desktop hover) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[26px] transition-opacity duration-300"
        style={{
          opacity: pointer.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${pointer.x}px ${pointer.y}px, rgba(${palette.borderGlowRgb}, 0.72), transparent 65%)`
        }}
      />

      {/* Main Card Surface */}
      <div className="relative z-10 flex flex-col justify-between h-full w-full rounded-[25px] bg-white dark:bg-[#0b1220] overflow-hidden">
        {/* Crisp top accent bar that glides to full scale on hover */}
        <div
          className={`pointer-events-none absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r ${palette.topBar} origin-center transition-all duration-500 ease-out ${
            isFeatured
              ? 'opacity-100 scale-x-100'
              : 'opacity-0 scale-x-[0.35] group-hover/hcard:opacity-100 group-hover/hcard:scale-x-100'
          }`}
        />

        {/* Soft interior ambient wash at top */}
        <div
          className={`pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b ${palette.ambientTop} transition-opacity duration-300 ${
            isFeatured ? 'opacity-100' : 'opacity-60 group-hover/hcard:opacity-100'
          }`}
        />

        {/* Ultra-subtle cursor surface sheen (no harsh glare) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: pointer.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${pointer.x}px ${pointer.y}px, rgba(${palette.spotlightRgb}, 0.065), transparent 62%)`
          }}
        />

        {/* Card Content */}
        <div className="relative z-10 flex flex-col justify-between h-full p-4 sm:p-5">
          {children}
        </div>
      </div>
    </motion.div>
  );
}

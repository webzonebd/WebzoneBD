import React, { useState } from 'react';
import { Search, ArrowRight, Mic } from 'lucide-react';
import { Language } from '../types';

interface HeroProductSearchBarProps {
  language: Language;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  setCurrentPage: (page: string) => void;
  triggerToast?: (msg: string) => void;
  variant?: 'hero' | 'section';
}

export default function HeroProductSearchBar({
  language,
  searchTerm,
  setSearchTerm,
  setCurrentPage,
  triggerToast,
  variant = 'hero'
}: HeroProductSearchBarProps) {
  const [isListening, setIsListening] = useState<boolean>(false);

  const searchPlaceholder =
    language === 'bn'
      ? 'সার্চ করুন পিএইচপি স্ক্রিপ্ট, ওয়ার্ডপ্রেস থিম বা হোস্টিং প্যাকেজ...'
      : language === 'ar'
      ? 'ابحث عن خوادم، سكربتات لارافيل وتطبيقات ووردبريس المعتمدة...'
      : 'Search themes, PHP scripts, plugins and templates...';

  const startVoiceSearch = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      const msg =
        language === 'bn'
          ? 'আপনার ব্রাউজার ভয়েস সার্চ সমর্থন করে না।'
          : language === 'ar'
          ? 'متصفحك لا يدعم البحث الصوتي.'
          : 'Your browser does not support Web Speech voice search.';
      if (triggerToast) triggerToast(`⚠️ ${msg}`);
      else console.warn(msg);
      return;
    }

    try {
      if (isListening) {
        setIsListening(false);
        return;
      }

      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.lang = language === 'bn' ? 'bn-BD' : language === 'ar' ? 'ar-SA' : 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech session dynamic feedback:', event?.error || event);
        setIsListening(false);
        const errType = event.error || '';
        if (errType === 'not-allowed') {
          const msg =
            language === 'bn'
              ? 'মাইক্রোফোন ব্যবহারের অনুমতি দেওয়া হয়নি অথবা আইফ্রেম সিকিউরিটি পলিসি দ্বারা এটি অবরুদ্ধ করা হয়েছে। অনুগ্রহ করে অ্যাপটি নতুন ট্যাবে (New Tab) ওপেন করুন।'
              : 'Microphone permission is denied or restricted by iframe security. Please open the application in a new tab to use voice search.';
          if (triggerToast) triggerToast(`🛑 ${msg}`);
          else console.warn(msg);
        } else if (errType === 'no-speech') {
          // Speech recognition timed out or heard nothing
        } else if (errType) {
          const msg =
            language === 'bn'
              ? `ভয়েস রিকগনিশন ত্রুটি: ${errType}`
              : `Speech recognition error encountered: ${errType}`;
          if (triggerToast) triggerToast(`⚠️ ${msg}`);
          else console.warn(msg);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.onresult = (event: any) => {
        const textResult = event.results[0][0].transcript;
        if (textResult) {
          const cleanedText = textResult.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, '');
          setSearchTerm(cleanedText);
          setTimeout(() => {
            setCurrentPage('marketplace');
          }, 800);
        }
      };

      recognition.start();
    } catch (e) {
      console.error(e);
      setIsListening(false);
    }
  };

  const handleSearchKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      setCurrentPage('marketplace');
    }
  };

  const isSection = variant === 'section';

  return (
    <div className="relative w-full">
      <div
        className={`${
          isSection
            ? 'bg-white/95 dark:bg-slate-950/85 border-slate-200/90 dark:border-slate-700/80 rounded-2xl sm:rounded-3xl p-1.5 sm:p-2 shadow-xl'
            : 'mt-4 lg:mt-2 bg-white/95 dark:bg-slate-900/80 border-slate-200/90 dark:border-slate-800 rounded-2xl md:rounded-3xl p-1.5 md:p-2 lg:p-1.5 shadow-xl hover:shadow-2xl'
        } backdrop-blur-xl hover:border-blue-500/50 transition-all duration-300 border flex items-center gap-2`}
      >
        <div className="flex-1 flex items-center pl-3 md:pl-4 min-w-0">
          <Search className="w-5 h-5 text-slate-400 dark:text-slate-500 flex-shrink-0" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={handleSearchKeyPress}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="w-full min-w-0 bg-transparent border-0 outline-none text-xs sm:text-sm md:text-base lg:text-sm font-medium px-2 py-2.5 md:py-2.5 lg:py-2 text-[#0f172a] dark:text-slate-50 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-0"
          />

          {/* Desktop Enter Shortcut Affordance */}
          <span className="hidden md:inline-flex lg:hidden xl:inline-flex items-center text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 mr-2 select-none border border-slate-200/60 dark:border-slate-700/60 shrink-0">
            Enter ↵
          </span>

          {/* Voice search microphone trigger */}
          <button
            type="button"
            onClick={startVoiceSearch}
            className={`p-2 rounded-xl transition-all mr-1 duration-205 cursor-pointer flex items-center justify-center relative shrink-0 ${
              isListening
                ? 'bg-red-500 text-white animate-pulse shadow-md shadow-red-500/30'
                : 'text-slate-400 hover:text-blue-500 dark:hover:text-cyan-400 hover:bg-slate-100 dark:hover:bg-slate-800/40'
            }`}
            title={language === 'bn' ? 'ভয়েস সার্চ' : language === 'ar' ? 'البحث الصوتي' : 'Voice Search'}
            aria-label={language === 'bn' ? 'ভয়েস সার্চ' : language === 'ar' ? 'البحث الصوتي' : 'Voice Search'}
          >
            {isListening ? (
              <span className="relative flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <Mic className="w-4 h-4 relative text-white" />
              </span>
            ) : (
              <Mic className="w-4 h-4" />
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setCurrentPage('marketplace')}
          className="px-4 sm:px-5 md:px-7 lg:px-5 py-2.5 md:py-3.5 lg:py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white text-xs md:text-sm font-black rounded-xl md:rounded-2xl transition-all duration-200 flex items-center gap-1.5 cursor-pointer shadow-md hover:shadow-blue-500/30 hover:scale-[1.02] active:scale-95 shrink-0 whitespace-nowrap"
        >
          <span>{language === 'bn' ? 'খুঁজুন' : language === 'ar' ? 'بحث بالمتجر' : 'Search'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Listening floating HUD under input */}
      {isListening && (
        <div className="absolute left-0 right-0 top-full mt-2 p-3 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold rounded-2xl flex items-center justify-between shadow-lg animate-in slide-in-from-top-1 fade-in duration-200 z-30">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
            </span>
            <span>
              {language === 'bn'
                ? 'আমি শুনছি... বলুন।'
                : language === 'ar'
                ? 'أنا أستمع... تحدث الآن.'
                : 'Listening... speak now.'}
            </span>
          </div>
          <div className="flex items-center justify-end gap-1 flex-1">
            <span className="w-[3px] h-3 bg-white/80 rounded-full animate-bounce" style={{ animationDelay: '0ms', animationDuration: '0.6s' }}></span>
            <span className="w-[3px] h-5 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms', animationDuration: '0.6s' }}></span>
            <span className="w-[3px] h-4 bg-white/90 rounded-full animate-bounce" style={{ animationDelay: '300ms', animationDuration: '0.6s' }}></span>
            <span className="w-[3px] h-2 bg-white/70 rounded-full animate-bounce" style={{ animationDelay: '450ms', animationDuration: '0.6s' }}></span>
          </div>
        </div>
      )}
    </div>
  );
}
